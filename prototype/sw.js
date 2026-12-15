/* 一妆一页设计原型的最小 Service Worker：让预览可离线、可安装。
   正式 MVP 会用 vite-plugin-pwa / Workbox 生成。 */
const CACHE_PREFIX = 'yizhuangyiye-preview-';
const CACHE = CACHE_PREFIX + 'v44';
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-512-maskable.png',
  './assets/apple-touch-icon-180.png',
  './assets/mascot/empty-diary.png',
  './assets/mascot/empty-notepad.png',
  './assets/mascot/empty-clipboard.png',
  './assets/mascot/mascot-bubble.png',
  './assets/mascot/avatar-black.png',
  './assets/mascot/avatar-camera.png',
  './assets/mascot/avatar-clock.png',
  './assets/mascot/avatar-cloud.png',
  './assets/mascot/cat-products.png',
  './assets/mascot/cat-stats.png',
  './assets/mascot/cover-moon-cat.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key !== CACHE && (key.startsWith(CACHE_PREFIX) || key.startsWith('sishi-preview-')))
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then(hit => hit || caches.match('./index.html'))
      )
  );
});
