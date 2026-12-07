/* The demo portfolio: sample trades in ten well-known NSE stocks.
   - Shown to visitors before they log in ("View demo"), from the server's "demo" owner (view only; the price
     feed keeps its prices current like any account's).
   - Copied into every new account, so the tracker isn't empty at first. The owner removes it with
     "Remove demo portfolio", then adds their own.
   Prices are close to the real ones on those dates, but this is sample data, not anyone's holdings.
   Change DEMO_VERSION after editing the trades so the server's demo copy is rebuilt on its next start. */
export const DEMO_OWNER = 'demo';
export const DEMO_PID = 'demo-portfolio';
export const DEMO_VERSION = 1;

const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// [stock name, NSE symbol, [[date, buy|sell, quantity, price], …]]
const TRADES = [
  ['Infosys', 'NSE:INFY', [['2024-02-12', 'buy', 40, 1650], ['2024-12-16', 'sell', 15, 1940], ['2025-06-16', 'buy', 20, 1580]]],
  ['Tata Consultancy Services', 'NSE:TCS', [['2024-04-08', 'buy', 15, 3950], ['2025-03-10', 'buy', 10, 3600]]],
  ['ICICI Bank', 'NSE:ICICIBANK', [['2024-01-15', 'buy', 60, 1020], ['2025-01-20', 'sell', 20, 1250]]],
  ['Bharti Airtel', 'NSE:BHARTIARTL', [['2024-03-18', 'buy', 50, 1230], ['2025-07-14', 'buy', 10, 1920]]],
  ['Larsen & Toubro', 'NSE:LT', [['2024-06-24', 'buy', 20, 3600]]],
  ['Sun Pharmaceutical Industries', 'NSE:SUNPHARMA', [['2024-02-19', 'buy', 30, 1580], ['2025-09-15', 'sell', 10, 1620]]],
  ['Titan Company', 'NSE:TITAN', [['2024-07-29', 'buy', 15, 3450]]],
  ['Asian Paints', 'NSE:ASIANPAINT', [['2024-03-04', 'buy', 20, 2850], ['2025-02-10', 'sell', 5, 2300]]],
  ['Axis Bank', 'NSE:AXISBANK', [['2025-04-21', 'buy', 40, 1170]]],
  ['Maruti Suzuki India', 'NSE:MARUTI', [['2024-10-21', 'buy', 4, 12300]]],
];

/* The records, in the tracker's own format: { "collection/id": data }.
   withSymbols: also the stock → exchange symbol list (so prices come at once, without a symbol search). */
export function demoDocs({ withSymbols = true } = {}) {
  const now = new Date().toISOString(), docs = {};
  docs['portfolios/' + DEMO_PID] = { name: 'Demo Portfolio', reportName: 'Demo Portfolio', source: 'manual', asOf: null, asOfText: '',
    savedAt: now, stocks: [], mf: [], cleared: true, demo: true };
  let seq = 0;
  for (const [stock, , evs] of TRADES) {
    docs[`trades/${DEMO_PID}__${slug(stock)}`] = { pid: DEMO_PID, stock, updatedAt: now,
      events: evs.map(([date, type, qty, price], i) => ({ id: `demo-${slug(stock)}-${i + 1}`, date, type, qty, price, seq: ++seq })) };
  }
  if (withSymbols) docs['live/symbols'] = { map: Object.fromEntries(TRADES.map(([n, s]) => [n, s])), updatedAt: now, by: 'demo' };
  return docs;
}
export const demoSymbols = () => Object.fromEntries(TRADES.map(([n, s]) => [n, s]));
