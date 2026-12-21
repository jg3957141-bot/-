# 🕹️ 피키 오락실 (`my-arcade`)

보드게임 · 아케이드 · 플래시(.swf)를 한 곳에 모은 **무료 정적 종합 오락실 홈페이지**입니다.
서버도 데이터베이스도 필요 없이, 이 폴더를 그대로 GitHub Pages(또는 Cloudflare Pages)에 올리면 친구들에게 링크를 공유할 수 있어요.

- 사이트 이름은 `app.js` 맨 위의 `SITE_CONFIG.siteName` **한 줄만 바꾸면** 헤더·히어로·탭 제목이 함께 바뀝니다.
- 메인 · 오목 · 스네이크 · 2048 은 **외부 인터넷 없이도 완벽 동작**합니다. (플래시 재생만 Ruffle CDN을 쓰므로 인터넷 필요)

---

## 📁 폴더 구조

```
my-arcade/
├── index.html            # 오락실 메인 화면 (검색 · 카테고리 · 즐겨찾기 · 최근 플레이)
├── style.css             # 공용 다크 레트로-모던 아케이드 스타일
├── app.js                # ★ 게임 목록(GAMES) · 사이트 이름 · 메인/플레이 로직
├── play.html             # 게임 플레이 화면 (상단 바 + iframe 래퍼, ?g=게임ID)
├── README.md             # 이 문서
├── games/
│   ├── omok/index.html   # 오목 대국 (최신 배포본 그대로 탑재 — 원본 무손상)
│   ├── snake/index.html  # 스네이크 (HTML5 직접 구현 · 최고 점수 저장)
│   └── 2048/index.html   # 2048 (HTML5 직접 구현 · 최고 점수 저장 · 되돌리기)
└── flash/
    ├── index.html        # ⚡ 플래시(.swf) 플레이어 (Ruffle 공식 CDN · 드래그앤드롭)
    └── swf/              # 여기에 내 .swf 파일을 넣어 등록! (지금은 비어 있음)
```

### 게임 주소 규칙

| 게임 | 주소 | 설명 |
| --- | --- | --- |
| 오목 | `play.html?g=omok` | `games/omok/index.html`을 iframe으로 감싸 재생 (원본 코드 무수정) |
| 스네이크 | `play.html?g=snake` | `games/snake/index.html` |
| 2048 | `play.html?g=2048` | `games/2048/index.html` |
| 플래시 플레이어 | `flash/index.html` | 파일 선택 · 드래그앤드롭 · `?file=flash/swf/파일명.swf` |

---

## 🚀 3분 만에 GitHub Pages로 무료 배포하기

> 준비물: GitHub 계정 하나면 충분합니다. (PC 브라우저에서 진행)

### 1단계 — 새 저장소 만들기 (30초)

1. <https://github.com/new> 에 접속합니다.
2. **Repository name** 에 원하는 이름을 적습니다. (예: `my-arcade`)
3. 공개 범위는 **Public** 으로 둡니다. (무료 GitHub Pages는 Public 저장소에서 가장 간단합니다)
4. **Create repository** 버튼을 누릅니다.

### 2단계 — `my-arcade` 폴더 올리기 (1분)

가장 쉬운 방법은 웹 업로드입니다.

1. 새 저장소 화면에서 **uploading an existing file** 링크를 누릅니다.
2. 내 컴퓨터의 `my-arcade` 폴더 **안에 있는 파일과 폴더**(`index.html`, `style.css`, `app.js`, `play.html`, `README.md`, `games/`, `flash/`)를 **전부 선택해서** 끌어다 놓습니다.
   - ⚠️ `my-arcade` 폴더 자체가 아니라, **그 안의 내용물**을 올려야 주소가 `https://아이디.github.io/저장소명/` 로 바로 열립니다.
   - 폴더째 끌어다 놓으면 하위 폴더(`games/`, `flash/`)도 함께 올라갑니다.
3. 아래 **Commit changes** 버튼을 누릅니다.

> 💡 Git을 쓸 줄 안다면 터미널에서 아래 4줄로도 끝납니다.
>
> ```bash
> cd my-arcade
> git init
> git add . && git commit -m "피키 오락실 첫 배포"
> git branch -M main
> git remote add origin https://github.com/아이디/저장소명.git
> git push -u origin main
> ```

### 3단계 — GitHub Pages 켜기 (1분)

1. 저장소 상단의 **Settings** 탭을 누릅니다.
2. 왼쪽 메뉴에서 **Pages** 를 누릅니다.
3. **Build and deployment → Source** 에서 **Deploy from a branch** 를 선택합니다.
4. **Branch** 에서 `main` / `/(root)` 를 고르고 **Save** 를 누릅니다.
5. 1~2분 뒤 페이지를 새로고침하면 상단에 주소가 나타납니다:

```
https://아이디.github.io/저장소명/
```

이 주소를 친구들에게 공유하면 끝! 🎉

### (대안) Cloudflare Pages로 배포하기

1. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Upload assets**
2. 프로젝트 이름을 정하고 `my-arcade` 폴더를 통째로 업로드합니다.
3. 배포가 끝나면 `https://프로젝트이름.pages.dev/` 주소가 바로 나옵니다. (GitHub 연결 없이도 가능)

---

## ➕ 새 게임 추가하는 방법

### A. HTML5 게임 추가 (몇 줄이면 끝)

1. `games/내게임/index.html` 처럼 폴더를 만들고 게임 파일을 넣습니다. (한 파일로 된 HTML5 게임이면 충분해요)
2. `app.js` 의 `GAMES` 배열에 아래처럼 객체 하나를 추가합니다.

```js
{
  id: "mygame",                       // 고유 영문 ID
  title: "내가 만든 게임",             // 카드 제목
  category: "arcade",                 // "board" | "arcade" | "flash"
  badge: "👾 아케이드",                // 커버 왼쪽 위 배지
  desc: "카드에 보이는 짧은 소개 한두 줄.",  // 검색에도 포함됩니다
  details: "상세 창에 보이는 긴 설명.",
  howto: "조작 방법 안내 (상세 창에 표시).",
  players: "1인",                      // 인원/모드 표시
  tags: ["퍼즐", "두뇌", "클래식"],     // 검색 태그
  url: "games/mygame/index.html",     // 사이트 루트 기준 경로
  cover: "generic",                   // "omok" | "snake" | "2048" | "flash" | "generic"
  accent: "#5ee7ff",                  // 카드 대표 색상
  accent2: "#ff5ea8"                  // 카드 보조 색상
}
```

3. 저장 후 새로고침하면 카드 · 검색 · 즐겨찾기 · 최근 플레이 · `play.html?g=mygame` 이 자동으로 연결됩니다.

> 커버 그림을 새로 만들고 싶다면 `app.js` 의 `coverSVG()` 함수에 `kind` 하나를 추가하면 돼요. (SVG라서 이미지 파일이 필요 없습니다)

### B. 플래시(.swf) 게임 추가

1. `.swf` 파일을 `flash/swf/` 폴더에 넣습니다. (예: `flash/swf/my-flash-game.swf`)
2. `app.js` 의 `GAMES` 배열에서 주석 처리된 예시를 지우고 정보를 채웁니다:

```js
{
  id: "my-flash-game",
  title: "내가 만든 플래시 게임",
  category: "flash",
  badge: "⚡ 플래시",
  desc: "직접 만든 .swf 게임 소개 한 줄.",
  details: "자세한 설명.",
  howto: "조작 방법.",
  players: "1인",
  tags: ["플래시", ".swf", "자작"],
  url: "flash/swf/my-flash-game.swf",
  cover: "flash",
  accent: "#ff5ea8",
  accent2: "#b388ff"
}
```

3. 그러면 메인 화면 **플래시(.swf)** 카테고리와 `flash/index.html`의 "등록된 플래시 게임" 목록에 자동으로 나타나고, `play.html?g=my-flash-game` 으로도 실행됩니다.
4. **등록하지 않고 바로 실행**하고 싶다면 `flash/index.html` 화면에 `.swf` 파일을 끌어다 놓거나 "파일 선택" 버튼을 누르면 됩니다. (파일은 서버로 업로드되지 않아요)

> ⚖️ **저작권 안내:** 저작권이 있는 상업용 플래시 게임을 무단으로 올리지 마세요. 직접 만들었거나(자작), 오픈소스 · 배포가 허용된 `.swf` 만 사용하세요.
> 플래시 재생은 Ruffle 공식 CDN(`https://unpkg.com/@ruffle-rs/ruffle`)을 불러오므로 **인터넷 연결이 필요**합니다. 오프라인이면 플래시 실행만 안내 문구가 뜨고, 나머지 게임은 정상 동작합니다.

---

## 🛠️ 자주 꾸미고 싶은 것들

| 바꾸고 싶은 것 | 수정 위치 |
| --- | --- |
| 사이트 이름 (`피키 오락실`) | `app.js` 맨 위 `SITE_CONFIG.siteName` |
| 소개 문구 | `app.js` `SITE_CONFIG.tagline` |
| 파비콘·테마 색 | 각 `index.html`의 `<link rel="icon">`, `<meta name="theme-color">` |
| 색감·테마 | `style.css` 맨 위 `:root` 변수 (`--cyan`, `--pink`, `--yellow` …) |
| 게임 순서 | `app.js` `GAMES` 배열 순서 그대로 카드가 나옵니다 |
| 기본 게임 추가 | `app.js` `GAMES` 배열에 객체 추가 (위 A 참고) |

### 저장되는 데이터 (브라우저 `localStorage`)

| 키 | 내용 |
| --- | --- |
| `arcade.favorites.v1` | 즐겨찾기한 게임 ID 목록 |
| `arcade.recent.v1` | 최근 플레이한 게임 ID와 시각 (최대 8개) |
| `arcade_snake_best` | 스네이크 최고 점수 |
| `arcade_2048_best` / `arcade_2048_best_tile` | 2048 최고 점수 · 최고 타일 |
| `omok_*` | 오목 대국 자체 저장 데이터 (원본 그대로) |

> 브라우저를 바꾸면 이 기록은 따로 저장되지 않습니다. (서버 없는 정적 사이트라서요)

---

## ✅ 배포 전 체크리스트

- [ ] `index.html`을 브라우저로 열어 게임 카드 · 검색 · 카테고리 필터 · 즐겨찾기(★) · 최근 플레이가 동작하는지 확인
- [ ] `play.html?g=omok` → 오목 대국이 정상 실행되는지 확인 (원본 `mini-apps/omok/index.html`은 건드리지 않음)
- [ ] `play.html?g=snake`, `play.html?g=2048` → 키보드/터치 조작과 최고 점수 저장 확인
- [ ] `flash/index.html` → `.swf` 파일 드래그앤드롭·선택 실행 확인 (인터넷 필요)
- [ ] GitHub Pages 주소(`https://아이디.github.io/저장소명/`)에서 다시 한 번 확인
