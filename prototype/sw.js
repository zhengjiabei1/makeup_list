/* 一妆一页设计原型的最小 Service Worker：让预览可离线、可安装。
   正式 MVP 会用 vite-plugin-pwa / Workbox 生成。 */
const CACHE_PREFIX = 'yizhuangyiye-preview-';
const CACHE = CACHE_PREFIX + 'v30';
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  '../brand/icon-192.png',
  '../brand/icon-512.png',
  '../brand/apple-touch-icon-180.png',
  '../brand/mascot/empty-diary.png',
  '../brand/mascot/empty-notepad.png',
  '../brand/mascot/empty-clipboard.png',
  '../brand/mascot/mascot-bubble.png',
  '../brand/mascot/avatar-black.png',
  '../brand/mascot/avatar-camera.png',
  '../brand/mascot/avatar-clock.png',
  '../brand/mascot/avatar-cloud.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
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
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() =>
        caches.match(event.request).then(hit => hit || caches.match('./index.html'))
      )
  );
});
