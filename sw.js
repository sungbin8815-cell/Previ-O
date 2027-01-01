const CACHE = 'frameconti-safe34'; // bumped: the app carries its own libraries and fonts
// models, surfaces and their pictures, by version: they stay when only the app changes. The number goes with PROP_V and ENV_V in the app
const MODELS = 'previo-models-5';
const CORE = ['./', './index.html', './app/app.css', './app/home.css', './app/data.js', './app/props.js', './app/set.js', './app/build.js', './app/plan.js', './app/desk.js', './app/sky.js',
  './app/lenses.js', './app/state.js', './app/optics.js', './app/framing.js', './app/people.js', './app/rig.js', './app/light.js', './app/moves.js', './app/solids.js', './app/scene2d.js', './app/render3d.js', './app/view.js', './app/deck.js', './app/stage.js', './app/monitor.js', './app/shelves.js', './app/panels.js', './app/board.js', './app/export.js', './app/picker.js', './app/shell.js', './app/palette.js', './app/tutorial.js', './app/project.js', './app/focusgame.js', './app/calc.js', './app/photo.js', './app/callscript.js', './app/start.js',
  './app/main.js', './app/video.js', './ui/dist/previo-ui.js', './ui/dist/previo-ui.css',
  './manifest.webmanifest', './icon.svg', './icon-180.png', './icon-192.png', './icon-512.png', './props/sets/hero-l.webp', './props/sets/hero-p.webp', './props/gear.glb?v=5', './props/fixtures.glb?v=5',
  './vendor/fonts/fonts.css', './vendor/fonts/archivo.woff2', './vendor/fonts/archivo-narrow.woff2',
  './vendor/sortable/Sortable.min.js', './vendor/lz-string/lz-string.min.js', './vendor/es-module-shims/es-module-shims.js',
  './vendor/three/three.module.min.js', './vendor/three/addons/loaders/GLTFLoader.js', './vendor/three/addons/utils/BufferGeometryUtils.js', './vendor/three/addons/utils/SkeletonUtils.js'];
const boxOf = url => /[?&]v=\d/.test(url) ? MODELS : CACHE;
const keep = (req, r) => { if (r && r.ok) { const c = r.clone(); caches.open(boxOf(req.url)).then(k => k.put(req, c)).catch(() => {}); } return r; };
self.addEventListener('install', e => { e.waitUntil(Promise.all(CORE.map(u => caches.open(boxOf(u)).then(c => c.add(new Request(u, { cache: 'no-cache' }))).catch(() => {}))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== MODELS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// on the very first visit the page has loaded its pieces before this worker was there: it names them, and they are kept for the next time without a network
self.addEventListener('message', e => { const list = e.data && e.data.keep; if (!Array.isArray(list)) return;
  e.waitUntil(Promise.all(list.filter(u => new URL(u).origin === location.origin).map(async u => { if (await caches.match(u)) return; const c = await caches.open(boxOf(u)); await c.add(u); }).map(p => p.catch(() => {})))); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r && r.ok) { const c = r.clone(); caches.open(CACHE).then(k => k.put('./index.html', c)); } return r; }).catch(() => caches.match('./index.html')));
    return; }
  // the app's own files change with every deploy: network first (like the page itself), the cached copy when offline
  if (new URL(req.url).origin === location.origin && /\/(app|ui\/dist)\//.test(new URL(req.url).pathname)) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => keep(req, r)).catch(() => caches.match(req, { ignoreSearch: true })));
    return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => keep(req, r))));
});
