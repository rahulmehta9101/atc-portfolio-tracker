/* Pieces shared by both data modes. The tracker page was written for Claude's page runtime,
   which offers `window.claude.use(name)`; this project provides the same calls itself. */

export const COLLECTIONS = ['portfolios', 'mptx', 'trades', 'contracts', 'corpactions', 'corpsuggest', 'meta',
  'audits', 'live', 'valuations', 'support', 'pxclose', 'chartcache', 'cnpass', 'slblend'];

export const clone = v => (v == null ? v : JSON.parse(JSON.stringify(v)));
export const parentOf = path => path.split('/').slice(0, -1).join('/');
export const lastOf = path => path.split('/').pop();
export const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');

export function docSnap(path, data, fromCache = false) {
  const v = data == null ? undefined : clone(data);
  return { id: lastOf(path), ref: { path }, exists: v !== undefined, data: () => clone(v), metadata: { fromCache } };
}
export function collSnap(entries, fromCache = false) {
  const docs = entries.map(([path, data]) => docSnap(path, data, fromCache));
  return { docs, size: docs.length, empty: !docs.length, metadata: { fromCache } };
}

/* Browser download, in place of Claude's "downloads" capability */
export const downloads = {
  async save({ filename, data, type }) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: type || 'application/octet-stream' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename || 'download'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    return { status: 'saved' };
  },
};

/* Nothing here asks the viewer for permission: everything is already allowed */
export const permissions = {
  async state() { return 'granted'; },
  async request(names) { const o = {}; [].concat(names || []).forEach(n => { o[n] = 'granted'; }); return o; },
  async manage() {},
};

/* Saved files (contract note PDFs) are read by the page at "/_blob/<id>": serve those from the data store */
export function patchBlobFetch(getBlob) {
  const orig = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : input && input.url;
    const m = url && url.match(/\/_blob\/([A-Za-z0-9_-]+)/);
    if (!m) return orig(input, init);
    try {
      const blob = await getBlob(m[1]);
      if (!blob) return new Response('Not found', { status: 404 });
      return new Response(blob, { status: 200, headers: { 'Content-Type': blob.type || 'application/octet-stream' } });
    } catch (e) {
      return new Response('Not available', { status: 503 });
    }
  };
}

/* Backup file: { format, version, exportedAt, source, docs: { "collection/id": data }, blobs: { id: {type, b64} } } */
export const BACKUP_FORMAT = 'atc-portfolio-backup';
export async function blobToB64(blob) {
  const buf = new Uint8Array(await blob.arrayBuffer());
  let s = ''; for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(s);
}
export function b64ToBlob(b64, type) {
  const bin = atob(b64), buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
  return new Blob([buf], { type: type || 'application/octet-stream' });
}
export function readBackup(text) {
  const j = JSON.parse(text);
  if (!j || j.format !== BACKUP_FORMAT || typeof j.docs !== 'object') throw new Error('This is not an ATC Portfolio backup file.');
  return j;
}

/* The person using a Local copy is its owner and can do everything */
export const OWNER_USER = {
  isOwner: () => true, async canEdit() { return true; }, async can() { return true; },
  async id() { return 'local-owner'; }, async me() { return { id: 'local-owner', name: 'You' }; },
  async profiles(ids) { const o = {}; (ids || []).forEach(i => { o[i] = { id: i, name: i === 'local-owner' ? 'You' : '' }; }); return o; },
  async search() { return []; },
};
