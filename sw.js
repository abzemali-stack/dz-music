/* DZ Music — service worker : réseau d'abord, cache en secours (fonctionne hors ligne après une première visite). */
const CACHE = 'dz-music-v6';
const CORE = ['./', 'index.html', 'css/style.css', 'css/theme-dz.css', 'css/typography.css', 'js/typography.js', 'js/storage.js', 'js/tailwind-config.js', 'js/quiz-data.js', 'js/courses-extra.js', 'js/app.js', 'js/progress.js', 'js/arcade.js', 'js/firebase.js', 'js/gate-fallback.js', 'firebase-config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; }).catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
});
