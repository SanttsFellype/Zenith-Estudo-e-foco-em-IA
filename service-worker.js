const CACHE_NAME = 'zenith-cache-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/manifest.json',
  'https://www.gstatic.com/images/branding/product/2x/google_cloud_192dp.png',
];

// Instalação: armazena em cache o shell do aplicativo
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch: serve do cache, recorre à rede e, em seguida, armazena em cache a nova resposta
self.addEventListener('fetch', event => {
  // Apenas queremos lidar com requisições GET
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // Cache hit - retorna a resposta do cache
        if (cachedResponse) {
          return cachedResponse;
        }

        // Não está no cache - busca na rede
        return fetch(event.request).then(
          networkResponse => {
            // Verifica se recebemos uma resposta válida
            // Não armazena respostas opacas (de requisições de origem cruzada sem CORS)
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type === 'opaque') {
              return networkResponse;
            }

            // Clona a resposta para armazená-la em cache
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return networkResponse;
          }
        ).catch(error => {
            console.error('Fetching failed:', error);
            throw error;
        });
      })
  );
});

// Ativação: limpa caches antigos
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});