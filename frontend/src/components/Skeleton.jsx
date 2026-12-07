/* Skeleton loading screen: the tracker's layout (sidebar, top bar, index cards, summary card, holdings table)
   in soft shapes with a shimmer, shown while the server is reached and while the tracker draws itself.
   Shapes take light tints of the tracker's own colours (tone: accent, gain, loss, or an asset type), so it
   matches light and dark mode. `cover` lays it over the page (fixed), `leaving` fades it out. */
const Bar = ({ w, h = 12, r, tone, solid, className = '' }) => (
  <span className={'sk-b' + (tone ? ' sk-t-' + tone : '') + (solid ? ' sk-solid' : '') + (className ? ' ' + className : '')} style={{ width: w, height: h, borderRadius: r }} />
);
const ASSETS = ['stocks', 'mf', 'pe', 'aif', 'ret', 'fd'];

export default function Skeleton({ cover = false, leaving = false, label = 'Loading your portfolio…' }) {
  return (
    <div className={'sk' + (cover ? ' sk-cover' : '') + (leaving ? ' sk-leaving' : '')} role="status" aria-live="polite" aria-busy="true">
      <span className="sk-sr">{label}</span>
      <span className="sk-progress" aria-hidden="true" />
      <aside className="sk-side" aria-hidden="true">
        <div className="sk-brand"><span className="sk-logo" /><div className="sk-col"><Bar w={130} h={13} /><Bar w={90} h={10} /></div></div>
        <div className="sk-col sk-gap">
          <div className="sk-nav sk-nav-on"><Bar w={18} h={18} r={5} tone="accent" solid /><div className="sk-col"><Bar w={110} tone="accent" /><Bar w={70} h={9} tone="gain" /></div></div>
          {[120, 165, 110, 140].map((w, i) => <div key={i} className="sk-nav"><Bar w={10} h={10} r={999} tone={ASSETS[i + 1]} solid /><Bar w={w} /></div>)}
          <div className="sk-nav sk-nav-add"><Bar w={18} h={18} r={5} tone="accent" /><Bar w={100} tone="accent" /></div>
        </div>
      </aside>
      <div className="sk-main" aria-hidden="true">
        {/* phones: the logo and name, then the portfolio buttons (as the real page shows them) */}
        <div className="sk-mhead">
          <div className="sk-brand"><span className="sk-logo" /><div className="sk-col"><Bar w={170} h={15} /><Bar w={100} h={10} /></div></div>
          <div className="sk-pills"><span className="sk-pill sk-pill-on"><Bar w={14} h={8} r={999} tone="accent" solid /><Bar w={70} h={11} tone="accent" /></span><span className="sk-pill"><Bar w={8} h={8} r={999} tone="stocks" solid /><Bar w={96} h={11} /></span><span className="sk-pill"><Bar w={40} h={11} /></span></div>
        </div>
        <div className="sk-top"><div className="sk-top-in">{[70, 84, 66].map((w, i) => <Bar key={i} w={w} h={14} />)}<span className="sk-fill" /><span className="sk-live sk-hide-s" /><Bar w={90} h={10} tone="gain" className="sk-hide-s" /><Bar w={90} h={30} r={999} tone="accent" /><Bar w={70} h={30} r={999} className="sk-hide-s" /></div></div>
        <div className="sk-body">
          <div className="sk-tape">{[0, 1, 2, 3, 4, 5, 6].map(i => <div key={i} className="sk-card sk-col sk-idx"><Bar w="60%" h={10} /><Bar w="75%" h={16} r={6} /><Bar w="55%" h={10} tone={[0, 1, 4, 5].includes(i) ? 'gain' : 'loss'} /></div>)}</div>
          <section className="sk-card sk-summary">
            <div className="sk-hero"><Bar w={140} h={11} /><Bar w={200} h={30} r={8} tone="accent" /><Bar w={110} h={11} />
              <div className="sk-split"><span className="sk-t-accent" style={{ flex: 13 }} /><span className="sk-t-fd" style={{ flex: 87 }} /></div></div>
            <div className="sk-stats">{['', '', 'gain', 'gain'].map((t, i) => <div key={i} className="sk-col"><Bar w="70%" h={10} /><Bar w="85%" h={18} r={6} tone={t || undefined} /><Bar w="50%" h={14} r={999} tone={t || undefined} />
              {i === 2 && <div className="sk-split sk-split-thin"><span className="sk-t-gain" style={{ flex: 1 }} /><span className="sk-t-loss" style={{ flex: 1 }} /></div>}</div>)}</div>
          </section>
          <div className="sk-chips">{ASSETS.map((a, i) => <div key={a} className={'sk-card sk-chip' + (i === 0 ? ' sk-chip-on' : '')}><Bar w={10} h={10} r={999} tone={i === 0 ? 'accent' : a} solid /><div className="sk-col"><Bar w={80} h={11} /><Bar w={56} h={9} /></div></div>)}</div>
          <section className="sk-card sk-table">
            <div className="sk-row sk-thead"><Bar w={120} h={10} /><span className="sk-fill" /><Bar w={60} h={10} /><Bar w={60} h={10} className="sk-hide-s" /><Bar w={60} h={10} className="sk-hide-s" /></div>
            {[0, 1, 2, 3, 4, 5].map(i => (
              <div key={i} className="sk-row sk-tr">
                <Bar w={30} h={30} r={8} tone={ASSETS[i]} /><div className="sk-col"><Bar w={[150, 120, 170, 110, 140, 130][i]} h={12} /><Bar w={70} h={10} /></div>
                <span className="sk-fill" /><Bar w={64} /><Bar w={64} className="sk-hide-s" /><Bar w={56} tone={i % 3 === 2 ? 'loss' : 'gain'} />
              </div>
            ))}
          </section>
        </div>
      </div>
      <nav className="sk-dock" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <div key={i} className="sk-col sk-center"><Bar w={22} h={22} r={6} tone={i === 0 ? 'accent' : undefined} solid={i === 0} /><Bar w={36} h={8} tone={i === 0 ? 'accent' : undefined} /></div>)}</nav>
    </div>
  );
}
