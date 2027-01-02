// Guarda la página en el equipo. El nombre cambia con cada versión publicada.
const CACHE = 'mobiliario-cr-0001af4b117c';
const PAGE = new URL('./', self.location).href;
const GUIDE = new URL('guia-inicio.html', PAGE).href;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // `reload` evita guardar una versión vieja que el navegador tuviera en su caché.
  e.waitUntil(caches.open(CACHE).then((c) => c.add(new Request(PAGE, { cache: 'reload' })).then(() => c.add(new Request(GUIDE, { cache: 'reload' })).catch(() => {}))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k.startsWith('mobiliario-cr-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  const page = e.request.url.split(/[?#]/)[0] === GUIDE ? GUIDE : PAGE;
  e.respondWith(caches.open(CACHE).then((c) => c.match(page)).then((saved) => saved ?? fetch(e.request)));
});
