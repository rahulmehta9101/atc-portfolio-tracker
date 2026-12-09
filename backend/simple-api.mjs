/* ATC Portfolio Tracker: backend server.
   Serves the built app (dist/) and the API (/api) from one place.
   - Accounts: anyone can sign up with an email and password and gets their own, private portfolio.
     The first account also receives any data saved before accounts existed, and is the admin
     (can log in to Kite for everyone and reset other users' passwords).
   - Sharing: a user can let someone view (not change) their portfolio. They enter that person's email and send
     them the invite link; the person opens it, logs in or signs up with that email, and can then switch to it.
   - Data: PostgreSQL (DATABASE_URL in .env) or server-data/db.json. Contract-note PDFs in server-data/files/<user>/.
     A dated copy of all data in server-data/backups/ every day (the last 30 are kept).
   - Live prices: /api/market (Kite Connect when logged in, otherwise Yahoo Finance) and a server price feed
     that keeps every user's live/prices fresh even when no browser is open (see feed.mjs).

   Run:  npm start (builds the app the first time)  → http://localhost:8787
         npm run dev (server + Vite with hot reload) → http://localhost:5173
   Settings: in .env (see .env.example). Use HTTPS (e.g. behind nginx or Caddy) when the server is reachable
   from the internet, so passwords are not sent in plain text. */
import http from 'node:http';
import { readFile, writeFile, rename, mkdir, readdir, unlink, stat, rm } from 'node:fs/promises';
import { createReadStream, existsSync } from 'node:fs';
import { join, extname, resolve, dirname, sep } from 'node:path';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { loadEnv } from './env.mjs';
import { createStore } from './store/index.mjs';
import { checkPassword, hashPassword, needsRehash, normEmail, validEmail, cleanName, CODE_MINUTES } from './store/core.mjs';
import { createMarket } from './market/index.mjs';
import { slbPath, slbFetch } from './market/nse-slb.mjs';
import { createFeed } from './feed.mjs';
import { ensureSecretKey } from './secret.mjs';
import { createMailer } from './mail.mjs';
import { createGoogle } from './google.mjs';
import { DEMO_OWNER, DEMO_VERSION, demoDocs } from './demo-data.mjs';
import { createDayReports, cleanSettings, cleanCc, DEFAULTS as REPORT_DEFAULTS, SLB_DEFAULTS } from './dayreport.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
loadEnv(ROOT);
ensureSecretKey(ROOT);   // the key that encrypts saved PDF passwords (made on the first start)
const PORT = +process.env.PORT || 8787;
const HOST = process.env.HOST || '0.0.0.0';
const DATA = resolve(process.env.DATA_DIR || join(ROOT, 'backend', 'server-data'));
const FILES = join(DATA, 'files'), BACKUPS = join(DATA, 'backups');
const DIST = join(ROOT, 'frontend', 'dist');
const SIGNUP = String(process.env.ATC_SIGNUP || 'on').toLowerCase() !== 'off';
const COOKIE = 'atc_sid';
const BODY_MAX = 80 * 1024 * 1024, KEEP_BACKUPS = 30;           // the largest request: a whole-portfolio import
const JSON_MAX = 20 * 1024 * 1024, SMALL_MAX = 64 * 1024, FILE_MAX = 25 * 1024 * 1024;   // one record · login/account forms · one PDF
/* Behind a reverse proxy (nginx, Caddy, Cloudflare): set ATC_TRUST_PROXY=on so the visitor's address and the site's
   address come from the X-Forwarded-* headers. Off (the default) they are ignored: anyone can send them, so trusting
   them would let a visitor dodge the rate limits or change the links in invite emails. */
const TRUST_PROXY = String(process.env.ATC_TRUST_PROXY || 'off').toLowerCase() === 'on';

await mkdir(FILES, { recursive: true });
await mkdir(BACKUPS, { recursive: true });

let store;
try { store = await createStore({ dataDir: DATA }); }
catch (e) { console.error('\n' + e.message + '\nThe server did not start. Fix the setting in .env and run it again.\n'); process.exit(1); }

async function dailyBackup() {
  try {
    const name = `db-${new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10)}.json`;
    if (existsSync(join(BACKUPS, name))) return;
    const d = store.dump();
    if (!d.users.length && !Object.keys(d.owners).length) return;
    await writeFile(join(BACKUPS, name), JSON.stringify(d));
    console.log('Backup saved:', join(BACKUPS, name));
    const all = (await readdir(BACKUPS)).filter(f => /^db-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
    for (const f of all.slice(0, Math.max(0, all.length - KEEP_BACKUPS))) await unlink(join(BACKUPS, f)).catch(() => {});
  } catch (e) { console.error('Backup failed:', e.message); }
}
await dailyBackup();
setInterval(dailyBackup, 3600e3).unref();

/* ---- email (verification codes, password reset, share invites) ---- */
const mailer = createMailer();
const VERIFY = mailer.configured && String(process.env.ATC_EMAIL_VERIFY || 'on').toLowerCase() !== 'off';
const needsVerify = u => VERIFY && u.verified === false;
const google = createGoogle();   // "Continue with Google" (GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET in .env)
const siteName = 'ATC Portfolio Tracker';
async function sendCode(u, purpose) {
  const code = store.newCode(purpose, u.id);
  if (purpose === 'verify') await mailer.send(u.email, `${code} is your ${siteName} code`, [`Hello ${u.name},`, `Enter this code in the tracker to confirm your email address. It works for ${CODE_MINUTES} minutes.`], code);
  else await mailer.send(u.email, `Reset your ${siteName} password`, [`Hello ${u.name},`, `Someone (hopefully you) asked to reset your password. Enter this code in the tracker to choose a new one. It works for ${CODE_MINUTES} minutes.`, 'If it was not you, ignore this email: your password stays the same.'], code);
}

/* ---- Day report emails (a hidden browser makes the report as the page does) ---- */
const reportHost = HOST === '0.0.0.0' || HOST === '::' ? '127.0.0.1' : HOST;
const reports = createDayReports({ store, mailer, baseUrl: `http://${reportHost}:${PORT}` });
const sendNowAt = new Map();   // user id → last "Send now", at most one a minute
const slbSendAt = new Map();   // the same for the SLBM list email

/* ---- live prices ---- */
const market = createMarket({ dataDir: DATA });
const feed = createFeed({ market, store, dataDir: DATA });

/* ---- the demo portfolio (see demo-data.mjs): kept under the "demo" owner, which visitors can view without an account ---- */
{
  const have = store.docsOf(DEMO_OWNER), m = have.get('meta/demo');
  if (!m || m.version !== DEMO_VERSION) {
    await store.replaceAll(DEMO_OWNER, { ...demoDocs(), 'meta/demo': { version: DEMO_VERSION, at: new Date().toISOString() } });
    console.log('Demo portfolio ready (view it from the login page: "View demo")');
  }
}
/* a new account starts with its own copy of the demo portfolio; the owner removes it when adding their own */
async function giveDemo(userId) {
  try { for (const [p, d] of Object.entries(demoDocs())) await store.put(userId, p, d, 'server').saved; feed.kick(); }
  catch (e) { console.error('[demo] could not add the demo portfolio:', e.message); }
}

/* ---- http helpers ---- */
const send = (res, code, body, headers = {}) => {
  const isBuf = Buffer.isBuffer(body);
  res.writeHead(code, { 'Content-Type': isBuf ? 'application/octet-stream' : 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(isBuf ? body : JSON.stringify(body));
};
const esc = s => String(s).replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const html = (res, code, title, text) => {
  const nonce = randomBytes(16).toString('base64');
  res.writeHead(code, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
    'Content-Security-Policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` });
  res.end(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<body style="font:15px/1.5 system-ui,sans-serif;max-width:520px;margin:12vh auto;padding:0 16px;color:#1b2130;background:#f6f7fb">
<h2 style="margin:0 0 8px">${esc(title)}</h2><p>${text}</p><p><a href="/">Open the tracker</a></p>
<script nonce="${nonce}">try{ if(window.opener){ window.opener.postMessage({atcKite:true}, '*'); setTimeout(()=>window.close(), 1500); } }catch(e){}</script></body>`);
};
function readBody(req, max = BODY_MAX) {
  return new Promise((ok, fail) => {
    const parts = []; let n = 0;
    // too large: stop reading; the answer (413) is sent and then the connection is closed (see the server's catch)
    req.on('data', c => { if (n > max) return; n += c.length; if (n > max) { parts.length = 0; req.pause(); fail(Object.assign(new Error('The request is too large.'), { status: 413 })); } else parts.push(c); });
    req.on('end', () => ok(Buffer.concat(parts))); req.on('error', fail);
  });
}
async function readJson(req, max = JSON_MAX) {
  const t = (await readBody(req, max)).toString();
  try { return t ? JSON.parse(t) : {}; } catch (e) { throw Object.assign(new Error('The request is not valid JSON.'), { status: 400 }); }
}
/* "collection/id". No < > " or ` in either part: ids end up in the page's HTML attributes. */
const validPath = p => typeof p === 'string' && /^[^/<>"`]+\/[^/<>"`]+$/.test(p) && !p.includes('..');
const validId = id => /^[A-Za-z0-9_-]{1,80}$/.test(id);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json', '.map': 'application/json', '.woff2': 'font/woff2' };

const cookies = req => Object.fromEntries(String(req.headers.cookie || '').split(';').map(c => c.trim().split('=')).filter(x => x[0]).map(([k, ...v]) => [k, decodeURIComponent(v.join('='))]));
const isHttps = req => req.socket.encrypted || (TRUST_PROXY && String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https');
const fwdHost = req => TRUST_PROXY ? String(req.headers['x-forwarded-host'] || '').split(',')[0].trim() : '';
/* maxAge null = a browser-session cookie (gone when the browser is closed) */
const setCookie = (req, value, maxAge, name = COOKIE, path = '/') =>
  `${name}=${encodeURIComponent(value)}; Path=${path}; HttpOnly; SameSite=Lax${maxAge == null ? '' : `; Max-Age=${maxAge}`}${isHttps(req) || process.env.ATC_COOKIE_SECURE === 'on' ? '; Secure' : ''}`;
const isLoopback = req => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress) && !req.headers['x-forwarded-for'];
/* changes must come from this site's own pages (the cookie alone is not enough) */
function sameOrigin(req) {
  const o = req.headers.origin; if (!o) return true;
  try { const h = new URL(o).host; return h === req.headers.host || (!!fwdHost(req) && h === fwdHost(req)); } catch (e) { return false; }
}

/* ---- security headers (every answer) ----
   The page may run only its own scripts (no inline or injected script, no eval), so even if some text ever got into
   the page as HTML it could not run code. Styles may be inline (the tracker uses style attributes); fonts come from Google. */
const CSP_APP = ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:", "img-src 'self' data: blob:", "connect-src 'self' data: blob:",
  "worker-src 'self' blob:", "frame-src 'self' blob:", "object-src 'none'", "base-uri 'self'", "form-action 'self'",
  "frame-ancestors 'none'", "manifest-src 'self'"].join('; ');
function securityHeaders(req, res, isApi) {
  res.setHeader('Content-Security-Policy', isApi ? "default-src 'none'; frame-ancestors 'none'; sandbox" : CSP_APP);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'same-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  if (isHttps(req)) res.setHeader('Strict-Transport-Security', 'max-age=31536000');
}

/* failed logins: at most 10 per email and 30 per address in 15 minutes */
/* key → {n, until}. Entries are dropped as they expire, never all at once (clearing the whole table would let
   someone reset their own limits just by filling it). */
/* Wrong passwords for one account: the 5th in a row locks it for 1 minute, the 10th (and every 5th after that) for 5 minutes.
   The count starts again after a right password, a password reset, or 30 minutes without a wrong one. */
const pwLocks = new Map();   // email -> {n, last, until}
const PW_FORGET_MS = 30 * 60e3;
const pwLock = email => {
  const x = pwLocks.get(email), now = Date.now();
  if (!x) return 0;
  if (x.until <= now && now - x.last > PW_FORGET_MS) { pwLocks.delete(email); return 0; }
  return Math.max(0, Math.ceil((x.until - now) / 1000));
};
const pwWrong = email => {
  const now = Date.now(); let x = pwLocks.get(email);
  if (!x || (x.until <= now && now - x.last > PW_FORGET_MS)) x = { n: 0, last: 0, until: 0 };
  x.n++; x.last = now;
  if (x.n >= 10 && x.n % 5 === 0) x.until = now + 5 * 60e3;
  else if (x.n === 5) x.until = now + 60e3;
  pwLocks.delete(email); pwLocks.set(email, x);
  if (pwLocks.size > 50000) for (const [k, v] of pwLocks) if (v.until <= now && now - v.last > PW_FORGET_MS) pwLocks.delete(k);
  return Math.max(0, Math.ceil((x.until - now) / 1000));
};
const waitText = sec => sec > 60 ? `${Math.ceil(sec / 60)} minutes` : sec > 59 ? '1 minute' : `${sec} seconds`;
const lockedAnswer = (res, sec) => send(res, 429, { error: `Too many wrong passwords. Try again in ${waitText(sec)}.`, retryAfter: sec }, { 'Retry-After': String(sec) });
const fails = new Map();
const failKey = k => { const x = fails.get(k); return x && x.until > Date.now() ? x.n : 0; };
const addFail = (k, ms = 15 * 60e3) => {
  const now = Date.now(), x = fails.get(k);
  if (x && x.until > now) x.n++; else { fails.delete(k); fails.set(k, { n: 1, until: now + ms }); }
  if (fails.size > 50000) for (const [key, v] of fails) if (v.until <= now) fails.delete(key);
  if (fails.size > 200000) { let drop = fails.size - 150000; for (const key of fails.keys()) { if (drop-- <= 0) break; fails.delete(key); } }
};
/* the visitor's address: the connection's, or with ATC_TRUST_PROXY=on the one the proxy added last to X-Forwarded-For */
const ipOf = req => {
  if (TRUST_PROXY) { const f = String(req.headers['x-forwarded-for'] || '').split(',').map(x => x.trim()).filter(Boolean); if (f.length) return f[f.length - 1]; }
  return String(req.socket.remoteAddress || '');
};
/* a login for an email with no account takes as long as a wrong password, so the timing does not show which emails exist */
const DUMMY_HASH = await hashPassword(randomBytes(16).toString('hex'));

function meBody(user) {
  return { user: store.pub(user), portfolios: store.portfolios(user), signup: SIGNUP, storage: store.kind, mail: mailer.configured, needVerify: needsVerify(user),
    ...(needsVerify(user) ? { codeSeconds: store.codeLeft('verify', user.id) } : {}) };   // for the countdown; the code itself is only emailed
}
/* at most 5 emails per address and 20 per internet address in 15 minutes */
function mailLimited(req, email) {
  if (failKey('m:' + email) >= 5 || failKey('mi:' + ipOf(req)) >= 20) return true;
  addFail('m:' + email); addFail('mi:' + ipOf(req)); return false;
}
/* remember = false ("Remember me" not ticked): logged out when the browser is closed, and after 1 day at most */
const sessionCookie = async (req, user, remember = true) => {
  const s = await store.newSession(user.id, remember ? undefined : 1);
  return setCookie(req, s.token, remember ? s.maxAge : null);
};
async function logIn(req, res, user, extra = {}, remember = true) {
  return send(res, 200, { ...meBody(user), ...extra }, { 'Set-Cookie': await sessionCookie(req, user, remember) });
}
/* the first account also gets the PDFs saved before accounts existed */
async function claimFiles(u) {
  await mkdir(ownerFiles(u.id), { recursive: true });
  for (const f of await readdir(FILES, { withFileTypes: true })) if (f.isFile()) await rename(join(FILES, f.name), join(ownerFiles(u.id), f.name)).catch(() => {});
  feed.kick();
}
const pwProblem = pw => typeof pw !== 'string' || pw.length < 8 ? 'Use a password of at least 8 characters.' : pw.length > 200 ? 'That password is too long.' : '';
const ownerFiles = id => join(FILES, id);
/* uploaded files keep only a known type, and are always sent as a download in a sandbox, so a file can never
   act as a web page of this site (no stored XSS through an upload) */
const FILE_TYPES = new Set(['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'image/gif', 'text/csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel']);
const fileType = t => { t = String(t || '').split(';')[0].trim().toLowerCase(); return FILE_TYPES.has(t) ? t : 'application/octet-stream'; };
const FILE_HEADERS = { 'Content-Disposition': 'attachment', 'Content-Security-Policy': "default-src 'none'; sandbox" };
/* the address people open the site at (ATC_PUBLIC_URL, or the one in the browser) */
const publicBase = req => {
  const proto = isHttps(req) ? 'https' : 'http', host = String(fwdHost(req) || req.headers.host || `localhost:${PORT}`).split(',')[0].trim();
  return (process.env.ATC_PUBLIC_URL || `${proto}://${host}`).replace(/\/+$/, '');
};
const inviteLink = (req, token) => `${publicBase(req)}/?invite=${token}`;
const googleRedirect = req => publicBase(req) + '/api/auth/google/callback';
const GSTATE = 'atc_gstate';

/* ---- sign-up waiting for its email code ----
   With email set up, no account exists until the code emailed to the address is entered. Until then the details
   (name, email, password HASH, never the password) wait here, under a random token held in an HttpOnly cookie of
   the browser that signed up: someone else signing up with the same email gets their own token, so they can never
   finish (or change the password of) another person's sign-up. Kept 30 minutes; each code works 5. */
const PENDING = 'atc_signup', PENDING_PATH = '/api/auth/signup', PENDING_MS = 30 * 60e3;
const pendingSignups = new Map();   // token → { email, name, passHash, remember, until }
function pendingOf(req) {
  const t = String(cookies(req)[PENDING] || ''), s = t && pendingSignups.get(t);
  if (s && s.until > Date.now()) return { token: t, ...s };
  if (s) pendingSignups.delete(t);
  return null;
}
function addPending(s) {
  const now = Date.now();
  if (pendingSignups.size > 5000) for (const [k, v] of pendingSignups) if (v.until <= now) pendingSignups.delete(k);
  if (pendingSignups.size > 20000) pendingSignups.delete(pendingSignups.keys().next().value);
  const token = randomBytes(32).toString('base64url');
  pendingSignups.set(token, { ...s, until: now + PENDING_MS });
  return token;
}
async function sendSignupCode(token, email, name) {
  const code = store.newCode('signup', token);
  await mailer.send(email, `${code} is your ${siteName} code`, [`Hello ${name},`, `Enter this code in the tracker to confirm your email address and create your account. It works for ${CODE_MINUTES} minutes.`, 'If you did not sign up, ignore this email: no account is created.'], code);
}
const su_ = req => 'su:' + ipOf(req);   // new accounts per address (10 an hour)
/* create the account (all details checked, and with email set up the code confirmed) and log in */
async function finishSignup(req, res, { email, name, password, passHash, remember }) {
  const { user: u, claimed } = await store.createUser({ email, name, password, passHash, verified: true });
  addFail(su_(req), 3600e3);
  if (claimed) await claimFiles(u);   // PDFs saved before accounts existed move into the first account's folder
  else await giveDemo(u.id);
  console.log(`[auth] new account: ${email}${u.isAdmin ? ' (admin)' : ''}`);
  return send(res, 200, { ...meBody(u), claimed }, { 'Set-Cookie': [await sessionCookie(req, u, remember), pendingCookie(req, '')] });
}
const pendingCookie = (req, token) => setCookie(req, token, token ? PENDING_MS / 1000 : 0, PENDING, PENDING_PATH);

/* ---- copies kept before an import (the last 10 per user) ---- */
async function beforeImportFiles(ownerId) {
  const pre = `before-import-${ownerId}-`;
  return (await readdir(BACKUPS)).filter(f => f.startsWith(pre) && f.endsWith('.json')).sort((x, y) => +y.slice(pre.length, -5) - +x.slice(pre.length, -5));
}
async function saveBeforeImport(ownerId) {
  const docs = store.snapshot(ownerId, 'edit').docs;
  if (!Object.keys(docs).length) return;
  const name = `before-import-${ownerId}-${Date.now()}.json`;
  await writeFile(join(BACKUPS, name), JSON.stringify({ format: 'atc-portfolio-backup', version: 1, exportedAt: new Date().toISOString(), source: 'before-import', docs, blobs: {} }));
  for (const f of (await beforeImportFiles(ownerId)).slice(10)) await unlink(join(BACKUPS, f)).catch(() => {});
}

/* ---- API ---- */
async function api(req, res, url) {
  const p = url.pathname.slice(4) || '/', client = String(req.headers['x-client-id'] || '');
  const write = !['GET', 'HEAD'].includes(req.method);
  if (write && !sameOrigin(req)) return send(res, 403, { error: 'Request from another site.' });
  /* at most 1200 API calls a minute from one address (the open tracker makes about 15) */
  const rq = 'rq:' + ipOf(req);
  if (failKey(rq) >= 1200) return send(res, 429, { error: 'Too many requests. Wait a minute and try again.' }, { 'Retry-After': '60' });
  addFail(rq, 60e3);
  const token = cookies(req)[COOKIE];
  const user = store.sessionUser(token);

  /* counts and database state only for the admin; everyone else just learns that the server is up */
  if (p === '/health') return send(res, 200, user && user.isAdmin ? { ok: true, ...store.stats(), db: store.dbStatus() } : { ok: true });

  /* ---- sign up, log in, log out ---- */
  if (p === '/auth/me') return user ? send(res, 200, meBody(user)) : send(res, 401, { error: 'Not logged in', signup: SIGNUP, firstUser: store.userCount() === 0, mail: mailer.configured, google: google.configured });
  if (p === '/auth/signup' && req.method === 'POST') {
    const b = await readJson(req, SMALL_MAX), email = normEmail(b.email), name = cleanName(b.name), su = su_(req);
    if (!SIGNUP && store.userCount() > 0) return send(res, 403, { error: 'New accounts are turned off on this server. Ask the admin.' });
    if (!name) return send(res, 400, { error: 'Enter your name.' });
    if (!validEmail(email)) return send(res, 400, { error: 'Enter a valid email address.' });
    const bad = pwProblem(b.password); if (bad) return send(res, 400, { error: bad });
    if (store.userByEmail(email)) return send(res, 409, { error: 'An account with this email already exists. Log in instead.' });
    if (failKey(su) >= 10) return send(res, 429, { error: 'Too many new accounts from this network. Try again in an hour.' });   // 10 an hour per address
    if (VERIFY) {   // no account yet: first the code sent to this email must be entered (/auth/signup/verify)
      if (mailLimited(req, email)) return send(res, 429, { error: 'Too many emails asked for. Wait 15 minutes and try again.' });
      const old = pendingOf(req); if (old) pendingSignups.delete(old.token);   // signing up again replaces this browser's earlier try
      const token = addPending({ email, name, passHash: await hashPassword(b.password), remember: b.remember !== false });
      try { await sendSignupCode(token, email, name); }
      catch (e) { pendingSignups.delete(token); console.error('[mail]', e.message); return send(res, 502, { error: 'The code email could not be sent. Check the email address, or try again later.' }); }
      return send(res, 200, { pending: true, email, codeSeconds: store.codeLeft('signup', token) }, { 'Set-Cookie': pendingCookie(req, token) });
    }
    return finishSignup(req, res, { email, name, password: b.password, remember: b.remember !== false });
  }
  /* the code from the sign-up email: only now is the account created */
  if (p === '/auth/signup/verify' && req.method === 'POST') {
    const s = pendingOf(req);
    if (!s) return send(res, 400, { error: 'This sign-up has expired. Fill in the form again.', restart: true }, { 'Set-Cookie': pendingCookie(req, '') });
    const r = store.checkCode('signup', s.token, (await readJson(req, SMALL_MAX)).code);
    if (r !== 'ok') return send(res, 400, { error: r === 'wrong' ? 'That code is wrong. Check the latest email.' : 'The code has expired or was tried too often. Send a new one.', codeSeconds: store.codeLeft('signup', s.token) });
    pendingSignups.delete(s.token);
    if (store.userByEmail(s.email)) return send(res, 409, { error: 'An account with this email already exists. Log in instead.', restart: true }, { 'Set-Cookie': pendingCookie(req, '') });
    if (failKey(su_(req)) >= 10) return send(res, 429, { error: 'Too many new accounts from this network. Try again in an hour.' });
    return finishSignup(req, res, s);
  }
  if (p === '/auth/signup/resend' && req.method === 'POST') {
    const s = pendingOf(req);
    if (!s) return send(res, 400, { error: 'This sign-up has expired. Fill in the form again.', restart: true }, { 'Set-Cookie': pendingCookie(req, '') });
    if (mailLimited(req, s.email)) return send(res, 429, { error: 'Too many emails asked for. Wait 15 minutes and try again.' });
    try { await sendSignupCode(s.token, s.email, s.name); } catch (e) { console.error('[mail]', e.message); return send(res, 502, { error: 'The email could not be sent. Try again later.' }); }
    return send(res, 200, { ok: true, codeSeconds: store.codeLeft('signup', s.token) });
  }
  if (p === '/auth/login' && req.method === 'POST') {
    const b = await readJson(req, SMALL_MAX), email = normEmail(b.email), ip = ipOf(req), pw = String(b.password || '');
    const lock = pwLock(email);
    if (lock) return lockedAnswer(res, lock);
    if (failKey('i:' + ip) >= 30) return send(res, 429, { error: 'Too many wrong passwords. Wait 15 minutes and try again.' });
    const u = store.userByEmail(email);
    const ok = u ? await checkPassword(pw, u.pass) : (await checkPassword(pw, DUMMY_HASH), false);
    if (!ok) {
      addFail('i:' + ip);
      const wait = pwWrong(email);
      if (wait) return lockedAnswer(res, wait);
      const n = pwLocks.get(email).n, left = n < 5 ? 5 - n : 5 - (n % 5);
      return send(res, 401, { error: `Wrong email or password.${left <= 2 ? ` ${left} more wrong ${left === 1 ? 'try' : 'tries'} and login stops for ${n < 5 ? '1 minute' : '5 minutes'}.` : ''}` });
    }
    pwLocks.delete(email); fails.delete('e:' + email);
    if (needsRehash(u.pass)) await store.rehash(u.id, pw).catch(e => console.error('[auth] could not upgrade the password hash:', e.message));
    return logIn(req, res, u, {}, b.remember !== false);
  }
  /* forgot password: a code by email, then a new password */
  if (p === '/auth/forgot' && req.method === 'POST') {
    if (!mailer.configured) return send(res, 400, { error: 'Email is not set up on this server. Ask the admin to reset your password.' });
    const email = normEmail((await readJson(req, SMALL_MAX)).email);
    if (!validEmail(email)) return send(res, 400, { error: 'Enter a valid email address.' });
    if (mailLimited(req, email)) return send(res, 429, { error: 'Too many emails asked for. Wait 15 minutes and try again.' });
    const u = store.userByEmail(email);
    if (u) { try { await sendCode(u, 'reset'); } catch (e) { console.error('[mail]', e.message); return send(res, 502, { error: 'The email could not be sent. Try again later, or ask the admin.' }); } }
    return send(res, 200, { ok: true, codeSeconds: CODE_MINUTES * 60 });   // the same answer whether the account exists or not
  }
  if (p === '/auth/reset' && req.method === 'POST') {
    const b = await readJson(req, SMALL_MAX), u = store.userByEmail(b.email);
    const bad = pwProblem(b.password); if (bad) return send(res, 400, { error: bad });
    const r = u ? store.checkCode('reset', u.id, b.code) : 'expired';
    if (r !== 'ok') return send(res, 400, { error: r === 'wrong' ? 'That code is wrong. Check the latest email.' : 'The code has expired or was tried too often. Ask for a new one.', codeSeconds: u ? store.codeLeft('reset', u.id) : 0 });
    await store.setPassword(u.id, b.password);   // logs out every device
    await store.setVerified(u.id);               // the code came to this email, so the email is confirmed
    fails.delete('e:' + normEmail(b.email)); pwLocks.delete(normEmail(b.email));
    console.log(`[auth] password reset by email: ${u.email}`);
    return logIn(req, res, u);
  }
  if (p === '/auth/logout' && req.method === 'POST') {
    if (token) await store.endSession(token);
    return send(res, 200, { ok: true }, { 'Set-Cookie': setCookie(req, '', 0) });
  }

  /* ---- Continue with Google ---- */
  if (p === '/auth/google/start') {
    if (!google.configured) return html(res, 400, 'Google sign-in is not set up', 'Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to the .env file, then restart the server.');
    const state = randomBytes(24).toString('base64url'), remember = url.searchParams.get('remember') === '0' ? '0' : '1';
    res.writeHead(302, { Location: google.authUrl(googleRedirect(req), state), 'Cache-Control': 'no-store',
      'Set-Cookie': setCookie(req, state + '.' + remember, 600, GSTATE, '/api/auth/google') });
    return res.end();
  }
  if (p === '/auth/google/callback') {
    const back = (msg, cookie) => {   // to the tracker, with the error (if any) shown on the login page
      const h = { Location: '/' + (msg ? '?gerr=' + encodeURIComponent(msg) : ''), 'Cache-Control': 'no-store', 'Set-Cookie': [setCookie(req, '', 0, GSTATE, '/api/auth/google')] };
      if (cookie) h['Set-Cookie'].push(cookie);
      res.writeHead(302, h); return res.end();
    };
    const [state, remember] = String(cookies(req)[GSTATE] || '').split('.');
    if (url.searchParams.get('error')) return back('Google sign-in was cancelled.');
    if (!state || state !== url.searchParams.get('state')) return back('Google sign-in took too long or was started in another browser. Try again.');
    if (!google.configured) return back('Google sign-in is not set up on this server.');
    let g;
    try { g = await google.profile(String(url.searchParams.get('code') || ''), googleRedirect(req)); }
    catch (e) { console.error('[google]', e.message); return back('Google sign-in failed. Try again.'); }
    const email = normEmail(g.email);
    let u = store.userByEmail(email);
    if (!u) {
      if (!SIGNUP && store.userCount() > 0) return back(`There is no account for ${email}, and new accounts are turned off on this server. Ask the admin.`);
      const r = await store.createUser({ email, name: g.name, password: randomBytes(24).toString('base64url'), verified: true });   // the password is unknown to anyone; "Forgot password" can set one
      u = r.user;
      if (r.claimed) await claimFiles(u); else await giveDemo(u.id);
      console.log(`[auth] new account with Google: ${email}${u.isAdmin ? ' (admin)' : ''}`);
    } else if (u.verified === false) await store.setVerified(u.id);   // Google has confirmed this email
    fails.delete('e:' + email);
    return back('', await sessionCookie(req, u, remember !== '0'));
  }

  /* prices for Local mode on this computer work without an account */
  if (!user && isLoopback(req) && (p === '/market' || p === '/market/status')) {
    if (p === '/market/status') return send(res, 200, { ...market.status(), feed: { enabled: false }, canLogin: false });
    try { return send(res, 200, await market.handle(await readJson(req))); }
    catch (e) { return send(res, e.status || 502, { error: e.message || 'Price source error', retryable: !!e.retryable, auth: !!e.auth }); }
  }
  if (p === '/kite/callback' && !user) return html(res, 401, 'Not logged in', 'Log in to the tracker first, then connect Kite again from the Data panel.');
  /* ---- the demo, for visitors without an account (X-Portfolio: demo): view only ---- */
  if (!user && String(req.headers['x-portfolio'] || '') === DEMO_OWNER) {
    if (p === '/market' && req.method === 'POST') {   // prices and charts for the demo page: at most 300 requests per 15 minutes per address
      const k = 'dm:' + ipOf(req);
      if (failKey(k) >= 300) return send(res, 429, { error: 'Too many price requests. Wait a few minutes.' });
      addFail(k);
      const b = await readJson(req);
      if (!['ltp', 'ohlc', 'quote', 'historical'].includes(b && b.mode)) return send(res, 403, { error: 'Create a free account to search for stocks.' });
      try { return send(res, 200, await market.handle(b)); }
      catch (e) { return send(res, e.status || 502, { error: e.message || 'Price source error', retryable: !!e.retryable }); }
    }
    if (write) return send(res, 403, { error: 'This is a demo, so changes are not saved. Create a free account to track your own portfolio.' });
    if (p === '/me') return send(res, 200, { id: 'guest', name: 'Guest', email: '', canEdit: false, isOwner: false, portfolio: DEMO_OWNER, ownerName: 'Demo', ownerEmail: '', demo: true });
    if (p === '/snapshot') return send(res, 200, store.snapshot(DEMO_OWNER, 'view'));
    if (p === '/changes') return send(res, 200, store.changes(DEMO_OWNER, +url.searchParams.get('since') || 0, client, 'view'));
    if (p === '/market/status') return send(res, 200, { ...market.status(), feed: feed.status(DEMO_OWNER), canLogin: false });
    if (p === '/files') return send(res, 200, { files: [] });
    if (p.startsWith('/docs/')) {
      const path = decodeURIComponent(p.slice(6)), d = store.docsOf(DEMO_OWNER);
      return validPath(path) && d.has(path) ? send(res, 200, { id: path.split('/')[1], data: d.get(path) }) : send(res, 404, { error: 'Not found' });
    }
    return send(res, 403, { error: 'Not part of the demo. Create a free account to use this.' });
  }
  if (!user) return send(res, 401, { error: 'Please log in.' });

  /* ---- email verification: until the code from the sign-up email is entered, only these calls work ---- */
  if (p === '/auth/verify' && req.method === 'POST') {
    if (!needsVerify(user)) return send(res, 200, meBody(user));
    const r = store.checkCode('verify', user.id, (await readJson(req, SMALL_MAX)).code);
    if (r !== 'ok') return send(res, 400, { error: r === 'wrong' ? 'That code is wrong. Check the latest email.' : 'The code has expired or was tried too often. Send a new one.', codeSeconds: store.codeLeft('verify', user.id) });
    await store.setVerified(user.id);
    return send(res, 200, meBody(user));
  }
  if (p === '/auth/verify/resend' && req.method === 'POST') {
    if (!needsVerify(user)) return send(res, 200, { ok: true });
    if (mailLimited(req, user.email)) return send(res, 429, { error: 'Too many emails asked for. Wait 15 minutes and try again.' });
    try { await sendCode(user, 'verify'); } catch (e) { console.error('[mail]', e.message); return send(res, 502, { error: 'The email could not be sent. Try again later.' }); }
    return send(res, 200, { ok: true, codeSeconds: store.codeLeft('verify', user.id) });
  }
  if (needsVerify(user) && !p.startsWith('/auth/')) return send(res, 403, { error: 'Confirm your email address first (enter the code we emailed you).', needVerify: true });

  /* ---- account ---- */
  if (p === '/auth/password' && req.method === 'POST') {
    const b = await readJson(req, SMALL_MAX);
    if (!(await checkPassword(String(b.current || ''), user.pass))) return send(res, 400, { error: 'The current password is wrong.' });
    const bad = pwProblem(b.next); if (bad) return send(res, 400, { error: bad });
    await store.setPassword(user.id, b.next);   // logs out every other device
    return logIn(req, res, user);
  }
  if (p === '/auth/name' && req.method === 'POST') { await store.setName(user.id, (await readJson(req, SMALL_MAX)).name); return send(res, 200, meBody(user)); }

  /* ---- Day report by email (for the logged-in account, about their own portfolios) ---- */
  if (p === '/report/schedule' && req.method === 'GET') {
    return send(res, 200, { settings: { ...REPORT_DEFAULTS, ...(store.getSetting(user.id, 'dayReport') || {}) }, email: user.email, ...reports.status() });
  }
  if (p === '/report/schedule' && req.method === 'POST') {
    const s = cleanSettings(await readJson(req), store.getSetting(user.id, 'dayReport') || REPORT_DEFAULTS, user.email);
    await store.setSetting(user.id, 'dayReport', s);
    return send(res, 200, { settings: s, email: user.email, ...reports.status() });
  }
  if (p === '/report/send' && req.method === 'POST') {
    if (Date.now() - (sendNowAt.get(user.id) || 0) < 60e3) return send(res, 429, { error: 'A report was just sent. Wait a minute before sending another.' });
    const b = await readJson(req), pf = String(b.pf || 'all').slice(0, 100);
    const cc = b.cc !== undefined ? cleanCc(b.cc, user.email) : ((store.getSetting(user.id, 'dayReport') || {}).cc || []);
    sendNowAt.set(user.id, Date.now());
    try { return send(res, 200, await reports.send(user, pf, cc)); }
    catch (e) { console.error('[day report]', e.message); return send(res, 502, { error: 'The report could not be sent: ' + e.message }); }
  }

  /* ---- SLBM list by email (More → SLBM list): the user's shares in NSE's SLB list, every morning ---- */
  if (p === '/slbm/schedule' && req.method === 'GET') {
    return send(res, 200, { settings: { ...SLB_DEFAULTS, ...(store.getSetting(user.id, 'slbMail') || {}) }, email: user.email, ...reports.status() });
  }
  if (p === '/slbm/schedule' && req.method === 'POST') {
    const s = cleanSettings(await readJson(req, SMALL_MAX), store.getSetting(user.id, 'slbMail') || SLB_DEFAULTS, user.email, SLB_DEFAULTS);
    await store.setSetting(user.id, 'slbMail', s);
    return send(res, 200, { settings: s, email: user.email, ...reports.status() });
  }
  if (p === '/slbm/send' && req.method === 'POST') {
    if (Date.now() - (slbSendAt.get(user.id) || 0) < 60e3) return send(res, 429, { error: 'The list was just sent. Wait a minute before sending it again.' });
    const b = await readJson(req, SMALL_MAX);
    const cc = b.cc !== undefined ? cleanCc(b.cc, user.email) : ((store.getSetting(user.id, 'slbMail') || {}).cc || []);
    slbSendAt.set(user.id, Date.now());
    try { return send(res, 200, await reports.send(user, 'all', cc, 'slbMail')); }
    catch (e) { console.error('[slbm mail]', e.message); return send(res, 502, { error: 'The SLBM list could not be sent: ' + e.message }); }
  }

  /* ---- sharing my portfolio ---- */
  if (p === '/shares' && req.method === 'GET') {
    return send(res, 200, { shares: store.sharesOf(user.id).map(s => ({ email: s.email, accepted: !!s.userId, acceptedAt: s.acceptedAt, link: inviteLink(req, s.token) })) });
  }
  if (p === '/shares' && req.method === 'POST') {
    const email = normEmail((await readJson(req, SMALL_MAX)).email);
    if (!validEmail(email)) return send(res, 400, { error: 'Enter a valid email address.' });
    if (email === user.email) return send(res, 400, { error: 'That is your own email.' });
    if (store.sharesOf(user.id).length >= 50) return send(res, 400, { error: 'You can share with at most 50 people.' });
    const s = await store.addShare(user.id, email), link = inviteLink(req, s.token);
    let emailed = false;
    if (mailer.configured && !mailLimited(req, email)) {
      try {
        await mailer.send(email, `${user.name} shared their portfolio with you`, [
          `${user.name} (${user.email}) has let you view their portfolio on ${siteName}.`,
          `Open this link, then log in or create an account with this email address (${email}):`, link,
          'You can only view it; nothing can be changed.']);
        emailed = true;
      } catch (e) { console.error('[mail]', e.message); }
    }
    return send(res, 200, { email: s.email, accepted: !!s.userId, link, emailed });
  }
  if (p.startsWith('/shares/') && req.method === 'DELETE') { await store.removeShare(user.id, decodeURIComponent(p.slice(8))); return send(res, 200, { ok: true }); }
  if (p === '/invite/accept' && req.method === 'POST') {
    try { const s = await store.acceptShare(String((await readJson(req, SMALL_MAX)).token || ''), user); return send(res, 200, { ownerId: s.ownerId, ...meBody(user) }); }
    catch (e) { return send(res, e.status || 400, { error: e.message, inviteEmail: e.inviteEmail }); }
  }

  /* ---- admin ---- */
  if (p.startsWith('/admin/')) {
    if (!user.isAdmin) return send(res, 404, { error: 'Unknown API call' });   // to anyone else these do not exist
    if (p === '/admin/users') return send(res, 200, { users: store.adminUsers() });
    /* remove an account for good: the account, its portfolio, its uploaded files and the copies kept before imports */
    const del = /^\/admin\/users\/([a-f0-9]+)$/.exec(p);
    if (del && req.method === 'DELETE') {
      if (del[1] === user.id) return send(res, 400, { error: 'You cannot remove your own account.' });
      let gone;
      try { gone = await store.removeUser(del[1]); }
      catch (e) { return send(res, e.status || 500, { error: e.message }); }
      if (!gone) return send(res, 404, { error: 'No such user.' });
      feed.forget(gone.id);
      await rm(ownerFiles(gone.id), { recursive: true, force: true }).catch(e => console.error('[admin] could not delete files of', gone.email, e.message));
      for (const f of await beforeImportFiles(gone.id).catch(() => [])) await unlink(join(BACKUPS, f)).catch(() => {});
      console.log(`[admin] ${user.email} removed the account ${gone.email}`);
      return send(res, 200, { ok: true, email: gone.email });
    }
    const m = /^\/admin\/users\/([a-f0-9]+)\/password$/.exec(p);
    if (m && req.method === 'POST') {
      const pw = randomBytes(6).toString('base64url');
      if (!(await store.setPassword(m[1], pw))) return send(res, 404, { error: 'No such user.' });
      return send(res, 200, { password: pw });
    }
  }

  /* ---- which portfolio: the user's own, or one shared with them (X-Portfolio header) ---- */
  const ownerId = String(req.headers['x-portfolio'] || url.searchParams.get('pf') || user.id);
  const role = store.access(user, ownerId);
  if (!role) return send(res, 403, { error: 'This portfolio is not shared with you.' });
  const isEditor = role === 'edit';

  /* live prices */
  if (p === '/market' && req.method === 'POST') {
    try { return send(res, 200, await market.handle(await readJson(req))); }
    catch (e) { return send(res, e.status || 502, { error: e.message || 'Price source error', retryable: !!e.retryable, auth: !!e.auth }); }
  }
  if (p === '/market/status') return send(res, 200, { ...market.status(), feed: feed.status(ownerId), canLogin: !!user.isAdmin && market.kite.configured });
  /* NSE SLB lists for the SLBM list page (only the two SLB endpoints; answers kept 15 minutes) */
  if (p === '/slb' && req.method === 'GET') {
    const path = slbPath(url.searchParams.get('kind'), url.searchParams.get('series'));
    if (!path) return send(res, 400, { error: 'Unknown SLB list.' });
    let text;
    try { text = await slbFetch(path); }
    catch (e) { return send(res, e.status || 502, { error: e.message || 'NSE error', retryable: true }); }
    return send(res, 200, Buffer.from(text, 'utf-8'), { 'Content-Type': 'application/json; charset=utf-8' });
  }
  if (p === '/market/watch' && req.method === 'POST') {
    if (!isEditor) return send(res, 403, { error: 'View-only access.' });
    return send(res, 200, feed.setWatch(ownerId, await readJson(req)));
  }
  if (p === '/kite/login') {
    if (!user.isAdmin) return html(res, 403, 'Not allowed', 'Only the admin (the first account) can log in to Kite. Kite prices are then used for everyone.');
    const u = market.kite.loginUrl();
    if (!u) return html(res, 400, 'Kite Connect is not set up', 'Add KITE_API_KEY and KITE_API_SECRET to the .env file, then restart the server. Until then prices come from Yahoo Finance.');
    res.writeHead(302, { Location: u, 'Cache-Control': 'no-store' }); return res.end();
  }
  if (p === '/kite/callback') {
    if (!user.isAdmin) return html(res, 403, 'Not allowed', 'Only the admin can log in to Kite.');
    const tok = url.searchParams.get('request_token');
    if (url.searchParams.get('status') !== 'success' || !tok) return html(res, 400, 'Kite login was cancelled', 'Prices keep coming from Yahoo Finance. Try again from the Data panel.');
    try { const s = await market.kite.createSession(tok); feed.kick(); return html(res, 200, 'Kite is connected', `Logged in as ${esc(s.user_name || s.user_id || '')}. Live prices now come from Kite until about 6 AM tomorrow.`); }
    catch (e) { return html(res, 400, 'Kite login failed', esc(e.message || e)); }
  }
  if (p === '/kite/logout' && req.method === 'POST') {
    if (!user.isAdmin) return send(res, 403, { error: 'Admin only.' });
    market.kite.logout(''); return send(res, 200, { ok: true });
  }

  /* records */
  if (write && !isEditor) return send(res, 403, { error: 'View-only access: changes are not allowed.' });
  if (p === '/me') {
    const o = store.user(ownerId);
    return send(res, 200, { id: user.id, name: user.name, email: user.email, canEdit: isEditor, isOwner: isEditor, portfolio: ownerId, ownerName: o ? o.name : '', ownerEmail: o ? o.email : '' });
  }
  if (p === '/snapshot') return send(res, 200, store.snapshot(ownerId, role));
  if (p === '/changes') return send(res, 200, store.changes(ownerId, +url.searchParams.get('since') || 0, client, role));
  if (p.startsWith('/docs/')) {
    const path = decodeURIComponent(p.slice(6));
    if (!validPath(path)) return send(res, 400, { error: 'Bad record path' });
    if (path.startsWith('cnpass/') && !isEditor) return send(res, 403, { error: 'Owner only' });
    if (req.method === 'GET') { const d = store.docsOf(ownerId); return d.has(path) ? send(res, 200, { id: path.split('/')[1], data: d.get(path) }) : send(res, 404, { error: 'Not found' }); }
    if (req.method === 'PUT') {
      const b = await readJson(req);
      if (b.data === undefined) return send(res, 400, { error: 'No data' });
      const r = store.put(ownerId, path, b.data, client); await r.saved;
      if (path.startsWith('trades/') || path === 'live/symbols') feed.kick();   // a new trade or symbol: price it now
      return send(res, 200, { ok: true, seq: r.seq });
    }
    if (req.method === 'DELETE') { const r = store.put(ownerId, path, null, client); await r.saved; return send(res, 200, { ok: true, seq: r.seq }); }
  }
  /* Import replaces the whole portfolio. A copy of it is kept first (in the backup-file format, so it can also be
     imported from the Data panel), and "Undo last import" puts that copy back. */
  if (p === '/import' && req.method === 'POST') {
    const { docs } = await readJson(req, BODY_MAX);
    if (!docs || typeof docs !== 'object') return send(res, 400, { error: 'No records' });
    await saveBeforeImport(ownerId);
    const clean = {}; for (const [k, v] of Object.entries(docs)) if (validPath(k) && v != null) clean[k] = v;
    const count = await store.replaceAll(ownerId, clean);
    feed.kick();
    return send(res, 200, { ok: true, count });
  }
  if (p === '/import/undo' && req.method === 'GET') {
    const f = (await beforeImportFiles(ownerId))[0];
    return send(res, 200, f ? { available: true, at: new Date(+f.split('-').pop().split('.')[0]).toISOString() } : { available: false });
  }
  if (p === '/import/undo' && req.method === 'POST') {
    const f = (await beforeImportFiles(ownerId))[0];
    if (!f) return send(res, 404, { error: 'There is no import to undo.' });
    const j = JSON.parse(await readFile(join(BACKUPS, f), 'utf8'));
    await saveBeforeImport(ownerId);   // so the undo can itself be undone
    await unlink(join(BACKUPS, f)).catch(() => {});
    const count = await store.replaceAll(ownerId, j.docs || {});
    feed.kick();
    return send(res, 200, { ok: true, count });
  }
  const dir = ownerFiles(ownerId);
  if (p === '/files' && req.method === 'GET') return send(res, 200, { files: existsSync(dir) ? (await readdir(dir)).filter(f => !f.endsWith('.type')) : [] });
  if (p === '/files' && req.method === 'POST') {
    const id = randomBytes(16).toString('hex'), body = await readBody(req, FILE_MAX);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, id), body); await writeFile(join(dir, id + '.type'), fileType(req.headers['content-type']));
    return send(res, 200, { id, size: body.length });
  }
  if (p.startsWith('/files/')) {
    const id = decodeURIComponent(p.slice(7)); if (!validId(id)) return send(res, 400, { error: 'Bad file id' });
    const f = join(dir, id);
    if (req.method === 'GET') {
      if (!existsSync(f)) return send(res, 404, { error: 'Not found' });
      let type = 'application/octet-stream'; try { type = fileType(await readFile(f + '.type', 'utf8')); } catch (e) {}
      return send(res, 200, await readFile(f), { 'Content-Type': type, ...FILE_HEADERS });
    }
    if (req.method === 'PUT') { await mkdir(dir, { recursive: true }); await writeFile(f, await readBody(req, FILE_MAX)); await writeFile(f + '.type', fileType(req.headers['content-type'])); return send(res, 200, { ok: true }); }
    if (req.method === 'DELETE') { for (const x of [f, f + '.type']) try { await unlink(x); } catch (e) {} return send(res, 200, { ok: true }); }
  }
  return send(res, 404, { error: 'Unknown API call' });
}

async function staticFile(req, res, url) {
  let f = resolve(join(DIST, decodeURIComponent(url.pathname)));
  if (f !== DIST && !f.startsWith(DIST + sep)) return send(res, 403, { error: 'Forbidden' });
  let found = true;
  try { if ((await stat(f)).isDirectory()) f = join(f, 'index.html'); } catch (e) { found = false; }
  if (!existsSync(join(DIST, 'index.html'))) return html(res, 404, 'The app is not built yet', 'Run <b>npm start</b> (it builds the app first), or use <b>npm run dev</b> and open http://localhost:5173.');
  if (!found || !existsSync(f)) {   // the app lives at "/" only (its pages are #addresses): any other address is "Page not found"
    const nf = join(DIST, '404.html');
    if (!existsSync(nf)) return send(res, 404, { error: 'Not found' });
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    return createReadStream(nf).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream', 'Cache-Control': f.includes(sep + 'assets' + sep) ? 'public, max-age=31536000, immutable' : 'no-cache' });
  createReadStream(f).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const isApi = url.pathname === '/api' || url.pathname.startsWith('/api/');
    securityHeaders(req, res, isApi);
    if (isApi) return await api(req, res, url);
    return await staticFile(req, res, url);
  } catch (e) {
    if (!e.status) console.error(e);
    if (e.status === 413 && !res.headersSent) {   // the rest of the body is never read: answer, then drop the connection
      res.on('finish', () => req.socket.destroy());
      return send(res, 413, { error: e.message }, { Connection: 'close' });
    }
    if (!res.headersSent) send(res, e.status || 500, { error: e.status ? e.message : 'Server error' });
  }
});
server.on('error', e => {
  if (e.code === 'EADDRINUSE') console.error(`Port ${PORT} is already in use: the server is probably already running. Close the other window, or set PORT=8788 in .env.`);
  else console.error(e);
  process.exit(1);
});
server.listen(PORT, HOST, () => {
  const where = HOST === '0.0.0.0' ? 'localhost' : HOST;
  console.log(`ATC Portfolio Tracker server: http://${where}:${PORT}`);
  console.log(`Data saved in: ${store.label}  ·  ${store.stats().users} account(s)${store.stats().users ? '' : ' (the first one to sign up becomes the admin)'}`);
  const ms = market.status();
  if (!mailer.configured) console.log('Email: not set up (SMTP_HOST in .env), so no verification or "forgot password" emails. The admin resets passwords.');
  else mailer.verify().then(r => console.log(r === 'ok' ? `Email: ready (${process.env.SMTP_USER || process.env.SMTP_HOST})` : r === 'console' ? 'Email: SMTP_HOST=console, emails are printed here instead of sent' : `Email: could NOT log in to ${process.env.SMTP_HOST}: ${r}\n  Check SMTP_USER / SMTP_PASS in .env (Gmail needs an App password).`));
  console.log(`Live prices from: ${ms.kite.loggedIn ? 'Kite Connect' : ms.yahoo ? 'Yahoo Finance' : 'none'}${ms.kite.configured && !ms.kite.loggedIn ? ' (the admin can log in to Kite from the Data panel)' : ''}`);
  feed.start();
  reports.start();
  const rs = reports.status();
  if (!rs.browser) console.log('Day report emails: no Chrome or Edge found (set ATC_BROWSER_PATH in .env), so they cannot be made.');
});

let stopping = false;
async function shutdown() {
  if (stopping) return; stopping = true;
  feed.stop();
  reports.stop();
  server.close();
  if (store.kind === 'file') store.flushSync();
  else await Promise.race([store.close(), new Promise(r => setTimeout(r, 5000))]);
  console.log('Data saved. Server stopped.');
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
process.on('SIGBREAK', shutdown);   // Windows: Ctrl+Break / closing the console
