/* ==========================================================================
   어디에 좋을까? — 식품별 영양성분·효능·부작용 사전 (60종)
   - 100g당 영양성분은 생것·가식부 기준 대표값(소수 반올림)
   - 출처: 농촌진흥청 국가표준식품성분 DB 10.4, USDA FoodData Central(SR Legacy),
           식약처 식품영양성분 DB, 표준수산물성분표(2023), 일본 식품표준성분표(八訂)
   - 표본·품종·산지·조리 상태에 따라 실제 값은 달라질 수 있음
   ========================================================================== */
const FOODS = [
  /* ---------------- 채소 (16) ---------------- */
  {
    id: "broccoli", name: "브로콜리", en: "Broccoli", emoji: "🥦", category: "채소", season: "봄·가을",
    summary: "비타민 C·엽산·식이섬유를 한 번에 담은 대표 십자화과 채소",
    per100g: { kcal: 32, carbs: 6.3, protein: 3.1, fat: 0.2, fiber: 3.1 },
    micros: [
      { name: "비타민 C", amount: "29.2", unit: "mg" },
      { name: "엽산", amount: "43", unit: "µg" },
      { name: "비타민 K", amount: "101", unit: "µg" }
    ],
    tags: ["면역", "항산화", "눈건강", "장건강"],
    benefits: "비타민 C와 베타카로틴이 세포를 산화 스트레스로부터 보호하고 면역 기능을 돕습니다. 설포라판 등 십자화과 성분은 해독 효소 활동과 항산화 방어에 기여합니다. 식이섬유가 풍부해 포만감과 장 운동을 돕습니다.",
    cautions: "생으로 많이 먹으면 가스·복부 팽만이 생길 수 있고, 갑상선 기능이 낮은 사람이 생십자화과를 대량으로 먹으면 요오드 흡수를 방해할 수 있어 적당량이 좋습니다. 흐르는 물에 잘 씻고, 익히면 부드러워집니다.",
    daily: "하루 100~200g(생것 기준, 익혀 먹으면 더 부드럽게)",
    goodPairs: [
      { name: "토마토", why: "비타민 C가 토마토의 철분 흡수를 돕습니다" },
      { name: "올리브유", why: "지용성 비타민 K·카로티노이드 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "갑상선약(레보티록신)", why: "생십자화과 대량 섭취를 피하고 복약과 시간을 두세요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('21) · USDA FoodData Central"
  },
  {
    id: "spinach", name: "시금치", en: "Spinach", emoji: "🥬", category: "채소", season: "봄·가을·겨울",
    summary: "철·엽산·루테인·비타민 K가 풍부한 짙은 잎채소",
    per100g: { kcal: 29, carbs: 4.9, protein: 3.4, fat: 0.4, fiber: 3.1 },
    micros: [
      { name: "철", amount: "2.5", unit: "mg" },
      { name: "엽산", amount: "170", unit: "µg" },
      { name: "비타민 K", amount: "390", unit: "µg" }
    ],
    tags: ["눈건강", "항산화", "근육·뼈", "피로회복"],
    benefits: "루테인·제아잔틴과 베타카로틴이 황반을 보호하는 눈 건강에 도움을 줍니다. 엽산과 철분은 적혈구 생성과 세포 분열에 관여해 피로 회복을 돕습니다. 비타민 K는 뼈 건강과 정상적인 혈액 응고에 필요합니다.",
    cautions: "수산(옥살산)이 많아 신장 결석 경험이 있으면 데쳐 물을 버리거나 과량 섭취를 피하세요. 비타민 K가 풍부해 와파린 같은 항응고제 복용자는 섭취량을 일정하게 유지하고 전문가와 상의해야 합니다.",
    daily: "하루 70~150g",
    goodPairs: [
      { name: "레몬", why: "비타민 C가 비헴철 흡수를 돕습니다" },
      { name: "두부", why: "식물성 철분과 단백질을 서로 보완합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K 함량이 높아 섭취량 변화가 약효에 영향을 줄 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('14) · USDA FoodData Central"
  },
  {
    id: "tomato", name: "토마토", en: "Tomato", emoji: "🍅", category: "채소", season: "여름",
    summary: "라이코펜과 칼륨이 풍부한 여름 대표 과채",
    per100g: { kcal: 18, carbs: 3.9, protein: 0.9, fat: 0.2, fiber: 1.2 },
    micros: [
      { name: "비타민 C", amount: "14", unit: "mg" },
      { name: "칼륨", amount: "237", unit: "mg" },
      { name: "라이코펜", amount: "2573", unit: "µg" }
    ],
    tags: ["항산화", "눈건강", "피부", "혈압"],
    benefits: "라이코펜이 활성산소를 중화해 세포와 피부를 보호하는 항산화 작용을 합니다. 칼륨이 나트륨 배출을 도와 혈압 관리에 기여하고, 비타민 C는 면역과 피부 건강을 돕습니다.",
    cautions: "산성이 있어 속쓰림·역류성 식도염이 있으면 공복 섭취를 피하세요. 라이코펜은 기름에 익힐 때 흡수가 좋아지며, 꽃가루 알레르기와 교차하는 토마토 알레르기가 드물게 있습니다.",
    daily: "하루 1~2개(100~200g)",
    goodPairs: [
      { name: "올리브유", why: "라이코펜이 지용성이라 기름과 함께 흡수가 좋아집니다" },
      { name: "브로콜리", why: "비타민 C·라이코펜 항산화 성분을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "공복 위산과다", why: "산이 강해 빈속에 많이 먹으면 속쓰림이 생길 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "carrot", name: "당근", en: "Carrot", emoji: "🥕", category: "채소", season: "가을·겨울",
    summary: "베타카로틴이 풍부해 눈과 피부 건강에 좋은 뿌리채소",
    per100g: { kcal: 41, carbs: 9.6, protein: 0.9, fat: 0.2, fiber: 2.8 },
    micros: [
      { name: "베타카로틴", amount: "8285", unit: "µg" },
      { name: "비타민 K", amount: "13.2", unit: "µg" },
      { name: "칼륨", amount: "320", unit: "mg" }
    ],
    tags: ["눈건강", "피부", "면역", "항산화"],
    benefits: "베타카로틴은 체내에서 비타민 A로 전환되어 시력(특히 어두운 곳 적응)과 피부 점막 보호에 기여합니다. 식이섬유와 칼륨이 장 건강과 혈압 관리에 도움을 줍니다.",
    cautions: "베타카로틴이 많아 과량 섭취 시 피부가 노랗게 보일 수 있으나 일시적입니다. 흡연자는 고용량 베타카로틴 보충제를 피해야 하며(일반 식품 섭취는 무방), 당뇨병 환자는 당 지수를 고려해 적당량을 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "참기름·올리브유", why: "지용성 베타카로틴의 흡수를 높입니다" },
      { name: "달걀", why: "단백질·지용성 비타민을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "흡연·고용량 보충제", why: "고용량 베타카로틴 보충제는 흡연자에서 폐암 위험 연구가 있어 과량 복용을 피합니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "cabbage", name: "양배추", en: "Cabbage", emoji: "🥬", category: "채소", season: "봄·가을·겨울",
    summary: "비타민 C와 식이섬유가 든 아삭한 십자화과 잎채소",
    per100g: { kcal: 25, carbs: 5.8, protein: 1.3, fat: 0.1, fiber: 2.5 },
    micros: [
      { name: "비타민 C", amount: "36.6", unit: "mg" },
      { name: "비타민 K", amount: "76", unit: "µg" },
      { name: "엽산", amount: "43", unit: "µg" }
    ],
    tags: ["장건강", "면역", "항산화"],
    benefits: "비타민 C와 글루코시놀레이트가 항산화 작용과 면역 기능을 돕습니다. 식이섬유가 장내 유익균의 먹이가 되어 장 건강과 포만감에 기여합니다.",
    cautions: "많이 먹으면 가스·복부 팽만을 느낄 수 있고, 갑상선 기능 저하증이 있으면 생으로 대량 섭취하지 말고 익혀 적당량 드세요. 나트륨이 높은 절임 양념은 과식하지 마세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "요거트", why: "유산균과 식이섬유를 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "갑상선약 복용 시 생대량", why: "생 십자화과 대량 섭취는 요오드 대사를 방해할 수 있어 익혀서 적당량 드세요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "garlic", name: "마늘", en: "Garlic", emoji: "🧄", category: "채소", season: "여름 수확",
    summary: "알리신 성분이 면역과 혈압·혈행 관리에 관심을 모으는 향신채",
    per100g: { kcal: 149, carbs: 33.1, protein: 6.4, fat: 0.5, fiber: 2.1 },
    micros: [
      { name: "셀레늄", amount: "14.2", unit: "µg" },
      { name: "비타민 B6", amount: "1.24", unit: "mg" },
      { name: "비타민 C", amount: "31.2", unit: "mg" }
    ],
    tags: ["면역", "혈압", "항산화", "장건강"],
    benefits: "알리신 등 유황 화합물이 항산화·항균 작용을 하고 면역 기능에 기여합니다. 혈관 확장과 혈소판 기능에 관여해 혈압·혈행 관리에 도움을 줄 수 있습니다.",
    cautions: "생마늘은 위 점막을 자극해 공복에 많이 먹으면 속쓰림·역류를 일으킬 수 있습니다. 항응고제(와파린) 복용자나 수술 전에는 과량 섭취를 피하고, 항암치료 중이면 상호작용을 전문가와 상의하세요.",
    daily: "하루 1~2쪽(약 5~10g)",
    goodPairs: [
      { name: "양파", why: "유황 화합물과 케르세틴을 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "항응고제(와파린)", why: "혈소판 억제 작용이 더해져 출혈 경향을 높일 수 있습니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "onion", name: "양파", en: "Onion", emoji: "🧅", category: "채소", season: "봄·여름",
    summary: "케르세틴과 유황 화합물이 풍부한 매운맛 뿌리채소",
    per100g: { kcal: 40, carbs: 9.3, protein: 1.1, fat: 0.1, fiber: 1.7 },
    micros: [
      { name: "케르세틴", amount: "20~30", unit: "mg 내외" },
      { name: "비타민 C", amount: "7.4", unit: "mg" },
      { name: "칼륨", amount: "146", unit: "mg" }
    ],
    tags: ["혈압", "혈당", "항산화"],
    benefits: "케르세틴과 유황 화합물이 항산화 작용과 혈관 건강에 기여합니다. 식이섬유와 크로뮴 등 성분이 혈당 조절과 혈압 관리에 도움을 줄 수 있습니다.",
    cautions: "가스·복부 팽만을 유발할 수 있으며, 익히면 부드러워집니다. 항응고제 복용자는 생양파를 지나치게 많이 먹지 마세요. 눈을 자극하는 휘발성 성분은 냉장 후 채소 썰기로 줄일 수 있습니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "고등어", why: "혈관에 좋은 불포화지방과 항산화 성분을 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "항응고제 복용 시 대량 섭취", why: "혈소판 응집 억제 작용을 더할 수 있습니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "sweetpotato", name: "고구마", en: "Sweet Potato", emoji: "🍠", category: "채소", season: "가을·겨울",
    summary: "식이섬유와 베타카로틴이 풍부한 구황작물",
    per100g: { kcal: 86, carbs: 20.1, protein: 1.6, fat: 0.1, fiber: 3.0 },
    micros: [
      { name: "베타카로틴", amount: "8509", unit: "µg" },
      { name: "칼륨", amount: "337", unit: "mg" },
      { name: "비타민 C", amount: "2.4", unit: "mg" }
    ],
    tags: ["장건강", "눈건강", "피부", "혈당"],
    benefits: "식이섬유가 장 운동과 포만감을 돕고, 베타카로틴이 눈과 피부 점막 건강에 기여합니다. 칼륨이 나트륨 배출을 도와 혈압 관리에 좋습니다.",
    cautions: "당질이 많아 당뇨병이 있으면 한 번에 많이 먹지 말고 밥 양과 바꾸어 드세요. 생고구마는 소화가 잘 안 되고, 검은 반점·상처가 있는 것은 골라내세요.",
    daily: "하루 100~150g(밥 한 공기의 절반~1/3로 대체)",
    goodPairs: [
      { name: "우유", why: "단백질·칼슘과 함께 혈당 상승을 완만하게 합니다" }
    ],
    badPairs: [
      { name: "단 음료·과자", why: "당질이 겹쳐 혈당 부담이 커집니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "potato", name: "감자", en: "Potato", emoji: "🥔", category: "채소", season: "여름·가을",
    summary: "칼륨과 비타민 C가 의외로 많은 든든한 탄수화물 식품",
    per100g: { kcal: 77, carbs: 17.6, protein: 2.0, fat: 0.1, fiber: 2.2 },
    micros: [
      { name: "칼륨", amount: "425", unit: "mg" },
      { name: "비타민 C", amount: "19.7", unit: "mg" },
      { name: "비타민 B6", amount: "0.3", unit: "mg" }
    ],
    tags: ["혈압", "피로회복", "장건강", "체중관리"],
    benefits: "칼륨이 풍부해 나트륨 배출과 혈압 관리에 도움을 줍니다. 비타민 C와 B6가 피로 회복과 에너지 대사에 기여하며, 껍질째 먹으면 식이섬유를 더할 수 있습니다.",
    cautions: "초록색으로 변한 감자와 싹이 난 부분에는 솔라닌이 있어 잘라내고 먹어야 합니다. 튀기면 지방·나트륨이 급증하므로 삶기·찜·구이를 권하며, 당뇨병 환자는 밥과 양을 조절하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "달걀", why: "단백질과 비타민·미네랄을 보완해 한 끼 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "싹·초록 부분", why: "솔라닌 독소가 있어 반드시 도려내고 조리하세요" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "bellpepper", name: "파프리카", en: "Bell Pepper", emoji: "🫑", category: "채소", season: "여름·가을",
    summary: "비타민 C가 레몬을 넘는 색색의 아삭한 과채",
    per100g: { kcal: 31, carbs: 6.0, protein: 1.0, fat: 0.3, fiber: 2.1 },
    micros: [
      { name: "비타민 C", amount: "127.7", unit: "mg" },
      { name: "베타카로틴", amount: "1624", unit: "µg" },
      { name: "비타민 B6", amount: "0.29", unit: "mg" }
    ],
    tags: ["면역", "피부", "눈건강", "항산화"],
    benefits: "비타민 C가 하루 권장량을 훌쩍 넘겨 면역 기능과 피부 콜라겐 합성을 돕습니다. 카로티노이드가 항산화 작용과 눈 건강에 기여합니다.",
    cautions: "위가 민감하면 꼭지·씨 부분을 제거하세요. 생으로 많이 먹으면 가스가 찰 수 있고, 피부 접촉 알레르기가 드물게 있습니다.",
    daily: "하루 1/2~1개(100g 전후)",
    goodPairs: [
      { name: "닭가슴살", why: "비타민 C가 고기 철분 흡수를 돕고 단백질을 보완합니다" }
    ],
    badPairs: [
      { name: "위염·공복", why: "생과량은 위 자극이 될 수 있어 소량씩 드세요" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "cucumber", name: "오이", en: "Cucumber", emoji: "🥒", category: "채소", season: "여름",
    summary: "수분 95%로 수분 보충과 체중 관리에 좋은 아삭한 채소",
    per100g: { kcal: 15, carbs: 3.6, protein: 0.7, fat: 0.1, fiber: 0.5 },
    micros: [
      { name: "칼륨", amount: "147", unit: "mg" },
      { name: "비타민 K", amount: "16.4", unit: "µg" },
      { name: "수분", amount: "95", unit: "g" }
    ],
    tags: ["피부", "체중관리", "혈압"],
    benefits: "수분이 많아 갈증 해소와 포만감에 도움을 주며 열량이 낮아 체중 관리에 좋습니다. 칼륨과 실리카가 수분 균형과 피부 건강에 기여합니다.",
    cautions: "오이 껍질의 쓴맛(쿠쿠르비타신)은 과량에서 위장을 자극할 수 있으니 아주 쓴 부분은 도려내세요. 피클·무침은 나트륨이 높아 생으로 먹는 것이 좋습니다.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "토마토", why: "수분·칼륨을 함께 보충해 여름 수분 관리에 좋습니다" }
    ],
    badPairs: [
      { name: "짜게 절인 반찬", why: "나트륨이 많이 들어가 혈압 관리에 불리합니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "zucchini", name: "애호박", en: "Zucchini", emoji: "🥒", category: "채소", season: "여름·가을",
    summary: "부드럽고 소화가 잘 되는 여름 호박",
    per100g: { kcal: 17, carbs: 3.1, protein: 1.2, fat: 0.3, fiber: 1.0 },
    micros: [
      { name: "베타카로틴", amount: "120", unit: "µg" },
      { name: "칼륨", amount: "261", unit: "mg" },
      { name: "비타민 C", amount: "17.9", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "눈건강"],
    benefits: "식이섬유와 수분이 많아 장 건강과 포만감을 돕습니다. 칼륨과 카로티노이드가 혈압과 눈 건강에 기여합니다.",
    cautions: "매우 쓴 호박은 쿠쿠르비타신 과다가 드물게 있어 맛을 보고 아주 쓰면 버리세요. 전으로 부치면 기름 흡수로 열량이 크게 늘어나므로 구이·찜이 좋습니다.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "된장", why: "발효 식품과 채소를 함께 섭취해 균형 잡힌 찌개가 됩니다" }
    ],
    badPairs: [
      { name: "튀김·전", why: "기름 흡수로 열량이 크게 증가합니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "radish", name: "무", en: "Radish", emoji: "🥬", category: "채소", season: "가을·겨울",
    summary: "수분과 소화 효소가 많은 아삭한 뿌리채소",
    per100g: { kcal: 18, carbs: 4.1, protein: 0.6, fat: 0.1, fiber: 1.6 },
    micros: [
      { name: "비타민 C", amount: "14.8", unit: "mg" },
      { name: "칼륨", amount: "233", unit: "mg" },
      { name: "엽산", amount: "25", unit: "µg" }
    ],
    tags: ["장건강", "면역", "혈당", "피로회복"],
    benefits: "디아스타제 등 소화 효소가 소화를 돕고, 식이섬유와 수분이 장 운동에 기여합니다. 비타민 C와 칼륨이 면역과 혈압 관리에 도움을 줍니다.",
    cautions: "생무를 대량 먹으면 위산 분비가 늘고 속이 쓰릴 수 있습니다. 소화성 궤양·담석이 있으면 생으로 많이 먹지 말고 익히세요. 무피클·단무지는 나트륨·당분을 확인하세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "고등어·고기 구이", why: "소화 효소가 기름진 음식의 소화를 돕습니다(조리법은 구이로)" }
    ],
    badPairs: [
      { name: "위궤양·위염 시 생무", why: "생무의 매운 성분이 위 점막을 자극할 수 있습니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "soysprout", name: "콩나물", en: "Soybean Sprouts", emoji: "🌱", category: "채소", season: "연중",
    summary: "콩의 영양을 발아로 살린 저열량 고단백 나물",
    per100g: { kcal: 43, carbs: 3.4, protein: 4.7, fat: 1.2, fiber: 2.2 },
    micros: [
      { name: "엽산", amount: "62", unit: "µg" },
      { name: "비타민 K", amount: "52.8", unit: "µg" },
      { name: "칼륨", amount: "331", unit: "mg" }
    ],
    tags: ["피로회복", "장건강", "혈압"],
    benefits: "식물성 단백질과 식이섬유가 든 저열량 식품으로 포만감과 장 건강에 기여합니다. 아스파라긴·엽산이 피로 회복과 세포 분열에 도움을 줍니다.",
    cautions: "생 콩나물은 소화 장애나 구토·설사를 일으킬 수 있어 반드시 충분히 익혀 드세요. 나물 무침 시 나트륨을 줄이세요.",
    daily: "하루 100~150g(익힌 것)",
    goodPairs: [
      { name: "소고기·달걀", why: "아미노산 구성을 보완해 단백질 질을 높입니다" }
    ],
    badPairs: [
      { name: "생것", why: "생 콩나물은 소화 장애·식중독 위험이 있어 반드시 익힙니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('23)"
  },
  {
    id: "shiitake", name: "표고버섯", en: "Shiitake Mushroom", emoji: "🍄", category: "채소", season: "봄·가을",
    summary: "감칠맛과 베타글루칸이 풍부한 대표 식용버섯",
    per100g: { kcal: 22, carbs: 7.4, protein: 2.7, fat: 0.4, fiber: 5.0 },
    micros: [
      { name: "에르고스테롤(비타민 D 전구체)", amount: "풍부", unit: "" },
      { name: "비타민 B2", amount: "0.23", unit: "mg" },
      { name: "판토텐산", amount: "1.39", unit: "mg" }
    ],
    tags: ["면역", "장건강", "피부", "항산화"],
    benefits: "베타글루칸이 면역 조절과 장내 환경에 기여하며, 에르고스테롤은 자외선에 의해 비타민 D로 전환되어 뼈 건강에 도움을 줍니다. 식이섬유가 풍부합니다.",
    cautions: "생표고는 소화가 잘 안 되고 드물게 피부 가려움(시오백병)을 유발할 수 있어 반드시 익혀 드세요. 말린 표고는 철·칼륨이 농축되므로 신장질환이 있으면 양을 조절하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "들기름·참기름", why: "에르고스테롤(비타민 D 전구체)이 지용성이라 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "생식", why: "반드시 가열 조리해 소화 불량·피부 반응을 피하세요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('18)"
  },
  {
    id: "eggplant", name: "가지", en: "Eggplant", emoji: "🍆", category: "채소", season: "여름·가을",
    summary: "보랏빛 껍질의 안토시아닌과 식이섬유를 담은 여름 채소",
    per100g: { kcal: 25, carbs: 5.9, protein: 1.0, fat: 0.2, fiber: 3.0 },
    micros: [
      { name: "나스닌(안토시아닌)", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "229", unit: "mg" },
      { name: "엽산", amount: "22", unit: "µg" }
    ],
    tags: ["항산화", "혈압", "장건강"],
    benefits: "껍질의 안토시아닌(나스닌)이 항산화 작용으로 세포 보호를 돕습니다. 식이섬유와 칼륨이 장 건강과 혈압 관리에 기여합니다.",
    cautions: "기름을 많이 흡수해 튀김·구이 시 열량이 커지니 찜·구기·데치기를 권합니다. 가지 특유의 구강 가려움이 드물게 있으니 익혀 드세요. 칼륨이 많아 신장 질환자는 양을 조절하세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "토마토", why: "항산화 성분을 함께 보충해 색을 다양하게 합니다" }
    ],
    badPairs: [
      { name: "튀김·기름진 조리", why: "가지가 기름을 흡수해 열량이 크게 늘어납니다" }
    ],
    source: "USDA FoodData Central"
  },

  /* ---------------- 과일 (16) ---------------- */
  {
    id: "apple", name: "사과", en: "Apple", emoji: "🍎", category: "과일", season: "가을",
    summary: "펙틴과 항산화 성분이 풍부한 가장 흔한 과일",
    per100g: { kcal: 52, carbs: 13.8, protein: 0.3, fat: 0.2, fiber: 2.4 },
    micros: [
      { name: "비타민 C", amount: "4.6", unit: "mg" },
      { name: "칼륨", amount: "107", unit: "mg" },
      { name: "케르세틴(껍질)", amount: "풍부", unit: "" }
    ],
    tags: ["장건강", "혈당", "항산화", "피부"],
    benefits: "펙틴(식이섬유)이 장내 유익균의 먹이가 되어 장 건강과 포만감에 기여합니다. 껍질의 케르세틴·플라보노이드가 항산화 작용을 돕고, 혈당 상승이 비교적 완만합니다.",
    cautions: "과당이 있어 한 번에 많이 먹으면 혈당·복부 불편이 생길 수 있으니 1일 1~2개가 적당합니다. 껍질째 먹을 때는 흐르는 물에 잘 씻어 드세요.",
    daily: "하루 1개(200g 전후)",
    goodPairs: [
      { name: "아몬드", why: "식이섬유·불포화지방을 함께 보충해 포만감이 오래갑니다" }
    ],
    badPairs: [
      { name: "탄산음료·고당 간식", why: "당류를 겹쳐 혈당 부담이 커집니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "banana", name: "바나나", en: "Banana", emoji: "🍌", category: "과일", season: "연중(수입)",
    summary: "칼륨과 비타민 B6가 풍부해 운동 전후에 사랑받는 과일",
    per100g: { kcal: 89, carbs: 22.8, protein: 1.1, fat: 0.3, fiber: 2.6 },
    micros: [
      { name: "칼륨", amount: "358", unit: "mg" },
      { name: "비타민 B6", amount: "0.37", unit: "mg" },
      { name: "비타민 C", amount: "8.7", unit: "mg" }
    ],
    tags: ["피로회복", "혈압", "수면·집중", "장건강"],
    benefits: "칼륨이 근육 기능과 나트륨 배출에 기여하고, 비타민 B6가 에너지 대사와 신경 전달 물질 생성에 관여합니다. 탄수화물이 빠르게 에너지를 보충합니다.",
    cautions: "당질과 열량이 과일 중 높은 편이라 당뇨병 환자는 한 번에 먹는 양(반 개~1개)을 조절하세요. 신장 질환으로 칼륨 제한이 있으면 섭취량을 전문가와 상의해야 합니다.",
    daily: "하루 1개(약 100~120g)",
    goodPairs: [
      { name: "그릭요거트", why: "단백질과 탄수화물을 함께 보충해 혈당 상승을 완만하게 합니다" }
    ],
    badPairs: [
      { name: "칼륨 제한 신장질환", why: "칼륨 함량이 높아 제한이 필요할 수 있습니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "blueberry", name: "블루베리", en: "Blueberry", emoji: "🫐", category: "과일", season: "여름",
    summary: "안토시아닌이 풍부해 눈 건강과 항산화에 주목받는 베리",
    per100g: { kcal: 57, carbs: 14.5, protein: 0.7, fat: 0.3, fiber: 2.4 },
    micros: [
      { name: "안토시아닌", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "9.7", unit: "mg" },
      { name: "비타민 K", amount: "19.3", unit: "µg" }
    ],
    tags: ["눈건강", "항산화", "피부", "수면·집중"],
    benefits: "안토시아닌이 활성산소로부터 세포를 보호하고 특히 망막 건강(눈 피로)에 관심이 많습니다. 비타민 C와 K가 면역과 뼈·혈액 응고에 기여합니다.",
    cautions: "당질이 있어 한 번에 한 컵 이상 먹지 않는 것이 좋고, 항응고제 복용자는 비타민 K를 고려해 양을 일정하게 유지하세요. 건조 블루베리는 당류가 높으니 주의하세요.",
    daily: "하루 50~100g(생것)",
    goodPairs: [
      { name: "그릭요거트", why: "유산균과 안토시아닌을 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "가당 드라이 블루베리", why: "당류가 높아 과당 섭취가 늘어납니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "orange", name: "오렌지", en: "Orange", emoji: "🍊", category: "과일", season: "겨울·봄",
    summary: "비타민 C가 풍부한 겨울 대표 감귤류",
    per100g: { kcal: 47, carbs: 11.8, protein: 0.9, fat: 0.1, fiber: 2.4 },
    micros: [
      { name: "비타민 C", amount: "53.2", unit: "mg" },
      { name: "칼륨", amount: "181", unit: "mg" },
      { name: "엽산", amount: "30", unit: "µg" }
    ],
    tags: ["면역", "피부", "피로회복", "혈압"],
    benefits: "비타민 C가 면역 기능과 콜라겐 합성(피부)을 돕고 철분 흡수를 높입니다. 칼륨과 엽산이 혈압·세포 대사에 기여합니다.",
    cautions: "산성이 있어 위 역류·위궤양이 있으면 공복 섭취를 피하세요. 주스보다 생과일이 식이섬유를 더 섭취할 수 있습니다. 일부 약물(일부 고혈압제 등)과 상호작용이 있으니 복용 중이면 확인하세요.",
    daily: "하루 1개(150~200g)",
    goodPairs: [
      { name: "시금치", why: "비타민 C가 식물성 철분 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "공복 위산과다", why: "산이 강해 빈속에 먹으면 속쓰림이 생길 수 있습니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "kiwi", name: "키위", en: "Kiwi", emoji: "🥝", category: "과일", season: "가을·겨울",
    summary: "비타민 C가 오렌지보다 많고 소화 효소도 풍부한 과일",
    per100g: { kcal: 61, carbs: 14.7, protein: 1.1, fat: 0.5, fiber: 3.0 },
    micros: [
      { name: "비타민 C", amount: "92.7", unit: "mg" },
      { name: "비타민 K", amount: "40.3", unit: "µg" },
      { name: "칼륨", amount: "312", unit: "mg" }
    ],
    tags: ["면역", "장건강", "피부", "수면·집중"],
    benefits: "비타민 C가 풍부해 면역과 피부 건강에 기여합니다. 액티니딘(단백질 분해 효소)과 식이섬유가 소화와 장 운동을 돕습니다. 세로토닌 관련 성분이 수면의 질에 도움을 줄 수 있다는 연구가 있습니다.",
    cautions: "키위 알레르기(입 가려움·붓기)가 비교적 흔하니 처음 먹을 때 주의하세요. 액티니딘은 생우유·젤라틴의 소화에 영향을 줄 수 있습니다. 항응고제 복용자는 비타민 K를 고려하세요.",
    daily: "하루 1~2개",
    goodPairs: [
      { name: "그릭요거트", why: "식이섬유·비타민 C와 단백질을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "항응고제 복용 시 과량", why: "비타민 K 함량이 있어 섭취량을 일정하게 유지하세요" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "strawberry", name: "딸기", en: "Strawberry", emoji: "🍓", category: "과일", season: "봄",
    summary: "열량 대비 비타민 C가 높은 봄 과일",
    per100g: { kcal: 32, carbs: 7.7, protein: 0.7, fat: 0.3, fiber: 2.0 },
    micros: [
      { name: "비타민 C", amount: "58.8", unit: "mg" },
      { name: "엽산", amount: "24", unit: "µg" },
      { name: "안토시아닌", amount: "풍부", unit: "" }
    ],
    tags: ["면역", "피부", "항산화", "혈당"],
    benefits: "비타민 C가 하루 기준을 넘어 면역과 피부 콜라겐 합성을 돕습니다. 안토시아닌과 엘라직산이 항산화 작용에 기여하고, 당지수가 비교적 낮아 혈당 관리에 유리합니다.",
    cautions: "구강 알레르기 증후군이 드물게 있고, 잔류 농약 우려가 있어 흐르는 물에 30초 이상 씻어 드세요. 설탕·생크림을 더하면 당·지방이 크게 늘어납니다.",
    daily: "하루 100~200g(약 8~15개)",
    goodPairs: [
      { name: "그릭요거트", why: "단백질·유산균과 비타민 C를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "설탕·연유", why: "당류가 크게 높아져 혈당 부담이 커집니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "grape", name: "포도", en: "Grape", emoji: "🍇", category: "과일", season: "여름·가을",
    summary: "껍질과 씨앗의 항산화 성분이 풍부한 달콤한 과일",
    per100g: { kcal: 69, carbs: 18.1, protein: 0.7, fat: 0.2, fiber: 0.9 },
    micros: [
      { name: "레스베라트롤(껍질)", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "3.2", unit: "mg" },
      { name: "칼륨", amount: "191", unit: "mg" }
    ],
    tags: ["항산화", "혈압", "피로회복"],
    benefits: "껍질의 레스베라트롤과 안토시아닌이 항산화 작용과 혈관 건강에 기여합니다. 포도당·과당이 에너지를 빠르게 보충합니다.",
    cautions: "당질이 높아 한 송이를 한 번에 다 먹지 말고 한 번에 100~150g 정도가 적당합니다. 포도주·농축 주스는 열량·당이 높습니다. 신장 질환이 있으면 칼륨을 고려하세요.",
    daily: "하루 100~150g(약 20~30알)",
    goodPairs: [
      { name: "치즈·호두", why: "단백질·지방을 함께 보충해 혈당 상승을 완만하게 합니다" }
    ],
    badPairs: [
      { name: "단 음료·포도주스", why: "당류가 농축되어 혈당·열량 부담이 커집니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "watermelon", name: "수박", en: "Watermelon", emoji: "🍉", category: "과일", season: "여름",
    summary: "수분 90% 이상에 라이코펜·시트룰린이 든 여름 수분 보충 과일",
    per100g: { kcal: 30, carbs: 7.8, protein: 0.8, fat: 0.1, fiber: 0.2 },
    micros: [
      { name: "라이코펜", amount: "4532", unit: "µg" },
      { name: "비타민 C", amount: "8.1", unit: "mg" },
      { name: "칼륨", amount: "112", unit: "mg" }
    ],
    tags: ["항산화", "피부", "혈압", "체중관리"],
    benefits: "수분과 전해질이 많아 갈증 해소와 체온 조절에 좋습니다. 라이코펜과 시트룰린이 항산화 작용과 혈관 확장(혈행)에 기여할 수 있습니다.",
    cautions: "당질이 100g당 약 8g으로 부담이 적은 편이나, 한 번에 너무 많이 먹으면 배가 불러 복부 불편·잦은 소변이 생길 수 있습니다. 신장 질환으로 칼륨 제한이 있으면 양을 조절하세요.",
    daily: "하루 150~300g",
    goodPairs: [
      { name: "치즈·견과", why: "수분·라이코펜에 단백질·지방을 보충합니다" }
    ],
    badPairs: [
      { name: "공복 대량 섭취", why: "위 냉감·복부 불편·배뇨 증가를 일으킬 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 9개정('16) · USDA FoodData Central"
  },
  {
    id: "avocado", name: "아보카도", en: "Avocado", emoji: "🥑", category: "과일", season: "연중(수입)",
    summary: "불포화지방과 식이섬유가 풍부한 크리미한 과일",
    per100g: { kcal: 160, carbs: 8.5, protein: 2.0, fat: 14.7, fiber: 6.7 },
    micros: [
      { name: "칼륨", amount: "485", unit: "mg" },
      { name: "엽산", amount: "81", unit: "µg" },
      { name: "비타민 E", amount: "2.1", unit: "mg" }
    ],
    tags: ["혈압", "피부", "혈당", "장건강"],
    benefits: "올레산(단일불포화지방)이 심혈관 건강과 콜레스테롤 관리에 기여합니다. 식이섬유와 칼륨이 장 건강·혈압 관리에 도움을 주고, 지용성 비타민 흡수를 돕습니다.",
    cautions: "열량·지방이 높아 반 개(50~70g) 정도가 한 끼 적당량입니다. 익지 않은 아보카도는 소화가 어렵고, 라텍스 알레르기가 있으면 교차 알레르기에 주의하세요.",
    daily: "하루 1/4~1/2개(50~70g)",
    goodPairs: [
      { name: "토마토·시금치", why: "지용성 비타민과 라이코펜 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "과량 섭취", why: "열량·지방이 높아 살찌기 쉬운 과일입니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "lemon", name: "레몬", en: "Lemon", emoji: "🍋", category: "과일", season: "겨울·봄",
    summary: "구연산과 비타민 C가 풍부한 신선한 감귤류",
    per100g: { kcal: 29, carbs: 9.3, protein: 1.1, fat: 0.3, fiber: 2.8 },
    micros: [
      { name: "비타민 C", amount: "53", unit: "mg" },
      { name: "칼륨", amount: "138", unit: "mg" },
      { name: "구연산", amount: "약 5", unit: "%" }
    ],
    tags: ["면역", "피부", "피로회복", "혈당"],
    benefits: "비타민 C가 면역과 피부 건강에 기여하며, 구연산이 피로 회복과 신장 결석 예방에 도움을 줄 수 있습니다. 신맛이 식후 혈당 상승을 완만하게 하는 데 기여합니다.",
    cautions: "산이 강해 치아 법랑질을 부식시킬 수 있으니 물에 희석하거나 빨대로 마시고 물로 헹구세요. 위궤양·역류성 식도염이 있으면 공복 섭취를 피하세요.",
    daily: "하루 1/2~1개(주스 1~2큰술 수준)",
    goodPairs: [
      { name: "시금치", why: "비타민 C가 식물성 철분 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "빈속·치아 직접 섭취", why: "산이 위 점막과 치아를 자극할 수 있습니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "grapefruit", name: "자몽", en: "Grapefruit", emoji: "🍊", category: "과일", season: "겨울·봄",
    summary: "비타민 C와 쓴맛 성분이 든 상큼한 감귤류 — 약물 상호작용 주의",
    per100g: { kcal: 32, carbs: 7.9, protein: 0.8, fat: 0.1, fiber: 1.2 },
    micros: [
      { name: "비타민 C", amount: "31.8", unit: "mg" },
      { name: "비타민 A", amount: "46", unit: "µg RAE" },
      { name: "칼륨", amount: "164", unit: "mg" }
    ],
    tags: ["면역", "혈당", "피부", "항산화"],
    benefits: "비타민 C가 면역과 피부 건강에 기여하고, 당지수가 낮아 체중·혈당 관리에 유리합니다. 나링인 등 플라보노이드가 항산화 작용을 돕습니다.",
    cautions: "자몽은 일부 약물(고지혈증약 스타틴, 고혈압약, 면역억제제, 일부 항암제·부정맥약 등)의 대사를 막아 약효·부작용을 키울 수 있습니다. 이런 약을 복용 중이면 섭취 전에 반드시 의사·약사와 상의하세요. 신장 결석 경향이 있으면 과량을 피하세요.",
    daily: "하루 1/2개(약 100g) — 약물 복용 시 전문가 확인",
    goodPairs: [
      { name: "그릭요거트", why: "비타민 C와 단백질을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "스타틴 등 자몽 상호작용 약물", why: "약물 대사 효소를 억제해 부작용 위험을 높일 수 있습니다" }
    ],
    source: "식약처 식품영양성분 DB(농진청 '23) · USDA FoodData Central"
  },
  {
    id: "peach", name: "복숭아", en: "Peach", emoji: "🍑", category: "과일", season: "여름",
    summary: "수분과 식이섬유가 풍부한 여름 대표 과일",
    per100g: { kcal: 39, carbs: 9.5, protein: 0.9, fat: 0.3, fiber: 1.5 },
    micros: [
      { name: "비타민 C", amount: "6.6", unit: "mg" },
      { name: "칼륨", amount: "190", unit: "mg" },
      { name: "베타카로틴", amount: "162", unit: "µg" }
    ],
    tags: ["피부", "장건강", "혈압"],
    benefits: "수분과 식이섬유가 장 운동과 포만감을 돕습니다. 칼륨이 혈압 관리에 기여하고, 카로티노이드가 피부·눈 건강에 도움을 줍니다.",
    cautions: "복숭아 알레르기(입 가려움·붓기)가 흔한 편이며, 껍질의 잔털이 목을 자극할 수 있습니다. 당질이 있어 한 번에 너무 많이 먹지 마세요. 씨앗(아미그달린)은 먹지 마세요.",
    daily: "하루 1개(200g 전후)",
    goodPairs: [
      { name: "그릭요거트", why: "식이섬유와 단백질을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "복숭아 알레르기 보유자", why: "구강 가려움·붓기가 생길 수 있습니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "pear", name: "배", en: "Pear", emoji: "🍐", category: "과일", season: "가을",
    summary: "식이섬유와 수분이 많아 목과 장에 좋은 가을 과일",
    per100g: { kcal: 57, carbs: 15.2, protein: 0.4, fat: 0.1, fiber: 3.1 },
    micros: [
      { name: "칼륨", amount: "116", unit: "mg" },
      { name: "비타민 C", amount: "4.3", unit: "mg" },
      { name: "식이섬유", amount: "3.1", unit: "g" }
    ],
    tags: ["장건강", "혈압", "피부"],
    benefits: "식이섬유(펙틴)와 수분이 풍부해 장 운동과 포만감을 돕고, 수분이 목의 건조함을 완화하는 데 도움을 줍니다. 칼륨이 혈압 관리에 기여합니다.",
    cautions: "당질이 있어 한 번에 많이 먹으면 배탈·혈당 상승이 생길 수 있습니다. 배의 씨앗은 먹지 말고, 알레르기가 드물게 있습니다.",
    daily: "하루 1/2~1개",
    goodPairs: [
      { name: "생강·대추", why: "따뜻한 배숙으로 목과 기관지 보습에 좋습니다" }
    ],
    badPairs: [
      { name: "과량 섭취", why: "당질·수분이 많아 배탈이나 혈당 상승을 일으킬 수 있습니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "persimmon", name: "단감", en: "Sweet Persimmon", emoji: "🟠", category: "과일", season: "가을·겨울",
    summary: "비타민 C가 풍부한 가을·겨울 대표 단감",
    per100g: { kcal: 57, carbs: 15.1, protein: 0.4, fat: 0.1, fiber: 1.9 },
    micros: [
      { name: "비타민 C", amount: "28.8", unit: "mg" },
      { name: "칼륨", amount: "157", unit: "mg" },
      { name: "베타카로틴", amount: "72", unit: "µg" }
    ],
    tags: ["면역", "피부", "항산화", "피로회복"],
    benefits: "비타민 C가 하루 기준의 약 29%를 채워 면역과 피부 건강을 돕습니다. 탄닌·카로티노이드가 항산화 작용에 기여하고 식이섬유가 장 건강을 돕습니다.",
    cautions: "떫은감(생감)의 탄닌은 공복에 많이 먹으면 위산과 결합해 위석·복통을 일으킬 수 있으니 단감도 공복 대량 섭취는 피하세요. 당질이 있어 당뇨병 환자는 양을 조절하세요.",
    daily: "하루 1개(약 150~200g)",
    goodPairs: [
      { name: "견과류", why: "단백질·불포화지방을 함께 보충해 혈당 상승을 완만하게 합니다" }
    ],
    badPairs: [
      { name: "공복 대량 섭취·게장", why: "탄닌이 위산과 결합해 복통·위 불편이 생길 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('23)"
  },
  {
    id: "mango", name: "망고", en: "Mango", emoji: "🥭", category: "과일", season: "여름(수입)",
    summary: "달콤하고 카로티노이드가 풍부한 열대 과일",
    per100g: { kcal: 60, carbs: 15.0, protein: 0.8, fat: 0.4, fiber: 1.6 },
    micros: [
      { name: "비타민 C", amount: "36.4", unit: "mg" },
      { name: "비타민 A", amount: "54", unit: "µg RAE" },
      { name: "엽산", amount: "43", unit: "µg" }
    ],
    tags: ["면역", "눈건강", "피부"],
    benefits: "비타민 C와 카로티노이드가 면역과 눈·피부 건강에 기여합니다. 엽산과 식이섬유가 세포 대사와 장 건강을 돕습니다.",
    cautions: "당질과 열량이 높아 한 번에 1/2개 이하로 조절하는 것이 좋습니다. 망고 껍질·잎의 우루시올이 피부 접촉 알레르기를 일으킬 수 있으니 껍질은 깎아 드세요.",
    daily: "하루 1/2개(약 100g)",
    goodPairs: [
      { name: "그릭요거트", why: "단백질·유산균과 비타민을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "과량·단 음료", why: "당질이 높아 혈당·열량 부담이 커집니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "cherry", name: "체리", en: "Cherry", emoji: "🍒", category: "과일", season: "여름",
    summary: "안토시아닌과 멜라토닌 관련 성분이 있는 여름 베리류",
    per100g: { kcal: 63, carbs: 16.0, protein: 1.1, fat: 0.2, fiber: 2.1 },
    micros: [
      { name: "안토시아닌", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "7", unit: "mg" },
      { name: "칼륨", amount: "222", unit: "mg" }
    ],
    tags: ["항산화", "수면·집중", "피부", "피로회복"],
    benefits: "안토시아닌이 항산화 작용과 관절 불편 완화에 기여할 수 있고, 체리는 멜라토닌 함량이 있어 수면의 질에 긍정적인 연구가 있습니다. 칼륨이 혈압 관리에 기여합니다.",
    cautions: "당질이 있어 한 번에 한 컵 이상 먹지 마세요. 체리 알레르기와 씨앗(아미그달린) 섭취는 피하세요. 통조림·가당 체리는 당류가 많습니다.",
    daily: "하루 80~100g(약 15~20개)",
    goodPairs: [
      { name: "견과류", why: "수면 전 가벼운 단백질·지방 보충에 좋습니다" }
    ],
    badPairs: [
      { name: "가당 체리 통조림", why: "당류가 높아 과당 섭취가 늘어납니다" }
    ],
    source: "USDA FoodData Central"
  },

  /* ---------------- 견과·곡류 (10) ---------------- */
  {
    id: "almond", name: "아몬드", en: "Almond", emoji: "🌰", category: "견과·곡류", season: "가을",
    summary: "비타민 E와 마그네슘이 풍부한 견과류 대표주자",
    per100g: { kcal: 579, carbs: 21.6, protein: 21.2, fat: 49.9, fiber: 12.5 },
    micros: [
      { name: "비타민 E", amount: "25.6", unit: "mg" },
      { name: "마그네슘", amount: "270", unit: "mg" },
      { name: "칼슘", amount: "269", unit: "mg" }
    ],
    tags: ["항산화", "근육·뼈", "혈압", "혈당", "피부"],
    benefits: "비타민 E가 세포막을 산화로부터 보호하고 피부 건강에 기여합니다. 마그네슘과 칼슘이 뼈·근육 기능과 혈압 관리에 도움을 주며, 불포화지방·식이섬유가 혈당 상승을 완만하게 합니다.",
    cautions: "열량이 높아 하루 한 줌(20~25g, 약 20알)이 적당합니다. 견과 알레르기가 있으면 피해야 하며, 소금 간 아몬드는 나트륨에 주의하세요.",
    daily: "하루 20~25g(약 20알)",
    goodPairs: [
      { name: "사과", why: "식이섬유와 불포화지방을 함께 보충해 포만감이 오래갑니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "호두·땅콩과 함께 교차 알레르기에 주의하세요" }
    ],
    source: "USDA FoodData Central(SR28) · 캘리포니아 아몬드 협회"
  },
  {
    id: "walnut", name: "호두", en: "Walnut", emoji: "🌰", category: "견과·곡류", season: "가을",
    summary: "식물성 오메가3(ALA)가 풍부한 뇌·심혈관 건강 견과",
    per100g: { kcal: 688, carbs: 7.9, protein: 15.5, fat: 72.0, fiber: 6.7 },
    micros: [
      { name: "오메가3(ALA)", amount: "11.5", unit: "g" },
      { name: "구리", amount: "1.17", unit: "mg" },
      { name: "마그네슘", amount: "158", unit: "mg" }
    ],
    tags: ["수면·집중", "혈압", "항산화", "피부"],
    benefits: "알파리놀렌산(오메가3)이 심혈관 건강과 뇌 기능에 기여하고, 멜라토닌과 마그네슘이 수면·집중에 도움을 줄 수 있습니다. 폴리페놀이 항산화 작용을 돕습니다.",
    cautions: "열량이 매우 높아 하루 20~30g(약 4~7쪽)을 넘기지 마세요. 견과 알레르기와 드물게 구강 가려움이 있으니 주의하고, 오메가3가 많아 항응고제 복용자는 과량을 피하세요.",
    daily: "하루 20~30g(약 4~7쪽)",
    goodPairs: [
      { name: "블루베리·요거트", why: "안토시아닌·유산균과 불포화지방을 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "항응고제 복용 시 과량", why: "오메가3가 혈소판 기능에 영향을 줄 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "oats", name: "귀리", en: "Oatmeal", emoji: "🌾", category: "견과·곡류", season: "연중(수입)",
    summary: "베타글루칸이 풍부해 콜레스테롤·혈당 관리에 좋은 통곡물",
    per100g: { kcal: 382, carbs: 64.9, protein: 13.2, fat: 8.2, fiber: 18.8 },
    micros: [
      { name: "베타글루칸(수용성 식이섬유)", amount: "5.2", unit: "g" },
      { name: "철", amount: "5.8", unit: "mg" },
      { name: "칼륨", amount: "383", unit: "mg" }
    ],
    tags: ["혈당", "혈압", "장건강", "체중관리"],
    benefits: "수용성 식이섬유 베타글루칸이 LDL 콜레스테롤과 식후 혈당 상승을 낮추는 데 도움을 줍니다. 식이섬유가 장 건강과 포만감에 기여하며, 철·마그네슘 등 미네랄이 풍부합니다.",
    cautions: "일부 귀리 단백질(아베닌)에 민감한 사람이 있어 셀리악병 환자는 글루텐 프리 인증 제품을 택하세요. 식이섬유가 많아 갑자기 많이 먹으면 복부 팽만·가스가 생길 수 있습니다.",
    daily: "하루 40~80g(마른 무게 기준)",
    goodPairs: [
      { name: "우유·그릭요거트", why: "단백질·칼슘을 보충해 균형 잡힌 아침 식사가 됩니다" }
    ],
    badPairs: [
      { name: "설탕 가득한 인스턴트 오트밀", why: "당류가 높아 혈당 관리 효과가 줄어듭니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "brownrice", name: "현미", en: "Brown Rice", emoji: "🍚", category: "견과·곡류", season: "가을",
    summary: "껍질과 배아를 남긴 통곡물로 식이섬유·B1이 풍부",
    per100g: { kcal: 370, carbs: 77.2, protein: 7.9, fat: 2.9, fiber: 3.5 },
    micros: [
      { name: "비타민 B1", amount: "0.4", unit: "mg" },
      { name: "마그네슘", amount: "143", unit: "mg" },
      { name: "망간", amount: "3.7", unit: "mg" }
    ],
    tags: ["혈당", "혈압", "장건강", "피로회복"],
    benefits: "도정하지 않은 통곡물로 식이섬유와 B1·마그네슘이 풍부해 식후 혈당 상승을 완만하게 하고, 피로 회복과 신경 기능에 기여합니다. 포만감이 오래갑니다.",
    cautions: "소화가 잘 되지 않아 위장이 약하면 물에 불리거나 압력솥으로 부드럽게 조리하세요. 피틴산이 미네랄 흡수를 다소 낮출 수 있어 흡수 장애가 있으면 주의하고, 충분히 씻어 물을 많이 넣어 지으세요.",
    daily: "하루 1/2~1공기(밥 기준)",
    goodPairs: [
      { name: "검은콩", why: "부족한 아미노산(리신)을 보완해 완전 단백질에 가깝게 합니다" }
    ],
    badPairs: [
      { name: "위장 질환 시 과량", why: "거친 식이섬유가 소화 부담이 될 수 있습니다" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "blackbean", name: "검은콩", en: "Black Soybean", emoji: "🫘", category: "견과·곡류", season: "가을",
    summary: "껍질 안토시아닌과 식물성 단백질이 풍부한 서리태",
    per100g: { kcal: 413, carbs: 30.5, protein: 38.7, fat: 15.9, fiber: 20.8 },
    micros: [
      { name: "안토시아닌(껍질)", amount: "풍부", unit: "" },
      { name: "철", amount: "6.2", unit: "mg" },
      { name: "엽산", amount: "485", unit: "µg" }
    ],
    tags: ["항산화", "근육·뼈", "혈당", "혈압"],
    benefits: "껍질의 안토시아닌이 항산화 작용에 기여하고, 고단백·식이섬유가 포만감과 혈당 관리에 도움을 줍니다. 이소플라본과 칼슘·철분이 뼈와 혈액 건강에 기여합니다.",
    cautions: "생콩은 트립신 억제제·렉틴 때문에 반드시 충분히 삶거나 불려 익혀 드세요. 퓨린이 있어 통풍 환자는 양을 조절하고, 갑상선약 복용자는 복약과 시간을 두세요. 대량 섭취 시 가스가 찰 수 있습니다.",
    daily: "하루 20~30g(마른 무게) 또는 밥에 한 숟갈",
    goodPairs: [
      { name: "현미", why: "아미노산을 보완해 단백질 질을 높입니다" }
    ],
    badPairs: [
      { name: "생콩·덜 익은 콩", why: "트립신 억제제 등으로 소화 장애를 일으킵니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 (서리태 말린것, '14)"
  },
  {
    id: "chickpea", name: "병아리콩", en: "Chickpea", emoji: "🫘", category: "견과·곡류", season: "연중(수입)",
    summary: "엽산과 식이섬유가 풍부한 중동식 대표 콩",
    per100g: { kcal: 364, carbs: 60.7, protein: 19.3, fat: 6.0, fiber: 17.4 },
    micros: [
      { name: "엽산", amount: "557", unit: "µg" },
      { name: "철", amount: "6.2", unit: "mg" },
      { name: "망간", amount: "2.2", unit: "mg" }
    ],
    tags: ["혈당", "장건강", "근육·뼈", "혈압"],
    benefits: "식이섬유와 저항성 전분이 장내 유익균을 돕고 식후 혈당 상승을 완만하게 합니다. 엽산과 철분이 세포 분열·혈액 생성에 기여하고 식물성 단백질이 풍부합니다.",
    cautions: "생콩은 렉틴·사포닌이 있어 반드시 충분히 불리고 삶아야 합니다. 퓨린이 있어 통풍 환자는 양을 조절하고, 대량 섭취 시 가스·복부 팽만이 생길 수 있습니다.",
    daily: "하루 30~50g(삶은 것 기준 한 국자)",
    goodPairs: [
      { name: "채소 샐러드", why: "식이섬유와 비타민 C를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "통풍 시 과량", why: "퓨린이 있어 요산 수치에 주의가 필요합니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "tofu", name: "두부", en: "Tofu", emoji: "🍲", category: "견과·곡류", season: "연중",
    summary: "식물성 단백질과 칼슘이 풍부한 저열량 고단백 식품",
    per100g: { kcal: 97, carbs: 3.8, protein: 9.6, fat: 4.6, fiber: 2.9 },
    micros: [
      { name: "칼슘", amount: "64", unit: "mg" },
      { name: "철", amount: "1.5", unit: "mg" },
      { name: "칼륨", amount: "132", unit: "mg" }
    ],
    tags: ["근육·뼈", "혈압", "피부"],
    benefits: "대두 단백질과 이소플라본이 근육·뼈 건강과 갱년기 증상 완화에 기여할 수 있습니다. 칼슘과 마그네슘이 뼈 건강과 혈압 관리에 도움을 줍니다.",
    cautions: "퓨린이 있어 통풍 환자는 양을 조절하고, 갑상선 기능 저하증이 있으면 대두 제품 과량 섭취를 피하세요. 두부는 수분이 많아 세균이 잘 자라므로 개봉 후 냉장 보관하고 빨리 드세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "시금치·미역", why: "식물성 단백질과 철·칼슘을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "통풍 시 과량", why: "퓨린 함량을 고려해 양을 조절하세요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('14)"
  },
  {
    id: "chiaseed", name: "치아씨드", en: "Chia Seeds", emoji: "🌰", category: "견과·곡류", season: "연중",
    summary: "식이섬유와 식물성 오메가3·칼슘이 뛰어난 작은 씨앗",
    per100g: { kcal: 486, carbs: 42.1, protein: 16.5, fat: 30.7, fiber: 34.4 },
    micros: [
      { name: "오메가3(ALA)", amount: "17.8", unit: "g" },
      { name: "칼슘", amount: "631", unit: "mg" },
      { name: "마그네슘", amount: "335", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "혈당", "근육·뼈"],
    benefits: "식이섬유가 장 운동과 포만감에 기여하고 식후 혈당 상승을 완만하게 합니다. 알파리놀렌산(오메가3)과 칼슘·마그네슘이 심혈관·뼈 건강에 도움을 줍니다.",
    cautions: "물을 많이 흡수하므로 마른 채로 한 숟가락 이상 먹으면 목에 걸리거나 식도 폐쇄 위험이 있어 반드시 물·요거트에 불려 드세요. 식이섬유가 많아 갑자기 많이 먹으면 복부 팽만·가스가 생기고, 항응고제 복용자는 오메가3 과량을 피하세요.",
    daily: "하루 1~2큰술(15~25g), 물에 불려서",
    goodPairs: [
      { name: "그릭요거트", why: "불려 먹으면 목 걸림을 피하고 단백질·유산균을 함께 섭취합니다" }
    ],
    badPairs: [
      { name: "마른 채 대량 섭취", why: "식도 폐쇄·목 걸림 위험이 있어 반드시 불려 드세요" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "peanut", name: "땅콩", en: "Peanut", emoji: "🥜", category: "견과·곡류", season: "가을",
    summary: "단백질과 나이아신이 풍부한 견과(콩)류",
    per100g: { kcal: 567, carbs: 16.1, protein: 25.8, fat: 49.2, fiber: 8.5 },
    micros: [
      { name: "나이아신", amount: "12.1", unit: "mg" },
      { name: "비타민 E", amount: "8.3", unit: "mg" },
      { name: "마그네슘", amount: "168", unit: "mg" }
    ],
    tags: ["혈당", "근육·뼈", "항산화", "피부"],
    benefits: "식물성 단백질과 불포화지방이 풍부해 포만감과 근육 건강에 기여합니다. 나이아신·비타민 E·레스베라트롤이 항산화와 피부 건강에 도움을 줍니다.",
    cautions: "땅콩 알레르기는 심한 아니필락시스를 일으킬 수 있어 알레르기가 있으면 반드시 피하세요. 곰팡이 핀 땅콩에는 아플라톡신이 생길 수 있어 냄새·변색이 있으면 버리세요. 열량이 높아 하루 20~25g이 적당합니다.",
    daily: "하루 20~25g(한 줌)",
    goodPairs: [
      { name: "과일", why: "식이섬유와 단백질·지방을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "땅콩 알레르기", why: "아니필락시스 등 심한 알레르기 반응 위험이 있습니다" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "sesame", name: "참깨", en: "Sesame Seeds", emoji: "🌾", category: "견과·곡류", season: "여름·가을",
    summary: "칼슘과 철분이 풍부한 고지방 씨앗",
    per100g: { kcal: 573, carbs: 23.4, protein: 17.7, fat: 49.7, fiber: 11.8 },
    micros: [
      { name: "칼슘", amount: "975", unit: "mg" },
      { name: "철", amount: "14.6", unit: "mg" },
      { name: "세사민(리그난)", amount: "풍부", unit: "" }
    ],
    tags: ["근육·뼈", "항산화", "피부", "혈압"],
    benefits: "칼슘과 철분이 뼈·혈액 건강에 기여하고, 세사민·세사몰린이 항산화 작용을 돕습니다. 불포화지방과 비타민 E가 피부와 세포막 건강에 기여합니다.",
    cautions: "통째로 먹으면 소화가 안 되므로 깨소금처럼 갈거나 씹어 드세요. 참깨 알레르기가 드물게 있고, 열량·지방이 높아 한 숟갈 이상 과량을 피하세요. 볶은 깨는 산패되지 않게 밀봉 보관하세요.",
    daily: "하루 1~2큰술(10~20g)",
    goodPairs: [
      { name: "시금치·멸치", why: "칼슘·철분을 함께 보충해 뼈 건강에 좋습니다" }
    ],
    badPairs: [
      { name: "과량 섭취", why: "열량·지방이 높아 체중 관리에 부담이 됩니다" }
    ],
    source: "USDA FoodData Central"
  },

  /* ---------------- 단백질·해산물 (10) ---------------- */
  {
    id: "egg", name: "달걀", en: "Egg", emoji: "🥚", category: "단백질·해산물", season: "연중",
    summary: "완전 단백질과 콜린·루테인이 든 가장 저렴한 영양 식품",
    per100g: { kcal: 140, carbs: 1.1, protein: 12.9, fat: 8.5, fiber: 0 },
    micros: [
      { name: "콜린(노른자)", amount: "약 294", unit: "mg" },
      { name: "비타민 D", amount: "1.04", unit: "µg" },
      { name: "비타민 B12", amount: "1.17", unit: "µg" }
    ],
    tags: ["근육·뼈", "수면·집중", "눈건강", "피부"],
    benefits: "질 좋은 단백질과 필수 아미노산이 근육과 세포 생성에 기여합니다. 노른자의 콜린이 뇌 기능과 기억력에, 루테인·제아잔틴이 눈 건강에 도움을 줍니다.",
    cautions: "콜레스테롤이 높은 편(100g당 약 388mg)이라 고지혈증·심혈관질환 환자는 1일 1개 이내로 조절하는 것이 좋습니다. 날달걀은 살모넬라 위험이 있어 익혀 드세요. 달걀 알레르기는 영유아에게 흔합니다.",
    daily: "하루 1개(약 50~60g, 100g 기준 아님)",
    goodPairs: [
      { name: "토마토·시금치", why: "지용성 루테인·카로티노이드 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "날달걀", why: "살모넬라 식중독 위험이 있어 완전히 익혀 드세요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('20) · USDA FoodData Central"
  },
  {
    id: "chickenbreast", name: "닭가슴살", en: "Chicken Breast", emoji: "🍗", category: "단백질·해산물", season: "연중",
    summary: "지방이 적고 단백질이 높아 다이어트·근력 운동에 인기",
    per100g: { kcal: 106, carbs: 0, protein: 23.0, fat: 1.0, fiber: 0 },
    micros: [
      { name: "나이아신", amount: "약 9.6", unit: "mg" },
      { name: "비타민 B6", amount: "약 0.6", unit: "mg" },
      { name: "인", amount: "213", unit: "mg" }
    ],
    tags: ["근육·뼈", "체중관리", "피로회복"],
    benefits: "100g당 단백질 23g에 지방이 1g 수준인 고단백 저지방 식품으로 근육 합성과 체중 관리에 적합합니다. 나이아신·B6가 에너지 대사에 기여합니다.",
    cautions: "충분히 익히지 않으면 캄필로박터 식중독 위험이 있어 중심부까지 완전히 익혀 드세요. 시판 양념 닭가슴살은 나트륨이 높을 수 있으니 표시를 확인하세요. 퓨린이 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 100~150g(생것 기준)",
    goodPairs: [
      { name: "파프리카·브로콜리", why: "비타민 C가 철분 흡수를 돕고 채소 영양을 보완합니다" }
    ],
    badPairs: [
      { name: "덜 익힌 조리", why: "캄필로박터·살모넬라 위험이 있어 충분히 익힙니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('15) · USDA FoodData Central"
  },
  {
    id: "salmon", name: "연어", en: "Salmon", emoji: "🐟", category: "단백질·해산물", season: "가을",
    summary: "EPA·DHA와 비타민 D가 풍부한 대표 오메가3 생선 (양식, 생것)",
    per100g: { kcal: 208, carbs: 0, protein: 20.4, fat: 13.4, fiber: 0 },
    micros: [
      { name: "오메가3", amount: "2.3", unit: "g" },
      { name: "비타민 D", amount: "11", unit: "µg" },
      { name: "비타민 B12", amount: "3.2", unit: "µg" }
    ],
    tags: ["혈압", "수면·집중", "근육·뼈", "피부", "항산화"],
    benefits: "EPA·DHA가 중성지방과 혈압 관리, 혈전 예방에 기여합니다. DHA는 뇌·망막 건강과 기분·수면에, 비타민 D는 뼈와 면역에 도움을 줍니다. 아스타잔틴이 항산화 작용을 돕습니다.",
    cautions: "어류 알레르기가 있으면 피해야 합니다. 생연어는 기생충·세균 위험이 있어 임산부·면역저하자는 익혀 드세요. 주 2~3회 이내 적당량이 좋습니다.",
    daily: "주 2~3회, 1회 80~100g",
    goodPairs: [
      { name: "브로콜리", why: "비타민 C·항산화 성분과 오메가3를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "생연어·임신 중", why: "기생충·리스테리아 위험으로 충분히 익혀 드세요" }
    ],
    source: "USDA FoodData Central(Atlantic, farmed, raw) · 일본 식품표준성분표(八訂)"
  },
  {
    id: "mackerel", name: "고등어", en: "Mackerel", emoji: "🐟", category: "단백질·해산물", season: "가을·겨울",
    summary: "EPA·DHA와 비타민 B12·D가 풍부한 등푸른생선",
    per100g: { kcal: 183, carbs: 0, protein: 20.2, fat: 10.4, fiber: 0 },
    micros: [
      { name: "오메가3(EPA+DHA)", amount: "2.7", unit: "g" },
      { name: "비타민 B12", amount: "11", unit: "µg" },
      { name: "비타민 D", amount: "2.1", unit: "µg" }
    ],
    tags: ["혈압", "수면·집중", "근육·뼈", "항산화"],
    benefits: "EPA·DHA가 혈중 중성지방·혈압 관리와 혈관 건강에 도움을 줍니다. 비타민 B12와 D가 신경·혈액·뼈 건강에 기여하며, 단백질이 풍부합니다.",
    cautions: "어류 알레르기가 있으면 피하세요. 고등어는 히스타민 중독(소르비톡신) 위험이 있어 신선도를 꼭 확인하고 충분히 익혀 드세요. 통풍 환자는 퓨린이 있어 양을 조절하고, 소금에 절인 자반은 나트륨이 높습니다.",
    daily: "주 2~3회, 1회 80~100g",
    goodPairs: [
      { name: "무·양파", why: "소화를 돕고 항산화 성분을 보충합니다" }
    ],
    badPairs: [
      { name: "상한 생선", why: "히스타민 중독으로 두드러기·복통이 생길 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(고등어, 생것)"
  },
  {
    id: "squid", name: "오징어", en: "Squid", emoji: "🦑", category: "단백질·해산물", season: "여름·가을",
    summary: "타우린이 풍부한 저지방 고단백 해산물",
    per100g: { kcal: 94, carbs: 0.2, protein: 18.8, fat: 1.4, fiber: 0 },
    micros: [
      { name: "타우린", amount: "327", unit: "mg" },
      { name: "비타민 B12", amount: "4.37", unit: "µg" },
      { name: "EPA+DHA", amount: "779", unit: "mg" }
    ],
    tags: ["피로회복", "근육·뼈", "간건강", "혈압"],
    benefits: "타우린이 간 기능 보호와 피로 회복, 담즙산 배출·혈압 관리에 기여합니다. 고단백 저지방으로 근육 건강에 좋고, EPA·DHA와 B12도 들어 있습니다.",
    cautions: "콜레스테롤이 높은 편(100g당 약 234mg)이라 고지혈증·심혈관질환 환자는 양을 조절하세요. 오징어 알레르기와 퓨린(통풍)을 고려하고, 마른오징어는 나트륨·열량이 높습니다.",
    daily: "하루 80~100g(생것 기준)",
    goodPairs: [
      { name: "채소·버섯", why: "식이섬유와 항산화 성분을 함께 보충해 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "고지혈증 시 과량", why: "콜레스테롤 함량이 높아 양을 조절하세요" }
    ],
    source: "식약처 식품영양성분 DB · 농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "shrimp", name: "새우", en: "Shrimp", emoji: "🦐", category: "단백질·해산물", season: "봄·가을",
    summary: "지방이 적고 단백질·셀레늄이 풍부한 해산물",
    per100g: { kcal: 98, carbs: 0, protein: 21.2, fat: 0.9, fiber: 0 },
    micros: [
      { name: "구리", amount: "1.11", unit: "mg" },
      { name: "비타민 B12", amount: "1.04", unit: "µg" },
      { name: "인", amount: "241", unit: "mg" }
    ],
    tags: ["근육·뼈", "체중관리", "면역", "피부"],
    benefits: "고단백 저지방으로 근육 건강과 체중 관리에 좋습니다. 셀레늄과 구리가 항산화 효소 활동과 면역 기능에 기여하고, 아스타잔틴이 세포 보호를 돕습니다.",
    cautions: "갑각류 알레르기(두드러기·호흡곤란)가 있으면 반드시 피하세요. 생새우는 비브리오균·기생충 위험이 있어 충분히 익혀 드세요. 퓨린이 있어 통풍 환자는 양을 조절하고, 염장·말린 새우는 나트륨이 높습니다.",
    daily: "하루 80~100g(생것, 껍질 제외)",
    goodPairs: [
      { name: "마늘·채소", why: "향과 영양을 보완해 저지방 조리에 좋습니다" }
    ],
    badPairs: [
      { name: "갑각류 알레르기", why: "두드러기·아니필락시스 위험이 있습니다" }
    ],
    source: "식약처 식품영양성분 DB · 농촌진흥청 국가표준식품성분 DB 10.4(흰다리새우, 생것)"
  },
  {
    id: "anchovy", name: "멸치", en: "Dried Anchovy", emoji: "🐟", category: "단백질·해산물", season: "봄·가을",
    summary: "칼슘과 단백질이 압도적으로 높은 국민 건어물",
    per100g: { kcal: 310, carbs: 1.0, protein: 60.3, fat: 5.4, fiber: 0 },
    micros: [
      { name: "칼슘", amount: "1857", unit: "mg" },
      { name: "인", amount: "1564", unit: "mg" },
      { name: "철", amount: "5.8", unit: "mg" }
    ],
    tags: ["근육·뼈", "혈압", "피로회복"],
    benefits: "칼슘이 100g당 약 1,800mg으로 뼈 건강과 골다공증 예방에 기여합니다. 단백질과 타우린·철분이 근육과 혈액 건강에 도움을 줍니다.",
    cautions: "나트륨이 매우 높아(100g당 약 1,400~2,600mg) 한 번에 15g 안팎의 소량을 권하며, 고혈압·신장질환 환자는 특히 주의하세요. 멸치 알레르기와 퓨린(통풍)도 고려하세요.",
    daily: "하루 10~20g(한두 스푼, 밑반찬 기준)",
    goodPairs: [
      { name: "시금치·무", why: "칼슘과 채소 영양을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "고혈압·신장질환 시 과량", why: "나트륨이 매우 높아 혈압·부종 관리에 불리합니다" }
    ],
    source: "표준수산물성분표 2023 · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "beef", name: "소고기 안심", en: "Beef Tenderloin", emoji: "🥩", category: "단백질·해산물", season: "연중",
    summary: "헴철과 고품질 단백질·B12가 풍부한 붉은 고기",
    per100g: { kcal: 205, carbs: 0, protein: 19.2, fat: 13.1, fiber: 0 },
    micros: [
      { name: "철", amount: "2.8", unit: "mg" },
      { name: "아연", amount: "3.5", unit: "mg" },
      { name: "비타민 B12", amount: "2.0", unit: "µg" }
    ],
    tags: ["근육·뼈", "피로회복", "면역", "수면·집중"],
    benefits: "헴철이 흡수율이 높아 빈혈 예방과 피로 회복에 좋습니다. 단백질과 아연, 비타민 B12가 근육·면역·신경 기능에 기여합니다.",
    cautions: "포화지방이 있어 고지혈증·심혈관질환 환자는 1회 100g 이내, 살코기 위주로 드세요. 붉은 고기를 과량(주 500g 이상) 먹는 것은 대장암 위험과 연관되어 적당량이 좋습니다. 충분히 익혀 드세요.",
    daily: "주 2~3회, 1회 80~100g",
    goodPairs: [
      { name: "마늘·양파", why: "항산화 성분과 향이 고기 영양에 어울립니다" }
    ],
    badPairs: [
      { name: "과량·탄 고기", why: "포화지방·헤테로사이클릭아민 등으로 건강 부담이 커집니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 (한우 1등급 안심, 생것 '23) · USDA FoodData Central"
  },
  {
    id: "seamustard", name: "미역", en: "Sea Mustard", emoji: "🌿", category: "단백질·해산물", season: "봄·여름",
    summary: "요오드·칼슘·알긴산이 풍부한 저열량 해조류",
    per100g: { kcal: 12, carbs: 3.7, protein: 1.7, fat: 0.3, fiber: 3.6 },
    micros: [
      { name: "요오드", amount: "다량", unit: "" },
      { name: "칼슘", amount: "79", unit: "mg" },
      { name: "칼륨", amount: "1112", unit: "mg" }
    ],
    tags: ["장건강", "근육·뼈", "혈압", "피부"],
    benefits: "알긴산 등 수용성 식이섬유가 장 운동과 포만감, 콜레스테롤 배출에 도움을 줍니다. 요오드가 갑상선 호르몬 생성에 필요하고, 칼슘·칼륨이 뼈와 혈압 관리에 기여합니다.",
    cautions: "요오드가 매우 많아 갑상선 기능 항진증·저하증이 있으면 과량 섭취를 피하고 전문가와 상의하세요. 나트륨이 들어 있는 염장·조미 미역은 나트륨을 확인하세요. 신장 질환이 있으면 칼륨을 고려하세요.",
    daily: "하루 30~50g(생것) 또는 건미역 5~10g",
    goodPairs: [
      { name: "두부", why: "식물성 단백질과 요오드·칼슘을 보완해 균형 잡힌 국이 됩니다" }
    ],
    badPairs: [
      { name: "갑상선 질환 시 과량", why: "요오드가 매우 많아 갑상선 기능에 영향을 줄 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(미역, 생것 '16)"
  },
  {
    id: "laver", name: "김", en: "Dried Laver", emoji: "🍙", category: "단백질·해산물", season: "겨울·봄",
    summary: "단백질·철분·요오드가 농축된 마른 해조류",
    per100g: { kcal: 165, carbs: 40.3, protein: 38.6, fat: 1.7, fiber: 30.0 },
    micros: [
      { name: "철", amount: "17.6", unit: "mg" },
      { name: "칼슘", amount: "325", unit: "mg" },
      { name: "비타민 B2", amount: "3.0", unit: "mg" }
    ],
    tags: ["근육·뼈", "면역", "피로회복", "피부"],
    benefits: "마른 김은 단백질과 철·칼슘·비타민 B2가 농축되어 빈혈과 뼈·면역 건강에 도움을 줍니다. 식이섬유와 요오드가 장과 갑상선 건강에 기여합니다.",
    cautions: "요오드가 매우 많아 갑상선 질환자는 과량 섭취를 피하고, 한 번에 한 봉(전장 약 2.5~3g) 정도가 적당합니다. 구이김·조미김은 소금·기름이 더해져 나트륨·열량이 높으니 표시를 확인하세요.",
    daily: "하루 김 1~2장(약 3~5g)",
    goodPairs: [
      { name: "달걀·밥", why: "단백질과 탄수화물을 보완해 한 끼 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "갑상선 질환 시 과량", why: "요오드 과다가 갑상선 기능에 영향을 줄 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB(김, 말린것) · USDA FoodData Central"
  },

  /* ---------------- 발효·건강식품 (8) ---------------- */
  {
    id: "kimchi", name: "김치", en: "Baechu Kimchi", emoji: "🥬", category: "발효·건강식품", season: "겨울",
    summary: "유산균과 식이섬유가 풍부한 발효 채소 반찬",
    per100g: { kcal: 38, carbs: 6.5, protein: 2.0, fat: 0.4, fiber: 2.5 },
    micros: [
      { name: "유산균", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "3.6", unit: "mg" },
      { name: "칼륨", amount: "334", unit: "mg" }
    ],
    tags: ["장건강", "면역", "혈당", "피부"],
    benefits: "발효 유산균과 식이섬유가 장내 유익균을 돕고 장 건강에 기여합니다. 캡사이신과 항산화 성분이 면역과 대사에 도움을 줄 수 있습니다.",
    cautions: "나트륨이 높아(100g당 약 550mg) 국물·젓갈을 적게 먹고, 고혈압·신장질환·위염 환자는 양을 조절하세요. 유산균은 익히면 줄어드니 생김치로 드세요. 매운 김치는 위 점막을 자극할 수 있습니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "두부·현미밥", why: "단백질·탄수화물과 유산균을 함께 균형 잡힌 끼니가 됩니다" }
    ],
    badPairs: [
      { name: "고혈압·신장질환 시 과량", why: "나트륨 함량이 높아 혈압·부종 관리에 불리합니다" }
    ],
    source: "식약처 식품영양성분 DB(K-FCDB) · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "greekyogurt", name: "그릭요거트", en: "Greek Yogurt", emoji: "🥛", category: "발효·건강식품", season: "연중",
    summary: "고단백·저지방에 유산균이 풍부한 발효 유제품",
    per100g: { kcal: 59, carbs: 3.6, protein: 10.3, fat: 0.4, fiber: 0 },
    micros: [
      { name: "칼슘", amount: "111", unit: "mg" },
      { name: "유산균", amount: "풍부", unit: "" },
      { name: "인", amount: "136", unit: "mg" }
    ],
    tags: ["장건강", "근육·뼈", "면역", "혈당"],
    benefits: "유산균이 장내 환경과 배변을 돕고, 유당이 일부 분해되어 유당불내증이 있는 사람도 소량은 편할 수 있습니다. 단백질과 칼슘이 근육·뼈 건강과 포만감에 기여합니다.",
    cautions: "우유 단백질 알레르기가 있으면 피해야 하며, 유당불내증이 심하면 양을 조절하세요. 가당 그릭요거트는 당류가 높으니 무가당 제품을 고르고, 신장 질환자는 단백질·칼륨·인 함량을 고려하세요.",
    daily: "하루 1컵(100~150g)",
    goodPairs: [
      { name: "블루베리·딸기", why: "유산균과 안토시아닌·비타민 C를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "가당 제품", why: "당류가 높아 혈당 부담이 커집니다" }
    ],
    source: "USDA FoodData Central(Greek yogurt, plain, nonfat)"
  },
  {
    id: "natto", name: "낫또", en: "Natto", emoji: "🫘", category: "발효·건강식품", season: "연중",
    summary: "나토키나아제와 비타민 K2·유산균이 있는 일본 발효콩",
    per100g: { kcal: 184, carbs: 12.1, protein: 16.5, fat: 10.0, fiber: 9.5 },
    micros: [
      { name: "비타민 K2(MK-7)", amount: "780~1280", unit: "µg" },
      { name: "나토키나아제", amount: "1000~2000", unit: "FU" },
      { name: "이소플라본", amount: "50~82", unit: "mg" }
    ],
    tags: ["장건강", "근육·뼈", "혈압", "항산화"],
    benefits: "낫토균의 유산균과 나토키나아제가 장 건강과 혈행 관리에 관심을 모읍니다. 비타민 K2가 뼈 건강과 칼슘 대사에 기여하고, 이소플라본이 갱년기·뼈 건강에 도움을 줍니다.",
    cautions: "비타민 K2가 매우 많아 와파린(항응고제) 복용자는 섭취량을 일정하게 유지하거나 피해야 하니 반드시 전문가와 상의하세요. 낫토균은 익히면 줄어드니 생으로 드세요. 퓨린이 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 1팩(약 40~50g)",
    goodPairs: [
      { name: "달걀·밥", why: "단백질·탄수화물을 보완해 아침 영양을 균형 있게 합니다" }
    ],
    badPairs: [
      { name: "와파린 복용", why: "비타민 K2가 매우 많아 약효를 떨어뜨릴 수 있습니다" }
    ],
    source: "일본 식품표준성분표(八訂) · 농촌진흥청 국가표준식품성분 DB · Murakami 2026 Int J Mol Sci"
  },
  {
    id: "doenjang", name: "된장", en: "Doenjang", emoji: "🍲", category: "발효·건강식품", season: "연중",
    summary: "대두를 발효한 한국 대표 장 — 이소플라본과 감칠맛 (재래된장 기준)",
    per100g: { kcal: 142, carbs: 7.3, protein: 13.6, fat: 6.9, fiber: 4.8 },
    micros: [
      { name: "나트륨", amount: "5152", unit: "mg" },
      { name: "이소플라본", amount: "풍부", unit: "" },
      { name: "식이섬유", amount: "4.8", unit: "g" }
    ],
    tags: ["장건강", "면역", "근육·뼈"],
    benefits: "발효 대두의 이소플라본·식이섬유·유산균이 장 건강과 면역에 도움을 줄 수 있습니다. 단백질과 식이섬유가 풍부해 적은 양으로도 감칠맛과 포만감을 줍니다.",
    cautions: "나트륨이 매우 높아(재래 된장 100g당 약 5,150mg) 한 끼 1작은술~1큰술(5~15g) 정도만 사용하고 국물은 적게 드세요. 고혈압·신장질환 환자는 특히 주의하세요. 퓨린이 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 5~15g(찌개·국 간장 대용)",
    goodPairs: [
      { name: "애호박·두부", why: "채소·단백질과 어울려 균형 잡힌 찌개가 됩니다" }
    ],
    badPairs: [
      { name: "고혈압·신장질환 시 과량", why: "나트륨 함량이 매우 높습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(된장, 재래)"
  },
  {
    id: "greenteapowder", name: "녹차가루", en: "Green Tea Powder", emoji: "🍵", category: "발효·건강식품", season: "연중",
    summary: "카테킨(EGCG)과 L-테아닌이 농축된 녹차 분말",
    per100g: { kcal: 379, carbs: 66.9, protein: 22.4, fat: 2.5, fiber: 40.4 },
    micros: [
      { name: "카테킨(EGCG)", amount: "풍부", unit: "" },
      { name: "카페인", amount: "약 3", unit: "%" },
      { name: "L-테아닌", amount: "약 1", unit: "%" }
    ],
    tags: ["항산화", "수면·집중", "혈압", "피부", "체중관리"],
    benefits: "카테킨(EGCG)이 강한 항산화 작용과 혈관·혈압·체중 관리에 도움을 줄 수 있습니다. L-테아닌과 적당한 카페인이 각성과 집중을 돕고 스트레스 반응을 완화하는 데 기여합니다.",
    cautions: "카페인이 있어 오후 늦게는 수면을 방해할 수 있고, 불안·심계항진·속쓰림이 생길 수 있습니다. 빈속에 진하게 마시면 위를 자극하고, 철분 흡수를 방해할 수 있어 식사와 시간을 두세요. 간 질환자는 고용량 녹차 추출물을 피하고, 1잔(1~2g) 분량만 사용하세요.",
    daily: "하루 1~2g(1/2~1작은술, 우려서)",
    goodPairs: [
      { name: "레몬", why: "비타민 C가 카테킨 흡수와 안정성을 돕습니다" }
    ],
    badPairs: [
      { name: "빈속·철분제 복용", why: "카페인·카테킨이 위를 자극하고 철분 흡수를 방해할 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(녹차, 분말화한것)"
  },
  {
    id: "ginger", name: "생강", en: "Ginger", emoji: "🫚", category: "발효·건강식품", season: "가을·겨울",
    summary: "진저롤 성분이 소화와 냉증·면역에 좋은 뿌리 향신료",
    per100g: { kcal: 42, carbs: 9.8, protein: 1.0, fat: 0.2, fiber: 2.6 },
    micros: [
      { name: "진저롤(매운 성분)", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "337", unit: "mg" },
      { name: "마그네슘", amount: "43", unit: "mg" }
    ],
    tags: ["피로회복", "장건강", "면역", "혈압"],
    benefits: "진저롤·쇼가올이 소화 불량·구역감 완화와 소염·항산화 작용에 기여합니다. 따뜻한 성질이 몸을 데워 혈액 순환과 면역 관리에 도움을 줄 수 있습니다.",
    cautions: "위염·역류성 식도염이 있으면 공복에 많이 먹지 말고 소량씩 드세요. 담석이 있으면 생강이 담즙 분비를 늘려 불편할 수 있습니다. 항응고제·혈소판 억제제 복용자와 수술 전에는 과량 섭취를 피하세요.",
    daily: "하루 1~3g(생강 3~5쪽 또는 차 1잔)",
    goodPairs: [
      { name: "꿀·대추", why: "따뜻한 차로 목 보습과 면역 관리에 도움을 줍니다" }
    ],
    badPairs: [
      { name: "항응고제 복용 시 과량", why: "혈소판 억제 작용을 더해 출혈 경향을 높일 수 있습니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(생강, 뿌리줄기, 생것)"
  },
  {
    id: "turmeric", name: "강황", en: "Turmeric", emoji: "🧂", category: "발효·건강식품", season: "연중(수입)",
    summary: "커큐민이 든 노란 향신료 — 후추·기름과 함께 흡수 ↑ (가루 기준)",
    per100g: { kcal: 331, carbs: 74.3, protein: 6.7, fat: 3.2, fiber: 17.9 },
    micros: [
      { name: "커큐민", amount: "약 3", unit: "%" },
      { name: "칼륨", amount: "2525", unit: "mg" },
      { name: "철", amount: "41.4", unit: "mg" }
    ],
    tags: ["항산화", "혈압", "피부", "간건강"],
    benefits: "커큐민이 항산화·항염 작용으로 관절 불편과 전반적인 염증 관리에 관심을 모읍니다. 혈관·간 건강과 피부 건강에 도움을 줄 수 있습니다.",
    cautions: "커큐민 흡수율이 낮아 후추(피페린)와 기름·유제품과 함께 먹으면 좋지만, 고용량 보충제는 위장 불편·간 수치 상승 사례가 있어 음식 수준(하루 2~3g 가루)을 넘기지 마세요. 담석·간 질환자와 항응고제 복용자는 전문가와 상의하세요.",
    daily: "하루 1~3g(가루 기준, 카레·음식에 섞어)",
    goodPairs: [
      { name: "후추", why: "피페린이 커큐민 흡수를 크게 높입니다" },
      { name: "우유·요거트", why: "지용성 커큐민의 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "고용량 보충제·항응고제", why: "위장·간 부담과 출혈 경향이 우려되어 과량을 피합니다" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(강황, 가루 · 생것)"
  },
  {
    id: "honey", name: "꿀", en: "Honey", emoji: "🍯", category: "발효·건강식품", season: "연중",
    summary: "천연 감미료 — 항균·항산화 성분이 있지만 당류는 여전히 당",
    per100g: { kcal: 304, carbs: 82.4, protein: 0.3, fat: 0, fiber: 0.2 },
    micros: [
      { name: "유리당(과당·포도당)", amount: "82.4", unit: "g" },
      { name: "항산화 폴리페놀", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "52", unit: "mg" }
    ],
    tags: ["피로회복", "수면·집중", "면역", "피부"],
    benefits: "천연 항산화 폴리페놀과 미량의 항균 성분이 목 불편 완화와 면역 관리에 도움을 줄 수 있습니다. 포도당·과당이 빠른 에너지 보충에 기여합니다.",
    cautions: "1세 미만 영아에게는 절대 먹이지 마세요(보툴리누스 식중독 위험). 당류가 80% 이상이어서 당뇨병·체중 관리 중이면 소량으로 제한하고, 설탕보다 건강하다는 이유로 과량 먹지 마세요.",
    daily: "하루 1큰술 이내(10~15g)",
    goodPairs: [
      { name: "레몬·생강", why: "따뜻한 차로 목 보습과 항산화를 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "1세 미만 영아", why: "보툴리누스균 포자로 영아 보툴리누스증 위험이 있습니다" }
    ],
    source: "USDA FoodData Central"
  }
];

if (typeof window !== "undefined") {
  window.FOODS = FOODS;
}
