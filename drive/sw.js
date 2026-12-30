/* 운전석 서비스 워커: 이 폴더의 파일만 다루고, 이름이 unjeonseok- 으로 시작하는 보관함만 정리한다 */
const VERSION = 'unjeonseok-1.13.0', PHOTOS = 'unjeonseok-road-3';
const SHELL = ['./', './style.css?v=1.13.0', './app.js?v=1.13.0', './fonts/title.woff2', './fonts/plate.woff2', './fonts/plate-n.woff2', './fonts/title-n.woff2', './fonts/text.woff2', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './road/coast-dusk.webp', './map/w1.json?v=4', './map/h1.json?v=4', './map/w2.json?v=4', './map/h2.json?v=4', './map/w3.json?v=4', './map/h3.json?v=4', './road/t/trip1.webp', './road/t/trip2.webp', './road/t/trip3.webp', './road/t/coast.webp', './road/t/desert.webp', './road/t/snow.webp', './road/t/bridge.webp', './road/t/blossom.webp', './road/t/express.webp', './road/t/field.webp', './road/t/pass.webp', './road/t/highway.webp', './road/t/city.webp', './road/t/forest.webp', './road/t/track.webp'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('unjeonseok-') && n !== VERSION && n !== PHOTOS).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (u.pathname.endsWith('/ver.txt')) return;
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(VERSION).then((q) => q.put('./', c)); } return r; }).catch(() => caches.open(VERSION).then((c) => c.match('./')))); return; }
  const photo = /\/(road|map)\//.test(u.pathname);
  e.respondWith((async () => { const m = (await (await caches.open(VERSION)).match(e.request)) || (photo && (await (await caches.open(PHOTOS)).match(e.request))); if (m) return m; const r = await fetch(e.request); if (r.ok) { const c = r.clone(); caches.open(photo ? PHOTOS : VERSION).then((q) => q.put(e.request, c)); } return r; })());
});
