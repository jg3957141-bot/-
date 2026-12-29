/* ==========================================================================
   피키 오락실 — 메인 스크립트
   1) 사이트 설정 / 게임 목록 (여기만 고치면 사이트가 바뀝니다!)
   2) 홈 화면: 검색 · 카테고리 · 즐겨찾기 · 최근 플레이 · 상세 모달
   3) 플레이 화면(play.html): iframe 래퍼 + 최근 플레이 기록
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 사이트 설정 — 이름·소개를 바꾸고 싶으면 여기만 수정하세요.
     ------------------------------------------------------------------------ */
  const SITE_CONFIG = {
    siteName: "피키 오락실",
    tagline: "오목 조목(알까기 포함) · 윷놀이 한판 · FC 카드팩 시뮬 — 한 곳에서 골라 바로 플레이!",
  };

  /* ------------------------------------------------------------------------
     카테고리 정의 (고정)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: "all", label: "전체", icon: "🎮" },
    { id: "board", label: "보드/두뇌", icon: "🧠" },
    { id: "sports", label: "스포츠/시뮬", icon: "⚽" },
    { id: "shooting", label: "슈팅/아케이드", icon: "🚀" },
  ];

  /* ------------------------------------------------------------------------
     2. 게임 목록 (GAMES)
     ------------------------------------------------------------------------
     새 HTML5 게임을 추가하는 법:
       1) my-arcade/games/내게임/index.html 파일을 만든다 (게임 하나에 한 파일)
       2) 아래 배열에 객체를 복사해서 붙여넣고 id/title/desc/url만 바꾼다.

     주요 필드
       id          : 고유 영문 ID (URL의 ?g= 값)
       title       : 게임 이름
       category    : "board"
       badge       : 카드 커버 왼쪽 위 짧은 배지 문구
       desc        : 카드에 보이는 짧은 설명
       howto       : 상세 창의 조작 방법 안내
       players     : 인원/모드 표시
       tags        : 검색에 쓰이는 태그
       url         : 사이트 루트 기준 게임 파일 경로
       cover       : 커버 그림 종류 ("omok" | "yutnori" | "fcpacks" | "barrel" | "generic")
       accent      : 카드 대표 색상
       accent2     : 카드 보조 색상
     ------------------------------------------------------------------------ */
  const GAMES = [
    {
      id: "omok",
      title: "오목 대국",
      category: "board",
      badge: "🧠 보드",
      desc: "28단계 스페셜 랭크 · VCF 힌트 · 20초 타이머 · 기보와 저장 코드까지! AI와 본격 오목 한 판.",
      details:
        "가장 최신 배포본(28단계 👑 스페셜 랭크, VCF 힌트, 20초 타이머, 📜 기보, 💾 저장 코드, 랭크 기록 저장)을 그대로 탑재했습니다. 난이도와 설정은 게임 오른쪽(모바일은 아래) 패널에서 바꿀 수 있어요.",
      howto: "보드 위 점을 눌러 돌을 놓으세요. 가로·세로·대각선으로 5개를 먼저 이으면 승리! 설정에서 VCF 힌트·타이머·기보를 켜고 끌 수 있습니다.",
      players: "1인 (AI 대전)",
      tags: ["오목", "보드", "AI", "두뇌", "랭크", "전략"],
      url: "games/omok/index.html",
      cover: "omok",
      accent: "#5ee7ff",
      accent2: "#ff5ea8",
    },
    {
      id: "yutnori",
      title: "윷놀이 한판",
      category: "board",
      badge: "🎲 보드",
      desc: "도개걸윷모! 오리지널 캐릭터 10명과 2~4인 윷놀이. 지름길·잡기·업기·빽도까지 정통 규칙 그대로.",
      details:
        "바깥 20칸과 대각선 지름길 9칸, 모두 29칸 윷판을 정통 규칙 그대로 담았습니다. 모(5번)·뒷모(10번)·방에서 멈추면 다음 이동은 지름길로! 윷·모와 잡기는 한 번 더 던지고, 업힌 말은 함께 완주·함께 잡힙니다. 시작 화면에서 인원(2~4인), 말 개수(2~4개), 캐릭터 10종 중 하나를 고르고 각 자리를 사람/AI로 바꿀 수 있어요. 전적은 이 브라우저에 자동 저장됩니다.",
      howto: "시작 화면에서 인원·말 개수·캐릭터·사람/AI를 고르고 '게임 시작'을 누르세요. 차례가 되면 '윷 던지기'를 누르고, 결과 칩을 고른 뒤 반짝이는 말을 탭하면 이동합니다. 윷·모가 나오면 한 번 더 던지거나 남은 결과 칩을 써도 됩니다.",
      players: "2~4인 · AI 대전",
      tags: ["윷놀이", "보드", "전통", "주사위", "AI", "2~4인", "캐릭터", "오락실"],
      url: "games/yutnori/index.html",
      cover: "yutnori",
      accent: "#f2c14e",
      accent2: "#c0392b",
    },
    {
      id: "fc-pack-sim",
      title: "FC 카드팩 시뮬",
      category: "sports",
      badge: "⚽ 스포츠",
      desc: "12/23 신규 패키지 4종(반반 BP 포함)과 인기 기존 패키지 가상 개봉! 1·5·10연, 본전 계산기, 인생 카드 TOP 10.",
      details:
        "FC 온라인 2026-12-23 판매 중인 신규 패키지 — [9~11월] DR, 26KB, 26UP, UC Top Price 210 (11강, 117+), [5~7월] SPT, 26FSL, PTG, TK Top Price 140 (11강, 112+), [2~4월] WG, 25UCL, 26HEROES Top Price 135 (11강, 109+), 행운의 반반 BP 카드 (1억 or 3억 각 50%) + 미니 보너스팩 — 과 인기 기존 패키지(눈꽃 설탕 단지, [11강 20%] 11강팩 or BP 상자 패키지)를 가상 FC로 개봉해 보는 비공식 팬 시뮬레이터입니다. 확률·시세는 2026-12-23 공개 공시(넥슨 확률형 아이템 공시 · 피온랩 12.23 12:07 시세)를 참고했고, 실제 결제·게임 재화·계정 연결은 없습니다. 1회·5연·10연 개봉 연출(티어별 블루/퍼플/골드/무지개), 효과음, 수수료(40% · 쿠폰) 토글 본전 계산기, 인생 카드 TOP 10, 최근 개봉 기록을 지원하며 데이터는 이 브라우저에만 저장됩니다. 단독 PWA(홈 화면 설치)로도 열 수 있어요.",
      howto: "패키지를 고르고 1회·5연·10연 까기를 누르세요. 개봉 연출 중 화면을 탭하면 바로 결과로 넘어갑니다. 확률표 보기로 패키지별 공시 확률을 확인하고, 본전 계산기에서 수수료·쿠폰을 바꿔 실제 회수 BP와 회수율을 볼 수 있습니다.",
      players: "1인 · 가상 개봉",
      tags: ["FC온라인", "카드팩", "시뮬레이터", "패키지", "개봉", "월드클래스", "PWA", "오락실"],
      url: "games/fc-pack-sim/index.html",
      cover: "fcpacks",
      accent: "#ffc44d",
      accent2: "#3ee6ff",
    },
    {
      id: "barrel-buster",
      title: "배럴 버스터",
      category: "shooting",
      badge: "🚀 슈팅",
      desc: "8단계 200L 드럼통 보스전! 4종 기체로 드래그 슈팅, 하늘 낙하 핵폭탄 NUKE ×5, 4컷 만화 오프닝까지.",
      details:
        "몰려오는 드럼통 보스 8종을 격파하는 드래그 슈팅 보스전입니다. 고철 항구의 깡통 대장 배럴킹부터 다이너마이트 쌍둥이통, 맹독·빙결·번개·용암·네온 코어를 거쳐 최종 '오메가 배럴'까지 — 8단계를 완파하면 무한 챌린지가 열립니다. 시작하면 4컷 만화 오프닝이 재생되고, 스피어 F-7 · 노바 R-9 · 제트 X-3 · 팬텀 S-5 4종 기체 중 하나를 골라 출격합니다. 드래그로 조종하면 자동 연사로 드럼통과 친칠라 군단을 요격하고, 하늘에서 떨어지는 전술 핵폭탄 NUKE ×5로 화면을 쓸어버릴 수 있어요. 최고 점수·최고 스테이지·총 격파 기록은 이 브라우저에 저장되며, 단독 PWA(홈 화면 설치)로도 열 수 있습니다.",
      howto: "화면을 드래그해 기체를 움직이세요. 사격은 자동입니다. 드럼통과 친칠라를 격파해 아이템을 먹고, 오른쪽 아래 NUKE 버튼을 누르면 하늘에서 전술 핵폭탄이 떨어집니다. 만화 오프닝은 화면 탭 또는 Space/Enter로 넘길 수 있어요.",
      players: "1인 · 슈팅",
      tags: ["배럴 버스터", "슈팅", "아케이드", "보스 8종", "핵폭탄", "만화 오프닝", "PWA", "오락실"],
      url: "games/barrel-buster/index.html",
      cover: "barrel",
      accent: "#ffb020",
      accent2: "#36d6ff",
    },

  ];

  const STORAGE_KEYS = {
    favorites: "arcade.favorites.v1",
    recent: "arcade.recent.v1",
  };
  const MAX_RECENT = 8;

  function getAllGames() {
    return GAMES.slice();
  }

  function findGame(id) {
    return getAllGames().find(function (g) {
      return g.id === id;
    });
  }

  window.ARCADE = {
    SITE_CONFIG: SITE_CONFIG,
    CATEGORIES: CATEGORIES,
    GAMES: GAMES,
    getAllGames: getAllGames,
  };

  /* ------------------------------------------------------------------------
     유틸리티
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function loadFavorites() {
    const arr = loadJSON(STORAGE_KEYS.favorites, []);
    return new Set(Array.isArray(arr) ? arr.filter(function (x) { return typeof x === "string"; }) : []);
  }

  function saveFavorites(set) {
    saveJSON(STORAGE_KEYS.favorites, Array.from(set));
  }

  function loadRecent() {
    const arr = loadJSON(STORAGE_KEYS.recent, []);
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (r) {
      return r && typeof r.id === "string" && typeof r.at === "number" && findGame(r.id);
    });
  }

  function recordRecent(id) {
    const game = findGame(id);
    if (!game) return;
    const list = loadRecent().filter(function (r) { return r.id !== id; });
    list.unshift({ id: id, at: Date.now() });
    saveJSON(STORAGE_KEYS.recent, list.slice(0, MAX_RECENT));
  }

  function timeAgo(ts) {
    const diff = Math.max(0, Date.now() - ts);
    const min = Math.floor(diff / 60000);
    if (min < 1) return "방금 전";
    if (min < 60) return min + "분 전";
    const hr = Math.floor(min / 60);
    if (hr < 24) return hr + "시간 전";
    const day = Math.floor(hr / 24);
    if (day === 1) return "어제";
    if (day < 7) return day + "일 전";
    return new Date(ts).toLocaleDateString("ko-KR", { month: "long", day: "numeric" });
  }

  function categoryLabel(id) {
    const c = CATEGORIES.find(function (x) { return x.id === id; });
    return c ? c.label : id;
  }

  /* ------------------------------------------------------------------------
     커버 일러스트 (SVG) — 외부 이미지 없이 카드마다 개성 있게
     ------------------------------------------------------------------------ */
  function coverSVG(kind) {
    const open = '<svg class="cover-art" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">';
    const close = "</svg>";
    let inner = "";

    if (kind === "omok") {
      const x0 = 112, y0 = 42, span = 176, steps = 8, gap = span / steps;
      let grid = "";
      for (let i = 0; i <= steps; i++) {
        const x = (x0 + i * gap).toFixed(1);
        const y = (y0 + i * gap).toFixed(1);
        grid += '<line x1="' + x + '" y1="' + y0 + '" x2="' + x + '" y2="' + (y0 + span) + '" stroke="#6b431d" stroke-width="1.2" opacity=".75"/>';
        grid += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + span) + '" y2="' + y + '" stroke="#6b431d" stroke-width="1.2" opacity=".75"/>';
      }
      function stone(col, row, isBlack) {
        const cx = (x0 + col * gap).toFixed(1);
        const cy = (y0 + row * gap).toFixed(1);
        if (isBlack) {
          return '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#16181d" stroke="#000" stroke-width="1"/>' +
            '<circle cx="' + (cx - 3.2) + '" cy="' + (cy - 3.4) + '" r="3" fill="#7d8594" opacity=".65"/>';
        }
        return '<circle cx="' + cx + '" cy="' + cy + '" r="10.5" fill="#f7f1e3" stroke="#b9ad94" stroke-width="1"/>' +
          '<circle cx="' + (cx - 3.2) + '" cy="' + (cy - 3.4) + '" r="3.2" fill="#ffffff" opacity=".95"/>';
      }
      inner =
        '<defs>' +
          '<linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#e8b96e"/><stop offset="1" stop-color="#c88d45"/>' +
          '</linearGradient>' +
          '<radialGradient id="omokGlow" cx="50%" cy="50%" r="60%">' +
            '<stop offset="0" stop-color="#5ee7ff" stop-opacity=".35"/><stop offset="1" stop-color="#5ee7ff" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect x="0" y="0" width="400" height="250" fill="url(#omokGlow)"/>' +
        '<rect x="92" y="24" width="216" height="212" rx="12" fill="#3a2513" opacity=".55" transform="translate(5 7)"/>' +
        '<rect x="92" y="24" width="216" height="212" rx="12" fill="url(#wood)" stroke="#7a4a20" stroke-width="3"/>' +
        grid +
        '<circle cx="' + (x0 + 4 * gap) + '" cy="' + (y0 + 4 * gap) + '" r="2.6" fill="#5a3413"/>' +
        '<circle cx="' + (x0 + 2 * gap) + '" cy="' + (y0 + 2 * gap) + '" r="2.6" fill="#5a3413"/>' +
        '<circle cx="' + (x0 + 6 * gap) + '" cy="' + (y0 + 2 * gap) + '" r="2.6" fill="#5a3413"/>' +
        '<circle cx="' + (x0 + 2 * gap) + '" cy="' + (y0 + 6 * gap) + '" r="2.6" fill="#5a3413"/>' +
        '<circle cx="' + (x0 + 6 * gap) + '" cy="' + (y0 + 6 * gap) + '" r="2.6" fill="#5a3413"/>' +
        stone(3, 3, true) + stone(4, 4, false) + stone(4, 3, true) +
        stone(5, 4, false) + stone(3, 4, true) + stone(5, 3, false) +
        stone(4, 5, true) + stone(5, 5, false) + stone(2, 4, false) +
        '<circle cx="' + (x0 + 4 * gap) + '" cy="' + (y0 + 4 * gap) + '" r="15" fill="none" stroke="#5ee7ff" stroke-width="2" opacity=".85"/>' +
        '<circle cx="' + (x0 + 4 * gap) + '" cy="' + (y0 + 4 * gap) + '" r="21" fill="none" stroke="#5ee7ff" stroke-width="1" opacity=".4"/>' +
        '<text x="330" y="226" font-family="Galmuri11, sans-serif" font-size="12" fill="#5ee7ff" opacity=".8" text-anchor="middle">5 IN A ROW</text>';
    } else if (kind === "yutnori") {
      inner =
        '<defs>' +
          '<radialGradient id="yutGlow" cx="50%" cy="50%" r="60%">' +
            '<stop offset="0" stop-color="#F2C14E" stop-opacity=".36"/><stop offset="1" stop-color="#F2C14E" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="yutWood" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#F0CD95"/><stop offset="1" stop-color="#B9803F"/>' +
          '</linearGradient>' +
          '<linearGradient id="yutStick" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0" stop-color="#FBF0D8"/><stop offset="1" stop-color="#DDBE87"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="#1C130A"/>' +
        '<rect width="400" height="250" fill="url(#yutGlow)"/>' +
        '<g transform="rotate(-6 200 125)">' +
          '<rect x="130" y="56" width="148" height="148" rx="14" fill="#3a2513" opacity=".55" transform="translate(5 7)"/>' +
          '<rect x="126" y="52" width="148" height="148" rx="14" fill="url(#yutWood)" stroke="#6B431D" stroke-width="4"/>' +
          '<rect x="150" y="76" width="100" height="100" rx="6" fill="none" stroke="#5A3714" stroke-width="5" opacity=".85"/>' +
          '<line x1="250" y1="76" x2="150" y2="176" stroke="#5A3714" stroke-width="3.5" opacity=".8"/>' +
          '<line x1="150" y1="76" x2="250" y2="176" stroke="#5A3714" stroke-width="3.5" opacity=".8"/>' +
          '<circle cx="150" cy="76" r="7" fill="#FCEBCB" stroke="#6B431D" stroke-width="2.5"/>' +
          '<circle cx="250" cy="76" r="7" fill="#FCEBCB" stroke="#6B431D" stroke-width="2.5"/>' +
          '<circle cx="150" cy="176" r="7" fill="#FCEBCB" stroke="#6B431D" stroke-width="2.5"/>' +
          '<circle cx="250" cy="176" r="7" fill="#FCEBCB" stroke="#6B431D" stroke-width="2.5"/>' +
          '<circle cx="200" cy="126" r="8" fill="#FCEBCB" stroke="#6B431D" stroke-width="2.5"/>' +
          '<circle cx="250" cy="76" r="9" fill="#CC3F33" stroke="#FFF9EC" stroke-width="2.5"/>' +
          '<circle cx="200" cy="126" r="9" fill="#355FC4" stroke="#FFF9EC" stroke-width="2.5"/>' +
          '<circle cx="164" cy="162" r="9" fill="#278750" stroke="#FFF9EC" stroke-width="2.5"/>' +
        '</g>' +
        '<g transform="rotate(-32 60 196)"><rect x="52" y="152" width="16" height="86" rx="8" fill="url(#yutStick)" stroke="#8A5A2B" stroke-width="2.5"/><path d="M56 170 L64 178 M64 170 L56 178" stroke="#C0392B" stroke-width="2.6" stroke-linecap="round"/></g>' +
        '<g transform="rotate(-14 96 204)"><rect x="88" y="162" width="16" height="84" rx="8" fill="url(#yutStick)" stroke="#8A5A2B" stroke-width="2.5"/></g>' +
        '<g transform="rotate(24 306 56)"><rect x="298" y="10" width="16" height="86" rx="8" fill="#8F5F2E" stroke="#4E2F12" stroke-width="2.5"/><rect x="301.5" y="10" width="6" height="86" rx="3" fill="#D7A96C" opacity=".65"/></g>' +
        '<g transform="rotate(46 344 74)"><rect x="336" y="30" width="16" height="84" rx="8" fill="url(#yutStick)" stroke="#8A5A2B" stroke-width="2.5"/></g>' +
        '<text x="200" y="238" text-anchor="middle" font-family="Jua, Hakmlet, sans-serif" font-size="17" letter-spacing="4" fill="#F2C14E">YUTNORI</text>';
    } else if (kind === "fcpacks") {
      let stripes = "";
      for (let sx = 20; sx < 400; sx += 40) {
        stripes += '<line x1="' + sx + '" y1="0" x2="' + sx + '" y2="250" stroke="#6ebeff" stroke-opacity=".07" stroke-width="2"/>';
      }
      inner =
        '<defs>' +
          '<radialGradient id="fcGlow" cx="50%" cy="42%" r="62%">' +
            '<stop offset="0" stop-color="#3ee6ff" stop-opacity=".34"/><stop offset="1" stop-color="#3ee6ff" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="fcGold" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#dd861c"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="#081022"/>' +
        '<rect width="400" height="250" fill="url(#fcGlow)"/>' +
        stripes +
        '<g transform="rotate(10 196 128)">' +
          '<rect x="150" y="40" width="116" height="160" rx="14" fill="#132a5e" stroke="#3ee6ff" stroke-width="2.5" opacity=".88"/>' +
        '</g>' +
        '<g transform="rotate(-6 196 128)">' +
          '<rect x="132" y="42" width="128" height="172" rx="16" fill="url(#fcGold)" stroke="#fff3cf" stroke-width="3"/>' +
          '<rect x="137" y="47" width="118" height="38" rx="11" fill="#121c42"/>' +
          '<text x="196" y="74" font-family="Liberation Sans, Arial, sans-serif" font-weight="900" font-size="24" fill="#ffd166" text-anchor="middle">FC</text>' +
          '<circle cx="196" cy="130" r="27" fill="#f7faff" stroke="#0f1930" stroke-width="3"/>' +
          '<polygon points="196,116 209,125 204,141 188,141 183,125" fill="#0f1930"/>' +
          '<line x1="196" y1="130" x2="163" y2="120" stroke="#0f1930" stroke-width="2.5"/>' +
          '<line x1="196" y1="130" x2="229" y2="120" stroke="#0f1930" stroke-width="2.5"/>' +
          '<line x1="196" y1="130" x2="175" y2="156" stroke="#0f1930" stroke-width="2.5"/>' +
          '<line x1="196" y1="130" x2="217" y2="156" stroke="#0f1930" stroke-width="2.5"/>' +
          '<circle cx="238" cy="96" r="15" fill="#fff4d0" stroke="#b46e14" stroke-width="2"/>' +
          '<text x="238" y="101" font-family="Liberation Sans, Arial, sans-serif" font-weight="900" font-size="11" fill="#462600" text-anchor="middle">+11</text>' +
          '<text x="196" y="187" font-family="Liberation Sans, Arial, sans-serif" font-weight="900" font-size="21" fill="#3c1c00" text-anchor="middle">PACK</text>' +
        '</g>' +
        '<text x="340" y="226" font-family="Liberation Sans, Arial, sans-serif" font-size="12" font-weight="800" fill="#3ee6ff" opacity=".9" text-anchor="middle">NEW 12.23</text>';
    } else if (kind === "barrel") {
      inner =
        '<defs>' +
          '<radialGradient id="bbGlow" cx="50%" cy="48%" r="62%">' +
            '<stop offset="0" stop-color="#ffb020" stop-opacity=".38"/><stop offset="1" stop-color="#ffb020" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="bbDrum" x1="0" y1="0" x2="1" y2="0">' +
            '<stop offset="0" stop-color="#0b2540"/><stop offset=".24" stop-color="#2b78bd"/><stop offset=".4" stop-color="#a8dcff"/><stop offset=".62" stop-color="#2b78bd"/><stop offset="1" stop-color="#0b2540"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="#081120"/>' +
        '<rect width="400" height="250" fill="url(#bbGlow)"/>' +
        '<circle cx="200" cy="124" r="112" fill="none" stroke="#ffb020" stroke-opacity=".26" stroke-width="5"/>' +
        '<circle cx="200" cy="124" r="98" fill="none" stroke="#36d6ff" stroke-opacity=".34" stroke-width="2" stroke-dasharray="8 7"/>' +
        '<rect x="141" y="50" width="118" height="152" rx="12" fill="url(#bbDrum)" stroke="#0a1622" stroke-width="3"/>' +
        '<ellipse cx="200" cy="52" rx="59" ry="11" fill="#0e2944" stroke="#a8dcff" stroke-width="2.4"/>' +
        '<ellipse cx="200" cy="53" rx="40" ry="6.5" fill="#06121f"/>' +
        '<rect x="143" y="112" width="114" height="44" fill="#eef6fc"/>' +
        '<rect x="143" y="112" width="114" height="5" fill="#ffc020"/>' +
        '<rect x="143" y="151" width="114" height="5" fill="#ffc020"/>' +
        '<rect x="139" y="90" width="122" height="8" rx="3" fill="#0c2845" stroke="#9cc9ea" stroke-width="1.2"/>' +
        '<rect x="139" y="170" width="122" height="8" rx="3" fill="#0c2845" stroke="#9cc9ea" stroke-width="1.2"/>' +
        '<ellipse cx="176" cy="76" rx="12" ry="13" fill="#fff" stroke="#0a1622" stroke-width="2.4"/>' +
        '<circle cx="177" cy="77" r="8" fill="#ffb020"/><ellipse cx="178" cy="78" rx="2.6" ry="6" fill="#140904"/>' +
        '<ellipse cx="224" cy="76" rx="12" ry="13" fill="#fff" stroke="#0a1622" stroke-width="2.4"/>' +
        '<circle cx="223" cy="77" r="8" fill="#ffb020"/><ellipse cx="222" cy="78" rx="2.6" ry="6" fill="#140904"/>' +
        '<path d="M158 62 Q176 54 190 67 M242 62 Q224 54 210 67" fill="none" stroke="#0c1824" stroke-width="5" stroke-linecap="round"/>' +
        '<rect x="174" y="94" width="52" height="15" rx="4" fill="#3a1210" stroke="#0a1622" stroke-width="2"/>' +
        '<g fill="#e8f1f8" stroke="#0a1622" stroke-width=".8"><rect x="178" y="95" width="8" height="6" rx="1.4"/><rect x="188" y="95" width="8" height="6" rx="1.4"/><rect x="198" y="95" width="8" height="6" rx="1.4"/><rect x="208" y="95" width="8" height="6" rx="1.4"/><rect x="218" y="95" width="8" height="6" rx="1.4"/></g>' +
        '<circle cx="200" cy="134" r="21" fill="#fff" stroke="#10202e" stroke-opacity=".6" stroke-width="1.8"/>' +
        '<circle cx="200" cy="134" r="17.5" fill="#aedff8"/>' +
        '<circle cx="190" cy="127" r="5" fill="#b7c0cb"/><circle cx="210" cy="127" r="5" fill="#b7c0cb"/>' +
        '<circle cx="200" cy="135" r="12" fill="#d7dfe8"/>' +
        '<circle cx="196" cy="133" r="2.1" fill="#15191e"/><circle cx="204" cy="133" r="2.1" fill="#15191e"/>' +
        '<ellipse cx="200" cy="138" rx="2" ry="1.5" fill="#ff9fae"/>' +
        '<path d="M197 141 Q200 143.4 203 141" fill="none" stroke="#4a3540" stroke-width="1.2" stroke-linecap="round"/>' +
        '<g stroke="#0a1622" stroke-width="3" fill="#3d5876"><rect x="112" y="108" width="28" height="60" rx="8"/><rect x="260" y="108" width="28" height="60" rx="8"/></g>' +
        '<circle cx="126" cy="104" r="13" fill="#b7cbd9" stroke="#0a1622" stroke-width="2.6"/>' +
        '<circle cx="274" cy="104" r="13" fill="#b7cbd9" stroke="#0a1622" stroke-width="2.6"/>' +
        '<rect x="112" y="150" width="28" height="9" fill="#ffc020"/><rect x="260" y="150" width="28" height="9" fill="#ffc020"/>' +
        '<path d="M112 159 L126 146 M126 159 L140 146 M260 159 L274 146 M274 159 L288 146" stroke="#17110c" stroke-width="3.4"/>' +
        '<text x="166" y="139" font-family="Liberation Sans, Arial, sans-serif" font-weight="900" font-size="10" fill="#123456" text-anchor="middle">OIL</text>' +
        '<text x="234" y="139" font-family="Liberation Sans, Arial, sans-serif" font-weight="900" font-size="10" fill="#123456" text-anchor="middle">200L</text>' +
        '<rect x="0" y="238" width="400" height="12" fill="#ffb020"/>' +
        '<path d="M0 250 L12 238 M28 250 L40 238 M56 250 L68 238 M84 250 L96 238 M112 250 L124 238 M140 250 L152 238 M168 250 L180 238 M196 250 L208 238 M224 250 L236 238 M252 250 L264 238 M280 250 L292 238 M308 250 L320 238 M336 250 L348 238 M364 250 L376 238 M392 250 L400 242" stroke="#10161f" stroke-width="7"/>' +
        '<text x="344" y="30" font-family="Liberation Sans, Arial, sans-serif" font-size="12" font-weight="900" fill="#ffb020" opacity=".9" text-anchor="middle">V4</text>';
    } else {
      inner =
        '<rect x="112" y="76" width="176" height="96" rx="44" fill="#22304f" stroke="#5ee7ff" stroke-opacity=".55" stroke-width="3"/>' +
        '<rect x="140" y="116" width="36" height="10" rx="3" fill="#5ee7ff"/>' +
        '<rect x="153" y="103" width="10" height="36" rx="3" fill="#5ee7ff"/>' +
        '<circle cx="240" cy="112" r="8" fill="#ff5ea8"/>' +
        '<circle cx="258" cy="128" r="8" fill="#ffd166"/>' +
        '<circle cx="222" cy="128" r="8" fill="#7dffb2"/>' +
        '<circle cx="200" cy="140" r="34" fill="none" stroke="#5ee7ff" stroke-opacity=".25" stroke-width="2"/>';
    }

    return open + inner + close;
  }

  /* ------------------------------------------------------------------------
     3. 홈 화면
     ------------------------------------------------------------------------ */
  function initHome() {
    const el = {
      siteName: document.getElementById("site-name"),
      heroTitle: document.getElementById("hero-title"),
      heroSub: document.getElementById("hero-sub"),
      statGames: document.getElementById("stat-games"),
      statFavs: document.getElementById("stat-favs"),
      recentSection: document.getElementById("recent-section"),
      recentList: document.getElementById("recent-list"),
      search: document.getElementById("search-input"),
      searchClear: document.getElementById("search-clear"),
      chips: document.getElementById("category-chips"),
      grid: document.getElementById("games-grid"),
      modalBackdrop: document.getElementById("modal-backdrop"),
      modal: document.getElementById("modal"),
      modalCover: document.getElementById("modal-cover"),
      modalTitle: document.getElementById("modal-title"),
      modalCat: document.getElementById("modal-cat"),
      modalDesc: document.getElementById("modal-desc"),
      modalHowto: document.getElementById("modal-howto"),
      modalMeta: document.getElementById("modal-meta"),
      modalTags: document.getElementById("modal-tags"),
      modalPlay: document.getElementById("modal-play"),
      modalFav: document.getElementById("modal-fav"),
      modalOpen: document.getElementById("modal-open"),
      modalClose: document.getElementById("modal-close"),
      toast: document.getElementById("toast"),
    };

    // 사이트 이름 반영 (SITE_CONFIG.siteName 하나만 바꾸면 헤더·히어로·탭 제목이 함께 바뀜)
    const siteName = SITE_CONFIG.siteName || "피키 오락실";
    const words = siteName.trim().split(/\s+/);
    const firstWord = words.length > 1 ? words[0] : "";
    const restName = words.length > 1 ? words.slice(1).join(" ") : siteName;
    document.title = siteName + " — 오목 조목 · 윷놀이 한판 · FC 카드팩 시뮬";
    el.siteName.textContent = siteName;
    el.heroTitle.innerHTML = (firstWord ? '<span class="accent">' + esc(firstWord) + "</span> " : "") + esc(restName);
    el.heroSub.textContent = SITE_CONFIG.tagline;

    const state = {
      category: "all",
      query: "",
      favOnly: false,
      favorites: loadFavorites(),
      recent: loadRecent(),
      modalId: null,
      lastFocus: null,
    };

    let toastTimer = null;
    function showToast(msg) {
      el.toast.textContent = msg;
      el.toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () {
        el.toast.classList.remove("show");
      }, 1800);
    }

    function matches(game, query) {
      if (!query) return true;
      const hay = [game.title, game.desc, game.details, game.howto, game.players, game.badge, game.id]
        .concat(game.tags || [])
        .concat([categoryLabel(game.category)])
        .join(" ")
        .toLowerCase();
      return query
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .every(function (word) {
          return hay.indexOf(word) !== -1;
        });
    }

    function filteredGames() {
      return getAllGames().filter(function (g) {
        if (state.category !== "all" && g.category !== state.category) return false;
        if (state.favOnly && !state.favorites.has(g.id)) return false;
        return matches(g, state.query.trim());
      });
    }

    function renderChips() {
      const all = getAllGames();
      let html = "";
      CATEGORIES.forEach(function (c) {
        const count = c.id === "all" ? all.length : all.filter(function (g) { return g.category === c.id; }).length;
        const active = state.category === c.id && !state.favOnly;
        html += '<button class="chip' + (active ? " active" : "") + '" type="button" role="tab" aria-selected="' + active + '" data-cat="' + c.id + '">' +
          '<span aria-hidden="true">' + c.icon + "</span>" + esc(c.label) +
          '<span class="count">' + count + "</span></button>";
      });
      html += '<button class="chip fav-chip' + (state.favOnly ? " active" : "") + '" type="button" role="tab" aria-selected="' + state.favOnly + '" data-favonly="1">' +
        '<span aria-hidden="true">★</span>즐겨찾기<span class="count">' + state.favorites.size + "</span></button>";
      el.chips.innerHTML = html;
    }

    function cardHTML(game, index) {
      const isFav = state.favorites.has(game.id);
      const tags = (game.tags || []).slice(0, 3).map(function (t) {
        return '<span class="tag">#' + esc(t) + "</span>";
      }).join("");
      return (
        '<article class="game-card" data-id="' + esc(game.id) + '" style="--accent:' + esc(game.accent || "#5ee7ff") + ';--accent2:' + esc(game.accent2 || "#ff5ea8") + ';animation-delay:' + Math.min(index * 45, 300) + 'ms">' +
          '<div class="card-cover">' +
            coverSVG(game.cover) +
            '<span class="card-badge">' + esc(game.badge || categoryLabel(game.category)) + "</span>" +
            '<button class="fav-btn' + (isFav ? " is-fav" : "") + '" type="button" data-action="fav" aria-label="' + esc(game.title) + (isFav ? " 즐겨찾기 해제" : " 즐겨찾기 추가") + '" aria-pressed="' + isFav + '">' + (isFav ? "★" : "☆") + "</button>" +
          "</div>" +
          '<div class="card-body">' +
            '<div class="card-title-row"><h3 class="card-title">' + esc(game.title) + '</h3><span class="card-players">' + esc(game.players || "") + "</span></div>" +
            '<p class="card-desc">' + esc(game.desc) + "</p>" +
            '<div class="card-tags">' + tags + "</div>" +
            '<div class="card-footer">' +
              '<button class="btn btn-play" type="button" data-action="play">' + "▶ 바로 플레이" + "</button>" +
              '<button class="btn btn-ghost" type="button" data-action="detail" aria-label="' + esc(game.title) + ' 상세 보기">ℹ 상세</button>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }

    function renderGrid() {
      const list = filteredGames();
      if (!list.length) {
        const isFavOnlyEmpty = state.favOnly && state.favorites.size === 0;
        el.grid.innerHTML =
          '<div class="empty-state">' +
            '<span class="emoji" aria-hidden="true">' + (isFavOnlyEmpty ? "⭐" : "🕹️") + "</span>" +
            "<h3>" + (isFavOnlyEmpty ? "아직 즐겨찾기한 게임이 없어요" : "조건에 맞는 게임이 없어요") + "</h3>" +
            "<p>" + (isFavOnlyEmpty
              ? "카드 오른쪽 위 ☆ 별을 누르면 여기에 모아 볼 수 있어요."
              : "다른 검색어를 입력하거나 필터를 바꿔 보세요. 새 게임은 <code>app.js</code>의 <code>GAMES</code> 배열에 추가하면 됩니다.") + "</p>" +
            '<button class="btn btn-ghost" type="button" data-action="reset-filters">필터 초기화</button>' +
          "</div>";
        return;
      }
      el.grid.innerHTML = list.map(cardHTML).join("");
    }

    function renderRecent() {
      state.recent = loadRecent();
      if (!state.recent.length) {
        el.recentSection.hidden = true;
        el.recentList.innerHTML = "";
        return;
      }
      el.recentSection.hidden = false;
      el.recentList.innerHTML = state.recent.map(function (r) {
        const g = findGame(r.id);
        if (!g) return "";
        return (
          '<button class="recent-item" type="button" data-recent="' + esc(g.id) + '" style="--accent:' + esc(g.accent || "#5ee7ff") + '">' +
            '<span class="recent-thumb">' + coverSVG(g.cover) + "</span>" +
            '<span class="recent-info"><span class="recent-title">' + esc(g.title) + '</span><span class="recent-time">' + esc(timeAgo(r.at)) + "</span></span>" +
            '<span class="recent-arrow" aria-hidden="true">▶</span>' +
          "</button>"
        );
      }).join("");
    }

    function renderStats() {
      el.statGames.textContent = String(GAMES.length);
      el.statFavs.textContent = String(state.favorites.size);
    }

    function renderAll() {
      renderChips();
      renderGrid();
      renderRecent();
      renderStats();
    }

    /* --- 즐겨찾기 --- */
    function toggleFavorite(id, btnEl) {
      const game = findGame(id);
      if (!game) return;
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        showToast("즐겨찾기에서 뺐어요");
      } else {
        state.favorites.add(id);
        showToast("즐겨찾기에 추가했어요 ★");
      }
      saveFavorites(state.favorites);
      if (btnEl) {
        const on = state.favorites.has(id);
        btnEl.classList.toggle("is-fav", on);
        btnEl.classList.remove("pop");
        void btnEl.offsetWidth;
        btnEl.classList.add("pop");
        btnEl.textContent = on ? "★" : "☆";
        btnEl.setAttribute("aria-pressed", String(on));
        btnEl.setAttribute("aria-label", game.title + (on ? " 즐겨찾기 해제" : " 즐겨찾기 추가"));
      }
      renderStats();
      // 필터/개수 갱신 (즐겨찾기 전용 보기에서는 목록도 갱신)
      if (state.favOnly) {
        renderChips();
        renderGrid();
      } else {
        const countEl = el.chips.querySelector(".fav-chip .count");
        if (countEl) countEl.textContent = String(state.favorites.size);
      }
      if (state.modalId === id) syncModalFav();
    }

    /* --- 게임 실행 --- */
    function gamePlayURL(game) {
      return "play.html?g=" + encodeURIComponent(game.id);
    }

    function gameDirectURL(game) {
      return game.url;
    }

    function playGame(game) {
      if (!game) return;
      recordRecent(game.id);
      state.recent = loadRecent();
      renderRecent();
      window.location.href = gamePlayURL(game);
    }

    /* --- 상세 모달 --- */
    function syncModalFav() {
      const id = state.modalId;
      if (!id) return;
      const on = state.favorites.has(id);
      el.modalFav.classList.toggle("is-fav", on);
      el.modalFav.textContent = on ? "★ 즐겨찾기됨" : "☆ 즐겨찾기";
      el.modalFav.setAttribute("aria-pressed", String(on));
    }

    function openModal(id) {
      const game = findGame(id);
      if (!game) return;
      state.modalId = id;
      state.lastFocus = document.activeElement;
      el.modalCover.style.setProperty("--accent", game.accent || "#5ee7ff");
      el.modalCover.style.setProperty("--accent2", game.accent2 || "#ff5ea8");
      el.modal.style.setProperty("--accent", game.accent || "#5ee7ff");
      // 커버 이미지는 닫기 버튼을 유지한 채 교체
      const oldArt = el.modalCover.querySelector(".cover-art");
      if (oldArt) oldArt.remove();
      el.modalCover.insertAdjacentHTML("afterbegin", coverSVG(game.cover));
      el.modalTitle.textContent = game.title;
      el.modalCat.textContent = categoryLabel(game.category);
      el.modalDesc.textContent = game.details || game.desc;
      el.modalHowto.textContent = game.howto || "게임 화면의 안내를 따라 주세요.";
      el.modalMeta.textContent = game.players || "1인";
      el.modalTags.innerHTML = (game.tags || []).map(function (t) {
        return '<span class="tag">#' + esc(t) + "</span>";
      }).join("");
      el.modalPlay.textContent = "▶ 바로 플레이";
      el.modalOpen.href = gameDirectURL(game);
      syncModalFav();
      el.modalBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
      el.modalClose.focus();
    }

    function closeModal() {
      if (el.modalBackdrop.hidden) return;
      el.modalBackdrop.hidden = true;
      document.body.style.overflow = "";
      state.modalId = null;
      if (state.lastFocus && typeof state.lastFocus.focus === "function") {
        state.lastFocus.focus();
      }
    }

    /* --- 이벤트 바인딩 --- */
    el.chips.addEventListener("click", function (e) {
      const btn = e.target.closest(".chip");
      if (!btn) return;
      if (btn.dataset.favonly) {
        state.favOnly = !state.favOnly;
        // 즐겨찾기만 보기는 모든 카테고리에서 모아 보여준다
        if (state.favOnly) state.category = "all";
      } else {
        state.category = btn.dataset.cat;
        if (state.favOnly) state.favOnly = false;
      }
      renderChips();
      renderGrid();
    });

    el.grid.addEventListener("click", function (e) {
      const resetBtn = e.target.closest('[data-action="reset-filters"]');
      if (resetBtn) {
        state.category = "all";
        state.query = "";
        state.favOnly = false;
        el.search.value = "";
        el.searchClear.hidden = true;
        renderChips();
        renderGrid();
        return;
      }
      const card = e.target.closest(".game-card");
      if (!card) return;
      const id = card.dataset.id;
      const game = findGame(id);
      if (!game) return;
      const actionEl = e.target.closest("[data-action]");
      const action = actionEl ? actionEl.dataset.action : null;
      if (action === "fav") {
        toggleFavorite(id, actionEl);
      } else if (action === "detail") {
        openModal(id);
      } else if (action === "play") {
        playGame(game);
      }
    });

    el.recentList.addEventListener("click", function (e) {
      const btn = e.target.closest(".recent-item");
      if (!btn) return;
      playGame(findGame(btn.dataset.recent));
    });

    el.search.addEventListener("input", function () {
      state.query = el.search.value;
      el.searchClear.hidden = !state.query;
      renderGrid();
    });

    el.searchClear.addEventListener("click", function () {
      el.search.value = "";
      state.query = "";
      el.searchClear.hidden = true;
      el.search.focus();
      renderGrid();
    });

    el.modalPlay.addEventListener("click", function () {
      const game = findGame(state.modalId);
      closeModal();
      playGame(game);
    });

    el.modalFav.addEventListener("click", function () {
      if (state.modalId) toggleFavorite(state.modalId, null);
    });

    el.modalClose.addEventListener("click", closeModal);
    el.modalBackdrop.addEventListener("click", function (e) {
      if (e.target === el.modalBackdrop) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
        return;
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || el.modalBackdrop.hidden === false) return;
        e.preventDefault();
        el.search.focus();
      }
    });

    // 다른 탭에서 즐겨찾기·최근 기록이 바뀌면 동기화
    window.addEventListener("storage", function (e) {
      if (e.key === STORAGE_KEYS.favorites) {
        state.favorites = loadFavorites();
        renderAll();
      } else if (e.key === STORAGE_KEYS.recent) {
        renderRecent();
      }
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     4. 플레이 화면 (play.html?g=아이디)
     ------------------------------------------------------------------------ */
  function initPlayPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("g");
    const game = findGame(id);
    const frame = document.getElementById("game-frame");
    const stage = document.getElementById("player-stage");
    const titleEl = document.getElementById("player-title");
    const errEl = document.getElementById("player-error");
    const errText = document.getElementById("player-error-text");
    const openEl = document.getElementById("btn-open");
    const reloadEl = document.getElementById("btn-reload");
    const fullEl = document.getElementById("btn-full");

    if (!game) {
      if (frame) frame.style.display = "none";
      if (stage) stage.style.display = "none";
      if (errEl) errEl.hidden = false;
      if (errText) {
        errText.textContent = id
          ? "'" + id + "' 게임을 찾을 수 없어요. 오락실로 돌아가 다시 선택해 주세요."
          : "게임 주소가 비어 있어요. 오락실로 돌아가 다시 선택해 주세요.";
      }
      document.title = "게임을 찾을 수 없음 — " + (SITE_CONFIG.siteName || "피키 오락실");
      if (titleEl) titleEl.textContent = "게임을 찾을 수 없음";
      return;
    }

    const src = game.url;

    document.title = game.title + " — " + (SITE_CONFIG.siteName || "피키 오락실");
    titleEl.textContent = "🕹️ " + game.title;
    frame.title = game.title + " 플레이";
    frame.src = src;
    openEl.href = src;

    recordRecent(game.id);

    reloadEl.addEventListener("click", function () {
      frame.src = "about:blank";
      setTimeout(function () {
        frame.src = src;
      }, 30);
    });

    fullEl.addEventListener("click", function () {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (stage.requestFullscreen) {
        stage.requestFullscreen();
      } else if (frame.requestFullscreen) {
        frame.requestFullscreen();
      }
    });

    const fullLabel = fullEl.querySelector(".label");
    document.addEventListener("fullscreenchange", function () {
      if (fullLabel) fullLabel.textContent = document.fullscreenElement ? " 전체화면 종료" : " 전체화면";
      fullEl.setAttribute("aria-label", document.fullscreenElement ? "전체화면 종료" : "전체화면");
    });
  }

  /* ------------------------------------------------------------------------
     부트
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    else if (page === "play") initPlayPage();
  });
})();
