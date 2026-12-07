import { setMode } from '../platform/index.js';
import { API_URL } from '../platform/api.js';
import Skeleton from './Skeleton.jsx';

export default function StartScreen({ mode, error }) {
  // still starting: the skeleton of the tracker instead of a plain "Loading…"
  if (!error) return <Skeleton label={mode === 'api' ? 'Connecting to the server…' : 'Loading…'} />;
  return (
    <div className="sh-gate">
      <div className="sh-card">
        <div className="sh-mark" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 20 20" fill="none"><path d="M2 15l5-5 3.5 3.5L18 6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /><path d="M13 6h5v5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <h1>ATC Portfolio Tracker</h1>
        {!error && <p className="sh-lead">{mode === 'api' ? 'Connecting to the server…' : 'Loading…'}</p>}
        {error && <>
          <p className="sh-lead">{mode === 'api' ? <>The server at <b>{API_URL}</b> could not be reached.</> : 'The tracker could not start.'}</p>
          <p className="sh-err">{error}</p>
          <div className="sh-btns">
            <button className="sh-btn primary" onClick={() => location.reload()}>Try again</button>
            {mode === 'api' && <button className="sh-btn" onClick={() => setMode('local')}>Open Local mode instead</button>}
          </div>
        </>}
      </div>
    </div>
  );
}
