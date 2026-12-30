/* ==========================================================================
   식탁 백과 — 앱 로직 (검색 · 필터 · 상세 · 즐겨찾기 · 2개 비교 · PWA)
   ========================================================================== */
(function () {
  "use strict";

  var FOODS = Array.isArray(window.FOODS) ? window.FOODS : [];
  // 추천 요리 레시피: 별도 파일 recipes.js의 window.NUTRITION_RECIPES
  // 키는 "${foodId}::${dishName}" (data.js의 모든 dish와 1:1)
  var RECIPES = window.NUTRITION_RECIPES && typeof window.NUTRITION_RECIPES === "object" ? window.NUTRITION_RECIPES : {};
  var RECIPE_COUNT = Object.keys(RECIPES).length;
  function fmtCount(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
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
      '</svg>',
    cauliflower: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M17 25 C11 25 8 21 9 17 C10 13 14 11 18 12 C19 8 23 6 26 7 C30 6 34 8 35 12 C39 11 42 14 42 18 C42 22 39 25 35 25 Z" fill="#F7F1DE" stroke="#C9B98C" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 16 C19 14 21 13 23 14 M27 14 C29 12 32 13 33 15 M20 21 C22 19 26 19 28 21" fill="none" stroke="#D9CBA4" stroke-width="1.4" stroke-linecap="round"/><path d="M20 25 C20 30 21 34 24 36 C27 34 28 30 28 25 Z" fill="#A9C48A" stroke="#6F8F4E" stroke-width="1.5" stroke-linejoin="round"/><path d="M14 33 C12 35 13 38 16 38 C17 35 17 33 18 31 Z" fill="#A9C48A" stroke="#6F8F4E" stroke-width="1.3" stroke-linejoin="round"/><path d="M34 33 C36 35 35 38 32 38 C31 35 31 33 30 31 Z" fill="#A9C48A" stroke="#6F8F4E" stroke-width="1.3" stroke-linejoin="round"/></svg>',
    jujube: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><ellipse cx="17" cy="22" rx="7.5" ry="10.5" transform="rotate(-18 17 22)" fill="#B6452F" stroke="#7E3B2A" stroke-width="1.6"/><ellipse cx="31" cy="25" rx="7.5" ry="10.5" transform="rotate(16 31 25)" fill="#A63A28" stroke="#7E3B2A" stroke-width="1.6"/><ellipse cx="24" cy="36" rx="7" ry="9" transform="rotate(-4 24 36)" fill="#C1553B" stroke="#7E3B2A" stroke-width="1.6"/><path d="M17 12 C18 10 20 9 22 9 M31 15 C32 13 34 13 36 13" fill="none" stroke="#6E5A2A" stroke-width="1.6" stroke-linecap="round"/><path d="M13 20 C13 23 14 26 16 28" fill="none" stroke="#D98B73" stroke-width="1.4" stroke-linecap="round"/></svg>',
    lotusroot: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="16" fill="#F5E7CF" stroke="#BFA46F" stroke-width="1.7"/><circle cx="24" cy="24" r="11.5" fill="none" stroke="#D9C49A" stroke-width="1.2"/><g fill="#CBB286"><circle cx="24" cy="15.5" r="2.6"/><circle cx="32" cy="20.5" r="2.4"/><circle cx="32" cy="28.5" r="2.4"/><circle cx="24" cy="32.5" r="2.6"/><circle cx="16" cy="27.5" r="2.4"/><circle cx="16" cy="20.5" r="2.4"/></g><circle cx="24" cy="24" r="2.2" fill="#CBB286"/></svg>',
    ginkgo: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 10 C31 10 37 15 36 22 C35 26 30 27 24 27 C18 27 13 26 12 22 C11 15 17 10 24 10 Z" fill="#E9C86A" stroke="#B08A2A" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 10 L24 22 M18 12 L22 21 M30 12 L26 21" stroke="#C9A340" stroke-width="1.2" stroke-linecap="round"/><ellipse cx="20" cy="34" rx="6.5" ry="8.5" fill="#F1E3BC" stroke="#B79B62" stroke-width="1.6"/><ellipse cx="30" cy="35" rx="5.5" ry="7.5" fill="#EBD9A6" stroke="#B79B62" stroke-width="1.5"/><path d="M17 31 C17 34 17 37 19 39" fill="none" stroke="#CDB581" stroke-width="1.2" stroke-linecap="round"/></svg>',
    acorn: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 15 C31 15 35 22 35 29 C35 36 30 41 24 41 C18 41 13 36 13 29 C13 22 17 15 24 15 Z" fill="#B9783F" stroke="#724A22" stroke-width="1.7" stroke-linejoin="round"/><path d="M13.5 21 C13.5 15 18 10 24 10 C30 10 34.5 15 34.5 21 Z" fill="#7E5731" stroke="#5C3C1E" stroke-width="1.6" stroke-linejoin="round"/><path d="M24 9 C24 6 26 5 28 5" fill="none" stroke="#5C3C1E" stroke-width="1.7" stroke-linecap="round"/><path d="M19 25 C18 29 19 33 21 36" fill="none" stroke="#D9A26D" stroke-width="1.4" stroke-linecap="round"/></svg>',
    siraegi: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M12 15 C16 12 20 14 22 18 C24 14 28 12 32 15 C33 22 30 28 26 32 L22 38 L18 32 C14 28 11 22 12 15 Z" fill="#7C8B4E" stroke="#4E5A2A" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 19 C19 24 20 28 21 33 M24 18 C24 24 24 28 23 34 M29 19 C27 24 26 28 24 33" fill="none" stroke="#5F6D35" stroke-width="1.3" stroke-linecap="round"/><path d="M14 31 C18 34 26 34 30 31" fill="none" stroke="#D9C07A" stroke-width="2.4" stroke-linecap="round"/></svg>',
    ugeoji: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 8 C33 10 40 17 38 26 C36 33 30 36 28 40 C26 37 22 37 20 40 C18 36 12 33 10 26 C8 17 15 10 24 8 Z" fill="#9FBF6E" stroke="#5E8236" stroke-width="1.7" stroke-linejoin="round"/><path d="M24 10 C24 18 24 28 24 37 M16 17 C19 22 20 27 21 32 M32 17 C29 22 28 27 27 32" fill="none" stroke="#7FA552" stroke-width="1.4" stroke-linecap="round"/></svg>',
    gotgam: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="26" r="14" fill="#D9822B" stroke="#9A571A" stroke-width="1.7"/><circle cx="24" cy="26" r="9" fill="none" stroke="#B96A20" stroke-width="1.3"/><path d="M18 13 L24 10 L30 13 L24 16 Z" fill="#7E6B3A" stroke="#5C4C22" stroke-width="1.4" stroke-linejoin="round"/><path d="M18 22 C18 26 20 30 23 32" fill="none" stroke="#F0B56A" stroke-width="1.5" stroke-linecap="round"/><path d="M20 13 C18 11 17 10 16 9 M28 13 C30 11 31 10 32 9" fill="none" stroke="#5C4C22" stroke-width="1.5" stroke-linecap="round"/></svg>',
    omija: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 24 C22 19 20 13 18 9 M24 24 C27 19 30 15 33 11 M24 24 C24 28 24 33 24 38" fill="none" stroke="#7A5B3A" stroke-width="1.3" stroke-linecap="round"/><g fill="#C8322F" stroke="#8A1E1E" stroke-width="1.3"><circle cx="16" cy="20" r="5"/><circle cx="26" cy="16" r="5"/><circle cx="35" cy="21" r="5"/><circle cx="19" cy="30" r="5"/><circle cx="29" cy="31" r="5"/><circle cx="24" cy="24" r="5"/></g><g fill="#F19A8E"><circle cx="15" cy="18.5" r="1.3"/><circle cx="25" cy="14.5" r="1.3"/><circle cx="34" cy="19.5" r="1.3"/></g></svg>',
    sansuyu: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M18 15 C20 11 24 9 28 9 M30 22 C32 20 35 19 37 18" fill="none" stroke="#5E6B2E" stroke-width="1.5" stroke-linecap="round"/><g fill="#D4402E" stroke="#8E2318" stroke-width="1.4"><ellipse cx="16" cy="24" rx="5" ry="9" transform="rotate(-22 16 24)"/><ellipse cx="26" cy="20" rx="5" ry="9" transform="rotate(8 26 20)"/><ellipse cx="33" cy="29" rx="5" ry="9" transform="rotate(28 33 29)"/><ellipse cx="25" cy="37" rx="5" ry="8" transform="rotate(-8 25 37)"/></g><ellipse cx="25" cy="19" rx="6" ry="4" transform="rotate(-25 25 19)" fill="#8FB35E" stroke="#5E8236" stroke-width="1.3"/></svg>',
    gugija: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 9 C27 6 32 6 35 8 C32 11 28 12 24 12 Z" fill="#8FB35E" stroke="#5E8236" stroke-width="1.3"/><g fill="#E0452C" stroke="#9C2A1A" stroke-width="1.3"><ellipse cx="15" cy="20" rx="4" ry="6.5" transform="rotate(-25 15 20)"/><ellipse cx="24" cy="15" rx="4" ry="6.5" transform="rotate(5 24 15)"/><ellipse cx="33" cy="21" rx="4" ry="6.5" transform="rotate(25 33 21)"/><ellipse cx="18" cy="31" rx="4" ry="6.5" transform="rotate(15 18 31)"/><ellipse cx="29" cy="33" rx="4" ry="6.5" transform="rotate(-15 29 33)"/></g><g fill="#F6A28C"><circle cx="14" cy="18" r="1.1"/><circle cx="23.5" cy="13" r="1.1"/><circle cx="32.5" cy="19" r="1.1"/></g></svg>',
    mideodeok: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M14 14 C18 10 26 10 30 13 C34 16 35 22 33 28 C31 33 27 35 24 35 C21 35 18 33 17 28 Z" fill="#C9845E" stroke="#7E4A30" stroke-width="1.7" stroke-linejoin="round"/><path d="M18 14 C20 20 21 26 22 33 M24 12 C25 19 26 26 26 34 M29 14 C29 20 28 26 27 32" fill="none" stroke="#A96543" stroke-width="1.3" stroke-linecap="round"/><path d="M24 35 C24 38 26 41 29 42 M21 35 C20 38 19 40 17 42" fill="none" stroke="#B97950" stroke-width="1.7" stroke-linecap="round"/><path d="M17 16 C16 18 16 20 17 22" fill="none" stroke="#E7B08F" stroke-width="1.4" stroke-linecap="round"/></svg>',
    hwangtae: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M8 27 C15 18 27 17 34 23 L41 17 L40 27 L42 36 L34 30 C27 36 15 35 8 27 Z" fill="#F0DFA6" stroke="#A88F4A" stroke-width="1.7" stroke-linejoin="round"/><circle cx="15" cy="25" r="1.4" fill="#5C4C22"/><path d="M20 22 C23 25 23 29 20 31 M26 22 C29 25 29 29 26 31" fill="none" stroke="#D2BE7E" stroke-width="1.3" stroke-linecap="round"/></svg>',
    bugeo: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M8 27 C15 18 27 17 34 23 L41 17 L40 27 L42 36 L34 30 C27 36 15 35 8 27 Z" fill="#D9B27A" stroke="#8B6A36" stroke-width="1.7" stroke-linejoin="round"/><circle cx="15" cy="25" r="1.4" fill="#4A3A1C"/><path d="M20 22 C23 25 23 29 20 31 M26 22 C29 25 29 29 26 31" fill="none" stroke="#B8935A" stroke-width="1.3" stroke-linecap="round"/></svg>',
    kodari: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M8 27 C15 18 27 17 34 23 L41 17 L40 27 L42 36 L34 30 C27 36 15 35 8 27 Z" fill="#E7E3D2" stroke="#8E917A" stroke-width="1.7" stroke-linejoin="round"/><circle cx="15" cy="25" r="1.4" fill="#4A4A3A"/><path d="M22 20 L21 26 L27 25 L26 31 L31 27 L30 22 Z" fill="#CFCBB7" stroke="#9FA28A" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    loach: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M7 29 C12 20 22 17 30 20 C36 22 40 27 40 31 C36 33 32 30 29 28 C23 26 15 31 10 35 C8 34 7 32 7 29 Z" fill="#8C7A5A" stroke="#5A4A2E" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="28" r="1.5" fill="#2E2618"/><path d="M9 28 C6 27 5 25 5 23 M10 30 C7 31 5 33 5 35" fill="none" stroke="#5A4A2E" stroke-width="1.3" stroke-linecap="round"/><path d="M16 25 C18 24 21 24 23 25 M18 30 C21 30 24 29 26 27" fill="none" stroke="#BFAA85" stroke-width="1.3" stroke-linecap="round"/></svg>',
    daseulgi: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 10 C34 10 40 18 39 27 C38 35 32 41 24 41 C16 41 9 35 9 27 C9 19 16 13 23 13 C30 13 34 18 34 24 C34 30 30 34 24 34 C19 34 16 31 16 26 C16 22 19 20 22 20 C25 20 27 22 27 25" fill="none" stroke="#5A5148" stroke-width="4.6" stroke-linecap="round"/><path d="M29 32 C32 34 34 37 35 40" fill="none" stroke="#7A6F62" stroke-width="3.2" stroke-linecap="round"/><path d="M15 20 C18 16 24 14 30 15" fill="none" stroke="#A39686" stroke-width="1.4" stroke-linecap="round"/></svg>',
    sundubu: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M8 24 C8 33 14 40 24 40 C34 40 40 33 40 24 Z" fill="#E9F1F5" stroke="#8FA6B5" stroke-width="1.7" stroke-linejoin="round"/><path d="M13 24 C15 20 19 18 23 19 C25 17 30 17 32 20 C35 20 37 22 37 24 Z" fill="#FFFFFF" stroke="#C3D3DE" stroke-width="1.5" stroke-linejoin="round"/><path d="M17 29 C20 27 24 27 27 29 M21 33 C24 31 27 31 30 33" fill="none" stroke="#C3D3DE" stroke-width="1.4" stroke-linecap="round"/><path d="M12 24 L36 24" stroke="#8FA6B5" stroke-width="1.4"/><path d="M30 14 C32 11 34 10 37 10" fill="none" stroke="#E08B5A" stroke-width="1.6" stroke-linecap="round"/></svg>',
    silkentofu: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M12 20 L24 14 L36 20 L36 32 L24 38 L12 32 Z" fill="#FFFFFF" stroke="#A9B5BF" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 20 L24 26 L36 20 M24 26 L24 38" fill="none" stroke="#C3CFD8" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 34 C14 40 34 40 40 34" fill="none" stroke="#8FA6B5" stroke-width="1.6" stroke-linecap="round"/><path d="M29 18 C31 16 33 15 35 15" fill="none" stroke="#9CC08A" stroke-width="1.5" stroke-linecap="round"/></svg>',
    yubu: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M14 14 C18 11 30 11 34 14 C36 20 36 30 34 36 C30 39 18 39 14 36 C12 30 12 20 14 14 Z" fill="#E2A84E" stroke="#9A6A1E" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 20 C18 22 30 22 34 20 M14 30 C18 32 30 32 34 30" fill="none" stroke="#C58A33" stroke-width="1.4" stroke-linecap="round"/><path d="M24 13 C26 16 26 22 24 26" fill="none" stroke="#8E5E1A" stroke-width="1.5" stroke-linecap="round"/><path d="M18 16 C18 18 18 20 19 22" fill="none" stroke="#F4CE8F" stroke-width="1.4" stroke-linecap="round"/></svg>',
    perillaseed: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g fill="#9C7B4E" stroke="#6B4E2A" stroke-width="0.8"><ellipse cx="14" cy="16" rx="4.6" ry="3.2" transform="rotate(-28 14 16)"/><ellipse cx="25" cy="12" rx="4.6" ry="3.2" transform="rotate(12 25 12)"/><ellipse cx="36" cy="17" rx="4.6" ry="3.2" transform="rotate(36 36 17)"/><ellipse cx="12" cy="28" rx="4.6" ry="3.2" transform="rotate(18 12 28)"/><ellipse cx="24" cy="24" rx="4.8" ry="3.3" transform="rotate(-16 24 24)"/><ellipse cx="36" cy="29" rx="4.6" ry="3.2" transform="rotate(-30 36 29)"/><ellipse cx="16" cy="38" rx="4.6" ry="3.2" transform="rotate(-10 16 38)"/><ellipse cx="29" cy="37" rx="4.6" ry="3.2" transform="rotate(26 29 37)"/></g><g fill="#E7D6B8"><circle cx="13" cy="15" r="1.1"/><circle cx="25" cy="11.5" r="1.1"/><circle cx="36" cy="16.5" r="1.1"/><circle cx="23.5" cy="23.5" r="1.1"/></g></svg>',
    caper: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M15 24 C16 27 18 30 20 32 M27 20 C26 24 24 27 22 30 M36 28 C34 31 33 33 32 34" fill="none" stroke="#55692C" stroke-width="1.3" stroke-linecap="round"/><g fill="#8DA35C" stroke="#55692C" stroke-width="1.5"><ellipse cx="15" cy="18" rx="5" ry="6.5" transform="rotate(-20 15 18)"/><ellipse cx="27" cy="14" rx="5" ry="6.5" transform="rotate(10 27 14)"/><ellipse cx="36" cy="22" rx="5" ry="6.5" transform="rotate(30 36 22)"/><ellipse cx="20" cy="31" rx="5" ry="6.5" transform="rotate(10 20 31)"/><ellipse cx="31" cy="34" rx="5" ry="6.5" transform="rotate(-15 31 34)"/></g><g fill="#C4D69A"><circle cx="14" cy="16" r="1.2"/><circle cx="26" cy="12" r="1.2"/><circle cx="35" cy="20" r="1.2"/></g></svg>',
    chayote: '<svg class="food-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M24 8 C28 12 32 17 34 23 C36 30 32 39 24 40 C16 39 12 30 14 23 C16 17 20 12 24 8 Z" fill="#CFE0A8" stroke="#7E9552" stroke-width="1.7" stroke-linejoin="round"/><path d="M24 10 C24 20 24 30 24 39" fill="none" stroke="#AFC283" stroke-width="1.4"/><path d="M18 22 C17 26 17 30 18 34 M30 22 C31 26 31 30 30 34" fill="none" stroke="#AFC283" stroke-width="1.2" stroke-linecap="round"/><path d="M22 8 C22 5 24 4 26 4" fill="none" stroke="#6C7E42" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };
  function foodIconHTML(f) {
    if (f && FOOD_SVG[f.id]) return FOOD_SVG[f.id];
    return esc(f && f.emoji != null ? f.emoji : "");
  }

  /* ---------------- 실사 사진 스프라이트 타일 (5×5 × 16장 = 400종, 오프라인 JPEG) ---------------- */
  function foodPhotoHTML(f, extraClass) {
    if (!f || typeof f.spIdx !== "number") return "";
    var sheet = Math.floor(f.spIdx / 25);
    var n = f.spIdx % 25;
    var row = Math.floor(n / 5), col = n % 5;
    var s = (sheet < 10 ? "0" : "") + sheet;
    return '<span class="food-photo' + (extraClass ? " " + extraClass : "") + '" aria-hidden="true" style="background-image:url(\'sprites/sheet_' + s + '.jpg?v=18\');background-position:' + (col * 25) + '% ' + (row * 25) + '%"></span>';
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

  // 초성 검색 (예: "ㅂㄹㅋㄹ" → 브로콜리, "ㅅㄱㅊ" → 시금치, "ㄱㅊ" → 김치·고춧잎)
  var CHOSUNG = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  function isChosungQuery(q) { return /^[ㄱ-ㅎ]+$/.test(q); }
  function chosungOf(text) {
    var out = "";
    var str = String(text || "");
    for (var i = 0; i < str.length; i++) {
      var code = str.charCodeAt(i);
      if (code >= 0xAC00 && code <= 0xD7A3) out += CHOSUNG.charAt(Math.floor((code - 0xAC00) / 588));
      else if (str.charAt(i) !== " ") out += str.charAt(i);
    }
    return out;
  }

  // 1단계: 이름·영문명 직접 일치 (완전 일치 → 앞부분 일치 → 포함 순) · 초성 쿼리도 같은 규칙
  function nameMatchRank(f, q) {
    if (isChosungQuery(q)) {
      var cs = chosungOf(f.name);
      if (cs === q) return 0;
      if (cs.indexOf(q) === 0) return 1;
      if (cs.indexOf(q) !== -1) return 2;
      return -1;
    }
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
          foodPhotoHTML(f, "card-photo") +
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
        meta.innerHTML = '<strong>' + res.direct.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· ' + (isChosungQuery(res.q) ? '초성 일치' : '이름 일치') + '</span>';
      } else if (res.mode === "related") {
        meta.innerHTML = '<strong>' + res.related.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· 이름 일치 없음 → 효능·부작용·궁합·요리까지 검색</span>';
      } else {
        meta.innerHTML = active
          ? '<strong>' + list.length + '종</strong>을 찾았어요 <span style="color:var(--text-3)">· 전체 ' + FOODS.length + '종 중</span>'
          : '<strong>전체 ' + FOODS.length + '종</strong> <span style="color:var(--text-3)">· 레시피 ' + fmtCount(RECIPE_COUNT) + '개 · 카드를 눌러 영양성분·궁합 보기</span>';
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
          html += '<div class="cmp-slot filled">' + foodPhotoHTML(f, "cmp-photo-sm") + '<span style="overflow:hidden;text-overflow:ellipsis">' +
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
    var dishItems = (f.dishes || []).map(function (d, i) {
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
    });
    var dishCount = dishItems.length;
    var firstDishes = dishItems.slice(0, 3).join("");
    var restDishes = dishItems.slice(3).join("");
    var restDishCount = Math.max(0, dishCount - 3);

    return '' +
      '<div class="sheet-handle" aria-hidden="true"></div>' +
      '<div class="sheet-head">' +
        foodPhotoHTML(f, "detail-photo") +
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

        (dishCount ? '<section class="sec" aria-label="추천 요리">' +
          '<h3 class="sec-title"><span class="t-ico" aria-hidden="true">🍳</span>추천 요리<span class="t-sub">' + dishCount + '가지</span></h3>' +
          '<div class="dishes">' + firstDishes +
            (restDishCount ? '<div class="dishes-rest" id="dishes-rest-' + esc(f.id) + '" hidden>' + restDishes + '</div>' +
              '<button class="dish-more-btn" type="button" data-action="toggle-dishes" aria-expanded="false" aria-controls="dishes-rest-' + esc(f.id) + '" data-rest="' + restDishCount + '">나머지 ' + restDishCount + '개 레시피 더 보기 ▾</button>' : '') +
          '</div>' +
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
          '<div class="cmp-head">' + foodPhotoHTML(a, "cmp-photo") + '<span class="c-name">' + esc(a.name) + '</span><span class="c-kcal">' + a.per100g.kcal + ' kcal</span></div>' +
          '<div class="cmp-head">' + foodPhotoHTML(b, "cmp-photo") + '<span class="c-name">' + esc(b.name) + '</span><span class="c-kcal">' + b.per100g.kcal + ' kcal</span></div>' +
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

  /* ---------------- 빠른 검색 힌트 · 자동완성 ---------------- */
  function suggestList(q) {
    var s = String(q || "").trim().toLowerCase();
    if (!s) return [];
    var out = [];
    for (var i = 0; i < FOODS.length; i++) {
      var r = nameMatchRank(FOODS[i], s);
      if (r !== -1) out.push({ f: FOODS[i], r: r });
    }
    out.sort(function (a, b) { return a.r - b.r || a.f.name.length - b.f.name.length; });
    return out.slice(0, 8).map(function (x) { return x.f; });
  }
  function renderSuggest() {
    var box = $("search-suggest");
    if (!box) return;
    var q = state.q.trim();
    var items = q ? suggestList(q) : [];
    if (!items.length) { box.hidden = true; box.innerHTML = ""; return; }
    box.innerHTML = items.map(function (f) {
      return '<button class="suggest-item" type="button" role="option" data-suggest="' + esc(f.name) + '">' +
        '<span class="s-name">' + esc(f.name) + '</span><span class="s-cat">' + esc(f.category) + '</span></button>';
    }).join("");
    box.hidden = false;
  }
  function renderHints() {
    var hints = $("search-hints");
    if (!hints) return;
    hints.hidden = state.q.trim() !== "";
  }
  function applyQuery(q, focus) {
    state.q = q;
    state.showMore = false;
    var input = $("search-input");
    if (input && input.value !== q) input.value = q;
    var clear = $("search-clear");
    if (clear) clear.hidden = q.length === 0;
    renderSuggest();
    renderHints();
    renderCards();
    if (focus && input) input.focus();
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
    renderSuggest();
    renderHints();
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
        renderSuggest();
        renderHints();
        renderCards();
      });
      input.addEventListener("focus", function () { renderSuggest(); });
      input.addEventListener("blur", function () {
        setTimeout(function () { var box = $("search-suggest"); if (box) box.hidden = true; }, 150);
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "Escape") { var box = $("search-suggest"); if (box) box.hidden = true; }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        state.q = "";
        state.showMore = false;
        if (input) { input.value = ""; input.focus(); }
        clearBtn.hidden = true;
        renderSuggest();
        renderHints();
        renderCards();
      });
    }

    var hints = $("search-hints");
    if (hints) {
      hints.addEventListener("click", function (e) {
        var b = e.target.closest("[data-hint]");
        if (!b) return;
        applyQuery(b.getAttribute("data-hint"), true);
      });
    }
    var sug = $("search-suggest");
    if (sug) {
      sug.addEventListener("mousedown", function (e) { e.preventDefault(); });
      sug.addEventListener("click", function (e) {
        var b = e.target.closest("[data-suggest]");
        if (!b) return;
        applyQuery(b.getAttribute("data-suggest"), false);
        var box = $("search-suggest");
        if (box) box.hidden = true;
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
      var moreBtn = e.target.closest('[data-action="toggle-dishes"]');
      if (moreBtn) {
        var restBox = document.getElementById(moreBtn.getAttribute("aria-controls"));
        var isOpen = moreBtn.getAttribute("aria-expanded") === "true";
        if (restBox) restBox.hidden = isOpen;
        moreBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        moreBtn.textContent = isOpen ? ("나머지 " + moreBtn.getAttribute("data-rest") + "개 레시피 더 보기 ▾") : "레시피 접기 ▴";
        if (isOpen) {
          var dishSec = moreBtn.closest(".sec");
          if (dishSec && dishSec.scrollIntoView) dishSec.scrollIntoView({ block: "start", behavior: "smooth" });
        }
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
    renderHints();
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
