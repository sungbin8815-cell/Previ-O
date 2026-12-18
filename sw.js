const CACHE = 'frameconti-safe11'; // bumped: the app's own code and styles moved into app/
const CORE = ['./', './index.html', './app/app.css', './app/data.js', './app/main.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  'https://cdnjs.cloudflare.com/ajax/libs/Sortable/1.15.0/Sortable.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.4.4/lz-string.min.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
  './ui/dist/previo-ui.js', './ui/dist/previo-ui.css', 'https://cdn.jsdelivr.net/npm/es-module-shims@1.10.0/dist/es-module-shims.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/BufferGeometryUtils.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/SkeletonUtils.js', 'https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@2.1.0/lib/three-vrm.module.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { mode: u.startsWith('http') ? 'cors' : 'same-origin' })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (/open-meteo\.com/.test(req.url)) return; // live weather: never from the cache
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put('./index.html', c)); } return r; }).catch(() => caches.match('./index.html')));
    return; }
  // the app's own files change with every deploy: network first (like the page itself), the cached copy when offline
  if (new URL(req.url).origin === location.origin && /\/(app|ui\/dist)\//.test(new URL(req.url).pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return r; }).catch(() => caches.match(req, { ignoreSearch: true })));
    return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const c = r.clone(); caches.open(CACHE).then(k => k.put(req, c)); } return r; })));
});
