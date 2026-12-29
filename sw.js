/* ==========================================================================
   피키 오락실 — 서비스 워커 (0원 PWA: 홈 화면 설치 + 오프라인 대응)
   - 설치 시 핵심 정적 파일을 프리캐시
   - 페이지 이동(navigation): 네트워크 우선 → 실패 시 캐시 → 홈(index.html)
   - 정적 파일: stale-while-revalidate (캐시 즉시 응답 + 뒤에서 최신본 갱신)
   - 새 CACHE_NAME으로 배포하면 activate에서 구버전 캐시 자동 정리
   ========================================================================== */
const CACHE_NAME = "piki-arcade-v24";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./play.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./games/omok/index.html",
  "./games/yutnori/index.html",
];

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
          keys
            .filter((key) => key.startsWith("piki-arcade-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // 외부 CDN(폰트·Ruffle 등)은 서비스 워커가 가로채지 않고 브라우저 기본 처리
  if (url.origin !== self.location.origin) return;

  // 하위 단독 PWA(식탁 백과 /nutrition/, 오목 조목 /games/omok/, FC 카드팩 시뮬 /games/fc-pack-sim/,
  // 사천성 한판 /games/sichuan/, 오늘부터 대통령 /games/president/, 배럴 버스터 /games/barrel-buster/)는
  // 전용 SW가 맡는다 — 가로채지 않는다.
  const scopePath = new URL(self.registration.scope).pathname;
  if (
    url.pathname.startsWith(scopePath + "nutrition/") ||
    url.pathname.startsWith(scopePath + "games/omok/") ||
    url.pathname.startsWith(scopePath + "games/fc-pack-sim/") ||
    url.pathname.startsWith(scopePath + "games/sichuan/") ||
    url.pathname.startsWith(scopePath + "games/president/") ||
    url.pathname.startsWith(scopePath + "games/barrel-buster/")
  ) {
    return;
  }

  // 1) 페이지 이동: 네트워크 우선 → 오프라인이면 캐시 → 홈 페이지
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((cached) => {
            if (cached) return cached;
            return caches
              .match("./index.html")
              .then((home) => home || caches.match("./"))
              .then((home) => home || Response.error());
          })
        )
    );
    return;
  }

  // 2) 정적 파일: stale-while-revalidate
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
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
