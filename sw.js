// Zet de hele app op het toestel, zodat hij zonder bereik opent. Verhoog VERSIE bij elke wijziging.
const VERSIE = 'bootindeling-5';
const BESTANDEN = ['./', 'index.html', 'style.css', 'engine.js', 'data.js', 'boten.js', 'riet.svg', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/barlow-latin-500-normal.woff2', 'fonts/barlow-latin-700-normal.woff2', 'fonts/barlow-condensed-latin-600-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSIE).then(c => c.addAll(BESTANDEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('bootindeling-') && n !== VERSIE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSIE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
