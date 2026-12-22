/* ==========================================================================
   어디에 좋을까? — 독립 서비스 워커 (nutrition-v4 · 100종·추천 요리)
   - scope: ./nutrition/ 안에서만 동작 (피키 오락실 SW와 캐시·범위 분리)
   - 모든 캐시 조회는 nutrition-v4 캐시 안에서만 한다.
     (상위 오락실 SW가 같은 출처의 /nutrition/ 파일을 자기 캐시에 넣어 둬도
      그 오래된 사본을 읽지 않도록)
   - 활성화 시 다른 캐시에 남은 /nutrition/ 범위 항목만 정리한다.
   - 설치 시 핵심 파일 프리캐시 → 오프라인에서도 앱 열림
   - 페이지 이동: 네트워크 우선 → 실패 시 캐시 index.html
   - 정적 파일: 캐시 우선 + 뒤에서 최신본 갱신(stale-while-revalidate)
   ========================================================================== */
const CACHE_NAME = "nutrition-v4";
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./data.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/hero.jpg"
];

function inScope(url) {
  return new URL(url).pathname.startsWith(SCOPE_PATH);
}

function cacheMatch(req) {
  return caches
    .open(CACHE_NAME)
    .then((cache) => cache.match(req, { ignoreSearch: true }));
}

function cachePut(req, res) {
  return caches.open(CACHE_NAME).then((cache) => cache.put(req, res));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key === CACHE_NAME) return null;
            if (key.startsWith("nutrition-")) {
              // 같은 앱의 구버전 캐시는 통째로 정리
              return caches.delete(key);
            }
            // 다른 앱(오락실) 캐시에 섞여 들어간 이 앱 범위 항목만 골라 정리
            return caches.open(key).then((cache) =>
              cache.keys().then((reqs) =>
                Promise.all(
                  reqs
                    .filter((req) => inScope(req.url))
                    .map((req) => cache.delete(req))
                )
              )
            );
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // 이 앱의 범위(/nutrition/) 밖 요청은 건드리지 않는다.
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) cachePut(req, res.clone());
          return res;
        })
        .catch(() =>
          cacheMatch(req).then((cached) => {
            if (cached) return cached;
            return cacheMatch("./index.html").then(
              (home) => home || Response.error()
            );
          })
        )
    );
    return;
  }

  event.respondWith(
    cacheMatch(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            cachePut(req, res.clone());
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
