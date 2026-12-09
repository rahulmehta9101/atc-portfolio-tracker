import { useEffect, useState } from 'react';
import { auth } from '../platform/api.js';
import { marketStatus, MARKET_URL } from '../platform/market.js';
import Link from '../routes/Link.jsx';
import { navigate } from '../routes/router.js';
import { href } from '../routes/match.js';

const copy = async text => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; } };
const day = iso => { try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };

/* Admin page (server mode, admin only): the routes "admin" and "admin/users/:id" (routes/routeTable.js), opened from
   the tracker's profile menu ("Admin") or the Account panel. Everything the admin can do in one place: the server's
   state, live prices (Kite login), and the users on this server: reset a password, or remove an account for good.
   params.id: one user, picked out in the list (a user's name links there). onClose: leave the page. */
export default function AdminPage({ account, params = {}, onClose }) {
  const me = account.user, picked = params.id || '';
  const [health, setHealth] = useState(null), [mkt, setMkt] = useState(null);
  const [users, setUsers] = useState(null), [q, setQ] = useState('');
  const [temp, setTemp] = useState(null);                  // {email, password} after a reset
  const [removing, setRemoving] = useState(null), [typed, setTyped] = useState('');
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);

  useEffect(() => {   // Escape leaves the page (Back does too: it is an address of its own)
    const onKey = e => { if (e.key === 'Escape' && !removing) onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [removing, onClose]);

  const loadAll = () => Promise.all([
    auth.health().then(setHealth).catch(() => setHealth(false)),
    marketStatus().then(s => setMkt(s || false)),
    auth.users().then(r => setUsers(r.users || [])).catch(e => { setUsers([]); setMsg(e.message || 'Could not load the users.'); }),
  ]);
  useEffect(() => {
    setMsg(''); loadAll();
    const onMsg = e => { if (e.data && e.data.atcKite) marketStatus().then(s => setMkt(s || false)); };   // after the Kite login window
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async fn => { setBusy(true); setMsg(''); try { await fn(); } catch (e) { setMsg((e && e.message) || 'Something went wrong.'); } setBusy(false); };
  const reset = u => run(async () => { const r = await auth.resetPassword(u.id); setTemp({ email: u.email, password: r.password }); });
  const askRemove = u => { setRemoving(u); setTyped(''); setTemp(null); setMsg(''); };
  const remove = e => { e.preventDefault(); run(async () => {
    const u = removing;
    if (typed.trim().toLowerCase() !== u.email) throw new Error('Type the email exactly to confirm.');
    await auth.removeUser(u.id);
    setRemoving(null); setTyped('');
    setUsers(list => list.filter(x => x.id !== u.id));
    auth.health().then(setHealth).catch(() => {});
    setMsg(`${u.email} has been removed from the server, with their portfolio and files.`);
    if (picked === u.id) navigate(href('admin'), { replace: true });   // that user's address no longer exists
  }); };
  const kiteLogout = () => run(async () => { await fetch(MARKET_URL + '/kite/logout', { method: 'POST', credentials: 'include' }); setMkt(await marketStatus()); });

  const pickedUser = picked && users ? users.find(u => u.id === picked) : null;
  const shown = (users || []).filter(u => picked ? u.id === picked : !q.trim() || (u.name + ' ' + u.email).toLowerCase().includes(q.trim().toLowerCase()));
  const db = health && health.db;
  return (
    <div className="ad-wrap" role="dialog" aria-modal="true" aria-labelledby="ad-title">
      <div className="ad-page">
        <header className="ad-head">
          <div><div className="sh-k">Admin</div><h1 id="ad-title">Server administration</h1></div>
          <div className="sh-btns">
            <button className="sh-btn" disabled={busy} onClick={() => run(loadAll)}>Refresh</button>
            <button className="sh-btn" onClick={onClose}>Close</button>
          </div>
        </header>

        <section className="ad-cards">
          <div className="ad-card"><div className="sh-k">Users</div><b>{health ? health.users : '–'}</b></div>
          <div className="ad-card"><div className="sh-k">Records</div><b>{health ? health.records.toLocaleString('en-IN') : '–'}</b></div>
          <div className="ad-card"><div className="sh-k">Database</div><b>{db ? (db.kind === 'postgres' ? 'PostgreSQL' : 'db.json file') : '–'}</b>
            {db && db.kind === 'postgres' && <div className="sh-sub">{db.error ? `Error: ${db.error}` : db.waiting ? `${db.waiting} change(s) waiting to be saved` : 'All changes saved'}</div>}</div>
          <div className="ad-card"><div className="sh-k">Live prices</div>
            <b>{mkt === null ? '…' : !mkt ? 'Not running' : mkt.source === 'kite' ? 'Kite Connect' : mkt.source === 'yahoo' ? 'Yahoo Finance' : 'No source'}</b>
            {mkt && <div className="sh-sub">{mkt.kite.loggedIn ? `Kite: logged in${mkt.kite.user ? ' as ' + mkt.kite.user : ''} until about 6 AM.` : mkt.kite.configured ? 'Kite is set up but not logged in today.' : 'Kite Connect is not set up (KITE_API_KEY in .env).'}</div>}
            {mkt && mkt.canLogin && !mkt.kite.loggedIn && <button className="sh-btn primary" onClick={() => window.open(MARKET_URL + '/kite/login', 'atc-kite', 'width=520,height=720')}>Log in to Kite</button>}
            {mkt && mkt.canLogin && mkt.kite.loggedIn && <button className="sh-btn" disabled={busy} onClick={kiteLogout}>Log out of Kite</button>}
          </div>
        </section>

        <section className="ad-users">
          <div className="ad-bar">
            <h2>{picked ? <><Link to="admin" className="sh-link">Users</Link> › {pickedUser ? pickedUser.name : 'User'}</> : <>Users {users ? `(${users.length})` : ''}</>}</h2>
            {!picked && <input className="sh-input ad-search" type="search" placeholder="Search name or email" aria-label="Search users" value={q} onChange={e => setQ(e.target.value)} />}
          </div>
          {msg && <p className="sh-msg ad-msg" role="status">{msg}</p>}
          {temp && <div className="sh-confirm"><p>New password for <b>{temp.email}</b>: <code>{temp.password}</code><br />Give it to them; they can change it after logging in. They have been logged out everywhere.</p>
            <div className="sh-btns"><button className="sh-btn" onClick={async () => setMsg((await copy(temp.password)) ? 'Password copied.' : 'Select the password and copy it.')}>Copy password</button><button className="sh-btn" onClick={() => setTemp(null)}>Done</button></div></div>}
          {users === null ? <p className="sh-msg">Loading…</p> : (
            <div className="ad-table-wrap">
              <table className="ad-table">
                <thead><tr><th>User</th><th>Joined</th><th className="ad-num">Records</th><th className="ad-num">Shared with</th><th className="ad-num">Logged in on</th><th aria-label="Actions" /></tr></thead>
                <tbody>{shown.map(u => (
                  <tr key={u.id}>
                    <td>{picked ? <b>{u.name}</b> : <Link to="adminUser" params={{ id: u.id }} className="ad-user" title={`Open ${u.name}`}><b>{u.name}</b></Link>}{u.isAdmin && <span className="sh-tag">Admin</span>}{u.id === me.id && <span className="sh-tag">You</span>}{!u.verified && <span className="sh-tag">Not verified</span>}<div className="sh-sub">{u.email}</div></td>
                    <td>{day(u.createdAt)}</td>
                    <td className="ad-num">{u.records.toLocaleString('en-IN')}</td>
                    <td className="ad-num">{u.shares}</td>
                    <td className="ad-num">{u.sessions} device{u.sessions === 1 ? '' : 's'}</td>
                    <td className="ad-act">{u.id !== me.id && !u.isAdmin && <>
                      <button className="sh-btn" disabled={busy} onClick={() => reset(u)}>Reset password</button>
                      <button className="sh-btn ad-danger" disabled={busy} onClick={() => askRemove(u)}>Remove</button>
                    </>}</td>
                  </tr>))}
                  {shown.length === 0 && <tr><td colSpan="6" className="sh-msg">{picked ? <>There is no user with this address (they may have been removed). <Link to="admin" className="sh-link">All users</Link></> : <>No users match “{q}”.</>}</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      {removing && (
        <div className="ad-modal" role="alertdialog" aria-modal="true" aria-labelledby="ad-rm-title">
          <form className="ad-modal-box" onSubmit={remove}>
            <h2 id="ad-rm-title">Remove {removing.name}?</h2>
            <p>This deletes the account <b>{removing.email}</b> from the server for good: their portfolio ({removing.records.toLocaleString('en-IN')} records), uploaded files, shares and logins. It cannot be undone here; only the older daily backups in server-data/backups still have a copy.</p>
            <label className="sh-field">Type <b>{removing.email}</b> to confirm
              <input autoFocus value={typed} onChange={e => setTyped(e.target.value)} autoComplete="off" spellCheck="false" />
            </label>
            <div className="sh-btns">
              <button className="sh-btn ad-danger-solid" disabled={busy || typed.trim().toLowerCase() !== removing.email}>Remove user</button>
              <button type="button" className="sh-btn" disabled={busy} onClick={() => setRemoving(null)}>Cancel</button>
            </div>
            {msg && <p className="sh-err" role="status">{msg}</p>}
          </form>
        </div>
      )}
    </div>
  );
}
