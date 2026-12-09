import { useEffect, useRef, useState } from 'react';
import { exportBackup, importBackup, setMode } from '../platform/index.js';
import { readLocalData } from '../platform/local.js';
import { marketStatus, MARKET_URL } from '../platform/market.js';
import { portfolioHeaders } from '../platform/api.js';
import AccountMenu from './AccountMenu.jsx';

const ago = iso => { if (!iso) return ''; const s = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 1000)); return s < 60 ? `${s} sec ago` : s < 3600 ? `${Math.round(s / 60)} min ago` : `${Math.round(s / 3600)} hr ago`; };

/* "Server" (or "Local") panel, opened from the tracker's profile menu: where the data is kept, live prices, backup download and import. */
export default function DataBar({ backend, apiReady, account, notice, onNotice }) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const [pendingFile, setPendingFile] = useState(null);
  const [mkt, setMkt] = useState(null);
  const [localCount, setLocalCount] = useState(0), [confirmCopy, setConfirmCopy] = useState(false);
  const [undo, setUndo] = useState(null), [confirmUndo, setConfirmUndo] = useState(false);
  const fileRef = useRef(null), boxRef = useRef(null);
  const isApi = backend.mode === 'api';
  const pg = account && account.storage === 'postgres';
  const viewing = isApi && backend.me && backend.me.isOwner === false;

  // the tracker's profile menu (top right) opens this panel: "Server"
  useEffect(() => {
    window.ATC_SHELL = { ...(window.ATC_SHELL || {}), data: true, mode: backend.mode };
    const onPf = e => { if (e.detail === 'server') setOpen(true); };
    window.addEventListener('atc-pf', onPf);
    return () => window.removeEventListener('atc-pf', onPf);
  }, [backend.mode]);
  useEffect(() => {   // Back closes the menu
    if (!open) return;
    const close = () => setOpen(false);
    window.ATCNav.open(close);
    return () => window.ATCNav.close(close);
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onDoc = e => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open]);

  // live price status, refreshed while the panel is open
  useEffect(() => {
    if (!open) return;
    let live = true;
    const load = () => marketStatus().then(s => { if (live) setMkt(s || false); });
    load();
    const t = setInterval(load, 10000);
    const onMsg = e => { if (e.data && e.data.atcKite) load(); };
    window.addEventListener('message', onMsg);
    return () => { live = false; clearInterval(t); window.removeEventListener('message', onMsg); };
  }, [open]);

  // is there an import that can be undone?
  useEffect(() => {
    if (!open || !isApi || !backend.canManage) return;
    fetch(MARKET_URL + '/import/undo', { credentials: 'include', headers: portfolioHeaders() }).then(r => r.json()).then(setUndo).catch(() => setUndo(null));
  }, [open, isApi, backend.canManage]);

  // data left in this browser from Local mode, that can be copied to the server
  useEffect(() => {
    if (!open || !isApi || !backend.canManage) return;
    readLocalData().then(d => setLocalCount(Object.keys(d.docs).length)).catch(() => setLocalCount(0));
  }, [open, isApi, backend.canManage]);

  const run = async fn => { setBusy(true); setMsg(''); try { await fn(); } catch (e) { setMsg((e && e.message) || 'Something went wrong.'); } setBusy(false); };
  const doExport = () => run(async () => { const r = await exportBackup(backend); setMsg(`Backup saved: ${r.docs} records, ${r.files} PDF files.`); });
  const doImport = () => run(async () => {
    const r = await importBackup(backend, pendingFile, setMsg);
    setPendingFile(null);
    setMsg(`Imported ${r.docs} records and ${r.files} PDF files. Reloading…`);
    setTimeout(() => location.reload(), 1200);
  });
  const doCopyLocal = () => run(async () => {
    setMsg('Reading the data in this browser…');
    const { docs, blobs } = await readLocalData();
    await backend.importAll({ docs, blobs }, { onProgress: setMsg });
    setConfirmCopy(false);
    setMsg(`Copied ${Object.keys(docs).length} records and ${Object.keys(blobs).length} PDF files to the server. Reloading…`);
    setTimeout(() => location.reload(), 1200);
  });
  const doUndo = () => run(async () => {
    const r = await fetch(MARKET_URL + '/import/undo', { method: 'POST', credentials: 'include', headers: portfolioHeaders() });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || 'Could not undo the import.');
    setConfirmUndo(false);
    setMsg(`Your data from before the last import is back (${j.count} records). Reloading…`);
    setTimeout(() => location.reload(), 1200);
  });
  const kiteLogout = () => run(async () => { await fetch(MARKET_URL + '/kite/logout', { method: 'POST', credentials: 'include' }); setMkt(await marketStatus()); });

  const feed = mkt && mkt.feed;
  return (
    <div className="sh-bar">
    <div className="sh-data" ref={boxRef}>
      <button type="button" className="sh-data-btn" aria-expanded={open} onClick={() => setOpen(o => !o)} title={backend.label}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true"><ellipse cx="8" cy="3.5" rx="5.5" ry="2" stroke="currentColor" strokeWidth="1.4" /><path d="M2.5 3.5v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9M2.5 8c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2" stroke="currentColor" strokeWidth="1.4" /></svg>
        <span>{isApi ? 'Server' : 'Local'}</span>
      </button>
      {open && (
        <div className="sh-panel" role="dialog" aria-label="Data">
          <div><div className="sh-k">Data is kept in</div><b>{isApi ? (pg ? 'PostgreSQL database on your server' : 'Your server') : 'This browser only'}</b><div className="sh-sub">{isApi ? (pg ? 'Records in PostgreSQL, PDFs in server-data/files, a daily copy in server-data/backups' : 'server-data/db.json, with a daily copy in server-data/backups') : 'Clearing browser data deletes it: download a backup now and then.'}</div>
            {viewing && <div className="sh-sub">You are viewing {backend.me.ownerName || backend.me.ownerEmail}’s portfolio. It is view only.</div>}</div>
          {apiReady && <button className="sh-btn" onClick={() => setMode(isApi ? 'local' : 'api')}>Switch to {isApi ? 'Local mode' : 'the server'}</button>}

          <div className="sh-h">Live prices</div>
          {mkt === null && <p className="sh-msg">Checking…</p>}
          {mkt === false && <p className="sh-msg">The price server isn’t running, so prices stay at the last saved value. Start it with <b>npm run dev</b> or <b>npm start</b>.</p>}
          {mkt && <>
            <div><b>{mkt.source === 'kite' ? 'Kite Connect (real time)' : mkt.source === 'yahoo' ? 'Yahoo Finance (free)' : 'No price source'}</b>
              <div className="sh-sub">{mkt.kite.loggedIn ? `Kite: logged in${mkt.kite.user ? ' as ' + mkt.kite.user : ''} until about 6 AM.` : mkt.kite.configured ? 'Kite is set up but not logged in today.' : 'F&O option prices come from NSE; futures need Kite Connect (KITE_API_KEY in .env).'}</div></div>
            {feed && feed.enabled && isApi && <div className="sh-sub">
              {feed.waitingForTab ? 'A browser tab is running the price feed (Tools page).' :
                feed.lastAt ? `Server feed: updated ${ago(feed.lastAt)} · ${feed.priced} of ${feed.total} stocks priced · ${feed.marketOpen ? 'every 15 sec' : 'market closed, every 10 min'}` : 'Server feed: starting…'}
              {feed.error ? <><br />{feed.error}</> : null}
            </div>}
            {mkt.canLogin && !mkt.kite.loggedIn && <button className="sh-btn primary" onClick={() => window.open(MARKET_URL + '/kite/login', 'atc-kite', 'width=520,height=720')}>Log in to Kite</button>}
            {mkt.canLogin && mkt.kite.loggedIn && <button className="sh-btn" disabled={busy} onClick={kiteLogout}>Log out of Kite</button>}
          </>}

          <div className="sh-h">Backup</div>
          <button className="sh-btn" disabled={busy} onClick={doExport}>Download backup (JSON)</button>
          {backend.canManage && <>
            <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={e => { setPendingFile(e.target.files[0] || null); e.target.value = ''; }} />
            {!pendingFile && <button className="sh-btn" disabled={busy} onClick={() => fileRef.current.click()}>Import backup…</button>}
            {pendingFile && <div className="sh-confirm">
              <p>All data {isApi ? 'on the server' : 'in this browser'} will be replaced by <b>{pendingFile.name}</b>.</p>
              <div className="sh-btns"><button className="sh-btn primary" disabled={busy} onClick={doImport}>Import</button><button className="sh-btn" disabled={busy} onClick={() => setPendingFile(null)}>Cancel</button></div>
            </div>}
            {isApi && undo && undo.available && !confirmUndo && <button className="sh-btn" disabled={busy} onClick={() => setConfirmUndo(true)}>Undo last import…</button>}
            {isApi && confirmUndo && <div className="sh-confirm">
              <p>Your portfolio goes back to how it was just before the import of {new Date(undo.at).toLocaleString()}. Changes made after that import are replaced (a copy of them is kept, so this can be undone too).</p>
              <div className="sh-btns"><button className="sh-btn primary" disabled={busy} onClick={doUndo}>Undo import</button><button className="sh-btn" disabled={busy} onClick={() => setConfirmUndo(false)}>Cancel</button></div>
            </div>}
            {isApi && localCount > 0 && !confirmCopy && <button className="sh-btn" disabled={busy} onClick={() => setConfirmCopy(true)}>Copy this browser’s Local data to the server ({localCount} records)…</button>}
            {isApi && confirmCopy && <div className="sh-confirm">
              <p>All data on the server will be replaced by the {localCount} records kept in this browser (Local mode). The server keeps a copy of its current data in server-data/backups first.</p>
              <div className="sh-btns"><button className="sh-btn primary" disabled={busy} onClick={doCopyLocal}>Copy to server</button><button className="sh-btn" disabled={busy} onClick={() => setConfirmCopy(false)}>Cancel</button></div>
            </div>}
          </>}
          {msg && <p className="sh-msg" role="status">{msg}</p>}
        </div>
      )}
    </div>
    {isApi && account && account.user && <AccountMenu account={account} notice={notice} onNotice={onNotice} />}
    </div>
  );
}
