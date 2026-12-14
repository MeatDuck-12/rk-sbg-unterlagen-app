// Service Worker: hält die App-Dateien offline bereit. Vorlagen und Unterlagen laufen nie über diesen Speicher.
const VERSION = 'unterlagen-2.11.0';
const DATEIEN = ['./', './index.html', './styles.css', './app.js', './formulare.js', './config.js', './manifest.webmanifest',
  './lib/pdf.min.mjs', './lib/pdf.worker.min.mjs', './lib/pdf-lib.min.js', './lib/fontkit.umd.min.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Schnittstelle nie zwischenspeichern
  e.respondWith(
    // no-cache: immer beim Server nachfragen, ob es eine neuere Datei gibt (umgeht GitHubs 10-Minuten-Puffer)
    fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' })
      .then((r) => { const kopie = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, kopie)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
