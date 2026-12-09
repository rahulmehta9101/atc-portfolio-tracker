/* Free price source: Yahoo Finance (NSE and BSE shares, indices, currencies). No account or key is needed.
   NSE prices are close to real time; F&O contracts are not available here (options come from nse-fo.mjs, futures need Kite Connect).
   Every answer is shaped like Kite's, so the tracker reads both the same way. */
import { MarketError, epochToIst, istToEpoch, pool, sleep } from './common.mjs';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
const HOSTS = ['https://query1.finance.yahoo.com', 'https://query2.finance.yahoo.com'];

/* Kite instrument ids of indices → Yahoo symbols */
const IDX = {
  'NSE:NIFTY 50': '^NSEI', 'BSE:SENSEX': '^BSESN', 'NSE:NIFTY BANK': '^NSEBANK', 'NSE:NIFTY IT': '^CNXIT', 'NSE:INDIA VIX': '^INDIAVIX',
  'NSE:NIFTY NEXT 50': '^NSMIDCP', 'NSE:NIFTY 100': '^CNX100', 'NSE:NIFTY 200': '^CNX200', 'NSE:NIFTY 500': '^CRSLDX',
  'NSE:NIFTY MIDCAP 50': '^NSEMDCP50', 'NSE:NIFTY MIDCAP 100': 'NIFTY_MIDCAP_100.NS', 'NSE:NIFTY MIDCAP 150': 'NIFTYMIDCAP150.NS',
  'NSE:NIFTY SMLCAP 100': '^CNXSC', 'NSE:NIFTY SMLCAP 250': 'NIFTYSMLCAP250.NS', 'NSE:NIFTY SMLCAP 50': 'NIFTYSMLCAP50.NS',
  'NSE:NIFTY AUTO': '^CNXAUTO', 'NSE:NIFTY PHARMA': '^CNXPHARMA', 'NSE:NIFTY FMCG': '^CNXFMCG', 'NSE:NIFTY METAL': '^CNXMETAL',
  'NSE:NIFTY REALTY': '^CNXREALTY', 'NSE:NIFTY ENERGY': '^CNXENERGY', 'NSE:NIFTY MEDIA': '^CNXMEDIA', 'NSE:NIFTY PSU BANK': '^CNXPSUBANK',
  'NSE:NIFTY INFRA': '^CNXINFRA', 'NSE:NIFTY MNC': '^CNXMNC', 'NSE:NIFTY PSE': '^CNXPSE', 'NSE:NIFTY SERV SECTOR': '^CNXSERVICE',
  'NSE:NIFTY COMMODITIES': '^CNXCMDT', 'NSE:NIFTY CONSUMPTION': '^CNXCONSUM',
  'BSE:BANKEX': 'BSE-BANK.BO', 'BSE:BSE100': 'BSE-100.BO', 'BSE:BSE200': 'BSE-200.BO', 'BSE:BSE500': 'BSE-500.BO',
  'BSE:ALLCAP': 'BSE-ALLCAP.BO', 'BSE:LRGCAP': 'BSE-LRGCAP.BO', 'BSE:MIDSEL': 'BSE-MIDSEL.BO', 'BSE:SMLCAP': 'BSE-SMLCAP.BO',
  'BSE:SMLSEL': 'BSE-SMLSEL.BO', 'BSE:AUTO': 'BSE-AUTO.BO', 'BSE:OILGAS': 'BSE-OILGAS.BO', 'BSE:POWER': 'BSE-POWER.BO',
  'BSE:REALTY': 'BSE-REALTY.BO', 'BSE:CPSE': 'BSE-CPSE.BO', 'BSE:MIDCAP': 'BSE-MIDCAP.BO',
};

/* "NSE:LAURUSLABS" → "LAURUSLABS.NS"; null when Yahoo has no such instrument (F&O, MCX) */
export function toYahoo(id) {
  const s = String(id || '').toUpperCase().trim(), i = s.indexOf(':');
  if (i < 1) return null;
  if (IDX[s]) return IDX[s];
  const ex = s.slice(0, i), ts = s.slice(i + 1);
  if (!ts) return null;
  if (ex === 'FX') return ts === 'USDINR' ? 'INR=X' : ts + '=X';
  if (ex === 'CDS') { const m = /^([A-Z]{6})\d{2}[A-Z]{3}FUT$/.exec(ts); return m ? (m[1] === 'USDINR' ? 'INR=X' : m[1] + '=X') : null; }
  if (ex === 'NSE') return (ts.includes(' ') ? ts.replace(/ /g, '_') : ts) + '.NS';
  if (ex === 'BSE') return ts.includes(' ') ? null : ts + '.BO';
  return null;
}

async function getJson(path) {
  let last = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const host = HOSTS[attempt % HOSTS.length];
    try {
      const r = await fetch(host + path, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(12000) });
      if (r.status === 404) return null;
      if (r.ok) return await r.json();
      last = new MarketError(`Yahoo Finance answered ${r.status}`, r.status === 429 ? 503 : 502, { retryable: true });
      if (r.status === 429) await sleep(1500 * (attempt + 1));
    } catch (e) {
      last = new MarketError('Yahoo Finance could not be reached. Check the internet connection.', 502, { retryable: true });
    }
  }
  throw last;
}

/* Latest price data for many Yahoo symbols (20 per request, 4 requests at a time) → Map(symbol → meta) */
async function spark(ysyms) {
  const out = new Map(), list = [...new Set(ysyms)], chunks = [];
  for (let i = 0; i < list.length; i += 20) chunks.push(list.slice(i, i + 20));
  let failed = 0, lastErr = null;
  await pool(chunks, 4, async chunk => {
    try {
      const j = await getJson(`/v7/finance/spark?symbols=${chunk.map(encodeURIComponent).join(',')}&range=1d&interval=1d`);
      for (const r of (j && j.spark && j.spark.result) || []) {
        const m = r && r.response && r.response[0] && r.response[0].meta;
        if (m && +m.regularMarketPrice > 0) out.set(r.symbol, m);
      }
    } catch (e) { failed++; lastErr = e; }
  });
  if (failed && failed === chunks.length) throw lastErr;
  return out;
}

async function chartDay(y) {
  const j = await getJson(`/v8/finance/chart/${encodeURIComponent(y)}?range=1d&interval=1d`);
  const r = j && j.chart && j.chart.result && j.chart.result[0];
  return r ? { meta: r.meta, q: (r.indicators && r.indicators.quote && r.indicators.quote[0]) || {} } : null;
}

/* For indices Yahoo's quick quote gives as "previous close" the close of the day BEFORE yesterday
   (on 2 Dec it gave 30 Nov's Nifty close, not 1 Dec's), so the day's change came out too large.
   Their previous close is read from the daily chart instead: the last close before the latest trading day.
   Kept for 30 minutes, so the 15-second price updates don't ask Yahoo every time. */
const INDEX_Y = new Set(Object.values(IDX));
const prevCache = new Map();   // yahoo symbol → {day, prev, at}
const istDate = epochSec => new Date((epochSec + 19800) * 1000).toISOString().slice(0, 10);
async function indexPrevClose(y, m) {
  const day = m.regularMarketTime ? istDate(m.regularMarketTime) : '';
  const c = prevCache.get(y);
  if (c && c.day === day && Date.now() - c.at < 30 * 60e3) return c.prev;
  try {
    const j = await getJson(`/v8/finance/chart/${encodeURIComponent(y)}?range=10d&interval=1d`);
    const r = j && j.chart && j.chart.result && j.chart.result[0];
    const ts = (r && r.timestamp) || [], cl = (r && r.indicators && r.indicators.quote && r.indicators.quote[0] && r.indicators.quote[0].close) || [];
    let prev = null;
    for (let i = 0; i < ts.length; i++) if (cl[i] > 0 && istDate(ts[i]) < day) prev = +cl[i];
    if (prev) { prevCache.set(y, { day, prev, at: Date.now() }); return prev; }
  } catch (e) {}
  return c && c.day === day ? c.prev : null;
}

/* mode: "ltp" | "ohlc" | "quote"; ids: Kite instrument ids. Answers {status, data: {id: {...}}} like Kite. */
export async function quote(mode, ids) {
  const want = ids.map(id => [id, toYahoo(id)]).filter(([, y]) => y);
  const metas = want.length ? await spark(want.map(([, y]) => y)) : new Map();
  if (mode !== 'ltp') {
    const idx = [...new Set(want.map(([, y]) => y))].filter(y => metas.get(y) && (INDEX_Y.has(y) || metas.get(y).instrumentType === 'INDEX'));
    await pool(idx, 4, async y => { const p = await indexPrevClose(y, metas.get(y)); if (p) metas.set(y, { ...metas.get(y), chartPreviousClose: p }); });
  }
  const opens = new Map();
  if (mode === 'quote' && want.length <= 5) {
    await pool(want, 3, async ([, y]) => { try { const c = await chartDay(y); const o = c && c.q.open && c.q.open[c.q.open.length - 1]; if (o) opens.set(y, +o); } catch (e) {} });
  }
  const data = {};
  for (const [id, y] of want) {
    const m = metas.get(y); if (!m) continue;
    const last = +m.regularMarketPrice, prev = +(m.chartPreviousClose ?? m.previousClose) || null;
    if (mode === 'ltp') { data[id] = { instrument_token: id, last_price: last }; continue; }
    data[id] = {
      instrument_token: id, last_price: last,
      ohlc: { open: opens.get(y) ?? m.regularMarketOpen ?? null, high: m.regularMarketDayHigh ?? null, low: m.regularMarketDayLow ?? null, close: prev },
      volume: m.regularMarketVolume || 0,
      last_trade_time: m.regularMarketTime ? epochToIst(m.regularMarketTime) : null,
      name: m.longName || m.shortName || '',
    };
  }
  return { status: 'success', source: 'yahoo', data };
}

const fromYahooSym = s => { const m = /^(.+)\.(NS|BO)$/.exec(s || ''); return m ? { exchange: m[2] === 'NS' ? 'NSE' : 'BSE', tradingsymbol: m[1] } : null; };

/* {query, filter_on: name|tradingsymbol|id, limit} → {data: [{exchange, tradingsymbol, name, instrument_type, instrument_token}]} */
export async function search({ query, filter_on = 'name', limit = 30 } = {}) {
  const q = String(query || '').trim();
  if (!q) return { status: 'success', data: [] };
  const items = [], seen = new Set();
  const add = (exchange, tradingsymbol, name) => {
    const id = `${exchange}:${tradingsymbol}`.toUpperCase(); if (seen.has(id)) return; seen.add(id);
    items.push({ exchange, tradingsymbol: tradingsymbol.toUpperCase(), name: name || '', instrument_type: 'EQ', segment: exchange, instrument_token: id });
  };
  const direct = async ids => {
    const metas = await spark(ids.map(toYahoo).filter(Boolean));
    ids.forEach(id => { const y = toYahoo(id), m = y && metas.get(y), p = fromYahooSym(y); if (m && p) add(p.exchange, p.tradingsymbol, m.longName || m.shortName); });
  };
  if (filter_on === 'id') { await direct([q.toUpperCase()]); return { status: 'success', data: items }; }
  if (filter_on === 'tradingsymbol' && /^[A-Z0-9&\-_.]{1,20}$/i.test(q)) { try { await direct([`NSE:${q}`, `BSE:${q}`]); } catch (e) {} }
  const j = await getJson(`/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=${Math.min(+limit || 20, 25)}&newsCount=0&listsCount=0&enableFuzzyQuery=false`);
  for (const r of (j && j.quotes) || []) {
    if (r.quoteType !== 'EQUITY') continue;
    const p = fromYahooSym(r.symbol); if (!p) continue;
    add(p.exchange, p.tradingsymbol, r.longname || r.shortname);
  }
  return { status: 'success', source: 'yahoo', data: items.slice(0, +limit || 30) };
}

const IV = { minute: '1m', '3minute': '5m', '5minute': '5m', '10minute': '15m', '15minute': '15m', '30minute': '30m', '60minute': '60m', day: '1d' };

/* {instrument_token (a Kite id like "NSE:LAURUSLABS"), interval, from_date, to_date} → {data: [{date, open, high, low, close, volume}]} */
export async function historical({ instrument_token, interval = 'day', from_date, to_date }) {
  const y = toYahoo(instrument_token);
  if (!y) throw new MarketError(`No chart data for ${instrument_token}`, 404);
  const p2 = istToEpoch(to_date) || Math.floor(Date.now() / 1000), p1 = istToEpoch(from_date) || p2 - 86400 * 365;
  const j = await getJson(`/v8/finance/chart/${encodeURIComponent(y)}?period1=${p1}&period2=${p2 + 60}&interval=${IV[interval] || '1d'}&includePrePost=false&events=`);
  const r = j && j.chart && j.chart.result && j.chart.result[0];
  if (!r) return { status: 'success', source: 'yahoo', data: [] };
  const ts = r.timestamp || [], q = (r.indicators && r.indicators.quote && r.indicators.quote[0]) || {};
  const data = [];
  ts.forEach((t, i) => {
    const o = q.open && q.open[i], c = q.close && q.close[i];
    if (o == null || c == null) return;
    const r2 = v => Math.round(+v * 100) / 100;
    data.push({ date: epochToIst(t), open: r2(o), high: r2(q.high[i] ?? o), low: r2(q.low[i] ?? o), close: r2(c), volume: +(q.volume && q.volume[i]) || 0 });
  });
  return { status: 'success', source: 'yahoo', data };
}
