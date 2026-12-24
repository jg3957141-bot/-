/* ==========================================================================
   FC 카드팩 시뮬레이터 — 단독 서비스 워커 (fc-pack-sim-v11 · 네트워크 우선)
   - scope: ./games/fc-pack-sim/ 안에서만 동작 (피키 오락실 SW와 캐시·범위 분리)
   - 모든 캐시 조회는 fc-pack-sim-v11 캐시 안에서만 한다.
     (상위 오락실 SW가 같은 출처의 /games/fc-pack-sim/ 파일을 자기 캐시에 넣어 둬도
      그 오래된 사본을 읽지 않도록)
   - 활성화 시 같은 앱의 구버전 캐시(fc-pack-sim-*)는 통째로 삭제하고,
     다른 앱 캐시에 섞여 들어간 /games/fc-pack-sim/ 범위 항목만 골라 정리한다.
   - 설치 시 핵심 파일(data.js·engine.js·아이콘·패키지 팩 그림 14종·질주 포스터) 프리캐시 → 오프라인에서도 앱 열림
   - 질주 영상(media/sprint.mp4)은 용량(약 854KB) 때문에 프리캐시하지 않고 네트워크 스트리밍(가로채지 않음)
   - 페이지 이동·앱 코드(index.html, data.js, engine.js, special.js, manifest): 네트워크 우선
     — 온라인이면 항상 최신본을 받아 쓰고 성공 시 캐시 갱신, 실패 시에만 캐시 폴백
   - 이미지(icons/*, packs/*, media/*.jpg): 캐시 우선 · mp4 영상: 네트워크 스트리밍
   ========================================================================== */
const CACHE_NAME = "fc-pack-sim-v11";
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./data.js",
  "./engine.js",
  "./special.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./packs/p210.png",
  "./packs/p140.png",
  "./packs/p135.png",
  "./packs/banban1.png",
  "./packs/banban3.png",
  "./packs/box11.png",
  "./packs/sugar1.png",
  "./packs/sugar5.png",
  "./packs/edition.png",
  "./packs/star3.png",
  "./packs/dblbox.png",
  "./packs/heung1.png",
  "./packs/heung3.png",
  "./packs/spt1400.png",
  "./media/sprint-poster.jpg"
];

function inScope(url) {
  return new URL(url).pathname.startsWith(SCOPE_PATH);
}

function isMedia(url) {
  return url.pathname.startsWith(SCOPE_PATH + "media/");
}

// 영상(mp4)은 프리캐시하지 않고 브라우저 네트워크 스트리밍에 맡긴다 (범위 요청·용량 절감).
function isVideoMedia(url) {
  return isMedia(url) && /\.mp4$/i.test(url.pathname);
}

function isImage(url) {
  return url.pathname.startsWith(SCOPE_PATH + "icons/") || url.pathname.startsWith(SCOPE_PATH + "packs/") ||
    (isMedia(url) && !isVideoMedia(url));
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
      return cacheMatch(fallback).then((fb) => fb || Response.error());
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
            if (key.startsWith("fc-pack-sim-")) {
              // 같은 앱의 구버전 캐시는 통째로 정리
              return caches.delete(key);
            }
            // 다른 앱(오락실 등) 캐시에 섞여 들어간 이 앱 범위 항목만 골라 정리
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
  // 외부 CDN·API는 가로채지도, 캐시하지도 않는다.
  if (url.origin !== self.location.origin) return;
  // 이 앱의 범위(/games/fc-pack-sim/) 밖 요청은 건드리지 않는다.
  if (!url.pathname.startsWith(SCOPE_PATH)) return;

  if (req.mode === "navigate") {
    // 페이지 이동: 네트워크 우선 → 실패 시 캐시 index.html
    event.respondWith(networkFirst(req, "./index.html"));
    return;
  }

  if (isVideoMedia(url)) {
    // 질주 영상(media/sprint.mp4): 가로채지 않음 — 네트워크 스트리밍(프리캐시·런타임 캐시 없음)
    return;
  }

  if (isImage(url)) {
    // 이미지(icons/*, packs/*, media/*.jpg 포스터): 캐시 우선
    event.respondWith(cacheFirst(req));
    return;
  }

  // 앱 코드(index.html·data.js·engine.js·manifest 등): 네트워크 우선
  event.respondWith(networkFirst(req));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
