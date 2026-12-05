/* Survival Lab service worker: offline support for a static build.
 * The cache name is versioned by the ?v= query used at registration (a build id),
 * so every deploy gets a fresh cache and old caches are deleted on activate. */
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `survival-lab-${VERSION}`;
const SCOPE = self.registration ? self.registration.scope : self.location.href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll([new URL('./', SCOPE).href, new URL('./index.html', SCOPE).href]).catch(() => undefined))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('survival-lab-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNav = req.mode === 'navigate' || url.pathname.endsWith('/index.html');
  if (isNav) {
    // Network first for the document, so new deploys are picked up.
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match(new URL('./index.html', SCOPE).href)).then((r) => r || caches.match(new URL('./', SCOPE).href))),
    );
    return;
  }

  // Cache first for static assets (hashed by Vite).
  event.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })),
  );
});
