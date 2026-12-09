/* F&O option prices from NSE's option chain, for when Kite Connect is not logged in (Yahoo has no Indian F&O).
   Asked for Kite ids such as "NFO:BSE26DEC4300CE" (monthly) or "NFO:NIFTY2612304300CE" (weekly), it reads the
   option chain of that underlying and expiry once (kept 60 seconds, so many contracts cost one request) and answers
   in Kite's shape: last_price, and ohlc.close = the previous close (NSE's last price minus today's change).
   Futures are not in the option chain: they stay without a price until Kite is logged in.
   NSE wants its cookie first (from its home page); plain HTTP/1.1 as in nse-slb.mjs. */
import { get } from './nse-slb.mjs';

const HOST = 'https://www.nseindia.in';
const INDICES = new Set(['NIFTY', 'BANKNIFTY', 'FINNIFTY', 'MIDCPNIFTY', 'NIFTYNXT50']);
const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const WEEK_M = '123456789OND';   // Kite's weekly month letters
const CHAIN_MS = 60 * 1000, INFO_MS = 6 * 3600 * 1000;
const chains = new Map();   // "BSE|29-Dec-2026" → {at, rows: Map("4300CE" → [ltp, prev])}
const infos = new Map();    // "BSE" → {at, expiries: ["29-Dec-2026", …]}
let cookie = '', cookieAt = 0;

/** "NFO:BSE26DEC4300CE" → {under, kind:'OPT', opt:'CE', strike:4300, year:2026, month:11, day:null}; null for anything else */
export function parseKiteFo(id) {
  const s = String(id || '').toUpperCase().trim();
  if (!s.startsWith('NFO:')) return null;
  const ts = s.slice(4);
  let m = /^([A-Z0-9&-]+?)(\d{2})(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)(\d+(?:\.\d+)?)(CE|PE)$/.exec(ts);
  if (m) return { under: m[1], opt: m[5], strike: +m[4], year: 2000 + +m[2], month: MON.indexOf(m[3]), day: null };
  m = /^([A-Z0-9&-]+?)(\d{2})([1-9OND])(\d{2})(\d+(?:\.\d+)?)(CE|PE)$/.exec(ts);
  if (m) return { under: m[1], opt: m[6], strike: +m[5], year: 2000 + +m[2], month: WEEK_M.indexOf(m[3]), day: +m[4] };
  return null;
}

const jar = headers => {
  const have = new Map(cookie.split('; ').filter(Boolean).map(c => [c.split('=')[0], c]));
  [].concat(headers['set-cookie'] || []).map(c => String(c).split(';')[0]).filter(Boolean).forEach(c => have.set(c.split('=')[0], c));
  cookie = [...have.values()].join('; ');
};
async function api(path) {
  for (let tryNo = 0; tryNo < 2; tryNo++) {
    if (tryNo || !cookie || Date.now() - cookieAt > 10 * 60 * 1000) {
      if (tryNo) cookie = '';
      const page = await get('/option-chain', { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' });
      jar(page.headers); cookieAt = Date.now();
    }
    const r = await get(path, { Accept: 'application/json, text/plain, */*', Referer: HOST + '/option-chain', ...(cookie ? { Cookie: cookie } : {}) });
    jar(r.headers);
    if (r.status === 200 && /^\s*\{/.test(r.text)) return JSON.parse(r.text);
  }
  throw new Error('NSE did not send the option chain');
}

const type = under => (INDICES.has(under) ? 'Indices' : 'Equity');
async function expiries(under) {
  const hit = infos.get(under);
  if (hit && Date.now() - hit.at < INFO_MS) return hit.expiries;
  const j = await api(`/api/option-chain-contract-info?symbol=${encodeURIComponent(under)}`);
  const list = Array.isArray(j.expiryDates) ? j.expiryDates : [];
  infos.set(under, { at: Date.now(), expiries: list });
  return list;
}
/* the NSE expiry ("29-Dec-2026") of a contract: the given day, or (monthly contracts) the last expiry of that month */
async function expiryOf(c) {
  const list = (await expiries(c.under)).filter(e => { const d = new Date(e + ' UTC'); return d.getUTCFullYear() === c.year && d.getUTCMonth() === c.month && (c.day == null || d.getUTCDate() === c.day); });
  return list.sort((a, b) => Date.parse(a) - Date.parse(b)).pop() || null;
}
async function chain(under, expiry) {
  const k = under + '|' + expiry, hit = chains.get(k);
  if (hit && Date.now() - hit.at < CHAIN_MS) return hit.rows;
  const j = await api(`/api/option-chain-v3?type=${type(under)}&symbol=${encodeURIComponent(under)}&expiry=${encodeURIComponent(expiry)}`);
  const rows = new Map();
  for (const d of (j.records && j.records.data) || []) for (const o of ['CE', 'PE']) {
    const x = d[o], ltp = x && +x.lastPrice;
    if (ltp > 0) rows.set(+d.strikePrice + o, [ltp, Math.round((ltp - (+x.change || 0)) * 100) / 100]);
  }
  chains.set(k, { at: Date.now(), rows });
  if (chains.size > 500) chains.clear();
  return rows;
}

/** Kite-shaped answer for the NFO option ids it can price: {data: {id: {last_price, ohlc:{close}}}} */
export async function quote(mode, ids) {
  const data = {};
  for (const id of ids) {
    const c = parseKiteFo(id); if (!c) continue;
    try {
      const exp = await expiryOf(c); if (!exp) continue;
      const row = (await chain(c.under, exp)).get(c.strike + c.opt); if (!row) continue;
      data[id] = mode === 'ltp' ? { instrument_token: id, last_price: row[0] }
        : { instrument_token: id, last_price: row[0], ohlc: { open: null, high: null, low: null, close: row[1] > 0 ? row[1] : null } };
    } catch (e) { console.error('[nse-fo]', id, '-', e.message); }
  }
  return { status: 'success', source: 'nse', data };
}
