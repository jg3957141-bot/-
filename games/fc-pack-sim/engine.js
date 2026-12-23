/* ==========================================================================
   FC 카드팩 시뮬레이터 — 개봉 엔진 (브라우저 + Node 테스트 공용)
   - data.js(window.FCPS_DATA)의 선수단·확률·BP 카드 분포로 가상 개봉을 수행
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

  /* 패키지 정의 — 2026-12-23 넥슨 공지(12/23 갱신) 판매 중 상품 기준 */
  const PACK_DEFS = [
    {
      id: "p210",
      kind: "pool",
      pool: "p210",
      isNew: true,
      name: "[9~11월] DR, 26KB, 26UP, UC Top Price 210 (11강, 117+)",
      short: "DR·26KB·26UP·UC Top 210",
      line: "11강 · TOP 210 · 1강 OVR 117+ · 4클래스",
      fc: 14900,
      tags: ["11강", "TOP 210", "117+", "신규"],
      limit: "신규 · 계정당 3회 · 12.23 08:00 ~ 12.31 00:00",
      refAvg: 20.3,
      note: "DR, 26KB, 26UP, UC 4개 클래스 11강 선수 중 기준가 상위 210위",
    },
    {
      id: "p140",
      kind: "pool",
      pool: "p140",
      isNew: true,
      name: "[5~7월] SPT, 26FSL, PTG, TK Top Price 140 (11강, 112+)",
      short: "SPT·26FSL·PTG·TK Top 140",
      line: "11강 · TOP 140 · 1강 OVR 112+ · 4클래스",
      fc: 12900,
      tags: ["11강", "TOP 140", "112+", "신규"],
      limit: "신규 · 계정당 3회 · 12.23 08:00 ~ 12.31 00:00",
      refAvg: 17.1,
      note: "SPT, 26FSL, PTG, TK 4개 클래스 11강 선수 중 기준가 상위 140위",
    },
    {
      id: "p135",
      kind: "pool",
      pool: "p135",
      isNew: true,
      name: "[2~4월] WG, 25UCL, 26HEROES Top Price 135 (11강, 109+)",
      short: "WG·25UCL·26HEROES Top 135",
      line: "11강 · TOP 135 · 1강 OVR 109+ · 3클래스",
      fc: 9900,
      tags: ["11강", "TOP 135", "109+", "신규"],
      limit: "신규 · 계정당 3회 · 12.23 08:00 ~ 12.31 00:00",
      refAvg: 13.2,
      note: "WG, 25UCL, 26HEROES 3개 클래스 11강 선수 중 기준가 상위 135위",
    },
    {
      id: "banban1",
      kind: "banban",
      count: 1,
      isNew: true,
      name: "행운의 반반 BP 카드 (1억 or 3억 각 50%) + 미니 보너스팩",
      short: "행운의 반반 BP + 미니 보너스팩",
      line: "BP 1억/3억 각 50% + [미니 보너스] Top Price 1406 (11강)",
      fc: 1900,
      tags: ["1억/3억 50%", "미니 보너스팩", "신규"],
      limit: "신규 · 계정당 5회 · 12.23 08:00 ~ 12.31 00:00",
      refAvg: 2.07,
      note: "메인 BP 카드 100% + 미니 보너스 선수팩 100%",
    },
    {
      id: "banban3",
      kind: "banban",
      count: 3,
      isNew: true,
      name: "[3개 묶음] 행운의 반반 BP 카드 (1억 or 3억 각 50%) + 미니 보너스팩",
      short: "행운의 반반 BP 3개 묶음",
      line: "1개입 ×3 · BP 1억/3억 각 50% + 미니 보너스팩 ×3",
      fc: 5500,
      tags: ["3개 묶음", "1억/3억 50%", "신규"],
      limit: "신규 · 계정당 5회 · 12.23 08:00 ~ 12.31 00:00",
      refAvg: 6.15,
      note: "1개입 3묶음 — 1개입보다 10만원당 BP 효율이 더 좋은 구성",
    },
    {
      id: "box11",
      kind: "box11",
      isNew: false,
      name: "[11강 20%] 11강팩 or BP 상자 패키지",
      short: "11강팩 or BP 상자 패키지",
      line: "상자 1개 + [동일확률] 26KB Top Price ALL (1~7강) ×3",
      fc: 9900,
      tags: ["11강 20%", "BP 80%", "기존"],
      limit: "기존 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 7.75,
      note: "80% 확률로 행운의 BP 카드 55장, 20% 확률로 11강 선수팩",
    },
    {
      id: "sugar1",
      kind: "sugar",
      count: 1,
      isNew: false,
      name: "눈꽃 설탕 단지",
      short: "눈꽃 설탕 단지 (1개)",
      line: "단지 1개 · 눈꽃 설탕 최대 200개",
      fc: 2000,
      tags: ["설탕 1~200개", "기존 인기"],
      limit: "기존 · 12.10 08:00 ~ 12.31 00:00",
      refAvg: 1.16,
      unitValue: 0.4885,
      note: "눈꽃 설탕 1개당 환산 참고가 약 4,885만 BP (피온랩 집계)",
    },
    {
      id: "sugar5",
      kind: "sugar",
      count: 5,
      isNew: false,
      name: "[5개 묶음] 눈꽃 설탕 단지",
      short: "눈꽃 설탕 단지 5개 묶음",
      line: "단지 5개 · 눈꽃 설탕 최대 1,000개",
      fc: 9900,
      tags: ["5개 묶음", "기존 인기"],
      limit: "기존 · 12.10 08:00 ~ 12.31 00:00",
      refAvg: 8.01,
      unitValue: 0.6722,
      note: "5개 묶음은 단지당 환산 가치가 더 높게 계산됨 (1개당 약 6,722만 BP, 피온랩 집계)",
    },
    /* ---------- v9: 웹상점 기존 패키지 6종 (2026-12-23 넥슨 공지 12/23 갱신 · 판매 11.26 08:00 ~ 12.30 23:59) ---------- */
    {
      id: "edition",
      kind: "edition",
      isNew: false,
      name: "[확정 에디션] DR, 26KB, 26UP 10~11강 확정 패키지",
      short: "확정 에디션 DR·26KB·26UP 10~11강",
      line: "확정 상자 1개 + DR Top ALL ×3 + 26KB Top ALL ×3 + 쓸돌 코인 ×30",
      fc: 14900,
      tags: ["10~11강 확정", "DR·26KB·26UP", "기존"],
      limit: "기존 · 계정당 3회 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 16.5,
      note: "[DR, 26KB, 26UP 100%] 10~11강 확정 상자 구성: 0.745% DR Top 30(11강, 121+) · 13.4054% 26KB 11강 + 10억 BP · 20.432% 26UP Top 100(11강, 116+) · 65.4176% DR·26KB·26UP Top 60(10강, 116+). 확정 동봉: DR Top Price ALL (1~7강) ×3 + [동일확률] 26KB Top Price ALL (1~7강) ×3 + 쓸돌 코인 ×30(가치 미산정).",
    },
    {
      id: "star3",
      kind: "star3",
      isNew: false,
      name: "[DR, 26KB 11강 기회] 3스타 선수팩 맛집 찾기 패키지",
      short: "3스타 선수팩 맛집 찾기 패키지",
      line: "3스타 상자 1개 + DR Top ALL ×3 + 26KB Top ALL ×3 + 쓸돌 코인 ×30",
      fc: 14900,
      tags: ["3스타", "DR·26KB 11강", "기존"],
      limit: "기존 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 13.5,
      note: "[DR, 26KB 11강 기회] 3스타 선수팩 맛집 찾기 구성: 2.72% [★★★] DR, 26KB, 26UP, UC Top 180(11강, 118+) · 16.5% [★★] DR 포함 Top 120(10강, 118+) · 30.78% [★★] DR 포함 Top 100(8~9강, 118+) · 50% [★] BP 카드 6억. 확정 동봉: DR Top Price ALL (1~7강) ×3 + [동일확률] 26KB Top Price ALL (1~7강) ×3 + 쓸돌 코인 ×30(가치 미산정).",
    },
    {
      id: "dblbox",
      kind: "dblbox",
      isNew: false,
      name: "[DR, 26KB 8~9강팩 확정] 더블 선수팩 상자",
      short: "더블 선수팩 상자 (8~9강 확정)",
      line: "UC 포함 Top 1000 (10~11강, 115+) + DR, 26KB Top 165 (8~9강) 확정 2종",
      fc: 7900,
      tags: ["2종 확정", "8~9강팩", "기존"],
      limit: "기존 · 계정당 1회 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 7.83,
      note: "UC 포함 Top Price 1000 (10~11강, 115+) 100% + DR, 26KB Top Price 165 (8~9강) 100% 2종 확정 지급 + 쓸돌 코인 ×16(가치 미산정).",
    },
    {
      id: "heung1",
      kind: "heung",
      count: 1,
      isNew: false,
      name: "[박씨 2개 = 대박] 흥부네 DR 하우스",
      short: "흥부네 DR 하우스 (단품)",
      line: "단품 1개 · 선수팩 40% + 박씨 60% (2개 모아 흥부의 대박 교환)",
      fc: 1900,
      tags: ["박씨 2개 교환", "단품", "기존"],
      limit: "기존 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 0.8343,
      note: "0.25% DR, 26KB Top 80(11강) · 0.428% 26UP·UC Top 290(11강, 118+) · 1.9191% SPT 포함 Top 1200(11강, 109+) · 2.4101% 26UP 포함 Top 810(10강, 109+) · 3.65% 26UP 포함 Top 540(8~9강, 109+) · 31.3428% 26UP 포함 Top 150(1~7강, 109+) ×3 · 60% [26.11] 제비가 물어다준 박씨(값 미산정 · 2개 모아 [박씨 2개] 흥부의 대박 교환) + 쓸돌 코인 ×4.",
    },
    {
      id: "heung3",
      kind: "heung",
      count: 3,
      isNew: false,
      name: "[박씨 2개 = 대박] 흥부네 DR 하우스 X3",
      short: "흥부네 DR 하우스 X3 (3개 묶음)",
      line: "흥부네 DR 하우스 ×3 · 선수팩 40% + 박씨 60% ×3회 독립 추첨",
      fc: 5500,
      tags: ["×3 묶음", "박씨 2개 교환", "기존"],
      limit: "기존 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 2.5,
      note: "흥부네 DR 하우스 1개입 ×3 독립 추첨 · 쓸돌 코인 ×11(가치 미산정). 3개에서 평균 박씨 1.8개(교환 시 값 +54%).",
    },
    {
      id: "spt1400",
      kind: "pool",
      pool: "spt1400",
      isNew: false,
      name: "SPT 포함 Top Price 1400 (5~10강, 106+)",
      short: "SPT 포함 Top Price 1400",
      line: "5~10강 · TOP 1400 · 1강 OVR 106+ · 13클래스",
      fc: 990,
      tags: ["5~10강", "TOP 1400", "106+", "기존"],
      limit: "기존 · 계정당 1회 · 11.26 08:00 ~ 12.30 23:59",
      refAvg: 0.3833,
      note: "SPT, WG, 26FSL, TK, 26HEROES, FAC, WS, CH, PTG, 25UCL, NO.7, 25DP, DCB 13개 클래스 · 1강 OVR 106+ · 5~10강 기준가 순위 상위 1400명(피온랩 집계 1,450행 · 행마다 강화 등급) + 쓸돌 코인 ×2(가치 미산정).",
    },
  ];

  /* 강화 등급별 OVR 보정표 — fconlab players.js와 동일 (1강 기준 OVR + C[lv] - C[1]) */
  const OVR_TABLE = [0, 3, 4, 5, 7, 9, 11, 14, 18, 20, 22, 24, 27, 30];
  function ovrAt(ovr1, lv) {
    if (!ovr1 || !OVR_TABLE[lv]) return ovr1 || 0;
    return ovr1 + OVR_TABLE[lv] - OVR_TABLE[1];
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
        pool: key,
        bonus: false,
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

    function drawBpCard900(rnd) {
      const rows = DATA.misc.bpCard900.values; // [[1500(만),0.15],[1200,0.30],[900,0.55]]
      const hit = drawWeighted(rows.map(function (v) { return { p: v[1], man: v[0] }; }), rnd);
      return hit.man; // 만 BP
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
      } else if (pack.kind === "banban") {
        const n = pack.count || 1;
        for (let i = 0; i < n; i++) {
          const hit = drawWeighted(DATA.misc.banban.values.map(function (v) { return { p: v[1], bp: v[0] }; }), rnd);
          out.push({
            kind: "bp",
            name: "행운의 반반 BP 카드",
            amountText: hit.bp >= 1 ? hit.bp + "억 BP" : Math.round(hit.bp * 10000).toLocaleString() + "만 BP",
            value: hit.bp,
            feeable: false,
            bonus: false,
          });
          const mini = drawFromPool("mini", rnd);
          mini.bonus = true;
          mini.fromLabel = "[미니 보너스] PTG, 25UCL, 26PL Top Price 1406 (11강)";
          out.push(mini);
        }
      } else if (pack.kind === "sugar") {
        const n = pack.count || 1;
        const rows = DATA.misc.sugar.rows;
        let units = 0;
        const parts = [];
        for (let i = 0; i < n; i++) {
          const hit = drawWeighted(rows, rnd);
          units += hit.units;
          parts.push(hit.units);
        }
        units = Math.round(units * 10) / 10;
        const value = units * pack.unitValue;
        out.push({
          kind: "sugar",
          name: "눈꽃 설탕",
          units: units,
          parts: parts,
          value: value,
          feeable: false,
          bonus: false,
        });
      } else if (pack.kind === "box11") {
        const row = drawWeighted(DATA.misc.box11.rows, rnd);
        if (row.kind === "drkbBox") {
          const pl = drawFromPool("drkb50", rnd);
          out.push(pl);
          out.push({ kind: "bp", name: "BP 카드", amountText: "3억 BP", value: 3, feeable: false, bonus: false });
        } else if (row.kind === "pool") {
          out.push(drawFromPool(row.pool, rnd));
        } else if (row.kind === "bp55") {
          let man = 0;
          for (let i = 0; i < 55; i++) man += drawBpCard900(rnd);
          out.push({
            kind: "bp",
            name: "행운의 BP 카드 ×55",
            amountText: Math.round(man / 100) / 100 >= 1 ? (Math.round(man / 100) / 100) + "억 BP" : man.toLocaleString() + "만 BP",
            value: man / 10000, // 만 → 억
            feeable: false,
            bonus: false,
          });
        }
        for (let i = 0; i < 3; i++) {
          const b = drawFromPool("all26kb", rnd);
          b.bonus = true;
          b.fromLabel = "[동일확률] 26KB Top Price ALL (1~7강)";
          out.push(b);
        }
      } else if (pack.kind === "edition" || pack.kind === "star3") {
        /* v9: 확정 에디션 · 3스타 선수팩 맛집 찾기 — 메인 상자 1회 + 확정 보너스(DR Top ALL ×3 · 26KB Top ALL ×3) */
        const spec = DATA.misc[pack.kind];
        const hit = drawWeighted(spec.rows, rnd);
        if (hit.kind === "pool") {
          out.push(drawFromPool(hit.pool, rnd));
        } else if (hit.kind === "kb11bp") {
          out.push(drawFromPool(hit.pool, rnd));
          out.push({ kind: "bp", name: "BP 카드", amountText: "10억 BP", value: 10, feeable: false, bonus: false });
        } else if (hit.kind === "bp") {
          out.push({ kind: "bp", name: "BP 카드", amountText: hit.amount + "억 BP", value: hit.amount, feeable: false, bonus: false });
        }
        (spec.bonus || []).forEach(function (b) {
          for (let i = 0; i < b.count; i++) {
            const bc = drawFromPool(b.pool, rnd);
            bc.bonus = true;
            bc.fromLabel = String(b.label).replace(/\s*×\d+$/, "");
            out.push(bc);
          }
        });
      } else if (pack.kind === "dblbox") {
        /* v9: 더블 선수팩 상자 — 확정 2종 (UC 포함 Top 1000 + DR·26KB Top 165) */
        DATA.misc.dblbox.pools.forEach(function (k) { out.push(drawFromPool(k, rnd)); });
      } else if (pack.kind === "heung") {
        /* v9: 흥부네 DR 하우스 — 선수팩 40% + 박씨 60% (count 1 / 3회 독립 추첨) */
        const spec = DATA.misc.heung;
        const n = pack.count || 1;
        for (let d = 0; d < n; d++) {
          const hit = drawWeighted(spec.rows, rnd);
          if (hit.kind === "pool") {
            const cnt = hit.count || 1;
            for (let i = 0; i < cnt; i++) out.push(drawFromPool(hit.pool, rnd));
          } else if (hit.kind === "seed") {
            out.push({ kind: "seed", name: "제비가 물어다준 박씨", amountText: "×1", value: 0, feeable: false, bonus: false, seedCount: 1 });
          }
        }
      }

      for (let i = 0; i < out.length; i++) {
        const c = out[i];
        c.tier = tierOf(c.value);
        c.tierKey = c.tier.key;
        c.tierLabel = c.tier.label;
      }
      return out;
    }

    /* 패키지 기대값 (수수료 전 / 수수료 대상 선수 비중) */
    function packExpectation(packOrId) {
      const pack = typeof packOrId === "string"
        ? PACK_DEFS.find(function (p) { return p.id === packOrId; })
        : packOrId;
      const poolEv = function (k) { return getPool(k).ev; };
      const ev = DATA.misc.expected || {};
      if (pack.kind === "pool") {
        return { gross: poolEv(pack.pool), player: poolEv(pack.pool) };
      }
      if (pack.kind === "banban") {
        const n = pack.count || 1;
        const mini = poolEv("mini");
        return { gross: n * (2.0 + mini), player: n * mini };
      }
      if (pack.kind === "sugar") {
        // 기대 설탕 개수: 0.02%*200 + 0.30%*36 + 1.5%*12 + 38.9%*3 + 59.28%*1.5 = 2.3842개/단지
        let units = 0;
        DATA.misc.sugar.rows.forEach(function (r) { units += r.p / 100 * r.units; });
        const n = pack.count || 1;
        return { gross: units * n * pack.unitValue, player: 0 };
      }
      if (pack.kind === "box11") {
        let gross = 0, player = 0;
        DATA.misc.box11.rows.forEach(function (r) {
          const w = r.p / 100;
          if (r.kind === "drkbBox") {
            const e = poolEv("drkb50");
            gross += w * (e + 3); player += w * e;
          } else if (r.kind === "pool") {
            const e = poolEv(r.pool);
            gross += w * e; player += w * e;
          } else if (r.kind === "bp55") {
            const cardEv = DATA.misc.bpCard900.ev; // 억
            gross += w * 55 * cardEv;
          }
        });
        const sub = poolEv("all26kb");
        gross += 3 * sub; player += 3 * sub;
        return { gross: gross, player: player };
      }
      if (pack.kind === "edition" || pack.kind === "star3") {
        const spec = DATA.misc[pack.kind];
        let gross = 0, player = 0;
        spec.rows.forEach(function (r) {
          const w = r.p / 100;
          if (r.kind === "pool") { const e = poolEv(r.pool); gross += w * e; player += w * e; }
          else if (r.kind === "kb11bp") { const e = poolEv(r.pool); gross += w * (e + 10); player += w * e; }
          else if (r.kind === "bp") { gross += w * r.amount; }
        });
        (spec.bonus || []).forEach(function (b) {
          const e = poolEv(b.pool) * b.count;
          gross += e; player += e;
        });
        return { gross: gross, player: player };
      }
      if (pack.kind === "dblbox") {
        let gross = 0, player = 0;
        DATA.misc.dblbox.pools.forEach(function (k) { const e = poolEv(k); gross += e; player += e; });
        return { gross: gross, player: player };
      }
      if (pack.kind === "heung") {
        let gross = 0, player = 0;
        DATA.misc.heung.rows.forEach(function (r) {
          if (r.kind !== "pool") return;
          const w = r.p / 100 * (r.count || 1);
          const e = poolEv(r.pool);
          gross += w * e; player += w * e;
        });
        const n = pack.count || 1;
        return { gross: gross * n, player: player * n };
      }
      return { gross: 0, player: 0 };
    }

    /* 확률표 팝업용 행 만들기 */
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
            desc: (b.from === b.to ? "" : "") + "상위 예: " + b.top + " " + fmtPrice(b.topPrice) + (b.cnt > 1 ? " · " + b.cnt + "명" : ""),
          });
        });
      } else if (pack.kind === "banban") {
        rows.push({ chance: "50%", name: "3억 BP", desc: "행운의 반반 BP 카드 — 수수료 없음" });
        rows.push({ chance: "50%", name: "1억 BP", desc: "행운의 반반 BP 카드 — 수수료 없음" });
        const mini = getPool("mini");
        mini.bands.forEach(function (b) {
          rows.push({
            chance: "각 " + b.label,
            name: "미니 보너스 " + b.from + "~" + b.to + "위",
            desc: "PTG, 25UCL, 26PL Top Price 1406 (11강) · 상위 예: " + b.top + " " + fmtPrice(b.topPrice),
          });
        });
      } else if (pack.kind === "sugar") {
        DATA.misc.sugar.rows.slice().reverse().forEach(function (r) {
          rows.push({
            chance: r.label,
            name: "눈꽃 설탕 ×" + r.units,
            desc: "단지 1개 기준 · 1개당 환산 참고가 " + Math.round(pack.unitValue * 10000).toLocaleString("ko-KR") + "만 BP",
          });
        });
      } else if (pack.kind === "box11") {
        DATA.misc.box11.rows.forEach(function (r) {
          rows.push({ chance: r.label, name: r.desc, desc: r.kind === "bp55" ? "행운의 BP 카드 900만(55%)·1200만(30%)·1500만(15%) ×55장" : "수수료 30% 차감 기준 기대값 참고" });
        });
        rows.push({ chance: "확정", name: "[동일확률] 26KB Top Price ALL (1~7강) ×3", desc: "보너스 선수팩 3개 · 350명 균등확률(각 0.29%)" });
      } else if (pack.kind === "edition" || pack.kind === "star3") {
        const spec = DATA.misc[pack.kind];
        spec.rows.forEach(function (r) { rows.push({ chance: r.label, name: r.desc, desc: "넥슨 공시 확률 원문 기준" }); });
        (spec.bonus || []).forEach(function (b) { rows.push({ chance: "확정", name: b.label, desc: "보너스 선수팩 " + b.count + "개" }); });
        rows.push({ chance: "확정", name: "쓸돌 코인 ×" + spec.coins, desc: "가치 미산정 (블랙페스타 이벤트 코인)" });
      } else if (pack.kind === "dblbox") {
        rows.push({ chance: "확정 100%", name: "UC 포함 Top Price 1000 (10~11강, 115+)", desc: "1,000명 중 1명 · 공시 확률 원문 기준" });
        rows.push({ chance: "확정 100%", name: "DR, 26KB Top Price 165 (8~9강)", desc: "165명 중 1명 · 공시 확률 원문 기준" });
        rows.push({ chance: "확정", name: "쓸돌 코인 ×16", desc: "가치 미산정" });
      } else if (pack.kind === "heung") {
        DATA.misc.heung.rows.forEach(function (r) {
          rows.push({ chance: r.label, name: r.desc, desc: r.kind === "seed" ? "가치 미산정 · 2개 모아 [박씨 2개] 흥부의 대박 교환" : "넥슨 공시 확률 원문 기준" });
        });
        rows.push({ chance: "확정", name: "쓸돌 코인 ×" + (pack.count > 1 ? DATA.misc.heung.coinsTriple : DATA.misc.heung.coinsSingle), desc: "가치 미산정" });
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
      tierOf: tierOf,
      tierByKey: tierByKey,
      ovrAt: ovrAt,
      OVR_TABLE: OVR_TABLE,
      TIER_DEFS: TIER_DEFS,
    };
  }

  const api = { createEngine: createEngine, tierOf: tierOf, ovrAt: ovrAt, OVR_TABLE: OVR_TABLE, TIER_DEFS: TIER_DEFS, PACK_DEFS: PACK_DEFS };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.FCPSEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
