const CACHE = 'frienda-guide-v15-verified-support-stats';
const FILES = ['./', './index.html', './pick-images.js?v=3', './pick-stats.js?v=3', './xt-training.js?v=1', './area-guide.js?v=1', './treasure-guide.js?v=1', './battle-planner.js?v=5', './support-guide.js?v=4', './vendor/jsQR.js?v=1', './trainer-guide.js?v=1', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('frienda-guide-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(async response => {
      if (!response.ok) throw new Error('Network response not OK');
      const cache = await caches.open(CACHE);
      await cache.put('./index.html', response.clone());
      return response;
    }).catch(() => caches.open(CACHE).then(cache => cache.match('./index.html'))));
    return;
  }
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  }));
});
