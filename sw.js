// Fresh files when online, saved copies when offline
const CACHE = 'dirhamflow-1';
const FILES = ["./", "index.html", "app.css", "chart.js", "lucide.js", "sync.js", "firebase-config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "manrope-latin-600-normal.woff2", "fraunces-latin-500-normal.woff2", "manrope-latin-400-normal.woff2", "manrope-latin-500-normal.woff2", "manrope-latin-800-normal.woff2", "manrope-latin-700-normal.woff2", "fraunces-latin-600-normal.woff2"];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
