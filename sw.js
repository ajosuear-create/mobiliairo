// Guarda la página en el equipo. El nombre cambia con cada versión publicada.
const CACHE = 'mobiliario-cr-e380075b2b28';
const PAGE = new URL('./', self.location).href;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // `reload` evita guardar una versión vieja que el navegador tuviera en su caché.
  e.waitUntil(caches.open(CACHE).then((c) => c.add(new Request(PAGE, { cache: 'reload' }))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k.startsWith('mobiliario-cr-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(PAGE)).then((saved) => saved ?? fetch(e.request)));
});
