const CACHE = 'truth-magazine-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];

// Install — cache shell
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// Activate — clear old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch — network first, fall back to cache
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.status === 200 && res.type !== 'opaque') {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});

// Handle share target (PDF shared from another app)
self.addEventListener('fetch', e => {
  if (e.request.method !== 'POST') return;
  if (!e.request.url.includes('index.html')) return;
  e.respondWith(
    (async () => {
      const formData = await e.request.formData();
      const file = formData.get('file');
      const cache = await caches.open(CACHE);
      const url = new URL(e.request.url);
      url.searchParams.set('shared', '1');
      const response = await cache.match('./index.html');
      return response || fetch('./index.html');
    })()
  );
});
