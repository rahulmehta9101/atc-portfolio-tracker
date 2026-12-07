/* An in-memory copy of all records with the same calls Claude's page database offered
   (doc().get/set/update/delete/onSnapshot, collection().doc/get/onSnapshot).
   Each data mode decides where writes go (persist) and feeds in outside changes (apply). */
import { clone, parentOf, docSnap, collSnap, randomId } from './common.js';

export function createCacheDb(initialEntries, persist) {
  const cache = new Map(initialEntries);
  const docL = new Map(), collL = new Map();
  const entriesOf = coll => [...cache.entries()].filter(([p]) => parentOf(p) === coll);
  function notify(path) {
    setTimeout(() => {
      (docL.get(path) || []).forEach(l => l.next(docSnap(path, cache.get(path))));
      const coll = parentOf(path);
      (collL.get(coll) || []).forEach(l => l.next(collSnap(entriesOf(coll))));
    }, 0);
  }
  /* A change that came from elsewhere (another tab, the server) */
  function apply(path, data) {
    if (data == null) { if (!cache.has(path)) return; cache.delete(path); }
    else cache.set(path, data);
    notify(path);
  }
  async function write(path, data) {
    const v = data === undefined ? undefined : clone(data);
    await persist(path, v);
    if (v === undefined) cache.delete(path); else cache.set(path, v);
    notify(path);
  }
  const listen = (map, key, next, error) => {
    const l = { next, error }; if (!map.has(key)) map.set(key, new Set()); map.get(key).add(l);
    return () => map.get(key).delete(l);
  };
  const docApi = path => ({
    path, id: path.split('/').pop(),
    async get() { return docSnap(path, cache.get(path)); },
    async set(data) { await write(path, data); },
    async update(data) {
      if (!cache.has(path)) throw Object.assign(new Error('Not found'), { code: 'not_found' });
      await write(path, { ...cache.get(path), ...clone(data) });
    },
    async delete() { await write(path, undefined); },
    onSnapshot(next, error) { const off = listen(docL, path, next, error); setTimeout(() => next(docSnap(path, cache.get(path))), 0); return off; },
  });
  const collApi = coll => ({
    path: coll,
    doc(id) { return docApi(coll + '/' + (id || randomId())); },
    async get() { return collSnap(entriesOf(coll)); },
    onSnapshot(next, error) { const off = listen(collL, coll, next, error); setTimeout(() => next(collSnap(entriesOf(coll))), 0); return off; },
  });
  return { db: { doc: docApi, collection: collApi }, cache, apply, notify };
}
