// Prima la rete (aggiornamenti subito), poi la copia salvata per usare l'app senza internet.
const CACHE = 'palestra-v2';
const CORE = ['./', 'index.html', 'style.css', 'app.js','moves.js','body.js','img/abduct.jpg','img/calf.jpg','img/chest.jpg','img/crunch.jpg','img/csrow.jpg','img/curl.jpg','img/fly.jpg','img/glute.jpg','img/incline.jpg','img/lat.jpg','img/lateral.jpg','img/legcurl.jpg','img/legext.jpg','img/legpress.jpg','img/lowrow.jpg','img/pushdown.jpg','img/reardelt.jpg','img/triext.jpg', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req, {cache: 'no-cache'}).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
