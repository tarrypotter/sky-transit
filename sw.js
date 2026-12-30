/* 하늘정거장: 한 번 열어 두면 연결이 없어도 열린다. 새 버전은 다음에 열 때 바뀐다 */
const V = '3.0.0', VERSION = 'skytrain-v' + V;
const SHELL = ['./', './style.css?v=' + V, './app.js?v=' + V, './fonts/text.woff2', './fonts/num.woff2', './manifest.webmanifest', './icon-192.png?v=3', './apple-touch-icon.png?v=3'];
const ROOT = new URL('./', self.location).pathname, MINE = new Set(SHELL.map((u) => new URL(u, self.location).href)), INDEX = new URL('./', self.location).href;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('skytrain-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return; const url = new URL(req.url); if (url.origin !== self.location.origin) return;
  // 이 앱의 첫 화면과 파일만 맡는다. 같은 주소 아래의 다른 앱(drive/)은 건드리지 않는다
  const page = req.mode === 'navigate' && (url.pathname === ROOT || url.pathname === ROOT + 'index.html');
  if (page) {
    e.respondWith((async () => {
      const c = await caches.open(VERSION), net = fetch(new Request(INDEX, { cache: 'no-cache' })).then((r) => { if (r.ok) c.put(INDEX, r.clone()); return r; });
      const old = await c.match(INDEX); if (!old) return net; net.catch(() => {}); const slow = new Promise((q) => setTimeout(() => q(null), 3500));
      try { const r = await Promise.race([net, slow]); return r && r.ok ? r : old; } catch (x) { return old; }
    })()); return;
  }
  if (MINE.has(url.href)) e.respondWith(caches.open(VERSION).then((c) => c.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }))));
});
