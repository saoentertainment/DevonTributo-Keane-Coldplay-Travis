// sw.js - DEVON Tributo (Offline First)
const CACHE_NAME = 'devon-cache-v9'; // Subimos la versión para forzar la actualización
const urlsToCache = [
  './',
  './index.html',
  './guias.js',
  './logo-devon.jpg',
  // ACÁ AGREGÁ TUS GUÍAS (muy importante para que funcionen offline)
  './guias/coldplay-adventure-of-a-lifetime-bajo.html',
  './guias/coldplay-clocks-bajo.html',      // <-- ¡OJO ACÁ! Faltaba esta coma
  './guias/coldplay-fix-you-bajo.html'
  // Agregá las demás guías acá a medida que las vayas creando:
  // './guias/coldplay-yellow-bajo.html',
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
      // Si el archivo está en el caché, lo devuelve al instante (Offline)
      if (response) {
        return response;
      }
      // Si no está, lo busca en internet y lo guarda para la próxima
      return fetch(event.request).then(res => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, res.clone());
          return res;
        });
      });
    }).catch(() => {
      // Si falla todo y es una página HTML, podés devolver el index por defecto
      // return caches.match('./index.html');
    })
  );
});
