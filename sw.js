/* Service Worker cho ứng dụng PWA Học HSK 1–2 (hỗ trợ chạy 100% offline trên iOS/Android/Desktop) */
const CACHE_NAME = 'hochsk-pwa-v3.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './Course.css',
  './Course.js',
  './Guide.js',
  './Ink.js',
  './Lessons.js',
  './Pedagogy.js',
  './PedagogyV2.js',
  './ContentPro.js',
  './SpeechCoach.js',
  './Strokes.js',
  './data.js',
  './data2.js',
  './Lake.svg',
  './manifest.webmanifest',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first có fallback Cache cho HTML để luôn nhận bản cập nhật mới khi có mạng,
  // và Cache-first + nền tự làm mới cho tài nguyên tĩnh để mở tức thì khi offline.
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then(m => m || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      const fresh = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fresh;
    })
  );
});
