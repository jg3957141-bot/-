/* ==========================================================================
   FC 카드팩 시뮬레이터 — v12 스페셜 모드 2종 (데이터 + 로직 + UI · 2027 신년)
   1) 🧧 2027 신년 복주머니 모아 교환 — 1개(행운의 BP 카드) / 5개 볼록한 / 10개 두둑한 / 20개 빵빵한 / 30개 초대왕 복주머니
   2) 🌰 2027 흥부 박씨 — 박씨 1개 → BP 카드 8300만 · 2개 → [27.1][박씨 2개] 흥부의 대박
   - 2026-12-30 만료된 DERBY 열쇠 상점 · 루돌프 49칸 · 15칸 뽑기는 v12에서 정리했다.
   - 비공식 팬 시뮬레이터 · 2027-01-01 확률 공시(00:05)·시세(05:53) 기준 · 실제 결제/외부 연동 없음
   - 순수 로직은 Node/QuickJS 테스트에서도 사용할 수 있도록 분리 (window.FCPS_DATA 를 인자로 받는다)
   ========================================================================== */
(function (root) {
  "use strict";

  var AS_OF = "2027-01-01";
  var EVENT_START = "2027-01-01T00:00:00+09:00";
  var EVENT_END = "2027-01-28T08:00:00+09:00";
  var EVENT_LABEL = "2027.01.01(금) 00:00 ~ 01.28(목) 08:00 KST";
  /* 복주머니·박씨 모아 교환 기한: 2027.02.04(목) 점검 전 (판매는 01.28 08:00 종료) */
  var EXCHANGE_END = "2027-02-04T00:00:00+09:00";
  var EXCHANGE_END_LABEL = "2027.02.04(목) 점검 전";
  var DISCLAIMER = "비공식 팬 시뮬레이터 · " + AS_OF + " 기준 · 실제 결제/외부 연동 없음";
  var SOURCES = {
    luckbag: "fconlab.com/p/270101-luckybag · fconlab.com/p/44771 · /items/26066~26071 · /items/26046·26050·26051·26052",
    heung: "fconlab.com/p/44767 · /p/44768 · /items/26064 · /items/26065"
  };
  var FEE_REF = 0.30; /* 피온랩 기대값 표시 기준 (수수료 30% 차감) */

  var OVR_TABLE = [0, 3, 4, 5, 7, 9, 11, 14, 18, 20, 22, 24, 27, 30];
  function ovrAt(ovr1, lv) {
    if (!ovr1 || !OVR_TABLE[lv]) return ovr1 || 0;
    return ovr1 + OVR_TABLE[lv] - OVR_TABLE[1];
  }

  function fmtBpAmount(eok) {
    if (eok >= 1) {
      var v = Math.round(eok * 100) / 100;
      return v.toLocaleString("ko-KR") + "억 BP";
    }
    return Math.round(eok * 10000).toLocaleString("ko-KR") + "만 BP";
  }

  /* ======================================================================
     순수 로직 (data = window.FCPS_DATA)
     ====================================================================== */
  function drawWeighted(rows, rnd) {
    var total = 0;
    for (var i = 0; i < rows.length; i++) total += rows[i].p;
    var r = (rnd || Math.random)() * total;
    for (var j = 0; j < rows.length; j++) {
      r -= rows[j].p;
      if (r <= 0) return rows[j];
    }
    return rows[rows.length - 1];
  }

  function drawPool(data, key, rnd) {
    var p = data.pools[key];
    if (!p) throw new Error("unknown pool: " + key);
    var items = p.players;
    var total = 0, i;
    for (i = 0; i < items.length; i++) total += items[i][3];
    var r = (rnd || Math.random)() * total;
    var acc = 0, hit = items[items.length - 1], idx = items.length - 1;
    for (i = 0; i < items.length; i++) {
      acc += items[i][3];
      if (acc >= r) { hit = items[i]; idx = i; break; }
    }
    var lv = hit[10] || p.lvRef || 11;
    var sm = (data.seasonMeta && data.seasonMeta[hit[1]]) || null;
    return {
      kind: "player",
      name: hit[0],
      season: hit[1],
      seasonLabel: (data.seasons && data.seasons[hit[1]]) || String(hit[1]).toUpperCase(),
      seasonImg: sm ? sm.img : "",
      spid: hit[4] || null,
      pid: hit[4] ? hit[4] % 1000000 : null,
      pos: hit[5] || "",
      pay: hit[7] || 0,
      ovr: ovrAt(hit[6] || 0, lv),
      lv: lv + "강",
      price: hit[2],
      value: hit[2],
      probLabel: hit[9] || "",
      rank: idx + 1,
      rankMax: items.length,
    };
  }

  function rollBpRange(data, rangeKey, rnd) {
    var spec = data.misc.bpRanges && data.misc.bpRanges[rangeKey];
    if (!spec) throw new Error("unknown bpRange: " + rangeKey);
    var total = 0, i;
    for (i = 0; i < spec.rows.length; i++) total += spec.rows[i][1];
    var r = (rnd || Math.random)() * total, val = spec.rows[spec.rows.length - 1][0];
    for (i = 0; i < spec.rows.length; i++) {
      r -= spec.rows[i][1];
      if (r <= 0) { val = spec.rows[i][0]; break; }
    }
    return {
      kind: "bp",
      name: String(spec.label || "행운의 BP 카드").replace(/^\[복주머니 \d+개\]\s*/, ""),
      value: val,
      amountText: fmtBpAmount(val),
    };
  }

  function resolveRow(data, hit, rnd, out) {
    if (hit.kind === "pool") {
      var cnt = hit.count || 1;
      for (var i = 0; i < cnt; i++) out.push(drawPool(data, hit.pool, rnd));
    } else if (hit.kind === "bpRange") {
      out.push(rollBpRange(data, hit.range, rnd));
    } else if (hit.kind === "multi") {
      (hit.parts || []).forEach(function (part) {
        var n = part.count || 1;
        for (var k = 0; k < n; k++) out.push(drawPool(data, part.pool, rnd));
      });
    } else if (hit.kind === "bp") {
      out.push({ kind: "bp", name: "BP 카드", value: hit.amount, amountText: fmtBpAmount(hit.amount) });
    } else if (hit.kind === "seed") {
      out.push({ kind: "seed", name: "제비가 물어다준 박씨", value: 0, amountText: "×1" });
    }
  }

  function findTier(data, group, id) {
    if (group === "luckbag") {
      var tiers = (data.misc.luckbag && data.misc.luckbag.tiers) || [];
      for (var i = 0; i < tiers.length; i++) if (tiers[i].id === id) return tiers[i];
    } else if (group === "heung") {
      var ex = (data.misc.heung2701 && data.misc.heung2701.exchange) || [];
      for (var j = 0; j < ex.length; j++) if (ex[j].id === id) return ex[j];
    }
    return null;
  }

  /* 교환 1회 시뮬레이션 → { group, id, name, need, cards:[...], total } */
  function openExchange(data, group, id, rnd) {
    var tier = findTier(data, group, id);
    if (!tier) return null;
    var out = [];
    if (tier.kind === "bp") {
      out.push({ kind: "bp", name: "BP 카드 8300만", value: tier.amount, amountText: fmtBpAmount(tier.amount) });
    } else {
      var rows = tier.rows || [];
      resolveRow(data, drawWeighted(rows, rnd), rnd, out);
    }
    var total = 0, player = 0;
    out.forEach(function (c) { total += c.value; if (c.kind === "player") player += c.value; });
    return { group: group, id: id, name: tier.name, need: tier.need, cards: out, total: total, player: player };
  }

  /* 교환 1회 기대값 (수수료 전 / 수수료 30% 차감 후) */
  function exchangeExpectation(data, group, id) {
    var tier = findTier(data, group, id);
    if (!tier) return { gross: 0, net: 0 };
    var gross = 0, player = 0;
    if (tier.kind === "bp") {
      gross = tier.amount;
    } else {
      (tier.rows || []).forEach(function (r) {
        var w = r.p / 100;
        if (r.kind === "pool") {
          var e = data.pools[r.pool].ev * (r.count || 1);
          gross += w * e; player += w * e;
        } else if (r.kind === "bpRange") {
          gross += w * data.misc.bpRanges[r.range].ev;
        } else if (r.kind === "multi") {
          (r.parts || []).forEach(function (part) {
            var pe = data.pools[part.pool].ev * (part.count || 1);
            gross += w * pe; player += w * pe;
          });
        }
      });
    }
    return { gross: gross, net: player * (1 - FEE_REF) + (gross - player) };
  }

  /* 상위 확률 구성(목록 표시용) */
  function tierRowsFor(data, group, id) {
    var tier = findTier(data, group, id);
    if (!tier) return [];
    if (tier.kind === "bp") return [{ label: "100%", desc: "BP 카드 8300만", ev: tier.amount }];
    return (tier.rows || []).map(function (r) {
      var ev = 0;
      if (r.kind === "pool") ev = data.pools[r.pool].ev * (r.count || 1);
      else if (r.kind === "bpRange") ev = data.misc.bpRanges[r.range].ev;
      else if (r.kind === "multi") (r.parts || []).forEach(function (part) { ev += data.pools[part.pool].ev * (part.count || 1); });
      return { label: r.label || (r.p + "%"), desc: r.desc || "", p: r.p, ev: ev };
    });
  }

  function isActive(key, now) {
    var t = now ? new Date(now).getTime() : Date.now();
    if (t < new Date(EVENT_START).getTime()) return false;
    return t < new Date(EXCHANGE_END).getTime();
  }

  function makeFullState() {
    return { v: 2, luckbag: { log: [] }, heung: { log: [] } };
  }

  /* ======================================================================
     UI (브라우저 전용)
     ====================================================================== */
  function createUI() {
    var STATE_KEY = "fc-pack-sim.special.v2";
    var ui = { state: null, activeTab: "pack", opts: {}, inited: false, lastResult: null, modalGroup: null, modalId: null };
    var panelIds = { luckbag: "tab-luckbag", heung: "tab-heung" };

    function $(id) { return document.getElementById(id); }
    function data() { return root.FCPS_DATA; }
    function esc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function fmtNum(n) { return Math.round(n).toLocaleString("ko-KR"); }
    function fmtBP(eok) {
      if (ui.opts.fmtBP) return ui.opts.fmtBP(eok);
      if (!isFinite(eok)) return "0억";
      var v = Math.max(0, eok);
      if (v >= 1) return (Math.round(v * 100) / 100).toLocaleString("ko-KR") + "억";
      return Math.round(v * 10000).toLocaleString("ko-KR") + "만";
    }
    function toast(msg) { if (ui.opts.toast) ui.opts.toast(msg); }
    function sfx() { if (ui.opts.sfx && ui.opts.sfx.click) ui.opts.sfx.click(); }

    function loadSpecial() {
      var def = makeFullState();
      try {
        var raw = localStorage.getItem(STATE_KEY);
        if (!raw) return def;
        var s = JSON.parse(raw);
        if (!s || typeof s !== "object") return def;
        ["luckbag", "heung"].forEach(function (g) {
          if (s[g] && Array.isArray(s[g].log)) def[g].log = s[g].log.slice(0, 12);
        });
        return def;
      } catch (e) { return def; }
    }
    function saveSpecial() {
      try { localStorage.setItem(STATE_KEY, JSON.stringify(ui.state)); } catch (e) {}
    }

    /* ---------- CSS (v12) ---------- */
    function injectCSS() {
      if ($("fcps-special-css")) return;
      var css = [
        ".special-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:2px 0 10px;padding:4px;border-radius:14px;border:1.5px solid var(--line);background:rgba(8,16,36,.78);}",
        ".special-tabs button{min-width:0;padding:7px 2px 6px;border-radius:10px;border:1px solid transparent;background:transparent;color:#9fb2d9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.15;font-weight:800;}",
        ".special-tabs button .st-ico{font-size:16px;line-height:1;}",
        ".special-tabs button .st-txt{font-size:10px;letter-spacing:-.35px;white-space:nowrap;}",
        ".special-tabs button.on{background:linear-gradient(180deg,rgba(62,230,255,.22),rgba(62,230,255,.07));border-color:rgba(62,230,255,.7);color:#e6fbff;box-shadow:0 0 14px rgba(62,230,255,.22);}",
        ".special-tabs button[hidden]{display:none;}",
        ".tab-panel[hidden]{display:none!important;}",
        ".sp-head{margin:4px 2px 10px;}",
        ".sp-head h2{margin:0;font-size:17px;letter-spacing:-.3px;}",
        ".sp-head .sp-end{margin-top:4px;font-size:11px;color:#ffd98a;font-weight:700;line-height:1.45;}",
        ".sp-head .sp-asof{margin-top:2px;font-size:10px;color:#8ea2cc;line-height:1.45;}",
        ".sp-note{font-size:10.5px;color:#8597bf;line-height:1.55;margin:4px 2px 0;}",
        ".sp-sec{margin-top:11px;border-radius:16px;padding:11px 12px;background:linear-gradient(160deg,rgba(16,29,64,.92),rgba(7,13,30,.96));border:1.5px solid var(--line);box-shadow:0 8px 22px rgba(0,0,0,.35);}",
        ".sp-sec.tier{border-color:rgba(116,170,255,.26);}",
        ".sp-sec.tier.hot{border-color:rgba(255,196,77,.55);box-shadow:0 8px 22px rgba(0,0,0,.35),0 0 18px rgba(255,180,70,.12);}",
        ".sp-sec-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px;}",
        ".sp-sec-h h3{margin:0;font-size:13px;letter-spacing:-.2px;line-height:1.35;word-break:keep-all;}",
        ".sp-pill{font-size:10px;font-weight:800;padding:3px 8px;border-radius:999px;background:rgba(62,230,255,.12);border:1px solid rgba(62,230,255,.4);color:#c8f4ff;white-space:nowrap;}",
        ".sp-pill.gold{background:rgba(255,196,77,.12);border-color:rgba(255,196,77,.45);color:#ffe2a6;}",
        ".ex-rows{margin-top:3px;display:flex;flex-direction:column;gap:3px;}",
        ".ex-row{display:flex;justify-content:space-between;gap:6px;font-size:10.5px;color:#b9c9ea;line-height:1.4;}",
        ".ex-row span:first-child{min-width:0;}",
        ".ex-row b{white-space:nowrap;color:#ffd98a;font-weight:800;}",
        ".ex-row .ex-p{flex:0 0 62px;color:#6fe1ff;font-weight:800;text-align:right;}",
        ".ex-ev{font-size:10.5px;color:#8ea2cc;line-height:1.45;margin-top:7px;}",
        ".ex-ev b{color:#3dffa8;}",
        ".sp-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;}",
        ".sp-btn{border:0;border-radius:10px;padding:9px 12px;font-size:12px;font-weight:900;color:#04141f;background:linear-gradient(180deg,#7df0ff,#25c9ef);box-shadow:0 3px 0 #0b6d86;white-space:nowrap;flex:1;}",
        ".sp-btn:active{transform:translateY(1px);box-shadow:0 2px 0 #0b6d86;}",
        ".sp-btn.pk{background:linear-gradient(180deg,#ffd27a,#ff9c3e);box-shadow:0 3px 0 #a05a12;color:#2a1200;}",
        ".sp-btn.gr{background:linear-gradient(180deg,#8dffd0,#25e0a0);box-shadow:0 3px 0 #0d7a58;color:#03251b;}",
        ".sp-btn.ghost{background:rgba(62,230,255,.08);border:1px solid rgba(62,230,255,.38);color:#c8f4ff;box-shadow:none;}",
        ".sp-btn:disabled{opacity:.4;filter:grayscale(.35);cursor:not-allowed;box-shadow:none;}",
        ".sp-btn.sm{padding:7px 10px;font-size:11px;border-radius:9px;}",
        ".sp-log{margin-top:7px;display:flex;flex-direction:column;gap:4px;}",
        ".sp-log-row{display:flex;justify-content:space-between;gap:6px;font-size:10px;padding:5px 7px;border-radius:8px;background:rgba(5,10,24,.55);border:1px solid rgba(116,170,255,.1);color:#b9c9ea;line-height:1.35;}",
        ".sp-log-row b{color:#cfe6ff;white-space:nowrap;font-weight:800;}",
        ".sp-log-row .sl-l{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
        ".sp-empty{padding:8px;border-radius:9px;border:1px dashed rgba(116,170,255,.25);color:#7d8fb8;font-size:10.5px;text-align:center;line-height:1.45;}",
        ".sp-warn{padding:8px 10px;border-radius:10px;background:rgba(120,20,30,.38);border:1px solid rgba(255,110,110,.5);color:#ffd0d0;font-size:11px;font-weight:800;line-height:1.45;}",
        ".sp-tag{display:inline-block;font-size:9.5px;font-weight:900;padding:1px 6px;border-radius:6px;background:rgba(255,196,77,.14);border:1px solid rgba(255,196,77,.35);color:#ffe2a6;margin-right:4px;}",
        "/* ---------- 교환 결과 — 화면 정중앙 고정 모달 ---------- */",
        ".ks-modal{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,14,.76);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);animation:ksFadeIn .16s ease-out;}",
        ".ks-modal[hidden]{display:none;}",
        ".ks-modal-card{width:100%;max-width:430px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:18px;padding:16px 15px 15px;background:linear-gradient(160deg,rgba(44,24,30,.98),rgba(10,14,30,.99) 60%);border:1.5px solid rgba(255,196,120,.72);box-shadow:0 18px 60px rgba(0,0,0,.68),0 0 34px rgba(255,150,90,.22),inset 0 1px 0 rgba(255,255,255,.08);animation:ksPop .22s cubic-bezier(.2,1.25,.3,1);}",
        ".ks-modal h3{margin:0 0 6px;font-size:15px;line-height:1.35;color:#ffe2a6;letter-spacing:-.2px;word-break:keep-all;}",
        ".ks-modal .km-sub{margin:0 0 9px;font-size:11px;color:#d9c69c;line-height:1.5;word-break:keep-all;}",
        ".ks-modal .km-sub b{color:#ffe08a;}",
        ".ks-modal .km-results{display:flex;flex-direction:column;gap:6px;margin-top:4px;}",
        ".ks-modal .ex-res-card{display:flex;align-items:center;gap:8px;padding:8px 9px;border-radius:12px;background:rgba(5,10,24,.82);border:1px solid rgba(255,196,120,.3);min-width:0;}",
        ".ks-modal .ex-res-card.b{border-color:rgba(61,255,168,.38);}",
        ".ks-modal .ex-face{flex:0 0 34px;width:34px;height:34px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 35%,#3d5aa0,#16224a);display:flex;align-items:center;justify-content:center;color:#dbe8ff;font-weight:900;font-size:12px;position:relative;}",
        ".ks-modal .ex-face img{width:100%;height:100%;object-fit:cover;object-position:50% 18%;}",
        ".ks-modal .ex-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;}",
        ".ks-modal .ex-name2{font-size:12px;font-weight:900;line-height:1.3;word-break:keep-all;display:flex;align-items:center;gap:4px;flex-wrap:wrap;}",
        ".ks-modal .ex-name2 img{height:13px;width:auto;}",
        ".ks-modal .ex-meta{font-size:9.5px;color:#9fb2d9;line-height:1.35;}",
        ".ks-modal .ex-val{flex:0 0 auto;font-size:12px;font-weight:900;color:#ffd98a;white-space:nowrap;}",
        ".ks-modal .ex-res-card.b .ex-val{color:#3dffa8;}",
        ".ks-modal .km-sum{margin-top:9px;padding:8px 10px;border-radius:10px;background:rgba(62,230,255,.12);border:1px solid rgba(62,230,255,.4);color:#d8fbff;font-size:11.5px;font-weight:800;text-align:center;line-height:1.45;}",
        ".ks-modal .km-sum b{color:#ffd98a;}",
        ".ks-modal .km-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;}",
        ".ks-modal .km-btn{min-height:46px;padding:8px 10px;border:0;border-radius:12px;font-size:12.5px;font-weight:900;line-height:1.3;color:#04141f;background:linear-gradient(180deg,#7df0ff,#25c9ef);box-shadow:0 3px 0 #0b6d86;cursor:pointer;}",
        ".ks-modal .km-btn.pk{background:linear-gradient(180deg,#ffd27a,#ff9c3e);box-shadow:0 3px 0 #a05a12;color:#2a1200;}",
        ".ks-modal .km-btn.ghost{background:rgba(62,230,255,.08);border:1px solid rgba(62,230,255,.38);color:#c8f4ff;box-shadow:none;}",
        ".ks-modal .km-btn:active{transform:translateY(1px);}",
        "@keyframes ksFadeIn{from{opacity:0}to{opacity:1}}",
        "@keyframes ksPop{from{opacity:0;transform:translateY(12px) scale(.93)}to{opacity:1;transform:none}}",
        "@media (max-width:380px){.ks-modal{padding:12px}.ks-modal-card{padding:14px 12px 13px}.ks-modal .km-btn{font-size:11.5px}.special-tabs button .st-txt{font-size:9.5px}}"
      ].join("");
      var st = document.createElement("style");
      st.id = "fcps-special-css";
      st.textContent = css;
      document.head.appendChild(st);
    }

    function tabButtons() { return document.querySelectorAll("#special-tabs [data-tab]"); }
    function panelEl(key) { return key === "pack" ? $("tab-pack") : $(panelIds[key]); }

    function syncTabs() {
      tabButtons().forEach(function (b) {
        var k = b.getAttribute("data-tab");
        if (k === "pack") { b.hidden = false; return; }
        b.hidden = !isActive(k);
        if (b.hidden && ui.activeTab === k) ui.activeTab = "pack";
      });
      tabButtons().forEach(function (b) {
        var k = b.getAttribute("data-tab");
        var on = k === ui.activeTab;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        var p = panelEl(k);
        if (p) p.hidden = !on;
      });
      var drawbar = $("drawbar");
      if (drawbar) drawbar.style.display = ui.activeTab === "pack" ? "" : "none";
    }

    function renderActive() {
      if (ui.activeTab === "luckbag") renderLuckbag();
      else if (ui.activeTab === "heung") renderHeung();
    }

    function switchTab(key) {
      if (key !== "pack" && !isActive(key)) { ui.activeTab = "pack"; syncTabs(); toast("교환 기간이 종료된 스페셜 상점이에요"); return; }
      ui.activeTab = key;
      syncTabs();
      renderActive();
    }

    /* ---------- 렌더: 🧧 복주머니 모아 교환 ---------- */
    function tierRowsHTML(data, group, id) {
      var rows = tierRowsFor(data, group, id);
      return '<div class="ex-rows">' + rows.map(function (r) {
        return '<div class="ex-row"><span>' + esc(r.desc) + '</span><span class="ex-p">' + esc(r.label) + '</span><b>' + fmtBP(r.ev) + '</b></div>';
      }).join("") + '</div>';
    }

    function renderLuckbag() {
      var host = $(panelIds.luckbag);
      if (!host) return;
      var D = data();
      if (!isActive("luckbag")) {
        host.innerHTML = '<div class="sp-head"><h2>🧧 2027 신년 복주머니 모아 교환</h2></div><div class="sp-warn">교환 기간이 종료됐어요 (' + esc(EXCHANGE_END_LABEL) + ') · 기록은 보존됩니다.</div>';
        return;
      }
      var tiers = (D.misc.luckbag && D.misc.luckbag.tiers) || [];
      var html =
        '<div class="sp-head">' +
          '<h2>🧧 2027 신년 복주머니 모아 교환</h2>' +
          '<div class="sp-end">📅 복주머니 판매 ' + esc(EVENT_LABEL) + ' · 모아 교환은 ' + esc(EXCHANGE_END_LABEL) + ' (PC·모바일 게임 상점 상품 잠금상자)</div>' +
          '<div class="sp-asof">확률 공시 2027-01-01 00:05 · 시세 05:53 (fconlab) · 웹상점 복주머니 1개 = 4,900 FC · ' + esc(DISCLAIMER) + '</div>' +
        '</div>' +
        '<div class="sp-sec">' +
          '<div class="sp-sec-h"><h3>복주머니 1개 = 4,900 FC</h3><span class="sp-pill">교환 비율 1 · 5 · 10 · 20 · 30개</span></div>' +
          '<div class="sp-note">웹상점에서 <b>2027 신년 복주머니</b>(4,900 FC)를 사 모아 <b>1개 → 행운의 BP 카드(2.5억~5억)</b>, <b>5개 → 볼록한 복주머니</b>, <b>10개 → 두둑한 복주머니</b>, <b>20개 → 빵빵한 복주머니</b>, <b>30개 → [동일 확률] 초대왕 복주머니</b>로 교환합니다. 한 번에 교환할수록 10만원당 BP 효율이 좋아집니다(복주머니 30개 11.9억 · 10개 11.8억 · 5개 11.2억).</div>' +
        '</div>';
      tiers.forEach(function (t) {
        var ex = exchangeExpectation(D, "luckbag", t.id);
        var hot = t.id === "bag30";
        html +=
          '<div class="sp-sec tier' + (hot ? ' hot' : '') + '" data-tier="' + esc(t.id) + '">' +
            '<div class="sp-sec-h"><h3>' + (hot ? '👑 ' : '🧧 ') + '복주머니 ' + t.need + '개 → ' + esc(t.name) + '</h3>' +
              '<span class="sp-pill' + (hot ? ' gold' : '') + '">평균 ' + fmtBP(t.avgNet) + ' BP' + (hot ? ' · 추천' : '') + '</span></div>' +
            tierRowsHTML(D, "luckbag", t.id) +
            '<div class="ex-ev">기대 시세 <b>' + fmtBP(ex.gross) + ' BP</b> (수수료 전) · 수수료 30% 차감 <b>' + fmtBP(ex.net) + ' BP</b> · 필요 복주머니 ' + t.need + '개 (' + fmtNum(t.need * 4900) + ' FC 상당)</div>' +
            '<div class="sp-btns"><button class="sp-btn' + (hot ? ' pk' : '') + '" type="button" data-action="exchange" data-group="luckbag" data-id="' + esc(t.id) + '">' + t.need + '개 교환 시뮬 돌리기</button></div>' +
          '</div>';
      });
      var log = ui.state.luckbag.log;
      html +=
        '<div class="sp-sec">' +
          '<div class="sp-sec-h"><h3>📜 최근 교환 기록</h3><span class="sp-pill">' + log.length + '건</span></div>' +
          (log.length ? '<div class="sp-log">' + log.slice(0, 8).map(function (r) {
            return '<div class="sp-log-row"><span class="sl-l">' + esc(r.title) + '</span><b>' + fmtBP(r.total) + ' BP</b></div>';
          }).join("") + '</div>' : '<div class="sp-empty">아직 교환 기록이 없어요 — 위에서 교환할 복주머니 묶음을 골라 보세요.</div>') +
        '</div>' +
        '<div class="sp-note">공시 출처: ' + esc(SOURCES.luckbag) + ' · 교환 결과는 실제 게임 지급과 무관한 팬 시뮬레이션입니다.</div>';
      host.innerHTML = html;
    }

    /* ---------- 렌더: 🌰 흥부 박씨 ---------- */
    function renderHeung() {
      var host = $(panelIds.heung);
      if (!host) return;
      var D = data();
      if (!isActive("heung")) {
        host.innerHTML = '<div class="sp-head"><h2>🌰 2027 흥부 박씨 교환</h2></div><div class="sp-warn">교환 기간이 종료됐어요 (' + esc(EXCHANGE_END_LABEL) + ') · 기록은 보존됩니다.</div>';
        return;
      }
      var exch = (D.misc.heung2701 && D.misc.heung2701.exchange) || [];
      var html =
        '<div class="sp-head">' +
          '<h2>🌰 2027 흥부 박씨 교환</h2>' +
          '<div class="sp-end">📅 ' + esc(EXCHANGE_END_LABEL) + ' 교환 가능 · 박씨는 [박씨 2개 = 대박] 2027 새해맞이 흥부네 하우스에서 50% 확률로 획득</div>' +
          '<div class="sp-asof">확률 공시 2027-01-01 00:05 · 시세 05:53 (fconlab) · ' + esc(DISCLAIMER) + '</div>' +
        '</div>' +
        '<div class="sp-sec">' +
          '<div class="sp-sec-h"><h3>[27.1] 제비가 물어다준 박씨</h3><span class="sp-pill">교환 재화</span></div>' +
          '<div class="sp-note">2027 새해맞이 흥부네 하우스(1,900 FC · X3 5,500 FC)를 열면 <b>50% 확률</b>로 박씨 1개가 나옵니다. 박씨 <b>1개는 BP 카드 8300만</b>, <b>2개를 모으면 [박씨 2개] 흥부의 대박</b>으로 바꿀 수 있습니다(박씨 값은 기대값 계산에서 제외 — 피온랩 기준과 동일).</div>' +
        '</div>';
      exch.forEach(function (ex) {
        var ev = exchangeExpectation(D, "heung", ex.id);
        html +=
          '<div class="sp-sec tier" data-tier="' + esc(ex.id) + '">' +
            '<div class="sp-sec-h"><h3>' + (ex.need === 1 ? '🌰 ' : '🌰🌰 ') + '박씨 ' + ex.need + '개 → ' + esc(ex.name.replace(/^\[27\.1\]\[박씨 2개\]\s*/, "[박씨 2개] ")) + '</h3>' +
              '<span class="sp-pill' + (ex.need === 2 ? ' gold' : '') + '">평균 ' + fmtBP(ev.net) + ' BP</span></div>' +
            tierRowsHTML(D, "heung", ex.id) +
            '<div class="ex-ev">기대 시세 <b>' + fmtBP(ev.gross) + ' BP</b> (수수료 전) · 수수료 30% 차감 <b>' + fmtBP(ev.net) + ' BP</b></div>' +
            '<div class="sp-btns"><button class="sp-btn' + (ex.need === 2 ? ' pk' : ' gr') + '" type="button" data-action="exchange" data-group="heung" data-id="' + esc(ex.id) + '">박씨 ' + ex.need + '개 교환 시뮬 돌리기</button></div>' +
          '</div>';
      });
      var big = exch[1];
      if (big && big.rows) {
        var hrows = D.misc.heung2701.rows || [];
        html +=
          '<div class="sp-sec">' +
            '<div class="sp-sec-h"><h3>🥒 2027 새해맞이 흥부네 하우스 구성 확률</h3><span class="sp-pill">1개입 기준</span></div>' +
            '<div class="ex-rows">' + hrows.map(function (r) {
              return '<div class="ex-row"><span>' + esc(r.desc) + '</span><span class="ex-p">' + esc(r.label) + '</span></div>';
            }).join("") + '</div>' +
          '</div>';
      }
      var log = ui.state.heung.log;
      html +=
        '<div class="sp-sec">' +
          '<div class="sp-sec-h"><h3>📜 최근 교환 기록</h3><span class="sp-pill">' + log.length + '건</span></div>' +
          (log.length ? '<div class="sp-log">' + log.slice(0, 8).map(function (r) {
            return '<div class="sp-log-row"><span class="sl-l">' + esc(r.title) + '</span><b>' + fmtBP(r.total) + ' BP</b></div>';
          }).join("") + '</div>' : '<div class="sp-empty">아직 교환 기록이 없어요 — 박씨 1개·2개 교환을 눌러 보세요.</div>') +
        '</div>' +
        '<div class="sp-note">공시 출처: ' + esc(SOURCES.heung) + ' · 교환 결과는 실제 게임 지급과 무관한 팬 시뮬레이션입니다.</div>';
      host.innerHTML = html;
    }

    /* ---------- 교환 결과 모달 (화면 정중앙 고정) ---------- */
    function resultRowHTML(c) {
      if (c.kind === "player") {
        var init = String(c.name || "?").slice(0, 1);
        var face = c.spid ? '<img src="' + esc((data().meta && data().meta.imgBase || "https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/") + "playersAction/p" + c.spid + ".png") + '" data-step="0" data-spid="' + esc(c.spid) + '" data-pid="' + esc(c.pid || "") + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : "";
        var badge = c.seasonImg ? '<img src="' + esc(c.seasonImg) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">' : '';
        var meta = [c.seasonLabel, c.lv, "OVR " + c.ovr, c.pos, c.pay ? "급여 " + c.pay : "", c.probLabel ? "확률 " + c.probLabel : ""].filter(Boolean).join(" · ");
        return '<div class="ex-res-card p">' +
          '<span class="ex-face">' + esc(init) + face + '</span>' +
          '<span class="ex-info"><span class="ex-name2">' + badge + esc(c.name) + '</span><span class="ex-meta">' + esc(meta) + '</span></span>' +
          '<span class="ex-val">' + fmtBP(c.price) + '</span>' +
        '</div>';
      }
      return '<div class="ex-res-card b">' +
        '<span class="ex-face">💵</span>' +
        '<span class="ex-info"><span class="ex-name2">' + esc(c.name) + '</span><span class="ex-meta">BP 카드 · 즉시 입금 · 수수료 0%</span></span>' +
        '<span class="ex-val">' + esc(c.amountText || fmtBpAmount(c.value)) + '</span>' +
      '</div>';
    }

    function renderModal() {
      var md = ui.modalEl;
      if (!md) return;
      var res = ui.lastResult;
      if (!res) { md.hidden = true; md.innerHTML = ""; return; }
      var net = res.player * (1 - FEE_REF) + (res.total - res.player);
      var groupLabel = res.group === "luckbag" ? "복주머니 " + res.need + "개 교환" : "박씨 " + res.need + "개 교환";
      var againCls = res.group === "luckbag" ? "pk" : "pk";
      md.innerHTML =
        '<div class="ks-modal-card" role="document">' +
          '<h3>' + (res.group === "luckbag" ? "🧧 " : "🌰 ") + esc(res.name.replace(/^\[27\.1\]\[박씨 2개\]\s*/, "[박씨 2개] ")) + '</h3>' +
          '<p class="km-sub">' + esc(groupLabel) + ' 결과 · <b>' + res.cards.length + '장</b></p>' +
          '<div class="km-results">' + res.cards.map(resultRowHTML).join("") + '</div>' +
          '<div class="km-sum">시세 합계 <b>' + fmtBP(res.total) + ' BP</b> · 수수료 30% 차감 <b>' + fmtBP(net) + ' BP</b></div>' +
          '<div class="km-actions">' +
            '<button class="km-btn ' + againCls + '" type="button" data-maction="again">🔄 다시 교환</button>' +
            '<button class="km-btn ghost" type="button" data-maction="close">닫기</button>' +
          '</div>' +
        '</div>';
      md.hidden = false;
      /* 얼굴 사진 폴백: playersAction → players/{spid} → players/{pid} */
      var imgs = md.querySelectorAll(".ex-face img");
      for (var i = 0; i < imgs.length; i++) {
        imgs[i].addEventListener("error", function () {
          var step = Number(this.getAttribute("data-step") || 0);
          var base = (data().meta && data().meta.imgBase) || "https://fco.dn.nexoncdn.co.kr/live/externalAssets/common/";
          var spid = this.getAttribute("data-spid"), pid = this.getAttribute("data-pid");
          if (step === 0) { this.setAttribute("data-step", "1"); this.src = base + "players/p" + spid + ".png"; }
          else if (step === 1 && pid) { this.setAttribute("data-step", "2"); this.src = base + "players/p" + pid + ".png"; }
          else { this.style.display = "none"; }
        });
      }
    }

    function doExchange(group, id) {
      var D = data();
      var res = openExchange(D, group, id);
      if (!res) { toast("없는 교환 상품이에요"); return; }
      ui.lastResult = res;
      ui.modalGroup = group; ui.modalId = id;
      var best = res.cards.slice().sort(function (a, b) { return (b.value || 0) - (a.value || 0); })[0];
      var entry = {
        at: Date.now(), id: id, name: res.name, need: res.need, total: res.total,
        title: (group === "luckbag" ? "복주머니 " + res.need + "개 → " : "박씨 " + res.need + "개 → ") + res.name.replace(/^\[27\.1\]\[박씨 2개\]\s*/, "") + (best ? " · " + best.name : "")
      };
      ui.state[group].log.unshift(entry);
      ui.state[group].log = ui.state[group].log.slice(0, 12);
      saveSpecial();
      renderActive();
      renderModal();
    }

    function closeModal() {
      ui.modalEl.hidden = true;
      ui.lastResult = null;
      ui.modalGroup = null; ui.modalId = null;
      renderModal();
    }

    function handlePanelClick(ev) {
      var b = ev.target.closest("[data-action]");
      if (!b) return;
      var action = b.getAttribute("data-action");
      if (action === "exchange") {
        sfx();
        doExchange(b.getAttribute("data-group"), b.getAttribute("data-id"));
      }
    }

    function handleModalClick(ev) {
      var m = ev.target.closest("[data-maction]");
      if (m) {
        var act = m.getAttribute("data-maction");
        if (act === "close") { sfx(); closeModal(); }
        else if (act === "again" && ui.modalGroup && ui.modalId) { sfx(); doExchange(ui.modalGroup, ui.modalId); }
        return;
      }
      if (ev.target === ui.modalEl) { sfx(); closeModal(); }
    }

    ui.init = function (opts) {
      if (ui.inited) return;
      ui.inited = true;
      ui.opts = opts || {};
      injectCSS();
      ui.state = loadSpecial();
      var lbHost = $(panelIds.luckbag);
      var hgHost = $(panelIds.heung);
      var tabs = $("special-tabs");
      if (tabs) {
        tabs.addEventListener("click", function (ev) {
          var b = ev.target.closest("[data-tab]");
          if (!b || b.hidden) return;
          sfx();
          switchTab(b.getAttribute("data-tab"));
        });
      }
      if (lbHost) lbHost.addEventListener("click", handlePanelClick);
      if (hgHost) hgHost.addEventListener("click", handlePanelClick);
      if (!ui.modalEl) {
        var md = document.createElement("div");
        md.className = "ks-modal";
        md.id = "fcps-ex-modal";
        md.hidden = true;
        md.setAttribute("role", "dialog");
        md.setAttribute("aria-modal", "true");
        md.setAttribute("aria-label", "교환 결과");
        md.addEventListener("click", handleModalClick);
        document.body.appendChild(md);
        ui.modalEl = md;
      }
      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && ui.modalEl && !ui.modalEl.hidden) closeModal();
      });
      syncTabs();
      setInterval(function () {
        var before = ui.activeTab;
        syncTabs();
        if (before !== ui.activeTab) renderActive();
        else if (before === "luckbag") renderLuckbag();
        else if (before === "heung") renderHeung();
      }, 60000);
    };

    ui.render = function () { renderActive(); syncTabs(); };
    ui.openTab = switchTab;
    ui.doExchange = doExchange;
    ui.closeModal = closeModal;
    ui._stateKey = STATE_KEY;
    return ui;
  }

  var api = {
    AS_OF: AS_OF, EVENT_START: EVENT_START, EVENT_END: EVENT_END, EVENT_LABEL: EVENT_LABEL,
    EXCHANGE_END: EXCHANGE_END, EXCHANGE_END_LABEL: EXCHANGE_END_LABEL, DISCLAIMER: DISCLAIMER, SOURCES: SOURCES,
    isActive: isActive, findTier: findTier, drawWeighted: drawWeighted, drawPool: drawPool,
    rollBpRange: rollBpRange, openExchange: openExchange, exchangeExpectation: exchangeExpectation,
    tierRowsFor: tierRowsFor, makeFullState: makeFullState, createUI: createUI, ovrAt: ovrAt, fmtBpAmount: fmtBpAmount,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FCPSSpecial = api;
})(typeof window !== "undefined" ? window : globalThis);
