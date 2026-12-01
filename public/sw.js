/// <reference lib="webworker" />

const CACHE_VERSION = 'v1';
const STATIC_CACHE = `nihongo-static-${CACHE_VERSION}`;
const HTML_CACHE = `nihongo-html-${CACHE_VERSION}`;
const RSC_CACHE = `nihongo-rsc-${CACHE_VERSION}`;
const API_CACHE = `nihongo-api-${CACHE_VERSION}`;

const CORE_PRECACHE_URLS = [
  '/',
  '/offline',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
];

const ALL_CURRENT_CACHES = new Set([STATIC_CACHE, HTML_CACHE, RSC_CACHE, API_CACHE]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const staticCache = await caches.open(STATIC_CACHE);
      const htmlCache = await caches.open(HTML_CACHE);
      for (const url of CORE_PRECACHE_URLS) {
        try {
          const res = await fetch(url, { cache: 'reload' });
          if (!res.ok) continue;
          if (url === '/' || url === '/offline') {
            await htmlCache.put(url, res.clone());
            await staticCache.put(url, res.clone());
          } else {
            await staticCache.put(url, res);
          }
        } catch {
          // Ignore individual failures during initial install
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith('nihongo-') && !ALL_CURRENT_CACHES.has(name))
          .map((name) => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

function isStaticAsset(pathname) {
  return (
    pathname.startsWith('/_next/static/') ||
    pathname.startsWith('/icons/') ||
    pathname.startsWith('/scenes/') ||
    pathname === '/manifest.webmanifest' ||
    /\.(?:png|jpg|jpeg|svg|webp|ico|woff2?|css|js)$/i.test(pathname)
  );
}

/** Extract /_next/static/* and /scenes/* asset URLs referenced in an HTML page so offline loads have CSS, JS & illustrations. */
function extractStaticAssetsFromHtml(html) {
  const matches = new Set();
  const re = /(?:href|src)=["'](\/(?:_next\/static|scenes)\/[^"']+)["']/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    matches.add(m[1]);
  }
  return Array.from(matches);
}

async function precacheUrlsWithProgress(urls, client) {
  const htmlCache = await caches.open(HTML_CACHE);
  const staticCache = await caches.open(STATIC_CACHE);
  const discoveredAssets = new Set();

  let done = 0;
  let failed = 0;
  const total = urls.length;
  const concurrency = 4;
  let cursor = 0;

  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++];
      try {
        const res = await fetch(url, { credentials: 'same-origin' });
        if (res.ok) {
          const cloned = res.clone();
          await htmlCache.put(url, res);
          const contentType = cloned.headers.get('content-type') || '';
          if (contentType.includes('text/html')) {
            const text = await cloned.text();
            for (const asset of extractStaticAssetsFromHtml(text)) {
              discoveredAssets.add(asset);
            }
          }
        } else {
          failed++;
        }
      } catch {
        failed++;
      }
      done++;
      client?.postMessage({
        type: 'PRECACHE_PROGRESS',
        done,
        total,
        failed,
        finished: false,
      });
    }
  }

  await Promise.all(Array.from({ length: concurrency }, () => worker()));

  // Also ensure discovered JS/CSS static chunks are cached
  const assetList = Array.from(discoveredAssets);
  let assetCursor = 0;
  async function assetWorker() {
    while (assetCursor < assetList.length) {
      const assetUrl = assetList[assetCursor++];
      try {
        const existing = await staticCache.match(assetUrl);
        if (!existing) {
          const res = await fetch(assetUrl, { credentials: 'same-origin' });
          if (res.ok) await staticCache.put(assetUrl, res);
        }
      } catch {
        // ignore
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => assetWorker()));

  client?.postMessage({
    type: 'PRECACHE_PROGRESS',
    done,
    total,
    failed,
    finished: true,
  });
}

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'PRECACHE_URLS' && Array.isArray(data.urls)) {
    event.waitUntil(precacheUrlsWithProgress(data.urls, event.source));
    return;
  }

  if (data.type === 'GET_CACHE_STATS') {
    event.waitUntil(
      (async () => {
        const htmlCache = await caches.open(HTML_CACHE);
        const keys = await htmlCache.keys();
        const lessonPages = keys.filter((req) =>
          new URL(req.url).pathname.startsWith('/lessons/'),
        ).length;
        event.source?.postMessage({
          type: 'CACHE_STATS',
          totalPages: keys.length,
          lessonPages,
        });
      })(),
    );
    return;
  }

  if (data.type === 'CLEAR_OFFLINE_CACHE') {
    event.waitUntil(
      (async () => {
        await Promise.all([
          caches.delete(HTML_CACHE),
          caches.delete(RSC_CACHE),
          caches.delete(API_CACHE),
        ]);
        const htmlCache = await caches.open(HTML_CACHE);
        const staticCache = await caches.open(STATIC_CACHE);
        const offlineRes = await staticCache.match('/offline');
        if (offlineRes) await htmlCache.put('/offline', offlineRes.clone());
        event.source?.postMessage({ type: 'CACHE_CLEARED' });
      })(),
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 1. Static assets: Cache-First
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(STATIC_CACHE);
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(req, res.clone());
          return res;
        } catch {
          return new Response('', { status: 504 });
        }
      })(),
    );
    return;
  }

  // 2. Progress API (GET /api/progress): Network-First with cache fallback
  if (url.pathname.startsWith('/api/')) {
    if (url.pathname === '/api/progress') {
      event.respondWith(
        (async () => {
          const cache = await caches.open(API_CACHE);
          try {
            const res = await fetch(req);
            if (res.ok) cache.put(req, res.clone());
            return res;
          } catch {
            const cached = await cache.match(req);
            if (cached) return cached;
            return new Response(JSON.stringify({ offline: true }), {
              status: 503,
              headers: { 'Content-Type': 'application/json' },
            });
          }
        })(),
      );
    }
    return;
  }

  // 3. Next.js RSC client transitions: Network-First -> RSC cache -> 503 (triggers MPA fallback to cached HTML)
  const isRsc = req.headers.get('RSC') === '1' || url.searchParams.has('_rsc');
  if (isRsc) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RSC_CACHE);
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(req, res.clone());
          return res;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          return new Response('', { status: 503 });
        }
      })(),
    );
    return;
  }

  // 4. HTML document navigations: Network-First -> HTML cache -> /offline fallback
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      (async () => {
        const htmlCache = await caches.open(HTML_CACHE);
        try {
          const res = await fetch(req);
          if (res.ok) {
            htmlCache.put(req, res.clone());
          }
          return res;
        } catch {
          const cachedExact = await htmlCache.match(req);
          if (cachedExact) return cachedExact;

          // Fallback match ignoring query string if exact match not found (e.g. /flashcards?lesson=1A -> /flashcards)
          const cachedByPath = await htmlCache.match(url.pathname);
          if (cachedByPath) return cachedByPath;

          const staticCache = await caches.open(STATIC_CACHE);
          const offlinePage = (await htmlCache.match('/offline')) || (await staticCache.match('/offline'));
          if (offlinePage) return offlinePage;

          return new Response(
            '<!doctype html><html lang="vi"><meta charset="utf-8"><title>Ngoại tuyến</title><body style="font-family:sans-serif;padding:2rem;text-align:center"><h1>Bạn đang ngoại tuyến</h1><p>Vui lòng kết nối mạng hoặc mở lại các bài học đã tải sẵn.</p></body></html>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
          );
        }
      })(),
    );
  }
});
