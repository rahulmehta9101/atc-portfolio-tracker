import { useEffect, useRef, useState } from 'react';
import { auth, openDemo } from '../platform/api.js';
import { setMode } from '../platform/index.js';
import CodeTimer, { useCodeTimer } from './CodeTimer.jsx';
import PasswordInput from './PasswordInput.jsx';
import InfoPage from './InfoPage.jsx';
import LoginBoard from './LoginBoard.jsx';
import '../login.css';
import { useRoute } from '../routes/useRoute.js';
import { navigate } from '../routes/router.js';
import { href } from '../routes/match.js';

/* Small line icons used on the page. */
const I = {
  mail: <path d="M3 5.5h14v9H3zM3.5 6l6.5 5 6.5-5" />,
  lock: <><rect x="4" y="9" width="12" height="8" rx="1.6" /><path d="M6.8 9V6.6a3.2 3.2 0 016.4 0V9M10 12.2v2" /></>,
  user: <><circle cx="10" cy="6.8" r="3.2" /><path d="M3.8 17a6.2 6.2 0 0112.4 0" /></>,
  key: <><circle cx="6.5" cy="10" r="3" /><path d="M9.5 10H17M14.5 10v2.6M17 10v2" /></>,
  shield: <><path d="M10 2.5l6 2.3v4.6c0 3.9-2.6 6.6-6 8.1-3.4-1.5-6-4.2-6-8.1V4.8z" /><path d="M7.2 10l2 2 3.8-4" /></>,
  arrow: <path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5" />,
  device: <><rect x="5" y="2.5" width="10" height="15" rx="2" /><path d="M8.5 15h3" /></>,
  menu: <path d="M3 5.5h14M3 10h14M3 14.5h14" />,
  close: <path d="M5 5l10 10M15 5L5 15" />,
};
const Icon = ({ n, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[n]}</svg>
);

/* The ATC mark: three rising bars and an arrow. */
const Logo = ({ size = 56 }) => (
  <svg width={size} height={size * 0.82} viewBox="0 0 64 52" aria-hidden="true">
    <defs><linearGradient id="lpLogo" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#16d39a" /><stop offset="1" stopColor="#1fa2ff" /></linearGradient></defs>
    <rect x="4" y="34" width="10" height="16" rx="1.5" fill="url(#lpLogo)" />
    <rect x="19" y="26" width="10" height="24" rx="1.5" fill="url(#lpLogo)" />
    <rect x="34" y="30" width="10" height="20" rx="1.5" fill="url(#lpLogo)" />
    <rect x="49" y="18" width="10" height="32" rx="1.5" fill="url(#lpLogo)" />
    <path d="M3 28L20 14l10 8L52 4" fill="none" stroke="#22e3a0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M42 3h11v11" fill="none" stroke="#22e3a0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const STARS = [[90, 20, 2.4], [66, 23, .8], [50, 40, .7], [17, 59, 1.3], [12, 70, 2.2], [7, 90, 1.2]];

/* The Google "G" in its own colours (Google's sign-in button guidelines). */
const GoogleG = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);
/* An error sent back by the Google sign-in (?gerr=…) is shown once, then taken out of the address. */
function readGoogleError() {
  const q = new URLSearchParams(location.search), e = q.get('gerr');
  if (e) { q.delete('gerr'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); }
  return e || '';
}

/* Log in / create an account / forgot password. Shown before the tracker when the server has accounts. */
export default function AuthScreen({ info, invite, onDone }) {
  const [tab, setTab] = useState(() => {   // login | signup | code (sign-up email code) | forgot | reset
    const want = new URLSearchParams(location.search).get('auth');   // ?auth=signup from the demo's "Create free account"
    if (want) history.replaceState(null, '', location.pathname + location.hash);
    if (info.firstUser || (invite && info.signup)) return 'signup';
    return want === 'signup' && info.signup ? 'signup' : 'login';
  });
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [pw, setPw] = useState(''), [code, setCode] = useState('');
  const [busy, setBusy] = useState(false), [err, setErr] = useState(readGoogleError), [msg, setMsg] = useState('');
  const [remember, setRemember] = useState(true);
  const timer = useCodeTimer();   // countdown of the emailed code (sign-up or password reset)
  const [menu, setMenu] = useState(false);
  // too many wrong passwords: the server stops logins for a while (1 minute after 5, 5 minutes after 10); count down here
  const [lockEnd, setLockEnd] = useState(0), [lockLeft, setLockLeft] = useState(0);
  useEffect(() => {
    if (!lockEnd) return;
    const tick = () => { const s = Math.max(0, Math.ceil((lockEnd - Date.now()) / 1000)); setLockLeft(s); if (!s) { setLockEnd(0); setErr(''); } };
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, [lockEnd]);
  const lockText = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const signup = tab === 'signup', canSignup = !!(info.signup || info.firstUser), entry = tab === 'login' || signup;
  // Each step (Login → Sign Up / Forgot password → Reset) is a Back step: Back returns to the previous one.
  const firstTab = useRef(tab);
  const go = t => { if (t !== tab) history.pushState({ authTab: t }, '', location.href); setTab(t); setErr(''); setMsg(''); setMenu(false); };
  useEffect(() => {
    const on = () => { setTab((history.state && history.state.authTab) || firstTab.current); setErr(''); setMsg(''); setMenu(false); };
    addEventListener('popstate', on); return () => removeEventListener('popstate', on);
  }, []);
  // the address (routes/routeTable.js): "features" / "benefits" open the Features & Benefits page, "login" the login page
  const page = useRoute().path;
  useEffect(() => { setMenu(false); if (page !== 'features' && page !== 'benefits') window.scrollTo(0, 0); }, [page]);
  useEffect(() => { if (!menu) return; const k = e => e.key === 'Escape' && setMenu(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [menu]);
  const infoSection = page === 'features' || page === 'benefits' ? page : '';
  const toLogin = t => {   // one Back step, not two (page + tab)
    navigate(href('login'));
    try { history.replaceState({ ...history.state, authTab: t }, ''); } catch (e) {}
    window.scrollTo(0, 0); setTab(t); setErr(''); setMsg(''); setMenu(false);
  };

  const submit = async e => {
    e.preventDefault();
    setBusy(true); setErr(''); setMsg('');
    try {
      if (tab === 'forgot') {
        const r = await auth.forgot(email);
        go('reset'); setPw(''); setCode(''); timer.start(r && r.codeSeconds);
        setMsg(`If ${email.trim()} has an account, a 6-digit code is on its way. It works for 5 minutes. Check your inbox (and the spam folder).`);
      } else if (tab === 'reset') {
        onDone(await auth.reset(email, code.trim(), pw));
        return;
      } else if (tab === 'code') {   // the account is created only now, when the code is right
        onDone(await auth.signupVerify(code.trim()));
        return;
      } else if (signup) {
        // every field filled in (the browser checks; the server checks again); the account waits for the email code
        const r = await auth.signup(name.trim(), email, pw, remember);
        if (!r || !r.pending) { onDone(r); return; }   // email is not set up on this server: created at once
        go('code'); setCode(''); timer.start(r.codeSeconds);
        setMsg(`We sent a 6-digit code to ${email.trim()}. Enter it to create your account (check the spam folder too).`);
      } else {
        onDone(await auth.login(email, pw, remember));
        return;
      }
    } catch (e2) {
      const body = e2 && e2.body;
      if (tab === 'code' && body && body.restart) { go('signup'); setErr((e2 && e2.message) || 'Fill in the form again.'); setBusy(false); return; }
      setErr((e2 && e2.message) || 'Something went wrong.');
      if (tab === 'login' && body && body.retryAfter > 0) setLockEnd(Date.now() + body.retryAfter * 1000);
      if ((tab === 'reset' || tab === 'code') && body && typeof body.codeSeconds === 'number') timer.start(body.codeSeconds);
    }
    setBusy(false);
  };
  /* a new sign-up code (the old one stops working) */
  const resendSignup = async () => {
    setBusy(true); setErr(''); setMsg('');
    try { const r = await auth.signupResend(); setCode(''); timer.start(r && r.codeSeconds); setMsg(`A new code is on its way to ${email.trim()}.`); }
    catch (e2) { if (e2 && e2.body && e2.body.restart) go('signup'); setErr((e2 && e2.message) || 'Something went wrong.'); }
    setBusy(false);
  };

  /* The top bar of the dark panel: links · View demo · menu. `brand` adds the logo (the Features & Benefits page has no white panel). */
  const nav = (current, brand) => (
    <header className={'pt-nav' + (brand ? ' pt-nav-brand' : '')}>
      {brand && <a className="pt-brand pt-brand-dark" href={href('login')} title="Back to the login page"><Logo size={40} /><span><b>ATC</b> Portfolio Tracker</span></a>}
      <nav className="pt-links" aria-label="About the tracker">
        <a href={href('login')} aria-current={current === 'login' ? 'page' : undefined}>Login</a>
        <a href={href('features')} aria-current={current === 'features' ? 'page' : undefined}>Features</a>
        <a href={href('benefits')} aria-current={current === 'benefits' ? 'page' : undefined}>Benefits</a>
      </nav>
      <button type="button" className="pt-connect" onClick={openDemo}>View demo</button>
      <div className="pt-menuwrap">
        <button type="button" className="pt-burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(m => !m)}><Icon n={menu ? 'close' : 'menu'} size={26} /></button>
        {menu && <div className="pt-menu">
          {current !== 'login' && <a href={href('login')}>Login</a>}
          <a href={href('features')}>Features</a>
          <a href={href('benefits')}>Benefits</a>
          <button type="button" onClick={openDemo}>View demo</button>
          {canSignup && <button type="button" onClick={() => toLogin('signup')}>Create account</button>}
          <button type="button" onClick={() => setMode('local')}>Use without an account</button>
        </div>}
      </div>
    </header>
  );

  /* Features & Benefits page: the same backdrop and frame, all in the dark panel's style. */
  if (infoSection) return (
    <div className="pt pt-infopage">
      <div className="pt-frame pt-dark">
        <div className="pt-right">
          {STARS.map(([x, y, s], i) => <i key={i} className="pt-star" style={{ left: x + '%', top: y * .3 + '%', '--s': s }} aria-hidden="true" />)}
          {nav(infoSection, true)}
          <InfoPage section={infoSection} canSignup={canSignup} onLogin={() => toLogin('login')} onSignup={() => toLogin('signup')} onDemo={openDemo} />
        </div>
      </div>
    </div>
  );

  const title = tab === 'forgot' || tab === 'reset' ? 'Reset your password' : tab === 'code' ? 'Confirm your email' : info.firstUser ? 'Set up the tracker' : signup ? 'Create your account' : 'Welcome back';
  const lead = tab === 'forgot' ? (info.mail ? 'Enter your account’s email. We’ll send you a code to choose a new password.' : 'Email is not set up on this server, so the password can’t be reset by email. Ask the admin of this server: they can give you a new password.')
    : tab === 'reset' ? 'Enter the code from the email and choose a new password.'
    : tab === 'code' ? 'Your account is created as soon as you enter the right code.'
    : invite ? `Someone shared their portfolio with you. ${signup ? 'Create an account' : 'Log in'} with the email the invite was sent to.`
    : info.firstUser ? 'Create the first account. It becomes the admin, and gets any data already saved on this server.'
    : signup ? 'Your portfolio stays private to you.' : 'Sign in to your ATC Portfolio Tracker';
  const button = tab === 'forgot' ? 'Send code' : tab === 'reset' ? 'Save new password' : tab === 'code' ? 'Verify & create account' : signup ? 'Create account' : 'Login';

  return (
    <div className="pt">
      <div className="pt-frame">
        {/* left: the white sign-in panel */}
        <form className="pt-left" onSubmit={submit}>
          <a className="pt-brand" href={href('login')} title="ATC Portfolio Tracker"><Logo size={46} /><span><b>ATC</b> Portfolio Tracker</span></a>

          <div className="pt-body">
            <div className="pt-avatar"><Icon n="user" size={44} /></div>

            {entry && canSignup && <div className={'pt-tabs' + (signup ? ' is-signup' : '')} role="tablist">
              <span className="pt-tabs-pill" aria-hidden="true" />
              <button type="button" role="tab" aria-selected={!signup} onClick={() => go('login')}>Login</button>
              <button type="button" role="tab" aria-selected={signup} onClick={() => go('signup')}>Sign Up</button>
            </div>}

            {/* re-mounted on every tab change so it plays the slide-in: Sign Up comes from the right, the rest from the left */}
            <div key={tab} className={'pt-swap ' + (signup || tab === 'code' ? 'pt-from-r' : 'pt-from-l')}>
            <div className="pt-head"><h2>{title}</h2><p>{lead}</p></div>

            {signup && <label className="pt-field"><Icon n="user" /><input aria-label="Your name" placeholder="Your name" required value={name} onChange={e => setName(e.target.value)} autoComplete="name" maxLength={80} /></label>}
            {!(tab === 'forgot' && !info.mail) && <label className="pt-field"><Icon n="user" /><input type="email" aria-label="Email address" placeholder="Email address" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" autoFocus={tab !== 'code'} readOnly={tab === 'reset' || tab === 'code'} /></label>}
            {(tab === 'reset' || tab === 'code') && <label className="pt-field"><Icon n="key" />
              <input aria-label="Code from the email" placeholder="6-digit code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required autoFocus={tab === 'code'} value={code} onChange={e => setCode(e.target.value)} /></label>}
            {tab !== 'forgot' && tab !== 'code' && <label className="pt-field pt-pwf"><Icon n="lock" />
              <PasswordInput aria-label={tab === 'reset' ? 'New password' : 'Password'} placeholder={tab === 'reset' ? 'New password (8+ characters)' : signup ? 'Password (8+ characters)' : 'Password'}
                required minLength={signup || tab === 'reset' ? 8 : undefined} value={pw} onChange={e => setPw(e.target.value)} autoComplete={tab === 'login' ? 'current-password' : 'new-password'} /></label>}

            {msg && <p className="pt-msg" role="status">{msg}</p>}
            {tab === 'reset' && <CodeTimer left={timer.left} onResend={() => go('forgot')} busy={busy} />}
            {tab === 'code' && <CodeTimer left={timer.left} onResend={resendSignup} busy={busy} />}
            {err && <p className="pt-err" role="alert">{err}{tab === 'login' && /wrong email or password|too many/i.test(err) && <> <button type="button" className="pt-a" onClick={() => go('forgot')}>Reset your password</button></>}</p>}

            {!(tab === 'forgot' && !info.mail) && <button className="pt-go" disabled={busy || ((tab === 'reset' || tab === 'code') && timer.expired) || (tab === 'login' && lockLeft > 0)}>{busy ? 'Please wait…' : tab === 'login' && lockLeft > 0 ? `Try again in ${lockText(lockLeft)}` : button}</button>}

            {entry && <div className="pt-row">
              <label className="pt-check" title="Not ticked: you are logged out when the browser is closed"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} /><span>Remember me</span></label>
              {tab === 'login' && <button type="button" className="pt-a" onClick={() => go('forgot')}>Forgot your password?</button>}
            </div>}

            {tab === 'reset' && <button type="button" className="pt-a pt-c" disabled={busy} onClick={() => go('forgot')}>Send a new code</button>}
            {tab === 'code' && <button type="button" className="pt-a pt-c" disabled={busy} onClick={resendSignup}>Send a new code</button>}
            {tab === 'code' && <button type="button" className="pt-a pt-c" onClick={() => go('signup')}>Change name, email or password</button>}
            {(tab === 'forgot' || tab === 'reset') && <button type="button" className="pt-a pt-c" onClick={() => go('login')}>Back to login</button>}
            </div>

            {entry && <>
              <div className="pt-or"><span>or</span></div>
              {info.google ? <>
                <a className="pt-alt" href={auth.googleUrl(remember)}><GoogleG /> Continue with Google</a>
                <button type="button" className="pt-a pt-c pt-small" onClick={() => setMode('local')}>Use without an account (Local mode)</button>
              </> : <>
                <button type="button" className="pt-alt" onClick={() => setMode('local')}><Icon n="device" /> Continue without an account</button>
                <p className="pt-note">Local mode: your data stays in this browser only.</p>
              </>}
            </>}
            {entry && canSignup && <p className="pt-switch">{signup ? <>Already have an account? <button type="button" className="pt-a" onClick={() => go('login')}>Login</button></>
              : <>Don’t have an account? <button type="button" className="pt-a" onClick={() => go('signup')}>Create account</button></>}</p>}
          </div>

          <p className="pt-safe"><Icon n="shield" size={16} /> Encrypted and private to your account</p>
        </form>

        {/* right: the dark showcase */}
        <section className="pt-right">
          {STARS.map(([x, y, s], i) => <i key={i} className="pt-star" style={{ left: x + '%', top: y + '%', '--s': s }} aria-hidden="true" />)}
          {nav('login')}

          <div className="pt-hero">
            <h1>Track your wealth<br />in real-time.</h1>
            <p>All your and your family’s investments, assets and net worth in one unified dashboard.</p>
          </div>

          <LoginBoard />
        </section>
      </div>
    </div>
  );
}
