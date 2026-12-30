// Service Worker: speichert die App-Dateien auf dem Handy, damit sie offline läuft.
const CACHE = 'training-v3'; // Nach jeder Änderung an der App hochzählen (v4, v5, ...)
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

// 1. Installieren: alle Dateien einmal in den Speicher laden
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

// 2. Aktivieren: alte Speicherstände löschen
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k.startsWith('training-') && k !== CACHE).map(k => caches.delete(k)))));
});

// 3. Anfragen: zuerst aus dem Speicher, sonst aus dem Internet
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
