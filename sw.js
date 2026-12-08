// Service Worker: macht die App offline startbar.
// - Seite selbst: erst Netz (damit Updates sofort ankommen), ohne Netz die zwischengespeicherte Version.
// - Eigene Dateien, Firebase-SDK und Schriften: aus dem Zwischenspeicher, im Hintergrund aktualisiert.
// Datenbank-Anfragen (Firestore/Login) laufen nie hierüber – Firebase hat seinen eigenen Offline-Speicher.
const CACHE = 'krafttagebuch-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
const CACHED_HOSTS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then(res => { caches.open(CACHE).then(c => c.put('./index.html', res.clone())); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  if (url.origin !== location.origin && !CACHED_HOSTS.includes(url.host)) return;
  e.respondWith(caches.match(request).then(hit => {
    const fresh = fetch(request).then(res => { if (res.ok || res.type === 'opaque') caches.open(CACHE).then(c => c.put(request, res.clone())); return res; });
    return hit || fresh;
  }));
});
