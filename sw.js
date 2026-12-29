// This cache is restricted to the four application files in this installation.
const BUILD = '2.4.1';
const scope = self.registration.scope;
const prefix = 'plantrace-shell:' + scope + ':';
const cacheName = prefix + BUILD;
const files = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const assets = files.map(name => new URL(name, scope).href);
const home = assets[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const old = keys.filter(key => key.startsWith(prefix) && key !== cacheName);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

// Verify the actual files when the editor asks about offline readiness.
self.addEventListener('message', event => {
  if (event.data !== 'check-plantrace-shell' || !event.ports[0]) return;
  event.waitUntil((async () => {
    let ready = false;
    try {
      const cache = await caches.open(cacheName);
      const entries = await cache.keys();
      const stored = new Set(entries.map(entry => entry.url));
      ready = assets.every(url => stored.has(url));
    } catch { /* The browser may have disabled site storage. */ }
    event.ports[0].postMessage({ build: BUILD, ready });
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let key = req.url;
  if (req.mode === 'navigate') {
    // A saved link can have a query. Never use it as a cache key.
    const url = new URL(key);
    url.search = '';
    url.hash = '';
    if (url.href !== scope && url.href !== home) return;
    key = home;
  } else if (!assets.includes(key)) return;
  event.respondWith((async () => {
    try {
      const cached = await caches.match(key, { cacheName });
      if (cached) return cached;
    } catch { /* Fall back to the original request when online. */ }
    return fetch(req);
  })());
});
