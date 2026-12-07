/* Picks where the data is saved:
     DB_TYPE=postgres + DATABASE_URL=postgres://user:password@localhost:5432/atc   → PostgreSQL
     DB_TYPE=file (or no DATABASE_URL)                                            → server-data/db.json
   The first time PostgreSQL is used, everything already in server-data/db.json is copied into it
   (db.json is then renamed, so it is not copied twice). */
import { existsSync } from 'node:fs';
import { rename } from 'node:fs/promises';
import { join } from 'node:path';
import { createCore } from './core.mjs';
import { createFileAdapter, readDbFile } from './file.mjs';
import { createSealer } from '../secret.mjs';

export function storeKind() {
  const t = String(process.env.DB_TYPE || '').trim().toLowerCase();
  if (t === 'file' || t === 'json') return 'file';
  if (t === 'postgres' || t === 'postgresql' || t === 'pg') return 'postgres';
  if (t) throw new Error(`DB_TYPE=${t} is not supported. Use postgres or file.`);
  return process.env.DATABASE_URL ? 'postgres' : 'file';
}

export async function createStore({ dataDir }) {
  const dbFile = join(dataDir, 'db.json');
  const sealer = createSealer();
  if (storeKind() === 'file') {
    const a = await createFileAdapter(dbFile);
    const core = createCore(a, a.loaded, sealer); a.attach(core);
    return Object.assign(core, { label: 'server-data/db.json', dbStatus: () => ({ kind: 'file' }) });
  }

  const url = String(process.env.DATABASE_URL || '').trim();
  if (!url) throw new Error('DB_TYPE=postgres needs DATABASE_URL in .env, e.g. DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/atc');
  if (url.includes('YOUR_POSTGRES_PASSWORD')) throw new Error('Open the .env file and replace YOUR_POSTGRES_PASSWORD in DATABASE_URL with the password you chose when installing PostgreSQL.\n(Or set DB_TYPE=file to keep the data in server-data/db.json instead.)');
  const { createPgAdapter, explainPgError } = await import('./postgres.mjs');
  let a;
  try { a = await createPgAdapter(url); }
  catch (e) { throw new Error(explainPgError(e, url)); }

  if (existsSync(dbFile) && await a.isEmpty()) {
    const old = await readDbFile(dbFile);
    if (old && (old.users.length || Object.keys(old.owners).length)) {
      await a.importAll(old);
      const moved = join(dataDir, `db-copied-to-postgres-${new Date().toISOString().slice(0, 10)}.json`);
      await rename(dbFile, moved).catch(() => {});
      console.log(`[postgres] copied the data from db.json into PostgreSQL (the file is kept as ${moved})`);
    }
  }
  const core = createCore(a, await a.load(), sealer);
  return Object.assign(core, { label: 'PostgreSQL · ' + a.label, dbStatus: () => ({ kind: 'postgres', ...a.status() }) });
}
