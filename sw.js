// Service Worker der Wetterstation: App-Hülle offline, Wetterdaten frisch aus dem Netz, sonst die letzte Antwort
const SHELL = 'ws-shell-v2', DATA = 'ws-data-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== DATA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Netz zuerst, bei Fehler aus dem Cache
async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const fromCache = () => cache.match(req, { ignoreSearch: req.mode === 'navigate' });
  try {
    const res = await fetch(req);
    if (res.ok) { cache.put(req, res.clone()); return res; }
    // Fehlerantwort (z. B. 404, wenn die Seite offline genommen wurde): lieber die gespeicherte Version
    return (await fromCache()) || res;
  } catch (err) {
    const hit = await fromCache();
    if (hit) return hit;
    throw err;
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'api.open-meteo.com') { e.respondWith(networkFirst(req, DATA)); return; }
  if (url.origin === self.location.origin) e.respondWith(networkFirst(req, SHELL));
});
