import { useEffect, useState } from 'react';
import markup from './markup.html?raw';
import Skeleton from '../components/Skeleton.jsx';

/* The tracker itself: its original markup, then its original script (public/legacy/app.js),
   loaded once as a classic script after window.claude has been installed.
   The skeleton loading screen stays over it until the script says its first data is on screen ("atc-ready"),
   then fades out. */
let started = false;
export default function LegacyApp() {
  const [phase, setPhase] = useState('loading');   // loading → leaving (fade) → done
  useEffect(() => {
    const done = () => setPhase(p => (p === 'loading' ? 'leaving' : p));
    addEventListener('atc-ready', done);
    const safety = setTimeout(done, 15000);   // never keep the page hidden for long, whatever happens
    if (!started) {
      started = true;
      // the chart library the Analytics page draws with (the Claude page loads it with a <script> tag of its own)
      const lib = document.createElement('script');
      lib.src = '/vendor/lightweight-charts.standalone.production.js';
      lib.async = false;
      document.body.appendChild(lib);
      const s = document.createElement('script');
      s.src = '/legacy/app.js';
      s.async = false;
      s.onerror = done;
      document.body.appendChild(s);
    }
    return () => { removeEventListener('atc-ready', done); clearTimeout(safety); };
  }, []);
  useEffect(() => {
    if (phase !== 'leaving') return;
    const t = setTimeout(() => setPhase('done'), 300);   // after the fade (shell.css .sk-cover)
    return () => clearTimeout(t);
  }, [phase]);
  return (
    <>
      <div className="legacy-root" dangerouslySetInnerHTML={{ __html: markup }} />
      {phase !== 'done' && <Skeleton cover leaving={phase === 'leaving'} />}
    </>
  );
}
