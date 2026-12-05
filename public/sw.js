// Service Worker：離線可開啟；行程資料永遠先連網取最新，沒網路才用快取
const V = 'tt-v1';
const SHELL = ['./', './index.html', './legacy.js', './trip-data.json', './manifest.webmanifest', './icons/icon-192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const networkFirst = u.pathname.endsWith('trip-data.json') || r.mode === 'navigate';
  if (networkFirst) {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then((res) => { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); return res; }).catch(() => caches.match(r).then((m) => m || caches.match('./index.html'))));
    return;
  }
  // 其他檔案（程式、字體、圖示）：先用快取，背景更新
  e.respondWith(caches.match(r).then((m) => {
    const net = fetch(r).then((res) => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; }).catch(() => m);
    return m || net;
  }));
});
