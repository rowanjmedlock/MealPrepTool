// PrepWeek service worker — network-first.
// Online: always fetch the latest page from GitHub Pages (so new deploys show up on the next open)
// and keep a copy. Offline: serve the last saved copy.
// Changing CACHE_NAME makes browsers drop older caches (including the old cache-first 'prepweek-v3').
const CACHE_NAME = 'prepweek-v4-network-first';
const ASSETS = [
  '/MealPrepTool/',
  '/MealPrepTool/index.html',
  '/MealPrepTool/manifest.json',
  '/MealPrepTool/icon-192.png',
  '/MealPrepTool/icon-512.png'
];

// Install: pre-cache the app shell (each file on its own, so one missing file can't break the rest)
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(ASSETS.map(url =>
        fetch(url, { cache: 'reload' })
          .then(res => { if (res.ok) return cache.put(url, res); })
          .catch(() => {})
      ))
    )
  );
  self.skipWaiting();
});

// Activate: delete every older cache, take over open pages, and reload them so they show the new version
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
    const windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach(client => { try { client.navigate(client.url); } catch (e) {} });
  })());
});

// Fetch: network-first for this site's own files; everything else (e.g. Google Fonts) goes straight to the network
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req, { cache: 'no-store' })
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit =>
          hit || (req.mode === 'navigate' ? caches.match('/MealPrepTool/index.html') : Response.error())
        )
      )
  );
});
