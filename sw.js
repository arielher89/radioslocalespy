const CACHE_NAME = 'radios-py-v1.2';
const ASSETS = [
  '/radioslocalespy/',
  '/radioslocalespy/index.html',
  '/radioslocalespy/manifest.json',
  '/radioslocalespy/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // No cachear los flujos de audio en vivo ni las peticiones a la API
  if (
    event.request.url.includes('radio-browser.info') ||
    event.request.url.includes('.m3u8') ||
    event.request.url.includes('.mp3') ||
    event.request.url.includes('.aac')
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
