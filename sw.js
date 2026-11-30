const CACHE = 'deckbattle-1130-1444_v0.2.3';
const FILES = ["./", "index.html", "game.js", "game.data", "love.js", "love.wasm", "mqtt.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // 새 버전을 먼저 받아 오고, 인터넷이 안 될 때만 저장해 둔 것을 쓴다
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
