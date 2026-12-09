/* NSE securities lending and borrowing (SLB) lists for the tracker's "SLBM list" page.
   In Claude the page reads NSE through a web-fetch connector; here this server reads NSE itself.
   Only the two SLB endpoints are allowed (the series list and one series), answers are kept 15 minutes,
   and NSE's cookie is fetched from its SLB page first (NSE refuses API calls without it).
   Plain HTTP/1.1 (node:https), not fetch(): NSE's firewall cuts the HTTP/2 connections fetch() opens. */
import https from 'node:https';
import zlib from 'node:zlib';

const HOST = 'www.nseindia.in';   // NSE moved here from www.nseindia.com (the old address only redirects)
const PAGE = '/market-data/securities-lending-and-borrowing';
const CACHE_MS = 15 * 60 * 1000;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const cache = new Map();   // path -> {at, text}
let cookie = '', cookieAt = 0;

/* the allowed paths, from what the page asks for */
export function slbPath(kind, series) {
  if (kind === 'master') return '/api/live-analysis-slb-series-master';
  if (kind === 'series' && /^X[1-9OND]$/.test(String(series || ''))) return '/api/live-analysis-slb?series=' + series;
  return null;
}

/* one GET to NSE (also used by nse-fo.mjs) */
export function get(path, headers) {
  return new Promise((resolve, reject) => {
    const req = https.request({ host: HOST, path, method: 'GET', headers: {
      'User-Agent': UA, 'Accept-Language': 'en-IN,en;q=0.9', 'Accept-Encoding': 'gzip, deflate, br', Connection: 'keep-alive', ...headers } }, res => {
      const parts = []; let size = 0;
      const enc = String(res.headers['content-encoding'] || '');
      const body = enc.includes('br') ? res.pipe(zlib.createBrotliDecompress()) : enc.includes('gzip') ? res.pipe(zlib.createGunzip()) : enc.includes('deflate') ? res.pipe(zlib.createInflate()) : res;
      body.on('data', c => { size += c.length; if (size > 20e6) { req.destroy(new Error('NSE answer too big')); return; } parts.push(c); });
      body.on('end', () => resolve({ status: res.statusCode, headers: res.headers, text: Buffer.concat(parts).toString('utf8') }));
      body.on('error', reject);
    });
    req.setTimeout(20000, () => req.destroy(new Error('NSE took too long')));
    req.on('error', reject);
    req.end();
  });
}

async function getCookie() {
  if (cookie && Date.now() - cookieAt < 10 * 60 * 1000) return cookie;
  const r = await get(PAGE, { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' });
  cookie = [].concat(r.headers['set-cookie'] || []).map(c => String(c).split(';')[0]).filter(Boolean).join('; ');
  cookieAt = Date.now();
  return cookie;
}

export async function slbFetch(path) {
  const hit = cache.get(path);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.text;
  let text = '', why = '';
  for (let tryNo = 0; tryNo < 2; tryNo++) {
    if (tryNo) cookie = '';   // a second try with a fresh cookie
    try {
      const c = await getCookie();
      const r = await get(path, { Accept: 'application/json, text/plain, */*', Referer: 'https://' + HOST + PAGE, ...(c ? { Cookie: c } : {}) });
      if (r.status === 200 && /^\s*[{[]/.test(r.text)) { text = r.text; break; }
      why = `NSE answered ${r.status}`;
    } catch (e) { why = e.message; }
  }
  if (!text) {
    console.error('[slb] could not read', path, '-', why);
    throw Object.assign(new Error('NSE did not send the SLB list just now.'), { status: 502, retryable: true });
  }
  JSON.parse(text);   // must be JSON
  cache.set(path, { at: Date.now(), text });
  return text;
}
