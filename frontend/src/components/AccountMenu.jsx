import { useEffect, useRef, useState } from 'react';
import { auth, currentPortfolio, switchPortfolio } from '../platform/api.js';
import PasswordInput from './PasswordInput.jsx';

const copy = async text => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { return false; } };

/* Account panel (server mode), opened from the tracker's profile menu: who is logged in, which portfolio is shown, sharing, password, admin, log out. */
export default function AccountMenu({ account, notice, onNotice }) {
  const [open, setOpen] = useState(!!notice);
  const [shares, setShares] = useState(null), [email, setEmail] = useState(''), [lastLink, setLastLink] = useState(null);
  const [pwOpen, setPwOpen] = useState(false), [pw1, setPw1] = useState(''), [pw2, setPw2] = useState('');
  const [users, setUsers] = useState(null), [temp, setTemp] = useState(null);
  const [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const boxRef = useRef(null);
  const user = account.user, list = account.portfolios || [];
  const cur = list.find(p => p.ownerId === currentPortfolio()) || list[0];
  const own = cur && cur.ownerId === user.id;

  // the tracker's profile menu (top right) shows who is logged in, and opens this panel ("Account & sharing") or logs out
  useEffect(() => {
    window.ATC_SHELL = { ...(window.ATC_SHELL || {}), account: { name: user.name || '', email: user.email || '', isAdmin: !!user.isAdmin, viewing: own ? '' : (cur && (cur.name || cur.email)) || '' } };
    const onPf = e => { if (e.detail === 'account') setOpen(true); else if (e.detail === 'logout') logout(); };
    window.addEventListener('atc-pf', onPf);
    return () => window.removeEventListener('atc-pf', onPf);
  });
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
  useEffect(() => { if (open && shares === null) auth.shares().then(r => setShares(r.shares || [])).catch(() => setShares([])); }, [open, shares]);

  const run = async fn => { setBusy(true); setMsg(''); try { await fn(); } catch (e) { setMsg((e && e.message) || 'Something went wrong.'); } setBusy(false); };
  const share = e => { e.preventDefault(); run(async () => {
    const r = await auth.share(email.trim());
    setEmail(''); setLastLink(r);
    setShares((await auth.shares()).shares || []);
    const ok = await copy(r.link);
    setMsg(r.emailed ? `Invite emailed to ${r.email}.${ok ? ' The link is also copied, if you want to send it yourself.' : ''}`
      : ok ? 'Invite link copied. Send it to them (WhatsApp, email…).' : 'Send them the invite link below.');
  }); };
  const unshare = em => run(async () => { await auth.unshare(em); setShares(s => s.filter(x => x.email !== em)); if (lastLink && lastLink.email === em) setLastLink(null); setMsg(`${em} can no longer view your portfolio.`); });
  const changePw = e => { e.preventDefault(); run(async () => {
    if (pw2.length < 8) throw new Error('Use a new password of at least 8 characters.');
    await auth.changePassword(pw1, pw2); setPw1(''); setPw2(''); setPwOpen(false);
    setMsg('Password changed. Other devices have been logged out.');
  }); };
  const loadUsers = () => run(async () => setUsers((await auth.users()).users || []));
  const reset = u => run(async () => { const r = await auth.resetPassword(u.id); setTemp({ email: u.email, password: r.password }); });
  const logout = () => run(async () => { await auth.logout(); try { localStorage.removeItem('atc-portfolio'); } catch (e) {} location.reload(); });

  const label = own ? (user.name || user.email) : `Viewing: ${cur.name || cur.email}`;
  return (
    <div className="sh-acc" ref={boxRef}>
      <button type="button" className={'sh-data-btn' + (own ? '' : ' sh-viewing')} aria-expanded={open} onClick={() => setOpen(o => !o)} title={user.email}>
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">{own
          ? <><circle cx="8" cy="5.5" r="2.8" stroke="currentColor" strokeWidth="1.4" /><path d="M2.8 14c.6-2.7 2.7-4.2 5.2-4.2s4.6 1.5 5.2 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>
          : <><path d="M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8Z" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" /></>}</svg>
        <span className="sh-ell">{label}</span>
      </button>
      {open && (
        <div className="sh-panel" role="dialog" aria-label="Account">
          {notice && <div className="sh-confirm"><p>{notice}</p><button className="sh-link" onClick={() => onNotice('')}>OK</button></div>}
          <div><div className="sh-k">Logged in as</div><b>{user.name}</b>{user.isAdmin && <span className="sh-tag">Admin</span>}<div className="sh-sub">{user.email}</div></div>

          {list.length > 1 && <>
            <div className="sh-h">Portfolio</div>
            <ul className="sh-roles">{list.map(p => (
              <li key={p.ownerId}>
                <span>{p.ownerId === user.id ? 'My portfolio' : `${p.name || p.email}`}<em>{p.ownerId === user.id ? '' : ' · view only'}</em></span>
                {p.ownerId === cur.ownerId ? <em>Showing</em> : <button className="sh-link" onClick={() => switchPortfolio(p.ownerId)}>Open</button>}
              </li>))}
            </ul>
          </>}

          {own && <>
            <div className="sh-h">Share my portfolio (view only)</div>
            <form className="sh-add" onSubmit={share}>
              <input type="email" required placeholder="Their email" value={email} onChange={e => setEmail(e.target.value)} aria-label="Email to share with" />
              <button className="sh-btn primary" disabled={busy}>Share</button>
            </form>
            <p className="sh-sub">{account.mail ? 'They get the invite by email. ' : ''}They open the invite link and log in (or create an account) with this email. They can see everything except PDF passwords, and change nothing.</p>
            {lastLink && <div className="sh-confirm"><p>Invite link for <b>{lastLink.email}</b>:</p><input className="sh-linkbox" readOnly value={lastLink.link} onFocus={e => e.target.select()} />
              <div className="sh-btns"><button className="sh-btn" onClick={async () => setMsg((await copy(lastLink.link)) ? 'Copied.' : 'Select the link and copy it.')}>Copy link</button></div></div>}
            {shares && shares.length > 0 && <ul className="sh-roles">{shares.map(s => (
              <li key={s.email}>
                <span title={s.email}>{s.email}</span>
                <em>{s.accepted ? 'can view' : 'invite sent'}</em>
                {!s.accepted && <button className="sh-link" onClick={async () => setMsg((await copy(s.link)) ? `Invite link for ${s.email} copied.` : s.link)}>Copy link</button>}
                <button className="sh-x" title={`Stop sharing with ${s.email}`} aria-label={`Stop sharing with ${s.email}`} onClick={() => unshare(s.email)}>×</button>
              </li>))}
            </ul>}
          </>}

          <div className="sh-h">Account</div>
          {!pwOpen && <button className="sh-btn" onClick={() => setPwOpen(true)}>Change password…</button>}
          {pwOpen && <form className="sh-confirm" onSubmit={changePw}>
            <PasswordInput required placeholder="Current password" aria-label="Current password" value={pw1} onChange={e => setPw1(e.target.value)} autoComplete="current-password" className="sh-in-wrap" />
            <PasswordInput required minLength={8} placeholder="New password (8+ characters)" aria-label="New password" value={pw2} onChange={e => setPw2(e.target.value)} autoComplete="new-password" className="sh-in-wrap" />
            <div className="sh-btns"><button className="sh-btn primary" disabled={busy}>Save</button><button type="button" className="sh-btn" onClick={() => setPwOpen(false)}>Cancel</button></div>
          </form>}

          {user.isAdmin && <>
            {!users && <button className="sh-btn" disabled={busy} onClick={loadUsers}>Users on this server…</button>}
            {users && <>
              <div className="sh-h">Users ({users.length})</div>
              <ul className="sh-roles">{users.map(u => (
                <li key={u.id}><span title={u.email}>{u.name} · {u.email}</span>{u.id !== user.id && <button className="sh-link" disabled={busy} onClick={() => reset(u)}>Reset password</button>}</li>))}
              </ul>
              {temp && <div className="sh-confirm"><p>New password for <b>{temp.email}</b>: <code>{temp.password}</code><br />Give it to them; they can change it after logging in.</p></div>}
            </>}
          </>}

          <button className="sh-btn" disabled={busy} onClick={logout}>Log out</button>
          {msg && <p className="sh-msg" role="status">{msg}</p>}
        </div>
      )}
    </div>
  );
}
