/* ==========================================================================
   내가 대통령이라면 — 단독 서비스 워커 (president-v12 · 네트워크 우선)
   - scope: ./games/president/ 안에서만 동작 (피키 오락실 SW와 캐시·범위 분리)
   - 모든 캐시 조회는 president-v12 캐시 안에서만 한다.
   - 활성화 시 같은 앱의 구버전 캐시(president-*)는 통째로 삭제하고,
     다른 앱 캐시에 섞여 들어간 /games/president/ 범위 항목만 골라 정리한다.
   - 설치 시 핵심 파일 프리캐시 → 오프라인에서도 앱 열림
   - 페이지 이동·앱 코드(index.html, manifest): 네트워크 우선
   - 이미지(icons/*, portraits/*) · 음성(audio/*.mp3): 캐시 우선
   ========================================================================== */
const CACHE_NAME = "president-v12";
const SCOPE = self.registration.scope;
const SCOPE_PATH = new URL(SCOPE).pathname;

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./portraits/chief.jpg",
  "./portraits/econ.jpg",
  "./portraits/opposition.jpg",
  "./portraits/reporter.jpg",
  "./portraits/security.jpg",
  "./portraits/citizen.jpg",
  "./portraits/firstlady.jpg",
  "./portraits/pres_1.jpg",
  "./portraits/pres_2.jpg",
  "./portraits/pres_3.jpg",
  "./portraits/pres_4.jpg",
  "./portraits/pres_5.jpg",
  "./portraits/pres_6.jpg",
  "./portraits/pres_7.jpg",
  "./portraits/pres_8.jpg",
  "./portraits/pres_9.jpg",
  "./portraits/pres_10.jpg",
  "./portraits/pres_11.jpg",
  "./portraits/pres_12.jpg",
  "./portraits/pres_13.jpg",
  "./portraits/pres_14.jpg",
  "./portraits/pres_15.jpg",
  "./portraits/spouse_f2.jpg",
  "./portraits/spouse_f3.jpg",
  "./portraits/spouse_f4.jpg",
  "./portraits/spouse_f5.jpg",
  "./portraits/spouse_m1.jpg",
  "./portraits/spouse_m2.jpg",
  "./portraits/spouse_m3.jpg",
  "./portraits/spouse_m4.jpg",
  "./portraits/spouse_m5.jpg",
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
  return url.pathname.startsWith(SCOPE_PATH + "icons/") || url.pathname.startsWith(SCOPE_PATH + "portraits/") || url.pathname.startsWith(SCOPE_PATH + "audio/");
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
