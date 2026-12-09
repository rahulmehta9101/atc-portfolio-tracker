/* Saves everything in PostgreSQL (DATABASE_URL in .env). The tables are created on the first start:
     atc_users       accounts (password stored as an scrypt hash)
     atc_sessions    who is logged in (hash of the browser's cookie token)
     atc_shares      "owner lets this email view their portfolio"
     atc_portfolios  per-user counters
     atc_docs        every record: owner_id, path ("trades/abc"), data (JSON, exactly as the tracker saved it)
   Example query:  SELECT data->>'stock' AS stock, data FROM atc_docs WHERE path LIKE 'trades/%' AND data IS NOT NULL;
   Live prices change every few seconds, so they are written at most every 20 seconds; everything else at once.
   If the database is briefly unreachable, changes wait in memory and are written when it is back. */
import pg from 'pg';

const SLOW = p => p.startsWith('live/') || p.startsWith('chartcache/');
const SCHEMA = `
CREATE TABLE IF NOT EXISTS atc_users (
  id text PRIMARY KEY, email text NOT NULL UNIQUE, name text NOT NULL DEFAULT '', pass text NOT NULL,
  is_admin boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS atc_sessions (
  token_hash text PRIMARY KEY, user_id text NOT NULL REFERENCES atc_users(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS atc_shares (
  owner_id text NOT NULL REFERENCES atc_users(id) ON DELETE CASCADE, email text NOT NULL, token text NOT NULL UNIQUE,
  user_id text REFERENCES atc_users(id) ON DELETE SET NULL, created_at timestamptz NOT NULL DEFAULT now(), accepted_at timestamptz,
  PRIMARY KEY (owner_id, email));
CREATE TABLE IF NOT EXISTS atc_portfolios (owner_id text PRIMARY KEY, seq bigint NOT NULL DEFAULT 0, reset_at bigint NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS atc_docs (
  owner_id text NOT NULL, path text NOT NULL, data json, seq bigint NOT NULL, client text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (owner_id, path));
ALTER TABLE atc_users ADD COLUMN IF NOT EXISTS verified boolean NOT NULL DEFAULT true;
ALTER TABLE atc_users ADD COLUMN IF NOT EXISTS settings json;
`;
const qi = s => '"' + String(s).replace(/"/g, '""') + '"';
const safeUrl = u => String(u).replace(/^([a-z]+:\/\/[^:/@]+):.*@([^@]*)$/i, '$1:****@$2');   // the password may itself contain @

async function connect(url) {
  const pool = new pg.Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 8000 });
  pool.on('error', e => console.error('[postgres]', e.message));
  try { await pool.query('SELECT 1'); return pool; }
  catch (e) {
    await pool.end().catch(() => {});
    if (e.code !== '3D000') throw e;   // the database doesn't exist yet: create it
    const u = new URL(url), name = decodeURIComponent(u.pathname.slice(1));
    u.pathname = '/postgres';
    const admin = new pg.Client({ connectionString: u.toString(), connectionTimeoutMillis: 8000 });
    await admin.connect();
    try { await admin.query(`CREATE DATABASE ${qi(name)}`); console.log(`[postgres] created database "${name}"`); }
    finally { await admin.end().catch(() => {}); }
    const p2 = new pg.Pool({ connectionString: url, max: 5, connectionTimeoutMillis: 8000 });
    p2.on('error', e2 => console.error('[postgres]', e2.message));
    await p2.query('SELECT 1');
    return p2;
  }
}

export function explainPgError(e, url) {
  const m = e && e.message || String(e);
  if (e && e.code === '28P01') return `PostgreSQL rejected the user name or password in DATABASE_URL (${safeUrl(url)}).`;
  if (e && (e.code === 'ECONNREFUSED' || e.code === 'ETIMEDOUT' || e.code === 'ENOTFOUND')) return `PostgreSQL is not reachable at ${safeUrl(url)}. Is the PostgreSQL service running?`;
  if (e && e.code === '42501') return `The PostgreSQL user has no permission (${m}). Use a user that can create tables, or create the database first.`;
  return `PostgreSQL error: ${m}`;
}

export async function createPgAdapter(url) {
  const pool = await connect(url);
  await pool.query(SCHEMA);
  await pool.query(`DELETE FROM atc_sessions WHERE expires_at < now()`);
  await pool.query(`DELETE FROM atc_docs WHERE data IS NULL AND updated_at < now() - interval '30 days'`);   // old deletion markers

  async function load() {
    const u = await pool.query('SELECT id, email, name, pass, is_admin, verified, settings, created_at FROM atc_users');
    const s = await pool.query('SELECT token_hash, user_id, expires_at FROM atc_sessions');
    const sh = await pool.query('SELECT owner_id, email, token, user_id, created_at, accepted_at FROM atc_shares');
    const po = await pool.query('SELECT owner_id, seq, reset_at FROM atc_portfolios');
    const d = await pool.query('SELECT owner_id, path, data, seq, client FROM atc_docs');
    const owners = {};
    const o = id => (owners[id] ||= { seq: 0, resetAt: 0, docs: {}, log: {} });
    for (const r of po.rows) { const x = o(r.owner_id); x.seq = Math.max(x.seq, +r.seq); x.resetAt = +r.reset_at; }
    for (const r of d.rows) {
      const x = o(r.owner_id), seq = +r.seq;
      if (r.data !== null) x.docs[r.path] = r.data;
      x.log[r.path] = [seq, r.client || ''];
      if (seq > x.seq) x.seq = seq;
    }
    return {
      version: 2,
      users: u.rows.map(r => ({ id: r.id, email: r.email, name: r.name, pass: r.pass, isAdmin: r.is_admin, verified: r.verified, settings: r.settings || {}, createdAt: new Date(r.created_at).toISOString() })),
      sessions: s.rows.map(r => ({ hash: r.token_hash, userId: r.user_id, exp: new Date(r.expires_at).getTime() })),
      shares: sh.rows.map(r => ({ ownerId: r.owner_id, email: r.email, token: r.token, userId: r.user_id, createdAt: new Date(r.created_at).toISOString(), acceptedAt: r.accepted_at ? new Date(r.accepted_at).toISOString() : null })),
      owners,
    };
  }

  /* one write at a time, in order */
  let chain = Promise.resolve();
  const serial = fn => { const run = chain.then(fn); chain = run.catch(() => {}); return run; };
  const tx = fn => serial(async () => {
    const c = await pool.connect();
    try { await c.query('BEGIN'); const r = await fn(c); await c.query('COMMIT'); return r; }
    catch (e) { await c.query('ROLLBACK').catch(() => {}); throw e; }
    finally { c.release(); }
  });

  /* records waiting to be written: "owner\0path" → {ownerId, path, data, seq, client} */
  const pending = new Map();
  let timer = null, lastError = '';
  const UPSERT = `INSERT INTO atc_docs (owner_id, path, data, seq, client, updated_at) VALUES ($1, $2, $3::json, $4, $5, now())
    ON CONFLICT (owner_id, path) DO UPDATE SET data = EXCLUDED.data, seq = EXCLUDED.seq, client = EXCLUDED.client, updated_at = now()`;
  function later(ms) {
    if (timer && ms >= timer.ms) return;
    if (timer) clearTimeout(timer.t);
    timer = { t: setTimeout(() => { timer = null; writePending().catch(() => {}); }, ms), ms };
  }
  async function writePending() {
    if (!pending.size) return;
    const batch = [...pending.values()]; pending.clear();
    try {
      await tx(async c => { for (const x of batch) await c.query(UPSERT, [x.ownerId, x.path, x.data === null ? null : JSON.stringify(x.data), x.seq, x.client]); });
      if (lastError) console.log('[postgres] connected again, changes saved.');
      lastError = '';
    } catch (e) {
      for (const x of batch) { const k = x.ownerId + '\0' + x.path, cur = pending.get(k); if (!cur || cur.seq < x.seq) pending.set(k, x); }
      if (!lastError) console.error('[postgres] could not save, trying again every 5 seconds:', e.message);
      lastError = e.message;
      later(5000);
    }
  }

  return {
    kind: 'postgres', label: safeUrl(url), pool, load,
    attach() {},
    status: () => ({ waiting: pending.size, error: lastError }),
    isEmpty: async () => { const r = await pool.query('SELECT (SELECT count(*) FROM atc_users) + (SELECT count(*) FROM atc_docs) AS n'); return +r.rows[0].n === 0; },
    saveUser: u => serial(() => pool.query(`INSERT INTO atc_users (id, email, name, pass, is_admin, verified, settings, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7::json,$8)
      ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name, pass = EXCLUDED.pass, is_admin = EXCLUDED.is_admin, verified = EXCLUDED.verified, settings = EXCLUDED.settings`,
      [u.id, u.email, u.name, u.pass, !!u.isAdmin, u.verified !== false, JSON.stringify(u.settings || {}), u.createdAt])),
    saveSession: s => serial(() => pool.query('INSERT INTO atc_sessions (token_hash, user_id, expires_at) VALUES ($1,$2,$3) ON CONFLICT (token_hash) DO NOTHING', [s.hash, s.userId, new Date(s.exp)])),
    deleteSession: h => serial(() => pool.query('DELETE FROM atc_sessions WHERE token_hash = $1', [h])),
    saveShare: s => serial(() => pool.query(`INSERT INTO atc_shares (owner_id, email, token, user_id, created_at, accepted_at) VALUES ($1,$2,$3,$4,$5,$6)
      ON CONFLICT (owner_id, email) DO UPDATE SET token = EXCLUDED.token, user_id = EXCLUDED.user_id, accepted_at = EXCLUDED.accepted_at`,
      [s.ownerId, s.email, s.token, s.userId, s.createdAt, s.acceptedAt])),
    deleteShare: (ownerId, email) => serial(() => pool.query('DELETE FROM atc_shares WHERE owner_id = $1 AND email = $2', [ownerId, email])),
    async saveDoc(ownerId, path, data, seq, client) {
      pending.set(ownerId + '\0' + path, { ownerId, path, data, seq, client });
      if (SLOW(path)) { later(20000); return; }
      if (timer) { clearTimeout(timer.t); timer = null; }
      await writePending();
    },
    /* a whole portfolio replaced (backup import): old records removed, new ones written */
    async replaceOwner(ownerId, o) {
      for (const k of [...pending.keys()]) if (k.startsWith(ownerId + '\0')) pending.delete(k);
      await tx(async c => {
        await c.query('DELETE FROM atc_docs WHERE owner_id = $1', [ownerId]);
        for (const [path, data] of o.docs) await c.query(UPSERT, [ownerId, path, JSON.stringify(data), o.seq, '']);
        await c.query(`INSERT INTO atc_portfolios (owner_id, seq, reset_at) VALUES ($1,$2,$3) ON CONFLICT (owner_id) DO UPDATE SET seq = EXCLUDED.seq, reset_at = EXCLUDED.reset_at`, [ownerId, o.seq, o.resetAt]);
      });
    },
    /* an account removed by the admin: its records, shares, sessions and the account itself, in one transaction */
    async deleteUser(id) {
      for (const k of [...pending.keys()]) if (k.startsWith(id + '\0')) pending.delete(k);
      await tx(async c => {
        await c.query('DELETE FROM atc_docs WHERE owner_id = $1', [id]);
        await c.query('DELETE FROM atc_portfolios WHERE owner_id = $1', [id]);
        await c.query('DELETE FROM atc_shares WHERE owner_id = $1 OR user_id = $1', [id]);
        await c.query('DELETE FROM atc_sessions WHERE user_id = $1', [id]);
        await c.query('DELETE FROM atc_users WHERE id = $1', [id]);
      });
    },
    async moveOwner(from, to) {
      await writePending();
      await tx(async c => {
        await c.query('UPDATE atc_docs SET owner_id = $2 WHERE owner_id = $1', [from, to]);
        await c.query('UPDATE atc_portfolios SET owner_id = $2 WHERE owner_id = $1', [from, to]);
      });
    },
    /* first start with PostgreSQL: everything from db.json is copied in, in one transaction */
    async importAll(data) {
      await tx(async c => {
        for (const u of data.users || []) await c.query('INSERT INTO atc_users (id, email, name, pass, is_admin, verified, settings, created_at) VALUES ($1,$2,$3,$4,$5,$6,$7::json,$8)', [u.id, u.email, u.name, u.pass, !!u.isAdmin, u.verified !== false, JSON.stringify(u.settings || {}), u.createdAt]);
        for (const s of data.sessions || []) if (s.exp > Date.now()) await c.query('INSERT INTO atc_sessions (token_hash, user_id, expires_at) VALUES ($1,$2,$3)', [s.hash, s.userId, new Date(s.exp)]);
        for (const s of data.shares || []) await c.query('INSERT INTO atc_shares (owner_id, email, token, user_id, created_at, accepted_at) VALUES ($1,$2,$3,$4,$5,$6)', [s.ownerId, s.email, s.token, s.userId, s.createdAt, s.acceptedAt]);
        for (const [id, o] of Object.entries(data.owners || {})) {
          await c.query('INSERT INTO atc_portfolios (owner_id, seq, reset_at) VALUES ($1,$2,$3)', [id, +o.seq || 0, +o.resetAt || 0]);
          for (const [path, d] of Object.entries(o.docs || {})) {
            const [seq, client] = (o.log || {})[path] || [+o.seq || 0, ''];
            await c.query(UPSERT, [id, path, JSON.stringify(d), seq, client]);
          }
        }
      });
    },
    async flush() { if (timer) { clearTimeout(timer.t); timer = null; } await writePending(); await chain; },
    async close() { await this.flush().catch(() => {}); await pool.end().catch(() => {}); },
  };
}
