import { useState } from 'react';
import { auth } from '../platform/api.js';
import CodeTimer, { useCodeTimer } from './CodeTimer.jsx';

/* After sign-up: enter the 6-digit code emailed to the new account. */
export default function VerifyScreen({ account, onDone }) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false), [err, setErr] = useState(account.mailError || ''), [msg, setMsg] = useState('');
  const timer = useCodeTimer(account.mailError ? undefined : account.codeSeconds);
  const run = async fn => { setBusy(true); setErr(''); setMsg(''); try { await fn(); } catch (e) { setErr((e && e.message) || 'Something went wrong.'); if (e && e.body && typeof e.body.codeSeconds === 'number') timer.start(e.body.codeSeconds); } setBusy(false); };
  const submit = e => { e.preventDefault(); run(async () => onDone(await auth.verify(code.trim()))); };
  const resend = () => run(async () => { const r = await auth.resendVerify(); setCode(''); timer.start(r && r.codeSeconds); setMsg('A new code is on its way (the old one no longer works). Check your inbox (and the spam folder).'); });
  const logout = () => run(async () => { await auth.logout(); location.reload(); });

  return (
    <div className="sh-gate">
      <form className="sh-card sh-auth" onSubmit={submit}>
        <h1>Confirm your email</h1>
        <p className="sh-lead">We sent a 6-digit code to <b>{account.user.email}</b>. Enter it here. It works for 5 minutes.</p>
        <label className="sh-field"><span>Code</span>
          <input inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required autoFocus value={code} onChange={e => setCode(e.target.value)} /></label>
        <CodeTimer left={timer.left} onResend={resend} busy={busy} />
        {err && <p className="sh-err" role="alert">{err}</p>}
        {msg && <p className="sh-msg" role="status">{msg}</p>}
        <button className="sh-btn primary sh-wide" disabled={busy || timer.expired}>{busy ? 'Please wait…' : 'Confirm'}</button>
        <p className="sh-sub">No email? Check the spam folder, or <button type="button" className="sh-link" disabled={busy} onClick={resend}>send a new code</button>.</p>
        <button type="button" className="sh-link" onClick={logout}>Log out (wrong email?)</button>
      </form>
    </div>
  );
}
