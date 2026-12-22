// Prima la rete (aggiornamenti subito), poi la copia salvata per usare l'app senza internet.
const CACHE = 'palestra-v31';
const CORE = ['./', 'index.html', 'style.css', 'app.js','moves.js','body.js','img/abdd.jpg','img/abduct.jpg','img/alzate.jpg','img/cavi.jpg','img/chestpl.jpg','img/croci.jpg','img/crociinv.jpg','img/dumbbell.jpg','img/fly.jpg','img/hackd.jpg','img/ab0.jpg','img/ab1.jpg','img/sr0.jpg','img/pulley.jpg','img/pc0.jpg','img/pc1.jpg','img/lppl.jpg','img/cf0.jpg','img/tpv0.jpg','img/tpv1.jpg','img/tpr0.jpg','img/tpr1.jpg','img/tld0.jpg','img/tld1.jpg','img/tlc0.jpg','img/tlc1.jpg','img/tbo0.jpg','img/tbo1.jpg','img/tsk0.jpg','img/tsk1.jpg','img/bez0.jpg','img/bez1.jpg','img/bco0.jpg','img/bco1.jpg','img/bhc0.jpg','img/bhc1.jpg','img/bsp0.jpg','img/bsp1.jpg','img/bzo0.jpg','img/bzo1.jpg','img/boc0.jpg','img/boc1.jpg','img/bsd0.jpg','img/bsd1.jpg','img/brc0.jpg','img/brc1.jpg','img/cf1.jpg','img/hm0.jpg','img/hm1.jpg','img/cc0.jpg','img/cc1.jpg','img/bi0.jpg','img/bi1.jpg','img/sl0.jpg','img/sl1.jpg','img/kb0.jpg','img/kb1.jpg','img/rd0.jpg','img/rd1.jpg','img/dc0.jpg','img/dc1.jpg','img/tw0.jpg','img/tw1.jpg','img/rc0.jpg','img/rc1.jpg','img/pl1.jpg','img/legext.jpg','img/hipd.jpg','img/hipthrust.jpg','img/lat.jpg','img/latd.jpg','img/legcurl.jpg','img/legpress.jpg','img/rowpl.jpg', 'manifest.webmanifest', 'icons/icon-192.png'];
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
