/* Local mode: everything is kept in this browser (IndexedDB). Nothing leaves the computer. */
import { randomId, downloads, permissions, patchBlobFetch, OWNER_USER } from './common.js';
import { createCacheDb } from './cachedb.js';

const DB_NAME = 'atc-portfolio', DOCS = 'docs', BLOBS = 'blobs';
const req = r => new Promise((resolve, reject) => { r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
function openIdb() {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore(DOCS); r.result.createObjectStore(BLOBS); };
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

/* Everything kept in this browser, read only (used to copy Local data to the server). Changes nothing on the page. */
export async function readLocalData() {
  const idb = await openIdb();
  try {
    const tx = store => idb.transaction(store, 'readonly').objectStore(store);
    const keys = await req(tx(DOCS).getAllKeys()), vals = await req(tx(DOCS).getAll());
    const docs = {}; keys.forEach((k, i) => { if (!String(k).startsWith('cnpass/')) docs[k] = vals[i]; });
    const bkeys = await req(tx(BLOBS).getAllKeys()), bvals = await req(tx(BLOBS).getAll());
    const blobs = {}; bkeys.forEach((k, i) => { if (bvals[i]) blobs[k] = bvals[i]; });
    return { docs, blobs };
  } finally { idb.close(); }
}

export async function createLocal() {
  const idb = await openIdb();
  const tx = (store, mode) => idb.transaction(store, mode).objectStore(store);
  const keys = await req(tx(DOCS, 'readonly').getAllKeys());
  const vals = await req(tx(DOCS, 'readonly').getAll());
  const chan = 'BroadcastChannel' in window ? new BroadcastChannel('atc-portfolio') : null;

  const store = createCacheDb(keys.map((k, i) => [k, vals[i]]), async (path, v) => {
    if (v === undefined) await req(tx(DOCS, 'readwrite').delete(path));
    else await req(tx(DOCS, 'readwrite').put(v, path));
    chan && chan.postMessage({ path, data: v === undefined ? null : v });
  });
  if (chan) chan.onmessage = e => { const { path, data } = e.data || {}; if (path) store.apply(path, data); };

  const getBlob = async id => (await req(tx(BLOBS, 'readonly').get(id))) || null;
  patchBlobFetch(getBlob);
  const assets = {
    async upload(file, opts = {}) {
      const id = randomId(), type = (opts && opts.type) || file.type || 'application/octet-stream';
      const blob = new Blob([file], { type });
      await req(tx(BLOBS, 'readwrite').put(blob, id));
      return { id, url: '/_blob/' + id, sizeBytes: blob.size, contentType: type };
    },
    async list() { const ks = await req(tx(BLOBS, 'readonly').getAllKeys()); return { assets: ks.map(id => ({ id, url: '/_blob/' + id })), usage: {} }; },
    async delete(id) { await req(tx(BLOBS, 'readwrite').delete(id)); },
  };

  return {
    mode: 'local', label: 'Local · this browser only', canManage: true,
    caps: { db: store.db, user: OWNER_USER, assets, downloads, permissions },
    async exportAll() {
      const blobs = {};
      for (const id of await req(tx(BLOBS, 'readonly').getAllKeys())) blobs[id] = await getBlob(id);
      return { docs: Object.fromEntries(store.cache), blobs };
    },
    async importAll({ docs, blobs }) {
      await req(tx(DOCS, 'readwrite').clear());
      const s = tx(DOCS, 'readwrite');
      for (const [p, v] of Object.entries(docs)) s.put(v, p);
      await new Promise((res, rej) => { s.transaction.oncomplete = res; s.transaction.onerror = () => rej(s.transaction.error); });
      for (const [id, blob] of Object.entries(blobs || {})) await req(tx(BLOBS, 'readwrite').put(blob, id));
      return { skipped: [] };
    },
  };
}
