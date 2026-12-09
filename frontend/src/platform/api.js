/* Server mode: records and files live on your own server, reached over a small REST API
   (contract in API.md; a ready-to-run example is server/simple-api.mjs).
   All records are loaded once, then changes made elsewhere are picked up every few seconds. */
import { downloads, permissions, patchBlobFetch } from './common.js';
import { createCacheDb } from './cachedb.js';

// Server mode is the default (the backend in server/). Set VITE_API_URL=local in .env to keep data only in the browser.
const RAW_URL = String(import.meta.env.VITE_API_URL ?? '/api').trim();
export const API_URL = /^(local|off|none)$/i.test(RAW_URL) ? '' : (RAW_URL || '/api').replace(/\/+$/, '');
const POLL_MS = 5000;
const CLIENT = Math.random().toString(36).slice(2) + Date.now().toString(36);

/* Which portfolio this tab shows: the user's own, or one shared with them (view only). Sent as X-Portfolio. */
const PF_KEY = 'atc-portfolio';
let portfolio = '';
export const currentPortfolio = () => portfolio;
export const portfolioHeaders = () => (portfolio ? { 'X-Portfolio': portfolio } : {});
export function pickPortfolio(auth) {
  let want = ''; try { want = localStorage.getItem(PF_KEY) || ''; } catch (e) {}
  const list = (auth && auth.portfolios) || [];
  portfolio = (list.find(p => p.ownerId === want) || list[0] || {}).ownerId || '';
  return portfolio;
}
/* The demo (no account needed): this tab shows the server's sample portfolio, view only */
const DEMO_KEY = 'atc-demo';
export function readDemo() {
  const q = new URLSearchParams(location.search);
  if (q.has('demo')) { try { sessionStorage.setItem(DEMO_KEY, '1'); } catch (e) {} q.delete('demo'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); return true; }
  try { return sessionStorage.getItem(DEMO_KEY) === '1'; } catch (e) { return false; }
}
export function openDemo() { try { sessionStorage.setItem(DEMO_KEY, '1'); } catch (e) {} location.href = location.pathname; }
/* leave the demo; then = 'signup' or 'login' opens that tab of the login page */
export function leaveDemo(then = '') { try { sessionStorage.removeItem(DEMO_KEY); } catch (e) {} location.href = location.pathname + (then ? '?auth=' + then : ''); }
export function useDemoPortfolio() { portfolio = 'demo'; }
export function switchPortfolio(ownerId) { try { localStorage.setItem(PF_KEY, ownerId); } catch (e) {} location.reload(); }

async function call(path, opts = {}) {
  const r = await fetch(API_URL + path, { credentials: 'include', ...opts, headers: { 'X-Client-Id': CLIENT, ...portfolioHeaders(), ...(opts.headers || {}) } });
  if (!r.ok) {
    let msg = r.status + ' ' + r.statusText, body = null; try { body = await r.json(); if (body && body.error) msg = body.error; } catch (e) {}
    throw Object.assign(new Error(msg), { body, code: r.status === 401 || r.status === 403 ? 'not_granted' : r.status === 404 ? 'not_found' : 'server_error', status: r.status });
  }
  return r;
}
const json = async (path, opts) => (await call(path, opts)).json();
const enc = s => s.split('/').map(encodeURIComponent).join('/');
const post = (path, body) => json(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });

/* ---- accounts ---- */
/* {user, portfolios, signup} when logged in; {loggedIn: false, signup, firstUser} when not */
export async function getAuth() {
  const r = await fetch(API_URL + '/auth/me', { credentials: 'include' });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) return { loggedIn: false, signup: j.signup !== false, firstUser: !!j.firstUser, mail: !!j.mail, google: !!j.google };
  if (!r.ok) throw new Error(j.error || `The server answered ${r.status}`);
  return { loggedIn: true, ...j };
}
export const auth = {
  login: (email, password, remember = true) => post('/auth/login', { email, password, remember }),
  signup: (name, email, password, remember = true) => post('/auth/signup', { name, email, password, remember }),   // {pending, codeSeconds}: no account yet
  signupVerify: code => post('/auth/signup/verify', { code }),   // creates the account and logs in
  signupResend: () => post('/auth/signup/resend'),
  googleUrl: (remember = true) => API_URL + '/auth/google/start?remember=' + (remember ? 1 : 0),
  logout: () => post('/auth/logout'),
  forgot: email => post('/auth/forgot', { email }),
  reset: (email, code, password) => post('/auth/reset', { email, code, password }),
  verify: code => post('/auth/verify', { code }),
  resendVerify: () => post('/auth/verify/resend'),
  changePassword: (current, next) => post('/auth/password', { current, next }),
  acceptInvite: token => post('/invite/accept', { token }),
  shares: () => json('/shares'),
  share: email => post('/shares', { email }),
  unshare: email => call('/shares/' + encodeURIComponent(email), { method: 'DELETE' }),
  users: () => json('/admin/users'),
  resetPassword: id => post('/admin/users/' + id + '/password'),
  removeUser: id => json('/admin/users/' + id, { method: 'DELETE' }),
  health: () => json('/health'),   // for the admin: {ok, users, records, db}
};

export async function createApi() {
  if (!API_URL) throw new Error('VITE_API_URL is not set.');
  let me = { id: 'user', name: '', canEdit: true, isOwner: true };
  try { me = { ...me, ...(await json('/me')) }; }
  catch (e) {
    if (e.status === 403 && portfolio) { try { localStorage.removeItem(PF_KEY); } catch (e2) {} location.reload(); }   // no longer shared with you
    if (e.code === 'not_granted') throw new Error('The server says you are not logged in or have no access.');
  }
  const snap = await json('/snapshot');
  let seq = snap.seq || 0;

  const store = createCacheDb(Object.entries(snap.docs || {}), async (path, v) => {
    if (v === undefined) await call('/docs/' + enc(path), { method: 'DELETE' });
    else await call('/docs/' + enc(path), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data: v }) });
  });

  let timer = null, failing = false;
  const poll = async () => {
    try {
      const r = await json('/changes?since=' + seq);
      if (r.reset) { location.reload(); return; }
      (r.changes || []).forEach(c => store.apply(c.path, c.data));
      seq = r.seq || seq; failing = false;
    } catch (e) { failing = true; }
    timer = setTimeout(poll, document.hidden ? POLL_MS * 4 : POLL_MS);
  };
  timer = setTimeout(poll, POLL_MS);

  const blobCache = new Map();
  const getBlob = id => {
    if (!blobCache.has(id)) blobCache.set(id, call('/files/' + encodeURIComponent(id)).then(r => r.blob()).catch(e => { blobCache.delete(id); if (e.code === 'not_found') return null; throw e; }));
    return blobCache.get(id);
  };
  patchBlobFetch(getBlob);
  const canWrite = me.canEdit !== false;
  const assets = canWrite ? {
    async upload(file, opts = {}) {
      const type = (opts && opts.type) || file.type || 'application/octet-stream';
      const r = await json('/files', { method: 'POST', headers: { 'Content-Type': type }, body: file });
      return { id: r.id, url: '/_blob/' + r.id, sizeBytes: file.size, contentType: type };
    },
    async list() { const r = await json('/files'); return { assets: (r.files || []).map(id => ({ id, url: '/_blob/' + id })), usage: {} }; },
    async delete(id) { await call('/files/' + encodeURIComponent(id), { method: 'DELETE' }); blobCache.delete(id); },
  } : null;

  const user = {
    isOwner: () => me.isOwner !== false, async canEdit() { return canWrite; }, async can() { return canWrite; },
    async id() { return me.id; }, async me() { return { id: me.id, name: me.name || '' }; },
    async profiles(ids) { const o = {}; (ids || []).forEach(i => { o[i] = { id: i, name: i === me.id ? (me.name || 'You') : '' }; }); return o; },
    async search() { return []; },
  };

  return {
    mode: 'api', label: 'Server · ' + API_URL, canManage: canWrite && me.isOwner !== false, me,
    get offline() { return failing; },
    caps: { db: store.db, user, assets, downloads, permissions,
      // Day report emails for the logged-in account (More → Day report)
      dayReport: { get: () => json('/report/schedule'), save: cfg => post('/report/schedule', cfg), sendNow: (pf, cc) => post('/report/send', { pf, cc }) },
      // SLBM list emails (More → SLBM list)
      slbMail: { get: () => json('/slbm/schedule'), save: cfg => post('/slbm/schedule', cfg), sendNow: (pf, cc) => post('/slbm/send', { cc }) } },
    async exportAll() {
      const blobs = {};
      try { for (const id of (await json('/files')).files || []) { const b = await getBlob(id); if (b) blobs[id] = b; } } catch (e) {}
      return { docs: Object.fromEntries(store.cache), blobs };
    },
    async importAll({ docs, blobs }, { onProgress } = {}) {
      const ids = Object.keys(blobs || {});
      let i = 0;
      for (const id of ids) {
        onProgress && onProgress(`Uploading PDF files… ${++i}/${ids.length}`);
        await call('/files/' + encodeURIComponent(id), { method: 'PUT', headers: { 'Content-Type': blobs[id].type || 'application/pdf' }, body: blobs[id] });
      }
      onProgress && onProgress('Saving records…');
      await call('/import', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ docs }) });
      return { skipped: [] };
    },
    stop() { clearTimeout(timer); },
  };
}
