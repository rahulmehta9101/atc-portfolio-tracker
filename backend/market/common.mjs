/* Helpers shared by the price sources: market hours, IST dates, name matching. */

export const IST_MS = 5.5 * 3600e3;

/* Now, as a Date whose UTC fields read as IST wall-clock time */
export const istParts = (d = new Date()) => new Date(d.getTime() + IST_MS);
export const istDay = (d = new Date()) => istParts(d).toISOString().slice(0, 10);

/* NSE cash market: Monday to Friday, 9:15 to 15:30 IST (exchange holidays are not known here: prices just don't move) */
export function marketOpen(d = new Date(), marginMin = 0) {
  const t = istParts(d), w = t.getUTCDay(), m = t.getUTCHours() * 60 + t.getUTCMinutes();
  return w > 0 && w < 6 && m >= 9 * 60 + 15 - marginMin && m <= 15 * 60 + 30 + marginMin;
}

/* "2026-11-30 09:15:00" (IST, as the tracker sends it) → epoch seconds */
export function istToEpoch(s) {
  const m = /^(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(String(s || ''));
  if (!m) return null;
  return Math.floor(Date.parse(`${m[1]}T${m[2] || '00'}:${m[3] || '00'}:${m[4] || '00'}+05:30`) / 1000);
}
/* epoch seconds → "2026-11-30T09:15:00+05:30", the same shape Kite uses for candle times */
export const epochToIst = sec => new Date(sec * 1000 + IST_MS).toISOString().slice(0, 19) + '+05:30';

/* The tracker's own name key (app.js nameKey), so the server matches stock names the same way */
export const nameKey = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim()
  .replace(/&/g, ' and ').replace(/\b(ltd|limited|pvt|private|the|inc|co|company|india)\b\.?/g, ' ').replace(/[^a-z0-9]+/g, '');

/* Search texts for a stock name, shortest last (as app.js nameQueries) */
export function nameQueries(name) {
  const clean = String(name).toUpperCase().replace(/\(.*?\)/g, ' ').replace(/[.,']/g, ' ')
    .replace(/\b(LTD|LIMITED|PVT|PRIVATE|COMPANY|CO|CORPORATION|CORP|INC|THE)\b/g, ' ').replace(/&/g, ' AND ').replace(/\s+/g, ' ').trim();
  const w = clean.split(' ');
  return [...new Set([clean, w.slice(0, 3).join(' '), w.slice(0, 2).join(' '), w[0] && w[0].length >= 4 ? w[0] : ''].filter(Boolean))];
}

/* Best equity for a stock name among search results [{exchange, tradingsymbol, name}], or null when unsure */
export function bestMatch(name, items) {
  const k = nameKey(name);
  const scored = items.filter(i => /^(NSE|BSE)$/.test(i.exchange) && !/-(BE|BZ|SM|ST|RE)$/.test(i.tradingsymbol))
    .map(i => { const nk = nameKey(i.name || ''); return { ...i, score: (nk && nk === k ? 4 : nk && (nk.startsWith(k) || k.startsWith(nk)) ? 2 : 0) + (i.exchange === 'NSE' ? 1 : 0) }; })
    .sort((a, b) => b.score - a.score);
  return scored[0] && scored[0].score >= 2 ? `${scored[0].exchange}:${scored[0].tradingsymbol}` : null;
}

export const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Runs fn over items with at most n at a time */
export async function pool(items, n, fn) {
  const out = new Array(items.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k], k); } }));
  return out;
}

export class MarketError extends Error {
  constructor(message, status = 502, extra = {}) { super(message); this.status = status; Object.assign(this, extra); }
}
