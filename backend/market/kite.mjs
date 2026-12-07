/* Real-time price source: Zerodha Kite Connect (https://developers.kite.trade).
   Needs a Kite Connect app (API key + secret) in .env. Kite logs every session out at about 6 AM IST,
   so someone with edit access logs in once a day from the Data panel (bottom left) → "Log in to Kite".
   The key, secret and the day's access token stay on this server; the browser never sees them. */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { MarketError, istParts, istDay } from './common.mjs';

const API = 'https://api.kite.trade';

/* Kite sessions end at 6 AM IST the next morning */
function sessionEnds(atIso) {
  const t = istParts(new Date(atIso));
  const end = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 6, 0, 0) - 5.5 * 3600e3;
  return t.getUTCHours() >= 6 ? end + 864e5 : end;
}

function parseCsv(text) {
  const rows = [], lines = text.split(/\r?\n/);
  const head = (lines.shift() || '').split(',');
  for (const line of lines) {
    if (!line) continue;
    const cells = []; let cur = '', q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
      else if (ch === '"') q = true; else if (ch === ',') { cells.push(cur); cur = ''; } else cur += ch;
    }
    cells.push(cur);
    const o = {}; head.forEach((h, i) => { o[h] = cells[i]; }); rows.push(o);
  }
  return rows;
}

export function createKite({ apiKey, apiSecret, file }) {
  const configured = !!(apiKey && apiSecret);
  let session = null, lastError = '';
  try { session = JSON.parse(readFileSync(file, 'utf8')); } catch (e) {}
  let inst = null, instDay = '', instLoading = null;

  const ready = () => configured && !!(session && session.access_token && Date.now() < sessionEnds(session.at));
  function logout(reason) {
    session = null; lastError = reason || '';
    try { unlinkSync(file); } catch (e) {}
  }
  const headers = () => ({ 'X-Kite-Version': '3', Authorization: `token ${apiKey}:${session.access_token}` });

  async function call(path) {
    if (!ready()) throw new MarketError('Kite is not logged in.', 401, { auth: true });
    let r;
    try { r = await fetch(API + path, { headers: headers(), signal: AbortSignal.timeout(15000) }); }
    catch (e) { throw new MarketError('Kite could not be reached.', 502, { retryable: true }); }
    const type = r.headers.get('content-type') || '';
    if (!r.ok) {
      let j = {}; try { j = await r.json(); } catch (e) {}
      if (r.status === 403 || j.error_type === 'TokenException') { logout('Kite login expired'); throw new MarketError('Kite login has expired.', 401, { auth: true }); }
      if (r.status === 429) throw new MarketError('Kite: too many requests, trying again shortly.', 503, { retryable: true });
      throw new MarketError(j.message || `Kite answered ${r.status}`, r.status >= 500 ? 502 : 400);
    }
    return type.includes('json') ? r.json() : r.text();
  }

  async function createSession(requestToken) {
    if (!configured) throw new MarketError('KITE_API_KEY and KITE_API_SECRET are not set in .env.', 400);
    const checksum = createHash('sha256').update(apiKey + requestToken + apiSecret).digest('hex');
    const r = await fetch(API + '/session/token', {
      method: 'POST', headers: { 'X-Kite-Version': '3', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ api_key: apiKey, request_token: requestToken, checksum }), signal: AbortSignal.timeout(15000),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.data || !j.data.access_token) throw new MarketError(j.message || 'Kite login failed.', 400);
    session = { access_token: j.data.access_token, user_id: j.data.user_id, user_name: j.data.user_name || '', at: new Date().toISOString() };
    lastError = '';
    writeFileSync(file, JSON.stringify(session));
    return session;
  }

  async function quote(mode, ids) {
    const path = mode === 'ltp' ? '/quote/ltp' : mode === 'ohlc' ? '/quote/ohlc' : '/quote', size = mode === 'quote' ? 500 : 1000;
    const data = {};
    for (let i = 0; i < ids.length; i += size) {
      const qs = ids.slice(i, i + size).map(id => 'i=' + encodeURIComponent(id)).join('&');
      const j = await call(`${path}?${qs}`);
      Object.assign(data, (j && j.data) || {});
    }
    return { status: 'success', source: 'kite', data };
  }

  async function instruments() {
    const day = istDay();
    if (inst && instDay === day) return inst;
    if (!instLoading) instLoading = (async () => {
      const text = await call('/instruments');
      inst = parseCsv(String(text)).map(r => ({ instrument_token: +r.instrument_token, exchange: r.exchange, tradingsymbol: r.tradingsymbol, name: r.name,
        instrument_type: r.instrument_type, segment: r.segment, expiry: r.expiry, strike: +r.strike || 0, lot_size: +r.lot_size || 0 }));
      instDay = day;
      return inst;
    })().finally(() => { instLoading = null; });
    return instLoading;
  }

  async function search({ query, filter_on = 'name', limit = 30 } = {}) {
    const q = String(query || '').toUpperCase().trim(), all = await instruments();
    if (!q) return { status: 'success', data: [] };
    let hits;
    if (filter_on === 'id') hits = all.filter(i => `${i.exchange}:${i.tradingsymbol}` === q);
    else {
      const eq = all.filter(i => (i.exchange === 'NSE' || i.exchange === 'BSE') && i.instrument_type === 'EQ');
      if (filter_on === 'tradingsymbol') hits = eq.filter(i => i.tradingsymbol.startsWith(q));
      else hits = eq.filter(i => (i.name || '').toUpperCase().includes(q) || i.tradingsymbol === q);
      hits.sort((a, b) => ((b.name || '').toUpperCase() === q) - ((a.name || '').toUpperCase() === q) || (b.exchange === 'NSE') - (a.exchange === 'NSE'));
    }
    return { status: 'success', source: 'kite', data: hits.slice(0, +limit || 30) };
  }

  async function historical({ instrument_token, interval = 'day', from_date, to_date }) {
    const j = await call(`/instruments/historical/${encodeURIComponent(instrument_token)}/${encodeURIComponent(interval)}?from=${encodeURIComponent(from_date)}&to=${encodeURIComponent(to_date)}`);
    const candles = (j && j.data && j.data.candles) || [];
    return { status: 'success', source: 'kite', data: candles.map(c => ({ date: c[0], open: c[1], high: c[2], low: c[3], close: c[4], volume: c[5] || 0 })) };
  }

  return {
    configured, ready, logout, createSession, quote, search, historical,
    loginUrl: () => configured ? `https://kite.zerodha.com/connect/login?v=3&api_key=${encodeURIComponent(apiKey)}` : null,
    status: () => ({ configured, loggedIn: ready(), user: ready() ? (session.user_name || session.user_id || '') : '', since: ready() ? session.at : null, error: lastError }),
  };
}
