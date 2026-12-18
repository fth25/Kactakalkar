const CACHE_VERSION = 'kactakalkar-102';
const STATIC_CACHE  = `${CACHE_VERSION}-static`;

const SCOPE_PATH = new URL(self.registration.scope).pathname;
const scopedPath = path => `${SCOPE_PATH.replace(/\/$/, '')}${path}`;
const APP_SHELL = [SCOPE_PATH, scopedPath('/index.html'), scopedPath('/app.js'), scopedPath('/style.css'), scopedPath('/manifest.json'), scopedPath('/dev.js')];
const STATIC_ASSETS = [...APP_SHELL, scopedPath('/icon.svg'), scopedPath('/icon-maskable.svg')];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(c => c.addAll(STATIC_ASSETS).catch(err => console.warn('[SW] precache:', err)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k.startsWith('kactakalkar-') && !k.startsWith(CACHE_VERSION)).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Veri API'leri ve harita sunucuları servis çalışanından geçmez.
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith(scopedPath('/api/'))) return;

  // Uygulama kabuğu: önce ağ (yeni sürüm hemen gelsin), çevrimdışıysa önbellek
  if (APP_SHELL.includes(url.pathname) || req.mode === 'navigate') {
    event.respondWith(networkFirst(req, STATIC_CACHE, false));
    return;
  }

  // İkonlar gibi değişmeyen dosyalar: önce önbellek
  if (STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(cacheFirst(req, STATIC_CACHE));
  }
});

async function networkFirst(req, cacheName, jsonFallback) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req, { cache: 'no-store' });
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    if (req.mode === 'navigate') {
      const idx = await cache.match(scopedPath('/index.html')) || await cache.match(req);
      if (idx) return idx;
    }
    if (jsonFallback) {
      return new Response(JSON.stringify({ error: 'Çevrimdışısın, bu veri şu an yok.' }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    return new Response('Çevrimdışısın', { status: 503, statusText: 'Offline' });
  }
}

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  if (cached) return cached;
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    if (req.mode === 'navigate') {
      const idx = await cache.match(scopedPath('/index.html')) || await cache.match(req);
      if (idx) return idx;
    }
    return new Response('Çevrimdışısın', { status: 503, statusText: 'Offline' });
  }
}

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
