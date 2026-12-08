/* Day report by email: each user can have the tracker's Day report (More → Day report) emailed to their
   own account email at a time they choose (IST), on weekdays or every day.
   The report is made exactly as the page makes it: the server opens the tracker in a hidden browser
   (Chrome or Edge, found automatically or set with ATC_BROWSER_PATH), logged in as that user, takes the
   report from it and emails it. Settings are kept with the account (user.settings.dayReport).
   The SLBM list (More → SLBM list) is emailed the same way (user.settings.slbMail): the hidden browser
   gets the day's list from NSE for the user's shares and takes the email from the page (slbMailMake). */
import { existsSync } from 'node:fs';
import { istParts, istDay } from './market/common.mjs';
import { normEmail, validEmail } from './store/core.mjs';

const BROWSERS = [
  process.env.ATC_BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  process.env.LOCALAPPDATA && `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/microsoft-edge',
  '/snap/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
].filter(Boolean);
export const findBrowser = () => BROWSERS.find(p => { try { return existsSync(p); } catch (e) { return false; } }) || null;

export const DEFAULTS = { enabled: false, time: '16:00', days: 'weekdays', pf: 'all', cc: [], lastSentDay: '', lastSentAt: '', lastError: '' };
export const SLB_DEFAULTS = { enabled: false, time: '09:30', days: 'weekdays', cc: [], lastSentDay: '', lastSentAt: '', lastError: '' };
export const MAX_CC = 10;
/* what can be emailed on a schedule: the setting it is kept under, and its defaults */
const KINDS = { dayReport: DEFAULTS, slbMail: SLB_DEFAULTS };

/* "a@x.com, b@y.com; c@z.com" or ["a@x.com", …] → checked, without repeats and without the account's own email */
export function cleanCc(v, own = '') {
  const list = (Array.isArray(v) ? v : String(v || '').split(/[\s,;]+/)).map(normEmail).filter(Boolean);
  const bad = list.filter(e => !validEmail(e));
  if (bad.length) throw Object.assign(new Error(`Not a valid email address: ${bad.join(', ')}`), { status: 400 });
  const out = [...new Set(list)].filter(e => e !== normEmail(own));
  if (out.length > MAX_CC) throw Object.assign(new Error(`At most ${MAX_CC} addresses in CC.`), { status: 400 });
  return out;
}
const CATCH_UP_MIN = 180;   // if the server was off at the set time, the report still goes out up to 3 hours later
const pad = n => String(n).padStart(2, '0');

export function cleanSettings(b, old = DEFAULTS, own = '', defaults = DEFAULTS) {
  const s = { ...defaults, ...old };
  if (b.cc !== undefined) s.cc = cleanCc(b.cc, own);
  if (b.enabled !== undefined) s.enabled = !!b.enabled;
  if (b.time !== undefined) { const m = /^(\d{1,2}):(\d{2})$/.exec(String(b.time)); if (!m || +m[1] > 23 || +m[2] > 59) throw Object.assign(new Error('Choose a time like 16:00.'), { status: 400 }); s.time = `${pad(+m[1])}:${m[2]}`; }
  if (b.days !== undefined) { if (!['weekdays', 'daily'].includes(b.days)) throw Object.assign(new Error('Choose weekdays or every day.'), { status: 400 }); s.days = b.days; }
  if (b.pf !== undefined && 'pf' in defaults) { const pf = String(b.pf || 'all'); if (pf.length > 100) throw Object.assign(new Error('Bad portfolio.'), { status: 400 }); s.pf = pf; }
  return s;
}

/* is it time to send today's report? */
function due(s, now = new Date()) {
  if (!s || !s.enabled) return false;
  const t = istParts(now), today = istDay(now), wd = t.getUTCDay();
  if (s.lastSentDay === today) return false;
  if (s.days === 'weekdays' && (wd === 0 || wd === 6)) return false;
  const [h, m] = s.time.split(':').map(Number), mins = t.getUTCHours() * 60 + t.getUTCMinutes(), at = h * 60 + m;
  return mins >= at && mins - at <= CATCH_UP_MIN;
}

export function createDayReports({ store, mailer, baseUrl }) {
  let browser = null, closeTimer = null, chain = Promise.resolve(), timer = null;
  const st = { browserPath: findBrowser(), running: 0, lastRun: null };

  async function getBrowser() {
    clearTimeout(closeTimer);
    if (browser && browser.connected) return browser;
    if (!st.browserPath) throw new Error('No Chrome or Edge was found on the server. Install one, or set ATC_BROWSER_PATH in .env.');
    const puppeteer = (await import('puppeteer-core')).default;
    browser = await puppeteer.launch({ executablePath: st.browserPath, headless: true, args: ['--no-first-run', '--disable-extensions', '--disable-gpu'] });
    return browser;
  }
  const closeSoon = () => { clearTimeout(closeTimer); closeTimer = setTimeout(() => { if (browser) browser.close().catch(() => {}); browser = null; }, 60e3); };

  /* opens the tracker as this user and takes the Day report (or the SLBM list) from it: {subject, html} */
  async function build(user, pf, kind) {
    const b = await getBrowser();
    const ctx = await b.createBrowserContext();
    const sess = await store.newSession(user.id);
    try {
      const page = await ctx.newPage();
      await page.setViewport({ width: 1280, height: 900 });
      await page.setBypassCSP(true);   // this server's own hidden browser reads the page's state with eval, which the site's CSP blocks for visitors
      const u = new URL(baseUrl);
      await page.setCookie({ name: 'atc_sid', value: sess.token, domain: u.hostname, path: '/', httpOnly: true });
      await page.goto(baseUrl + '/', { waitUntil: 'networkidle2', timeout: 60000 });
      // the tracker is ready when its saved portfolios have loaded
      await page.waitForFunction(() => { try { return (0, eval)('typeof drHtml === "function" && typeof dbState !== "undefined" && dbState === "ready"'); } catch (e) { return false; } }, { timeout: 60000, polling: 500 });
      await new Promise(r => setTimeout(r, 4000));   // trades, contract notes and live prices arrive just after
      if (kind === 'slbMail') return await page.evaluate(() => (0, eval)('slbMailMake()'));   // reads NSE through this server: can take a while
      return await page.evaluate(pf => {
        const g = (0, eval), dv = pf !== 'all' && g(`typeof P === "function" && P(${JSON.stringify(pf)})`) ? pf : 'all';
        return { subject: g(`drSubject(${JSON.stringify(dv)})`), html: g(`drHtml(${JSON.stringify(dv)})`) };
      }, pf || 'all');
    } finally {
      await ctx.close().catch(() => {});
      await store.endSession(sess.token).catch(() => {});
      closeSoon();
    }
  }

  /* one report at a time: a browser is heavy */
  function send(user, pf, cc = [], kind = 'dayReport') {
    const label = kind === 'slbMail' ? '[slbm mail]' : '[day report]';
    const run = chain.then(async () => {
      st.running++;
      try {
        if (!mailer.configured) throw new Error('Email is not set up on this server (SMTP settings in .env).');
        const r = await build(user, pf, kind);
        const body = `<!doctype html><html><body style="margin:0;padding:24px 12px;background:#F0F2F7">${r.html}</body></html>`;
        await mailer.sendHtml(user.email, r.subject, body, { cc });
        console.log(`${label} sent to ${user.email}${cc.length ? ` (cc ${cc.join(', ')})` : ''}`);
        return { ok: true, to: user.email, cc, subject: r.subject };
      } finally { st.running--; st.lastRun = new Date().toISOString(); }
    });
    chain = run.catch(() => {});
    return run;
  }

  async function tick() {
    for (const u of store.listUsers()) for (const kind of Object.keys(KINDS)) {
      const user = store.user(u.id), s = user && store.getSetting(user.id, kind);
      if (!user || !due(s)) continue;
      const today = istDay();
      // marked first, so a slow or failing email is not sent twice
      await store.setSetting(user.id, kind, { ...s, lastSentDay: today });
      try {
        await send(user, s.pf, Array.isArray(s.cc) ? s.cc : [], kind);
        await store.setSetting(user.id, kind, { ...store.getSetting(user.id, kind), lastSentAt: new Date().toISOString(), lastError: '' });
      } catch (e) {
        console.error(`[${kind}] ${user.email}: ${e.message}`);
        // not tried again today (that would send an error every minute); the page shows the error and has "Send now"
        await store.setSetting(user.id, kind, { ...store.getSetting(user.id, kind), lastError: e.message });
      }
    }
  }

  return {
    start() { timer = setInterval(() => tick().catch(e => console.error('[day report]', e.message)), 60e3); setTimeout(() => tick().catch(() => {}), 15e3); },
    stop() { clearInterval(timer); if (browser) browser.close().catch(() => {}); },
    send,
    status: () => ({ browser: !!st.browserPath, mail: mailer.configured }),
  };
}
