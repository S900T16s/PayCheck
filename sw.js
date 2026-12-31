// Macht PayCheck offline nutzbar. Bei jeder neuen Version die Nummer erhöhen.
const V = 'paycheck-6';
const FILES = ['./', 'index.html', 'store.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-600-normal.woff2',
  'fonts/inter-tight-latin-600-normal.woff2', 'fonts/inter-tight-latin-700-normal.woff2'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('paycheck-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  // Zuerst das Netz (neueste Version), nach 3 Sekunden oder ohne Internet der gespeicherte Stand
  e.respondWith((async () => {
    const c = await caches.open(V), hit = await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && await c.match('index.html'));
    const net = fetch(r).then(x => { if (x.ok) c.put(r, x.clone()); return x });
    if (!hit) return net;
    net.catch(() => {});
    return Promise.race([net.catch(() => hit), new Promise(f => setTimeout(() => f(hit), 3000))]);
  })());
});
