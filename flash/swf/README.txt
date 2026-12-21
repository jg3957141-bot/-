이 폴더에 직접 만들었거나(자작) 배포가 허용된 .swf 파일을 넣으세요.

1) 예: flash/swf/my-flash-game.swf
2) my-arcade/app.js 의 GAMES 배열에 아래처럼 추가하면 메인 화면과
   flash/index.html 의 "등록된 플래시 게임" 목록에 자동으로 나타납니다.

   {
     id: "my-flash-game",
     title: "내가 만든 플래시 게임",
     category: "flash",
     badge: "⚡ 플래시",
     desc: "게임 소개 한 줄.",
     details: "자세한 설명.",
     howto: "조작 방법.",
     players: "1인",
     tags: ["플래시", ".swf", "자작"],
     url: "flash/swf/my-flash-game.swf",
     cover: "flash",
     accent: "#ff5ea8",
     accent2: "#b388ff"
   }

* 등록하지 않아도 flash/index.html 화면에 .swf 파일을 끌어다 놓으면 바로 실행됩니다.
* 저작권이 있는 상업용 플래시 게임은 올리지 마세요.
* 플래시 재생은 Ruffle 공식 CDN(https://unpkg.com/@ruffle-rs/ruffle)을 사용하므로 인터넷 연결이 필요합니다.
