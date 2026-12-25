// ==========================================================================
// KHUSNI ACADEMY — sw.js (Offline PWA Service Worker)
// Menyimpan halaman inti, CSS, JS, kamus, bank soal, dan aset KaTeX agar
// pelajar tetap bisa membaca materi, bermain lab, dan berlatih soal saat
// koneksi internet terputus.
// ==========================================================================

const CACHE_NAME = 'khusni-academy-v20261225a';

const CORE_ASSETS = [
  './',
  './index.html',
  './fundamental.html',
  './energi-iklim.html',
  './vektor.html',
  './kinematika.html',
  './dinamika.html',
  './energi.html',
  './momentum.html',
  './rotasi.html',
  './fluida.html',
  './olimpiade.html',
  './tokoh.html',
  './kemajuan.html',
  './style.css?v=20261225a',
  './script.js?v=20261225a',
  './site.webmanifest',
  './i18n/common.js?v=20261225a',
  './i18n/index.js?v=20261225a',
  './i18n/fundamental.js?v=20261225a',
  './i18n/energi-iklim.js?v=20261225a',
  './i18n/vektor.js?v=20261225a',
  './i18n/kinematika.js?v=20261225a',
  './i18n/dinamika.js?v=20261225a',
  './i18n/energi.js?v=20261225a',
  './i18n/momentum.js?v=20261225a',
  './i18n/rotasi.js?v=20261225a',
  './i18n/fluida.js?v=20261225a',
  './i18n/olimpiade.js?v=20261225a',
  './i18n/tokoh.js?v=20261225a',
  './i18n/kemajuan.js?v=20261225a',
  './i18n/qbank.js?v=20261225a',
  './i18n/hints.js?v=20261225a'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('khusni-academy-') && k !== CACHE_NAME)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  const isSameOrigin = url.origin === self.location.origin;
  const isCacheableCDN =
    url.hostname === 'cdn.jsdelivr.net' ||
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com';

  if (!isSameOrigin && !isCacheableCDN) return;

  // HTML navigations: Network-First so fresh updates show immediately when online,
  // falling back cleanly to cache when offline.
  if (req.mode === 'navigate' || (isSameOrigin && url.pathname.endsWith('.html'))) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Static assets & KaTeX/Font CDN: Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then(cached => {
      const networkFetch = fetch(req).then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
