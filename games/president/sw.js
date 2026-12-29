/* ==========================================================================
   오늘부터 대통령 — 단독 서비스 워커 (president-v36 · 네트워크 우선)
   - scope: ./games/president/ 안에서만 동작 (피키 오락실 SW와 캐시·범위 분리)
   - 모든 캐시 조회는 president-v36 캐시 안에서만 한다.
   - 활성화 시 같은 앱의 구버전 캐시(president-*)는 통째로 삭제하고,
     다른 앱 캐시에 섞여 들어간 /games/president/ 범위 항목만 골라 정리한다.
   - 설치 시 핵심 파일 프리캐시 → 오프라인에서도 앱 열림
   - 페이지 이동·앱 코드(index.html, manifest): 네트워크 우선
   - 이미지(icons/*, portraits/*, img/*) · 음성(audio/*.mp3) · AI 컷신(video/*.webp · audio/clip_*.mp3): 캐시 우선
   - v35: 선관위 연쇄 구속(ARREST)·본편 특별감사 2편은 새 파일 없이 index.html 안에 들어간다(파일 수 64 유지).
   - v36: 15장 40편 편성·배우자 이름 직접 입력·구치소 step3/구속 엔딩 UI 수정도 새 파일 없이 index.html 안에 들어간다(파일 수 64 유지).
     사용자가 고른 캐릭터(pres_5)의 정면 얼굴 AI 컷신 2편(inaug_p5·press_p5) + 제3자 컷신(court·riot) = 4편(webp)과
     오디오(clip_*.mp3 4개), 헌법재판소 재판관 9인 시트(img/sheet_justices.jpg)를 프리캐시한다.
   ========================================================================== */
const CACHE_NAME = "president-v36";
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./portraits/sheet_pres_m.jpg",
  "./portraits/sheet_pres_f.jpg",
  "./portraits/sheet_spouse_f.jpg",
  "./portraits/sheet_spouse_m.jpg",
  "./portraits/sheet_npc.jpg",
  "./img/sheet_justices.jpg",
  "./video/clip_inaug_p5.webp",
  "./video/clip_press_p5.webp",
  "./video/clip_court.webp",
  "./video/clip_riot.webp",
  "./audio/clip_inaug_p5.mp3",
  "./audio/clip_press_p5.mp3",
  "./audio/clip_court.mp3",
  "./audio/clip_riot.mp3",
  "./audio/vote_close.mp3",
  "./audio/vote_win.mp3",
  "./audio/vote_rigged.mp3",
  "./audio/inaug_open.mp3",
  "./audio/inaug_oath.mp3",
  "./audio/gb_seal.mp3",
  "./audio/pm_pass.mp3",
  "./audio/pm_fail.mp3",
  "./audio/hearing_open.mp3",
  "./audio/cabinet_force.mp3",
  "./audio/council_open.mp3",
  "./audio/council_pass.mp3",
  "./audio/council_hold.mp3",
  "./audio/council_seal.mp3",
  "./audio/alert_crisis.mp3",
  "./audio/alert_phone.mp3",
  "./audio/arrest_alert.mp3",
  "./audio/ending_close.mp3",
  "./audio/pick_honest.mp3",
  "./audio/pick_deal.mp3",
  "./audio/pick_cover.mp3",
  "./audio/pick_leak.mp3",
  "./audio/pick_ruthless.mp3",
  "./audio/pick_security.mp3",
  "./audio/pick_protect.mp3",
  "./audio/pick_coop.mp3",
  "./audio/pick_careful.mp3",
  "./audio/pick_bold.mp3",
  "./audio/pick_rally.mp3",
  "./audio/pick_debate_attack.mp3",
  "./audio/pick_debate_data.mp3",
  "./audio/pick_debate_empathy.mp3",
  "./audio/pick_debate_surprise.mp3",
  "./audio/pick_cabinet_force.mp3",
  "./audio/pick_cabinet_withdraw.mp3",
  "./audio/react_chief_ok.mp3",
  "./audio/react_chief_worry.mp3",
  "./audio/react_econ_warn.mp3",
  "./audio/react_econ_ok.mp3",
  "./audio/react_opp_angry.mp3",
  "./audio/react_opp_deal.mp3",
  "./audio/react_press_q.mp3",
  "./audio/react_press_spin.mp3",
  "./audio/react_sec_alert.mp3",
  "./audio/react_sec_grim.mp3",
  "./audio/react_citizen_cheer.mp3",
  "./audio/react_citizen_angry.mp3",
  "./audio/react_spouse_worry.mp3",
  "./audio/react_committee.mp3"
];

function inScope(url) {
  return new URL(url).pathname.startsWith(SCOPE_PATH);
}

function isImage(url) {
  return url.pathname.startsWith(SCOPE_PATH + "icons/") || url.pathname.startsWith(SCOPE_PATH + "portraits/") || url.pathname.startsWith(SCOPE_PATH + "img/") || url.pathname.startsWith(SCOPE_PATH + "audio/") || url.pathname.startsWith(SCOPE_PATH + "video/");
}

function cacheKeyFor(url) {
  const u = new URL(url, self.location.href);
  return u.origin + u.pathname;
}

function cacheMatch(req) {
  return caches.open(CACHE_NAME).then((cache) => cache.match(req, { ignoreSearch: true }));
}

function cachePut(req, res) {
  const url = typeof req === "string" ? req : req.url;
  return caches.open(CACHE_NAME).then((cache) => cache.put(cacheKeyFor(url), res));
}

function fromCache(req, fallback) {
  return cacheMatch(req).then((cached) => {
    if (cached) return cached;
    if (fallback) return cacheMatch(fallback).then((fb) => fb || Response.error());
    return Response.error();
  });
}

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

function cacheFirst(req) {
  return cacheMatch(req).then((cached) => {
    if (cached) return cached;
    return fetch(req)
      .then((res) => {
        if (res && res.ok) cachePut(req, res.clone()).catch(() => {});
        return res;
      })
      .catch(() => Response.error());
  });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((key) => {
        if (key === CACHE_NAME) return null;
        if (key.startsWith("president-")) return caches.delete(key);
        return caches.open(key).then((cache) =>
          cache.keys().then((reqs) =>
            Promise.all(reqs.filter((req) => inScope(req.url)).map((req) => cache.delete(req)))
          )
        );
      })))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(SCOPE_PATH)) return;
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, "./index.html"));
    return;
  }
  if (isImage(url)) {
    event.respondWith(cacheFirst(req));
    return;
  }
  event.respondWith(networkFirst(req));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
