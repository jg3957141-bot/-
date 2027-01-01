/* ==========================================================================
   FC 카드팩 시뮬레이터 — 개봉 엔진 (브라우저 + Node 테스트 공용) · v12 (2027 신년)
   - data.js(window.FCPS_DATA)의 선수단·확률·BP 분포로 가상 개봉을 수행
   - 실제 결제·재화 없음, 비공식 팬 시뮬레이터
   ========================================================================== */
(function (root) {
  "use strict";

  const TIER_DEFS = [
    { key: "ultra", label: "초대박", min: 150 },
    { key: "big", label: "대박", min: 50 },
    { key: "rare", label: "희귀", min: 15 },
    { key: "common", label: "일반", min: 0 },
  ];

  function tierOf(valueEok) {
    for (let i = 0; i < TIER_DEFS.length; i++) {
      if (valueEok >= TIER_DEFS[i].min) return TIER_DEFS[i];
    }
    return TIER_DEFS[TIER_DEFS.length - 1];
  }

  function tierByKey(key) {
    return TIER_DEFS.find(function (t) { return t.key === key; }) || TIER_DEFS[TIER_DEFS.length - 1];
  }

  /* 패키지 정의 — 2027-01-01(금) 00:05 확률 공시 · 05:53 시세 기준 (fconlab.com 공개 데이터) */
  const PACK_DEFS = [
    {
      id: "fco2701",
      kind: "fcofortune",
      isNew: true,
      ingame: true,
      cur: "cash",
      name: "[FCO 전용] 2027 신년 운세 패키지 + 2027 신년 금고",
      short: "FCO 전용 운세 패키지 + 금고",
      line: "게임 안 상점(FCO) 전용 · [선수운]+[재물운]+[11강 20%] 금고 3상자 모두 지급",
      fc: 99000,
      tags: ["FCO 전용", "인게임", "캐시", "신년"],
      limit: "PC 게임 안 상점 전용 · 계정당 1회 · 27.01.01 00:00 ~ 01.15 08:00",
      refAvg: 27.8,
      note: "FC 온라인 PC 게임 안 상점 전용(99,000 CASH · 캐시 결제·선물 불가) · 계정당 1회 · 2027.01.15(금) 08:00 종료 (웹상점 실측 2027-01-01 08:39~08:49). [선수운] 2027 신년 운세 상자 + [재물운] 2027 신년 운세 상자 + [11강 20%] 2027 신년 금고 3종 모두 지급. fconlab 기준 평균 27.8억 BP(수수료 전) · 수수료 30% 차감 시 24.1억 BP. 게임 안 상점에만 판매 시작 시각이 표기되어 미확인 → 01.01 00:00으로 가정.",
    },
    {
      id: "fortune2701",
      kind: "fortune",
      isNew: true,
      name: "2027 신년 운세 패키지",
      short: "2027 신년 운세 패키지",
      line: "[선수운] 상자 + [재물운] 상자 2종 모두 지급 · FCO·FCOM·WEB 각 1회",
      fc: 9900,
      tags: ["운세 상자", "선수운+재물운", "신년"],
      limit: "FCO·FCOM·WEB 각 1회 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 15.4,
      note: "[선수운] 2027 신년 운세 상자: 89.9% [길] ICON TM 포함 Top Price 610 (9~10강, 112+) · 10% [대길] 26KB 포함 Top Price 290 (11강, 117+) · 0.1% [천운] ICON TM, DR, 26KB Top Price 160 (11강, 119+). [재물운] 2027 신년 운세 상자: 89.9% [길] BP 카드 5억 · 10% [대길] BP 카드 20억 · 0.1% [천운] BP 카드 50억. 두 상자 모두 지급.",
    },
    {
      id: "vault2701",
      kind: "vault",
      isNew: true,
      name: "[11강 20%] 2027 신년 금고",
      short: "2027 신년 금고 (11강 20%)",
      line: "11강 선수팩 20% + 행운의 BP 카드 ×30 80%",
      fc: 9900,
      tags: ["11강 20%", "금고", "신년"],
      limit: "구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 12.4,
      note: "80% 행운의 BP 카드 (3000만~5000만) ×30 (5000만 15% · 4000만 45% · 3000만 40%) · 11.44% SPT 포함 Top Price 240 (11강, 118+) · 6.7% 26UP, UC 포함 Top Price 190 (11강, 118+) · 1.86% DR, 26KB Top Price 80 (11강, 118+).",
    },
    {
      id: "luckbox2701",
      kind: "luckbox",
      isNew: true,
      name: "[1/N] 2027 운수대통 상자",
      short: "2027 운수대통 상자 [1/N]",
      line: "10%씩 10종: [운수대통] 당첨 상자 · Top Price 3종 · BP 카드 4.5~5억 6종",
      fc: 7900,
      tags: ["1/N", "운수대통", "신년"],
      limit: "구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 11.6,
      note: "10% [운수대통] 당첨 상자(6% DR·26KB Top 40 11강 · 10% 26UP Top 35 11강 · 20% UC 포함 Top 210 11강 · 44% ICON TM 포함 Top 120 10강 · 20% UC 포함 Top 40 10강) · 10% SPT 포함 Top Price 400 (10~11강, 115+) · 10% DR 포함 Top Price 210 (9~10강, 115+) · 10% ICON TM 포함 Top Price 360 (8~9강, 115+) · 각 10% BP 카드 5억 / 4.9억 / 4.8억 / 4.7억 / 4.6억 / 4.5억.",
    },
    {
      id: "heung2701_3",
      kind: "heung2701",
      count: 3,
      isNew: true,
      name: "[박씨 2개 = 대박] 2027 새해맞이 흥부네 하우스 X 3",
      short: "2027 흥부네 하우스 X 3",
      line: "3회 독립 추첨 · 선수팩 50% + 박씨 50% · 정가 5,700 → 5,500 할인",
      fc: 5500,
      tags: ["×3 묶음", "박씨 2개 교환", "신년"],
      limit: "정가 5,700 FC → 5,500 FC 할인 · 구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 6.8,
      note: "정가 5,700 FC → 5,500 FC 할인 구성 · 2027 새해맞이 흥부네 하우스 1개입 ×3 독립 추첨. 한 번에 0.41% DR, 26KB Top 85(11강) · 0.82% 26UP, UC Top 260(11강, 118+) · 1.7191% SPT 포함 Top 900(11강, 110+) · 5.3301% DR 포함 Top 630(10강, 110+) · 20.48% DR 포함 Top 290(8~9강, 110+) · 21.2408% DR 포함 Top 100(1~7강, 110+) ×4 · 50% [27.1] 제비가 물어다준 박씨(2개 모아 [박씨 2개] 흥부의 대박 교환 · ~27.02.04 점검 전).",
    },
    {
      id: "heung2701_1",
      kind: "heung2701",
      count: 1,
      isNew: true,
      name: "[박씨 2개 = 대박] 2027 새해맞이 흥부네 하우스",
      short: "2027 흥부네 하우스 (단품)",
      line: "1개입 · 선수팩 50% + 박씨 50% (2개 모아 흥부의 대박 교환)",
      fc: 1900,
      tags: ["박씨 2개 교환", "단품", "신년"],
      limit: "구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 2.27,
      note: "한 번에 0.41% DR, 26KB Top 85(11강) · 0.82% 26UP, UC Top 260(11강, 118+) · 1.7191% SPT 포함 Top 900(11강, 110+) · 5.3301% DR 포함 Top 630(10강, 110+) · 20.48% DR 포함 Top 290(8~9강, 110+) · 21.2408% DR 포함 Top 100(1~7강, 110+) ×4 · 50% [27.1] 제비가 물어다준 박씨(2개 모아 [박씨 2개] 흥부의 대박 교환 · ~27.02.04 점검 전). X 3 묶음은 10만원당 BP 효율이 더 높음.",
    },
    {
      id: "uc1000_2701",
      kind: "pool",
      pool: "i26014",
      isNew: true,
      name: "UC 포함 Top Price 1000 (5~10강, 106+)",
      short: "UC 포함 Top Price 1000",
      line: "5~10강 · TOP 1,000 · 1강 OVR 106+ · 14클래스",
      fc: 1250,
      tags: ["5~10강", "TOP 1000", "106+"],
      limit: "구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00",
      refAvg: 1.46,
      note: "UC, WS, WG, PTG, 25UCL, 26FSL, CH, NO.7, TK, SPT, DCB, FAC, 26HEROES, 25DP 14개 클래스 · 1강 OVR 106+ · 5~10강 기준가 순위 상위 1,000명(피온랩 집계 1,000행 · 행마다 강화 등급).",
    },
    {
      id: "luckbag2701",
      kind: "luckbag",
      isNew: true,
      name: "2027 신년 복주머니",
      short: "2027 신년 복주머니",
      line: "복주머니 1개 (1개=행운의 BP 카드 2.5억~5억 · 모아서 5/10/20/30개 교환)",
      fc: 4900,
      tags: ["복주머니", "모아 교환", "신년"],
      limit: "구매 제한 없음 · 27.01.01 00:00 ~ 01.28 08:00 · 교환 ~27.02.04 점검 전",
      refAvg: 2.7,
      note: "2027 신년 복주머니 1개 100%. 2월 4일 점검 전까지 PC·모바일 게임 상점의 상품 잠금상자에서 교환: 1개→행운의 BP 카드(2.5억~5억), 5개→볼록한 복주머니, 10개→두둑한 복주머니, 20개→빵빵한 복주머니, 30개→[동일확률] 초대왕 복주머니. 모아 교환 시뮬은 상단 '🧧 복주머니 교환' 탭에서.",
    },
    {
      id: "icon138",
      kind: "pool",
      pool: "i26009",
      isNew: true,
      name: "[26/12/31 기준] ICON TM 포함 11강 선수팩 (최종 OVR 138+)",
      short: "ICON TM 포함 11강 138+ 선수팩",
      line: "11강 확정 · 최종 OVR 138+ · 665명 · ICON TM 포함 24클래스",
      fc: 14900,
      tags: ["11강 확정", "OVR 138+", "665명", "D-7"],
      limit: "FCO·FCOM·WEB 각 2회 (총 6회) · 27.01.01 00:00 ~ 01.07 08:00",
      refAvg: 21.1,
      note: "[26/12/31 기준] 최종 OVR 138+ 선수 665명 11강 확정 확률표(ICON TM 129명 포함 24클래스 · 확률은 순위 구간별 공시값). 판매 2027.01.01(금) 00:00 ~ 01.07(목) 08:00 (D-7) · 총 6회(FCO·FCOM·WEB 각 2회).",
    },
  ];

  /* 강화 등급별 OVR 보정표 — fconlab players.js와 동일 (1강 기준 OVR + C[lv] - C[1]) */
  const OVR_TABLE = [0, 3, 4, 5, 7, 9, 11, 14, 18, 20, 22, 24, 27, 30];
  function ovrAt(ovr1, lv) {
    if (!ovr1 || !OVR_TABLE[lv]) return ovr1 || 0;
    return ovr1 + OVR_TABLE[lv] - OVR_TABLE[1];
  }

  /* BP 금액(억 단위) → 표시 문자열 ("11.3억 BP" / "3,750만 BP") */
  function fmtBpAmount(eok) {
    if (eok >= 1) {
      const v = Math.round(eok * 100) / 100;
      return v.toLocaleString("ko-KR") + "억 BP";
    }
    const man = Math.round(eok * 10000);
    return man.toLocaleString("ko-KR") + "만 BP";
  }

  function createEngine(DATA) {
    if (!DATA || !DATA.pools || !DATA.misc) throw new Error("FCPS_DATA missing");

    /* 확률 누적합 테이블 (풀마다 1회 계산) */
    const poolCache = {};
    function getPool(key) {
      if (poolCache[key]) return poolCache[key];
      const raw = DATA.pools[key];
      if (!raw) throw new Error("unknown pool: " + key);
      const rawLv = raw.lvRef || 11;
      const items = [];
      let acc = 0;
      for (let i = 0; i < raw.players.length; i++) {
        const p = raw.players[i];
        const prob = p[3];
        acc += prob;
        items.push({
          rank: i + 1, name: p[0], season: p[1], price: p[2], prob: prob, cum: acc,
          spid: p[4] || null, pos: p[5] || "", ovr1: p[6] || 0, pay: p[7] || 0, nation: p[8] || "",
          probLabel: p[9] || ((Math.round(prob * 10000) / 10000) + "%"),
          lv: p[10] || rawLv,
        });
      }
      const pool = { key: key, items: items, total: acc, bands: raw.bands, ev: raw.ev,
        lvRef: rawLv, lvLabel: raw.lvLabel || "", mixedLv: !!raw.mixedLv };
      poolCache[key] = pool;
      return pool;
    }

    function drawFromPool(key, rnd) {
      const pool = getPool(key);
      const r = (rnd || Math.random)() * pool.total;
      // 이진 탐색
      let lo = 0, hi = pool.items.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (pool.items[mid].cum < r) lo = mid + 1;
        else hi = mid;
      }
      const it = pool.items[lo];
      /* 강화 등급: 행별 lv(혼합 풀) → 풀 lvRef(11강/10강/7강) */
      const lvRef = it.lv || pool.lvRef || 11;
      const sm = DATA.seasonMeta && DATA.seasonMeta[it.season];
      return {
        kind: "player",
        name: it.name,
        season: it.season,
        seasonLabel: (DATA.seasons && DATA.seasons[it.season]) || String(it.season).toUpperCase(),
        seasonId: sm ? sm.id : null,
        seasonImg: sm ? sm.img : "",
        spid: it.spid,
        pid: it.spid ? it.spid % 1000000 : null,
        pos: it.pos,
        pay: it.pay,
        nation: it.nation,
        ovr1: it.ovr1,
        ovrRef: lvRef,
        ovr: ovrAt(it.ovr1, lvRef),
        lv: pool.lvLabel || (lvRef + "강"),
        rank: it.rank,
        rankMax: pool.items.length,
        value: it.price,
        feeable: true,
        bonus: false,
        pool: key,
      };
    }

    function drawWeighted(rows, rnd) {
      const total = rows.reduce(function (s, r) { return s + r.p; }, 0);
      let r = (rnd || Math.random)() * total;
      for (let i = 0; i < rows.length; i++) {
        r -= rows[i].p;
        if (r <= 0) return rows[i];
      }
      return rows[rows.length - 1];
    }

    /* 행운의 BP 카드 금액 분포(공시 원문) — ①3000만~5000만 ②2.5억~5억 ③15억~30억 ④35억~70억 */
    function drawBpRange(rangeKey, rnd) {
      const spec = DATA.misc.bpRanges && DATA.misc.bpRanges[rangeKey];
      if (!spec) throw new Error("unknown bpRange: " + rangeKey);
      const total = spec.rows.reduce(function (s, r) { return s + r[1]; }, 0);
      let r = (rnd || Math.random)() * total;
      for (let i = 0; i < spec.rows.length; i++) {
        r -= spec.rows[i][1];
        if (r <= 0) return spec.rows[i][0]; // 억 단위
      }
      return spec.rows[spec.rows.length - 1][0];
    }

    function makeBpCard(name, amountEok) {
      return {
        kind: "bp",
        name: name,
        amountText: fmtBpAmount(amountEok),
        value: amountEok,
        feeable: false,
        bonus: false,
      };
    }

    function makeSeedCard() {
      return { kind: "seed", name: "제비가 물어다준 박씨", amountText: "×1", value: 0, feeable: false, bonus: false, seedCount: 1 };
    }

    /* 상자 구성 행 하나를 결과 카드로 푼다 */
    function resolveRow(hit, rnd, out) {
      const k = hit.kind;
      if (k === "pool") {
        const cnt = hit.count || 1;
        for (let i = 0; i < cnt; i++) out.push(drawFromPool(hit.pool, rnd));
      } else if (k === "bp") {
        out.push(makeBpCard("BP 카드", hit.amount));
      } else if (k === "bpRange") {
        const v = drawBpRange(hit.range, rnd);
        const label = (DATA.misc.bpRanges[hit.range] || {}).label || "행운의 BP 카드";
        out.push(makeBpCard(label, v));
      } else if (k === "bpRange30") {
        let sum = 0;
        for (let i = 0; i < 30; i++) sum += drawBpRange(hit.range, rnd);
        sum = Math.round(sum * 100) / 100;
        out.push(makeBpCard("행운의 BP 카드 (3000만~5000만) ×30", sum));
      } else if (k === "jackpot") {
        const jp = DATA.misc.luckbox.jackpot;
        const h2 = drawWeighted(jp.rows, rnd);
        resolveRow(h2, rnd, out);
      } else if (k === "multi") {
        (hit.parts || []).forEach(function (part) {
          const cnt = part.count || 1;
          for (let i = 0; i < cnt; i++) out.push(drawFromPool(part.pool, rnd));
        });
      } else if (k === "seed") {
        out.push(makeSeedCard());
      }
    }

    function drawSpecRows(rows, rnd, out) {
      const hit = drawWeighted(rows, rnd);
      resolveRow(hit, rnd, out);
    }

    /* 한 번의 '까기' 결과(카드 배열)를 만든다 */
    function drawPack(packOrId, rnd) {
      const pack = typeof packOrId === "string"
        ? PACK_DEFS.find(function (p) { return p.id === packOrId; })
        : packOrId;
      if (!pack) throw new Error("unknown pack");
      const out = [];

      if (pack.kind === "pool") {
        out.push(drawFromPool(pack.pool, rnd));
      } else if (pack.kind === "fortune" || pack.kind === "fcofortune") {
        /* 2027 신년 운세 패키지: [선수운] + [재물운] 두 상자 모두 지급 (+ FCO 전용은 [11강 20%] 금고 추가) */
        DATA.misc.fortune.boxes.forEach(function (box) {
          drawSpecRows(box.rows, rnd, out);
        });
        if (pack.kind === "fcofortune") drawSpecRows(DATA.misc.vault.rows, rnd, out);
      } else if (pack.kind === "vault") {
        drawSpecRows(DATA.misc.vault.rows, rnd, out);
      } else if (pack.kind === "luckbox") {
        drawSpecRows(DATA.misc.luckbox.rows, rnd, out);
      } else if (pack.kind === "heung2701") {
        const n = pack.count || 1;
        for (let d = 0; d < n; d++) drawSpecRows(DATA.misc.heung2701.rows, rnd, out);
      } else if (pack.kind === "luckbag") {
        out.push({
          kind: "luckbag",
          name: "2027 신년 복주머니",
          amountText: "×1개",
          value: DATA.misc.luckbag.unitValue,
          feeable: false,
          bonus: false,
        });
      }

      for (let i = 0; i < out.length; i++) {
        const c = out[i];
        c.tier = tierOf(c.value);
        c.tierKey = c.tier.key;
        c.tierLabel = c.tier.label;
      }
      return out;
    }

    /* 구성 행 기대값(수수료 전 / 수수료 대상 선수 비중) */
    function rowsEV(rows) {
      let gross = 0, player = 0;
      (rows || []).forEach(function (r) {
        const w = r.p / 100;
        if (r.kind === "pool") {
          const e = getPool(r.pool).ev * (r.count || 1);
          gross += w * e; player += w * e;
        } else if (r.kind === "bp") {
          gross += w * r.amount;
        } else if (r.kind === "bpRange") {
          gross += w * DATA.misc.bpRanges[r.range].ev;
        } else if (r.kind === "bpRange30") {
          gross += w * 30 * DATA.misc.bpRanges[r.range].ev;
        } else if (r.kind === "jackpot") {
          const e = rowsEV(DATA.misc.luckbox.jackpot.rows);
          gross += w * e.gross; player += w * e.player;
        } else if (r.kind === "multi") {
          (r.parts || []).forEach(function (part) {
            const e = getPool(part.pool).ev * (part.count || 1);
            gross += w * e; player += w * e;
          });
        }
        /* seed: 교환 재화 — 가치 미산정(0) */
      });
      return { gross: gross, player: player };
    }

    /* 패키지 기대값 (수수료 전 / 수수료 대상 선수 비중) */
    function packExpectation(packOrId) {
      const pack = typeof packOrId === "string"
        ? PACK_DEFS.find(function (p) { return p.id === packOrId; })
        : packOrId;
      if (pack.kind === "pool") {
        const e = getPool(pack.pool).ev;
        return { gross: e, player: e };
      }
      if (pack.kind === "fortune" || pack.kind === "fcofortune") {
        let gross = 0, player = 0;
        DATA.misc.fortune.boxes.forEach(function (box) {
          const e = rowsEV(box.rows); gross += e.gross; player += e.player;
        });
        if (pack.kind === "fcofortune") {
          const e = rowsEV(DATA.misc.vault.rows); gross += e.gross; player += e.player;
        }
        return { gross: gross, player: player };
      }
      if (pack.kind === "vault") return rowsEV(DATA.misc.vault.rows);
      if (pack.kind === "luckbox") return rowsEV(DATA.misc.luckbox.rows);
      if (pack.kind === "heung2701") {
        const n = pack.count || 1;
        const e = rowsEV(DATA.misc.heung2701.rows);
        return { gross: e.gross * n, player: e.player * n };
      }
      if (pack.kind === "luckbag") {
        return { gross: DATA.misc.luckbag.unitValue, player: 0 };
      }
      return { gross: 0, player: 0 };
    }

    /* 패키지가 참조하는 선수 풀 키 목록 (확률표 탭 구성용) */
    function poolKeysOfPack(packOrId) {
      const pack = typeof packOrId === "string"
        ? PACK_DEFS.find(function (p) { return p.id === packOrId; })
        : packOrId;
      const keys = [];
      function add(k) { if (k && keys.indexOf(k) < 0) keys.push(k); }
      function scan(rows) {
        (rows || []).forEach(function (r) {
          if (r.pool) add(r.pool);
          if (r.parts) r.parts.forEach(function (p) { add(p.pool); });
        });
      }
      if (pack.kind === "pool") add(pack.pool);
      else if (pack.kind === "fortune" || pack.kind === "fcofortune") {
        DATA.misc.fortune.boxes.forEach(function (b) { scan(b.rows); });
        if (pack.kind === "fcofortune") scan(DATA.misc.vault.rows);
      } else if (pack.kind === "vault") scan(DATA.misc.vault.rows);
      else if (pack.kind === "luckbox") { scan(DATA.misc.luckbox.rows); scan(DATA.misc.luckbox.jackpot.rows); }
      else if (pack.kind === "heung2701") scan(DATA.misc.heung2701.rows);
      else if (pack.kind === "luckbag") (DATA.misc.luckbag.tiers || []).forEach(function (t) { scan(t.rows); });
      return keys;
    }

    function rowToProbLine(r, extraDesc) {
      return { chance: r.label || (r.p + "%"), name: r.desc || r.pool || "", desc: extraDesc || "넥슨 공시 확률 원문 기준" };
    }

    /* 확률표 팝업용 행 만들기 — 모든 패키지 공통 형식 [{chance, name, desc} | {head}] */
    function probRows(packOrId) {
      const pack = typeof packOrId === "string"
        ? PACK_DEFS.find(function (p) { return p.id === packOrId; })
        : packOrId;
      const rows = [];
      const fmtPrice = function (v) { return v >= 1 ? (Math.round(v * 10) / 10).toLocaleString("ko-KR") + "억" : Math.round(v * 10000).toLocaleString("ko-KR") + "만"; };
      if (pack.kind === "pool") {
        const pool = getPool(pack.pool);
        pool.bands.forEach(function (b) {
          rows.push({
            chance: b.cnt === 1 ? b.label : "각 " + b.label,
            name: b.from === b.to ? b.from + "위" : b.from + "~" + b.to + "위",
            desc: "상위 예: " + b.top + " " + fmtPrice(b.topPrice) + (b.cnt > 1 ? " · " + b.cnt + "명" : ""),
          });
        });
      } else if (pack.kind === "fortune" || pack.kind === "fcofortune") {
        DATA.misc.fortune.boxes.forEach(function (box) {
          rows.push({ head: box.name });
          box.rows.forEach(function (r) { rows.push(rowToProbLine(r)); });
        });
        if (pack.kind === "fcofortune") {
          rows.push({ head: "[11강 20%] 2027 신년 금고" });
          DATA.misc.vault.rows.forEach(function (r) { rows.push(rowToProbLine(r)); });
        }
      } else if (pack.kind === "vault") {
        DATA.misc.vault.rows.forEach(function (r) { rows.push(rowToProbLine(r)); });
        rows.push({ chance: "확률 상세", name: "행운의 BP 카드 (3000만~5000만) ×30", desc: "5000만 BP 15% · 4000만 BP 45% · 3000만 BP 40% (1장당 평균 3,750만 BP) ×30장" });
      } else if (pack.kind === "luckbox") {
        DATA.misc.luckbox.rows.forEach(function (r) { rows.push(rowToProbLine(r)); });
        rows.push({ head: "[운수대통] 당첨 상자 안 구성 (10%로 당첨)" });
        DATA.misc.luckbox.jackpot.rows.forEach(function (r) { rows.push(rowToProbLine(r)); });
      } else if (pack.kind === "heung2701") {
        DATA.misc.heung2701.rows.forEach(function (r) {
          rows.push({ chance: r.label, name: r.desc, desc: r.kind === "seed" ? "박씨 1개 → BP 카드 8300만 · 2개 → [박씨 2개] 흥부의 대박 교환 (가치 미산정)" : "넥슨 공시 확률 원문 기준" });
        });
        rows.push({ head: "[박씨 2개] 흥부의 대박 교환 구성" });
        (DATA.misc.heung2701.exchange[1].rows || []).forEach(function (r) { rows.push({ chance: r.label, name: r.desc, desc: "박씨 2개 소모 · 넥슨 공시 확률 원문 기준" }); });
      } else if (pack.kind === "luckbag") {
        rows.push({ chance: "100%", name: "2027 신년 복주머니 ×1", desc: "교환 재화 — 2월 4일 점검 전까지 게임 상점 상품 잠금상자에서 교환" });
        (DATA.misc.luckbag.tiers || []).forEach(function (t) {
          rows.push({ chance: t.need + "개", name: t.name, desc: "모아 교환 보상 · 평균 " + t.avgNet + "억 BP (수수료 30% 차감 기준) · 🧧 복주머니 교환 탭에서 시뮬" });
        });
      }
      return rows;
    }

    return {
      DATA: DATA,
      PACKS: PACK_DEFS,
      getPool: getPool,
      drawFromPool: drawFromPool,
      drawPack: drawPack,
      packExpectation: packExpectation,
      probRows: probRows,
      poolKeysOfPack: poolKeysOfPack,
      rowsEV: rowsEV,
      tierOf: tierOf,
      tierByKey: tierByKey,
      ovrAt: ovrAt,
      fmtBpAmount: fmtBpAmount,
      OVR_TABLE: OVR_TABLE,
      TIER_DEFS: TIER_DEFS,
    };
  }

  const api = { createEngine: createEngine, tierOf: tierOf, ovrAt: ovrAt, fmtBpAmount: fmtBpAmount, OVR_TABLE: OVR_TABLE, TIER_DEFS: TIER_DEFS, PACK_DEFS: PACK_DEFS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FCPSEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
