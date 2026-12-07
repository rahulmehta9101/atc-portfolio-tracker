import { leaveDemo } from '../platform/api.js';

/* Shown over the tracker while a visitor looks at the demo portfolio (no account). */
export default function DemoBar() {
  return (
    <div className="sh-demo" role="region" aria-label="Demo">
      <p><b>Demo portfolio</b><span>Sample data, view only. Changes are not saved.</span></p>
      <div className="sh-demo-act">
        <button type="button" className="sh-btn primary" onClick={() => leaveDemo('signup')}>Create free account</button>
        <button type="button" className="sh-btn" onClick={() => leaveDemo('login')}>Log in</button>
        <button type="button" className="sh-link" onClick={() => leaveDemo()}>Exit demo</button>
      </div>
    </div>
  );
}
