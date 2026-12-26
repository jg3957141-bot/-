/* ==========================================================================
   식탁 백과 — 앱 로직 (검색 · 필터 · 상세 · 즐겨찾기 · 2개 비교 · PWA)
   ========================================================================== */
(function () {
  "use strict";

  var FOODS = Array.isArray(window.FOODS) ? window.FOODS : [];
  // 추천 요리 레시피: 별도 파일 recipes.js의 window.NUTRITION_RECIPES
  // 키는 "${foodId}::${dishName}" (data.js의 모든 dish와 1:1)
  var RECIPES = window.NUTRITION_RECIPES && typeof window.NUTRITION_RECIPES === "object" ? window.NUTRITION_RECIPES : {};
  var CATEGORIES = ["전체", "채소", "과일", "견과·곡류", "단백질·해산물", "발효·건강식품", "★ 즐겨찾기"];
  var TAGS = ["면역", "피로회복", "눈건강", "장건강", "혈압", "혈당", "항산화", "근육·뼈", "피부", "수면·집중", "간건강", "체중관리"];
  // 1일 영양성분 기준치(2,000kcal 기준, 식약처 식품 등의 표시기준)
  var DV = { kcal: 2000, carbs: 324, protein: 55, fat: 54, fiber: 25 };
  var LS_FAV = "eodigood_favs_v1";

  var state = {
    q: "",
    category: "전체",
    tag: null,
    favorites: loadFavorites(),
    compare: [],
    showMore: false,
    tagsOpen: false
  };

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------------- Food icon: 견과·씨앗 인라인 SVG ----------------
     밤(🌰) 이모지를 잘못 쓰던 잣·호두·아몬드 등 9종은 오프라인 인라인 SVG로 구분해 보여 준다.
     (외부 URL·canvas 없이 문자열만으로 그리며, 나머지 식품은 기존 이모지를 그대로 쓴다) */
  var FOOD_SVG = {
    pinenut: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<g stroke="#C4A96F" stroke-width="1.5" stroke-linejoin="round">' +
      '<path d="M24 6 C27.6 12.2 31.4 18 31.4 25.6 C31.4 32.8 28.1 37.6 24 37.6 C19.9 37.6 16.6 32.8 16.6 25.6 C16.6 18 20.4 12.2 24 6 Z" fill="#F7EDD2"/>' +
      '<path d="M12.4 15.2 C15.2 19.6 17.6 24.4 17.6 29.8 C17.6 35.4 15 39 12 39 C9 39 6.4 35.4 6.4 29.8 C6.4 24.4 9.6 18.6 12.4 15.2 Z" fill="#EFE0BB"/>' +
      '<path d="M35.6 15.2 C38.4 18.6 41.6 24.4 41.6 29.8 C41.6 35.4 39 39 36 39 C33 39 30.4 35.4 30.4 29.8 C30.4 24.4 32.8 19.6 35.6 15.2 Z" fill="#EFE0BB"/>' +
      '</g>' +
      '<path d="M24 11 C22.6 15 21.8 19 22 23" fill="none" stroke="#D9C596" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M12.4 20 C11.4 24 11.2 28 11.6 32" fill="none" stroke="#D9C596" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M35.6 20 C36.6 24 36.8 28 36.4 32" fill="none" stroke="#D9C596" stroke-width="1.3" stroke-linecap="round"/>' +
      '</svg>',
    walnut: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M24 9 C33.5 9 40 15.5 40 24.5 C40 34 32.6 40.5 24 40.5 C15.4 40.5 8 34 8 24.5 C8 15.5 14.5 9 24 9 Z" fill="#C68E55" stroke="#85562B" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M24 10.5 C22.2 17 22.2 23 24 29 C25.8 23 25.8 17 24 10.5 Z" fill="#B37A43"/>' +
      '<path d="M24 14 C19.2 15.8 15.2 19.6 13.4 24.6 C15.6 27.6 18.8 29.4 22 30" fill="none" stroke="#85562B" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M24 14 C28.8 15.8 32.8 19.6 34.6 24.6 C32.4 27.6 29.2 29.4 26 30" fill="none" stroke="#85562B" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M14 32 C17 34.6 20.4 35.8 24 35.8 C27.6 35.8 31 34.6 34 32" fill="none" stroke="#85562B" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M24 29.5 C24 32 24 34 24 36" fill="none" stroke="#85562B" stroke-width="1.6" stroke-linecap="round"/>' +
      '</svg>',
    almond: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M24 6.5 C29.8 13.6 34.6 21.4 34.6 28.8 C34.6 35.4 29.8 40.5 24 40.5 C18.2 40.5 13.4 35.4 13.4 28.8 C13.4 21.4 18.2 13.6 24 6.5 Z" fill="#B77A43" stroke="#7E4E26" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M19.4 15.2 C17.2 21 16.8 28 18.8 34.4" fill="none" stroke="#935F30" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M24 9.5 C22.4 16 22 23 23.2 30" fill="none" stroke="#935F30" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M28.8 15.4 C30.8 21 31.2 27.8 29.4 33.8" fill="none" stroke="#935F30" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M20.6 14 C19.2 19 18.8 24 19.4 29" fill="none" stroke="#D6A56F" stroke-width="1.4" stroke-linecap="round"/>' +
      '</svg>',
    pistachio: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<g transform="rotate(24 24 25)">' +
      '<ellipse cx="24" cy="25" rx="11.5" ry="15.5" fill="#D9CA9B" stroke="#9E8853" stroke-width="1.7"/>' +
      '<path d="M24 11 C27.4 16 27.4 34 24 39 C20.6 34 20.6 16 24 11 Z" fill="#A9C873" stroke="#6E8F3D" stroke-width="1.3"/>' +
      '<path d="M24 13.5 C26 18.5 26 31.5 24 36.5" fill="none" stroke="#7FA04B" stroke-width="1.2" stroke-linecap="round"/>' +
      '</g>' +
      '</svg>',
    macadamia: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<circle cx="24" cy="24" r="14" fill="#F5E6C2" stroke="#BFA271" stroke-width="1.7"/>' +
      '<path d="M24 10 C27.5 13 29.5 17 29.5 21.5" fill="none" stroke="#FFF7E2" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="24" cy="36" r="2.6" fill="#A57C4E"/>' +
      '<path d="M16.6 33.2 C19.6 35.4 24 36.4 28.4 35.2" fill="none" stroke="#CBB083" stroke-width="1.4" stroke-linecap="round"/>' +
      '</svg>',
    pecan: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M24 5.5 C30.8 10.6 34.8 18.6 34.4 27.4 C34 35.6 29.6 41.5 24 41.5 C18.4 41.5 14 35.6 13.6 27.4 C13.2 18.6 17.2 10.6 24 5.5 Z" fill="#B98052" stroke="#7A5130" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M24 9 C21.8 16 21.4 24 22.6 31 C23.2 34.5 23.8 37 24 39" fill="none" stroke="#7A5130" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M18.8 15.6 C17.2 21 17 27 18.4 32.6" fill="none" stroke="#97673E" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M29.2 15.6 C30.8 21 31 27 29.6 32.6" fill="none" stroke="#97673E" stroke-width="1.3" stroke-linecap="round"/>' +
      '</svg>',
    brazilnut: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M24 7.5 C31.6 13.6 38.8 23.6 40.4 33.2 C36.4 39.4 29.6 41.2 24 41.2 C18.4 41.2 11.6 39.4 7.6 33.2 C9.2 23.6 16.4 13.6 24 7.5 Z" fill="#A8713C" stroke="#6B4824" stroke-width="1.7" stroke-linejoin="round"/>' +
      '<path d="M24 9 C22.4 17 22.4 29 24 39.5" fill="none" stroke="#6B4824" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M14 19.6 C16.6 25.6 19.8 31.4 23 36.6" fill="none" stroke="#7F562C" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M34 19.6 C31.4 25.6 28.2 31.4 25 36.6" fill="none" stroke="#7F562C" stroke-width="1.4" stroke-linecap="round"/>' +
      '</svg>',
    chiaseed: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<ellipse cx="14" cy="16" rx="5.2" ry="3.4" transform="rotate(-28 14 16)" fill="#4A3F38"/>' +
      '<ellipse cx="25" cy="12" rx="5" ry="3.3" transform="rotate(12 25 12)" fill="#6F5A48"/>' +
      '<ellipse cx="36" cy="17" rx="5.2" ry="3.4" transform="rotate(38 36 17)" fill="#4A3F38"/>' +
      '<ellipse cx="12" cy="28" rx="5.2" ry="3.4" transform="rotate(18 12 28)" fill="#6F5A48"/>' +
      '<ellipse cx="24" cy="24" rx="5.4" ry="3.5" transform="rotate(-18 24 24)" fill="#3E3530"/>' +
      '<ellipse cx="36" cy="29" rx="5.2" ry="3.4" transform="rotate(-32 36 29)" fill="#6F5A48"/>' +
      '<ellipse cx="16" cy="38" rx="5" ry="3.3" transform="rotate(-12 16 38)" fill="#4A3F38"/>' +
      '<ellipse cx="29" cy="37" rx="5.2" ry="3.4" transform="rotate(28 29 37)" fill="#3E3530"/>' +
      '<g fill="#E9E0D2">' +
      '<circle cx="13" cy="15" r="1.2"/><circle cx="25.5" cy="11.5" r="1.2"/><circle cx="36.5" cy="16.5" r="1.2"/>' +
      '<circle cx="12.5" cy="27.5" r="1.2"/><circle cx="23.5" cy="23.5" r="1.2"/><circle cx="35.5" cy="28.5" r="1.2"/>' +
      '<circle cx="16.5" cy="37.5" r="1.2"/><circle cx="28.5" cy="36.5" r="1.2"/>' +
      '</g>' +
      '</svg>',
    sesameoil: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<path d="M18 19 h10 v4.6 l3.6 4.8 v10.2 a3.6 3.6 0 0 1 -3.6 3.6 h-10 a3.6 3.6 0 0 1 -3.6 -3.6 v-10.2 l3.6 -4.8 z" fill="#F0C050" stroke="#A87A22" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<rect x="18.4" y="9.5" width="9.2" height="4.2" rx="1.4" fill="#8E651E"/>' +
      '<rect x="20" y="13.2" width="6" height="6" fill="#D8A93B" stroke="#A87A22" stroke-width="1.3"/>' +
      '<path d="M19.6 28 h6.8" stroke="#FFE6A3" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M38.5 18 C40.6 22 43.2 25.6 43.2 29.4 A4.7 4.7 0 0 1 33.8 29.4 C33.8 25.6 36.4 22 38.5 18 Z" fill="#F6CE63" stroke="#B8892B" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M36.8 29.4 C36.8 31.4 38 32.8 39.8 33" fill="none" stroke="#FFE6A3" stroke-width="1.2" stroke-linecap="round"/>' +
      '</svg>'
  };
  function foodIconHTML(f) {
    if (f && FOOD_SVG[f.id]) return FOOD_SVG[f.id];
    return esc(f && f.emoji != null ? f.emoji : "");
  }

  function loadFavorites() {
    try {
      var raw = localStorage.getItem(LS_FAV);
      var arr = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(arr)) arr = [];
      return new Set(arr.filter(function (x) { return typeof x === "string"; }));
    } catch (e) {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(LS_FAV, JSON.stringify(Array.from(state.favorites)));
    } catch (e) { /* 저장 불가 환경은 조용히 무시 */ }
  }

  function byId(id) {
    for (var i = 0; i < FOODS.length; i++) {
      if (FOODS[i].id === id) return FOODS[i];
    }
    return null;
  }

  /* ---------------- Pair -> food link ---------------- */
  var nameIndex = null;
  function byName(name) {
    if (!nameIndex) {
      nameIndex = {};
      for (var i = 0; i < FOODS.length; i++) nameIndex[FOODS[i].name] = FOODS[i];
    }
    return nameIndex[name] || null;
  }
  // "·", 줄표·공백·괄호로 나눈 낱말이 사전에 있는 식품명과 같으면 그 식품으로 연결
  var PAIR_SUFFIXES = ["버터", "밥", "차", "즙", "가루", "분말"];
  function linkTargetForToken(tk, selfId) {
    var hit = byName(tk);
    if (hit && hit.id !== selfId) return hit;
    for (var i = 0; i < PAIR_SUFFIXES.length; i++) {
      var suf = PAIR_SUFFIXES[i];
      if (tk.length > suf.length && tk.slice(-suf.length) === suf) {
        var base = byName(tk.slice(0, -suf.length));
        if (base && base.id !== selfId) return base;
      }
    }
    return null;
  }
  function pairNameHTML(name, selfId) {
    var tokens = String(name == null ? "" : name).split(/([·,\s/()]+)/);
    var out = "";
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (!tk) continue;
      var hit = linkTargetForToken(tk, selfId);
      if (hit) {
        out += '<button class="pair-link" type="button" data-open-food="' + esc(hit.id) +
          '" aria-label="' + esc(hit.name) + ' 상세 보기" title="' + esc(hit.name) + ' 상세 보기">' + esc(tk) + '</button>';
      } else {
        out += esc(tk);
      }
    }
    return out;
  }

  function categoryCount(cat) {
    if (cat === "전체") return FOODS.length;
    if (cat === "★ 즐겨찾기") return state.favorites.size;
    var n = 0;
    for (var i = 0; i < FOODS.length; i++) {
      if (FOODS[i].category === cat) n++;
    }
    return n;
  }

  /* ---------------- Toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  /* ---------------- Filtering ---------------- */
  function searchText(f) {
    var parts = [f.name, f.en, f.category, f.summary, f.season, (f.tags || []).join(" "), f.benefits, f.cautions, f.daily];
    (f.goodPairs || []).forEach(function (p) { parts.push(p.name, p.why); });
    (f.badPairs || []).forEach(function (p) { parts.push(p.name, p.why); });
    (f.dishes || []).forEach(function (d) {
      if (d && typeof d === "object") parts.push(d.name, d.tip);
      else parts.push(d);
    });
    (f.micros || []).forEach(function (m) { parts.push(m.name); });
    return parts.join(" ").toLowerCase();
  }

  function matchesFilters(f) {
    if (state.category === "★ 즐겨찾기") {
      if (!state.favorites.has(f.id)) return false;
    } else if (state.category !== "전체" && f.category !== state.category) {
      return false;
    }
    if (state.tag && (f.tags || []).indexOf(state.tag) === -1) return false;
    return true;
  }

  // 1단계: 이름·영문명 직접 일치 (완전 일치 → 앞부분 일치 → 포함 순)
  function nameMatchRank(f, q) {
    var n = String(f.name || "").toLowerCase();
    var e = String(f.en || "").toLowerCase();
    if (n === q || e === q) return 0;
    if (n.indexOf(q) === 0 || e.indexOf(q) === 0) return 1;
    if (n.indexOf(q) !== -1 || e.indexOf(q) !== -1) return 2;
    return -1;
  }

  function searchResults() {
    var q = state.q.trim().toLowerCase();
    var base = FOODS.filter(matchesFilters);
    if (!q) return { q: "", mode: "all", direct: base, related: [] };
    var nameHits = base.filter(function (f) { return nameMatchRank(f, q) !== -1; });
    if (nameHits.length) {
      var exact = nameHits.filter(function (f) { return nameMatchRank(f, q) === 0; });
      if (exact.length) {
        // 이름·영문명 완전 일치가 있으면 메인 결과에는 완전 일치 항목만 보여 준다.
        // (예: "토마토" → 토마토 1종, "마늘" → 마늘 1종. "흑마늘"·"방울토마토" 같은 이름 부분 일치는 접힌 관련 검색으로)
        var partial = nameHits.filter(function (f) { return nameMatchRank(f, q) !== 0; });
        var textHits = base.filter(function (f) {
          return nameMatchRank(f, q) === -1 && searchText(f).indexOf(q) !== -1;
        });
        return { q: q, mode: "name", direct: exact, related: partial.concat(textHits), exact: true };
      }
      nameHits.sort(function (a, b) { return nameMatchRank(a, q) - nameMatchRank(b, q); });
      var related = base.filter(function (f) {
        return nameMatchRank(f, q) === -1 && searchText(f).indexOf(q) !== -1;
      });
      return { q: q, mode: "name", direct: nameHits, related: related, exact: false };
    }
    // 2단계: 이름 일치가 없을 때만 효능·부작용·궁합·요리·요약까지 확장 검색
    var expanded = base.filter(function (f) { return searchText(f).indexOf(q) !== -1; });
    return { q: q, mode: "related", direct: [], related: expanded };
  }

  /* ---------------- Render: category + tag chips ---------------- */
  function renderCategoryChips() {
    var wrap = $("category-chips");
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map(function (cat) {
      var sel = state.category === cat;
      return '<button class="chip" type="button" role="tab" aria-selected="' + (sel ? "true" : "false") +
        '" data-cat="' + esc(cat) + '">' + esc(cat === "★ 즐겨찾기" ? "★ 즐겨찾기" : cat) +
        ' <span class="cnt">' + categoryCount(cat) + '</span></button>';
    }).join("");
    var topFav = $("top-fav-btn");
    if (topFav) topFav.setAttribute("aria-pressed", state.category === "★ 즐겨찾기" ? "true" : "false");
  }

  function renderTagChips() {
    var wrap = $("tag-chips");
    if (!wrap) return;
    wrap.innerHTML = TAGS.map(function (tag) {
      var on = state.tag === tag;
      return '<button class="chip tag-chip" type="button" aria-pressed="' + (on ? "true" : "false") +
        '" data-tag="' + esc(tag) + '"><span class="hash">#</span>' + esc(tag) + '</button>';
    }).join("");
    syncTagMore();
  }

  /* ---------------- 효능 태그 접기/펼치기 ----------------
     기본은 두 줄만 보이고 '전체 보기 ▾'를 누르면 전체를 펼친다.
     두 줄 안에 다 들어가는 화면 폭이면 접지 않고 토글도 숨긴다. */
  var tagMoreTimer = null;
  function tagClampLimit() {
    var wrap = $("tag-chips");
    var chip = wrap ? wrap.querySelector(".tag-chip") : null;
    if (!chip) return 0;
    var gap = parseFloat(window.getComputedStyle(wrap).rowGap) || 0;
    return chip.offsetHeight * 2 + gap;
  }

  function syncTagMore() {
    var wrap = $("tag-chips");
    var more = $("tag-more");
    if (!wrap || !more) return;
    var limit = tagClampLimit();
    wrap.classList.remove("is-clamped");
    if (!limit || wrap.scrollHeight <= limit + 1) {
      more.hidden = true;
      more.setAttribute("aria-expanded", "true");
      state.tagsOpen = false;
      return;
    }
    more.hidden = false;
    wrap.classList.toggle("is-clamped", !state.tagsOpen);
    more.setAttribute("aria-expanded", state.tagsOpen ? "true" : "false");
    more.textContent = state.tagsOpen ? "접기 ▴" : "전체 보기 ▾";
  }

  /* 접힌 두 줄 밖에 있는 태그를 골랐을 때는 펼쳐서 고른 태그가 보이게 한다 */
  function revealActiveTag() {
    var wrap = $("tag-chips");
    if (!wrap || !wrap.classList.contains("is-clamped") || !state.tag) return;
    var active = wrap.querySelector('.tag-chip[aria-pressed="true"]');
    if (!active) return;
    if (active.getBoundingClientRect().top - wrap.getBoundingClientRect().top >= tagClampLimit() - 1) {
      state.tagsOpen = true;
      syncTagMore();
    }
  }

  /* ---------------- Render: cards ---------------- */
  function cardHTML(f) {
    var fav = state.favorites.has(f.id);
    var inCmp = state.compare.indexOf(f.id) !== -1;
    var tags = (f.tags || []).slice(0, 2).map(function (t) {
      return '<span class="mini-tag">#' + esc(t) + '</span>';
    }).join("");
    return '' +
      '<article class="food-card" role="button" tabindex="0" data-open="' + esc(f.id) + '" aria-label="' + esc(f.name) + ' 상세 보기">' +
        '<div class="card-top">' +
          '<span class="card-emoji" aria-hidden="true">' + foodIconHTML(f) + '</span>' +
          '<button class="fav-btn" type="button" data-fav="' + esc(f.id) + '" aria-pressed="' + (fav ? "true" : "false") +
            '" aria-label="' + esc(f.name) + ' 즐겨찾기">' + (fav ? "★" : "☆") + '</button>' +
        '</div>' +
        '<h3 class="card-name">' + esc(f.name) + '</h3>' +
        '<p class="card-en">' + esc(f.en) + '</p>' +
        '<p class="card-summary">' + esc(f.summary) + '</p>' +
        '<div class="card-foot">' +
          '<span class="kcal-badge">' + f.per100g.kcal + ' kcal</span>' +
          tags +
          '<button class="cmp-btn" type="button" data-cmp="' + esc(f.id) + '" aria-pressed="' + (inCmp ? "true" : "false") +
            '" aria-label="' + esc(f.name) + ' 비교 담기">' + (inCmp ? "✓ 담김" : "＋ 비교") + '</button>' +
        '</div>' +
      '</article>';
  }

  function renderCards() {
    var res = searchResults();
    var grid = $("cards");
    var meta = $("results-count");
    var resetBtn = $("reset-btn");
    var active = state.q.trim() !== "" || state.category !== "전체" || state.tag !== null;
    var list = res.mode === "name" ? res.direct : (res.mode === "related" ? res.related : res.direct);
    if (meta) {
      if (res.mode === "name") {
        meta.innerHTML = '<strong>' + res.direct.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· 이름 일치</span>';
      } else if (res.mode === "related") {
        meta.innerHTML = '<strong>' + res.related.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· 이름 일치 없음 → 효능·부작용·궁합·요리까지 검색</span>';
      } else {
        meta.innerHTML = active
          ? '<strong>' + list.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· 전체 ' + FOODS.length + '종 중</span>'
          : '<strong>전체 ' + FOODS.length + '종</strong> <span style="color:var(--text-3)">· 카드를 눌러 영양성분·궁합 보기</span>';
      }
    }
    if (resetBtn) resetBtn.hidden = !active;
    if (!grid) return;
    if (!list.length) {
      if (state.category === "★ 즐겨찾기" && state.favorites.size === 0 && !state.q.trim() && !state.tag) {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
          '<div class="e-ico" aria-hidden="true">☆</div>' +
          '<p>아직 즐겨찾기한 식품이 없어요.<br>카드나 상세 화면의 ☆를 누르면 여기에 모여요.</p>' +
          '<button type="button" data-action="reset-filters">전체 식품 보기</button></div>';
      } else {
        grid.innerHTML = '<div class="empty" style="grid-column:1/-1">' +
          '<div class="e-ico" aria-hidden="true">🔎</div>' +
          '<p>조건에 맞는 식품이 없어요.<br>검색어나 필터를 바꿔 보세요.</p>' +
          '<button type="button" data-action="reset-filters">전체 보기</button></div>';
      }
      return;
    }
    var html = list.map(cardHTML).join("");
    if (res.mode === "name" && res.related.length) {
      var open = state.showMore;
      html += '<button class="related-toggle" type="button" data-action="toggle-related" aria-expanded="' + (open ? "true" : "false") + '">' +
        (open ? '관련 검색 접기 ▴' : '관련 검색 ' + res.related.length + '개 더 보기 ▾') + '</button>';
      if (open) {
        html += '<div class="related-head" style="grid-column:1/-1">이름이 비슷하거나 궁합·효능·부작용·요리에 <strong>“' + esc(res.q) + '”</strong>가 들어 있는 식품</div>';
        html += res.related.map(cardHTML).join("");
      }
    }
    grid.innerHTML = html;
  }

  /* ---------------- Favorites & compare ---------------- */
  function toggleFavorite(id) {
    var f = byId(id);
    if (!f) return;
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      toast(f.name + " 즐겨찾기 해제");
    } else {
      state.favorites.add(id);
      toast(f.name + " 즐겨찾기 ★");
    }
    saveFavorites();
    renderCategoryChips();
    renderCards();
    if (detailId === id) updateDetailButtons();
  }

  function toggleCompare(id, fromDetail) {
    var f = byId(id);
    if (!f) return;
    var idx = state.compare.indexOf(id);
    var added = false;
    if (idx !== -1) {
      state.compare.splice(idx, 1);
      toast(f.name + " 비교에서 뺐어요");
    } else if (state.compare.length >= 2) {
      toast("비교는 최대 2개까지 담을 수 있어요");
      return;
    } else {
      state.compare.push(id);
      added = true;
      toast(f.name + " 비교에 담았어요 (" + state.compare.length + "/2)");
    }
    renderCompareBar();
    renderCards();
    if (detailId === id) updateDetailButtons();
    if (added && state.compare.length === 2) {
      if (fromDetail) { closeDetail(true); openCompare(true); }
      else openCompare();
    }
  }

  function renderCompareBar() {
    var bar = $("compare-bar");
    if (!bar) return;
    bar.classList.toggle("show", state.compare.length > 0);
    var slots = $("cmp-slots");
    if (slots) {
      var html = "";
      for (var i = 0; i < 2; i++) {
        var f = state.compare[i] ? byId(state.compare[i]) : null;
        if (f) {
          html += '<div class="cmp-slot filled"><span aria-hidden="true">' + foodIconHTML(f) + '</span><span style="overflow:hidden;text-overflow:ellipsis">' +
            esc(f.name) + '</span><button class="x" type="button" data-cmp-remove="' + esc(f.id) + '" aria-label="' + esc(f.name) + ' 비교에서 빼기">✕</button></div>';
        } else {
          html += '<div class="cmp-slot">' + (i === 0 ? "첫 번째 식품" : "두 번째 식품") + " 선택</div>";
        }
      }
      slots.innerHTML = html;
    }
    var go = $("cmp-go");
    if (go) go.disabled = state.compare.length !== 2;
  }

  /* ---------------- Detail sheet ---------------- */
  var detailId = null;
  var lastFocus = null;

  function barRow(name, value, dvKey, cls) {
    var dv = DV[dvKey];
    var pct = Math.min(100, Math.round((value / dv) * 1000) / 10);
    var pctText = pct < 1 && value > 0 ? "<1%" : pct + "%";
    var unit = dvKey === "kcal" ? "kcal" : "g";
    return '' +
      '<div class="nutri-row">' +
        '<span class="nutri-name">' + esc(name) + '</span>' +
        '<span class="nutri-bar" aria-hidden="true"><span class="nutri-fill ' + (cls || "") + '" style="width:' + Math.max(pct, value > 0 ? 2 : 0) + '%"></span></span>' +
        '<span class="nutri-val">' + value + ' ' + unit + ' <small>· ' + pctText + '</small></span>' +
      '</div>';
  }

  function detailHTML(f) {
    var p = f.per100g;
    var fav = state.favorites.has(f.id);
    var inCmp = state.compare.indexOf(f.id) !== -1;
    var tags = (f.tags || []).map(function (t) { return '<span class="benefit-tag">#' + esc(t) + '</span>'; }).join("");
    var micros = (f.micros || []).map(function (m) {
      return '<div class="micro"><span class="m-name">' + esc(m.name) + '</span><span class="m-val">' + esc(m.amount) +
        (m.unit ? " " + esc(m.unit) : "") + '</span></div>';
    }).join("");
    var good = (f.goodPairs || []).map(function (x) {
      return '<div class="pair good"><span class="pair-ico" aria-hidden="true">👍</span><div><div class="pair-name">' + pairNameHTML(x.name, f.id) +
        '</div><div class="pair-why">' + esc(x.why) + '</div></div></div>';
    }).join("");
    var bad = (f.badPairs || []).map(function (x) {
      return '<div class="pair bad"><span class="pair-ico" aria-hidden="true">⚠️</span><div><div class="pair-name">' + pairNameHTML(x.name, f.id) +
        '</div><div class="pair-why">' + esc(x.why) + '</div></div></div>';
    }).join("");
    var dishes = (f.dishes || []).map(function (d, i) {
      var name = typeof d === "object" && d ? d.name : d;
      var tip = typeof d === "object" && d ? d.tip : "";
      var rec = RECIPES[f.id + "::" + name];
      if (!rec || !Array.isArray(rec.steps) || !rec.steps.length) {
        // 레시피 데이터가 없을 때도 기존 카드로 안전하게 표시
        return '<div class="dish"><span class="dish-ico" aria-hidden="true">🍳</span><div class="dish-body">' +
          '<div class="dish-name">' + esc(name) + '</div>' +
          (tip ? '<div class="dish-tip">' + esc(tip) + '</div>' : '') +
          '</div></div>';
      }
      var panelId = "recipe-" + f.id + "-" + i;
      // 무료 실제 요리 사진(Wikimedia Commons) — 없거나 로딩 실패하면 🍳 아이콘으로 폴백
      var img = typeof rec.img === "string" ? rec.img : "";
      var credit = typeof rec.imgCredit === "string" ? rec.imgCredit : "";
      var thumb = img
        ? '<span class="dish-thumb"><span class="dish-thumb-fb" aria-hidden="true">🍳</span><img src="' + esc(img) + '" alt="" width="52" height="52" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add(\'is-fail\')"></span>'
        : '<span class="dish-thumb no-img"><span class="dish-thumb-fb" aria-hidden="true">🍳</span></span>';
      var photo = img
        ? '<div class="dish-photo"><span class="dish-photo-fb" aria-hidden="true">🍳</span><img src="' + esc(img) + '" alt="' + esc(name) + ' 사진" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add(\'is-fail\')"></div>' +
          '<p class="dish-credit">사진: ' + esc(credit || "Wikimedia Commons") + '</p>'
        : '<div class="dish-photo no-img"><span class="dish-photo-fb" aria-hidden="true">🍳</span></div>';
      var ytHref = "https://www.youtube.com/results?search_query=" + encodeURIComponent(name + " 레시피");
      var ings = (rec.ingredients || []).map(function (g) {
        return '<li>' + esc(g) + '</li>';
      }).join("");
      var steps = rec.steps.map(function (s, n) {
        return '<li><span class="step-num" aria-hidden="true">' + (n + 1) + '</span>' +
          '<span class="step-text">' + esc(s) + '</span></li>';
      }).join("");
      var meta = [rec.time, rec.level].filter(function (x) { return !!x; }).map(esc).join(" · ");
      return '<div class="dish">' +
        '<button class="dish-toggle" type="button" aria-expanded="false" aria-controls="' + esc(panelId) + '">' +
          thumb +
          '<span class="dish-head">' +
            '<span class="dish-name">' + esc(name) + '</span>' +
            (tip ? '<span class="dish-tip">' + esc(tip) + '</span>' : '') +
            '<span class="dish-meta">' +
              '<span class="dish-badge">' + meta + '</span>' +
              '<span class="dish-cue">▸ 레시피</span>' +
            '</span>' +
          '</span>' +
        '</button>' +
        '<div class="dish-panel" id="' + esc(panelId) + '" hidden>' +
          photo +
          '<div class="recipe-block">' +
            '<p class="recipe-label">재료</p>' +
            '<ul class="ing-list">' + ings + '</ul>' +
          '</div>' +
          '<div class="recipe-block">' +
            '<p class="recipe-label">요리 방법</p>' +
            '<ol class="step-list">' + steps + '</ol>' +
          '</div>' +
          (tip ? '<p class="recipe-tip"><span aria-hidden="true">💡</span> 팁 · ' + esc(tip) + '</p>' : '') +
          '<a class="recipe-yt-btn" href="' + ytHref + '" target="_blank" rel="noopener noreferrer"><span class="yt-ico" aria-hidden="true">▶</span>유튜브 레시피 영상 보기</a>' +
        '</div>' +
      '</div>';
    }).join("");
    var dishCount = (f.dishes || []).length;

    return '' +
      '<div class="sheet-handle" aria-hidden="true"></div>' +
      '<div class="sheet-head">' +
        '<span class="sheet-emoji" aria-hidden="true">' + foodIconHTML(f) + '</span>' +
        '<div class="sheet-title-wrap">' +
          '<h2 class="sheet-title" id="detail-title">' + esc(f.name) + '</h2>' +
          '<p class="sheet-sub">' + esc(f.en) + ' · ' + esc(f.category) + '</p>' +
        '</div>' +
        '<button class="sheet-close" type="button" data-action="close-detail" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="sheet-body">' +
        '<p class="detail-summary">' + esc(f.summary) + '</p>' +
        '<div class="meta-row">' +
          '<span class="meta-pill">분류 · ' + esc(f.category) + '</span>' +
          '<span class="meta-pill season">제철 · ' + esc(f.season) + '</span>' +
          '<span class="meta-pill">100g당 ' + p.kcal + ' kcal</span>' +
        '</div>' +

        '<section class="sec" aria-label="100g당 영양성분">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">📊</span>100g당 영양성분<span class="t-sub">생것·가식부 기준 · %는 1일 기준치</span></h3>' +
          '<div class="panel">' +
            '<div class="kcal-hero"><span class="num">' + p.kcal + '</span><span class="unit">kcal</span>' +
              '<span class="unit" style="margin-left:auto">탄 ' + p.carbs + 'g · 단 ' + p.protein + 'g · 지 ' + p.fat + 'g</span></div>' +
            '<div class="nutri-list">' +
              barRow("열량", p.kcal, "kcal", "kcal") +
              barRow("탄수화물", p.carbs, "carbs") +
              barRow("단백질", p.protein, "protein") +
              barRow("지방", p.fat, "fat") +
              barRow("식이섬유", p.fiber, "fiber") +
            '</div>' +
            (micros ? '<div class="micros">' + micros + '</div>' : "") +
          '</div>' +
        '</section>' +

        '<section class="sec" aria-label="효능">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">✨</span>어디에 좋은 식품인가요?</h3>' +
          '<div class="panel">' +
            '<div class="tag-list">' + tags + '</div>' +
            '<p>' + esc(f.benefits) + '</p>' +
          '</div>' +
        '</section>' +

        '<section class="sec" aria-label="주의할 부작용과 섭취 팁">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">⚠️</span>주의할 부작용 · 섭취 팁</h3>' +
          '<div class="panel caution"><p>' + esc(f.cautions) + '</p></div>' +
          '<div class="daily-box" style="margin-top:8px"><span class="d-label">하루 참고량</span><span class="d-val">' + esc(f.daily) + '</span></div>' +
        '</section>' +

        '<section class="sec" aria-label="궁합">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">🍽️</span>궁합</h3>' +
          '<div class="pairs">' +
            '<div class="pair-head good">👍 같이 먹으면 좋은 조합</div>' + good +
            '<div class="pair-head bad">⚠️ 피할 조합</div>' + bad +
          '</div>' +
        '</section>' +

        (dishes ? '<section class="sec" aria-label="추천 요리">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">🍳</span>추천 요리<span class="t-sub">' + dishCount + '가지</span></h3>' +
          '<div class="dishes">' + dishes + '</div>' +
        '</section>' : '') +

        '<section class="sec" aria-label="출처">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">📚</span>출처</h3>' +
          '<div class="panel tip"><p style="font-size:12.5px">' + esc(f.source) + '</p>' +
          '<p class="source-note">100g당 생것·가식부 대표값을 소수 첫째 자리 중심으로 반올림했습니다. 품종·산지·계절·조리 상태·가식부 비율에 따라 실제 값은 달라질 수 있습니다.</p></div>' +
        '</section>' +
      '</div>' +
      '<div class="sheet-foot">' +
        '<button class="btn ' + (fav ? "fav-on" : "") + '" type="button" data-action="fav" data-id="' + esc(f.id) + '" aria-pressed="' + (fav ? "true" : "false") + '">' +
          (fav ? "★ 즐겨찾기 됨" : "☆ 즐겨찾기") + '</button>' +
        '<button class="btn primary ' + (inCmp ? "cmp-on" : "") + '" type="button" data-action="cmp" data-id="' + esc(f.id) + '" aria-pressed="' + (inCmp ? "true" : "false") + '">' +
          (inCmp ? "✓ 비교에 담김" : "＋ 비교 담기") + '</button>' +
      '</div>';
  }

  function openDetail(id, keepFocus) {
    var f = byId(id);
    if (!f) return;
    detailId = id;
    if (!keepFocus) lastFocus = document.activeElement;
    var overlay = $("detail-overlay");
    var content = $("detail-content");
    content.innerHTML = detailHTML(f);
    var body = content.querySelector(".sheet-body");
    if (body) body.scrollTop = 0;
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    var closeBtn = content.querySelector(".sheet-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function updateDetailButtons() {
    if (!detailId) return;
    var f = byId(detailId);
    if (!f) return;
    var fav = state.favorites.has(detailId);
    var inCmp = state.compare.indexOf(detailId) !== -1;
    var content = $("detail-content");
    var fb = content.querySelector('[data-action="fav"]');
    var cb = content.querySelector('[data-action="cmp"]');
    if (fb) {
      fb.classList.toggle("fav-on", fav);
      fb.setAttribute("aria-pressed", fav ? "true" : "false");
      fb.textContent = fav ? "★ 즐겨찾기 됨" : "☆ 즐겨찾기";
    }
    if (cb) {
      cb.classList.toggle("cmp-on", inCmp);
      cb.setAttribute("aria-pressed", inCmp ? "true" : "false");
      cb.textContent = inCmp ? "✓ 비교에 담김" : "＋ 비교 담기";
    }
  }

  function closeDetail(skipFocus) {
    var overlay = $("detail-overlay");
    if (!overlay || !overlay.classList.contains("show")) return;
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    detailId = null;
    if (!$("compare-overlay").classList.contains("show")) {
      document.body.classList.remove("locked");
    }
    if (!skipFocus && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---------------- Compare sheet ---------------- */
  function cmpCell(a, b, key, unit) {
    var av = a.per100g[key], bv = b.per100g[key];
    var aWin = av > bv, bWin = bv > av;
    return '' +
      '<span class="cmp-row-label">' + (key === "kcal" ? "열량 (kcal)" : key === "carbs" ? "탄수화물" : key === "protein" ? "단백질" : key === "fat" ? "지방" : "식이섬유") + '</span>' +
      '<span class="cmp-cell' + (aWin ? " win" : "") + '">' + av + (key === "kcal" ? "" : " g") + '</span>' +
      '<span class="cmp-cell' + (bWin ? " win" : "") + '">' + bv + (key === "kcal" ? "" : " g") + '</span>';
  }

  function compareHTML(a, b) {
    var tagCell = function (f) {
      return '<div class="cmp-cell cmp-note"><div class="tags-wrap">' +
        (f.tags || []).map(function (t) { return '<span class="mini-tag">#' + esc(t) + '</span>'; }).join("") +
        '</div></div>';
    };
    var dailyCell = function (f) {
      return '<div class="cmp-cell cmp-note">' + esc(f.daily) + '</div>';
    };
    var cautionCell = function (f) {
      return '<div class="cmp-cell cmp-note caution"><b>주의할 점</b>' + esc(f.cautions) + '</div>';
    };
    var benefitCell = function (f) {
      return '<div class="cmp-cell cmp-note"><b>한 줄 요약</b>' + esc(f.summary) + '</div>';
    };
    return '' +
      '<div class="sheet-handle" aria-hidden="true"></div>' +
      '<div class="sheet-head">' +
        '<h2 class="cmp-title" id="compare-title">🥊 2개 식품 나란히 비교</h2>' +
        '<button class="sheet-close" type="button" data-action="close-compare" aria-label="닫기">✕</button>' +
      '</div>' +
      '<div class="sheet-body">' +
        '<div class="cmp-head-grid">' +
          '<div></div>' +
          '<div class="cmp-head"><span class="c-emoji" aria-hidden="true">' + foodIconHTML(a) + '</span><span class="c-name">' + esc(a.name) + '</span><span class="c-kcal">' + a.per100g.kcal + ' kcal</span></div>' +
          '<div class="cmp-head"><span class="c-emoji" aria-hidden="true">' + foodIconHTML(b) + '</span><span class="c-name">' + esc(b.name) + '</span><span class="c-kcal">' + b.per100g.kcal + ' kcal</span></div>' +
        '</div>' +
        '<div class="cmp-table">' +
          cmpCell(a, b, "kcal") +
          cmpCell(a, b, "carbs") +
          cmpCell(a, b, "protein") +
          cmpCell(a, b, "fat") +
          cmpCell(a, b, "fiber") +
          '<span class="cmp-row-label">효능 태그</span>' + tagCell(a) + tagCell(b) +
          '<span class="cmp-row-label">요약</span>' + benefitCell(a) + benefitCell(b) +
          '<span class="cmp-row-label">하루 참고량</span>' + dailyCell(a) + dailyCell(b) +
          '<span class="cmp-row-label">주의할 점</span>' + cautionCell(a) + cautionCell(b) +
        '</div>' +
        '<p class="source-note">▲ 표시는 두 식품 중 함량이 더 높은 쪽이에요(100g당 생것 기준). 높다고 해서 무조건 좋은 것은 아니며, 섭취량과 목적에 맞게 보세요.</p>' +
        '<div class="cmp-actions">' +
          '<button class="btn" type="button" data-action="detail-from-cmp" data-id="' + esc(a.id) + '">' + esc(a.name) + ' 상세</button>' +
          '<button class="btn" type="button" data-action="detail-from-cmp" data-id="' + esc(b.id) + '">' + esc(b.name) + ' 상세</button>' +
        '</div>' +
      '</div>';
  }

  function openCompare(keepFocus) {
    if (state.compare.length !== 2) {
      toast("비교할 식품 2개를 담아 주세요");
      return;
    }
    var a = byId(state.compare[0]);
    var b = byId(state.compare[1]);
    if (!a || !b) return;
    if (!keepFocus) lastFocus = document.activeElement;
    var overlay = $("compare-overlay");
    $("compare-content").innerHTML = compareHTML(a, b);
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    var closeBtn = overlay.querySelector(".sheet-close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeCompare() {
    var overlay = $("compare-overlay");
    if (!overlay || !overlay.classList.contains("show")) return;
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
    if (!$("detail-overlay").classList.contains("show")) {
      document.body.classList.remove("locked");
    }
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
  }

  /* ---------------- Events ---------------- */
  function resetFilters() {
    state.q = "";
    state.category = "전체";
    state.tag = null;
    state.showMore = false;
    state.tagsOpen = false;
    var input = $("search-input");
    if (input) input.value = "";
    var clear = $("search-clear");
    if (clear) clear.hidden = true;
    renderCategoryChips();
    renderTagChips();
    renderCards();
  }

  function bindEvents() {
    var input = $("search-input");
    var clearBtn = $("search-clear");
    if (input) {
      input.addEventListener("input", function () {
        state.q = input.value;
        state.showMore = false;
        if (clearBtn) clearBtn.hidden = input.value.length === 0;
        renderCards();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        state.q = "";
        state.showMore = false;
        if (input) { input.value = ""; input.focus(); }
        clearBtn.hidden = true;
        renderCards();
      });
    }

    $("category-chips").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      state.showMore = false;
      renderCategoryChips();
      renderCards();
    });

    $("tag-chips").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tag]");
      if (!btn) return;
      var t = btn.getAttribute("data-tag");
      state.tag = state.tag === t ? null : t;
      state.showMore = false;
      renderTagChips();
      revealActiveTag();
      renderCards();
    });

    var tagMore = $("tag-more");
    if (tagMore) {
      tagMore.addEventListener("click", function () {
        state.tagsOpen = !state.tagsOpen;
        syncTagMore();
      });
    }

    $("reset-btn").addEventListener("click", resetFilters);

    var topFav = $("top-fav-btn");
    if (topFav) {
      topFav.addEventListener("click", function () {
        state.category = state.category === "★ 즐겨찾기" ? "전체" : "★ 즐겨찾기";
        renderCategoryChips();
        renderCards();
        window.scrollTo({ top: 0, behavior: "smooth" });
        if (state.category === "★ 즐겨찾기" && state.favorites.size === 0) toast("아직 즐겨찾기가 없어요. 카드의 ☆를 눌러 보세요");
      });
    }

    $("cards").addEventListener("click", function (e) {
      var fav = e.target.closest("[data-fav]");
      if (fav) { e.stopPropagation(); toggleFavorite(fav.getAttribute("data-fav")); return; }
      var cmp = e.target.closest("[data-cmp]");
      if (cmp) { e.stopPropagation(); toggleCompare(cmp.getAttribute("data-cmp"), false); return; }
      var toggle = e.target.closest('[data-action="toggle-related"]');
      if (toggle) {
        state.showMore = !state.showMore;
        renderCards();
        var again = $("cards").querySelector('[data-action="toggle-related"]');
        if (again) again.focus({ preventScroll: true });
        return;
      }
      var action = e.target.closest('[data-action="reset-filters"]');
      if (action) { resetFilters(); return; }
      var card = e.target.closest("[data-open]");
      if (card) openDetail(card.getAttribute("data-open"));
    });

    $("cards").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest("[data-open]");
      if (!card || e.target !== card) return;
      e.preventDefault();
      openDetail(card.getAttribute("data-open"));
    });

    $("compare-bar").addEventListener("click", function (e) {
      var rm = e.target.closest("[data-cmp-remove]");
      if (rm) { toggleCompare(rm.getAttribute("data-cmp-remove"), false); return; }
      if (e.target.closest("#cmp-go")) openCompare();
      if (e.target.closest("#cmp-clear")) {
        state.compare = [];
        renderCompareBar();
        renderCards();
        toast("비교 목록을 비웠어요");
      }
    });

    $("detail-overlay").addEventListener("click", function (e) {
      if (e.target === this) { closeDetail(); return; }
      // 추천 요리 아코디언: 누르면 재료·요리 방법·팁이 펼쳐진다 (여러 개 동시에 펼침 가능)
      var dishToggle = e.target.closest(".dish-toggle");
      if (dishToggle) {
        var isOpen = dishToggle.getAttribute("aria-expanded") === "true";
        dishToggle.setAttribute("aria-expanded", isOpen ? "false" : "true");
        var panel = document.getElementById(dishToggle.getAttribute("aria-controls"));
        if (panel) panel.hidden = isOpen;
        var dishWrap = dishToggle.closest(".dish");
        if (dishWrap) dishWrap.classList.toggle("open", !isOpen);
        var cue = dishToggle.querySelector(".dish-cue");
        if (cue) cue.textContent = isOpen ? "▸ 레시피" : "▾ 접기";
        return;
      }
      var pairLink = e.target.closest("[data-open-food]");
      if (pairLink) { e.stopPropagation(); openDetail(pairLink.getAttribute("data-open-food"), true); return; }
      var actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      var act = actionBtn.getAttribute("data-action");
      if (act === "close-detail") closeDetail();
      if (act === "fav") toggleFavorite(actionBtn.getAttribute("data-id"));
      if (act === "cmp") toggleCompare(actionBtn.getAttribute("data-id"), true);
    });

    $("compare-overlay").addEventListener("click", function (e) {
      if (e.target === this) { closeCompare(); return; }
      var actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      var act = actionBtn.getAttribute("data-action");
      if (act === "close-compare") closeCompare();
      if (act === "detail-from-cmp") {
        var id = actionBtn.getAttribute("data-id");
        closeCompare();
        openDetail(id);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if ($("compare-overlay").classList.contains("show")) closeCompare();
      else if ($("detail-overlay").classList.contains("show")) closeDetail();
    });
  }

  /* ---------------- PWA install banner ---------------- */
  var deferredPrompt = null;
  var installDismissed = false;
  try { installDismissed = sessionStorage.getItem("eodigood_install_hide") === "1"; } catch (e) {}

  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }

  function showInstallBanner() {
    var banner = $("install-banner");
    if (!banner || isStandalone() || installDismissed) return;
    banner.classList.add("show");
  }
  function hideInstallBanner() {
    var banner = $("install-banner");
    if (banner) banner.classList.remove("show");
  }

  function setupPWA() {
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredPrompt = e;
      showInstallBanner();
    });
    window.addEventListener("appinstalled", function () {
      deferredPrompt = null;
      hideInstallBanner();
      toast("홈 화면에 설치했어요!");
    });
    var yes = $("install-yes");
    if (yes) {
      yes.addEventListener("click", function () {
        if (!deferredPrompt) { hideInstallBanner(); return; }
        deferredPrompt.prompt();
        var p = deferredPrompt.userChoice;
        if (p && typeof p.then === "function") {
          p.then(function () { deferredPrompt = null; hideInstallBanner(); });
        } else {
          deferredPrompt = null;
          hideInstallBanner();
        }
      });
    }
    var no = $("install-no");
    if (no) {
      no.addEventListener("click", function () {
        installDismissed = true;
        try { sessionStorage.setItem("eodigood_install_hide", "1"); } catch (e) {}
        hideInstallBanner();
      });
    }

    if ("serviceWorker" in navigator) {
      var hadController = !!navigator.serviceWorker.controller;
      var reloadedForNewSw = false;
      // 새 서비스 워커가 제어를 넘겨받으면(구버전 캐시 → v5) 한 번 새로 불러온다.
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (!hadController || reloadedForNewSw) return;
        reloadedForNewSw = true;
        window.location.reload();
      });
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js", { scope: "./", updateViaCache: "none" })
          .then(function (reg) {
            // 열자마자 새 SW 체크 (sw.js HTTP 캐시 우회)
            if (reg && typeof reg.update === "function") {
              reg.update().catch(function () {});
            }
          })
          .catch(function (err) {
            // 오프라인 캐시를 못 써도 앱은 정상 동작합니다.
            if (window.console && console.warn) console.warn("[sw] register failed", err);
          });
      });
    }
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    renderCategoryChips();
    renderTagChips();
    renderCards();
    renderCompareBar();
    bindEvents();
    setupPWA();

    window.addEventListener("load", syncTagMore);
    window.addEventListener("resize", function () {
      clearTimeout(tagMoreTimer);
      tagMoreTimer = setTimeout(syncTagMore, 120);
    });
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { syncTagMore(); });
    }

    // 공유 링크(#food=grapefruit) 지원
    try {
      var m = /[#&]food=([^&]+)/.exec(window.location.hash || "");
      if (m) {
        var f = byId(decodeURIComponent(m[1]));
        if (f) setTimeout(function () { openDetail(f.id); }, 60);
      }
    } catch (e) {}

    if (window.console && console.info) {
      console.info("[식탁 백과] loaded " + FOODS.length + " foods");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
