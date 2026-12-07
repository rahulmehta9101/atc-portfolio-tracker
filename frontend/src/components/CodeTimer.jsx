import { useEffect, useState } from 'react';

/* Countdown for an emailed one-time code. The server sends only how many seconds the code still works
   (codeSeconds), never the code. start(seconds) restarts it; null/undefined = unknown (nothing shown). */
export function useCodeTimer(initialSeconds) {
  const at = s => (typeof s === 'number' ? Date.now() + Math.max(0, s) * 1000 : null);
  const [until, setUntil] = useState(() => at(initialSeconds));
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (until == null || until <= Date.now()) return;
    const t = setInterval(() => { const n = Date.now(); setNow(n); if (n >= until) clearInterval(t); }, 1000);
    return () => clearInterval(t);
  }, [until]);
  const left = until == null ? null : Math.max(0, Math.ceil((until - now) / 1000));
  const start = s => { setNow(Date.now()); setUntil(at(s)); };
  return { left, expired: left === 0, start };
}

/* "Code expires in 4:59", then "The code has expired" (red) */
export default function CodeTimer({ left, className = '', onResend, busy }) {
  if (left == null) return null;
  if (left === 0)
    return (
      <p className={className + ' otp-timer otp-expired'} role="alert">
        The code has expired.{onResend && <> <button type="button" className="otp-resend" disabled={busy} onClick={onResend}>Send a new code</button></>}
      </p>
    );
  const m = Math.floor(left / 60), s = String(left % 60).padStart(2, '0');
  return (
    <p className={className + ' otp-timer' + (left <= 60 ? ' otp-soon' : '')} aria-live="off">
      Code expires in <b>{m}:{s}</b>
    </p>
  );
}
