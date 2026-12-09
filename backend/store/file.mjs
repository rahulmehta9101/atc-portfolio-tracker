/* Saves everything in one JSON file (server-data/db.json). No database to install.
   Edits are written within a fraction of a second; frequent live-price updates at most every 20 seconds. */
import { readFile, writeFile, rename, copyFile, unlink } from 'node:fs/promises';
import { writeFileSync, renameSync } from 'node:fs';
import { LEGACY } from './core.mjs';

/* db.json from before accounts existed ({seq, docs, log}) → the same records as the "_legacy" owner */
export function upgrade(raw) {
  if (raw && raw.version === 2) return raw;
  const o = { seq: 0, docs: {}, log: {}, resetAt: 0, ...(raw || {}) };
  if (Array.isArray(o.log)) o.log = Object.fromEntries(o.log.map(c => [c.path, [c.seq, c.client || '']]));
  const has = Object.keys(o.docs || {}).length > 0;
  return { version: 2, users: [], sessions: [], shares: [], owners: has ? { [LEGACY]: { seq: o.seq, resetAt: o.resetAt || 0, docs: o.docs, log: o.log || {} } } : {} };
}

export async function readDbFile(file) {
  try { return upgrade(JSON.parse(await readFile(file, 'utf8'))); }
  catch (e) {
    if (e.code === 'ENOENT') return null;
    throw new Error(`${file} could not be read (${e.message}). Restore a copy from server-data/backups and start again.`);
  }
}

export async function createFileAdapter(file) {
  const loaded = (await readDbFile(file)) || upgrade(null);
  let dump = () => loaded, timer = null, saving = false, dirty = false;
  const text = () => JSON.stringify(dump());

  async function writeNow() {
    if (saving) { dirty = true; return; }
    saving = true; dirty = false;
    const tmp = file + '.tmp';
    try {
      await writeFile(tmp, text());
      for (let i = 0; ; i++) {
        try { await rename(tmp, file); break; }
        catch (e) { if (i >= 4) { await copyFile(tmp, file); await unlink(tmp).catch(() => {}); break; } await new Promise(r => setTimeout(r, 150)); }   // Windows: file briefly locked
      }
    } catch (e) { console.error('Could not save db.json:', e.message); dirty = true; }
    saving = false;
    if (dirty) schedule(1000);
  }
  function schedule(ms) {
    if (timer && ms >= timer.ms) return;
    if (timer) clearTimeout(timer.t);
    timer = { t: setTimeout(() => { timer = null; writeNow(); }, ms), ms };
  }
  const soon = async () => { schedule(250); };

  return {
    kind: 'file', label: file, loaded,
    attach(core) { dump = core.dump; },
    saveUser: soon, saveSession: soon, deleteSession: soon, saveShare: soon, deleteShare: soon, moveOwner: soon,
    async deleteUser() { schedule(250); },
    async saveDoc(ownerId, path) { schedule(path.startsWith('live/') || path.startsWith('chartcache/') ? 20000 : 250); },
    async replaceOwner() { if (timer) clearTimeout(timer.t); timer = null; await writeNow(); },
    async flush() { if (timer) { clearTimeout(timer.t); timer = null; } await writeNow(); },
    flushSync() {
      if (timer) clearTimeout(timer.t);
      try { writeFileSync(file + '.tmp', text()); renameSync(file + '.tmp', file); }
      catch (e) { try { writeFileSync(file, text()); } catch (e2) { console.error('Could not save db.json on exit:', e2.message); } }
    },
    async close() {},
  };
}
