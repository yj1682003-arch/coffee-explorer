// Coffee Explorer 離線快取：有網路抓最新版，沒網路用上次存下的版本
const CACHE = 'coffee-explorer-offline';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./'])));
  self.skipWaiting();
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  const key = req.mode === 'navigate' ? './' : req;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy)));
      }
      return res;
    }).catch(() => caches.match(key))
  );
});
