import Self = require("self");

const CACHE_NAME = 'monapp-v1';

// Fichiers à mettre en cache
const ASSETS = [
  '/',
  '/index.html',s
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/static/js/main.chunk.js',
  '/static/css/main.chunk.css',
];

// Installation : mise en cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Cache ouvert');
      return cache.addAll(ASSETS);
    })
  );
  Self.skipWaiting();
});

// Activation : suppression anciens caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch : stratégie Cache First, puis réseau
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        // Mettre en cache les nouvelles ressources
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });
        return response;
      });
    }).catch(() => {
      // Hors ligne : retourner la page principale
      return caches.match('/index.html');
    })
  );
});