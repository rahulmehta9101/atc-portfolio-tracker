import { useEffect } from 'react';

/* Features and Benefits of the tracker, opened from the login page's links (#features, #benefits).
   Only what the tracker really does is listed here: keep it in step with the app. */
const P = {
  layers: <><path d="M10 2.5l7.5 4-7.5 4-7.5-4z" /><path d="M2.5 10l7.5 4 7.5-4M2.5 13.5l7.5 4 7.5-4" /></>,
  pie: <><path d="M10 2.5a7.5 7.5 0 107.5 7.5H10z" /><path d="M12.5 2.9A7.5 7.5 0 0117.1 7.5h-4.6z" /></>,
  doc: <><path d="M5 2.5h7l3 3v12H5z" /><path d="M12 2.5v3h3M7.5 10h5M7.5 13h5" /></>,
  pulse: <path d="M2 10h3.5l2-5 3 10 2-5H18" />,
  calc: <><rect x="4" y="2.5" width="12" height="15" rx="1.8" /><path d="M7 6h6M7 10h.01M10 10h.01M13 10h.01M7 13.5h.01M10 13.5h.01M13 13.5h.01" /></>,
  trend: <path d="M3 15l4.5-4.5 3 3L17 6.5M12.5 6.5H17V11" />,
  cal: <><rect x="3" y="4" width="14" height="13" rx="2" /><path d="M3 8h14M7 2.5v3M13 2.5v3M7 11.5h2M11 11.5h2M7 14h2" /></>,
  sheet: <><rect x="3" y="3" width="14" height="14" rx="1.8" /><path d="M3 7.5h14M3 12h14M8 7.5V17" /></>,
  mail: <><path d="M3 5.5h14v9H3z" /><path d="M3.5 6l6.5 5 6.5-5" /></>,
  list: <path d="M7 5.5h10M7 10h10M7 14.5h10M3.5 5.5h.01M3.5 10h.01M3.5 14.5h.01" />,
  check: <><rect x="3" y="3" width="14" height="14" rx="2" /><path d="M6.5 10.2l2.3 2.3 4.7-4.9" /></>,
  gift: <><rect x="3" y="7.5" width="14" height="9.5" rx="1.5" /><path d="M2.5 7.5h15M10 7.5V17M10 7.5C8.5 4 5.5 4 5.5 6s2.5 1.5 4.5 1.5zM10 7.5c1.5-3.5 4.5-3.5 4.5-1.5S12 7.5 10 7.5z" /></>,
  eye: <><path d="M1.8 10S4.8 4.5 10 4.5 18.2 10 18.2 10 15.2 15.5 10 15.5 1.8 10 1.8 10z" /><circle cx="10" cy="10" r="2.6" /></>,
  save: <><path d="M4 3h9.5L16 5.5V17H4z" /><path d="M7 3v4h6V3M7 17v-5h6v5" /></>,
  people: <><circle cx="10" cy="6.5" r="2.6" /><circle cx="4.8" cy="8" r="2" /><circle cx="15.2" cy="8" r="2" /><path d="M5.6 16a4.4 4.4 0 018.8 0M1.6 15a3.3 3.3 0 014.6-3M18.4 15a3.3 3.3 0 00-4.6-3" /></>,
  clock: <><circle cx="10" cy="10" r="7.5" /><path d="M10 5.5V10l3 2" /></>,
  target: <><circle cx="10" cy="10" r="7.5" /><circle cx="10" cy="10" r="4" /><circle cx="10" cy="10" r=".8" /></>,
  bell: <><path d="M5 13.5V9a5 5 0 0110 0v4.5l1.5 1.5h-13z" /><path d="M8.5 17a1.5 1.5 0 003 0" /></>,
  shield: <><path d="M10 2.5l6 2.3v4.6c0 3.9-2.6 6.6-6 8.1-3.4-1.5-6-4.2-6-8.1V4.8z" /><path d="M7.2 10l2 2 3.8-4" /></>,
  arrow: <path d="M4 10h12M11.5 5.5L16 10l-4.5 4.5" />,
  device: <><rect x="2.5" y="4" width="11" height="8.5" rx="1.2" /><path d="M5.5 15.5h5M8 12.5v3" /><rect x="13" y="8" width="4.5" height="8.5" rx="1" /></>,
  moon: <path d="M16.5 12.2A7 7 0 017.8 3.5a7 7 0 108.7 8.7z" />,
};
const Ico = ({ n, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>
);

const FEATURES = [
  ['layers', 'Every family portfolio in one place', 'A separate portfolio for each person and broker account, and a Combined view of all of them together.'],
  ['pie', 'All your investments', 'Shares, MTF, F&O, mutual funds, private equity, AIF, PPF / EPF and fixed deposits.'],
  ['doc', 'Trades from contract notes', 'Upload the PDF contract notes from your broker (password-protected ones too) or an MProfit export, or type trades in by hand.'],
  ['pulse', 'Live prices', 'Prices refresh every few seconds while the market is open, with a strip of the main market indices.'],
  ['calc', 'Holdings worked out for you', 'Quantity, average price and gains are built from your trades, first in, first out, with bonus issues, splits and dividends.'],
  ['trend', 'Performance and XIRR', 'Your real yearly return (XIRR), gains and income since the first trade, compared with market indices.'],
  ['cal', 'P&L calendar', 'Every profit and loss day on a calendar, by month, quarter or financial year, and by segment or account.'],
  ['sheet', 'Reports in Excel', 'Trade history, capital gains, P&L and dividends. Download one file, or a separate file for each portfolio.'],
  ['mail', 'Day report by email', 'How the portfolio did today, emailed to you automatically, with a copy to anyone you choose.'],
  ['list', 'Day trades', 'Every buy and sell of a day, account by account.'],
  ['check', 'Audit', 'Check your holdings against a broker statement and see what doesn’t match.'],
  ['gift', 'Corporate actions', 'Upcoming dividends, bonus issues and splits for the shares you hold.'],
  ['eye', 'View-only sharing', 'Let a family member or your adviser see your portfolio. They can’t change anything.'],
  ['device', 'On your phone and computer', 'The same tracker in the browser of your phone, tablet or computer. Nothing to install.'],
  ['moon', 'Light and dark themes', 'Switch between a light and a dark look whenever you like.'],
  ['save', 'Backup', 'Download a backup of all your data whenever you like, and import it again. The server also keeps a daily copy.'],
];
const BENEFITS = [
  ['people', 'The whole family’s wealth at a glance', 'No more logging into several broker apps and adding it up. Every account, every person, one screen.'],
  ['clock', 'Hours of spreadsheet work saved', 'Trades come in from contract notes, and holdings, average prices and gains update themselves.'],
  ['target', 'Know your real returns', 'XIRR and a comparison with the index tell you how your money really did, not just today’s change.'],
  ['sheet', 'Ready for tax time', 'Capital gains, P&L and dividend reports are ready to download in Excel for your CA.'],
  ['bell', 'Stay informed without opening the app', 'The day report reaches your inbox after the market closes.'],
  ['shield', 'Private and secure', 'Your data is in your own account. Passwords are never stored as plain text, saved PDF passwords are encrypted, and sharing is view only.'],
];

export default function InfoPage({ section, canSignup, onLogin, onSignup, onDemo }) {
  // open at the section that was asked for
  useEffect(() => {
    if (section === 'features') { window.scrollTo(0, 0); return; }   // the top of the page, with the header
    const el = document.getElementById('lpi-' + section);
    if (el) el.scrollIntoView({ block: 'start' });
  }, [section]);

  const list = (rows, cls = '') => (
    <ul className={'lpi-grid ' + cls}>
      {rows.map(([i, t, d]) => <li key={t}><span className="lpi-ic"><Ico n={i} /></span><h3>{t}</h3><p>{d}</p></li>)}
    </ul>
  );
  return (
    <main className="lpi">
      <section id="lpi-features" className="lpi-sec" aria-labelledby="lpi-f-h">
        <p className="lpi-eyebrow">Features</p>
        <h1 id="lpi-f-h">Everything your family’s investments need</h1>
        <p className="lpi-lead">One tracker for every portfolio, every asset type and every number that matters.</p>
        {list(FEATURES)}
      </section>

      <section id="lpi-benefits" className="lpi-sec" aria-labelledby="lpi-b-h">
        <p className="lpi-eyebrow">Benefits</p>
        <h2 id="lpi-b-h">Why families use ATC Portfolio Tracker</h2>
        <p className="lpi-lead">Less time adding things up, a clearer picture of how your money is really doing.</p>
        {list(BENEFITS, 'lpi-3')}
      </section>

      <section className="lpi-cta">
        <h2>See it with your own eyes</h2>
        <p>Open the demo portfolio, no account needed. Or create your account and add your own portfolio.</p>
        <div className="lpi-btns">
          {canSignup && <button type="button" className="pt-go lpi-go" onClick={onSignup}>Create free account <Ico n="arrow" size={20} /></button>}
          <button type="button" className="pt-ghost" onClick={onDemo}>View demo</button>
          <button type="button" className="pt-ghost" onClick={onLogin}>Log in</button>
        </div>
      </section>
    </main>
  );
}
