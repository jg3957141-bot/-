/* ==========================================================================
   FC 카드팩 시뮬레이터 — v8 스페셜 모드 3종 (데이터 + 로직 + UI)
   1) 🔑 DERBY 프리미엄 열쇠 상점
   2) 🎰 루돌프의 비밀 상점 — 49칸 스페셜 뽑기판
   3) 🎯 [DR 11강 기회] 행운의 15칸 뽑기
   - 비공식 팬 시뮬레이터 · 2026-12-23 기준 · 실제 결제/외부 연동 없음
   - 순수 로직은 Node/QuickJS 테스트에서도 사용할 수 있도록 분리
   ========================================================================== */
(function (root) {
  "use strict";

  var SALE_ENDS = {
    keyshop: "2026-12-30T23:59:00+09:00",
    rudolph: "2026-12-30T23:59:00+09:00",
    lucky15: "2026-12-31T00:00:00+09:00"
  };
  var SALE_LABELS = {
    keyshop: "~ 2026.12.30(수) 23:59 KST",
    rudolph: "~ 2026.12.30(수) 23:59 KST",
    lucky15: "~ 2026.12.31(목) 00:00 KST"
  };
  var SOURCES = {
    keyshop: "fconlab.com/p/261126-premiumkeybox · fcdetox.com/keyshop · fc-rank.com/shop-value/special/keys",
    rudolph: "fconlab.com/p/261203-theonlysss",
    lucky15: "fconlab.com/items/25823"
  };
  var AS_OF = "2026-12-23";
  var DISCLAIMER = "비공식 팬 시뮬레이터 · " + AS_OF + " 기준 · 실제 결제/외부 연동 없음";

  /* ======================================================================
     1) 🔑 DERBY 프리미엄 열쇠 상점
     ====================================================================== */
  var KEY_BOXES = [
    { id: "special1", name: "[특별할인] 열쇠 상자", short: "특별할인 1개", fc: 1590, origFc: 1750, boxes: 1, limit: 2, tag: "계정당 2회" },
    { id: "box4", name: "열쇠 상자 ×4", short: "×4 묶음", fc: 7000, boxes: 4, tag: "4개 묶음" },
    { id: "box9", name: "[상시할인] 열쇠 상자 ×9", short: "×9 상시할인", fc: 14900, origFc: 15750, boxes: 9, tag: "9개 묶음" }
  ];
  var KEY_TIERS = [
    { key: "legendary", name: "레전더리", keys: 800, pct: 0.02, label: "0.02%" },
    { key: "epic", name: "에픽", keys: 20, pct: 2.50, label: "2.50%" },
    { key: "rare", name: "레어", keys: 3, pct: 50.00, label: "50.00%" },
    { key: "normal", name: "노멀", keys: 1, pct: 47.48, label: "47.48%" }
  ];
  var KEY_AVG = 2.63; // 0.02%*800 + 2.5%*20 + 50%*3 + 47.48%*1 = 2.6348
  var GAUGE_MAX = 10;
  var KEY_MULT_SEQ = [2, 3, 2, 3, 2, 3, 2, 5];
  var KEY_COPIER = { baseRate: 0.018, min: 1.1, max: 4.0 };

  /* 실제 기대 BP: 피온랩 / FC-RANK 2026-12-23 기준 (수수료 전 시세 기반) */
  var KEY_EXCHANGES = [
    {
      id: "premium_double", cost: 800, kind: "double",
      name: "프리미엄 더블 드로우", short: "800열쇠 · 프리미엄 더블 드로우",
      desc: "4종 보상을 2회 추첨해 1개 선택 · 선택 전 열쇠 복사기(1.1~4배) 1회",
      rewards: [
        { id: "pd1", name: "[1등급] ICON TM, DR Top 25 3%", pct: 3, ev: 1237.8 },
        { id: "pd2", name: "ICON TM Top 30 20%", pct: 20, ev: 861.2 },
        { id: "pd3", name: "DR 11강 Top 9 + 26UP 포함 8~11강팩 21.3%", pct: 21.3, ev: 558.7 },
        { id: "pd4", name: "26UP 포함 11강 Top 23 + 26KB 11강 Top 10 55.7%", pct: 55.7, ev: 467.7 }
      ],
      refEv: 675.8
    },
    {
      id: "premium_second", cost: 360, kind: "second",
      name: "프리미엄 세컨드 찬스", short: "360열쇠 · 프리미엄 세컨드 찬스",
      desc: "C(BP 카드) 당첨 시 [그대로 / 치얼업(2회) / +90열쇠 업그레이드] 선택",
      rewards: [
        { id: "psA", name: "800열쇠 상자 보상 3%", pct: 3, ev: 467.7, slot: "A" },
        { id: "psB", name: "프리미엄 선수팩 상자 67%", pct: 67, ev: 256.6, slot: "B" },
        { id: "psC", name: "행운의 BP 카드 75억~150억 30%", pct: 30, ev: 79.9, slot: "C", bpMin: 75, bpMax: 150 }
      ],
      upgradeCost: 90, refEv: 219.9
    },
    {
      id: "double120", cost: 120, kind: "double",
      name: "더블 드로우", short: "120열쇠 · 더블 드로우",
      desc: "4종 보상을 2회 추첨해 1개 선택 · 선택 전 열쇠 복사기(1.1~4배) 1회",
      rewards: [
        { id: "d1", name: "1등급 ICON TM, DR 포함 Top 220 3%", pct: 3, ev: 115.2 },
        { id: "d2", name: "DR 11강 Top 20 + 멀티클래스 8~11강팩 3.2%", pct: 3.2, ev: 108 },
        { id: "d3", name: "DR 8~10강 Top 16 + 멀티클래스 8~11강팩 37.3%", pct: 37.3, ev: 63.8 },
        { id: "d4", name: "26KB 포함 Top Price 35 56.5%", pct: 56.5, ev: 51.8 }
      ],
      refEv: 65.7
    },
    {
      id: "second60", cost: 60, kind: "second",
      name: "세컨드 찬스", short: "60열쇠 · 세컨드 찬스",
      desc: "C(BP 카드) 당첨 시 [그대로 / 치얼업(2회) / +15열쇠 업그레이드] 선택",
      rewards: [
        { id: "s60A", name: "120열쇠 상자 보상 3%", pct: 3, ev: 51.8, slot: "A" },
        { id: "s60B", name: "선수팩 상자 67%", pct: 67, ev: 36.7, slot: "B" },
        { id: "s60C", name: "행운의 BP 카드 12억~24억 30%", pct: 30, ev: 12.8, slot: "C", bpMin: 12, bpMax: 24 }
      ],
      upgradeCost: 15, refEv: 31.5
    },
    {
      id: "basic20", cost: 20, kind: "second",
      name: "베이직 세컨드 찬스", short: "20열쇠 · 베이직 세컨드 찬스",
      desc: "C(BP 카드) 당첨 시 [그대로 / 치얼업(2회) / +5열쇠 업그레이드] 선택",
      rewards: [
        { id: "b20A", name: "75열쇠 상자 보상 3%", pct: 3, ev: 36.2, slot: "A" },
        { id: "b20B", name: "베이직 선수팩 상자 67%", pct: 67, ev: 10.9, slot: "B" },
        { id: "b20C", name: "행운의 BP 카드 3.5억~7억 30%", pct: 30, ev: 3.7, slot: "C", bpMin: 3.5, bpMax: 7 }
      ],
      upgradeCost: 5, refEv: 9.9
    },
    {
      id: "basic1", cost: 1, kind: "simple",
      name: "선수팩 or BP 상자", short: "1열쇠 · 선수팩 or BP 상자",
      desc: "즉시 보상 지급",
      rewards: [
        { id: "o1", name: "SPT 포함 Top Price 350 (1~8강, 115+) 40%", pct: 40, ev: 0.2314 },
        { id: "o2", name: "DR·26KB 포함 Top Price 120 (1~6강, 119+) 20%", pct: 20, ev: 0.2027 },
        { id: "o3", name: "행운의 BP 카드 400만~1,200만 40%", pct: 40, ev: 0.08, bpMin: 0.04, bpMax: 0.12 }
      ],
      refEv: 0.1651
    }
  ];

  function makeKeyshopState() {
    return {
      fcUsed: 0, boxesBought: 0, boxesOpened: 0,
      boxQueue: 0, keys: 0, keysEarned: 0, keysSpent: 0, bpEarned: 0,
      specialBought: 0, gauge: 0, boostIdx: 0,
      cheerUsed: 0,
      pendingDouble: null, pendingSecond: null,
      log: [], exLog: []
    };
  }

  function drawKeyTier(rnd) {
    var r = (rnd || Math.random)() * 100;
    var acc = 0;
    for (var i = 0; i < KEY_TIERS.length; i++) {
      acc += KEY_TIERS[i].pct;
      if (r <= acc) return KEY_TIERS[i];
    }
    return KEY_TIERS[KEY_TIERS.length - 1];
  }

  function buyKeyBox(ks, boxId) {
    var def = null;
    for (var i = 0; i < KEY_BOXES.length; i++) if (KEY_BOXES[i].id === boxId) def = KEY_BOXES[i];
    if (!def) return { ok: false, msg: "없는 상품" };
    if (def.limit && ks.specialBought >= def.limit) {
      return { ok: false, msg: "특별할인 상자 계정당 2회 제한을 모두 사용했어요" };
    }
    ks.fcUsed += def.fc;
    ks.boxQueue += def.boxes;
    ks.boxesBought += def.boxes;
    if (def.limit) ks.specialBought += 1;
    return { ok: true, def: def };
  }

  /* 상자 1개 개봉 — 게이지 10칸 충전 → 다음 상자에 X2→X3→X2→X3→X2→X3→X2→X5 순환 적용 */
  function openKeyBox(ks, rnd) {
    if (ks.boxQueue <= 0) return null;
    ks.boxQueue -= 1;
    ks.boxesOpened += 1;
    var boosted = ks.gauge >= GAUGE_MAX;
    var mult = 1;
    if (boosted) {
      mult = KEY_MULT_SEQ[ks.boostIdx % KEY_MULT_SEQ.length];
      ks.boostIdx = (ks.boostIdx + 1) % KEY_MULT_SEQ.length;
    }
    var tier = drawKeyTier(rnd);
    var added = tier.keys * mult;
    ks.keys += added;
    ks.keysEarned += added;
    if (boosted) {
      ks.gauge = tier.key === "normal" ? 4 : 1;
    } else {
      ks.gauge = Math.min(GAUGE_MAX, ks.gauge + 1);
    }
    var res = {
      tierKey: tier.key, tierName: tier.name, baseKeys: tier.keys, pct: tier.label,
      boosted: boosted, mult: mult, added: added, gaugeAfter: ks.gauge
    };
    ks.log.unshift(res);
    if (ks.log.length > 30) ks.log.length = 30;
    return res;
  }

  function openKeyBoxes(ks, count, rnd) {
    var n = Math.max(0, Math.min(Number(count) || 0, ks.boxQueue, 150));
    var out = [];
    for (var i = 0; i < n; i++) {
      var r = openKeyBox(ks, rnd);
      if (!r) break;
      out.push(r);
    }
    return out;
  }

  function findExchange(id) {
    for (var i = 0; i < KEY_EXCHANGES.length; i++) if (KEY_EXCHANGES[i].id === id) return KEY_EXCHANGES[i];
    return null;
  }

  function weightedReward(rows, rnd) {
    var r = (rnd || Math.random)() * 100;
    var acc = 0;
    for (var i = 0; i < rows.length; i++) {
      acc += rows[i].pct;
      if (r <= acc) return rows[i];
    }
    return rows[rows.length - 1];
  }

  function rollBpRange(row, rnd) {
    if (!row || row.bpMin == null) return row ? row.ev : 0;
    return row.bpMin + (row.bpMax - row.bpMin) * (rnd || Math.random)();
  }

  function expectedSingle(rows) {
    var s = 0;
    for (var i = 0; i < rows.length; i++) s += rows[i].pct / 100 * rows[i].ev;
    return s;
  }
  /* 더블 드로우: 2회 뽑아 기대 BP가 높은 쪽을 고를 때의 기댓값 */
  function expectedDoubleBest(rows) {
    var sorted = rows.slice().sort(function (a, b) { return a.ev - b.ev; });
    var acc = 0, prevF = 0, ev = 0;
    for (var i = 0; i < sorted.length; i++) {
      acc += sorted[i].pct / 100;
      var f2 = acc * acc;
      ev += (f2 - prevF) * sorted[i].ev;
      prevF = f2;
    }
    return ev;
  }

  function finalizeExchange(ks, ex, label, reward, bp, extra) {
    ks.bpEarned += bp;
    var entry = { exId: ex.id, exName: ex.name, rewardName: label, bp: bp };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) entry[k] = extra[k];
    ks.exLog.unshift(entry);
    if (ks.exLog.length > 30) ks.exLog.length = 30;
    return entry;
  }

  /* 열쇠 교환 시작 */
  function startKeyExchange(ks, exId, rnd) {
    var ex = findExchange(exId);
    if (!ex) return { ok: false, msg: "없는 교환 상자" };
    if (ks.pendingDouble || ks.pendingSecond) return { ok: false, msg: "먼저 진행 중인 선택을 완료해 주세요" };
    if (ks.keys < ex.cost) return { ok: false, msg: "열쇠가 부족해요 (" + ex.cost + "개 필요)" };
    ks.keys -= ex.cost;
    ks.keysSpent += ex.cost;

    if (ex.kind === "simple") {
      var row = weightedReward(ex.rewards, rnd);
      var bp = rollBpRange(row, rnd);
      var e = finalizeExchange(ks, ex, row.name, row, bp, { expected: row.ev });
      return { ok: true, done: true, result: e };
    }
    if (ex.kind === "double") {
      var a = weightedReward(ex.rewards, rnd);
      var b = weightedReward(ex.rewards, rnd);
      ks.pendingDouble = {
        exId: ex.id, cost: ex.cost, options: [a.id, b.id], copierUsed: false, copierRefund: 0
      };
      return { ok: true, pending: "double", options: [a, b] };
    }
    /* second chance */
    var pick = weightedReward(ex.rewards, rnd);
    if (pick.slot === "C") {
      var baseBp = rollBpRange(pick, rnd);
      ks.pendingSecond = { exId: ex.id, rowId: pick.id, baseBp: baseBp, extraCost: ex.upgradeCost };
      return { ok: true, pending: "second", row: pick, baseBp: baseBp };
    }
    var sbp = pick.ev;
    var se = finalizeExchange(ks, ex, pick.name, pick, sbp, { expected: pick.ev, slot: pick.slot });
    return { ok: true, done: true, result: se };
  }

  /* 더블 드로우 — 열쇠 복사기 1회(1.1~4배, 사용 열쇠의 1.8% × 배율 환급, 800 기준 기대 약 37개) */
  function useKeyCopier(ks, rnd) {
    var pd = ks.pendingDouble;
    if (!pd) return { ok: false, msg: "더블 드로우 대기 중이 아니에요" };
    if (pd.copierUsed) return { ok: false, msg: "열쇠 복사기는 이번 교환에 이미 사용했어요" };
    var r = rnd || Math.random;
    var mult = Math.round((KEY_COPIER.min + (KEY_COPIER.max - KEY_COPIER.min) * r()) * 10) / 10;
    var refund = Math.max(1, Math.round(pd.cost * KEY_COPIER.baseRate * mult));
    pd.copierUsed = true;
    pd.copierMult = mult;
    pd.copierRefund = refund;
    ks.keys += refund;
    ks.keysEarned += refund;
    return { ok: true, mult: mult, refund: refund };
  }

  function chooseDoubleReward(ks, index) {
    var pd = ks.pendingDouble;
    if (!pd) return { ok: false, msg: "대기 중인 더블 드로우가 없어요" };
    if (index !== 0 && index !== 1) return { ok: false, msg: "보상을 선택해 주세요" };
    var ex = findExchange(pd.exId);
    var rid = pd.options[index];
    var row = null;
    for (var i = 0; i < ex.rewards.length; i++) if (ex.rewards[i].id === rid) row = ex.rewards[i];
    var bp = row.ev;
    var extra = { expected: row.ev, copierMult: pd.copierMult || 0, copierRefund: pd.copierRefund || 0 };
    ks.pendingDouble = null;
    var e = finalizeExchange(ks, ex, row.name, row, bp, extra);
    return { ok: true, result: e };
  }

  function resolveSecondChoice(ks, choice, rnd) {
    var ps = ks.pendingSecond;
    if (!ps) return { ok: false, msg: "대기 중인 세컨드 찬스가 없어요" };
    var ex = findExchange(ps.exId);
    var rows = ex.rewards;
    var crow = null, brow = null;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].id === ps.rowId) crow = rows[i];
      if (rows[i].slot === "B") brow = rows[i];
    }
    if (choice === "keep") {
      ks.pendingSecond = null;
      var e1 = finalizeExchange(ks, ex, crow.name + " (그대로)", crow, ps.baseBp, { expected: crow.ev });
      return { ok: true, result: e1 };
    }
    if (choice === "cheer") {
      if (ks.cheerUsed >= 2) return { ok: false, msg: "치얼업은 계정당 2회까지 사용할 수 있어요" };
      ks.cheerUsed += 1;
      var r = rnd || Math.random;
      var b1 = rollBpRange(crow, r), b2 = rollBpRange(crow, r);
      var best = Math.max(b1, b2);
      ks.pendingSecond = null;
      var e2 = finalizeExchange(ks, ex, crow.name + " (치얼업 ×2회 한정)", crow, best, { expected: crow.ev, cheerUsed: ks.cheerUsed });
      return { ok: true, result: e2 };
    }
    if (choice === "upgrade") {
      var extra = ex.upgradeCost;
      if (ks.keys < extra) return { ok: false, msg: "업그레이드에 열쇠가 " + extra + "개 더 필요해요" };
      ks.keys -= extra;
      ks.keysSpent += extra;
      ks.pendingSecond = null;
      var e3 = finalizeExchange(ks, ex, brow.name + " (열쇠 +" + extra + " 업그레이드)", brow, brow.ev, { expected: brow.ev, upgradeKeys: extra });
      return { ok: true, result: e3 };
    }
    return { ok: false, msg: "알 수 없는 선택" };
  }

  /* ======================================================================
     2) 🎰 루돌프의 비밀 상점 — 49칸 스페셜 뽑기판
     ====================================================================== */
  var RUDOLPH_COUNTS = { SSS: 1, SS: 2, S: 6, A: 10, B: 30 };
  var RUDOLPH_TIERS = [
    { grade: "SSS", label: "SSS", coins: 15, cls: "sss" },
    { grade: "SS", label: "SS", coins: 5, cls: "ss" },
    { grade: "S", label: "S", coins: 3, cls: "s" },
    { grade: "A", label: "A", coins: 2, cls: "a" },
    { grade: "B", label: "B", coins: 1, cls: "b" }
  ];
  var RUDOLPH_REWARDS = {
    r_sss_box: { id: "r_sss_box", grade: "SSS", name: "[DR 11강 기회] 상자", ev: 45, kind: "box", icon: "🎁" },
    r_ss_box: { id: "r_ss_box", grade: "SS", name: "SS [DR 10강 기회] 상자", ev: 18, kind: "box", icon: "🎁" },
    r_s_box: { id: "r_s_box", grade: "S", name: "[DR 10강 기회] 상자", ev: 9, kind: "box", icon: "🎁" },
    r_s_bp: { id: "r_s_bp", grade: "S", name: "행운의 BP 카드 (1.5억~3억)", ev: 2.25, kind: "bp", min: 1.5, max: 3, icon: "💵" },
    r_a_box: { id: "r_a_box", grade: "A", name: "[DR 9강 기회] 상자", ev: 4.5, kind: "box", icon: "🎁" },
    r_a_bp: { id: "r_a_bp", grade: "A", name: "행운의 BP 카드 (1억~2억)", ev: 1.5, kind: "bp", min: 1, max: 2, icon: "💵" },
    r_b_bp: { id: "r_b_bp", grade: "B", name: "행운의 BP 카드 (5,000만~1억)", ev: 0.75, kind: "bp", min: 0.5, max: 1, icon: "💵" }
  };
  var RUDOLPH_TICKETS = [
    { id: "t1", name: "참여권 1장", tickets: 1, fc: 1900 },
    { id: "t8", name: "참여권 8장 묶음", tickets: 8, fc: 14900 }
  ];

  function shuffle(arr, rnd) {
    var r = rnd || Math.random;
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function createRudolphBoard(rnd) {
    var cells = [];
    function add(n, g, itemId) { for (var i = 0; i < n; i++) cells.push({ g: g, itemId: itemId, opened: false }); }
    add(1, "SSS", "r_sss_box");
    add(2, "SS", "r_ss_box");
    add(3, "S", "r_s_box");
    add(3, "S", "r_s_bp");
    add(5, "A", "r_a_box");
    add(5, "A", "r_a_bp");
    add(30, "B", "r_b_bp");
    return shuffle(cells, rnd);
  }

  function makeRudolphState(rnd) {
    return {
      board: createRudolphBoard(rnd), tickets: 2, coins: 0,
      participations: 0, fcUsed: 0, bpEarned: 0, ticketsBought: 0,
      pendingCell: null, pendingLucky: null,
      itemsLog: [], resetCount: 0, lastBonus: false
    };
  }

  function rudolphTier(grade) {
    for (var i = 0; i < RUDOLPH_TIERS.length; i++) if (RUDOLPH_TIERS[i].grade === grade) return RUDOLPH_TIERS[i];
    return RUDOLPH_TIERS[RUDOLPH_TIERS.length - 1];
  }

  function buyRudolphTickets(rs, id) {
    var def = null;
    for (var i = 0; i < RUDOLPH_TICKETS.length; i++) if (RUDOLPH_TICKETS[i].id === id) def = RUDOLPH_TICKETS[i];
    if (!def) return { ok: false, msg: "없는 참여권 상품" };
    rs.tickets += def.tickets;
    rs.ticketsBought += def.tickets;
    rs.fcUsed += def.fc;
    return { ok: true, def: def };
  }

  function rudolphRemaining(rs) {
    var out = { SSS: 0, SS: 0, S: 0, A: 0, B: 0, total: 0 };
    for (var i = 0; i < rs.board.length; i++) {
      if (!rs.board[i].opened) { out[rs.board[i].g] += 1; out.total += 1; }
    }
    return out;
  }

  function openedRudolphCount(rs) {
    var n = 0;
    for (var i = 0; i < rs.board.length; i++) if (rs.board[i].opened) n++;
    return n;
  }

  /* opt: { free: true } for 무료 시뮬, default uses ticket */
  function openRudolphCell(rs, index, opt, rnd) {
    opt = opt || {};
    if (!Number.isInteger(index) || index < 0 || index >= 49) return { ok: false, msg: "잘못된 칸" };
    if (rs.pendingCell) return { ok: false, msg: "먼저 열린 칸의 보상을 선택해 주세요" };
    if (rs.pendingLucky) return { ok: false, msg: "먼저 럭키 7 보상을 선택해 주세요" };
    if (rs.board[index].opened) return { ok: false, msg: "이미 열린 칸이에요" };
    if (!opt.free) {
      if (rs.tickets <= 0) return { ok: false, msg: "참여권이 부족해요 — 참여권을 구매하거나 무료 시뮬로 열어 보세요" };
      rs.tickets -= 1;
    }
    var cell = rs.board[index];
    cell.opened = true;
    rs.participations += 1;
    rs.pendingCell = { index: index, g: cell.g, itemId: cell.itemId };
    var lucky = false;
    if (rs.participations % 7 === 0) {
      rs.pendingLucky = { at: rs.participations, stage: "choose" };
      lucky = true;
    }
    var bonus = false;
    if (openedRudolphCount(rs) === 49) {
      rs.tickets += 1;
      bonus = true;
      rs.lastBonus = true;
    }
    var _ = rnd; // rnd reserved for UI shake determinism
    return { ok: true, index: index, grade: cell.g, itemId: cell.itemId, lucky7: lucky, bonusTicket: bonus };
  }

  function resolveRudolphCell(rs, choice, rnd) {
    var pc = rs.pendingCell;
    if (!pc) return { ok: false, msg: "선택할 칸 보상이 없어요" };
    var tier = rudolphTier(pc.g);
    if (choice === "coin") {
      rs.coins += tier.coins;
      rs.pendingCell = null;
      var cr = { type: "coin", coins: tier.coins, grade: pc.g, index: pc.index };
      rs.itemsLog.unshift(cr);
      if (rs.itemsLog.length > 30) rs.itemsLog.length = 30;
      return { ok: true, result: cr };
    }
    if (choice === "item") {
      var rw = RUDOLPH_REWARDS[pc.itemId];
      var bp = rw.ev;
      if (rw.kind === "bp") bp = rw.min + (rw.max - rw.min) * (rnd || Math.random)();
      rs.bpEarned += bp;
      rs.pendingCell = null;
      var ir = { type: "item", grade: pc.g, name: rw.name, ev: rw.ev, bp: bp, index: pc.index };
      rs.itemsLog.unshift(ir);
      if (rs.itemsLog.length > 30) rs.itemsLog.length = 30;
      return { ok: true, result: ir };
    }
    return { ok: false, msg: "보상 선택을 골라 주세요" };
  }

  /* 럭키 7: 7번 참여마다 S등급 보상 1개 추가
     - {kind:"s", itemId:"r_s_box"|"r_s_bp"} : S 보상 그대로
     - {kind:"ss_upgrade"} : 1,400 FC로 SS 업그레이드
     - {kind:"sss_upgrade"} : 참여권 4장으로 SSS 업그레이드 */
  function resolveLucky7(rs, choice) {
    if (!rs.pendingLucky) return { ok: false, msg: "대기 중인 럭키 7 보상이 없어요" };
    choice = choice || {};
    var rw = null, paid = "";
    if (choice.kind === "s") {
      var id = choice.itemId === "r_s_bp" ? "r_s_bp" : "r_s_box";
      rw = RUDOLPH_REWARDS[id];
    } else if (choice.kind === "ss_upgrade") {
      rs.fcUsed += 1400;
      rw = RUDOLPH_REWARDS.r_ss_box;
      paid = "1,400 FC";
    } else if (choice.kind === "sss_upgrade") {
      if (rs.tickets < 4) return { ok: false, msg: "SSS 업그레이드에는 참여권 4장이 필요해요" };
      rs.tickets -= 4;
      rw = RUDOLPH_REWARDS.r_sss_box;
      paid = "참여권 4장";
    } else {
      return { ok: false, msg: "럭키 7 선택을 골라 주세요" };
    }
    var bp = rw.kind === "bp" ? (rw.min + rw.max) / 2 : rw.ev;
    rs.bpEarned += bp;
    rs.pendingLucky = null;
    var res = { type: "lucky7", name: "럭키 7 · " + rw.name, ev: rw.ev, bp: bp, paid: paid };
    rs.itemsLog.unshift(res);
    if (rs.itemsLog.length > 30) rs.itemsLog.length = 30;
    return { ok: true, result: res };
  }

  function resetRudolphBoard(rs, rnd) {
    if (rs.pendingCell) return { ok: false, msg: "먼저 열린 칸의 보상을 선택해 주세요" };
    if (rs.pendingLucky) return { ok: false, msg: "먼저 럭키 7 보상을 선택해 주세요" };
    rs.board = createRudolphBoard(rnd);
    rs.resetCount += 1;
    rs.lastBonus = false;
    return { ok: true, board: rs.board };
  }

  /* ======================================================================
     3) 🎯 [DR 11강 기회] 행운의 15칸 뽑기
     ====================================================================== */
  var LUCKY15_OFFICIAL_AVG_BP = 2.34; // 피온랩 표기 평균 (수수료 30% 기준)
  var LUCKY15_ITEMS = [
    { rank: 1, count: 1, pct: 6.67, name: "[1칸] DR 포함 Top Price 1940 (9~11강, 115+)", short: "DR 포함 Top 1940", ev: 4.35, kind: "pack", cls: "r1" },
    { rank: 2, count: 2, pct: 6.67, name: "[2칸] DR 포함 Top Price 1110 (8~10강, 115+)", short: "DR 포함 Top 1110", ev: 2.69, kind: "pack", cls: "r2" },
    { rank: 3, count: 3, pct: 6.67, name: "[3칸] BP 카드 2억", short: "BP 카드 2억", ev: 2, kind: "bp", cls: "r3" },
    { rank: 4, count: 4, pct: 6.67, name: "[4칸] BP 카드 1.8억", short: "BP 카드 1.8억", ev: 1.8, kind: "bp", cls: "r4" },
    { rank: 5, count: 5, pct: 6.67, name: "[5칸] BP 카드 1.6억", short: "BP 카드 1.6억", ev: 1.6, kind: "bp", cls: "r5" }
  ];

  function createLucky15Board(rnd) {
    var cells = [];
    for (var i = 0; i < LUCKY15_ITEMS.length; i++) {
      var it = LUCKY15_ITEMS[i];
      for (var j = 0; j < it.count; j++) {
        cells.push({ rank: it.rank, name: it.name, short: it.short, ev: it.ev, bp: it.ev, kind: it.kind, cls: it.cls, opened: false });
      }
    }
    return shuffle(cells, rnd);
  }

  function makeLucky15State(rnd) {
    return {
      board: createLucky15Board(rnd), opened: {}, round: 1,
      pulls: 0, totalBp: 0, totalPulls: 0, totalBpAll: 0,
      last: null, log: []
    };
  }

  function openLucky15(ls, index) {
    if (!Number.isInteger(index) || index < 0 || index >= 15) return { ok: false, msg: "잘못된 칸" };
    if (ls.opened[index]) return { ok: false, msg: "이미 열린 칸이에요" };
    var cell = ls.board[index];
    ls.opened[index] = true;
    ls.pulls += 1;
    ls.totalPulls += 1;
    var bp = cell.bp != null ? cell.bp : cell.ev; // 표시·누적 모두 기대 BP 기준
    ls.totalBp += bp;
    ls.totalBpAll += bp;
    var res = { index: index, rank: cell.rank, name: cell.name, short: cell.short, ev: cell.ev, bp: bp, pct: 100 / 15, round: ls.round };
    ls.last = res;
    ls.log.unshift(res);
    if (ls.log.length > 20) ls.log.length = 20;
    return { ok: true, cell: res };
  }

  function lucky15Remaining(ls) {
    var rem = 15 - ls.pulls;
    return rem;
  }

  function autoOpenLucky15(ls) {
    var out = [];
    for (var i = 0; i < 15; i++) {
      if (!ls.opened[i]) {
        var r = openLucky15(ls, i);
        if (r.ok) out.push(r.cell);
      }
    }
    return out;
  }

  function resetLucky15Board(ls, rnd) {
    ls.board = createLucky15Board(rnd);
    ls.opened = {};
    ls.round += 1;
    ls.pulls = 0;
    ls.totalBp = 0;
    ls.last = null;
    return { ok: true, board: ls.board };
  }

  function isActive(key, now) {
    var end = new Date(SALE_ENDS[key]).getTime();
    var t = now ? new Date(now).getTime() : Date.now();
    return t < end;
  }

  function makeFullState(rnd) {
    return {
      keyshop: makeKeyshopState(),
      rudolph: makeRudolphState(rnd),
      lucky15: makeLucky15State(rnd)
    };
  }

  /* ======================================================================
     UI (브라우저 전용)
     ====================================================================== */
  function createUI() {
    var STATE_KEY = "fc-pack-sim.special.v1";
    var ui = { state: null, activeTab: "pack", opts: {}, inited: false };
    var panelIds = { keyshop: "tab-keyshop", rudolph: "tab-rudolph", lucky15: "tab-lucky15" };

    function $(id) { return document.getElementById(id); }
    function esc(s) {
      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function fmtNum(n) { return Math.round(n).toLocaleString("ko-KR"); }
    function fmtBP(eok) {
      if (ui.opts.fmtBP) return ui.opts.fmtBP(eok);
      if (!isFinite(eok)) return "0억";
      var v = Math.max(0, eok);
      if (v >= 100) return Math.round(v).toLocaleString("ko-KR") + "억";
      if (v >= 10) return (Math.round(v * 10) / 10).toLocaleString("ko-KR") + "억";
      if (v >= 1) return (Math.round(v * 100) / 100).toLocaleString("ko-KR") + "억";
      var man = v * 10000;
      if (man >= 100) return Math.round(man).toLocaleString("ko-KR") + "만";
      if (man >= 10) return (Math.round(man * 10) / 10).toLocaleString("ko-KR") + "만";
      return (Math.round(man * 100) / 100).toLocaleString("ko-KR") + "만";
    }
    function fmtFC(n) { return (ui.opts.fmtFC || fmtNum)(n); }
    function toast(msg) { if (ui.opts.toast) ui.opts.toast(msg); }
    function sfx() { if (ui.opts.sfx && ui.opts.sfx.click) ui.opts.sfx.click(); }

    function loadSpecial() {
      var def = makeFullState();
      try {
        var raw = localStorage.getItem(STATE_KEY);
        if (!raw) return def;
        var s = JSON.parse(raw);
        if (!s || typeof s !== "object") return def;
        // shallow merge with validation for each substate
        if (s.keyshop && typeof s.keyshop === "object") {
          for (var k in def.keyshop) if (Object.prototype.hasOwnProperty.call(s.keyshop, k)) def.keyshop[k] = s.keyshop[k];
          if (!Array.isArray(def.keyshop.log)) def.keyshop.log = [];
          if (!Array.isArray(def.keyshop.exLog)) def.keyshop.exLog = [];
        }
        if (s.rudolph && typeof s.rudolph === "object") {
          for (var r in def.rudolph) if (Object.prototype.hasOwnProperty.call(s.rudolph, r)) def.rudolph[r] = s.rudolph[r];
          if (!Array.isArray(def.rudolph.board) || def.rudolph.board.length !== 49) def.rudolph.board = createRudolphBoard();
          if (!Array.isArray(def.rudolph.itemsLog)) def.rudolph.itemsLog = [];
        }
        if (s.lucky15 && typeof s.lucky15 === "object") {
          for (var l in def.lucky15) if (Object.prototype.hasOwnProperty.call(s.lucky15, l)) def.lucky15[l] = s.lucky15[l];
          if (!Array.isArray(def.lucky15.board) || def.lucky15.board.length !== 15) def.lucky15.board = createLucky15Board();
          if (!def.lucky15.opened || typeof def.lucky15.opened !== "object") def.lucky15.opened = {};
        }
        return def;
      } catch (e) { return def; }
    }
    function saveSpecial() {
      try { localStorage.setItem(STATE_KEY, JSON.stringify(ui.state)); } catch (e) {}
    }

    function injectCSS() {
      if ($("fcps-special-css")) return;
      var css = [
        ".special-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin:2px 0 10px;padding:4px;border-radius:14px;border:1.5px solid var(--line);background:rgba(8,16,36,.78);}",
        ".special-tabs button{min-width:0;padding:7px 2px 6px;border-radius:10px;border:1px solid transparent;background:transparent;color:#9fb2d9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;line-height:1.15;font-weight:800;}",
        ".special-tabs button .st-ico{font-size:16px;line-height:1;}",
        ".special-tabs button .st-txt{font-size:10px;letter-spacing:-.35px;white-space:nowrap;}",
        ".special-tabs button.on{background:linear-gradient(180deg,rgba(62,230,255,.22),rgba(62,230,255,.07));border-color:rgba(62,230,255,.7);color:#e6fbff;box-shadow:0 0 14px rgba(62,230,255,.22);}",
        ".special-tabs button[hidden]{display:none;}",
        ".tab-panel[hidden]{display:none!important;}",
        ".sp-head{margin:4px 2px 10px;}",
        ".sp-head h2{margin:0;font-size:17px;letter-spacing:-.3px;}",
        ".sp-head .sp-end{margin-top:4px;font-size:11px;color:#ffd98a;font-weight:700;}",
        ".sp-head .sp-asof{margin-top:2px;font-size:10px;color:#8ea2cc;}",
        ".sp-note{font-size:10px;color:#8597bf;line-height:1.55;margin:8px 2px 0;}",
        ".sp-sec{margin-top:12px;border-radius:16px;padding:11px 12px;background:linear-gradient(160deg,rgba(16,29,64,.92),rgba(7,13,30,.96));border:1.5px solid var(--line);box-shadow:0 8px 22px rgba(0,0,0,.35);}",
        ".sp-sec-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}",
        ".sp-sec-h h3{margin:0;font-size:13.5px;letter-spacing:-.2px;}",
        ".sp-pill{font-size:10px;font-weight:800;padding:3px 8px;border-radius:999px;background:rgba(62,230,255,.12);border:1px solid rgba(62,230,255,.4);color:#c8f4ff;white-space:nowrap;}",
        ".sp-grid2{display:grid;grid-template-columns:1fr 1fr;gap:7px;}",
        ".sp-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;}",
        ".sp-stat{background:rgba(5,10,24,.72);border:1px solid rgba(116,170,255,.15);border-radius:12px;padding:8px 8px;min-width:0;}",
        ".sp-stat span{display:block;font-size:10px;color:#8ea2cc;}",
        ".sp-stat b{display:block;margin-top:2px;font-size:15px;letter-spacing:-.4px;color:#ecf2ff;line-height:1.25;word-break:keep-all;}",
        ".sp-stat b.cy{color:var(--neon)}.sp-stat b.gd{color:var(--gold)}.sp-stat b.gr{color:var(--green)}.sp-stat b.pk{color:var(--pink)}",
        ".sp-buy-list{display:flex;flex-direction:column;gap:7px;}",
        ".sp-buy{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:12px;background:rgba(5,10,24,.68);border:1px solid rgba(116,170,255,.18);}",
        ".sp-buy .sb-main{flex:1;min-width:0;}",
        ".sp-buy .sb-name{font-size:12px;font-weight:800;line-height:1.3;}",
        ".sp-buy .sb-meta{font-size:10px;color:#8ea2cc;margin-top:2px;line-height:1.35;}",
        ".sp-buy .sb-btn,.sp-btn{border:0;border-radius:10px;padding:8px 11px;font-size:11.5px;font-weight:900;color:#04141f;background:linear-gradient(180deg,#7df0ff,#25c9ef);box-shadow:0 3px 0 #0b6d86;white-space:nowrap;}",
        ".sp-buy .sb-btn:active,.sp-btn:active{transform:translateY(1px);box-shadow:0 2px 0 #0b6d86;}",
        ".sp-btn.pk{background:linear-gradient(180deg,#ffd27a,#ff9c3e);box-shadow:0 3px 0 #a05a12;color:#2a1200;}",
        ".sp-btn.gr{background:linear-gradient(180deg,#8dffd0,#25e0a0);box-shadow:0 3px 0 #0d7a58;color:#03251b;}",
        ".sp-btn.ghost{background:rgba(62,230,255,.08);border:1px solid rgba(62,230,255,.38);color:#c8f4ff;box-shadow:none;}",
        ".sp-btn.danger{background:rgba(255,95,168,.1);border:1px solid rgba(255,95,168,.42);color:#ffb9d7;box-shadow:none;}",
        ".sp-btn:disabled{opacity:.4;filter:grayscale(.35);cursor:not-allowed;}",
        ".sp-btn.sm{padding:6px 9px;font-size:10.5px;border-radius:8px;}",
        ".sp-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;}",
        ".gauge-wrap{margin-top:4px;}",
        ".gauge-top{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px;font-weight:800;margin-bottom:5px;}",
        ".gauge-top .mult{color:#ffd166;font-size:13px;text-shadow:0 0 10px rgba(255,209,102,.4);}",
        ".gauge{display:grid;grid-template-columns:repeat(10,1fr);gap:3px;}",
        ".gauge i{display:block;height:14px;border-radius:4px;background:rgba(116,170,255,.14);border:1px solid rgba(116,170,255,.18);}",
        ".gauge i.on{background:linear-gradient(180deg,#8df5ff,#2cc9f0);border-color:rgba(180,250,255,.8);box-shadow:0 0 8px rgba(62,230,255,.55);}",
        ".gauge.full i.on{background:linear-gradient(180deg,#ffe08a,#ff9a3d);border-color:#ffe6a8;box-shadow:0 0 10px rgba(255,170,70,.65);}",
        ".boost-seq{display:flex;flex-wrap:wrap;gap:3px;margin-top:6px;}",
        ".boost-seq span{font-size:9.5px;font-weight:800;padding:2px 5px;border-radius:6px;background:rgba(255,196,77,.1);border:1px solid rgba(255,196,77,.24);color:#ffd98a;}",
        ".boost-seq span.done{opacity:.35;text-decoration:line-through;}",
        ".boost-seq span.next{background:rgba(255,196,77,.28);color:#fff3cf;}",
        ".key-res{display:flex;flex-direction:column;gap:4px;margin-top:7px;}",
        ".key-res-row{display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:9px;background:rgba(5,10,24,.62);border:1px solid rgba(116,170,255,.12);font-size:10.5px;}",
        ".key-res-row b{font-size:11.5px;}",
        ".key-res-row .kr-left{min-width:0;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
        ".tier-tag{font-weight:900;padding:2px 6px;border-radius:6px;font-size:9.5px;white-space:nowrap;}",
        ".tier-tag.legendary{background:linear-gradient(90deg,#ffe08a,#ff6ad5);color:#26002a;}",
        ".tier-tag.epic{background:linear-gradient(90deg,#d2a7ff,#7d7dff);color:#120a33;}",
        ".tier-tag.rare{background:rgba(62,230,255,.2);color:#bdf5ff;border:1px solid rgba(62,230,255,.35);}",
        ".tier-tag.normal{background:rgba(140,160,200,.18);color:#c2d1ee;}",
        ".ex-card{padding:10px;border-radius:13px;background:rgba(5,10,24,.68);border:1px solid rgba(116,170,255,.18);margin-bottom:8px;}",
        ".ex-card:last-child{margin-bottom:0;}",
        ".ex-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;}",
        ".ex-name{font-size:12.5px;font-weight:900;line-height:1.3;}",
        ".ex-cost{font-size:11px;font-weight:900;color:#ffd166;white-space:nowrap;}",
        ".ex-desc{font-size:10px;color:#93a7cf;line-height:1.45;margin-top:3px;}",
        ".ex-rows{margin-top:6px;display:flex;flex-direction:column;gap:3px;}",
        ".ex-row{display:flex;justify-content:space-between;gap:6px;font-size:10px;color:#b9c9ea;line-height:1.35;}",
        ".ex-row span:first-child{min-width:0;}",
        ".ex-row b{white-space:nowrap;color:#ffd98a;}",
        ".ex-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;}",
        ".ex-ev{font-size:10px;color:#8ea2cc;line-height:1.35;}",
        ".ex-ev b{color:#3dffa8;}",
        ".pending{margin-top:12px;padding:11px;border-radius:15px;border:1.5px solid rgba(255,196,77,.62);background:linear-gradient(160deg,rgba(68,45,10,.6),rgba(14,18,40,.96));box-shadow:0 0 20px rgba(255,180,70,.16);}",
        ".pending h3{margin:0 0 6px;font-size:13.5px;color:#ffe2a6;}",
        ".pend-opts{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:7px;}",
        ".pend-opt{padding:9px;border-radius:11px;background:rgba(5,10,24,.78);border:1px solid rgba(255,196,77,.3);min-width:0;}",
        ".pend-opt .po-k{font-size:9.5px;font-weight:900;color:#ffd166;}",
        ".pend-opt .po-n{font-size:11px;font-weight:800;line-height:1.35;margin-top:3px;min-height:30px;}",
        ".pend-opt .po-p{font-size:9.5px;color:#9fb2d9;margin-top:4px;}",
        ".pend-opt .po-e{font-size:11px;font-weight:900;color:#3dffa8;margin-top:2px;}",
        ".pend-opt .sp-btn{width:100%;margin-top:6px;}",
        ".rud-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:8px;}",
        ".rud-cell{aspect-ratio:1/1;min-width:0;border-radius:8px;border:1px solid rgba(116,170,255,.22);background:rgba(12,24,52,.86);font-weight:900;font-size:11px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;padding:0;color:#a9bde6;position:relative;overflow:hidden;}",
        ".rud-cell:not(.opened):active{transform:scale(.94);background:rgba(62,230,255,.18);}",
        ".rud-cell.opened{cursor:default;}",
        ".rud-cell .rc-g{font-size:11px;letter-spacing:-.3px;}",
        ".rud-cell .rc-ico{font-size:11px;margin-top:2px;}",
        ".rud-cell.g-SSS.opened{background:linear-gradient(150deg,#ffd166,#ff5fa8 55%,#b985ff);color:#fff;border-color:#ffe6a8;box-shadow:0 0 10px rgba(255,120,210,.55);}",
        ".rud-cell.g-SS.opened{background:linear-gradient(150deg,#d6a5ff,#7c7dff);color:#fff;border-color:#e6d0ff;box-shadow:0 0 8px rgba(185,133,255,.45);}",
        ".rud-cell.g-S.opened{background:linear-gradient(150deg,#ffcf5c,#e88c2f);color:#2a1600;border-color:#ffe1a1;}",
        ".rud-cell.g-A.opened{background:linear-gradient(150deg,#65d8ff,#2185c9);color:#031e2e;border-color:#b7efff;}",
        ".rud-cell.g-B.opened{background:rgba(40,64,110,.9);color:#c7d8f7;border-color:rgba(116,170,255,.38);}",
        ".rud-cell.next-choice{animation:spPulse 1s ease-in-out infinite;}",
        "@keyframes spPulse{50%{box-shadow:0 0 0 3px rgba(255,196,77,.45),0 0 14px rgba(255,196,77,.35);}}",
        ".rem-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:7px;}",
        ".rem-item{padding:5px 2px;border-radius:8px;background:rgba(5,10,24,.62);border:1px solid rgba(116,170,255,.12);text-align:center;min-width:0;}",
        ".rem-item span{display:block;font-size:9px;font-weight:900;}",
        ".rem-item b{display:block;font-size:10px;color:#cfe1ff;margin-top:2px;white-space:nowrap;}",
        ".rem-item small{display:block;font-size:8.5px;color:#7d8fb8;margin-top:1px;white-space:nowrap;}",
        ".lucky-bar{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:6px;}",
        ".lucky-bar i{height:10px;border-radius:3px;background:rgba(116,170,255,.14);border:1px solid rgba(116,170,255,.18);}",
        ".lucky-bar i.on{background:linear-gradient(180deg,#ff9acb,#ff4a99);border-color:#ffcde6;box-shadow:0 0 7px rgba(255,95,168,.55);}",
        ".l15-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px;}",
        ".l15-cell{min-width:0;height:76px;border-radius:11px;border:1px solid rgba(116,170,255,.22);background:rgba(12,24,52,.86);padding:5px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;color:#a9bde6;font-weight:800;overflow:hidden;}",
        ".l15-cell:not(.opened):active{transform:scale(.97);background:rgba(62,230,255,.17);}",
        ".l15-cell .lc-q{font-size:20px;font-weight:900;color:#6f88b8;}",
        ".l15-cell .lc-rank{font-size:12px;font-weight:900;}",
        ".l15-cell .lc-bp{font-size:11px;font-weight:900;margin-top:2px;}",
        ".l15-cell .lc-sub{font-size:8px;color:#8ea2cc;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;}",
        ".l15-cell.opened.r1{background:linear-gradient(150deg,#ffd166,#ff5fa8 55%,#b985ff);color:#fff;border-color:#ffe6a8;animation:l15Pop .38s cubic-bezier(.2,1.5,.3,1);}",
        ".l15-cell.opened.r2{background:linear-gradient(150deg,#d6a5ff,#6f74ff);color:#fff;border-color:#e6d0ff;animation:l15Pop .38s cubic-bezier(.2,1.5,.3,1);}",
        ".l15-cell.opened.r3{background:linear-gradient(150deg,#65d8ff,#2185c9);color:#031e2e;border-color:#b7efff;animation:l15Pop .38s cubic-bezier(.2,1.5,.3,1);}",
        ".l15-cell.opened.r4{background:linear-gradient(150deg,#8dffd0,#20b985);color:#03251b;border-color:#c3ffe8;animation:l15Pop .38s cubic-bezier(.2,1.5,.3,1);}",
        ".l15-cell.opened.r5{background:linear-gradient(150deg,#c1d2f2,#7a93c5);color:#12203a;border-color:#e2ecff;animation:l15Pop .38s cubic-bezier(.2,1.5,.3,1);}",
        ".l15-cell.opened.r1 .lc-sub,.l15-cell.opened.r2 .lc-sub{color:rgba(255,255,255,.88);}",
        ".l15-cell.opened.r3 .lc-sub,.l15-cell.opened.r4 .lc-sub,.l15-cell.opened.r5 .lc-sub{color:rgba(4,20,34,.78);font-weight:800;}",
        "@keyframes l15Pop{0%{transform:scale(.72) rotate(-3deg);opacity:.2}60%{transform:scale(1.07) rotate(1.5deg);opacity:1}100%{transform:scale(1) rotate(0)}}",
        ".l15-last{margin-top:8px;padding:9px 10px;border-radius:11px;background:rgba(5,10,24,.7);border:1px solid rgba(255,196,77,.32);font-size:11px;line-height:1.45;animation:l15Banner .32s ease-out;}",
        ".l15-last b{font-size:13px;color:#ffe08a;} .l15-last .ll-ev{color:#3dffa8;font-weight:900;} .l15-last .ll-p{color:#9fb2d9;font-size:10px;}",
        "@keyframes l15Banner{0%{transform:translateY(5px) scale(.98);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}",
        ".l15-legend{margin-top:8px;display:flex;flex-direction:column;gap:4px;}",
        ".l15-leg{display:flex;align-items:center;gap:6px;padding:5px 7px;border-radius:8px;background:rgba(5,10,24,.58);font-size:10px;line-height:1.35;}",
        ".l15-leg .lg-r{font-weight:900;white-space:nowrap;width:32px;}",
        ".l15-leg .lg-n{flex:1;min-width:0;color:#c3d4f5;}",
        ".l15-leg .lg-e{font-weight:900;color:#ffd98a;white-space:nowrap;}",
        ".sp-log{margin-top:7px;display:flex;flex-direction:column;gap:4px;}",
        ".sp-log-row{display:flex;justify-content:space-between;gap:6px;font-size:10px;padding:5px 7px;border-radius:8px;background:rgba(5,10,24,.55);border:1px solid rgba(116,170,255,.1);color:#b9c9ea;line-height:1.35;}",
        ".sp-log-row b{color:#cfe6ff;white-space:nowrap;font-weight:800;}",
        ".sp-log-row .sl-l{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
        ".sp-empty{padding:8px;border-radius:9px;border:1px dashed rgba(116,170,255,.25);color:#7d8fb8;font-size:10.5px;text-align:center;line-height:1.45;}",
        ".sp-warn{padding:8px 10px;border-radius:10px;background:rgba(120,20,30,.38);border:1px solid rgba(255,110,110,.5);color:#ffd0d0;font-size:11px;font-weight:800;line-height:1.45;}",
        "/* ---------- v9: 열쇠 교환 보상 선택 — 화면 중앙 고정 모달 ---------- */",
        ".ks-modal{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,6,14,.76);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);animation:ksFadeIn .16s ease-out;}",
        ".ks-modal[hidden]{display:none;}",
        ".ks-modal-card{width:100%;max-width:430px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;-webkit-overflow-scrolling:touch;border-radius:18px;padding:16px 15px 15px;background:linear-gradient(160deg,rgba(44,32,12,.98),rgba(10,14,30,.99) 60%);border:1.5px solid rgba(255,196,77,.72);box-shadow:0 18px 60px rgba(0,0,0,.68),0 0 34px rgba(255,180,70,.22),inset 0 1px 0 rgba(255,255,255,.08);animation:ksPop .22s cubic-bezier(.2,1.25,.3,1);}",
        ".ks-modal h3{margin:0 0 6px;font-size:15px;line-height:1.35;color:#ffe2a6;letter-spacing:-.2px;word-break:keep-all;}",
        ".ks-modal .km-sub{margin:0 0 9px;font-size:11px;color:#d9c69c;line-height:1.5;word-break:keep-all;}",
        ".ks-modal .km-sub b{color:#ffe08a;}",
        ".ks-modal .pend-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;}",
        ".ks-modal .pend-opt{padding:10px 9px;border-radius:13px;background:rgba(5,10,24,.82);border:1px solid rgba(255,196,77,.36);min-width:0;display:flex;flex-direction:column;}",
        ".ks-modal .pend-opt .po-n{font-size:11.5px;min-height:34px;}",
        ".ks-modal .pend-opt .po-e{font-size:12.5px;}",
        ".ks-modal .pend-opt .sp-btn{width:100%;margin-top:8px;min-height:42px;font-size:12.5px;border-radius:11px;}",
        ".ks-modal .km-copier{width:100%;min-height:44px;margin-top:10px;padding:8px 10px;border-radius:12px;font-size:11.5px;font-weight:900;line-height:1.35;border:1px solid rgba(62,230,255,.42);background:rgba(62,230,255,.1);color:#c8f4ff;cursor:pointer;word-break:keep-all;}",
        ".ks-modal .km-copier:active{transform:translateY(1px);}",
        ".ks-modal .km-copier:disabled{opacity:.6;cursor:default;}",
        ".ks-modal .km-result{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(62,230,255,.12);border:1px solid rgba(62,230,255,.4);color:#d8fbff;font-size:11.5px;font-weight:800;text-align:center;line-height:1.4;}",
        ".ks-modal .km-actions{display:flex;flex-direction:column;gap:8px;margin-top:9px;}",
        ".ks-modal .km-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-height:52px;padding:9px 10px;border:0;border-radius:13px;font-size:13.5px;font-weight:900;line-height:1.3;letter-spacing:-.2px;color:#04141f;background:linear-gradient(180deg,#7df0ff,#25c9ef);box-shadow:0 3px 0 #0b6d86;cursor:pointer;white-space:normal;word-break:keep-all;}",
        ".ks-modal .km-btn small{font-size:10.5px;font-weight:800;opacity:.82;}",
        ".ks-modal .km-btn:active{transform:translateY(1px);box-shadow:0 2px 0 #0b6d86;}",
        ".ks-modal .km-btn.pk{background:linear-gradient(180deg,#ffd27a,#ff9c3e);box-shadow:0 3px 0 #a05a12;color:#2a1200;}",
        ".ks-modal .km-btn.gr{background:linear-gradient(180deg,#8dffd0,#25e0a0);box-shadow:0 3px 0 #0d7a58;color:#03251b;}",
        ".ks-modal .km-btn:disabled{opacity:.42;filter:grayscale(.35);cursor:not-allowed;box-shadow:none;}",
        "@keyframes ksFadeIn{from{opacity:0}to{opacity:1}}",
        "@keyframes ksPop{from{opacity:0;transform:translateY(12px) scale(.93)}to{opacity:1;transform:none}}",
        "@media (max-width:380px){.ks-modal{padding:12px}.ks-modal-card{padding:14px 12px 13px}.ks-modal .pend-opt .po-n{font-size:10.5px}.ks-modal .km-btn{font-size:12.5px}}",
        "@media (max-width:380px){.special-tabs button .st-txt{font-size:9px}.l15-cell{height:70px}}"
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

    function switchTab(key) {
      if (key !== "pack" && !isActive(key)) { ui.activeTab = "pack"; syncTabs(); toast("판매 기간이 종료된 상점이에요"); return; }
      ui.activeTab = key;
      syncTabs();
      renderActive();
    }

    /* ---------- 🔑 열쇠 상점 렌더 ---------- */
    function renderKeyshop() {
      var host = $(panelIds.keyshop);
      if (!host) return;
      if (!isActive("keyshop")) { host.innerHTML = '<div class="sp-head"><h2>🔑 DERBY 프리미엄 열쇠 상점</h2></div><div class="sp-warn">판매 기간이 종료됐어요 (' + esc(SALE_LABELS.keyshop) + ') · 기록은 보존됩니다.</div>'; return; }
      var ks = ui.state.keyshop;
      var nextMult = KEY_MULT_SEQ[ks.boostIdx % KEY_MULT_SEQ.length];
      var need = Math.max(0, GAUGE_MAX - ks.gauge);
      var gaugeHTML = '';
      for (var gi = 0; gi < GAUGE_MAX; gi++) gaugeHTML += '<i class="' + (gi < ks.gauge ? 'on' : '') + '"></i>';
      var seqHTML = '';
      for (var si = 0; si < KEY_MULT_SEQ.length; si++) {
        seqHTML += '<span class="' + (si === ks.boostIdx ? 'next' : '') + '">X' + KEY_MULT_SEQ[si] + '</span>';
      }
      var buyHTML = KEY_BOXES.map(function (b) {
        var usedUp = b.limit && ks.specialBought >= b.limit;
        var limitTxt = b.limit ? (' · 계정당 ' + ks.specialBought + '/' + b.limit + '회 사용') : (' · 상자 ' + b.boxes + '개');
        return '<div class="sp-buy">' +
          '<div class="sb-main"><div class="sb-name">' + esc(b.name) + '</div>' +
          '<div class="sb-meta">' + fmtFC(b.fc) + ' FC' + (b.origFc ? ' <s style="opacity:.55">' + fmtFC(b.origFc) + '</s>' : '') + limitTxt + '</div></div>' +
          '<button class="sb-btn" type="button" data-action="buy-box" data-id="' + esc(b.id) + '"' + (usedUp ? ' disabled' : '') + '>' + (usedUp ? '2/2 완료' : '구매') + '</button>' +
          '</div>';
      }).join("");
      var resHTML = ks.log.length ? ks.log.slice(0, 8).map(function (r) {
        return '<div class="key-res-row"><span class="kr-left"><span class="tier-tag ' + esc(r.tierKey) + '">' + esc(r.tierName) + '</span> ' +
          esc(r.baseKeys) + '개' + (r.boosted ? ' ×' + r.mult : '') + '</span><b>+' + esc(r.added) + '열쇠' + (r.boosted ? ' 🔥' : '') + '</b></div>';
      }).join("") : '<div class="sp-empty">아직 개봉한 열쇠 상자가 없어요.</div>';

      var exHTML = KEY_EXCHANGES.map(function (ex) {
        var rows = ex.rewards.map(function (r) {
          return '<div class="ex-row"><span>' + esc(r.name) + ' · ' + esc(r.pct) + '%</span><b>기대 ' + fmtBP(r.ev) + ' BP</b></div>';
        }).join("");
        var ev = ex.kind === "double" ? expectedDoubleBest(ex.rewards) : expectedSingle(ex.rewards);
        var evTxt = ex.kind === "double"
          ? '2회 뽑아 1개 선택 시 기대 <b>약 ' + fmtBP(ev) + ' BP</b> (1회 ' + fmtBP(expectedSingle(ex.rewards)) + ')'
          : '1회 기대 <b>약 ' + fmtBP(ev) + ' BP</b>' + (ex.refEv ? ' · 참고 ' + fmtBP(ex.refEv) : '');
        var btnLabel = '교환 (' + ex.cost + '열쇠)';
        return '<div class="ex-card">' +
          '<div class="ex-top"><div class="ex-name">' + esc(ex.short) + '</div><div class="ex-cost">' + ex.cost + '열쇠</div></div>' +
          '<div class="ex-desc">' + esc(ex.desc) + '</div>' +
          '<div class="ex-rows">' + rows + '</div>' +
          '<div class="ex-foot"><div class="ex-ev">' + evTxt + '</div>' +
          '<button class="sp-btn sm" type="button" data-action="exchange" data-id="' + esc(ex.id) + '"' + (ks.keys < ex.cost || ks.pendingDouble || ks.pendingSecond ? ' disabled' : '') + '>' + btnLabel + '</button></div>' +
          '</div>';
      }).join("");

      var exLogHTML = ks.exLog.length ? ks.exLog.slice(0, 5).map(function (e) {
        return '<div class="sp-log-row"><span class="sl-l">' + esc(e.rewardName) + '</span><b>' + fmtBP(e.bp) + ' BP</b></div>';
      }).join("") : '<div class="sp-empty">아직 교환 기록이 없어요.</div>';

      host.innerHTML =
        '<div class="sp-head"><h2>🔑 DERBY 프리미엄 열쇠 상점</h2>' +
        '<div class="sp-end">판매 ' + esc(SALE_LABELS.keyshop) + ' · 기간 종료 시 자동 숨김</div>' +
        '<div class="sp-asof">' + esc(DISCLAIMER) + ' · 확률·기대 BP: 피온랩 / FC-RANK 12/23 기준</div></div>' +

        '<div class="sp-grid3">' +
          '<div class="sp-stat"><span>누적 사용 가상 FC</span><b class="cy">' + fmtFC(ks.fcUsed) + ' FC</b></div>' +
          '<div class="sp-stat"><span>보유 열쇠 · 누적 획득</span><b class="gd">' + fmtNum(ks.keys) + '개</b><small style="font-size:9.5px;color:#8ea2cc">총 ' + fmtNum(ks.keysEarned) + '개</small></div>' +
          '<div class="sp-stat"><span>획득 BP (시뮬)</span><b class="gr">' + fmtBP(ks.bpEarned) + '</b><small style="font-size:9.5px;color:#8ea2cc">사용 열쇠 ' + fmtNum(ks.keysSpent) + '개</small></div>' +
        '</div>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>📦 열쇠 상자 구매 (가상 FC)</h3><span class="sp-pill">보유 상자 ' + ks.boxQueue + '개</span></div>' +
        '<div class="sp-buy-list">' + buyHTML + '</div></section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🔥 스페셜 부스트 게이지</h3><span class="sp-pill">' + ks.gauge + ' / ' + GAUGE_MAX + '칸</span></div>' +
        '<div class="gauge-wrap"><div class="gauge-top"><span>' + (ks.gauge >= GAUGE_MAX ? '다음 상자에 부스트 적용 준비 완료!' : '상자 ' + need + '개 더 열면 다음 상자 부스트!') + '</span><span class="mult">다음 배율 X' + nextMult + '</span></div>' +
        '<div class="gauge' + (ks.gauge >= GAUGE_MAX ? ' full' : '') + '">' + gaugeHTML + '</div>' +
        '<div class="boost-seq">' + seqHTML + '</div></div>' +
        '<div class="sp-btns">' +
          '<button class="sp-btn" type="button" data-action="open-box" data-count="1"' + (ks.boxQueue <= 0 ? ' disabled' : '') + '>상자 1개 열기</button>' +
          '<button class="sp-btn pk" type="button" data-action="open-box" data-count="all"' + (ks.boxQueue <= 0 ? ' disabled' : '') + '>보유 상자 전부 열기 (' + ks.boxQueue + '개)</button>' +
        '</div>' +
        '<p class="sp-note">상자 1개 열 때마다 게이지 1칸 · 10칸 충전 시 다음 상자에 X2→X3→X2→X3→X2→X3→X2→X5 순환 적용.<br>부스트 상태로 노멀 당첨 시 다음 게이지 4칸 시작 · 레어/에픽/레전더리 당첨 시 1칸 시작.<br>기본 공시 확률: 레전더리 ×800 0.02% · 에픽 ×20 2.50% · 레어 ×3 50.00% · 노멀 ×1 47.48% (평균 ' + KEY_AVG + '개).</p>' +
        '<div class="key-res">' + resHTML + '</div></section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🔁 열쇠 교환소</h3><span class="sp-pill">보유 ' + fmtNum(ks.keys) + '열쇠</span></div>' +
        '<div class="ex-rows" style="margin-bottom:8px"><div class="ex-row"><span>치얼업 사용</span><b>' + ks.cheerUsed + ' / 2회</b></div></div>' +
        exHTML + '</section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🧾 최근 교환 보상</h3><span class="sp-pill">' + ks.exLog.length + '건</span></div>' +
        '<div class="sp-log">' + exLogHTML + '</div>' +
        '<div class="sp-btns"><button class="sp-btn sm danger" type="button" data-action="reset-keyshop">🧹 열쇠 상점 통계·보유 열쇠 초기화</button></div></section>' +

        '<p class="sp-note">출처: ' + esc(SOURCES.keyshop) + '.<br>열쇠 교환 기대 BP는 2026-12-23 시세 기준 · 수수료 전 · 실제 결과와 다를 수 있습니다. ' + esc(DISCLAIMER) + '.</p>';
      renderKeyshopModal();
    }

    /* ---------- v9: 열쇠 교환 보상 선택 — 화면 중앙 고정 모달 ----------
       ks.pendingDouble(더블 드로우 2회 추첨 중 1개 선택 + 열쇠 복사기) ·
       ks.pendingSecond(세컨드 찬스 C 당첨 → 그대로 / 치얼업 / +열쇠 업그레이드) 를
       인라인 대신 화면 정중앙 모달로 띄워, 아래쪽 교환 버튼을 눌러도 즉시 보이고 바로 터치 선택할 수 있게 한다. */
    function pendingModalHTML(ks) {
      if (!ks.pendingDouble && !ks.pendingSecond) return "";
      var html = "";
      if (ks.pendingDouble) {
        var pd = ks.pendingDouble;
        var pdEx = findExchange(pd.exId);
        var opts = pd.options.map(function (rid, idx) {
          var row = null;
          for (var i = 0; i < pdEx.rewards.length; i++) if (pdEx.rewards[i].id === rid) row = pdEx.rewards[i];
          return '<div class="pend-opt"><div class="po-k">추첨 ' + (idx + 1) + ' · ' + esc(row.pct) + '%</div>' +
            '<div class="po-n">' + esc(row.name) + '</div>' +
            '<div class="po-p">보상 기대 BP</div><div class="po-e">' + fmtBP(row.ev) + ' BP</div>' +
            '<button class="sp-btn sm" type="button" data-action="choose-double" data-index="' + idx + '">이 보상 선택</button></div>';
        }).join("");
        var copierTxt = pd.copierUsed
          ? '🖨 열쇠 복사기 사용 완료 · ×' + pd.copierMult + ' → +' + pd.copierRefund + '열쇠 환급'
          : '🖨 열쇠 복사기 1회 사용 (1.1~4배 · 사용 열쇠의 1.8%×배율 환급 · 선택 전 1회)';
        html += '<h3>🎲 ' + esc(pdEx.name) + ' — 2회 추첨 완료! 1개를 선택하세요</h3>' +
          '<p class="km-sub">두 후보 중 받을 보상을 하나 고르면 바로 지급됩니다.</p>' +
          '<div class="pend-opts">' + opts + '</div>' +
          '<button class="km-copier" type="button" data-action="key-copier"' + (pd.copierUsed ? ' disabled' : '') + '>' + copierTxt + '</button>' +
          (pd.copierUsed ? '<div class="km-result">🖨 열쇠 복사기 결과 · ×' + pd.copierMult + ' → +' + pd.copierRefund + '열쇠 환급 완료</div>' : '');
      }
      if (ks.pendingSecond) {
        var ps = ks.pendingSecond;
        var psEx = findExchange(ps.exId);
        var crow = null, brow = null;
        for (var pi = 0; pi < psEx.rewards.length; pi++) {
          if (psEx.rewards[pi].id === ps.rowId) crow = psEx.rewards[pi];
          if (psEx.rewards[pi].slot === "B") brow = psEx.rewards[pi];
        }
        var remainCheer = Math.max(0, 2 - ks.cheerUsed);
        html += '<h3>💵 ' + esc(psEx.name) + ' — C(BP 카드) 당첨!</h3>' +
          '<div class="ex-row" style="font-size:12px;font-weight:900;margin:2px 0 4px"><span>' + esc(crow.name) + '</span><b>기대 ' + fmtBP(crow.ev) + ' BP</b></div>' +
          '<p class="km-sub">이번 추첨 <b>' + fmtBP(ps.baseBp) + ' BP</b> · 아래에서 받을 방법을 선택하세요.</p>' +
          '<div class="km-actions">' +
          '<button class="km-btn" type="button" data-action="second" data-choice="keep">그대로 ' + fmtBP(ps.baseBp) + ' BP 받기<small>추가 열쇠 없이 이번 추첨 금액 확정</small></button>' +
          '<button class="km-btn pk" type="button" data-action="second" data-choice="cheer"' + (ks.cheerUsed >= 2 ? ' disabled' : '') + '>🎉 치얼업 2회 추첨 (' + remainCheer + '회 남음)<small>두 번 뽑아 높은 금액으로 · 계정당 2회</small></button>' +
          '<button class="km-btn gr" type="button" data-action="second" data-choice="upgrade"' + (ks.keys < ps.extraCost ? ' disabled' : '') + '>+' + ps.extraCost + '열쇠 → ' + esc(brow.name) + '<small>기대 ' + fmtBP(brow.ev) + ' BP 선수팩 상자로 업그레이드</small></button>' +
          '</div>';
      }
      return html;
    }

    function renderKeyshopModal() {
      var m = ui.modalEl;
      if (!m) return;
      var ks = ui.state && ui.state.keyshop;
      var html = (ks && isActive("keyshop")) ? pendingModalHTML(ks) : "";
      if (!html) {
        if (!m.hidden) { m.hidden = true; m.innerHTML = ""; }
        document.documentElement.classList.remove("ks-modal-open");
        return;
      }
      m.innerHTML = '<div class="ks-modal-card">' + html + '</div>';
      m.hidden = false;
      document.documentElement.classList.add("ks-modal-open");
      var act = m.querySelector("[data-action]");
      if (act && typeof act.focus === "function") { try { act.focus({ preventScroll: true }); } catch (e) {} }
    }

    /* ---------- 🎰 루돌프 49칸 렌더 ---------- */
    function renderRudolph() {
      var host = $(panelIds.rudolph);
      if (!host) return;
      if (!isActive("rudolph")) { host.innerHTML = '<div class="sp-head"><h2>🎰 루돌프의 비밀 상점</h2></div><div class="sp-warn">판매 기간이 종료됐어요 (' + esc(SALE_LABELS.rudolph) + ') · 기록은 보존됩니다.</div>'; return; }
      var rs = ui.state.rudolph;
      var rem = rudolphRemaining(rs);
      var opened = openedRudolphCount(rs);
      var luckyStep = rs.pendingLucky ? 7 : (rs.participations % 7);
      var luckyBars = '';
      for (var li = 0; li < 7; li++) luckyBars += '<i class="' + (li < luckyStep ? 'on' : '') + '"></i>';
      var toLucky = rs.pendingLucky ? 0 : (7 - (rs.participations % 7)) % 7;

      var cellsHTML = rs.board.map(function (cell, i) {
        var open = cell.opened;
        var cls = 'rud-cell ' + (open ? 'opened g-' + cell.g : '') + (rs.pendingCell && rs.pendingCell.index === i ? ' next-choice' : '');
        var inner;
        if (open) {
          var rw = RUDOLPH_REWARDS[cell.itemId];
          inner = '<span class="rc-g">' + esc(cell.g) + '</span><span class="rc-ico">' + esc(rw ? rw.icon : '') + '</span>';
        } else {
          inner = '<span class="rc-q" style="font-size:15px;font-weight:900;color:#6f88b8">🎁</span>';
        }
        return '<button class="' + cls + '" type="button" data-action="open-cell" data-index="' + i + '" aria-label="' + i + '번 칸' + (open ? ' · ' + esc(cell.g) : '') + '"' + (open ? ' disabled' : '') + '>' + inner + '</button>';
      }).join("");

      var remHTML = RUDOLPH_TIERS.map(function (t) {
        var cnt = rem[t.grade];
        var pct = rem.total > 0 ? (cnt / rem.total * 100) : 0;
        return '<div class="rem-item"><span class="tier-tag ' + (t.grade === 'SSS' ? 'legendary' : t.grade === 'SS' ? 'epic' : t.grade === 'S' ? 'rare' : 'normal') + '">' + t.grade + '</span>' +
          '<b>' + cnt + ' / ' + rem.total + '</b><small>' + pct.toFixed(2) + '%</small></div>';
      }).join("");

      var pcHTML = "";
      if (rs.pendingCell) {
        var pc = rs.pendingCell;
        var prw = RUDOLPH_REWARDS[pc.itemId];
        var pt = rudolphTier(pc.g);
        pcHTML = '<div class="pending"><h3>' + esc(pc.g) + ' 등급 당첨! 보상 선택</h3>' +
          '<div style="font-size:12px;font-weight:900;line-height:1.4">' + esc(prw.icon + ' ' + prw.name) + ' <span style="color:#3dffa8">· 기대 ' + fmtBP(prw.ev) + ' BP</span></div>' +
          '<div class="sp-btns">' +
          '<button class="sp-btn sm gr" type="button" data-action="rud-cell" data-choice="item">아이템 받기</button>' +
          '<button class="sp-btn sm ghost" type="button" data-action="rud-cell" data-choice="coin">🪙 코인 ' + pt.coins + '개 받기</button>' +
          '</div></div>';
      }

      var luckyHTML = "";
      if (rs.pendingLucky) {
        luckyHTML = '<div class="pending"><h3>🎉 럭키 7 달성! S등급 보상 1개 추가</h3>' +
          '<div style="font-size:10.5px;color:#d9c69c;line-height:1.45">S등급 보상 1개를 추가로 받거나, 1,400 FC로 SS 업그레이드 / 참여권 4장으로 SSS 업그레이드할 수 있어요.</div>' +
          '<div class="sp-btns">' +
          '<button class="sp-btn sm" type="button" data-action="lucky7" data-kind="s" data-item="r_s_box">S · [DR 10강 기회] 상자</button>' +
          '<button class="sp-btn sm" type="button" data-action="lucky7" data-kind="s" data-item="r_s_bp">S · 행운의 BP 카드 (1.5억~3억)</button>' +
          '<button class="sp-btn sm pk" type="button" data-action="lucky7" data-kind="ss_upgrade">1,400 FC → SS 업그레이드</button>' +
          '<button class="sp-btn sm gr" type="button" data-action="lucky7" data-kind="sss_upgrade"' + (rs.tickets < 4 ? ' disabled' : '') + '>참여권 4장 → SSS 업그레이드</button>' +
          '</div></div>';
      }

      var logHTML = rs.itemsLog.length ? rs.itemsLog.slice(0, 6).map(function (it) {
        if (it.type === "coin") return '<div class="sp-log-row"><span class="sl-l">' + esc(it.grade) + ' 등급 · 코인 선택</span><b>+' + it.coins + ' 코인</b></div>';
        return '<div class="sp-log-row"><span class="sl-l">' + esc(it.name) + '</span><b>' + fmtBP(it.bp) + ' BP' + (it.ev ? ' <span style="color:#8ea2cc;font-weight:600">(기대 ' + fmtBP(it.ev) + ')</span>' : '') + '</b></div>';
      }).join("") : '<div class="sp-empty">아직 열린 칸이 없어요. 49칸 중 원하는 칸을 직접 눌러 보세요!</div>';

      host.innerHTML =
        '<div class="sp-head"><h2>🎰 루돌프의 비밀 상점</h2>' +
        '<div class="sp-end">판매 ' + esc(SALE_LABELS.rudolph) + ' · 49칸 스페셜 뽑기판 · 기간 종료 시 자동 숨김</div>' +
        '<div class="sp-asof">' + esc(DISCLAIMER) + ' · SSS 1 · SS 2 · S 6 · A 10 · B 30 (셔플 배치)</div></div>' +

        '<div class="sp-grid3">' +
          '<div class="sp-stat"><span>보유 참여권</span><b class="cy">' + rs.tickets + '장</b></div>' +
          '<div class="sp-stat"><span>보유 코인</span><b class="gd">' + fmtNum(rs.coins) + '개</b></div>' +
          '<div class="sp-stat"><span>획득 BP (시뮬)</span><b class="gr">' + fmtBP(rs.bpEarned) + '</b></div>' +
        '</div>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🎟 참여권 구매 (가상 FC)</h3><span class="sp-pill">총 ' + fmtNum(rs.fcUsed) + ' FC 사용</span></div>' +
        '<div class="sp-buy-list">' +
          '<div class="sp-buy"><div class="sb-main"><div class="sb-name">참여권 1장</div><div class="sb-meta">1,900 FC · 1칸 열기</div></div><button class="sb-btn" type="button" data-action="buy-ticket" data-id="t1">구매</button></div>' +
          '<div class="sp-buy"><div class="sb-main"><div class="sb-name">참여권 8장 묶음</div><div class="sb-meta">14,900 FC · 8칸 열기 (1장당 1,862.5 FC)</div></div><button class="sb-btn" type="button" data-action="buy-ticket" data-id="t8">구매</button></div>' +
        '</div>' +
        '<div class="sp-btns"><button class="sp-btn pk" type="button" data-action="free-open">🎁 바로 1칸 열기 (무료 시뮬)</button></div>' +
        '<p class="sp-note">참여권 구매 없이도 무료 시뮬 버튼으로 한 칸씩 열어 볼 수 있어요. 참여 횟수·럭키 7 게이지에 동일하게 반영됩니다.</p></section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🍀 럭키 7 게이지</h3><span class="sp-pill">참여 ' + rs.participations + '회 · 다음까지 ' + toLucky + '회</span></div>' +
        '<div class="lucky-bar">' + luckyBars + '</div>' +
        '<p class="sp-note">7번 참여할 때마다 S등급 보상 1개 추가 · 리셋해도 참여 횟수는 이어집니다. (업그레이드에 쓴 참여권은 참여 횟수에 포함되지 않음)</p>' +
        luckyHTML + '</section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🎰 49칸 스페셜 뽑기판</h3><span class="sp-pill">남은 칸 ' + rem.total + ' / 49</span></div>' +
        '<div class="rud-grid">' + cellsHTML + '</div>' +
        pcHTML +
        '<div class="rem-list">' + remHTML + '</div>' +
        '<p class="sp-note">남은 칸 기준 실시간 확률 (예: SSS ' + rem.SSS + '/' + rem.total + ' = ' + (rem.total ? (rem.SSS / rem.total * 100).toFixed(2) : '0.00') + '%). 칸을 전부 열면 참여권 +1장 보너스!<br>S·A칸은 아이템 2종이 반반(3칸씩·5칸씩) 고정 배치 · 아이템 대신 등급별 코인(SSS 15 · SS 5 · S 3 · A 2 · B 1) 선택 가능.</p>' +
        '<div class="sp-btns"><button class="sp-btn sm danger" type="button" data-action="reset-rudolph">🔄 판 리셋 (새로 셔플 · 참여 횟수 유지)</button></div></section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🧾 최근 획득 보상</h3><span class="sp-pill">' + rs.itemsLog.length + '건</span></div>' +
        '<div class="sp-log">' + logHTML + '</div></section>' +

        '<p class="sp-note">출처: ' + esc(SOURCES.rudolph) + '.<br>SSS → [DR 11강 기회] 상자 · SS → [DR 10강 기회] 상자 · S → [DR 10강 기회] 상자 / 행운의 BP 카드 (1.5억~3억) 반반 · A → [DR 9강 기회] 상자 / BP 카드 (1억~2억) 반반 · B → BP 카드 (5,000만~1억). ' + esc(DISCLAIMER) + '.</p>';
    }

    /* ---------- 🎯 15칸 뽑기 렌더 ---------- */
    function renderLucky15() {
      var host = $(panelIds.lucky15);
      if (!host) return;
      if (!isActive("lucky15")) { host.innerHTML = '<div class="sp-head"><h2>🎯 [DR 11강 기회] 행운의 15칸 뽑기</h2></div><div class="sp-warn">판매 기간이 종료됐어요 (' + esc(SALE_LABELS.lucky15) + ') · 기록은 보존됩니다.</div>'; return; }
      var ls = ui.state.lucky15;
      var rem = lucky15Remaining(ls);
      var avgNow = ls.pulls ? ls.totalBp / ls.pulls : 0;
      var cellsHTML = ls.board.map(function (cell, i) {
        var open = !!ls.opened[i];
        var cls = 'l15-cell' + (open ? ' opened ' + cell.cls : '') + (ls.last && ls.last.index === i ? ' last' : '');
        if (!open) return '<button class="' + cls + '" type="button" data-action="open-l15" data-index="' + i + '" aria-label="' + (i + 1) + '번 칸 열기"><span class="lc-q">?</span><span class="lc-sub">' + (100 / 15).toFixed(2) + '%</span></button>';
        return '<button class="' + cls + '" type="button" data-action="open-l15" data-index="' + i + '" disabled aria-label="' + cell.rank + '등 ' + esc(cell.short) + '">' +
          '<span class="lc-rank">' + cell.rank + '등</span><span class="lc-bp">' + fmtBP(cell.bp != null ? cell.bp : cell.ev) + '</span><span class="lc-sub">' + esc(cell.short) + '</span></button>';
      }).join("");
      var lastHTML = ls.last
        ? '<div class="l15-last"><b>' + ls.last.rank + '등 · ' + fmtBP(ls.last.bp) + ' BP</b> <span class="ll-ev">' + esc(ls.last.name) + '</span><br><span class="ll-p">확률 ' + ls.last.pct.toFixed(2) + '% · 기대 ' + fmtBP(ls.last.ev) + ' BP · 즉시 반영!</span></div>'
        : '<div class="sp-empty">칸을 눌러 1칸씩 개봉하거나 전체 자동 열기를 눌러 보세요. 모든 칸은 동일 확률 6.67%!</div>';
      var legend = LUCKY15_ITEMS.map(function (it) {
        return '<div class="l15-leg"><span class="lg-r">' + it.rank + '등</span><span class="lg-n">' + esc(it.name.replace(/^\[\d+칸\]\s*/, '')) + ' · ' + it.count + '칸</span><span class="lg-e">평균 ' + fmtBP(it.ev) + '</span></div>';
      }).join("");

      host.innerHTML =
        '<div class="sp-head"><h2>🎯 [DR 11강 기회] 행운의 15칸 뽑기</h2>' +
        '<div class="sp-end">판매 ' + esc(SALE_LABELS.lucky15) + ' · 3×5 균등 확률 · 기간 종료 시 자동 숨김</div>' +
        '<div class="sp-asof">' + esc(DISCLAIMER) + ' · 평균 2.34억 BP (수수료 30% 기준, 피온랩 12/23)</div></div>' +

        '<div class="sp-grid3">' +
          '<div class="sp-stat"><span>판 내 남은 칸</span><b class="cy">' + rem + ' / 15</b></div>' +
          '<div class="sp-stat"><span>이번 판 평균 BP</span><b class="gd">' + (ls.pulls ? fmtBP(avgNow) : '—') + '</b><small style="font-size:9.5px;color:#8ea2cc">공시 평균 2.34억</small></div>' +
          '<div class="sp-stat"><span>판 번호 · 누적 뽑기</span><b class="gr">' + ls.round + '판 · ' + ls.totalPulls + '칸</b></div>' +
        '</div>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>🎯 15칸 뽑기판 (3×5)</h3><span class="sp-pill">각 칸 ' + (100 / 15).toFixed(2) + '% 균등</span></div>' +
        '<div class="l15-grid">' + cellsHTML + '</div>' +
        lastHTML +
        '<div class="sp-btns">' +
          '<button class="sp-btn pk" type="button" data-action="auto-l15"' + (rem <= 0 ? ' disabled' : '') + '>⚡ 전체 자동 열기 (' + rem + '칸)</button>' +
          '<button class="sp-btn sm danger" type="button" data-action="reset-l15">🔄 새 판 셔플</button>' +
        '</div>' +
        '<p class="sp-note">15칸 모두 6.67% 동일 확률 · 1칸(1개) 4.35억 · 2칸(2개) 2.69억 · 3칸(3개) 2억 · 4칸(4개) 1.8억 · 5칸(5개) 1.6억 (선수팩은 수수료 30% 기준 평균 BP).</p></section>' +

        '<section class="sp-sec"><div class="sp-sec-h"><h3>📊 등수별 구성 · 평균 BP</h3><span class="sp-pill">총 15칸</span></div>' +
        '<div class="l15-legend">' + legend + '</div></section>' +

        '<p class="sp-note">출처: ' + esc(SOURCES.lucky15) + '.<br>평균 2.34억 BP (수수료 30% 기준) · 각 칸 6.67% 동일 확률 · 새 판을 열면 15칸이 다시 셔플됩니다. ' + esc(DISCLAIMER) + '.</p>';
    }

    function renderActive() {
      if (ui.activeTab === "keyshop" && isActive("keyshop")) renderKeyshop();
      else if (ui.activeTab === "rudolph" && isActive("rudolph")) renderRudolph();
      else if (ui.activeTab === "lucky15" && isActive("lucky15")) renderLucky15();
    }

    function handleKeyshopClick(ev) {
      var b = ev.target.closest("[data-action]");
      if (!b) return;
      var action = b.getAttribute("data-action");
      var ks = ui.state.keyshop;
      if (action === "buy-box") {
        var br = buyKeyBox(ks, b.getAttribute("data-id"));
        if (!br.ok) { toast(br.msg); return; }
        sfx(); saveSpecial(); renderKeyshop();
        toast(br.def.name + " 구매 · 상자 +" + br.def.boxes + "개 (가상 FC)");
      } else if (action === "open-box") {
        var raw = b.getAttribute("data-count");
        var cnt = raw === "all" ? ks.boxQueue : 1;
        var res = openKeyBoxes(ks, cnt);
        if (!res.length) { toast("보유한 열쇠 상자가 없어요"); return; }
        sfx();
        var gained = res.reduce(function (s, r) { return s + r.added; }, 0);
        var boosted = res.filter(function (r) { return r.boosted; }).length;
        saveSpecial(); renderKeyshop();
        toast("상자 " + res.length + "개 개봉 · 열쇠 +" + gained + "개" + (boosted ? " (부스트 " + boosted + "회)" : ""));
      } else if (action === "exchange") {
        var er = startKeyExchange(ks, b.getAttribute("data-id"));
        if (!er.ok) { toast(er.msg); return; }
        sfx(); saveSpecial(); renderKeyshop();
      } else if (action === "key-copier") {
        var cr = useKeyCopier(ks);
        if (!cr.ok) { toast(cr.msg); return; }
        sfx(); saveSpecial(); renderKeyshop();
        toast("🖨 열쇠 복사기 ×" + cr.mult + " · 열쇠 +" + cr.refund + "개 환급!");
      } else if (action === "choose-double") {
        var ci = Number(b.getAttribute("data-index"));
        var ch = chooseDoubleReward(ks, ci);
        if (!ch.ok) { toast(ch.msg); return; }
        sfx(); saveSpecial(); renderKeyshop();
        toast("보상 선택 완료 · " + fmtBP(ch.result.bp) + " BP");
      } else if (action === "second") {
        var sc = resolveSecondChoice(ks, b.getAttribute("data-choice"));
        if (!sc.ok) { toast(sc.msg); return; }
        sfx(); saveSpecial(); renderKeyshop();
        toast("보상 확정 · " + fmtBP(sc.result.bp) + " BP");
      } else if (action === "reset-keyshop") {
        if (!window.confirm("열쇠 상점 통계·보유 열쇠·상자·교환 기록을 초기화할까요?")) return;
        ui.state.keyshop = makeKeyshopState();
        saveSpecial(); renderKeyshop();
        toast("열쇠 상점을 초기화했어요");
      }
    }

    function handleRudolphClick(ev) {
      var b = ev.target.closest("[data-action]");
      if (!b) return;
      var action = b.getAttribute("data-action");
      var rs = ui.state.rudolph;
      if (action === "buy-ticket") {
        var tr = buyRudolphTickets(rs, b.getAttribute("data-id"));
        if (!tr.ok) { toast(tr.msg); return; }
        sfx(); saveSpecial(); renderRudolph();
        toast(tr.def.name + " 구매 · 참여권 +" + tr.def.tickets + "장 (가상 FC)");
      } else if (action === "free-open") {
        openRandomRudolph(true);
      } else if (action === "open-cell") {
        var idx = Number(b.getAttribute("data-index"));
        var or = openRudolphCell(rs, idx, { free: false });
        if (!or.ok) {
          if (rs.tickets <= 0 && !rs.pendingCell && !rs.pendingLucky && !rs.board[idx].opened) {
            toast("참여권이 없어요 — 무료 시뮬 버튼으로 열어 보세요!");
          } else toast(or.msg);
          return;
        }
        sfx(); saveSpecial(); renderRudolph();
        if (or.lucky7) toast("🎉 럭키 7 달성! 추가 보상을 선택하세요");
        else if (or.bonusTicket) toast("49칸 완료! 참여권 +1장 보너스 🎟");
      } else if (action === "rud-cell") {
        var choice = b.getAttribute("data-choice");
        var rr = resolveRudolphCell(rs, choice);
        if (!rr.ok) { toast(rr.msg); return; }
        sfx(); saveSpecial(); renderRudolph();
        if (choice === "coin") toast("코인 +" + rr.result.coins + "개");
        else toast(rr.result.name + " 획득!");
      } else if (action === "lucky7") {
        var lk = resolveLucky7(rs, { kind: b.getAttribute("data-kind"), itemId: b.getAttribute("data-item") });
        if (!lk.ok) { toast(lk.msg); return; }
        sfx(); saveSpecial(); renderRudolph();
        toast("럭키 7 보상 획득 · " + lk.result.name);
      } else if (action === "reset-rudolph") {
        var rsr = resetRudolphBoard(rs);
        if (!rsr.ok) { toast(rsr.msg); return; }
        sfx(); saveSpecial(); renderRudolph();
        toast("🔄 판을 새로 셔플했어요 (참여 " + rs.participations + "회 유지)");
      }
    }

    function openRandomRudolph(free) {
      var rs = ui.state.rudolph;
      if (rs.pendingCell) { toast("먼저 열린 칸의 보상을 선택해 주세요"); return; }
      if (rs.pendingLucky) { toast("먼저 럭키 7 보상을 선택해 주세요"); return; }
      var unopened = [];
      for (var i = 0; i < 49; i++) if (!rs.board[i].opened) unopened.push(i);
      if (!unopened.length) { toast("49칸을 모두 열었어요! 판을 리셋해 보세요"); return; }
      var idx = unopened[Math.floor(Math.random() * unopened.length)];
      var or = openRudolphCell(rs, idx, { free: !!free });
      if (!or.ok) { toast(or.msg); return; }
      sfx(); saveSpecial(); renderRudolph();
      if (or.lucky7) toast("🎉 럭키 7 달성! 추가 보상을 선택하세요");
      else if (or.bonusTicket) toast("49칸 완료! 참여권 +1장 보너스 🎟");
    }

    function handleLucky15Click(ev) {
      var b = ev.target.closest("[data-action]");
      if (!b) return;
      var action = b.getAttribute("data-action");
      var ls = ui.state.lucky15;
      if (action === "open-l15") {
        var idx = Number(b.getAttribute("data-index"));
        var or = openLucky15(ls, idx);
        if (!or.ok) { toast(or.msg); return; }
        sfx(); saveSpecial(); renderLucky15();
      } else if (action === "auto-l15") {
        var all = autoOpenLucky15(ls);
        if (!all.length) { toast("남은 칸이 없어요 — 새 판으로 셔플해 주세요"); return; }
        sfx(); saveSpecial(); renderLucky15();
        var sum = all.reduce(function (s, c) { return s + c.bp; }, 0);
        toast("⚡ " + all.length + "칸 자동 개봉 · 합계 " + fmtBP(sum) + " BP");
      } else if (action === "reset-l15") {
        resetLucky15Board(ls);
        sfx(); saveSpecial(); renderLucky15();
        toast("🔄 새 판으로 15칸을 셔플했어요");
      }
    }

    ui.init = function (opts) {
      if (ui.inited) return;
      ui.inited = true;
      ui.opts = opts || {};
      injectCSS();
      ui.state = loadSpecial();
      var ksHost = $(panelIds.keyshop);
      var ruHost = $(panelIds.rudolph);
      var l15Host = $(panelIds.lucky15);
      var tabs = $("special-tabs");
      if (tabs) {
        tabs.addEventListener("click", function (ev) {
          var b = ev.target.closest("[data-tab]");
          if (!b || b.hidden) return;
          sfx();
          switchTab(b.getAttribute("data-tab"));
        });
      }
      if (ksHost) ksHost.addEventListener("click", handleKeyshopClick);
      if (ruHost) ruHost.addEventListener("click", handleRudolphClick);
      if (l15Host) l15Host.addEventListener("click", handleLucky15Click);
      /* v9: 열쇠 교환 보상 선택 모달 (body 직속 고정 모달) */
      if (!ui.modalEl) {
        var md = document.createElement("div");
        md.className = "ks-modal";
        md.id = "fcps-ks-modal";
        md.hidden = true;
        md.setAttribute("role", "dialog");
        md.setAttribute("aria-modal", "true");
        md.setAttribute("aria-label", "열쇠 상점 보상 선택");
        md.addEventListener("click", handleKeyshopClick);
        document.body.appendChild(md);
        ui.modalEl = md;
      }
      syncTabs();
      renderKeyshopModal();
      setInterval(function () {
        var before = ui.activeTab;
        syncTabs();
        if (before !== ui.activeTab) renderActive();
        else if (before === "keyshop") renderKeyshop();
        else if (before === "rudolph") renderRudolph();
        else if (before === "lucky15") renderLucky15();
        if (before !== "keyshop") renderKeyshopModal();
      }, 60000);
    };

    ui.render = function () {
      renderActive();
      syncTabs();
    };
    ui.openTab = switchTab;
    ui._stateKey = STATE_KEY;
    ui._save = saveSpecial;
    return ui;
  }

  var api = {
    SALE_ENDS: SALE_ENDS, SALE_LABELS: SALE_LABELS, SOURCES: SOURCES, AS_OF: AS_OF, DISCLAIMER: DISCLAIMER,
    KEY_BOXES: KEY_BOXES, KEY_TIERS: KEY_TIERS, KEY_AVG: KEY_AVG, GAUGE_MAX: GAUGE_MAX, KEY_MULT_SEQ: KEY_MULT_SEQ, KEY_COPIER: KEY_COPIER,
    KEY_EXCHANGES: KEY_EXCHANGES,
    RUDOLPH_COUNTS: RUDOLPH_COUNTS, RUDOLPH_TIERS: RUDOLPH_TIERS, RUDOLPH_REWARDS: RUDOLPH_REWARDS, RUDOLPH_TICKETS: RUDOLPH_TICKETS,
    LUCKY15_ITEMS: LUCKY15_ITEMS, LUCKY15_OFFICIAL_AVG_BP: LUCKY15_OFFICIAL_AVG_BP,
    makeFullState: makeFullState, makeKeyshopState: makeKeyshopState, makeRudolphState: makeRudolphState, makeLucky15State: makeLucky15State,
    drawKeyTier: drawKeyTier, buyKeyBox: buyKeyBox, openKeyBox: openKeyBox, openKeyBoxes: openKeyBoxes,
    findExchange: findExchange, expectedSingle: expectedSingle, expectedDoubleBest: expectedDoubleBest,
    startKeyExchange: startKeyExchange, useKeyCopier: useKeyCopier, chooseDoubleReward: chooseDoubleReward, resolveSecondChoice: resolveSecondChoice,
    createRudolphBoard: createRudolphBoard, rudolphRemaining: rudolphRemaining, openedRudolphCount: openedRudolphCount,
    buyRudolphTickets: buyRudolphTickets, openRudolphCell: openRudolphCell, resolveRudolphCell: resolveRudolphCell,
    resolveLucky7: resolveLucky7, resetRudolphBoard: resetRudolphBoard,
    createLucky15Board: createLucky15Board, openLucky15: openLucky15, autoOpenLucky15: autoOpenLucky15, resetLucky15Board: resetLucky15Board, lucky15Remaining: lucky15Remaining,
    isActive: isActive, createUI: createUI
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FCPSSpecial = api;
})(typeof window !== "undefined" ? window : globalThis);
