/* eslint-disable no-restricted-globals */
const CACHE_NAME = 'removebg-static-v4';

// Core static assets and ONNX Runtime Web JS/small WASM files to pre-cache so the site works offline
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/favicon.svg',
  '/models/onnx-community/BiRefNet-ONNX/config.json',
  '/models/onnx-community/BiRefNet-ONNX/preprocessor_config.json',
  '/models/onnx-community/BiRefNet-ONNX/onnx/model_fp16.onnx.chunks.json',
  '/models/onnx-community/BiRefNet-ONNX/onnx/model_lite_512_fp16.onnx.chunks.json',
  '/samples/hero-original.jpg',
  '/samples/hero-cutout.png',
  '/samples/person.jpg',
  '/samples/product.jpg',
  '/samples/animal.jpg',
  '/samples/car.jpg',
  '/ort/ort-wasm-simd-threaded.wasm',
  '/ort/ort-wasm-simd-threaded.mjs',
  '/ort/ort-wasm-simd-threaded.jsep.mjs',
  '/ort/ort-wasm-simd-threaded.jsep.wasm.chunks.json',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      for (const url of PRECACHE_URLS) {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (res.ok) {
            await cache.put(url, res);
          }
        } catch {
          // Ignore individual failures during install
        }
      }
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return Promise.resolve();
        })
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Do not put the large .onnx/.partXXX weight chunks into Cache Storage API —
  // those are reconstructed and persisted directly into OPFS + IndexedDB by modelStorage.ts!
  if (url.pathname.endsWith('.onnx') || /\.part\d+$/.test(url.pathname)) {
    return;
  }

  // Navigation requests: Network first, fallback to cached '/' or '/index.html'
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(request);
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, networkRes.clone());
          return networkRes;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          return (
            (await cache.match(request)) ||
            (await cache.match('/index.html')) ||
            (await cache.match('/'))
          );
        }
      })()
    );
    return;
  }

  // Same-origin JS/CSS/WASM/Images/Fonts or Google Fonts: Cache-first with background refresh
  if (
    url.origin === self.location.origin ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(request);
        if (cached) {
          // Refresh in background when online
          fetch(request)
            .then((netRes) => {
              if (netRes && netRes.ok) {
                cache.put(request, netRes.clone());
              }
            })
            .catch(() => {});
          return cached;
        }

        try {
          const netRes = await fetch(request);
          if (netRes && netRes.ok) {
            cache.put(request, netRes.clone());
          }
          return netRes;
        } catch {
          return new Response('Offline resource unavailable', { status: 503 });
        }
      })()
    );
  }
});
