/* The tracker's "Kite market" calls, answered on the server:
     {mode: "ltp" | "ohlc" | "quote", instruments: ["NSE:LAURUSLABS", …]}
     {mode: "search", query, filter_on: "name" | "tradingsymbol" | "id", limit}
     {mode: "historical", instrument_token, interval: "5minute" | "60minute" | "day", from_date, to_date}
   Kite Connect is used while someone is logged in to it; otherwise (or if Kite fails) Yahoo Finance for shares and
   indices, and NSE's option chain for F&O options (nse-fo.mjs; Yahoo has no Indian F&O). */
import { join } from 'node:path';
import * as yahoo from './yahoo.mjs';
import * as nseFo from './nse-fo.mjs';
import { createKite } from './kite.mjs';
import { MarketError } from './common.mjs';

export function createMarket({ dataDir }) {
  const kite = createKite({ apiKey: process.env.KITE_API_KEY || '', apiSecret: process.env.KITE_API_SECRET || '', file: join(dataDir, 'kite-session.json') });
  const yahooOn = String(process.env.ATC_YAHOO || 'on').toLowerCase() !== 'off';
  const tokenToId = new Map();   // Kite's numeric instrument tokens → "NSE:XYZ", so charts still work if Kite logs out
  const cache = new Map();       // "mode|id" → {at, v}: several tabs and the server feed asking at once share one answer
  const CACHE_MS = 4000;
  let lastSource = null;

  const ids = v => [...new Set((Array.isArray(v) ? v : v ? [v] : []).map(s => String(s).trim()).filter(Boolean))];
  const noSource = () => new MarketError('No price source: Yahoo is turned off (ATC_YAHOO=off) and Kite is not logged in.', 503);

  async function quote(mode, list) {
    const now = Date.now(), data = {}, need = [];
    for (const id of list) { const c = cache.get(mode + '|' + id); if (c && now - c.at < CACHE_MS) { if (c.v) data[id] = c.v; } else need.push(id); }
    if (need.length) {
      let got = null;
      if (kite.ready()) {
        try { got = await kite.quote(mode, need); lastSource = 'kite'; }
        catch (e) { if (!yahooOn) throw e; }
      }
      if (!got) {
        if (!yahooOn) throw noSource();
        const fo = need.filter(id => nseFo.parseKiteFo(id)), rest = need.filter(id => !nseFo.parseKiteFo(id));
        const [y, f] = await Promise.all([
          rest.length ? yahoo.quote(mode, rest) : { data: {} },
          fo.length ? nseFo.quote(mode, fo).catch(() => ({ data: {} })) : { data: {} },
        ]);
        got = { data: { ...y.data, ...f.data } }; lastSource = 'yahoo';
      }
      for (const id of need) {
        const v = got.data[id] || got.data[id.toUpperCase()] || null;
        cache.set(mode + '|' + id, { at: now, v });
        if (v) { data[id] = v; if (typeof v.instrument_token === 'number') tokenToId.set(String(v.instrument_token), id); }
      }
      if (cache.size > 20000) cache.clear();
    }
    return { status: 'success', source: lastSource, data };
  }

  async function search(input) {
    if (kite.ready()) { try { return await kite.search(input); } catch (e) { if (!yahooOn) throw e; } }
    if (!yahooOn) throw noSource();
    return yahoo.search(input);
  }

  async function historical(input) {
    const tok = String(input.instrument_token || '').trim();
    if (!tok) throw new MarketError('instrument_token is missing', 400);
    const numeric = /^\d+$/.test(tok);
    if (kite.ready()) {
      try {
        let t = tok;
        if (!numeric) { const q = await kite.quote('ltp', [tok]); t = q.data[tok] && q.data[tok].instrument_token; }
        if (t) return await kite.historical({ ...input, instrument_token: t });
      } catch (e) { if (!yahooOn) throw e; }
    }
    if (!yahooOn) throw noSource();
    const id = numeric ? tokenToId.get(tok) : tok;
    if (!id) throw new MarketError('This chart needs Kite (the instrument is only known by its Kite number). Open the chart again.', 404);
    return yahoo.historical({ ...input, instrument_token: id });
  }

  async function handle(input = {}) {
    const mode = String(input.mode || '').toLowerCase();
    if (mode === 'ltp' || mode === 'ohlc' || mode === 'quote') return quote(mode, ids(input.instruments ?? input.instrument ?? input.i));
    if (mode === 'search') return search(input);
    if (mode === 'historical') return historical(input);
    throw new MarketError(`Unknown market mode "${input.mode}"`, 400);
  }

  return {
    handle, quote, search, kite,
    status: () => ({ source: kite.ready() ? 'kite' : yahooOn ? 'yahoo' : 'none', yahoo: yahooOn, kite: kite.status() }),
  };
}
