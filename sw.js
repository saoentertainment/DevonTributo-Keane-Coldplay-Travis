// sw.js - DEVON Tributo (Offline First)
const CACHE_NAME = 'devon-cache-v46'; // Subimos a v11
const urlsToCache = [
  './',
  './index.html',
  './guias.js',
  './logo-devon.jpg',
  './guias/coldplay-adventure-of-a-lifetime-bajo.html',
  './guias/coldplay-clocks-bajo.html',
  './guias/coldplay-fix-you-bajo.html',
  './guias/coldplay-in-my-place-bajo.html',
  './guias/coldplay-the-scientist-bajo.html',
  './guias/coldplay-trouble-bajo.html',
  './guias/coldplay-viva-la-vida-bajo.html',
  './guias/coldplay-yellow-bajo.html',
  './guias/keane-crystal-ball-bajo.html',
  './guias/keane-everybodys-changing-bajo.html',
  './guias/keane-is-it-any-wonder-bajo.html',
  './guias/keane-nothing-in-my-way-bajo.html',
  './guias/keane-somewhere-only-we-know-bajo.html',
  './guias/keane-this-is-the-last-time-bajo.html',
  './guias/travis-re-offender-bajo.html',
  './guias/travis-side-bajo.html',
  './guias/travis-sing-bajo.html',
  './guias/travis-the-beautiful-occupation-bajo.html',
  './guias/travis-turn-bajo.html',
  './guias/travis-why-does-it-always-rain-on-me-bajo.html',
  './guias/keane-bedshaped-bajo.html',
  './guias/coldplay-a-sky-full-of-stars-bajo.html',
  './guias/coldplay-speed-of-sound-bajo.html',
];


// Instalar y forzar a que se active de inmediato
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// Limpiar las memorias viejas
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// ESTRATEGIA: Buscar en caché primero, si no está, buscar en internet
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) {
        return response;
      }
      return fetch(event.request).then(res => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, res.clone());
          return res;
        });
      });
    }).catch(() => {
      // Fallback
    })
  );
});
