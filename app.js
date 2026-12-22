/* ==========================================================================
   피키 오락실 — 메인 스크립트
   1) 사이트 설정 / 게임 목록 (여기만 고치면 사이트가 바뀝니다!)
   2) 홈 화면: 검색 · 카테고리 · 즐겨찾기 · 최근 플레이 · 상세 모달
   3) 플레이 화면(play.html): iframe 래퍼 + 최근 플레이 기록
   4) 플래시 화면(flash/index.html): 등록된 .swf 목록 표시
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 사이트 설정 — 이름·소개를 바꾸고 싶으면 여기만 수정하세요.
     ------------------------------------------------------------------------ */
  const SITE_CONFIG = {
    siteName: "피키 오락실",
    tagline: "보드게임부터 아케이드, 추억의 플래시(.swf)까지 — 한 곳에서 골라 바로 플레이!",
  };

  /* ------------------------------------------------------------------------
     카테고리 정의 (고정)
     ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: "all", label: "전체", icon: "🎮" },
    { id: "board", label: "보드/두뇌", icon: "🧠" },
    { id: "arcade", label: "아케이드", icon: "👾" },
    { id: "flash", label: "플래시(.swf)", icon: "⚡" },
  ];

  /* ------------------------------------------------------------------------
     2. 게임 목록 (GAMES)
     ------------------------------------------------------------------------
     새 HTML5 게임을 추가하는 법:
       1) my-arcade/games/내게임/index.html 파일을 만든다 (게임 하나에 한 파일)
       2) 아래 배열에 객체를 복사해서 붙여넣고 id/title/desc/url만 바꾼다.

     새 플래시(.swf) 게임을 추가하는 법:
       1) my-arcade/flash/swf/내게임.swf 파일을 넣는다
       2) 아래 예시처럼 category: "flash", url: "flash/swf/내게임.swf" 로 추가한다.
          (flash/index.html 화면에서도 자동으로 목록에 나타납니다)

     주요 필드
       id          : 고유 영문 ID (URL의 ?g= 값)
       title       : 게임 이름
       category    : "board" | "arcade" | "flash"
       badge       : 카드 커버 왼쪽 위 짧은 배지 문구
       desc        : 카드에 보이는 짧은 설명
       howto       : 상세 창의 조작 방법 안내
       players     : 인원/모드 표시
       tags        : 검색에 쓰이는 태그
       url         : 사이트 루트 기준 게임 파일 경로
       cover       : 커버 그림 종류 ("omok" | "snake" | "2048" | "yutnori" | "flash" | "generic")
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
      id: "snake",
      title: "스네이크",
      category: "arcade",
      badge: "👾 아케이드",
      desc: "사과를 먹고 점점 길어지는 뱀! 속도가 빨라지는 클래식 아케이드. 최고 점수 저장 지원.",
      details:
        "키보드 방향키·WASD, 모바일 스와이프와 화면 방향 버튼을 모두 지원합니다. 사과를 먹을수록 점수가 오르고 이동 속도가 조금씩 빨라집니다. 최고 점수는 이 브라우저에 자동 저장돼요.",
      howto: "PC: 방향키 / WASD, Space 일시정지 · 모바일: 화면 스와이프 또는 방향 버튼. 벽과 자기 몸에 부딪히면 게임 오버!",
      players: "1인 · 최고점 저장",
      tags: ["스네이크", "뱀", "아케이드", "클래식", "순발력"],
      url: "games/snake/index.html",
      cover: "snake",
      accent: "#7dffb2",
      accent2: "#5ee7ff",
    },
    {
      id: "2048",
      title: "2048",
      category: "board",
      badge: "🧠 퍼즐",
      desc: "같은 숫자 타일을 밀어 합쳐 2048 타일을 만드는 중독성 퍼즐. 최고 점수·되돌리기 지원.",
      details:
        "4×4 보드에서 타일을 상하좌우로 밀어 같은 숫자끼리 합칩니다. 2048 타일을 만들면 승리! 최고 점수와 최고 타일은 자동 저장되고, 한 수 되돌리기와 이어하기를 지원합니다.",
      howto: "PC: 방향키 / WASD · 모바일: 보드 위에서 스와이프 또는 아래 방향 버튼. 시작할 때마다 새 타일이 하나씩 생깁니다.",
      players: "1인 · 두뇌",
      tags: ["2048", "퍼즐", "숫자", "두뇌", "보드"],
      url: "games/2048/index.html",
      cover: "2048",
      accent: "#ffd166",
      accent2: "#ff8a5b",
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

    /* ▼ 새 플래시(.swf) 게임 예시 — 파일을 flash/swf/ 에 넣고 아래 주석을 지우세요
    {
      id: "my-flash-game",
      title: "내가 만든 플래시 게임",
      category: "flash",
      badge: "⚡ 플래시",
      desc: "직접 만든 .swf 게임 소개 한 줄.",
      details: "자세한 설명을 적어 주세요.",
      howto: "조작 방법을 적어 주세요.",
      players: "1인",
      tags: ["플래시", ".swf", "자작"],
      url: "flash/swf/my-flash-game.swf",
      cover: "flash",
      accent: "#ff5ea8",
      accent2: "#b388ff",
    },
    */
  ];

  /* 플래시 필터에서 항상 보이는 내장 실행기 카드 */
  const FLASH_PLAYER = {
    id: "flash-player",
    title: "플래시 플레이어",
    category: "flash",
    badge: "⚡ 실행기",
    desc: "합법적·자작 .swf 파일을 끌어다 놓거나 골라서 바로 실행하는 Ruffle 기반 플레이어.",
    details:
      "Ruffle(공식 CDN)을 이용해 브라우저에서 .swf 파일을 재생합니다. 파일은 서버로 업로드되지 않고 내 브라우저 안에서만 실행돼요. 저작권이 있는 상업용 게임 대신 직접 만들었거나 배포가 허용된 .swf를 사용해 주세요.",
    howto: ".swf 파일을 화면에 끌어다 놓거나 '파일 선택' 버튼으로 고르세요. 폴더에 넣어 등록한 게임은 목록에서 바로 실행할 수 있습니다.",
    players: "로컬 파일 · Ruffle",
    tags: ["플래시", "swf", "ruffle", "플레이어"],
    url: "flash/index.html",
    cover: "flash",
    accent: "#ff5ea8",
    accent2: "#b388ff",
    launcher: true,
    needsNetwork: true,
  };

  const STORAGE_KEYS = {
    favorites: "arcade.favorites.v1",
    recent: "arcade.recent.v1",
  };
  const MAX_RECENT = 8;

  function getAllGames() {
    return GAMES.concat([FLASH_PLAYER]);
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
    FLASH_PLAYER: FLASH_PLAYER,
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
      return r && typeof r.id === "string" && typeof r.at === "number" && findGame(r.id) && !findGame(r.id).launcher;
    });
  }

  function recordRecent(id) {
    const game = findGame(id);
    if (!game || game.launcher) return;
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
    } else if (kind === "snake") {
      const cells = [[70, 164], [94, 164], [118, 164], [142, 164], [166, 164], [166, 140], [166, 116], [190, 116], [214, 116], [238, 116], [262, 116]];
      let body = "";
      cells.forEach(function (c, i) {
        const isHead = i === cells.length - 1;
        const fill = isHead ? "#c8ffdc" : (i % 2 === 0 ? "#4be08f" : "#63f0a4");
        body += '<rect x="' + (c[0] - 10) + '" y="' + (c[1] - 10) + '" width="20" height="20" rx="6" fill="' + fill + '"' + (isHead ? ' stroke="#ffffff" stroke-width="1.5"' : "") + '/>';
      });
      const head = cells[cells.length - 1];
      inner =
        '<defs>' +
          '<pattern id="pxgrid" width="24" height="24" patternUnits="userSpaceOnUse">' +
            '<circle cx="12" cy="12" r="1" fill="#7dffb2" opacity=".14"/>' +
          '</pattern>' +
          '<radialGradient id="snakeGlow" cx="55%" cy="55%" r="55%">' +
            '<stop offset="0" stop-color="#7dffb2" stop-opacity=".3"/><stop offset="1" stop-color="#7dffb2" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="url(#pxgrid)"/>' +
        '<rect width="400" height="250" fill="url(#snakeGlow)"/>' +
        '<rect x="46" y="40" width="308" height="176" rx="18" fill="none" stroke="#7dffb2" stroke-opacity=".35" stroke-width="2"/>' +
        body +
        '<circle cx="' + (head[0] + 4) + '" cy="' + (head[1] - 4) + '" r="2.6" fill="#07131d"/>' +
        '<circle cx="' + (head[0] + 4) + '" cy="' + (head[1] + 4) + '" r="2.6" fill="#07131d"/>' +
        '<rect x="' + (head[0] + 12) + '" y="' + (head[1] - 1.5) + '" width="8" height="2.5" rx="1.2" fill="#ff5ea8"/>' +
        '<circle cx="300" cy="166" r="13" fill="#ff5a6e"/>' +
        '<circle cx="296" cy="162" r="4" fill="#ff9aa8" opacity=".85"/>' +
        '<path d="M300 153 q5 -8 12 -7 q-4 7 -12 7z" fill="#7dffb2"/>' +
        '<rect x="298" y="149" width="3" height="6" rx="1" fill="#8a5a2b"/>' +
        '<text x="58" y="228" font-family="Galmuri11, sans-serif" font-size="12" fill="#7dffb2" opacity=".75">SCORE +10</text>';
    } else if (kind === "2048") {
      const tiles = [
        [70, 48, "2", "#3d4c70", "#dfe8ff"],
        [148, 48, "4", "#465a86", "#eef4ff"],
        [226, 48, "8", "#f0a15a", "#2a1600"],
        [70, 126, "16", "#ee8748", "#2a1600"],
        [148, 126, "32", "#ef6a3f", "#fff4ee"],
        [226, 126, "2048", "#ffd166", "#3a2500"],
      ];
      let ts = "";
      tiles.forEach(function (t, i) {
        const highlight = t[2] === "2048";
        ts += '<rect x="' + t[0] + '" y="' + t[1] + '" width="66" height="66" rx="12" fill="' + t[3] + '"' +
          (highlight ? ' stroke="#fff3c4" stroke-width="2.5"' : "") + '/>' +
          '<text x="' + (t[0] + 33) + '" y="' + (t[1] + (t[2].length > 2 ? 40 : 43)) + '" text-anchor="middle" font-family="Galmuri11, Pretendard, sans-serif" font-weight="700" font-size="' + (t[2].length > 2 ? 17 : 25) + '" fill="' + t[4] + '">' + t[2] + '</text>';
      });
      inner =
        '<defs>' +
          '<radialGradient id="tileGlow" cx="70%" cy="70%" r="55%">' +
            '<stop offset="0" stop-color="#ffd166" stop-opacity=".35"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="url(#tileGlow)"/>' +
        '<rect x="52" y="30" width="296" height="190" rx="20" fill="#0c1428" fill-opacity=".72" stroke="#ffd166" stroke-opacity=".3" stroke-width="2"/>' +
        ts +
        '<g opacity=".9">' +
          '<path d="M330 44 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z" fill="#ffd166"/>' +
          '<path d="M62 196 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z" fill="#5ee7ff"/>' +
        '</g>' +
        '<text x="330" y="152" font-family="Galmuri11, sans-serif" font-size="12" fill="#ffd166" opacity=".8" text-anchor="end">MERGE!</text>';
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
    } else if (kind === "flash") {
      inner =
        '<defs>' +
          '<radialGradient id="flashGlow" cx="50%" cy="45%" r="50%">' +
            '<stop offset="0" stop-color="#ff5ea8" stop-opacity=".4"/><stop offset="1" stop-color="#b388ff" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="boltGrad" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffb347"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<rect width="400" height="250" fill="url(#flashGlow)"/>' +
        '<circle cx="200" cy="112" r="62" fill="#0b1020" fill-opacity=".7" stroke="#5ee7ff" stroke-width="3"/>' +
        '<circle cx="200" cy="112" r="74" fill="none" stroke="#5ee7ff" stroke-width="1" stroke-dasharray="4 8" opacity=".55"/>' +
        '<polygon points="212,68 170,122 196,122 184,160 232,100 204,100" fill="url(#boltGrad)" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<text x="200" y="218" text-anchor="middle" font-family="Galmuri11, sans-serif" font-size="20" letter-spacing="5" fill="#ff5ea8">.SWF</text>' +
        '<text x="86" y="80" text-anchor="middle" font-family="Galmuri11, sans-serif" font-size="11" fill="#5ee7ff" opacity=".7">RUFFLE</text>' +
        '<text x="316" y="152" text-anchor="middle" font-family="Galmuri11, sans-serif" font-size="11" fill="#b388ff" opacity=".8">PLAY</text>';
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
    document.title = siteName + " — 종합 미니게임 아케이드";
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
              '<button class="btn btn-play" type="button" data-action="play">' + (game.launcher ? "▶ 플레이어 열기" : "▶ 바로 플레이") + "</button>" +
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
      if (game.launcher) return game.url;
      return "play.html?g=" + encodeURIComponent(game.id);
    }

    function gameDirectURL(game) {
      if (game.category === "flash" && !game.launcher) {
        return "flash/index.html?file=" + encodeURIComponent(game.url);
      }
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
      el.modalPlay.textContent = game.launcher ? "▶ 플레이어 열기" : "▶ 바로 플레이";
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

    if (!game || game.launcher) {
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

    const src = game.category === "flash" && !game.launcher
      ? "flash/index.html?file=" + encodeURIComponent(game.url)
      : game.url;

    document.title = game.title + " — " + (SITE_CONFIG.siteName || "피키 오락실");
    titleEl.textContent = "🕹️ " + game.title;
    frame.title = game.title + " 플레이";
    frame.src = src;
    openEl.href = src;
    if (game.category === "flash") openEl.title = "새 창에서 열기 (인터넷 필요)";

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
