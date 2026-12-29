/* 운전석 서비스 워커: 이 폴더의 파일만 다루고, 이름이 unjeonseok- 으로 시작하는 보관함만 정리한다 */
const VERSION = 'unjeonseok-1.0.1', PHOTOS = 'unjeonseok-road-1';
const SHELL = ['./', './style.css?v=1.0.1', './app.js?v=1.0.1', './fonts/title.woff2', './fonts/title-n.woff2', './fonts/text.woff2', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './road/coast-dusk.webp', './road/pass-day.webp', './road/highway-day.webp', './road/city-night.webp', './road/forest-day.webp', './road/track-day.webp'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('unjeonseok-') && n !== VERSION && n !== PHOTOS).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then((q) => q.put('./', c)); } return r; }).catch(() => caches.open(VERSION).then((c) => c.match('./')))); return; }
  const photo = u.pathname.includes('/road/');
  e.respondWith((async () => { const m = (await (await caches.open(VERSION)).match(e.request)) || (photo && (await (await caches.open(PHOTOS)).match(e.request))); if (m) return m; const r = await fetch(e.request); if (r.ok) { const c = r.clone(); caches.open(photo ? PHOTOS : VERSION).then((q) => q.put(e.request, c)); } return r; })());
});
