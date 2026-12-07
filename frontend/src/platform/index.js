/* Installs window.claude.use(name) for the tracker page, backed by the chosen data mode. */
import { BACKUP_FORMAT, blobToB64, b64ToBlob, readBackup, downloads } from './common.js';

const MODE_KEY = 'atc-data-mode';
export function chosenMode(apiReady) {
  let m = null; try { m = localStorage.getItem(MODE_KEY); } catch (e) {}
  if (m === 'local') return 'local';
  return apiReady ? 'api' : 'local';
}
export function setMode(m) { try { localStorage.setItem(MODE_KEY, m); } catch (e) {} location.reload(); }

export function installPlatform(backend, market = null) {
  // Kite market data (mcp) comes from this project's server (see market.js) when it is running.
  // Ask AI (sample) and page versions (artifact) exist only inside Claude: the tracker hides them when absent.
  const caps = { ...backend.caps, mcp: market, sample: null, artifact: null, self: null, comments: null };
  window.claude = Object.freeze({ use: async name => (name in caps ? caps[name] : null) });
}

export async function exportBackup(backend) {
  const { docs, blobs } = await backend.exportAll();
  const out = { format: BACKUP_FORMAT, version: 1, exportedAt: new Date().toISOString(), source: backend.mode, docs: {}, blobs: {} };
  for (const [p, v] of Object.entries(docs)) if (!p.startsWith('cnpass/')) out.docs[p] = v;
  for (const [id, b] of Object.entries(blobs)) out.blobs[id] = { type: b.type || 'application/pdf', b64: await blobToB64(b) };
  const stamp = new Date().toISOString().slice(0, 10);
  await downloads.save({ filename: `atc-portfolio-backup-${stamp}.json`, data: new Blob([JSON.stringify(out)], { type: 'application/json' }) });
  return { docs: Object.keys(out.docs).length, files: Object.keys(out.blobs).length };
}

export async function importBackup(backend, file, onProgress) {
  const j = readBackup(await file.text());
  const docs = {};
  for (const [p, v] of Object.entries(j.docs)) if (!p.startsWith('cnpass/') && p.split('/').length % 2 === 0) docs[p] = v;
  const blobs = {};
  for (const [id, b] of Object.entries(j.blobs || {})) blobs[id] = b64ToBlob(b.b64, b.type);
  const r = await backend.importAll({ docs, blobs }, { onProgress });
  return { docs: Object.keys(docs).length, files: Object.keys(blobs).length, skipped: (r && r.skipped) || [] };
}
