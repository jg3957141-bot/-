/* ==========================================================================
   오목 조목 — 단독 서비스 워커 (omok-jomok-v2 · 네트워크 우선)
   - scope: ./games/omok/ 안에서만 동작 (피키 오락실 SW와 캐시·범위 분리)
   - 모든 캐시 조회는 omok-jomok-v2 캐시 안에서만 한다.
     (상위 오락실 SW가 같은 출처의 /games/omok/ 파일을 자기 캐시에 넣어 둬도
      그 오래된 사본을 읽지 않도록)
   - 활성화 시 같은 앱의 구버전 캐시(omok-jomok-*)는 통째로 삭제하고,
     다른 앱 캐시에 섞여 들어간 /games/omok/ 범위 항목만 골라 정리한다.
   - 설치 시 핵심 파일 프리캐시 → 오프라인에서도 앱 열림
   - 페이지 이동·앱 코드(index.html, manifest): 네트워크 우선
     — 온라인이면 항상 최신본을 받아 쓰고 성공 시 캐시 갱신, 실패 시에만 캐시 폴백
   - 이미지(icons/*): 캐시 우선
   - Firebase Realtime Database 등 외부 API(firebasedatabase.app·firebaseio.com 등)는
     서비스 워커가 절대 가로채거나 캐시하지 않고 브라우저 기본 네트워크로 바로 보낸다.
   ========================================================================== */
const CACHE_NAME = "omok-jomok-v2";
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

function inScope(url) {
  return new URL(url).pathname.startsWith(SCOPE_PATH);
}

function isImage(url) {
  return url.pathname.startsWith(SCOPE_PATH + "icons/");
}

// Firebase Realtime Database 등 외부 API는 캐시 금지 — 항상 네트워크 패스스루
function isExternalApi(url) {
  const host = (url.hostname || "").toLowerCase();
  return /(^|\.)firebasedatabase\.app$/.test(host) ||
    /(^|\.)firebaseio\.com$/.test(host) ||
    /(^|\.)googleapis\.com$/.test(host) ||
    /(^|\.)firebase\.google\.com$/.test(host);
}

// ?v=1 같은 버전 쿼리스트링은 떼고 경로만으로 캐시에 저장한다.
function cacheKeyFor(url) {
  const u = new URL(url, self.location.href);
  return u.origin + u.pathname;
}

function cacheMatch(req) {
  return caches
    .open(CACHE_NAME)
    .then((cache) => cache.match(req, { ignoreSearch: true }));
}

function cachePut(req, res) {
  const url = typeof req === "string" ? req : req.url;
  return caches
    .open(CACHE_NAME)
    .then((cache) => cache.put(cacheKeyFor(url), res));
}

function fromCache(req, fallback) {
  return cacheMatch(req).then((cached) => {
    if (cached) return cached;
    if (fallback) {
      return cacheMatch(fallback).then(
        (fb) => fb || Response.error()
      );
    }
    return Response.error();
  });
}

// 앱 코드·페이지 이동: 네트워크 우선 (실패 시에만 캐시)
function networkFirst(req, fallback) {
  return fetch(req, { cache: "no-store" })
    .then((res) => {
      if (res && res.ok) {
        cachePut(req, res.clone()).catch(() => {});
        return res;
      }
      return fromCache(req, fallback).then((cached) => cached || res);
    })
    .catch(() => fromCache(req, fallback));
}

// 이미지: 캐시 우선 (없을 때만 네트워크)
function cacheFirst(req) {
  return cacheMatch(req).then((cached) => {
    if (cached) return cached;
    return fetch(req)
      .then((res) => {
        if (res && res.ok) {
          cachePut(req, res.clone()).catch(() => {});
        }
        return res;
      })
      .catch(() => Response.error());
  });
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
            if (key.startsWith("omok-jomok-")) {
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
  // 외부 API(Firebase Realtime Database 등)·외부 CDN: 가로채지도, 캐시하지도 않는다.
  if (url.origin !== self.location.origin) return;
  if (isExternalApi(url)) return;
  // 이 앱의 범위(/games/omok/) 밖 요청은 건드리지 않는다.
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  if (req.mode === "navigate") {
    // 페이지 이동: 네트워크 우선 → 실패 시 캐시 index.html
    event.respondWith(networkFirst(req, "./index.html"));
    return;
  }

  if (isImage(url)) {
    // 이미지(icons/*): 캐시 우선
    event.respondWith(cacheFirst(req));
    return;
  }

  // 앱 코드(index.html·manifest 등): 네트워크 우선
  event.respondWith(networkFirst(req));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
