const CACHE_NAME = 'reino-dragones-v5';
const SHELL_FILES = ['./', './index.html', './assets/app-icon.webp', './assets/app-icon.jpg', './manifest.webmanifest'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(SHELL_FILES.map(async path => {
      try {
        const response = await fetch(path, {cache:'reload'});
        if(response.ok) await cache.put(path, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('reino-dragones-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method !== 'GET') return;
  const url = new URL(request.url);
  if(url.origin !== self.location.origin || (url.protocol !== 'https:' && url.protocol !== 'http:')) return;

  const key = new URL(request.url);
  key.search = '';
  key.hash = '';
  const cacheKey = key.href;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(cacheKey);

    /* Los archivos grandes del juego se reutilizan desde caché al volver a entrar. */
    if(cached) return cached;

    try {
      const response = await fetch(request);
      if(response && response.ok) {
        await cache.put(cacheKey, response.clone()).catch(() => {});
      }
      return response;
    } catch (_) {
      if(request.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
