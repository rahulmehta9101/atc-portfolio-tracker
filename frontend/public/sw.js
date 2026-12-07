/* Offline page. The browser keeps a copy of the "Page not found" page (404.html, its CSS and script);
   when a page of this site can't be opened because there is no internet (or the server can't be reached),
   that copy is shown instead, marked offline so it says "No internet connection".
   Only page loads are handled here: everything else (the app, data, prices) goes to the network as before. */
const CACHE = 'atc-offline-v1';
const FILES = ['/404.html', '/404/404.css', '/404/404.js', '/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('atc-offline-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function offlinePage() {
  const r = await caches.match('/404.html');
  if (!r) return Response.error();
  const html = (await r.text()).replace('<body>', '<body data-offline="1">');
  return new Response(html, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(offlinePage));
    return;
  }
  // the offline page's own files, when the network can't give them
  if (FILES.includes(url.pathname)) e.respondWith(fetch(req).catch(() => caches.match(url.pathname).then(r => r || Response.error())));
});
