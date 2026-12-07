/* Live prices outside Claude. The tracker asks Claude's Kite connector for prices through
   window.claude.use('mcp').callTool('Kite', 'market', input). Here the same call goes to this project's
   server (POST /api/market), which answers from Kite Connect or Yahoo Finance in Kite's format.
   So the live price feed, market indices, charts, F&O prices and symbol search all work unchanged. */

import { API_URL, portfolioHeaders } from './api.js';

// In Local mode the prices still come from the server when it runs (npm run dev starts it)
export const MARKET_URL = API_URL || '/api';

const SCHEMA = {
  name: 'market',
  inputSchema: { type: 'object', properties: {
    mode: { type: 'string', enum: ['ltp', 'ohlc', 'quote', 'search', 'historical'] },
    instruments: { type: 'array', items: { type: 'string' } },
    query: { type: 'string' }, filter_on: { type: 'string' }, limit: { type: 'number' },
    instrument_token: { type: 'string' }, interval: { type: 'string' }, from_date: { type: 'string' }, to_date: { type: 'string' },
  } },
};

async function getJson(path, opts) {
  const r = await fetch(MARKET_URL + path, { credentials: 'include', ...opts, headers: { ...portfolioHeaders(), ...((opts && opts.headers) || {}) } });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, j };
}

export async function marketStatus() {
  try { const { ok, j } = await getJson('/market/status'); return ok ? j : null; } catch (e) { return null; }
}

/* null when the server isn't running (then the tracker shows its "Kite not available" messages) */
export async function createMarket() {
  const st = await marketStatus();
  if (!st) return null;
  return {
    async describeTool(server, tool) { if (server === 'Kite' && tool === 'market') return SCHEMA; throw Object.assign(new Error('Not available'), { code: 'server_not_connected' }); },
    async listTools(server) { return server === 'Kite' ? [SCHEMA] : []; },
    async callTool(server, tool, input) {
      // The SLBM list page reads NSE's SLB lists through a web-fetch connector in Claude; here this server reads them
      if (server === 'Parallel Search' && tool === 'web_fetch') {
        const u = String((input && input.urls && input.urls[0]) || '');
        const m = u.match(/^https:\/\/www\.nseindia\.(?:in|com)\/api\/live-analysis-slb(-series-master|\?series=(X[1-9OND]))$/);
        if (!m) throw Object.assign(new Error('Web search is not available outside Claude.'), { code: 'server_not_connected' });
        const q = m[1] === '-series-master' ? 'kind=master' : 'kind=series&series=' + m[2];
        let r;
        try { r = await fetch(MARKET_URL + '/slb?' + q, { credentials: 'include', headers: portfolioHeaders() }); }
        catch (e) { throw Object.assign(new Error('The server could not be reached.'), { code: 'network' }); }
        const text = await r.text();
        if (!r.ok) throw new Error('NSE did not answer');   // no code: the page then says it could not read the list from NSE
        return { payload: { results: [{ url: u, full_content: text }] } };
      }
      // Only Kite's market data and the SLB lists are offered outside Claude (no web search or AI connectors)
      if (server !== 'Kite' || tool !== 'market') throw Object.assign(new Error(`${server} is not available outside Claude.`), { code: 'server_not_connected' });
      let res;
      try { res = await getJson('/market', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input || {}) }); }
      catch (e) { throw Object.assign(new Error('The price server could not be reached.'), { code: 'network', retryable: true }); }
      if (!res.ok) {
        const msg = (res.j && res.j.error) || `Price server error ${res.status}`;
        // the tracker reads "login/session/token" in a message as "log in to Kite again"
        throw Object.assign(new Error(res.j && res.j.auth ? 'Kite session expired' : msg.replace(/\b(login|session|token|auth)\b/gi, '')), {
          code: res.j && res.j.retryable ? 'network' : 'tool_error', retryable: !!(res.j && res.j.retryable),
        });
      }
      return { payload: res.j, content: [{ type: 'text', text: JSON.stringify(res.j) }] };
    },
  };
}

/* Tells the server which stocks, indices and F&O contracts the tracker shows, so the server's own price feed
   covers them (new trades included) even when no browser is open. Reads the tracker's own functions. */
export function startWatchSync() {
  let last = '';
  const read = () => {
    // indirect eval: the tracker (public/legacy/app.js) is a classic script; its functions are globals
    const g = (0, eval);
    try {
      if (g('typeof canSave') === 'undefined' || g('canSave') !== true || g('typeof stockNames') !== 'function') return null;
      const names = g('stockNames()');
      const syms = g('typeof SYMS === "object" && SYMS ? SYMS : {}');
      const sugAll = g('typeof SYM_SUGGEST === "object" ? SYM_SUGGEST : {}');
      const suggest = {}; names.forEach(n => { if (!syms[n] && sugAll[n]) suggest[n] = sugAll[n]; });
      let extra = [];
      try {
        const fno = g('typeof fnoSymsOpen === "function" ? fnoSymsOpen() : []');
        const idx = g('typeof idxFeedSyms === "function" ? idxFeedSyms() : []');
        const kq = s => g(`typeof idxKite === "function" ? idxKite(${JSON.stringify(s)}) : ${JSON.stringify(s)}`);
        extra = [...new Set([...fno, ...idx])].map(s => [String(s).toUpperCase(), kq(s)]);
      } catch (e) {}
      return { names, suggest, extra };
    } catch (e) { return null; }
  };
  const push = async () => {
    const w = read();
    if (w) {
      const body = JSON.stringify(w);
      if (body !== last) {
        try { const r = await fetch(MARKET_URL + '/market/watch', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json', ...portfolioHeaders() }, body }); if (r.ok) last = body; } catch (e) {}
      }
    }
  };
  setTimeout(push, 8000);          // after the portfolios have loaded
  setInterval(push, 30000);        // picks up new trades and stocks
}
