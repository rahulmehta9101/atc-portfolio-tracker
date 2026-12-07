/* The picture on the right of the login page: a big dark dashboard slab laid back in 3D, with glass cards on it
   and a Net Worth card floating above. Sample figures only; purely decorative. */
const PERF = 'M24 238 L58 206 L80 216 L114 172 L136 184 L170 140 L196 152 L224 124 L258 128 L284 98 L312 104 L336 78 L370 84 L398 52 L420 60 L450 26 L472 14';
const CHIPS = [['#5b8cff', 'Stocks', '₹2,68,67 Cr'], ['#f5b74a', 'BI 97', '₹17.7 Cr'], ['#22d3ee', 'F&O', '₹2.93 Cr'], ['#22e3a0', 'Mutual funds', '₹2.58 Cr'], ['#ff5c8a', 'Private equity', '₹1.08 Cr'], ['#a78bfa', 'AIF', '₹2.68 Cr']];
const ROWS = [['All investments', '₹1,97,80,46,957', '₹2,02,81,44,919', '100%'], ['Stocks', '₹7,02,82,866', '₹2,78,22,280', '34%'], ['Mutual funds', '₹61,40,12,330', '₹3,07,80,391', '29%']];

export default function LoginBoard() {
  return (
    <div className="pt-scene" aria-hidden="true">
      <div className="pt-plane">
        {/* layered grid plates under the left corner */}
        <div className="pt-plate pt-plate-2" />
        <div className="pt-plate pt-plate-1" />
        {/* the slab: a dark top with a thick edge */}
        <div className="pt-base-edge" />
        <div className="pt-base" />

        <div className="pt-g pt-strip">
          <div><small>Segment</small><span>Equity (delivery) ▾</span></div>
          <div><small>Symbol</small><span className="dim">e.g. INFY, NIFTY</span></div>
        </div>
        <div className="pt-g pt-val"><small>Current value</small><b>₹2,02,81,44,919</b></div>

        <div className="pt-g pt-nw">
          <small className="pt-tag">glassmorphic</small>
          <small>Net Worth</small>
          <b>₹2,02,81,44,919</b>
          <em>▲ +87,225 (+0.63%)</em>
        </div>

        <div className="pt-g pt-perf">
          <div className="pt-perf-h"><b>Performance</b><span>Realisation <em>1.22%</em></span><span>Return <em>+12.73%</em></span></div>
          <svg viewBox="0 0 520 270">
            <defs>
              <linearGradient id="ptFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2ef08f" stopOpacity=".32" /><stop offset="1" stopColor="#2ef08f" stopOpacity="0" /></linearGradient>
              <filter id="ptGlow" x="-10%" y="-20%" width="120%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
            </defs>
            {['40%', '30%', '20%', '10%'].map((t, i) => <g key={t}><line x1="22" x2="510" y1={40 + i * 55} y2={40 + i * 55} stroke="rgba(160,190,255,.1)" /><text x="0" y={44 + i * 55} className="pt-ax">{t}</text></g>)}
            {['-48%', '-26%', '-25%', '0%', '10%', '20%', '40%'].map((t, i) => <text key={t + i} x={30 + i * 74} y="266" className="pt-ax">{t}</text>)}
            <path d={PERF + ' L472 250 L24 250 Z'} fill="url(#ptFill)" className="pt-area" />
            <path d={PERF} fill="none" stroke="#2ef08f" strokeWidth="9" opacity=".5" filter="url(#ptGlow)" className="pt-draw" pathLength="1" />
            <path d={PERF} fill="none" stroke="#6dffb8" strokeWidth="3.5" strokeLinejoin="round" className="pt-draw" pathLength="1" />
            <circle cx="472" cy="14" r="6" fill="#eafff4" className="pt-dot" />
          </svg>
        </div>

        <div className="pt-g pt-pl">
          <small>M2M &amp; F&amp;O gain / loss</small>
          <p><span>MTF</span><em className="up">+1,025,626</em></p>
          <p><span>Total</span><em className="dn">−2,25,442</em></p>
          <p><span>Day</span><em className="dn">−88,475</em></p>
          <p><span>Interest</span><em className="dn">−81,883</em></p>
          <i>Nifty 50 · 23,129.25 · prev. trade</i>
        </div>

        <ul className="pt-chips">{CHIPS.map(([c, t, v]) => <li key={t}><span><i style={{ background: c }} />{t}</span><small>{v}</small></li>)}</ul>

        <div className="pt-g pt-table">
          <p className="pt-th"><span>Investment</span><span>Total investment</span><span>Current value</span><span>Share of total</span></p>
          {ROWS.map((r, k) => <p key={r[0]} className={k === 0 ? 'pt-hot' : ''}>{r.map((c, i) => <span key={i}>{c}</span>)}</p>)}
          <div className="pt-tline" />
        </div>

        <div className="pt-g pt-alloc">
          <small>Net Worth</small>
          <b>₹2,02,81,44,919</b>
          <em>▲ 55,873 (+2,616 (+0.09%))</em>
          <div className="pt-legend"><span><i style={{ background: '#4f7dff' }} />Mutual funds</span><span><i style={{ background: '#ff4f8b' }} />Stocks</span><span><i style={{ background: '#2fe07f' }} />PPF / EPF</span></div>
          <div className="pt-bar"><span style={{ flex: 33, background: 'linear-gradient(90deg,#3b6cff,#5b8cff)' }}>33%</span><span style={{ flex: 19, background: 'linear-gradient(90deg,#ff3d7f,#ff6b9a)' }}>19%</span><span style={{ flex: 16, background: 'linear-gradient(90deg,#22c96b,#3ff08a)' }}>16%</span></div>
        </div>
      </div>
    </div>
  );
}
