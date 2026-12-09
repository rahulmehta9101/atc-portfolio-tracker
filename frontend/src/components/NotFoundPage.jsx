import { useEffect, useRef } from 'react';

/* "Page not found" inside the app: an address after "#" that is no page (or a portfolio / holding / user that
   does not exist). Addresses the server does not know at all get public/404.html instead.
   Drawn over the tracker when it is open, so the tracker keeps its state. */
export default function NotFoundPage({ path, homeLabel, onHome, onBack }) {
  const btn = useRef(null);
  useEffect(() => { btn.current && btn.current.focus(); }, [path]);
  return (
    <div className="nf-wrap" role="main" aria-labelledby="nf-title">
      <div className="nf-card">
        <span className="nf-pill"><span className="nf-dot" aria-hidden="true" />404 · Page not found</span>
        <div className="nf-code" aria-hidden="true">404</div>
        <h1 id="nf-title">This page doesn’t exist</h1>
        <p className="sh-lead">There is nothing at <code className="nf-path">#{path}</code>. The link may be old, or the portfolio or user it pointed to has been removed.</p>
        <div className="sh-btns nf-btns">
          <button ref={btn} type="button" className="sh-btn primary" onClick={onHome}>{homeLabel}</button>
          {onBack && <button type="button" className="sh-btn" onClick={onBack}>Go back</button>}
        </div>
      </div>
    </div>
  );
}
