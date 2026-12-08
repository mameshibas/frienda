const CACHE = 'frienda-guide-v31-no-inferred-move-power';
const FILES = ['./', './index.html', './pick-images.js?v=4', './pick-stats.js?v=8', './xt-training.js?v=3', './area-guide.js?v=2', './treasure-guide.js?v=2', './battle-planner.js?v=13', './carry-planner.js?v=4', './carry-worker.js?v=4', './support-guide.js?v=4', './vendor/jsQR.js?v=1', './trainer-guide.js?v=2', './full-transfer.js?v=1', './drive-sync.js?v=1', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(url => new Request(url, {cache:'reload'})))
  ));
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('frienda-guide-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match('./index.html')) || fetch(request)));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(request);
    if (cached) return cached;
    return fetch(request);
  }));
});
