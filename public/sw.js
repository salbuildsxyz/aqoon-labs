// Saves the whole site on the first visit, so lessons work with no internet.
// build.mjs fills in the version and the file list on every deploy.
const CACHE = 'aqoon-__VERSION__', FILES = __FILES__;

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Network first, so people get your newest lessons. After 4 seconds, or offline, the saved copy is used.
  const saved = () => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  const net = fetch(e.request), slow = new Promise(r => setTimeout(r, 4000)).then(saved);
  e.respondWith(Promise.race([net, slow.then(r => r || net)]).catch(() => saved().then(r => r || Response.error())));
});
