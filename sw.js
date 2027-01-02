const CACHE = 'mobiliario-cr-0.51.0';
const ROOT = new URL('./', self.location);
const PAGES = [ROOT.href, new URL('guia-inicio.html', ROOT).href];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(PAGES.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      key.startsWith('mobiliario-cr-') && key !== CACHE
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  const url = new URL(event.request.url);
  if (url.origin !== ROOT.origin) return;
  url.search = '';
  url.hash = '';
  const key = url.href === new URL('index.html', ROOT).href ? ROOT.href : url.href;
  if (!PAGES.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(key) ?? fetch(event.request);
  })());
});
