/* Server price feed: keeps every user's record "live/prices" fresh, with no browser tab needed.
   - Every 15 seconds while the NSE market is open (every 10 minutes when it is closed), it asks the price
     source for every stock and saves {at, src, p: {stockName: [ltp, prevClose]}, f: {symbol: [ltp, prevClose]}}.
     That is exactly what the tracker's own "Start live prices" feed writes, so every screen uses it as is.
   - Which stocks: for each user, the list their tracker sends while they have it open (POST /api/market/watch),
     plus every stock in their saved trades and in live/symbols. So a new trade gets its live price too.
     All users' stocks are asked for together, then each user gets their own record.
   - A stock without an exchange symbol is looked up automatically (Tools page shows and corrects the matches).
   - If a browser tab is running the tracker's own feed for a user (Tools → Start live prices), that user is skipped. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { marketOpen, nameQueries, bestMatch, istDay, sleep } from './market/common.mjs';

const IDX_DEFAULT = ['NSE:NIFTY 50', 'BSE:SENSEX', 'NSE:NIFTY BANK', 'NSE:NIFTY FIN SERVICE', 'NSE:NIFTY MIDCAP 100', 'NSE:NIFTY SMLCAP 100', 'NSE:NIFTY IT', 'NSE:INDIA VIX', 'FX:USDINR'];
const FNO_IDX = { NIFTY: 'NSE:NIFTY 50', BANKNIFTY: 'NSE:NIFTY BANK', FINNIFTY: 'NSE:NIFTY FIN SERVICE', MIDCPNIFTY: 'NSE:NIFTY MID SELECT', NIFTYNXT50: 'NSE:NIFTY NEXT 50', SENSEX: 'BSE:SENSEX', BANKEX: 'BSE:BANKEX' };
const MON3 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/* Same as the tracker's fxFut: "FX:USDINR" is read from the near-month NSE currency future */
function fxFut(pair, d = new Date()) {
  const ist = new Date(d.getTime() + 5.5 * 3600e3), y = ist.getUTCFullYear(), m = ist.getUTCMonth(), today = ist.getUTCDate();
  const wd = (yy, mm, dd) => new Date(Date.UTC(yy, mm, dd)).getUTCDay();
  let last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); while ([0, 6].includes(wd(y, m, last))) last--;
  let exp = last, k = 2; while (k) { exp--; if (![0, 6].includes(wd(y, m, exp))) k--; }
  const use = today >= exp ? new Date(Date.UTC(y, m + 1, 1)) : new Date(Date.UTC(y, m, 1));
  return `CDS:${pair}${String(use.getUTCFullYear()).slice(2)}${MON3[use.getUTCMonth()]}FUT`;
}
const idxQuery = sym => sym.startsWith('FX:') ? fxFut(sym.slice(3)) : sym;

/* store: ownerIds(), docsOf(id) → Map(path → data), put(id, path, data, client) */
export function createFeed({ market, store, dataDir }) {
  const file = join(dataDir, 'feed-watch.json');
  const watches = new Map();   // owner id → {names, suggest, extra, at}: what that user's tracker shows
  try { const j = JSON.parse(readFileSync(file, 'utf8')); for (const [id, w] of Object.entries(j.owners || {})) watches.set(id, w); } catch (e) {}
  const enabled = String(process.env.ATC_FEED || 'on').toLowerCase() !== 'off';
  const openSec = Math.max(5, +process.env.ATC_FEED_SECONDS || 15);
  const st = { enabled, running: false, lastAt: null, error: '', source: null, matched: 0, users: 0 };
  const per = new Map();       // owner id → {priced, total, waitingForTab, error}
  const tried = new Map();     // stock name → when a symbol search last failed (tried again after 6 hours)
  let timer = null, busy = false, again = false, saveT = null;

  const docs = id => store.docsOf(id);
  const watchOf = id => watches.get(id) || { names: [], suggest: {}, extra: [], at: null };
  const saveWatches = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { writeFileSync(file, JSON.stringify({ owners: Object.fromEntries(watches) })); } catch (e) {} }, 2000); };

  function setWatch(ownerId, body) {
    const old = watchOf(ownerId);
    const names = Array.isArray(body.names) ? body.names.filter(n => typeof n === 'string' && n.trim() && n.length < 200).slice(0, 3000) : old.names;
    const suggest = body.suggest && typeof body.suggest === 'object' ? Object.fromEntries(Object.entries(body.suggest).filter(([k, v]) => typeof v === 'string' && /^[A-Z]+:.+/.test(v)).slice(0, 3000)) : old.suggest;
    const extra = Array.isArray(body.extra) ? body.extra.filter(x => Array.isArray(x) && typeof x[0] === 'string' && typeof x[1] === 'string').slice(0, 2000) : old.extra;
    const before = new Set(old.names);
    watches.set(ownerId, { names, suggest, extra, at: new Date().toISOString() });
    saveWatches();
    if (!old.at || names.some(n => !before.has(n))) kick();   // a new stock: price it now, not at the next round
    return { ok: true, names: names.length };
  }

  function stockNames(id) {
    const d = docs(id), set = new Set(watchOf(id).names);
    Object.keys((d.get('live/symbols') || {}).map || {}).forEach(n => set.add(n));
    for (const [path, t] of d) {
      if (!path.startsWith('trades/') || !t || typeof t.stock !== 'string') continue;
      const ev = Array.isArray(t.events) ? t.events : [];
      if (ev.length && !ev.some(e => e && e.asset && e.asset !== 'stocks')) set.add(t.stock);
    }
    return [...set];
  }

  /* index, currency and open F&O symbols: [key saved in live/prices.f, symbol to ask for] */
  function extraPairs(id) {
    const d = docs(id), out = new Map(watchOf(id).extra.map(([k, q]) => [k.toUpperCase(), q]));
    const sel = (d.get('meta/indices') || {}).list;
    [...IDX_DEFAULT, ...(Array.isArray(sel) ? sel : [])].forEach(s => { const k = String(s).toUpperCase(); if (!out.has(k)) out.set(k, idxQuery(String(s))); });
    const today = istDay();
    for (const [path, c] of d) {
      if (!path.startsWith('contracts/') || !c || !Array.isArray(c.fno)) continue;
      c.fno.forEach(t => {
        if (!t || !t.kite || (t.expiry && String(t.expiry) < today)) return;
        const k = String(t.kite).toUpperCase(); if (!out.has(k)) out.set(k, k);
        const u = t.under && (FNO_IDX[t.under] || 'NSE:' + t.under); if (u && !out.has(u.toUpperCase())) out.set(u.toUpperCase(), u);
      });
    }
    return [...out.entries()];
  }

  /* Finds exchange symbols for stocks that have none yet. A symbol another user already has for the same name
     is reused; otherwise at most 8 searches per round, so a big list doesn't hold up the prices. */
  async function matchMissing(list) {
    const known = new Map();
    for (const { id } of list) for (const [n, s] of Object.entries((docs(id).get('live/symbols') || {}).map || {})) if (!known.has(n)) known.set(n, s);
    let searches = 0;
    for (const { id, names } of list) {
      const cur = (docs(id).get('live/symbols') || {}).map || {}, w = watchOf(id), add = {};
      for (const n of names) {
        if (n in cur) continue;
        if (known.has(n)) { add[n] = known.get(n); continue; }
        if (tried.get(n) > Date.now() - 6 * 3600e3 || searches >= 8) continue;
        searches++;
        let sym = null;
        const sug = w.suggest && w.suggest[n];
        if (sug) { try { const q = await market.quote('ltp', [sug]); if (q.data[sug]) sym = sug; } catch (e) {} }
        for (const q of sym ? [] : nameQueries(n)) {
          try { const r = await market.search({ query: q, filter_on: 'name', limit: 30 }); sym = bestMatch(n, r.data || []); } catch (e) { break; }
          if (sym) break;
          await sleep(200);
        }
        if (sym) { add[n] = sym; known.set(n, sym); } else tried.set(n, Date.now());
      }
      if (Object.keys(add).length) {
        const map = { ...((docs(id).get('live/symbols') || {}).map || {}) };
        for (const [n, s] of Object.entries(add)) if (!(n in map)) map[n] = s;   // never replace a symbol someone chose
        store.put(id, 'live/symbols', { map, updatedAt: new Date().toISOString(), by: 'server' }, 'server-feed');
        st.matched += Object.keys(add).length;
        console.log(`[feed] symbols found: ${Object.entries(add).map(([n, s]) => `${n} → ${s}`).join(', ')}`);
      }
    }
  }

  async function round() {
    // users with something to price: stocks in their trades, or their tracker open in the last 3 days
    const list = [];
    for (const id of store.ownerIds()) {
      const prev = docs(id).get('live/prices');
      const names = stockNames(id), w = watchOf(id);
      const recent = w.at && Date.now() - Date.parse(w.at) < 3 * 864e5;
      if (!names.length && !recent) { per.delete(id); continue; }
      const tabFeed = prev && prev.src && !String(prev.src).startsWith('server') && Date.now() - Date.parse(prev.at) < 25000;
      if (tabFeed) { per.set(id, { ...(per.get(id) || {}), waitingForTab: true }); continue; }
      list.push({ id, names });
    }
    st.users = list.length;
    if (!list.length) { st.error = ''; return; }

    await matchMissing(list);
    const ask = new Set();
    for (const u of list) {
      const syms = (docs(u.id).get('live/symbols') || {}).map || {};
      u.pairs = u.names.map(n => [n, syms[n]]).filter(([, s]) => s);
      u.extra = extraPairs(u.id);
      u.pairs.forEach(([, s]) => ask.add(s)); u.extra.forEach(([, q]) => ask.add(q));
    }
    if (!ask.size) { st.error = 'No stock has an exchange symbol yet.'; return; }

    const q = await market.quote('ohlc', [...ask]);
    st.source = q.source;
    const get = s => q.data[s] || q.data[String(s).toUpperCase()];
    for (const { id, pairs, extra, names } of list) {
      const prev = docs(id).get('live/prices');
      const oldP = (prev && prev.p) || {}, oldF = (prev && prev.f) || {};
      const p = {}, f = {};
      let priced = 0;
      for (const [n, s] of pairs) {
        const v = get(s), l = v && +v.last_price, c = v && v.ohlc && +v.ohlc.close;
        if (l > 0) { p[n] = [l, c > 0 ? c : (oldP[n] && oldP[n][1]) || null]; priced++; }
        else if (oldP[n]) p[n] = oldP[n];   // keep the last price rather than show none
      }
      for (const [k, s] of extra) {
        const v = get(s), l = v && +v.last_price, c = v && v.ohlc && +v.ohlc.close;
        if (l > 0) f[k] = [l, c > 0 ? c : null]; else if (oldF[k]) f[k] = oldF[k];
      }
      const none = !priced && !Object.keys(f).length;
      per.set(id, { priced, total: names.length, waitingForTab: false, error: none ? 'The price source answered, but with no prices.' : '' });
      if (none) continue;
      const same = prev && JSON.stringify(prev.p) === JSON.stringify(p) && JSON.stringify(prev.f || {}) === JSON.stringify(f) && Date.now() - Date.parse(prev.at) < 60000;
      if (!same) store.put(id, 'live/prices', { at: new Date().toISOString(), src: 'server-' + (q.source || 'feed'), p, f }, 'server-feed');
    }
    st.lastAt = new Date().toISOString(); st.error = '';
  }

  async function run() {
    clearTimeout(timer); timer = null;
    if (busy) { again = true; return; }
    busy = true; st.running = true;
    try { await round(); }
    catch (e) { st.error = (e && e.message) || 'Price feed error'; console.error('[feed]', st.error); }
    busy = false;
    const wait = again ? 500 : marketOpen(new Date(), 5) ? openSec * 1000 : 10 * 60e3;
    again = false;
    timer = setTimeout(run, wait);
  }
  function kick() { if (!enabled) return; if (busy) again = true; else { clearTimeout(timer); timer = setTimeout(run, 300); } }

  return {
    start() { if (enabled) { timer = setTimeout(run, 1500); console.log(`[feed] live prices: every ${openSec}s while the market is open, every 10 min otherwise`); } else console.log('[feed] off (ATC_FEED=off)'); },
    stop() { clearTimeout(timer); timer = null; },
    kick, setWatch,
    /* an account was removed: forget what its tracker was watching */
    forget(ownerId) { per.delete(ownerId); if (watches.delete(ownerId)) saveWatches(); },
    /* for one user's Data panel */
    status(ownerId) {
      const u = per.get(ownerId) || {}, w = watchOf(ownerId);
      return { enabled, running: st.running, lastAt: st.lastAt, source: st.source, error: u.error || st.error, priced: u.priced || 0, total: u.total || 0,
        waitingForTab: !!u.waitingForTab, marketOpen: marketOpen(), watched: w.names.length, watchAt: w.at, users: st.users };
    },
  };
}
