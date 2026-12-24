/* ==========================================================================
   식탁 백과 — 식품별 영양성분·효능·부작용·궁합·추천 요리 사전 (201종)
   - 100g당 영양성분은 생것·가식부 기준 대표값(소수 반올림)
   - 출처: 농촌진흥청 국가표준식품성분 DB 10.4, USDA FoodData Central(SR Legacy),
           식약처 식품영양성분 DB, 표준수산물성분표(2023), 일본 식품표준성분표(八訂)
   - 표본·품종·산지·조리 상태에 따라 실제 값은 달라질 수 있음
   ========================================================================== */
const FOODS = [
  /* ---------------- 채소 (56) ---------------- */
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
    dishes: [
      { name: "브로콜리 새우 볶음", tip: "새우 단백질과 함께 올리브유로 볶아 베타카로틴 흡수 ↑" },
      { name: "브로콜리 크림수프", tip: "삶아 갈면 부드러워 소화가 편하고 껍질째 먹기 좋아요" },
      { name: "브로콜리 두부무침", tip: "1분 이내만 데쳐 비타민 C 손실을 줄여요" }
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
    dishes: [
      { name: "시금치 된장국", tip: "데친 시금치로 옥살산을 줄이고 국물로 부담 없이" },
      { name: "시금치 나물", tip: "참기름에 무쳐 지용성 베타카로틴 흡수 ↑" },
      { name: "시금치 달걀말이", tip: "철·엽산에 달걀 단백질과 비타민 D를 더해요" }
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
    dishes: [
      { name: "토마토 달걀볶음", tip: "기름에 볶아 지용성 리코펜 흡수 ↑" },
      { name: "토마토 파스타", tip: "올리브유로 조리하고 설탕·소금은 적게" },
      { name: "토마토 카프레제", tip: "생으로 먹어 비타민 C와 수분을 그대로" }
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
    dishes: [
      { name: "당근 라페", tip: "채 썰어 식초·올리브유에 무쳐 β-카로틴 흡수 ↑" },
      { name: "당근 감자조림", tip: "기름에 살짝 볶은 뒤 조려 지용성 비타민 흡수 ↑" },
      { name: "당근 오렌지 주스", tip: "우유·두유와 갈면 지방과 함께 흡수율이 올라가요" }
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
    dishes: [
      { name: "양배추 쌈밥", tip: "생으로 씹어 비타민 U·C를 그대로" },
      { name: "양배추 된장국", tip: "데쳐 소화 부담을 줄이고 간은 싱겁게" },
      { name: "양배추 달걀부침", tip: "채 썬 양배추와 달걀로 단백질까지 보충" }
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
    dishes: [
      { name: "마늘 간장 장아찌", tip: "익혀 매운맛을 줄여 오래 두고 반찬으로" },
      { name: "알리오 올리오", tip: "다진 마늘을 올리브유에 볶아 알리신·향을 살려요" },
      { name: "마늘 닭백숙", tip: "닭과 함께 삶아 마늘 영양을 국물로도" }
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
    dishes: [
      { name: "양파 장아찌", tip: "식초와 함께 숙성해 매운맛 ↓" },
      { name: "양파 수프", tip: "오래 볶아 단맛을 내되 버터는 적게" },
      { name: "양파 달걀부침", tip: "채 썬 양파와 달걀로 간단한 단백질 반찬" }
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
    dishes: [
      { name: "군고구마", tip: "껍질째 구워 식이섬유를 그대로" },
      { name: "고구마 경단", tip: "삶아 으깨 동그랗게 빚어 씹기 쉬운 간식" },
      { name: "고구마 잔멸치 조림", tip: "멸치와 함께 조려 칼슘·단백질 보충" }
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
    dishes: [
      { name: "감자채전", tip: "채 썰어 기름은 얇게 둘러 바삭하게" },
      { name: "감자 샐러드", tip: "마요네즈 대신 그릭요거트로 지방 ↓" },
      { name: "감자 된장국", tip: "담백하게 끓이고 국물은 적게 먹어요" }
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
    dishes: [
      { name: "파프리카 달걀볶음", tip: "오일로 볶아 비타민 C·카로티노이드 흡수 ↑" },
      { name: "파프리카 샐러드", tip: "생으로 채 썰어 색별 영양을 그대로" },
      { name: "파프리카 잡채", tip: "기름에 볶아 당면·채소와 함께" }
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
    dishes: [
      { name: "오이 무침", tip: "새콤하게 무쳐 수분·칼륨 보충" },
      { name: "오이지", tip: "짠 오이지는 물에 헹궈 나트륨을 줄여요" },
      { name: "오이 냉국", tip: "차게 끓여 여름철 수분 보충" }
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
    dishes: [
      { name: "애호박전", tip: "얇게 썰어 부쳐 아이 반찬으로" },
      { name: "애호박 된장찌개", tip: "된장과 함께 끓여 베타카로틴·단백질" },
      { name: "애호박 새우젓볶음", tip: "기름은 적게, 젓갈 간은 소량으로" }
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
    dishes: [
      { name: "무국", tip: "무를 볶아 맑게 끓여 소화 편하게" },
      { name: "무생채", tip: "채 썰어 식초·고춧가루로 새콤하게" },
      { name: "무 막김치", tip: "얇게 썰어 소금은 적게, 바로 무쳐 먹기" }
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
    dishes: [
      { name: "콩나물국", tip: "끓는 물에 5분 내외, 간은 싱겁게" },
      { name: "콩나물무침", tip: "살짝 데쳐 아삭하게, 기름·소금은 적게" },
      { name: "콩나물 잡채", tip: "채소·당면과 볶아 식이섬유 보충" }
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
    dishes: [
      { name: "표고버섯 밥", tip: "불린 물로 밥을 지어 구아닐산·향을 살려요" },
      { name: "표고버섯 볶음", tip: "기름에 볶아 식이섬유와 에리타데닌" },
      { name: "표고버섯 들깨탕", tip: "들깨와 끓여 고소하고 지방산 보충" }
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
    dishes: [
      { name: "가지구이", tip: "기름 적게 굽고 간장·들깨로 양념" },
      { name: "가지 밥", tip: "나물처럼 볶아 밥에 비벼 식이섬유" },
      { name: "가지전", tip: "얇게 썰어 기름은 적게, 부드러운 반찬" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "perilla", name: "깻잎", en: "Perilla leaf", emoji: "🍃", category: "채소", season: "여름~가을",
    summary: "들깨 향이 진한 잎채소 — 칼슘·베타카로틴·엽산이 풍부",
    per100g: { kcal: 47, carbs: 8.9, protein: 4.5, fat: 0.5, fiber: 5.7 },
    micros: [
      { name: "칼슘", amount: "296", unit: "mg" },
      { name: "베타카로틴", amount: "7565", unit: "µg" },
      { name: "엽산", amount: "150", unit: "µg" }
    ],
    tags: ["면역", "항산화", "눈건강", "근육·뼈"],
    benefits: "칼슘(100g당 296mg)과 베타카로틴이 풍부해 뼈 건강과 눈·면역 기능을 돕습니다. 엽산과 철분은 적혈구 생성에 관여하고, 식이섬유와 로즈마린산 등 폴리페놀이 항산화 작용에 기여합니다.",
    cautions: "향이 강해 소량씩 먹는 편이 좋고, 잎이 얇아 비타민 C는 열에 약하니 생으로 쌈·무침으로 먹으면 더 좋습니다. 비타민 K가 많아 항응고제 복용자는 섭취량을 일정하게 유지하고, 흐르는 물에 깨끗이 씻어 드세요.",
    daily: "하루 10~20장(약 20~40g)",
    goodPairs: [
      { name: "삼겹살·고기", why: "지용성 베타카로틴 흡수를 돕고 쌈으로 채소 섭취를 늘립니다" },
      { name: "두부", why: "칼슘과 식물성 단백질을 함께 보완합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 많아 섭취량 변화가 약효에 영향을 줄 수 있습니다" }
    ],
    dishes: [
      { name: "깻잎 쌈", tip: "생으로 싸 먹어 비타민·베타카로틴 손실 최소화" },
      { name: "깻잎 장아찌", tip: "된장·간장에 절여 오래 두고 밥반찬으로" },
      { name: "깻잎 두부무침", tip: "두부와 무쳐 칼슘·식물성 단백질 보완" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "chives", name: "부추", en: "Chinese chive", emoji: "🌿", category: "채소", season: "봄·여름·가을",
    summary: "알리신 계열 성분과 철·식이섬유가 있는 매콤한 잎채소",
    per100g: { kcal: 22, carbs: 4.1, protein: 1.8, fat: 0.3, fiber: 2.7 },
    micros: [
      { name: "철", amount: "3.4", unit: "mg" },
      { name: "베타카로틴", amount: "87", unit: "µg" },
      { name: "비타민 C", amount: "5", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "장건강", "항산화"],
    benefits: "유화물(알리신 계열)과 베타카로틴이 항산화·면역 기능을 돕고, 식이섬유가 장 운동을 촉진해 변비 완화에 도움을 줍니다. 철분이 풍부해(100g당 3.4mg) 적혈구 생성과 피로 회복을 돕습니다.",
    cautions: "생으로 많이 먹으면 위가 약한 사람은 속쓰림이 생길 수 있습니다. 익히면 매운맛과 자극이 줄어드니 부침·국물에 넣어 먹거나 소화가 안 되면 양을 줄이세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "달걀", why: "단백질·철·비타민 B12를 함께 보충합니다" },
      { name: "굴", why: "철·아연과 비타민 C가 보완합니다" }
    ],
    badPairs: [
      { name: "위산 과다·역류성식도염", why: "생부추를 많이 먹으면 속쓰림이 심해질 수 있어 익혀서 소량" }
    ],
    dishes: [
      { name: "부추 달걀부침", tip: "달걀과 부쳐 철·단백질 보충, 기름은 적게" },
      { name: "부추 겉절이", tip: "생부추를 매콤하게 무쳐 비타민 손실 ↓" },
      { name: "부추 잡채", tip: "당면·채소와 볶아 식이섬유 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "waterdropwort", name: "미나리", en: "Water dropwort", emoji: "🌱", category: "채소", season: "봄~가을",
    summary: "향긋한 수생 채소 — 간 기능과 숙취 해소에 전통적으로 쓰이는 채소",
    per100g: { kcal: 19, carbs: 4.4, protein: 1.8, fat: 0.2, fiber: 3.5 },
    micros: [
      { name: "비타민 C", amount: "27", unit: "mg" },
      { name: "칼륨", amount: "271", unit: "mg" },
      { name: "베타카로틴", amount: "963", unit: "µg" }
    ],
    tags: ["간건강", "항산화", "피로회복", "장건강"],
    benefits: "베타카로틴과 퀘르세틴 등 플라보노이드가 항산화 작용을 하고, 정유 성분과 아미노산이 간 기능과 숙취 해소에 도움을 주는 전통 식품입니다. 칼륨과 식이섬유가 나트륨 배출과 장 건강을 돕습니다.",
    cautions: "수생 식물이라 흐르는 물에 여러 번 씻어 흙과 기생충·세균을 털어내야 합니다. 향이 강해 위가 편치 않으면 익혀서 적당량 먹고, 생으로 담가만 두지 말고 충분히 씻어 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "굴·소고기", why: "철분 흡수와 간·피로 회복을 함께 돕습니다" },
      { name: "된장", why: "된장국으로 끓여 소화가 편하고 칼슘을 보충합니다" }
    ],
    badPairs: [
      { name: "생으로 잘 씻지 않은 것", why: "흙·세균 위험이 있어 충분히 씻고 데쳐 드세요" }
    ],
    dishes: [
      { name: "미나리전", tip: "생미나리와 달걀물을 부쳐 비타민 손실 ↓" },
      { name: "미나리 삼겹살 구이", tip: "고기와 함께 쌈으로 지방·비타민 균형" },
      { name: "미나리 국", tip: "멸치·채소와 맑게 끓여 칼륨·수분 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(2016)"
  },
  {
    id: "celery", name: "셀러리", en: "Celery", emoji: "🥬", category: "채소", season: "연중",
    summary: "아삭한 식감과 칼륨·비타민 K가 있는 저칼로리 줄기 채소",
    per100g: { kcal: 14, carbs: 3.0, protein: 0.7, fat: 0.2, fiber: 1.6 },
    micros: [
      { name: "비타민 K", amount: "29.3", unit: "µg" },
      { name: "칼륨", amount: "260", unit: "mg" },
      { name: "엽산", amount: "36", unit: "µg" }
    ],
    tags: ["혈압", "장건강", "피부", "체중관리"],
    benefits: "칼륨(260mg)과 식이섬유가 나트륨 배출과 포만감을 돕고, 비타민 K와 엽산은 혈관·세포 건강에 필요합니다. 수분이 95%로 많아 저칼로리 간식·다이어트 식단에 유용합니다.",
    cautions: "섬유질이 거칠어 위가 약한 사람은 많이 먹으면 소화가 불편할 수 있습니다. 염분 제한이 필요한 신장 질환이 있으면 칼륨 양을 전문가와 상의하고, 씨 부분의 향 성분은 대량 섭취를 피하세요.",
    daily: "하루 2~3대(약 80~120g)",
    goodPairs: [
      { name: "닭가슴살", why: "식이섬유와 단백질을 함께 채워 포만감을 높입니다" },
      { name: "땅콩버터", why: "셀러리 스틱에 얇게 발라 간식 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "염분 제한 신장질환", why: "칼륨이 있으니 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "셀러리 스틱", tip: "생으로 아삭하게 씹어 비타민 K·식이섬유 그대로" },
      { name: "셀러리 달걀 볶음", tip: "달걀과 함께 볶아 단백질·식이섬유 보충" },
      { name: "셀러리 주스", tip: "사과·오이와 갈아 칼륨·수분 보충" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "beet", name: "비트", en: "Beet", emoji: "🍠", category: "채소", season: "봄·가을·겨울",
    summary: "보랏빛 베타인·질산염이 풍부해 혈류와 혈압 관리에 도움",
    per100g: { kcal: 26, carbs: 5.3, protein: 1.6, fat: 0.1, fiber: 3.7 },
    micros: [
      { name: "엽산", amount: "48", unit: "µg" },
      { name: "칼륨", amount: "393", unit: "mg" },
      { name: "망간", amount: "1.78", unit: "mg" }
    ],
    tags: ["혈압", "항산화", "피로회복", "간건강"],
    benefits: "베타인과 베타시아닌이 항산화·간 보호에 기여하고, 식품의 질산염은 체내에서 산화질소로 바뀌어 혈관 이완과 혈압 관리, 운동 중 산소 효율에 도움을 줄 수 있습니다. 엽산과 식이섬유도 풍부합니다.",
    cautions: "비트 색소로 소변·대변이 붉게 보일 수 있으나 대개 무해합니다. 질산염이 있어 혈압약 복용 중이거나 옥살산 신장 결석 경험이 있으면 과량 섭취를 피하고 적당량만 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "오렌지·레몬", why: "비타민 C가 철 흡수와 베타인 작용을 돕습니다" },
      { name: "올리브유", why: "지용성 항산화 성분 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "혈압약", why: "질산염의 혈압 강하 효과가 겹칠 수 있어 섭취량을 일정하게" }
    ],
    dishes: [
      { name: "비트 겉절이", tip: "얇게 썰어 식초에 무쳐 비타민 손실 ↓" },
      { name: "비트 주스", tip: "사과·당근과 갈아 질산염·베타인 보충" },
      { name: "비트 구이", tip: "오븐에 구워 올리브유·후추로 단맛 살리기" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('18)"
  },
  {
    id: "bokchoy", name: "청경채", en: "Bok choy", emoji: "🥗", category: "채소", season: "연중",
    summary: "아삭한 잎줄기 — 칼슘·비타민 C·비타민 K가 균형 잡힌 채소",
    per100g: { kcal: 10, carbs: 1.6, protein: 1.4, fat: 0.1, fiber: 1.2 },
    micros: [
      { name: "칼슘", amount: "87", unit: "mg" },
      { name: "비타민 C", amount: "18.5", unit: "mg" },
      { name: "비타민 K", amount: "137", unit: "µg" }
    ],
    tags: ["근육·뼈", "면역", "눈건강", "혈압"],
    benefits: "칼슘(87mg)과 비타민 K가 뼈 건강을 돕고, 비타민 C와 베타카로틴이 항산화·면역 기능에 기여합니다. 칼륨이 풍부해 나트륨 배출과 혈압 관리에 도움을 줍니다.",
    cautions: "비타민 C는 열에 약해 너무 오래 삶지 말고 1~2분만 데치세요. 신장 질환으로 칼륨을 제한하는 경우 섭취량을 조절하고 전문가와 상의하세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "표고버섯", why: "버섯의 향과 함께 볶아 영양을 보완합니다" },
      { name: "두부", why: "칼슘과 식물성 단백질을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 많아 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "청경채 된장국", tip: "끓는 물에 짧게 넣어 비타민 C·칼슘 보존" },
      { name: "청경채 굴소스 볶음", tip: "센 불에 1~2분 볶아 아삭한 식감 살리기" },
      { name: "청경채 두부무침", tip: "두부·들깨와 무쳐 칼슘 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('14)"
  },
  {
    id: "kale", name: "케일", en: "Kale", emoji: "🥦", category: "채소", season: "봄·가을·겨울",
    summary: "짙은 잎채소 — 비타민 K·C·칼슘과 루테인이 풍부한 슈퍼푸드",
    per100g: { kcal: 35, carbs: 4.4, protein: 2.9, fat: 1.5, fiber: 4.1 },
    micros: [
      { name: "비타민 K", amount: "390", unit: "µg" },
      { name: "비타민 C", amount: "93.4", unit: "mg" },
      { name: "칼슘", amount: "254", unit: "mg" }
    ],
    tags: ["눈건강", "항산화", "근육·뼈", "면역"],
    benefits: "루테인·제아잔틴이 황반을 보호하고, 비타민 K·칼슘(254mg)이 뼈 건강을 돕습니다. 비타민 C와 설포라판 등 십자화과 성분이 항산화·해독 효소 활동과 면역에 기여합니다.",
    cautions: "비타민 K가 많아 와파린 등 항응고제 복용자는 섭취량을 일정하게 유지해야 합니다. 생으로 많이 먹으면 가스·복부 팽만이 생길 수 있고, 갑상선 기능 저하자는 생케일 대량 섭취를 피하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "아보카도", why: "지용성 비타민 K·루테인 흡수를 높입니다" },
      { name: "레몬", why: "비타민 C와 철 흡수를 보완합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K 함량이 높아 섭취량 변화가 약효에 영향을 줄 수 있습니다" }
    ],
    dishes: [
      { name: "케일 스무디", tip: "사과·바나나와 갈아 생으로 비타민 C·K" },
      { name: "케일칩", tip: "오븐에 바삭하게 구워 기름·소금 적게" },
      { name: "케일 달걀 볶음", tip: "올리브유에 볶아 지용성 비타민 흡수 ↑" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "cauliflower", name: "콜리플라워", en: "Cauliflower", emoji: "🍥", category: "채소", season: "가을·겨울",
    summary: "저칼로리 십자화과 채소 — 비타민 C와 식이섬유가 풍부",
    per100g: { kcal: 27, carbs: 5.2, protein: 3.0, fat: 0.1, fiber: 2.9 },
    micros: [
      { name: "비타민 C", amount: "81", unit: "mg" },
      { name: "칼륨", amount: "410", unit: "mg" },
      { name: "엽산", amount: "57", unit: "µg" }
    ],
    tags: ["면역", "항산화", "장건강", "혈압"],
    benefits: "비타민 C(81mg)가 콜라겐 형성과 면역·피부 건강을 돕고, 글루코시놀레이트 등 십자화과 성분이 항산화 효소 활동에 기여합니다. 수분과 식이섬유가 많아 포만감과 장 건강에 도움이 됩니다.",
    cautions: "생으로 많이 먹거나 익혀 과량 먹으면 가스·복부 팽만이 생길 수 있습니다. 갑상선 기능 저하자는 생십자화과를 대량으로 먹지 말고, 흐르는 물에 잘 씻어 드세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "올리브유", why: "지용성 영양소 흡수와 풍미를 높입니다" },
      { name: "치즈", why: "칼슘·단백질을 보완하고 부드러운 맛을 냅니다" }
    ],
    badPairs: [
      { name: "갑상선약(레보티록신)", why: "생십자화과 대량 섭취를 피하고 복약과 시간을 두세요" }
    ],
    dishes: [
      { name: "콜리플라워 수프", tip: "삶아 갈아 크림 대신 두유로 담백하게" },
      { name: "콜리플라워 볶음밥", tip: "밥 대신 잘게 잘라 볶아 탄수화물 ↓" },
      { name: "콜리플라워 피클", tip: "식초에 절여 아삭한 반찬으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 일본 식품표준성분표(八訂)"
  },
  {
    id: "lotusroot", name: "연근", en: "Lotus root", emoji: "🪷", category: "채소", season: "가을·겨울",
    summary: "아삭한 뿌리채소 — 비타민 C·칼륨·식이섬유와 점성 성분",
    per100g: { kcal: 70, carbs: 16.4, protein: 2.1, fat: 0.1, fiber: 2.4 },
    micros: [
      { name: "비타민 C", amount: "57", unit: "mg" },
      { name: "칼륨", amount: "377", unit: "mg" },
      { name: "철", amount: "0.9", unit: "mg" }
    ],
    tags: ["혈압", "장건강", "피부", "면역"],
    benefits: "비타민 C(57mg)와 칼륨(377mg)이 항산화·나트륨 배출을 돕고, 식이섬유와 뮤신 같은 점성 성분이 위 점막 보호와 소화에 도움을 줍니다. 탄수화물이 있어 적당량을 주식 대체로 쓰기도 합니다.",
    cautions: "생으로 많이 먹으면 가스와 소화 불편이 생길 수 있고, 껍질·마디는 깨끗이 다듬어 익히면 부드럽습니다. 탄수화물이 있는 뿌리채소라 당을 조절하는 사람은 설탕·물엿 조림 양을 줄이세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "소고기", why: "소고기의 철·단백질과 아삭한 식이섬유를 보완합니다" },
      { name: "식초", why: "식초를 곁들여 비타민 C 보존과 아삭함을 높입니다" }
    ],
    badPairs: [
      { name: "신장질환(칼륨 제한)", why: "칼륨이 있어 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "연근 조림", tip: "간장·설탕을 적게 넣어 쫀득하게" },
      { name: "연근 데쳐 초무침", tip: "1~2분 데쳐 식초에 무쳐 비타민 C 보존" },
      { name: "연근 튀김", tip: "얇게 썰어 기름은 적게, 바삭한 간식" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('15)"
  },
  {
    id: "burdock", name: "우엉", en: "Burdock root", emoji: "🥔", category: "채소", season: "가을·겨울",
    summary: "이눌린·식이섬유가 풍부한 뿌리채소 — 장 건강과 혈당 관리에 도움",
    per100g: { kcal: 69, carbs: 15.3, protein: 2.6, fat: 0.1, fiber: 4.6 },
    micros: [
      { name: "칼륨", amount: "406", unit: "mg" },
      { name: "마그네슘", amount: "43", unit: "mg" },
      { name: "구리", amount: "0.25", unit: "mg" }
    ],
    tags: ["장건강", "혈당", "혈압", "간건강"],
    benefits: "이눌린(수용성 식이섬유)과 불용성 식이섬유가 장내 유익균을 먹이고 장 운동을 촉진해 변비 완화와 혈당의 완만한 상승을 도와줍니다. 칼륨과 마그네슘이 혈압 관리와 체내 노폐물 배출에 기여합니다.",
    cautions: "이눌린이 많아 처음 많이 먹으면 가스·복부 팽만이 생길 수 있으니 소량부터 늘리세요. 껍질이 질기니 솔로 문질러 깨끗이 씻고 얇게 채 썰어 조리하면 좋습니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "당근", why: "채 썰어 함께 볶으면 베타카로틴·식이섬유를 보충합니다" },
      { name: "참깨", why: "깨의 칼슘·지방과 함께 볶아 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "과민성대장증후군", why: "이눌린이 가스·팽만을 유발할 수 있어 소량부터" }
    ],
    dishes: [
      { name: "우엉 조림", tip: "얇게 채 썰어 간장에 조려 식이섬유 챙기기" },
      { name: "우엉 차", tip: "얇게 말려 끓여 카페인 없이 수분·칼륨 보충" },
      { name: "우엉 잡채", tip: "당근·버섯과 볶아 식이섬유 풍부한 반찬" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('15)"
  },
  {
    id: "mungbeansprout", name: "숙주나물", en: "Mung bean sprouts", emoji: "🌱", category: "채소", season: "연중",
    summary: "아삭하고 가벼운 나물 — 수분·식이섬유와 부족하기 쉬운 엽산",
    per100g: { kcal: 13, carbs: 2.3, protein: 1.7, fat: 0.1, fiber: 1.7 },
    micros: [
      { name: "엽산", amount: "54", unit: "µg" },
      { name: "비타민 C", amount: "7.2", unit: "mg" },
      { name: "몰리브덴", amount: "29.4", unit: "µg" }
    ],
    tags: ["체중관리", "장건강", "피로회복", "면역"],
    benefits: "열량이 100g당 13kcal로 낮고 수분·식이섬유가 많아 포만감과 체중 관리에 도움을 줍니다. 엽산(54µg)과 비타민 C, 몰리브덴이 세포 분열·피로 회복과 대사에 기여합니다.",
    cautions: "생으로 먹으면 소화가 어렵고 세균 위험이 있으니 반드시 익혀 드세요. 끓는 물에 1~2분만 데쳐 물기를 빼면 아삭함과 영양을 살릴 수 있습니다.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "소고기", why: "소고기의 단백질·철과 아삭한 나물로 균형을 맞춥니다" },
      { name: "멸치", why: "칼슘과 엽산을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "생숙주", why: "날로 먹으면 식중독 위험이 있어 충분히 데쳐 드세요" }
    ],
    dishes: [
      { name: "숙주나물무침", tip: "끓는 물에 1~2분 데쳐 참기름·소금으로" },
      { name: "숙주국", tip: "된장·멸치 육수에 마지막에 넣어 아삭하게" },
      { name: "숙주 잡채", tip: "고기·채소와 볶아 단백질·식이섬유 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('14)"
  },
  {
    id: "asparagus", name: "아스파라거스", en: "Asparagus", emoji: "🌿", category: "채소", season: "봄",
    summary: "봄철 녹색 순 — 엽산·비타민 K·아스파라긴이 있는 고급 채소",
    per100g: { kcal: 21, carbs: 3.9, protein: 2.6, fat: 0.2, fiber: 1.8 },
    micros: [
      { name: "엽산", amount: "190", unit: "µg" },
      { name: "비타민 K", amount: "43", unit: "µg" },
      { name: "칼륨", amount: "270", unit: "mg" }
    ],
    tags: ["피로회복", "면역", "혈압", "간건강"],
    benefits: "아스파라긴산과 엽산(190µg)이 피로 회복과 세포 분열·혈관 건강에 기여합니다. 비타민 K와 칼륨, 글루타티온이 항산화와 뼈·혈압 관리에 도움을 줍니다.",
    cautions: "아스파라긴산 대사로 소변에서 특이한 냄새가 날 수 있으나 무해합니다. 비타민 C·엽산은 열에 약해 1~2분만 익히고, 퓨린이 있어 통풍·요산이 높은 사람은 과량 섭취를 피하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "달걀", why: "엽산·비타민 K와 단백질을 함께 보충합니다" },
      { name: "올리브유", why: "지용성 비타민 흡수와 풍미를 높입니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린 함량이 있어 과량 섭취를 피하고 적당량만" }
    ],
    dishes: [
      { name: "아스파라거스 구이", tip: "올리브유·소금으로 살짝 구워 영양 보존" },
      { name: "아스파라거스 베이컨말이", tip: "얇게 말아 팬 구이, 기름은 적게" },
      { name: "아스파라거스 냉채", tip: "데쳐 식초·겨자 드레싱으로" }
    ],
    source: "일본 식품표준성분표(八訂) · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "greenonion", name: "대파", en: "Green Onion", emoji: "🌿", category: "채소", season: "연중",
    summary: "알리신과 비타민 K가 풍부한 국민 향신 채소",
    per100g: { kcal: 29, carbs: 5.5, protein: 1.9, fat: 0.3, fiber: 2.4 },
    micros: [
      { name: "비타민 K", amount: "150", unit: "µg" },
      { name: "비타민 C", amount: "19", unit: "mg" },
      { name: "칼륨", amount: "230", unit: "mg" }
    ],
    tags: ["면역", "혈압", "항산화"],
    benefits: "알리신과 퀘르세틴 등 황화합물이 항산화와 면역을 돕고, 비타민 K와 칼륨이 혈액 응고와 혈압 관리에 기여합니다. 식이섬유와 비타민 C가 풍부해 소화와 감기 예방에 도움을 줍니다.",
    cautions: "연한 파의 녹색 부분에 비타민과 미네랄이 더 많으니 버리지 말고 함께 드세요. 생으로 많이 먹으면 속 쓰림이나 위 자극이 있을 수 있고, 항응고제 복용자는 비타민 K 섭취량을 일정하게 유지하세요.",
    daily: "하루 30~100g",
    goodPairs: [
      { name: "소고기 등심", why: "알리신이 고기의 비타민 B1 흡수를 높여 피로 회복을 돕습니다" },
      { name: "두부", why: "대파의 향이 두부 요리의 풍미를 살립니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 있어 항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "대파 소고기국", tip: "대파를 듬뿍 넣어 맑고 향긋한 국" },
      { name: "대파 제육볶음", tip: "대파와 고추장 양념으로 매콤하게 볶아요" },
      { name: "대파 달걀말이", tip: "대파의 향과 달걀 단백질을 함께" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "scallion", name: "쪽파", en: "Scallion", emoji: "🌿", category: "채소", season: "연중",
    summary: "향긋한 잎과 흰 뿌리가 매력적인 실파",
    per100g: { kcal: 27, carbs: 4.8, protein: 2.1, fat: 0.3, fiber: 2.0 },
    micros: [
      { name: "비타민 C", amount: "25", unit: "mg" },
      { name: "칼륨", amount: "250", unit: "mg" },
      { name: "비타민 K", amount: "200", unit: "µg" }
    ],
    tags: ["면역", "혈압", "항산화"],
    benefits: "쪽파에는 비타민 C와 황화합물이 들어 있어 면역과 항산화에 도움을 줍니다. 비타민 K와 칼륨이 뼈와 혈압 관리에 기여하고, 향미 성분이 식욕과 소화를 돕습니다.",
    cautions: "향이 강해 위가 약하면 생으로 많이 먹지 말고 익혀 드세요. 항응고제 복용 시 비타민 K 섭취량을 일정하게 유지하고, 뿌리 부분 흙은 흐르는 물에 꼼꼼히 씻으세요.",
    daily: "하루 20~50g",
    goodPairs: [
      { name: "꼬막", why: "쪽파의 향이 꼬막 무침의 맛을 살립니다" },
      { name: "달걀", why: "달걀 요리에 쪽파를 더하면 영양이 풍부해집니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 있어 항응고제 복용자는 양을 일정하게 드세요" }
    ],
    dishes: [
      { name: "쪽파 무침", tip: "새콤달콤한 양념에 아삭하게 무쳐요" },
      { name: "쪽파 달걀전", tip: "쪽파를 듬뿍 넣어 노릇하게 부쳐요" },
      { name: "쪽파 겉절이", tip: "매콤새콤한 겉절이로 밥에 곁들여요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "cheongyangpepper", name: "청양고추", en: "Cheongyang Pepper", emoji: "🌶️", category: "채소", season: "여름·가을",
    summary: "캡사이신과 비타민 C가 풍부한 매운 고추",
    per100g: { kcal: 35, carbs: 6.5, protein: 1.8, fat: 0.5, fiber: 2.8 },
    micros: [
      { name: "비타민 C", amount: "120", unit: "mg" },
      { name: "캡사이신", amount: "풍부", unit: "" },
      { name: "베타카로틴", amount: "600", unit: "µg" }
    ],
    tags: ["면역", "체중관리", "항산화"],
    benefits: "캡사이신이 신진대사와 포만감을 높여 체중 관리에 도움을 줄 수 있고, 풍부한 비타민 C와 베타카로틴이 면역과 항산화에 기여합니다. 매운맛이 엔도르핀 분비를 자극해 기분 전환에도 좋습니다.",
    cautions: "위염·역류성 식도염·치질이 있으면 점막 자극이 되므로 양을 줄이세요. 캡사이신이 과하면 속 쓰림과 통증을 유발하니 한 번에 많이 먹지 말고, 어린이나 노약자는 덜 매운 고추로 대체하세요.",
    daily: "하루 5~20g(1~2개)",
    goodPairs: [
      { name: "두부", why: "두부의 부드러운 단백질이 매운 자극을 완화합니다" },
      { name: "고추장", why: "캡사이신과 발효 양념이 어우러져 순환을 돕습니다" }
    ],
    badPairs: [
      { name: "위염·위궤양", why: "캡사이신이 점막을 자극해 속 쓰림이 생길 수 있으니 양을 줄이세요" }
    ],
    dishes: [
      { name: "청양고추 장아찌", tip: "간장 양념에 절여 오래 두고 먹는 반찬" },
      { name: "청양고추 멸치볶음", tip: "매콤달콤하게 볶아 밥반찬으로" },
      { name: "청양고추 매콤찜닭", tip: "청양고추로 맛을 낸 매콤한 찜닭" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "napacabbage", name: "배추", en: "Napa Cabbage", emoji: "🥬", category: "채소", season: "가을·겨울",
    summary: "수분과 식이섬유가 풍부한 겨울 대표 채소",
    per100g: { kcal: 15, carbs: 2.8, protein: 1.2, fat: 0.2, fiber: 1.2 },
    micros: [
      { name: "비타민 C", amount: "20", unit: "mg" },
      { name: "칼슘", amount: "45", unit: "mg" },
      { name: "식이섬유", amount: "1.2", unit: "g" }
    ],
    tags: ["장건강", "면역", "체중관리"],
    benefits: "수분이 많고 식이섬유가 들어 있어 장 운동과 포만감에 도움을 줍니다. 비타민 C와 칼슘, 칼륨이 면역과 뼈·혈압 관리에 기여하며 저열량이라 체중 관리 식단에 좋습니다.",
    cautions: "생배추는 소화가 부담될 수 있고, 갑상선 질환이 있으면 대량 생으로 먹지 마세요. 김치로 만들면 나트륨이 높아 고혈압 환자는 싱겁게 담그고 국물을 적게 드세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "돼지 목살", why: "배추의 식이섬유가 기름진 고기와 균형을 맞춥니다" },
      { name: "된장", why: "된장 국물에 배추를 넣으면 칼슘과 섬유질을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "고혈압·저염 식이", why: "김치로 먹을 때 나트륨이 높아 양과 국물을 조절하세요" }
    ],
    dishes: [
      { name: "배추 겉절이", tip: "양념을 가볍게 해 아삭하게 무쳐요" },
      { name: "배추 된장국", tip: "된장 국물에 배추를 넣어 구수하게" },
      { name: "배추 전", tip: "배추와 부침가루로 담백하게 부쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "babycabbage", name: "알배추", en: "Baby Napa Cabbage", emoji: "🥬", category: "채소", season: "가을·겨울",
    summary: "잎이 연하고 단단해 겉절이에 좋은 알배추",
    per100g: { kcal: 14, carbs: 2.5, protein: 1.2, fat: 0.2, fiber: 1.1 },
    micros: [
      { name: "비타민 C", amount: "25", unit: "mg" },
      { name: "칼슘", amount: "60", unit: "mg" },
      { name: "비타민 K", amount: "50", unit: "µg" }
    ],
    tags: ["장건강", "면역", "피부"],
    benefits: "잎이 연하고 단단해 생으로도 먹기 좋으며 비타민 C와 칼슘, 식이섬유가 들어 있어 장 건강과 면역, 피부 건강에 도움을 줍니다. 수분이 많아 포만감을 주면서 열량이 낮습니다.",
    cautions: "생으로 많이 먹으면 가스가 찰 수 있으니 소화가 약하면 익혀 드세요. 겉잎과 줄기에 영양이 많으니 너무 많이 다듬지 말고, 겉절이 양념은 나트륨을 줄여 간하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "사과", why: "사과의 식이섬유와 어우러져 장 건강을 돕습니다" },
      { name: "참기름", why: "참기름이 알배추의 지용성 비타민 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 있어 신장 질환자는 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "알배추 겉절이", tip: "알배추의 아삭함을 살린 새콤한 겉절이" },
      { name: "알배추 돼지불고기쌈", tip: "구운 돼지고기를 알배추에 싸 먹어요" },
      { name: "알배추 초무침", tip: "식초와 꿀로 상큼하게 무쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "lettuce", name: "상추", en: "Lettuce", emoji: "🥬", category: "채소", season: "봄·여름",
    summary: "락투카리움과 베타카로틴이 들어 있는 쌈 채소",
    per100g: { kcal: 14, carbs: 2.4, protein: 1.2, fat: 0.2, fiber: 1.3 },
    micros: [
      { name: "비타민 K", amount: "100", unit: "µg" },
      { name: "베타카로틴", amount: "500", unit: "µg" },
      { name: "비타민 C", amount: "10", unit: "mg" }
    ],
    tags: ["수면·집중", "장건강", "항산화"],
    benefits: "락투카리움 성분이 진정과 수면에 도움을 줄 수 있고, 베타카로틴과 비타민 K가 눈·뼈 건강에 기여합니다. 식이섬유와 수분이 장 운동과 포만감을 돕습니다.",
    cautions: "잎이 부드러워 쉽게 상하므로 씻어 바로 드세요. 흐르는 물에 잎을 하나씩 씻어 흙과 잔류물을 제거하고, 항응고제 복용 시 비타민 K 섭취량을 일정하게 유지하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "소고기 등심", why: "상추의 섬유질이 고기 소화를 돕고 쌈으로 잘 어울립니다" },
      { name: "참기름", why: "참기름과 깨가 상추의 지용성 비타민 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 있어 항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "상추 겉절이", tip: "매콤새콤하게 무쳐 고기와 곁들여요" },
      { name: "상추 쌈밥", tip: "된장 소스와 상추로 만드는 쌈밥" },
      { name: "상추 참깨무침", tip: "고소한 참깨 양념으로 담백하게" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "sweetpumpkin", name: "단호박", en: "Sweet Pumpkin", emoji: "🎃", category: "채소", season: "가을·겨울",
    summary: "베타카로틴이 풍부하고 단맛이 좋은 단호박",
    per100g: { kcal: 66, carbs: 15.5, protein: 1.5, fat: 0.2, fiber: 2.8 },
    micros: [
      { name: "베타카로틴", amount: "1500", unit: "µg" },
      { name: "비타민 C", amount: "20", unit: "mg" },
      { name: "칼륨", amount: "350", unit: "mg" }
    ],
    tags: ["눈건강", "면역", "혈당"],
    benefits: "베타카로틴이 풍부해 눈 건강과 피부·점막, 면역에 도움을 줍니다. 식이섬유와 비타민 C, 칼륨이 혈당 관리와 혈압, 장 건강에 기여하며 포만감이 커 체중 관리에 좋습니다.",
    cautions: "당도가 있어 당뇨병 환자는 양을 조절하고 밥과 바꿔 먹는 것이 좋습니다. 껍질째 쪄 먹을 수 있으나 소화가 약하면 껍질을 벗겨 드시고, 씨는 고소하지만 과량 먹지 마세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "우유", why: "우유의 지방이 베타카로틴 흡수를 높입니다" },
      { name: "두유", why: "두유와 함께 스프로 만들면 포만감이 커집니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·혈당 조절", why: "당도가 있어 양을 조절하고 혈당을 확인하며 드세요" }
    ],
    dishes: [
      { name: "단호박 찜", tip: "껍질째 쪄서 단맛을 그대로 즐겨요" },
      { name: "단호박 크림스프", tip: "두유로 부드럽게 만든 크림스프" },
      { name: "단호박 샐러드", tip: "채소와 함께 가볍게 버무려요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "maturepumpkin", name: "늙은호박", en: "Mature Pumpkin", emoji: "🎃", category: "채소", season: "가을·겨울",
    summary: "베타카로틴과 식이섬유가 풍부한 늙은호박",
    per100g: { kcal: 29, carbs: 6.6, protein: 1.1, fat: 0.1, fiber: 1.7 },
    micros: [
      { name: "베타카로틴", amount: "1200", unit: "µg" },
      { name: "비타민 C", amount: "15", unit: "mg" },
      { name: "칼륨", amount: "300", unit: "mg" }
    ],
    tags: ["눈건강", "면역", "장건강"],
    benefits: "베타카로틴과 비타민 C가 풍부해 눈·피부·면역 건강에 도움을 줍니다. 식이섬유와 칼륨이 장 운동과 혈압, 수분 균형에 기여하며 부드러워 소화가 편합니다.",
    cautions: "당도가 있으므로 당뇨병 환자는 양을 조절하세요. 껍질은 단단해 조리 전 잘 다듬고, 호박죽을 만들 때 설탕·떡을 많이 넣으면 열량이 높아지니 주의하세요.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "팥", why: "팥과 함께 호박죽을 끓이면 식이섬유와 단백질을 함께 보충합니다" },
      { name: "두유", why: "두유를 넣으면 고소함과 단백질이 더해집니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "호박죽에 당이 더해지면 혈당이 오를 수 있어 양을 조절하세요" }
    ],
    dishes: [
      { name: "늙은호박죽", tip: "삶아 으깬 호박에 찹쌀을 넣어 끓인 죽" },
      { name: "늙은호박 부침", tip: "삶은 호박을 반죽에 섞어 노릇하게 부쳐요" },
      { name: "늙은호박 조림", tip: "간장 양념으로 밥반찬에 좋게 조려요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "corn", name: "옥수수", en: "Corn", emoji: "🌽", category: "채소", season: "여름·가을",
    summary: "루테인과 식이섬유가 풍부한 알곡 채소",
    per100g: { kcal: 86, carbs: 19.0, protein: 3.2, fat: 1.2, fiber: 2.7 },
    micros: [
      { name: "루테인·제아잔틴", amount: "300", unit: "µg" },
      { name: "식이섬유", amount: "2.7", unit: "g" },
      { name: "비타민 B1", amount: "0.2", unit: "mg" }
    ],
    tags: ["눈건강", "장건강", "피로회복"],
    benefits: "루테인과 제아잔틴이 황반 보호 등 눈 건강에 도움을 주고, 식이섬유가 장 운동과 포만감을 돕습니다. 탄수화물과 단백질, 비타민 B1이 에너지 대사와 피로 회복에 기여합니다.",
    cautions: "당질이 있어 당뇨병 환자는 옥수수 1개를 밥 1/2공기와 바꾸는 식으로 양을 조절하세요. 많이 먹으면 소화 불쾌감이 생길 수 있고, 통조림은 염분을 확인하세요.",
    daily: "하루 1/2~1개(100~150g)",
    goodPairs: [
      { name: "버터", why: "버터의 지방이 루테인 흡수를 높입니다" },
      { name: "달걀", why: "달걀 단백질을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "당질이 많아 밥과 바꿔 먹는 식으로 양을 조절하세요" }
    ],
    dishes: [
      { name: "찐옥수수", tip: "그대로 쪄서 알맹이의 단맛을 살려요" },
      { name: "옥수수 콘치즈", tip: "옥수수와 치즈로 고소한 반찬" },
      { name: "옥수수 버터밥", tip: "옥수수와 버터로 고소한 한 그릇" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "kohlrabi", name: "콜라비", en: "Kohlrabi", emoji: "🥬", category: "채소", season: "봄·가을",
    summary: "비타민 C가 풍부하고 아삭한 구근 채소",
    per100g: { kcal: 27, carbs: 6.2, protein: 1.7, fat: 0.1, fiber: 3.6 },
    micros: [
      { name: "비타민 C", amount: "62", unit: "mg" },
      { name: "칼륨", amount: "350", unit: "mg" },
      { name: "칼슘", amount: "24", unit: "mg" }
    ],
    tags: ["면역", "혈압", "장건강"],
    benefits: "비타민 C가 풍부해 항산화와 면역, 피부 콜라겐 합성에 도움을 줍니다. 식이섬유와 칼륨이 장 건강과 혈압·수분 균형에 기여하며 아삭한 식감으로 생으로도 먹기 좋습니다.",
    cautions: "생으로 많이 먹으면 가스가 찰 수 있고, 껍질은 단단해 벗겨 드시는 것이 좋습니다. 갑상선 질환이 있으면 생으로 대량 섭취하지 말고, 신장 질환자는 칼륨 양을 상의하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "사과", why: "사과와 함께 샐러드로 먹으면 식이섬유가 더해집니다" },
      { name: "레몬", why: "레몬즙이 콜라비의 아삭함과 비타민 C를 살립니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 있어 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "콜라비 샐러드", tip: "얇게 썰어 아삭하게 즐기는 샐러드" },
      { name: "콜라비 피클", tip: "식초물에 절여 아삭한 반찬" },
      { name: "콜라비 볶음", tip: "채 썰어 고소하게 볶는 밥반찬" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "enokimushroom", name: "팽이버섯", en: "Enoki Mushroom", emoji: "🍄", category: "채소", season: "연중",
    summary: "베타글루칸과 식이섬유가 풍부한 가는 버섯",
    per100g: { kcal: 37, carbs: 7.5, protein: 2.7, fat: 0.3, fiber: 2.5 },
    micros: [
      { name: "비타민 D", amount: "8", unit: "µg" },
      { name: "나이아신", amount: "2.5", unit: "mg" },
      { name: "칼륨", amount: "320", unit: "mg" }
    ],
    tags: ["면역", "장건강", "체중관리"],
    benefits: "버섯 특유의 베타글루칸과 식이섬유가 면역과 장 건강에 도움을 줍니다. 비타민 D와 나이아신, 칼륨이 뼈와 대사, 혈압 관리에 기여하며 저열량·고식이섬유로 체중 관리에 좋습니다.",
    cautions: "날로 먹으면 소화가 어렵고 세균 위험이 있으니 반드시 익혀 드세요. 버섯 알레르기나 퓨린 민감성이 있으면 양을 조절하고, 국물 요리에 넣으면 나트륨이 올라가지 않게 간을 조절하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "두부", why: "두부와 함께 국을 끓이면 단백질과 식이섬유를 함께 보충합니다" },
      { name: "대파", why: "대파의 향이 버섯 국물의 둥근 맛을 살립니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 다소 있어 통풍 환자는 국물 섭취를 줄이세요" }
    ],
    dishes: [
      { name: "팽이버섯 국", tip: "맑은 국물에 팽이버섯을 듬뿍 넣어요" },
      { name: "팽이버섯 전", tip: "버섯을 곁들여 부쳐낸 노릇한 전" },
      { name: "팽이버섯 버터구이", tip: "버터에 구워 고소한 버섯 구이" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "kingoystermushroom", name: "새송이버섯", en: "King Oyster Mushroom", emoji: "🍄", category: "채소", season: "연중",
    summary: "쫄깃한 식감과 베타글루칸이 매력인 버섯",
    per100g: { kcal: 32, carbs: 6.2, protein: 2.4, fat: 0.2, fiber: 2.2 },
    micros: [
      { name: "베타글루칸", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "300", unit: "mg" },
      { name: "비타민 B2", amount: "0.2", unit: "mg" }
    ],
    tags: ["면역", "장건강", "체중관리"],
    benefits: "베타글루칸과 식이섬유가 풍부해 면역과 장 건강에 도움을 줍니다. 씹는 식감이 좋고 열량이 낮아 포만감을 주며, 칼륨과 비타민 B2가 혈압과 에너지 대사에 기여합니다.",
    cautions: "버섯 알레르기가 있으면 피하고, 반드시 익혀 드세요. 구울 때 기름과 소금을 많이 쓰면 열량·나트륨이 올라가니 담백하게 조리하세요. 신장 질환자는 칼륨 양을 상의하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "소고기 등심", why: "새송이의 식감과 고기 단백질이 잘 어울립니다" },
      { name: "올리브유", why: "올리브유로 구우면 풍미와 지용성 영양소 흡수가 좋아집니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 있어 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "새송이버섯 구이", tip: "두툼하게 썰어 노릇하게 구워요" },
      { name: "새송이버섯 밥", tip: "버섯과 간장으로 밥솥에 지은 밥" },
      { name: "새송이버섯 볶음", tip: "간장 양념으로 고소하게 볶아요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "oystermushroom", name: "느타리버섯", en: "Oyster Mushroom", emoji: "🍄", category: "채소", season: "연중",
    summary: "부드러운 식감과 베타글루칸이 풍부한 느타리",
    per100g: { kcal: 32, carbs: 5.7, protein: 2.9, fat: 0.4, fiber: 2.3 },
    micros: [
      { name: "베타글루칸", amount: "풍부", unit: "" },
      { name: "비타민 B1", amount: "0.2", unit: "mg" },
      { name: "칼륨", amount: "320", unit: "mg" }
    ],
    tags: ["면역", "장건강", "혈압"],
    benefits: "베타글루칸과 식이섬유가 면역과 장 건강을 돕고, 단백질과 비타민 B1·칼륨이 에너지 대사와 혈압 관리에 기여합니다. 부드러워 국·무침 등 다양한 요리에 어울립니다.",
    cautions: "날로 먹지 말고 충분히 익혀 드세요. 버섯 알레르기 체질은 주의하고, 푸린이 다소 있어 통풍 환자는 국물 섭취를 줄이는 것이 좋습니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "두부", why: "두부와 함께 된장국으로 끓이면 영양 균형이 좋습니다" },
      { name: "부추", why: "부추의 향과 느타리버섯 무침이 잘 어울립니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 다소 있어 통풍 환자는 국물 섭취를 줄이세요" }
    ],
    dishes: [
      { name: "느타리버섯 된장국", tip: "된장 국물에 버섯을 넣어 구수하게" },
      { name: "느타리버섯 무침", tip: "삶은 버섯을 고소하게 무쳐요" },
      { name: "느타리버섯전", tip: "버섯과 쪽파를 넣어 노릇하게 부쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "buttonmushroom", name: "양송이버섯", en: "Button Mushroom", emoji: "🍄", category: "채소", season: "연중",
    summary: "비타민 B2와 단백질이 들어 있는 서양식 버섯",
    per100g: { kcal: 24, carbs: 3.3, protein: 3.1, fat: 0.3, fiber: 1.0 },
    micros: [
      { name: "판토텐산", amount: "1.5", unit: "mg" },
      { name: "셀레늄", amount: "12", unit: "µg" },
      { name: "비타민 B2", amount: "0.4", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "체중관리"],
    benefits: "단백질과 비타민 B2, 판토텐산이 풍부해 에너지 대사와 피로 회복, 피부 건강에 도움을 줍니다. 셀레늄과 베타글루칸이 항산화·면역에 기여하며 저열량이라 체중 관리에 좋습니다.",
    cautions: "버섯 알레르기 체질은 주의하고 반드시 익혀 드세요. 생으로 샐러드에 쓰는 경우는 세척과 위생에 신경 쓰고, 퓨린이 다소 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "달걀", why: "단백질과 비타민 B2를 함께 보충합니다" },
      { name: "올리브유", why: "올리브유에 볶으면 풍미와 지용성 성분 흡수가 좋아집니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 다소 있어 통풍 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "양송이버섯 스테이크", tip: "버터에 구워 고소한 버섯 스테이크" },
      { name: "양송이버섯 크림수프", tip: "우유와 버섯으로 부드럽게 끓여요" },
      { name: "양송이버섯 달걀볶음", tip: "버섯과 달걀을 함께 볶아 부드럽게" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "woodearmushroom", name: "목이버섯", en: "Wood Ear Mushroom", emoji: "🍄", category: "채소", season: "연중",
    summary: "식이섬유와 뮤코다당류가 풍부한 쫄깃한 버섯",
    per100g: { kcal: 25, carbs: 6.0, protein: 1.5, fat: 0.2, fiber: 2.6 },
    micros: [
      { name: "식이섬유", amount: "2.6", unit: "g" },
      { name: "철", amount: "2.0", unit: "mg" },
      { name: "칼슘", amount: "40", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "항산화"],
    benefits: "식이섬유와 뮤코다당류가 풍부해 장 운동과 혈중 콜레스테롤·혈당 관리에 도움을 줍니다. 철분과 칼슘이 보충되고, 쫄깃한 식감으로 적은 양으로도 포만감을 줍니다.",
    cautions: "불에 오래 두면 끈적한 성질로 목이 막히거나 소화가 어려울 수 있어 잘게 썰어 충분히 익혀 드세요. 알레르기 체질은 주의하고, 갑상선 질환이 있으면 대량 섭취를 피하세요.",
    daily: "하루 20~50g(생것 기준)",
    goodPairs: [
      { name: "오이", why: "오이와 함께 초무침으로 먹으면 시원하고 아삭합니다" },
      { name: "달걀", why: "달걀 볶음에 넣으면 식감과 식이섬유를 더합니다" }
    ],
    badPairs: [
      { name: "소화 기능 약화", why: "쫄깃해 소화가 어려울 수 있으니 잘게 썰어 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "목이버섯 초무침", tip: "새콤한 초장에 버섯과 오이를 버무려요" },
      { name: "목이버섯 잡채", tip: "쫄깃한 목이버섯과 채소로 만든 잡채" },
      { name: "목이버섯 달걀볶음", tip: "식감이 살아 있는 달걀 볶음" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "bellflowerroot", name: "도라지", en: "Bellflower Root", emoji: "🌱", category: "채소", season: "봄·가을",
    summary: "사포닌이 풍부한 기관지 보양 뿌리채소",
    per100g: { kcal: 43, carbs: 10.0, protein: 1.0, fat: 0.1, fiber: 3.0 },
    micros: [
      { name: "사포닌", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "300", unit: "mg" },
      { name: "식이섬유", amount: "3.0", unit: "g" }
    ],
    tags: ["면역", "혈당", "항산화"],
    benefits: "사포닌과 식이섬유가 풍부해 가래·기관지 건강과 면역, 혈당·콜레스테롤 관리에 도움을 줍니다. 무침·튀김 등으로 익혀 먹으면 사포닌 흡수가 좋아지고 포만감도 커집니다.",
    cautions: "생뿌리는 껍질과 잔뿌리를 잘 손질하고 쓴맛이 강하면 데쳐서 쓰세요. 사포닌이 위를 자극할 수 있어 위궤양·위염이 있으면 소량부터, 당뇨 약물 복용자는 저혈당에 주의하세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "꿀", why: "꿀에 절여 먹으면 쓴맛을 줄이고 도라지청으로 좋습니다" },
      { name: "대파", why: "대파와 함께 무치면 향과 식이섬유를 보충합니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "사포닌이 혈당을 낮출 수 있어 저혈당에 주의하세요" }
    ],
    dishes: [
      { name: "도라지 무침", tip: "생도라지를 매콤새콤하게 무쳐요" },
      { name: "도라지 튀김", tip: "튀김옷 입혀 바삭하게 부쳐요" },
      { name: "도라지 배숙", tip: "도라지와 배를 끓인 달콤한 차" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "deodeok", name: "더덕", en: "Deodeok", emoji: "🌱", category: "채소", season: "봄·가을",
    summary: "사포닌 향이 진한 산채 뿌리",
    per100g: { kcal: 56, carbs: 12.2, protein: 1.5, fat: 0.2, fiber: 3.5 },
    micros: [
      { name: "사포닌", amount: "풍부", unit: "" },
      { name: "칼슘", amount: "60", unit: "mg" },
      { name: "칼륨", amount: "350", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "항산화"],
    benefits: "사포닌과 아미노산이 풍부해 기력 회복과 면역, 기관지 건강에 도움을 줍니다. 식이섬유와 칼슘·칼륨이 장 건강과 뼈·혈압 관리에 기여하며 향미가 좋아 구이로도 즐길 수 있습니다.",
    cautions: "향과 사포닌이 강해 위가 약하면 양을 줄이고, 껍질을 벗겨 손질할 때 쓴맛이 나므로 데쳐서 드세요. 알레르기 반응이 드물지 않으니 처음에는 소량만 먹어 보세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "고추장", why: "더덕구이에 고추장 양념을 더하면 풍미가 살아납니다" },
      { name: "들기름", why: "들기름에 구우면 향과 지용성 성분 흡수가 좋아집니다" }
    ],
    badPairs: [
      { name: "위염·위궤양", why: "사포닌이 위를 자극할 수 있어 양을 줄이고 익혀 드세요" }
    ],
    dishes: [
      { name: "더덕 구이", tip: "고추장 양념을 발라 구운 향긋한 구이" },
      { name: "더덕 무침", tip: "매콤새콤한 양념으로 아삭하게 무쳐요" },
      { name: "더덕 튀김", tip: "바삭하게 튀긴 더덕으로 아이 반찬에 인기" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "bracken", name: "고사리", en: "Bracken", emoji: "🌿", category: "채소", season: "봄·여름",
    summary: "철분과 식이섬유가 풍부한 봄나물",
    per100g: { kcal: 37, carbs: 6.5, protein: 3.3, fat: 0.4, fiber: 4.0 },
    micros: [
      { name: "철", amount: "3.0", unit: "mg" },
      { name: "식이섬유", amount: "4.0", unit: "g" },
      { name: "칼륨", amount: "350", unit: "mg" }
    ],
    tags: ["장건강", "피로회복", "근육·뼈"],
    benefits: "단백질과 식이섬유, 철분이 풍부해 장 건강과 빈혈 예방, 피로 회복에 도움을 줍니다. 칼륨과 마그네슘이 혈압과 근육 기능에 기여하며, 나물로 먹기 좋습니다.",
    cautions: "생고사리는 아코니틴 등 독성 성분이 있어 반드시 데치거나 삶아 하룻밤 물에 담가 독을 제거한 뒤 드세요. 소화가 약하면 잘게 썰어 드시고, 통풍 환자는 양을 조절하세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "두부", why: "두부와 함께 볶으면 단백질과 철분을 보충합니다" },
      { name: "참기름", why: "참기름에 무치면 고사리 향과 식이섬유가 잘 어울립니다" }
    ],
    badPairs: [
      { name: "생고사리 독성", why: "생고사리는 독성이 있어 반드시 삶아 물에 담가 독을 빼야 합니다" }
    ],
    dishes: [
      { name: "고사리 나물", tip: "삶아 물에 담근 고사리를 간장에 무쳐요" },
      { name: "고사리 된장국", tip: "된장 국물에 고사리를 넣어 구수하게" },
      { name: "고사리 볶음", tip: "채소와 함께 볶아 밥반찬으로 좋아요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "chwinamul", name: "취나물", en: "Aster Scaber", emoji: "🌿", category: "채소", season: "봄·가을",
    summary: "베타카로틴과 칼슘이 풍부한 향긋한 나물",
    per100g: { kcal: 39, carbs: 6.8, protein: 3.1, fat: 0.5, fiber: 3.5 },
    micros: [
      { name: "비타민 A", amount: "400", unit: "µg RAE" },
      { name: "칼슘", amount: "120", unit: "mg" },
      { name: "철", amount: "2.0", unit: "mg" }
    ],
    tags: ["눈건강", "장건강", "면역"],
    benefits: "베타카로틴과 비타민 C, 칼슘·철분이 풍부해 눈·뼈 건강과 빈혈 예방, 면역에 도움을 줍니다. 식이섬유가 장 운동과 포만감을 돕고 향미가 좋아 나물로 즐기기 좋습니다.",
    cautions: "데칠 때 1분 이상 충분히 익혀야 아린맛이 줄고 부드러워집니다. 소화가 약하면 잘게 썰어 드세요. 항응고제 복용 시 비타민 K 섭취량을 일정하게 유지하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "참깨", why: "참깨를 뿌리면 고소함과 칼슘·지용성 비타민 흡수가 좋아집니다" },
      { name: "된장", why: "된장국에 넣으면 칼슘과 식이섬유를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 있어 항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "취나물 밥", tip: "데친 취나물을 넣어 지은 향긋한 밥" },
      { name: "취나물 무침", tip: "고소한 들기름에 무치는 봄나물" },
      { name: "취나물 된장국", tip: "된장 국물에 향긋한 취나물을 넣어요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "shepherdspurse", name: "냉이", en: "Shepherd's Purse", emoji: "🌿", category: "채소", season: "봄",
    summary: "비타민 A·C와 칼슘이 풍부한 봄나물",
    per100g: { kcal: 34, carbs: 5.5, protein: 3.0, fat: 0.4, fiber: 2.8 },
    micros: [
      { name: "비타민 A", amount: "350", unit: "µg RAE" },
      { name: "칼슘", amount: "130", unit: "mg" },
      { name: "비타민 C", amount: "30", unit: "mg" }
    ],
    tags: ["눈건강", "면역", "혈압"],
    benefits: "비타민 A와 C, 칼슘·철분이 풍부해 눈과 뼈 건강, 면역, 빈혈 예방에 도움을 줍니다. 칼륨과 식이섬유가 혈압과 장 건강에 기여하며 독특한 향이 입맛을 돋웁니다.",
    cautions: "뿌리와 흙을 꼼꼼히 씻고 데쳐서 드세요. 냉이의 칼륨이 높아 신장 질환자는 양을 상의하고, 임신 중에는 과량 섭취하지 않는 것이 좋습니다.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "된장", why: "냉이 된장국은 봄철 대표 국으로 영양이 좋습니다" },
      { name: "달걀", why: "냉이 달걀전으로 단백질을 보충합니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 있어 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "냉이 된장국", tip: "봄철 대표 국 — 된장에 냉이 향이 살아요" },
      { name: "냉이 달걀전", tip: "냉이를 달걀물에 부쳐 노릇하게" },
      { name: "냉이 나물", tip: "데친 냉이를 고소하게 무쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "wildchive", name: "달래", en: "Wild Chive", emoji: "🌿", category: "채소", season: "봄",
    summary: "향미 성분이 풍부해 입맛을 돋우는 봄나물",
    per100g: { kcal: 31, carbs: 5.4, protein: 2.5, fat: 0.3, fiber: 2.2 },
    micros: [
      { name: "비타민 C", amount: "40", unit: "mg" },
      { name: "칼슘", amount: "80", unit: "mg" },
      { name: "철", amount: "1.5", unit: "mg" }
    ],
    tags: ["면역", "눈건강", "피로회복"],
    benefits: "비타민 C와 베타카로틴, 칼슘·철분이 들어 있어 면역과 눈 건강, 빈혈 예방에 도움을 줍니다. 알리신 같은 향미 성분이 식욕과 소화를 돕고 봄철 나른함을 달래 줍니다.",
    cautions: "향이 강해 생으로 많이 먹으면 속이 불편할 수 있으니 양을 조절하고, 흙과 뿌리를 꼼꼼히 씻어 드세요. 위염이 있으면 겉절이 양념을 싱겁게 하세요.",
    daily: "하루 20~50g",
    goodPairs: [
      { name: "고추장", why: "달래 겉절이에 고추장 양념을 더하면 항산화를 챙깁니다" },
      { name: "두부", why: "두부와 함께 무치면 단백질과 철분을 보충합니다" }
    ],
    badPairs: [
      { name: "위염·위궤양", why: "향미 성분이 위를 자극할 수 있어 생으로 많이 먹지 마세요" }
    ],
    dishes: [
      { name: "달래 된장무침", tip: "된장 양념에 달래를 버무린 봄 반찬" },
      { name: "달래 달걀부침", tip: "달래의 향과 달걀을 함께 부쳐요" },
      { name: "달래 겉절이", tip: "매콤새콤하게 무쳐 밥에 곁들여요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "mugwort", name: "쑥", en: "Mugwort", emoji: "🌿", category: "채소", season: "봄",
    summary: "비타민 A와 칼슘·철분이 풍부한 봄 쑥",
    per100g: { kcal: 39, carbs: 6.4, protein: 3.5, fat: 0.5, fiber: 3.3 },
    micros: [
      { name: "비타민 A", amount: "450", unit: "µg RAE" },
      { name: "칼슘", amount: "150", unit: "mg" },
      { name: "철", amount: "3.0", unit: "mg" }
    ],
    tags: ["간건강", "눈건강", "장건강"],
    benefits: "비타민 A와 칼슘·철분이 풍부해 눈·뼈 건강과 빈혈 예방에 도움을 줍니다. 식이섬유와 향미 성분이 장 운동과 소화, 간 건강에 기여하고 봄철 쑥국·쑥떡으로 먹기 좋습니다.",
    cautions: "향이 강하고 식이섬유가 많아 과식하면 소화가 불편할 수 있으니 데쳐서 적당량 드세요. 쑥 알레르기나 위장 질환이 있으면 양을 줄이고, 임신 중에는 전문가와 상의하세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "찹쌀", why: "쑥과 찹쌀로 떡을 만들면 쫄깃하고 소화가 편합니다" },
      { name: "된장", why: "쑥 된장국으로 칼슘과 식이섬유를 보충합니다" }
    ],
    badPairs: [
      { name: "위장 질환", why: "향과 섬유질이 강해 위가 약하면 데쳐 양을 줄이세요" }
    ],
    dishes: [
      { name: "쑥 된장국", tip: "향긋한 쑥을 된장 국물에 넣어 끓여요" },
      { name: "쑥 떡", tip: "쑥을 넣어 쫄깃하게 찐 떡" },
      { name: "쑥 달걀말이", tip: "쑥을 다져 달걀말이에 넣어요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "youngradish", name: "열무", en: "Young Radish", emoji: "🥬", category: "채소", season: "봄·여름",
    summary: "수분과 비타민 C가 많아 시원한 여름 채소",
    per100g: { kcal: 16, carbs: 2.9, protein: 1.1, fat: 0.2, fiber: 1.4 },
    micros: [
      { name: "비타민 C", amount: "30", unit: "mg" },
      { name: "칼슘", amount: "70", unit: "mg" },
      { name: "칼륨", amount: "250", unit: "mg" }
    ],
    tags: ["장건강", "면역", "체중관리"],
    benefits: "비타민 C와 칼슘, 식이섬유가 들어 있어 면역과 뼈 건강, 장 운동에 도움을 줍니다. 수분이 많고 열량이 낮아 여름철 수분 보충과 체중 관리에 좋습니다.",
    cautions: "열무 김치는 나트륨이 높아 고혈압 환자는 국물을 적게 드세요. 생으로 많이 먹으면 가스가 찰 수 있고, 잎이 무르기 쉬우니 씻어 바로 드는 것이 좋습니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "된장", why: "열무 된장국으로 시원하게 국물을 챙깁니다" },
      { name: "쪽파", why: "쪽파와 함께 겉절이하면 맛과 영양이 살아납니다" }
    ],
    badPairs: [
      { name: "고혈압·저염 식이", why: "열무 김치는 나트륨이 높아 양과 국물을 조절하세요" }
    ],
    dishes: [
      { name: "열무김치", tip: "여름에 시원하게 담그는 물김치" },
      { name: "열무된장국", tip: "된장 국물에 열무를 넣어 시원하게" },
      { name: "열무비빔밥", tip: "열무김치와 밥을 비벼 먹는 여름 한 그릇" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "springcabbage", name: "봄동", en: "Spring Cabbage", emoji: "🥬", category: "채소", season: "겨울·봄",
    summary: "겨울을 이겨낸 단맛과 비타민 C가 풍부한 봄동",
    per100g: { kcal: 20, carbs: 3.8, protein: 1.5, fat: 0.2, fiber: 1.6 },
    micros: [
      { name: "비타민 C", amount: "35", unit: "mg" },
      { name: "칼슘", amount: "60", unit: "mg" },
      { name: "비타민 K", amount: "60", unit: "µg" }
    ],
    tags: ["면역", "눈건강", "장건강"],
    benefits: "겨울을 이겨낸 봄동은 비타민 C와 베타카로틴, 칼슘이 풍부해 면역과 눈·뼈 건강에 도움을 줍니다. 식이섬유가 장 운동을 돕고 단맛이 있어 겉절이로 먹기 좋습니다.",
    cautions: "겉절이 양념의 염분이 높지 않게 간하고, 고혈압 환자는 국물을 적게 드세요. 생으로 많이 먹으면 소화가 불편할 수 있으니 적당량을 드리세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "멸치", why: "봄동 겉절이에 멸치를 더하면 칼슘과 감칠맛이 좋아집니다" },
      { name: "참기름", why: "참기름이 봄동의 지용성 비타민 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "고혈압·저염 식이", why: "겉절이 양념의 염분을 줄이고 국물은 적게 드세요" }
    ],
    dishes: [
      { name: "봄동 겉절이", tip: "단맛이 있는 봄동을 아삭하게 무쳐요" },
      { name: "봄동 된장국", tip: "봄동을 넣어 구수한 된장국" },
      { name: "봄동 비빔밥", tip: "봄동 겉절이와 밥을 비벼 먹어요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "mallow", name: "아욱", en: "Mallow", emoji: "🌿", category: "채소", season: "봄·가을",
    summary: "칼슘과 점질 성분이 풍부해 국으로 좋은 아욱",
    per100g: { kcal: 30, carbs: 4.8, protein: 2.7, fat: 0.4, fiber: 2.6 },
    micros: [
      { name: "칼슘", amount: "120", unit: "mg" },
      { name: "비타민 A", amount: "300", unit: "µg RAE" },
      { name: "철", amount: "2.0", unit: "mg" }
    ],
    tags: ["근육·뼈", "장건강", "면역"],
    benefits: "칼슘과 철분, 비타민 A가 풍부해 뼈 건강과 빈혈 예방, 눈 건강에 도움을 줍니다. 식이섬유와 점질 성분이 장 운동과 소화를 돕고 부드러워 된장국으로 먹기 좋습니다.",
    cautions: "아욱은 칼륨이 높아 신장 질환이 있으면 양을 상의하세요. 데칠 때 짙은 물이 나오니 너무 오래 삶지 말고, 국을 끓일 때 나트륨을 줄이는 것이 좋습니다.",
    daily: "하루 70~150g",
    goodPairs: [
      { name: "된장", why: "아욱 된장국은 칼슘과 식이섬유를 함께 챙기는 대표 메뉴입니다" },
      { name: "새우", why: "새우를 더하면 단백질과 칼슘이 보충됩니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 높아 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "아욱 된장국", tip: "점질 성분이 살아 있는 구수한 된장국" },
      { name: "아욱 무침", tip: "데친 아욱을 고소하게 무쳐요" },
      { name: "아욱 수제비", tip: "아욱을 넣어 끓인 담백한 수제비" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "swisschard", name: "근대", en: "Swiss Chard", emoji: "🥬", category: "채소", season: "봄·가을",
    summary: "비타민 K와 베타카로틴이 풍부한 잎채소",
    per100g: { kcal: 19, carbs: 3.7, protein: 1.8, fat: 0.2, fiber: 1.6 },
    micros: [
      { name: "비타민 K", amount: "300", unit: "µg" },
      { name: "칼슘", amount: "50", unit: "mg" },
      { name: "비타민 A", amount: "250", unit: "µg RAE" }
    ],
    tags: ["눈건강", "근육·뼈", "항산화"],
    benefits: "비타민 K와 비타민 A, 칼슘이 들어 있어 뼈 건강과 눈 건강에 도움을 줍니다. 식이섬유와 폴리페놀이 장 건강과 항산화에 기여하며 데쳐서 나물·된장국으로 먹기 좋습니다.",
    cautions: "옥살산이 있어 신장 결석 경험이 있으면 데쳐 물을 버리고 드세요. 항응고제 복용자는 비타민 K 섭취량을 일정하게 유지해야 합니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "된장", why: "된장국에 넣으면 칼슘과 비타민 K를 보충합니다" },
      { name: "참깨", why: "참깨를 뿌리면 고소함과 칼슘이 더해집니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 많아 항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "근대 된장국", tip: "근대를 넣어 구수하게 끓인 된장국" },
      { name: "근대 나물", tip: "데쳐서 고소하게 무치는 기본 나물" },
      { name: "근대 달걀말이", tip: "근대를 다져 달걀말이에 넣어요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "dureup", name: "두릅", en: "Fatsia Shoots", emoji: "🌿", category: "채소", season: "봄",
    summary: "사포닌과 향긋함이 살아 있는 봄 산채",
    per100g: { kcal: 28, carbs: 4.7, protein: 2.6, fat: 0.3, fiber: 2.5 },
    micros: [
      { name: "사포닌", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "30", unit: "mg" },
      { name: "칼륨", amount: "300", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "항산화"],
    benefits: "사포닌과 아미노산이 풍부해 기력 회복과 면역, 항산화에 도움을 줍니다. 식이섬유와 비타민 C가 장 건강과 피로 회복에 기여하며 데쳐서 초고추장에 찍어 먹기 좋습니다.",
    cautions: "데치지 않은 생두릅은 아린맛과 독성 성분이 있을 수 있어 반드시 데쳐 드세요. 데칠 때 1분 이내로 하고 찬물에 헹궈야 아삭함이 남습니다. 알레르기 체질은 소량부터 시도하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "고추장", why: "데친 두릅을 초고추장에 찍으면 맛과 항산화를 함께 챙깁니다" },
      { name: "달걀", why: "두릅 달걀전으로 단백질을 보충합니다" }
    ],
    badPairs: [
      { name: "생두릅", why: "생으로 먹으면 아린맛과 위 자극이 있으니 반드시 데쳐 드세요" }
    ],
    dishes: [
      { name: "두릅 숙회", tip: "데쳐서 초고추장에 찍어 먹는 두릅" },
      { name: "두릅 달걀전", tip: "두릅을 달걀물에 부쳐 향긋하게" },
      { name: "두릅 무침", tip: "데친 두릅을 매콤새콤하게 무쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "sweetpotatostem", name: "고구마줄기", en: "Sweet Potato Stems", emoji: "🌿", category: "채소", season: "여름·가을",
    summary: "식이섬유와 칼륨이 풍부한 아삭한 줄기 채소",
    per100g: { kcal: 29, carbs: 5.5, protein: 1.6, fat: 0.4, fiber: 2.1 },
    micros: [
      { name: "비타민 K", amount: "100", unit: "µg" },
      { name: "칼륨", amount: "250", unit: "mg" },
      { name: "철", amount: "1.2", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "면역"],
    benefits: "식이섬유와 칼륨이 풍부해 장 운동과 혈압 관리에 도움을 줍니다. 비타민 A와 철분이 눈·혈액 건강에 기여하며 아삭한 식감으로 나물·볶음으로 먹기 좋습니다.",
    cautions: "껍질의 섬유질이 질겨 소화가 어려울 수 있으니 껍질을 벗기고 잘게 썰어 드세요. 생으로 먹지 말고 충분히 익혀야 하며, 신장 질환자는 칼륨 양을 상의하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "마늘", why: "마늘과 함께 볶으면 향과 면역 성분을 더합니다" },
      { name: "참깨", why: "참깨를 뿌리면 고소함과 칼슘이 더해집니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 있어 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "고구마줄기 볶음", tip: "껍질을 벗겨 마늘과 함께 볶아요" },
      { name: "고구마줄기 나물", tip: "데쳐서 고소하게 무치는 나물" },
      { name: "고구마줄기 된장국", tip: "된장 국물에 줄기를 넣어 구수하게" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  /* ---------------- 과일 (42) ---------------- */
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
    dishes: [
      { name: "사과 샐러드", tip: "껍질째 얇게 썰어 펙틴·폴리페놀 그대로" },
      { name: "사과 돼지고기 조림", tip: "사과 단맛으로 설탕을 줄여요" },
      { name: "사과 차", tip: "껍질째 끓여 향과 폴리페놀을 우려내요" }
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
    dishes: [
      { name: "바나나 오트밀", tip: "오트밀·우유와 함께 칼륨·식이섬유 보충" },
      { name: "바나나 셰이크", tip: "우유·두유와 갈아 운동 후 에너지 보충" },
      { name: "바나나 달걀 팬케이크", tip: "밀가루 없이 바나나+달걀로 간단히" }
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
    dishes: [
      { name: "블루베리 요거트", tip: "그릭요거트와 함께 안토시아닌·단백질" },
      { name: "블루베리 오트밀", tip: "데운 오트밀에 올려 항산화와 식이섬유" },
      { name: "블루베리 샐러드", tip: "신선한 채소 위에 뿌려 부담 없이" }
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
    dishes: [
      { name: "오렌지 주스", tip: "과육째 갈아 비타민 C·식이섬유 보존" },
      { name: "오렌지 샐러드", tip: "얇게 썰어 비타민 C·헤스페리딘" },
      { name: "오렌지 껍질청", tip: "껍질을 잘 씻어 말린 뒤 차로 우려내요" }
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
    dishes: [
      { name: "키위 샐러드", tip: "얇게 썰어 키위낵틴 소화 효소와 비타민 C" },
      { name: "키위 요거트", tip: "그릭요거트에 얹어 단백질·비타민 C" },
      { name: "키위 주스", tip: "생으로 갈아 식후 소화 부담 ↓" }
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
    dishes: [
      { name: "딸기 우유", tip: "생 딸기와 우유(또는 두유)로 칼슘·비타민 C" },
      { name: "딸기 샐러드", tip: "채소 위에 올려 안토시아닌·식이섬유" },
      { name: "딸기 요거트볼", tip: "그릭요거트에 딸기·견과를 토핑" }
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
    dishes: [
      { name: "포도 샐러드", tip: "껍질째 잘 씻어 레스베라트롤 그대로" },
      { name: "포도 화채", tip: "차가운 배·포도로 수분 보충" },
      { name: "포도 닭가슴살 샐러드", tip: "닭가슴살과 함께 단백질·폴리페놀" }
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
    dishes: [
      { name: "수박 화채", tip: "오이·수박으로 수분·칼륨 보충" },
      { name: "수박 주스", tip: "갈아서 리코펜·시트룰린을 그대로" },
      { name: "수박 껍질 무침", tip: "하얀 껍질을 아삭하게 무쳐 식이섬유" }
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
    dishes: [
      { name: "아보카도 토스트", tip: "통곡물 빵에 올려 좋은 지방·식이섬유" },
      { name: "아보카도 달걀 샐러드", tip: "달걀과 으깨 비벼 단백질 보충" },
      { name: "아보카도 과카몰리", tip: "토마토·양파와 섞어 지방·항산화" }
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
    dishes: [
      { name: "레몬 물", tip: "따뜻한 물에 몇 방울, 수분·비타민 C" },
      { name: "레몬 드레싱 샐러드", tip: "올리브유·레몬즙으로 철 흡수 ↑" },
      { name: "레몬청", tip: "껍질째 설탕에 절여 물에 타서 소량" }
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
    dishes: [
      { name: "자몽 샐러드", tip: "생으로 얇게 썰어 비타민 C·수분" },
      { name: "자몽 주스", tip: "약 복용 중이면 상호작용을 먼저 확인해요" },
      { name: "자몽 요거트볼", tip: "그릭요거트에 올려 단백질·비타민 C" }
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
    dishes: [
      { name: "복숭아 화채", tip: "차갑게 썰어 수분·칼륨 보충" },
      { name: "복숭아 요거트 스무디", tip: "요거트와 갈아 식이섬유·단백질" },
      { name: "복숭아 구이", tip: "반으로 썰어 살짝 구워 단맛을 살려요" }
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
    dishes: [
      { name: "배생채", tip: "채 썰어 무쳐 고기와 함께 소화를 도와요" },
      { name: "배 갈비조림", tip: "배를 갈아 넣어 고기를 부드럽게, 설탕은 적게" },
      { name: "배차", tip: "배를 썰어 끓여 목 보습에" }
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
    cautions: "특히 떫은감·덜 익은 감의 탄닌은 공복에 대량 섭취 시 위산과 결합해 딱딱한 ‘위석’을 만들고, 드물게 소장을 막아 장폐색을 일으킬 수 있습니다. 위 수술 이력이나 당뇨(위배출 지연)가 있으면 더 주의하세요. 단감도 공복에 많이 먹지 말고, 당질이 있어 당뇨병 환자는 양을 조절하세요.",
    daily: "하루 1개(약 150~200g)",
    goodPairs: [
      { name: "견과류", why: "단백질·불포화지방을 함께 보충해 혈당 상승을 완만하게 합니다" }
    ],
    badPairs: [
      { name: "공복 대량 섭취·게장", why: "탄닌이 위산·단백질과 결합해 복통·위석(장폐색 위험)이 생길 수 있습니다" }
    ],
    dishes: [
      { name: "단감 샐러드", tip: "얇게 썰어 상추·호두와 함께" },
      { name: "감말랭이", tip: "반건조로 꼬들하게 말려 간식으로" },
      { name: "단감 요거트", tip: "잘게 썰어 요거트에 얹어 식이섬유" }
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
    dishes: [
      { name: "망고 스무디", tip: "요거트·우유와 갈아 비타민 A·C" },
      { name: "망고 살사", tip: "잘게 썰어 채소·닭고기에 곁들임" },
      { name: "망고 새우 샐러드", tip: "새우·채소와 함께 단백질·비타민 C" }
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
    dishes: [
      { name: "체리 요거트", tip: "씨 뺀 체리와 요거트로 안토시아닌·단백질" },
      { name: "체리 샐러드", tip: "시금치·치즈와 곁들여 항산화" },
      { name: "체리 주스", tip: "생 체리를 갈아 비타민 C·칼륨" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "orientalmelon", name: "참외", en: "Korean melon", emoji: "🍈", category: "과일", season: "여름",
    summary: "여름철 대표 과채 — 엽산·비타민 C·칼륨이 많은 수분 가득 과일",
    per100g: { kcal: 32, carbs: 8.2, protein: 0.9, fat: 0.3, fiber: 0.9 },
    micros: [
      { name: "엽산", amount: "132", unit: "µg" },
      { name: "칼륨", amount: "221", unit: "mg" },
      { name: "비타민 C", amount: "10", unit: "mg" }
    ],
    tags: ["피로회복", "혈압", "피부", "면역"],
    benefits: "엽산(132µg)이 과채류 중 많은 편으로 세포 분열과 조혈에 도움을 주고, 칼륨(221mg)과 수분이 이뇨·나트륨 배출과 갈증 해소에 기여합니다. 베타카로틴과 비타민 C는 피부·면역을 돕습니다.",
    cautions: "당분이 있어 당뇨가 있으면 한 번에 많이 먹지 말고 적당량을 나눠 드세요. 수분·칼륨이 많아 신장 질환으로 칼륨을 제한 중이면 양을 조절하세요. 껍질째 잘 씻어 과육 가까이 먹으면 베타카로틴을 더 얻습니다.",
    daily: "하루 1~2개(약 200~300g)",
    goodPairs: [
      { name: "그릭요거트", why: "단백질·칼슘과 함께 수분·칼륨을 보충합니다" },
      { name: "견과", why: "지용성 베타카로틴 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "신장질환(칼륨 제한)", why: "칼륨이 많아 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "참외 샐러드", tip: "껍질째 얇게 썰어 요거트·견과와" },
      { name: "참외 화채", tip: "오이·매실청을 아주 조금 넣어 시원하게" },
      { name: "참외 스무디", tip: "우유·요거트와 갈아 엽산·칼륨 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 농사로"
  },
  {
    id: "plum", name: "자두", en: "Plum", emoji: "🍑", category: "과일", season: "여름",
    summary: "새콤달콤한 여름 과일 — 펙틴·안토시아닌과 칼륨이 있는 과일",
    per100g: { kcal: 26, carbs: 5.3, protein: 0.5, fat: 0.6, fiber: 2.2 },
    micros: [
      { name: "칼륨", amount: "164", unit: "mg" },
      { name: "비타민 C", amount: "5", unit: "mg" },
      { name: "철", amount: "0.2", unit: "mg" }
    ],
    tags: ["장건강", "항산화", "피부", "혈압"],
    benefits: "수용성 식이섬유 펙틴이 변비 완화와 혈중 콜레스테롤 관리에 도움을 주고, 껍질의 안토시아닌·폴리페놀이 항산화 작용에 기여합니다. 칼륨이 나트륨 배출을 돕습니다.",
    cautions: "껍질에 잔류 농약·이물이 있을 수 있어 흐르는 물에 잘 씻고, 당분이 있어 한 번에 많이 먹지 마세요. 덜 익은 자두는 신맛으로 위가 불편할 수 있습니다.",
    daily: "하루 2~4개(약 100~200g)",
    goodPairs: [
      { name: "요거트", why: "유산균·칼슘과 펙틴을 함께 보충합니다" },
      { name: "견과", why: "식이섬유와 좋은 지방을 보충합니다" }
    ],
    badPairs: [
      { name: "위가 약한 사람", why: "덜 익은 자두를 많이 먹으면 속쓰림·복통이 생길 수 있습니다" }
    ],
    dishes: [
      { name: "자두 샐러드", tip: "얇게 썰어 새콤하게 샐러드에" },
      { name: "자두 주스", tip: "씨를 뺀 자두를 갈아 시원하게" },
      { name: "자두 절임", tip: "식초·소량의 꿀에 절여 후식으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "apricot", name: "살구", en: "Apricot", emoji: "🍑", category: "과일", season: "여름",
    summary: "베타카로틴이 풍부한 주황색 과일 — 눈·피부 건강에 도움",
    per100g: { kcal: 48, carbs: 11.1, protein: 1.4, fat: 0.4, fiber: 2.4 },
    micros: [
      { name: "베타카로틴", amount: "1784", unit: "µg" },
      { name: "칼륨", amount: "296", unit: "mg" },
      { name: "비타민 C", amount: "10", unit: "mg" }
    ],
    tags: ["눈건강", "피부", "항산화", "혈압"],
    benefits: "베타카로틴(1,784µg)이 체내에서 비타민 A로 바뀌어 눈 건강과 피부 점막 보호를 돕습니다. 칼륨·식이섬유와 리코펜 등 항산화 성분이 혈관과 노화 관리에 기여합니다.",
    cautions: "씨(핵)에는 아미그달린이 있어 절대 씹어 먹지 말고, 말린 살구는 당분·아황산염이 있어 과량 섭취를 주의하세요. 위가 약하면 생살구를 한 번에 많이 먹지 마세요.",
    daily: "하루 3~5개(약 100~150g)",
    goodPairs: [
      { name: "요거트", why: "지용성 베타카로틴 흡수와 단백질을 보충합니다" },
      { name: "아몬드", why: "견과 지방으로 베타카로틴 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "아황산염 민감자", why: "말린 살구 첨가물로 불편하면 생과로 드세요" }
    ],
    dishes: [
      { name: "살구 요거트볼", tip: "잘게 썰어 그릭요거트에 올려 베타카로틴" },
      { name: "살구 구이", tip: "반으로 썰어 살짝 구워 단맛 ↑" },
      { name: "살구 주스", tip: "씨를 빼고 갈아 비타민 A·칼륨 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "pineapple", name: "파인애플", en: "Pineapple", emoji: "🍍", category: "과일", season: "연중·봄~여름",
    summary: "브로멜라인 소화 효소와 비타민 C가 있는 새콤한 열대 과일",
    per100g: { kcal: 50, carbs: 13.1, protein: 0.5, fat: 0.1, fiber: 1.4 },
    micros: [
      { name: "비타민 C", amount: "47.8", unit: "mg" },
      { name: "망간", amount: "0.93", unit: "mg" },
      { name: "브로멜라인", amount: "풍부", unit: "" }
    ],
    tags: ["피로회복", "면역", "피부", "장건강"],
    benefits: "브로멜라인이라는 단백질 분해 효소가 고기 소화와 식후 부담 완화에 도움을 주고, 비타민 C(47.8mg)가 항산화·콜라겐 합성과 면역에 기여합니다. 망간이 대사와 뼈 형성에 관여합니다.",
    cautions: "산도가 높아 위가 약하거나 입안이 헐었을 때는 많이 먹지 마세요. 브로멜라인이 약물 흡수에 영향을 줄 수 있어 와파린·항생제 복용 중에는 섭취 시간을 두는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "돼지고기·삼겹살", why: "브로멜라인이 고기 소화를 돕고 비타민 C로 균형을 맞춥니다" },
      { name: "요거트", why: "단백질·칼슘과 상큼함을 보완합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "브로멜라인이 약효에 영향을 줄 수 있어 섭취량을 주의하세요" }
    ],
    dishes: [
      { name: "파인애플 샐러드", tip: "얇게 썰어 닭가슴살·채소와 함께" },
      { name: "파인애플 스무디", tip: "요거트와 갈아 비타민 C·단백질" },
      { name: "파인애플 불고기", tip: "고기를 재워 부드럽게, 소스 당은 줄이기" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "fig", name: "무화과", en: "Fig", emoji: "🍐", category: "과일", season: "여름~가을",
    summary: "달콤하고 쫀득한 과일 — 식이섬유와 칼슘·칼륨, 피신 효소",
    per100g: { kcal: 54, carbs: 14.3, protein: 0.6, fat: 0.1, fiber: 1.9 },
    micros: [
      { name: "칼슘", amount: "26", unit: "mg" },
      { name: "칼륨", amount: "170", unit: "mg" },
      { name: "비타민 E", amount: "0.9", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "근육·뼈", "피부"],
    benefits: "펙틴과 식이섬유가 장 운동과 포만감을 돕고, 칼슘(26mg)과 칼륨(170mg)이 뼈·혈압 관리에 기여합니다. 피신 효소와 폴리페놀이 소화와 항산화 작용을 돕습니다.",
    cautions: "당질이 많고 수분이 있어 한 번에 많이 먹으면 묽은 변·설사가 날 수 있습니다. 상처 난 껍질은 피하고 냉장 보관해 좋은 상태로 드세요.",
    daily: "하루 1~3개(약 50~100g)",
    goodPairs: [
      { name: "그릭요거트", why: "단백질·칼슘과 달콤한 식이섬유를 보완합니다" },
      { name: "호두", why: "불포화지방과 함께 항산화·심혈관에 도움을 줍니다" }
    ],
    badPairs: [
      { name: "설사·장염 상태", why: "수분·당질이 많아 장 불편을 키울 수 있습니다" }
    ],
    dishes: [
      { name: "무화과 요거트", tip: "반으로 갈라 요거트에 올려 식이섬유" },
      { name: "무화과 샐러드", tip: "얇게 썰어 채소·치즈와 함께" },
      { name: "무화과 잼", tip: "설탕을 적게 끓여 토스트에 소량" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 농촌진흥청"
  },
  {
    id: "pomegranate", name: "석류", en: "Pomegranate", emoji: "🍎", category: "과일", season: "가을~겨울",
    summary: "붉은 알갱이에 엘라그산·안토시아닌이 풍부한 항산화 과일",
    per100g: { kcal: 77, carbs: 20.7, protein: 0.3, fat: 0.2, fiber: 5.8 },
    micros: [
      { name: "비타민 C", amount: "7.1", unit: "mg" },
      { name: "칼륨", amount: "242", unit: "mg" },
      { name: "폴리페놀", amount: "풍부", unit: "" }
    ],
    tags: ["항산화", "혈압", "피부", "면역"],
    benefits: "엘라그산·푸니칼라진 등 폴리페놀이 강한 항산화 작용을 보여 혈관 내피 기능과 콜레스테롤 관리에 도움을 줄 수 있습니다. 식이섬유(5.8g)와 칼륨이 장 건강과 혈압 관리에 기여합니다.",
    cautions: "당분이 있어 당뇨가 있으면 알갱이 한 줌 정도로 제한하세요. 과즙이 강해 약물 대사에 영향을 줄 수 있으니 복용 중인 약이 있으면 전문가와 상의하고, 껍질·흰 속은 떫어 소화가 불편할 수 있습니다.",
    daily: "하루 알갱이 한 줌(약 100g)",
    goodPairs: [
      { name: "요거트", why: "유산균·단백질과 폴리페놀을 함께 보충합니다" },
      { name: "견과", why: "불포화지방으로 항산화 시너지를 냅니다" }
    ],
    badPairs: [
      { name: "혈압약", why: "과즙이 약물 대사에 영향을 줄 수 있어 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "석류 알갱이 샐러드", tip: "알갱이를 채소·치즈 위에 뿌려 항산화" },
      { name: "석류 주스", tip: "생 알갱이를 갈아 거르고 소량씩" },
      { name: "석류 요거트볼", tip: "그릭요거트에 알갱이를 올려" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 일본 식품표준성분표(八訂)"
  },
  {
    id: "melon", name: "멜론", en: "Melon", emoji: "🍈", category: "과일", season: "여름",
    summary: "수분·칼륨·비타민 C가 풍부한 달콤한 여름 과일",
    per100g: { kcal: 34, carbs: 8.2, protein: 0.8, fat: 0.2, fiber: 0.9 },
    micros: [
      { name: "비타민 C", amount: "36.7", unit: "mg" },
      { name: "칼륨", amount: "267", unit: "mg" },
      { name: "베타카로틴", amount: "2020", unit: "µg" }
    ],
    tags: ["피로회복", "혈압", "피부", "면역"],
    benefits: "수분이 약 90%로 많아 갈증 해소와 이뇨 작용을 돕고, 칼륨(267mg)이 나트륨 배출과 혈압 관리에 기여합니다. 베타카로틴과 비타민 C가 피부·면역과 항산화에 도움을 줍니다.",
    cautions: "당분이 있어 당뇨가 있으면 한 번에 반 개 이하로 제한하세요. 차게 오래 두면 배탈이 날 수 있고, 칼륨 제한 신장질환자는 양을 조절해야 합니다.",
    daily: "하루 1/4~1/2개(약 150~250g)",
    goodPairs: [
      { name: "요거트", why: "단백질·칼슘과 수분·칼륨을 보충합니다" },
      { name: "아몬드", why: "지용성 베타카로틴 흡수를 높입니다" }
    ],
    badPairs: [
      { name: "신장질환(칼륨 제한)", why: "칼륨이 있어 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "멜론 샐러드", tip: "잘게 썰어 요거트·민트와 가볍게" },
      { name: "멜론 스무디", tip: "두유·요거트와 갈아 수분·칼륨 보충" },
      { name: "멜론 화채", tip: "수박·참외와 함께 차게" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "maesil", name: "매실", en: "Maesil (green plum)", emoji: "🍏", category: "과일", season: "초여름(5~7월)",
    summary: "신맛의 유기산과 철분이 풍부한 전통 과일 — 생것은 독성 주의",
    per100g: { kcal: 34, carbs: 7.8, protein: 1.1, fat: 1.1, fiber: 2.9 },
    micros: [
      { name: "철", amount: "3.7", unit: "mg" },
      { name: "칼륨", amount: "301", unit: "mg" },
      { name: "비타민 C", amount: "11", unit: "mg" }
    ],
    tags: ["피로회복", "간건강", "장건강", "항산화"],
    benefits: "구연산·사과산 등 유기산이 당질 대사를 돕고 피로 회복과 식욕 증진에 기여합니다. 철분(3.7mg)과 칼슘·마그네슘이 알칼리성 무기질을 보충하고, 펙틴이 장 운동을 돕습니다.",
    cautions: "생매실(특히 씨와 덜 익은 것)에는 아미그달린이 있어 날로 먹거나 씨를 씹어 먹으면 중독 위험이 있습니다. 매실청·매실차는 당분이 많아 물에 타서 소량만 마시고, 위산 과다·궤양이 있으면 피하세요.",
    daily: "매실청 기준 물 1컵에 1~2작은술(생과는 직접 섭취 금지)",
    goodPairs: [
      { name: "생강", why: "매실차에 생강을 곁들여 몸을 따뜻하게 합니다" },
      { name: "요거트", why: "식후 유산균과 함께 부담을 덜어 줍니다" }
    ],
    badPairs: [
      { name: "생매실·매실 씨", why: "아미그달린 독성으로 날로·씨째 먹지 마세요" },
      { name: "위산 과다·궤양", why: "산도가 높아 위 통증을 키울 수 있습니다" }
    ],
    dishes: [
      { name: "매실차", tip: "매실청을 따뜻한 물에 풀어 소량씩" },
      { name: "매실 장아찌", tip: "절인 매실을 간장에 담가 밥반찬으로 소량" },
      { name: "매실 효소청", tip: "설탕에 숙성해 두고 물에 희석, 저당으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 농사로"
  },
  {
    id: "mandarin", name: "감귤", en: "Mandarin", emoji: "🍊", category: "과일", season: "겨울",
    summary: "비타민 C가 풍부하고 껍질째 활용하는 겨울 감귤",
    per100g: { kcal: 40, carbs: 9.9, protein: 0.8, fat: 0.3, fiber: 1.4 },
    micros: [
      { name: "비타민 C", amount: "26", unit: "mg" },
      { name: "베타카로틴", amount: "200", unit: "µg" },
      { name: "칼륨", amount: "150", unit: "mg" }
    ],
    tags: ["면역", "피부", "항산화"],
    benefits: "비타민 C와 베타카로틴, 플라보노이드가 풍부해 면역과 피부 콜라겐 합성, 항산화에 도움을 줍니다. 수용성 식이섬유와 칼륨이 장 건강과 혈압 관리에 기여하며 겨울철 수분과 비타민을 보충합니다.",
    cautions: "산성이 있어 공복에 많이 먹으면 속 쓰림이 생길 수 있고, 당도가 있어 당뇨병 환자는 1~2개로 양을 조절하세요. 껍질에 농약이 남을 수 있으니 껍질째 먹을 때는 깨끗이 씻으세요.",
    daily: "하루 1~2개(100~200g)",
    goodPairs: [
      { name: "요거트", why: "감귤의 비타민 C가 칼슘 흡수와 장 건강을 돕습니다" },
      { name: "아몬드", why: "견과류의 지방과 함께 항산화 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·혈당 조절", why: "당도가 있어 한 번에 많이 먹지 말고 1~2개로 조절하세요" }
    ],
    dishes: [
      { name: "감귤청", tip: "감귤을 꿀에 절여 차·요거트에 활용해요" },
      { name: "감귤 샐러드", tip: "상큼한 드레싱에 감귤과 채소를 버무려요" },
      { name: "감귤 요거트볼", tip: "감귤과 요거트로 가볍게 즐기는 간식" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "hallabong", name: "한라봉", en: "Hallabong", emoji: "🍊", category: "과일", season: "겨울·봄",
    summary: "감귤보다 크고 단맛과 비타민 C가 풍부한 한라봉",
    per100g: { kcal: 47, carbs: 11.5, protein: 0.8, fat: 0.2, fiber: 1.5 },
    micros: [
      { name: "비타민 C", amount: "45", unit: "mg" },
      { name: "칼륨", amount: "180", unit: "mg" },
      { name: "칼슘", amount: "30", unit: "mg" }
    ],
    tags: ["면역", "피부", "혈압"],
    benefits: "비타민 C가 풍부해 면역과 피부 콜라겐 합성, 철분 흡수를 돕습니다. 칼륨과 수용성 식이섬유가 혈압과 장 건강에 기여하고, 풍부한 수분으로 겨울철 건조함을 달래 줍니다.",
    cautions: "당도가 높아 당뇨병 환자는 1/2~1개로 양을 조절하세요. 산성이 있어 위가 약하면 공복에 먹지 말고, 껍질째 먹을 때는 농약 잔류를 씻어내세요.",
    daily: "하루 1/2~1개(100~150g)",
    goodPairs: [
      { name: "요거트", why: "비타민 C가 요거트의 칼슘 흡수를 돕습니다" },
      { name: "아몬드", why: "견과류와 함께 먹으면 혈당 상승이 완만해집니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·혈당 조절", why: "당도가 높아 1/2~1개로 양을 조절하세요" }
    ],
    dishes: [
      { name: "한라봉청", tip: "한라봉을 꿀에 절여 향긋하게 즐겨요" },
      { name: "한라봉 샐러드", tip: "한라봉과 채소를 상큼하게 버무려요" },
      { name: "한라봉 요거트", tip: "한라봉을 올린 새콤한 요거트 한 그릇" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "yuzu", name: "유자", en: "Yuzu", emoji: "🍋", category: "과일", season: "가을·겨울",
    summary: "상큼한 향과 비타민 C가 풍부한 유자",
    per100g: { kcal: 42, carbs: 10.9, protein: 0.7, fat: 0.3, fiber: 3.6 },
    micros: [
      { name: "비타민 C", amount: "40", unit: "mg" },
      { name: "헤스페리딘", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "200", unit: "mg" }
    ],
    tags: ["면역", "항산화", "혈압"],
    benefits: "비타민 C와 헤스페리딘 등 플라보노이드가 풍부해 면역과 항산화, 혈관 건강에 도움을 줍니다. 식이섬유와 칼륨이 장 건강과 혈압 관리에 기여하며 향이 좋아 차·청으로 활용하기 좋습니다.",
    cautions: "신맛이 강해 공복에 많이 먹으면 속 쓰림이 생길 수 있으니 식후에 드세요. 유자청은 설탕·꿀을 많이 넣어 당이 높으니 당뇨병 환자는 양을 조절하고, 껍질은 잘 씻어 사용하세요.",
    daily: "하루 1/2~1개(청은 1~2큰술)",
    goodPairs: [
      { name: "꿀", why: "꿀에 절인 유자청으로 차를 만들어 목을 보호합니다" },
      { name: "생강", why: "생강과 함께 유자차로 끓이면 감기 예방에 좋습니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·혈당 조절", why: "유자청은 당이 높아 한 번에 많이 먹지 마세요" }
    ],
    dishes: [
      { name: "유자청", tip: "유자와 꿀을 절여 차·드레싱으로 활용해요" },
      { name: "유자차", tip: "따뜻한 물에 유자청을 풀어 마시는 차" },
      { name: "유자 샐러드", tip: "유자 드레싱으로 상큼하게 버무려요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "lime", name: "라임", en: "Lime", emoji: "🍋", category: "과일", season: "연중(수입)",
    summary: "상큼한 산미와 비타민 C가 살아 있는 라임",
    per100g: { kcal: 30, carbs: 10.5, protein: 0.7, fat: 0.2, fiber: 2.8 },
    micros: [
      { name: "비타민 C", amount: "29", unit: "mg" },
      { name: "칼륨", amount: "100", unit: "mg" },
      { name: "플라보노이드", amount: "풍부", unit: "" }
    ],
    tags: ["면역", "피부", "항산화"],
    benefits: "비타민 C와 플라보노이드가 풍부해 면역과 항산화, 피부 건강에 도움을 줍니다. 상큼한 산미가 식욕과 소화를 돕고, 음식의 비린내를 줄이며 수분 보충과 피로 회복에 기여합니다.",
    cautions: "신맛이 강해 공복에 많이 먹으면 속 쓰림이 생길 수 있으니 음식과 함께 드세요. 껍질에 농약이 남을 수 있으니 껍질을 쓸 때는 잘 씻고, 치아 법랑질이 약하면 짜서 먹는 양을 줄이세요.",
    daily: "하루 1/2~1개",
    goodPairs: [
      { name: "연어", why: "라임즙이 비린내를 줄이고 비타민 C를 더합니다" },
      { name: "아보카도", why: "라임즙이 아보카도의 갈변을 막아 줍니다" }
    ],
    badPairs: [
      { name: "치아 법랑질 약화", why: "산성이 강해 짜서 많이 마시면 치아가 상할 수 있으니 물과 함께 드세요" }
    ],
    dishes: [
      { name: "라임 에이드", tip: "라임을 짜서 넣은 상큼한 에이드" },
      { name: "라임 피클", tip: "라임을 절여 고기·생선 요리에 곁들여요" },
      { name: "라임 샐러드 드레싱", tip: "라임으로 만드는 상큼한 드레싱" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "jujube", name: "대추", en: "Jujube", emoji: "🫐", category: "과일", season: "가을",
    summary: "비타민 C와 당질이 풍부한 가을 열매",
    per100g: { kcal: 79, carbs: 20.2, protein: 1.2, fat: 0.2, fiber: 1.6 },
    micros: [
      { name: "비타민 C", amount: "70", unit: "mg" },
      { name: "칼륨", amount: "250", unit: "mg" },
      { name: "철", amount: "0.8", unit: "mg" }
    ],
    tags: ["수면·집중", "면역", "피로회복"],
    benefits: "비타민 C와 당질, 철분이 풍부해 피로 회복과 면역에 도움을 줍니다. 전통적으로 진정과 수면에 좋다고 알려져 있으며, 식이섬유와 칼륨이 장 건강과 혈압 관리에 기여합니다.",
    cautions: "당분이 높아 당뇨병 환자는 하루 3~5개로 양을 조절하세요. 씨가 단단해 어린이나 노약자는 씨를 제거하고, 소화가 약하면 많이 먹지 말고 백숙·차로 익혀 드세요.",
    daily: "하루 3~5개(30~50g)",
    goodPairs: [
      { name: "닭가슴살", why: "대추와 함께 백숙·탕으로 끓이면 단맛과 기력 보충에 좋습니다" },
      { name: "현미", why: "현미밥에 대추를 넣으면 단맛과 영양을 더합니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "당분이 높아 하루 3~5개로 양을 조절하세요" }
    ],
    dishes: [
      { name: "대추차", tip: "대추를 끓여 만드는 달콤한 차" },
      { name: "대추밥", tip: "대추를 넣어 지은 달콤한 밥" },
      { name: "대추 꿀절임", tip: "대추를 꿀에 절여 간식으로 먹어요" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "raspberry", name: "라즈베리", en: "Raspberry", emoji: "🫐", category: "과일", season: "여름",
    summary: "안토시아닌과 식이섬유가 풍부한 베리",
    per100g: { kcal: 52, carbs: 11.9, protein: 1.2, fat: 0.7, fiber: 6.5 },
    micros: [
      { name: "식이섬유", amount: "6.5", unit: "g" },
      { name: "비타민 C", amount: "26", unit: "mg" },
      { name: "안토시아닌", amount: "풍부", unit: "" }
    ],
    tags: ["항산화", "장건강", "피부"],
    benefits: "안토시아닌과 폴리페놀이 풍부해 항산화와 피부 건강, 염증 완화에 도움을 줍니다. 식이섬유가 많아 장 건강과 혈당 관리에 기여하고, 비타민 C가 면역을 돕습니다.",
    cautions: "식이섬유가 많아 과식하면 복통·설사가 생길 수 있으니 한 번에 많이 먹지 마세요. 신장 결석 경험이 있으면 옥살산을 고려해 적당량만, 알레르기 체질은 주의하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "그릭요거트", why: "라즈베리의 식이섬유와 요거트 유산균이 장 건강을 돕습니다" },
      { name: "오트밀", why: "오트밀에 라즈베리를 올리면 항산화와 식이섬유를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "신장 결석 경험", why: "옥살산이 있어 신장 결석 경험이 있으면 과량을 피하세요" }
    ],
    dishes: [
      { name: "라즈베리 요거트볼", tip: "라즈베리와 요거트로 가볍게 먹는 간식" },
      { name: "라즈베리 잼", tip: "라즈베리를 졸여 만든 새콤한 잼" },
      { name: "라즈베리 스무디", tip: "라즈베리와 요거트를 갈아 만든 스무디" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "blackberry", name: "블랙베리", en: "Blackberry", emoji: "🫐", category: "과일", season: "여름",
    summary: "안토시아닌과 식이섬유가 풍부한 검은 베리",
    per100g: { kcal: 43, carbs: 9.6, protein: 1.4, fat: 0.5, fiber: 5.3 },
    micros: [
      { name: "식이섬유", amount: "5.3", unit: "g" },
      { name: "비타민 K", amount: "20", unit: "µg" },
      { name: "비타민 C", amount: "21", unit: "mg" }
    ],
    tags: ["항산화", "장건강", "면역"],
    benefits: "안토시아닌과 폴리페놀이 풍부해 항산화와 눈·혈관 건강에 도움을 줍니다. 식이섬유가 장 건강과 포만감에 기여하고, 비타민 C와 K가 면역과 뼈 건강을 돕습니다.",
    cautions: "식이섬유가 많아 과식하면 복통·설사가 생길 수 있고, 항응고제 복용 시 비타민 K 섭취량을 일정하게 유지하세요. 신장 결석 경험이 있으면 적당량만 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "그릭요거트", why: "블랙베리의 식이섬유와 요거트 유산균이 장 건강을 돕습니다" },
      { name: "오트밀", why: "오트밀에 블랙베리를 올리면 항산화를 더합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "비타민 K가 있어 항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "블랙베리 잼", tip: "블랙베리를 졸여 진한 색의 잼을 만들어요" },
      { name: "블랙베리 요거트볼", tip: "블랙베리와 견과를 올린 요거트볼" },
      { name: "블랙베리 스무디", tip: "블랙베리와 우유를 갈아 만든 스무디" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "cranberry", name: "크랜베리", en: "Cranberry", emoji: "🫐", category: "과일", season: "가을·겨울(수입)",
    summary: "요로 건강으로 알려진 새콤한 베리",
    per100g: { kcal: 46, carbs: 12.2, protein: 0.4, fat: 0.1, fiber: 4.6 },
    micros: [
      { name: "프로안토시아니딘", amount: "풍부", unit: "" },
      { name: "비타민 C", amount: "13", unit: "mg" },
      { name: "식이섬유", amount: "4.6", unit: "g" }
    ],
    tags: ["장건강", "항산화", "혈압"],
    benefits: "프로안토시아니딘이 요로 건강과 장내 유해균 억제에 도움을 줄 수 있고, 폴리페놀이 항산화와 혈관 건강에 기여합니다. 식이섬유가 장 건강에 좋고 비타민 C가 면역을 돕습니다.",
    cautions: "건조 크랜베리는 당분이 높으니 당뇨병 환자는 양을 조절하세요. 신장 결석 경험이 있으면 옥살산을 고려해 적당량만, 항응고제 복용자는 와파린과 상호작용 가능성이 있어 전문가와 상의하세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "그릭요거트", why: "크랜베리의 식이섬유와 요거트 유산균이 장 건강을 돕습니다" },
      { name: "오트밀", why: "오트밀에 크랜베리를 올리면 항산화와 식이섬유를 함께 보충합니다" }
    ],
    badPairs: [
      { name: "와파린", why: "상호작용 가능성이 있어 항응고제 복용 시 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "크랜베리 소스", tip: "고기 요리에 곁들이는 새콤한 소스" },
      { name: "크랜베리 오트밀", tip: "크랜베리를 올린 아침 오트밀" },
      { name: "크랜베리 샐러드", tip: "크랜베리와 채소로 만드는 상큼한 샐러드" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "papaya", name: "파파야", en: "Papaya", emoji: "🥭", category: "과일", season: "연중(수입)",
    summary: "파파인 효소와 비타민 C가 풍부한 열대 과일",
    per100g: { kcal: 43, carbs: 10.8, protein: 0.5, fat: 0.3, fiber: 1.7 },
    micros: [
      { name: "비타민 C", amount: "60", unit: "mg" },
      { name: "파파인", amount: "풍부", unit: "" },
      { name: "비타민 A", amount: "47", unit: "µg RAE" }
    ],
    tags: ["장건강", "피부", "면역"],
    benefits: "파파인 효소가 단백질 소화를 돕고, 비타민 C와 베타카로틴이 면역과 피부·눈 건강에 기여합니다. 수분과 식이섬유가 풍부해 변비와 장 건강에 도움을 줍니다.",
    cautions: "덜 익은 파파야는 유질이 있어 임신 중에는 피하는 것이 좋습니다. 씨는 쌉쌀하니 먹지 말고, 라텍스 알레르기가 있으면 교차 반응 가능성이 있어 주의하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "그릭요거트", why: "파파인의 단백질 소화 작용과 요거트 단백질이 잘 어울립니다" },
      { name: "레몬", why: "레몬즙이 파파야의 단맛과 산미를 살립니다" }
    ],
    badPairs: [
      { name: "임신 중", why: "덜 익은 파파야는 피하고 잘 익은 과육만 소량 드세요" }
    ],
    dishes: [
      { name: "파파야 스무디", tip: "파파야와 우유를 갈아 만든 스무디" },
      { name: "파파야 샐러드", tip: "파파야와 채소를 상큼하게 버무려요" },
      { name: "파파야 요거트볼", tip: "파파야를 올린 부드러운 요거트볼" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "dragonfruit", name: "용과", en: "Dragon Fruit", emoji: "🐉", category: "과일", season: "여름·가을(수입)",
    summary: "수분과 식이섬유가 풍부한 열대 과일",
    per100g: { kcal: 60, carbs: 13.0, protein: 1.2, fat: 0.4, fiber: 2.9 },
    micros: [
      { name: "식이섬유", amount: "2.9", unit: "g" },
      { name: "철", amount: "0.7", unit: "mg" },
      { name: "마그네슘", amount: "40", unit: "mg" }
    ],
    tags: ["장건강", "항산화", "면역"],
    benefits: "수분과 식이섬유가 풍부해 변비와 장 건강에 도움을 줍니다. 베타시아닌과 폴리페놀이 항산화에 기여하고, 철분과 마그네슘이 피로 회복과 근육 기능을 돕습니다.",
    cautions: "당질이 있어 당뇨병 환자는 1/2개로 양을 조절하세요. 씨앗은 그대로 먹어도 되며, 과식을 하면 묽은 변이 생길 수 있으니 적당량만 드세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "그릭요거트", why: "용과의 식이섬유와 요거트 유산균이 장 건강을 돕습니다" },
      { name: "라임", why: "라임즙이 용과의 밋밋한 맛을 살려 줍니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "당질이 있어 1/2개로 양을 조절하세요" }
    ],
    dishes: [
      { name: "용과 스무디", tip: "용과와 우유를 갈아 만든 색다른 스무디" },
      { name: "용과 샐러드", tip: "용과와 채소를 시원하게 버무려요" },
      { name: "용과 요거트볼", tip: "용과를 올린 새콤한 요거트볼" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "lychee", name: "리치", en: "Lychee", emoji: "🍒", category: "과일", season: "여름(수입)",
    summary: "비타민 C가 풍부한 향긋한 열대 과일",
    per100g: { kcal: 66, carbs: 16.5, protein: 0.8, fat: 0.4, fiber: 1.3 },
    micros: [
      { name: "비타민 C", amount: "72", unit: "mg" },
      { name: "칼륨", amount: "170", unit: "mg" },
      { name: "구리", amount: "0.15", unit: "mg" }
    ],
    tags: ["면역", "피부", "항산화"],
    benefits: "비타민 C가 풍부해 면역과 피부 콜라겐 합성, 철분 흡수에 도움을 줍니다. 구리와 칼륨이 철분 이용과 혈압 관리에 기여하며 향긋한 단맛으로 생과·음료로 즐기기 좋습니다.",
    cautions: "당도가 높아 당뇨병 환자는 5~6개로 양을 조절하세요. 공복에 많이 먹으면 어지럼증이 생길 수 있다는 보고가 있으니 식후에 먹고, 씨는 삼키지 마세요.",
    daily: "하루 5~10개",
    goodPairs: [
      { name: "그릭요거트", why: "리치의 비타민 C가 요거트의 칼슘 흡수를 돕습니다" },
      { name: "레몬", why: "레몬즙이 리치의 단맛을 깔끔하게 해 줍니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "당도가 높아 한 번에 많이 먹지 말고 5~6개로 조절하세요" }
    ],
    dishes: [
      { name: "리치 샐러드", tip: "리치와 채소를 상큼하게 버무려요" },
      { name: "리치 스무디", tip: "리치를 갈아 만든 달콤한 스무디" },
      { name: "리치 젤리", tip: "리치와 젤라틴으로 만든 쫄깃한 젤리" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "passionfruit", name: "패션프루트", en: "Passion Fruit", emoji: "🥭", category: "과일", season: "연중(수입)",
    summary: "식이섬유와 비타민 C가 풍부한 향긋한 열대 과일",
    per100g: { kcal: 97, carbs: 23.4, protein: 2.2, fat: 0.7, fiber: 10.4 },
    micros: [
      { name: "식이섬유", amount: "10.4", unit: "g" },
      { name: "비타민 C", amount: "30", unit: "mg" },
      { name: "칼륨", amount: "350", unit: "mg" }
    ],
    tags: ["장건강", "눈건강", "면역"],
    benefits: "식이섬유가 매우 풍부해 장 운동과 변비 예방, 혈당·콜레스테롤 관리에 도움을 줍니다. 비타민 C와 베타카로틴이 면역과 눈 건강에 기여하며 향이 좋아 음료·요거트에 잘 어울립니다.",
    cautions: "신맛이 강해 공복에 먹으면 속 쓰림이 생길 수 있으니 식후에 드세요. 씨는 그대로 먹어도 되지만 치아·소화가 약하면 걸러서 즙만 마시고, 당뇨병 환자는 양을 조절하세요.",
    daily: "하루 1~2개",
    goodPairs: [
      { name: "그릭요거트", why: "패션프루트의 식이섬유와 요거트 유산균이 장 건강을 돕습니다" },
      { name: "레몬", why: "레몬즙이 패션프루트의 산미와 향을 살립니다" }
    ],
    badPairs: [
      { name: "위염·속 쓰림", why: "산성이 강해 공복에 먹으면 속 쓰림이 생길 수 있으니 식후에 드세요" }
    ],
    dishes: [
      { name: "패션프루트 주스", tip: "패션프루트를 갈아 만드는 향긋한 주스" },
      { name: "패션프루트 요거트", tip: "패션프루트를 올린 새콤한 요거트" },
      { name: "패션프루트 샐러드 드레싱", tip: "패션프루트로 만든 향긋한 드레싱" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "guava", name: "구아바", en: "Guava", emoji: "🍐", category: "과일", season: "여름·가을(수입)",
    summary: "비타민 C가 매우 풍부한 열대 과일",
    per100g: { kcal: 68, carbs: 14.3, protein: 2.6, fat: 1.0, fiber: 5.4 },
    micros: [
      { name: "비타민 C", amount: "228", unit: "mg" },
      { name: "식이섬유", amount: "5.4", unit: "g" },
      { name: "칼륨", amount: "420", unit: "mg" }
    ],
    tags: ["면역", "피부", "혈압"],
    benefits: "비타민 C가 매우 풍부해 면역과 피부 콜라겐 합성, 항산화에 크게 기여합니다. 식이섬유와 칼륨이 장 건강과 혈압 관리에 도움을 주고, 베타카로틴이 눈 건강을 돕습니다.",
    cautions: "단단한 씨는 치아를 상하게 할 수 있어 잘 씹거나 걸러서 드세요. 당질이 있어 당뇨병 환자는 1/2개로 양을 조절하고, 신장 질환자는 칼륨 양을 상의하세요.",
    daily: "하루 1/2~1개",
    goodPairs: [
      { name: "그릭요거트", why: "구아바의 비타민 C가 요거트의 칼슘 흡수를 돕습니다" },
      { name: "라임", why: "라임즙이 구아바의 단맛과 향을 살립니다" }
    ],
    badPairs: [
      { name: "신장 질환·저칼륨 식이", why: "칼륨이 많아 신장 질환자는 섭취량을 상의하세요" }
    ],
    dishes: [
      { name: "구아바 주스", tip: "구아바를 갈아 만드는 향긋한 주스" },
      { name: "구아바 샐러드", tip: "구아바와 채소를 상큼하게 버무려요" },
      { name: "구아바 잼", tip: "구아바를 졸여 만든 향긋한 잼" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "kumquat", name: "금귤", en: "Kumquat", emoji: "🍊", category: "과일", season: "겨울",
    summary: "껍질째 먹는 작은 감귤 — 비타민 C와 섬유질이 풍부",
    per100g: { kcal: 71, carbs: 15.9, protein: 1.9, fat: 0.9, fiber: 6.5 },
    micros: [
      { name: "비타민 C", amount: "44", unit: "mg" },
      { name: "칼슘", amount: "62", unit: "mg" },
      { name: "식이섬유", amount: "6.5", unit: "g" }
    ],
    tags: ["면역", "장건강", "항산화"],
    benefits: "껍질째 먹어 비타민 C와 식이섬유를 함께 섭취할 수 있어 면역과 장 건강에 도움을 줍니다. 칼슘과 플라보노이드가 뼈 건강과 항산화에 기여하며 상큼한 맛으로 차·청에도 좋습니다.",
    cautions: "신맛이 강해 공복에 많이 먹으면 속 쓰림이 생길 수 있고, 당도가 있어 당뇨병 환자는 5~8개로 양을 조절하세요. 껍질은 흐르는 물에 꼼꼼히 씻어 드세요.",
    daily: "하루 5~8개",
    goodPairs: [
      { name: "꿀", why: "금귤청으로 만들어 차로 마시면 목 보호에 좋습니다" },
      { name: "요거트", why: "금귤을 올리면 비타민 C와 유산균을 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "당도가 있어 한 번에 많이 먹지 말고 5~8개로 조절하세요" }
    ],
    dishes: [
      { name: "금귤 청", tip: "금귤을 꿀에 절여 차로 마셔요" },
      { name: "금귤 샐러드", tip: "금귤을 통째로 썰어 올린 샐러드" },
      { name: "금귤 화채", tip: "금귤과 배를 띄운 시원한 화채" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "quince", name: "모과", en: "Quince", emoji: "🍐", category: "과일", season: "가을",
    summary: "향이 진하고 비타민 C가 들어 있는 가을 과일",
    per100g: { kcal: 57, carbs: 15.3, protein: 0.4, fat: 0.1, fiber: 1.9 },
    micros: [
      { name: "비타민 C", amount: "15", unit: "mg" },
      { name: "식이섬유", amount: "1.9", unit: "g" },
      { name: "폴리페놀", amount: "풍부", unit: "" }
    ],
    tags: ["항산화", "면역", "혈압"],
    benefits: "폴리페놀과 비타민 C가 들어 있어 항산화와 면역에 도움을 줍니다. 식이섬유와 칼륨이 장 건강과 혈압 관리에 기여하고, 향이 좋아 차·청으로 활용하면 기관지 보호에 좋습니다.",
    cautions: "생으로 먹기에는 단단하고 떫으니 익히거나 청·차로 드세요. 씨에는 독성 성분이 있어 씨를 제거하고, 당뇨병 환자는 청에 든 당을 고려해 양을 조절하세요.",
    daily: "하루 1/2개(청은 1~2큰술)",
    goodPairs: [
      { name: "꿀", why: "꿀에 절인 모과청으로 차를 만들어 목을 보호합니다" },
      { name: "생강", why: "생강과 함께 끓이면 감기 예방에 좋습니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·혈당 조절", why: "모과청은 당이 높아 한 번에 많이 먹지 마세요" }
    ],
    dishes: [
      { name: "모과차", tip: "모과를 얇게 썰어 끓인 향긋한 차" },
      { name: "모과청", tip: "모과를 꿀에 절여 차로 마셔요" },
      { name: "모과 조림", tip: "모과를 간장·꿀로 조린 향긋한 반찬" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "koreancherry", name: "앵두", en: "Korean Cherry", emoji: "🍒", category: "과일", season: "초여름(5~6월)",
    summary: "새콤달콤해 초여름에 먹는 작은 열매",
    per100g: { kcal: 47, carbs: 11.2, protein: 0.9, fat: 0.2, fiber: 1.6 },
    micros: [
      { name: "비타민 C", amount: "12", unit: "mg" },
      { name: "칼륨", amount: "200", unit: "mg" },
      { name: "안토시아닌", amount: "풍부", unit: "" }
    ],
    tags: ["피부", "항산화", "면역"],
    benefits: "안토시아닌과 폴리페놀이 항산화와 피부·혈관 건강에 도움을 줍니다. 칼륨과 수분이 수분 균형과 혈압 관리에 기여하고, 새콤달콤한 맛이 식욕과 소화를 돕습니다.",
    cautions: "씨가 단단해 삼키지 않도록 주의하고 어린이는 씨를 빼서 주세요. 신맛이 있어 공복에 많이 먹으면 속 쓰림이 생길 수 있고, 당뇨병 환자는 양을 조절하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "꿀", why: "앵두청으로 만들어 차로 마시면 상큼한 맛을 오래 즐깁니다" },
      { name: "요거트", why: "앵두를 올리면 안토시아닌과 유산균을 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "위염·속 쓰림", why: "신맛이 있어 공복에 많이 먹으면 속 쓰림이 생길 수 있습니다" }
    ],
    dishes: [
      { name: "앵두 화채", tip: "앵두를 띄운 시원한 여름 화채" },
      { name: "앵두청", tip: "앵두를 꿀에 절여 만든 청" },
      { name: "앵두 샐러드", tip: "앵두와 채소를 새콤하게 버무려요" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "durian", name: "두리안", en: "Durian", emoji: "🥭", category: "과일", season: "연중(수입)",
    summary: "향이 강하고 탄수화물과 칼륨이 풍부한 열대 과일",
    per100g: { kcal: 147, carbs: 27.1, protein: 1.5, fat: 5.3, fiber: 3.8 },
    micros: [
      { name: "칼륨", amount: "436", unit: "mg" },
      { name: "비타민 C", amount: "20", unit: "mg" },
      { name: "식이섬유", amount: "3.8", unit: "g" }
    ],
    tags: ["피로회복", "면역", "수면·집중"],
    benefits: "탄수화물과 지방이 풍부해 에너지 보충과 피로 회복에 도움을 줍니다. 칼륨과 비타민 C, 식이섬유가 혈압과 면역, 장 건강에 기여하며 트립토판 함량으로 수면에 좋다고 알려져 있습니다.",
    cautions: "열량과 당분이 높아 과식하면 혈당·체중 관리에 부담이 되니 한 번에 1~2쪽만 드세요. 향이 강해 호불호가 크고, 알레르기 반응이나 함께 술을 마시면 불편함이 생길 수 있어 주의하세요.",
    daily: "하루 1~2쪽(50~100g)",
    goodPairs: [
      { name: "그릭요거트", why: "두리안의 진한 단맛을 요거트로 부드럽게 즐깁니다" },
      { name: "우유", why: "우유와 갈아 스무디로 마시면 포만감이 커집니다" }
    ],
    badPairs: [
      { name: "당뇨·체중관리", why: "열량과 당분이 높아 한 번에 1~2쪽만 드세요" }
    ],
    dishes: [
      { name: "두리안 스무디", tip: "두리안과 우유를 갈아 만든 스무디" },
      { name: "두리안 요거트볼", tip: "두리안을 올린 진한 요거트볼" },
      { name: "두리안 빙수", tip: "우유얼음에 두리안을 올린 빙수" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "coconut", name: "코코넛", en: "Coconut", emoji: "🥥", category: "과일", season: "연중(수입)",
    summary: "포화지방과 식이섬유가 풍부한 열대 과일",
    per100g: { kcal: 354, carbs: 15.2, protein: 3.3, fat: 33.5, fiber: 9.0 },
    micros: [
      { name: "망간", amount: "1.5", unit: "mg" },
      { name: "식이섬유", amount: "9.0", unit: "g" },
      { name: "칼륨", amount: "356", unit: "mg" }
    ],
    tags: ["장건강", "피로회복", "항산화"],
    benefits: "중쇄지방산(MCT)과 식이섬유가 풍부해 에너지 보충과 장 건강, 포만감에 도움을 줍니다. 망간과 칼륨이 뼈 대사와 혈압 관리에 기여하고, 폴리페놀이 항산화에 도움을 줍니다.",
    cautions: "포화지방과 열량이 높아 과식하면 체중과 혈중 콜레스테롤 관리에 부담이 되니 하루 1~2큰술 과육 정도로 조절하세요. 코코넛 알레르기 체질은 주의하고, 코코넛 워터도 당·칼륨을 확인하세요.",
    daily: "하루 과육 20~30g",
    goodPairs: [
      { name: "그릭요거트", why: "코코넛을 올리면 고소함과 식이섬유를 더합니다" },
      { name: "오트밀", why: "오트밀에 코코넛을 넣으면 풍미와 포만감이 커집니다" }
    ],
    badPairs: [
      { name: "고지혈증·체중관리", why: "포화지방이 높아 하루 1~2큰술 과육 정도로 조절하세요" }
    ],
    dishes: [
      { name: "코코넛 밀크", tip: "코코넛 과육과 물을 갈아 만든 음료" },
      { name: "코코넛 요거트볼", tip: "코코넛을 올린 고소한 요거트볼" },
      { name: "코코넛 쿠키", tip: "코코넛 과육을 넣어 구운 고소한 쿠키" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  /* ---------------- 견과·곡류 (31) ---------------- */
  {
    id: "almond", name: "아몬드", en: "Almond", emoji: "🥜", category: "견과·곡류", season: "가을",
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
    dishes: [
      { name: "아몬드 밀크", tip: "불린 아몬드를 갈아 마그네슘·비타민 E" },
      { name: "아몬드 샐러드 토핑", tip: "잘게 부숴 요거트·샐러드에 뿌려" },
      { name: "아몬드 멸치볶음", tip: "멸치와 함께 볶아 칼슘·마그네슘 보충" }
    ],
    source: "USDA FoodData Central(SR28) · 캘리포니아 아몬드 협회"
  },
  {
    id: "walnut", name: "호두", en: "Walnut", emoji: "🥜", category: "견과·곡류", season: "가을",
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
    dishes: [
      { name: "호두 강정", tip: "조청을 적게 묻혀 고소한 견과 간식" },
      { name: "호두 샐러드", tip: "시금치·호두·발사믹으로 ALA·항산화" },
      { name: "호두 잔멸치볶음", tip: "멸치와 함께 볶아 칼슘·오메가3" }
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
    dishes: [
      { name: "오버나이트 오트", tip: "우유·요거트에 불려 아침 대용으로" },
      { name: "오트밀 포리지", tip: "끓여 베타글루칸·포만감 챙기기" },
      { name: "귀리밥", tip: "쌀에 섞어 밥 지어 식이섬유 보충" }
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
    dishes: [
      { name: "현미밥", tip: "물에 불려 지어 식이섬유·마그네슘 보충" },
      { name: "현미영양밥", tip: "렌틸콩·버섯과 함께 단백질 보완" },
      { name: "현미 누룽지", tip: "바삭하게 구워 간식·차로" }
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
    dishes: [
      { name: "검은콩밥", tip: "쌀과 함께 밥 지어 안토시아닌 보충" },
      { name: "검은콩 조림", tip: "오래 조려 쫀득하게, 당은 적게" },
      { name: "검은콩 두유", tip: "불려 갈아 두유처럼 마시기" }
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
    dishes: [
      { name: "병아리콩 샐러드", tip: "삶아 채소·올리브유와 함께" },
      { name: "병아리콩 커리", tip: "채소와 끓여 식물성 단백질 보충" },
      { name: "후무스", tip: "참깨·레몬·올리브유와 갈아 딥으로" }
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
    dishes: [
      { name: "두부부침", tip: "팬에 노릇하게 구워 단백질 그대로" },
      { name: "두부 된장국", tip: "된장·채소와 함께 식물성 단백질" },
      { name: "두부 스테이크", tip: "굽고 마늘·간장 소스로 부담 없이" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('14)"
  },
  {
    id: "chiaseed", name: "치아씨드", en: "Chia Seeds", emoji: "⚫", category: "견과·곡류", season: "연중",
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
    dishes: [
      { name: "치아 푸딩", tip: "우유·두유에 불려 식이섬유·칼슘" },
      { name: "치아 요거트볼", tip: "요거트 위에 뿌려 오메가3 보충" },
      { name: "치아 스무디", tip: "갈아 넣어 ALA·식이섬유" }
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
    dishes: [
      { name: "땅콩조림", tip: "물엿은 적게 볶아 고소한 반찬" },
      { name: "땅콩버터", tip: "살짝 볶아 갈아 무가당으로 만들어요" },
      { name: "땅콩 샐러드", tip: "잘게 부숴 채소에 단백질·비타민 E" }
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
    dishes: [
      { name: "참깨 소금", tip: "볶아 간 참깨+소금 소량으로" },
      { name: "깨강정", tip: "검은깨·참깨로 만든 칼슘 간식" },
      { name: "오이 깨소금 무침", tip: "참깨를 갈아 칼슘·리그난 흡수 ↑" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "adlay", name: "율무", en: "Adlay (Job's tears)", emoji: "🌾", category: "견과·곡류", season: "연중",
    summary: "단백질·지방·비타민 B1과 루테인이 있는 예로부터의 약곡",
    per100g: { kcal: 380, carbs: 67.6, protein: 15.0, fat: 5.3, fiber: 4.7 },
    micros: [
      { name: "마그네슘", amount: "161", unit: "mg" },
      { name: "망간", amount: "4.05", unit: "mg" },
      { name: "비타민 B1", amount: "0.13", unit: "mg" }
    ],
    tags: ["눈건강", "피로회복", "피부", "혈당"],
    benefits: "곡류 중 단백질(15g)과 지방(5.3g)이 많은 편이고, 루테인·제아잔틴이 눈 건강을 돕습니다. 마그네슘(161mg)·망간과 비타민 B군이 탄수화물 대사와 피로 회복, 피부·뼈 건강에 기여합니다.",
    cautions: "자궁 수축 성분이 있어 임신 중에는 섭취를 피하는 것이 안전합니다. 과량 먹으면 복통·설사가 생길 수 있고, 밥에 섞을 때는 물에 충분히 불려요.",
    daily: "하루 20~50g(쌀과 섞어 밥으로)",
    goodPairs: [
      { name: "쌀·보리", why: "섞어 밥 지어 식이섬유·마그네슘을 보충합니다" },
      { name: "버섯", why: "구수한 향과 식물성 단백질을 보완합니다" }
    ],
    badPairs: [
      { name: "임신 중", why: "자궁 수축 성분이 있어 섭취를 피하세요" }
    ],
    dishes: [
      { name: "율무밥", tip: "쌀에 10~20% 섞어 지어 식이섬유·마그네슘" },
      { name: "율무차", tip: "볶아 끓여 구수하게, 카페인 없이" },
      { name: "율무죽", tip: "불려 끓여 소화 편한 아침 대용" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 농사로"
  },
  {
    id: "barley", name: "보리", en: "Barley", emoji: "🌾", category: "견과·곡류", season: "연중(수확 5~6월)",
    summary: "베타글루칸이 풍부한 국민 잡곡 — 식이섬유·혈당 관리에 도움",
    per100g: { kcal: 334, carbs: 73.0, protein: 12.0, fat: 2.3, fiber: 17.9 },
    micros: [
      { name: "칼륨", amount: "452", unit: "mg" },
      { name: "철", amount: "3.6", unit: "mg" },
      { name: "나이아신", amount: "5.5", unit: "mg" }
    ],
    tags: ["장건강", "혈당", "혈압", "체중관리"],
    benefits: "수용성 식이섬유 베타글루칸이 풍부해(식이섬유 17.9g) 혈중 콜레스테롤·혈당 상승을 완만하게 하고 장 운동과 포만감을 돕습니다. 칼륨·철분과 비타민 B군이 혈압·조혈·에너지 대사에 기여합니다.",
    cautions: "글루텐이 있어 셀리악병·밀 알레르기가 있으면 피하세요. 식이섬유가 많아 한 번에 많이 먹으면 가스가 찰 수 있으니 쌀 비율을 조금씩 늘리고, 물을 충분히 드세요.",
    daily: "하루 30~60g(밥에 섞어서)",
    goodPairs: [
      { name: "쌀", why: "쌀과 섞어 소화 부담을 덜고 식이섬유를 보충합니다" },
      { name: "우엉·나물", why: "식이섬유를 함께 나눠 장 건강을 돕습니다" }
    ],
    badPairs: [
      { name: "셀리악병·밀 알레르기", why: "보리 글루텐이 있어 불편할 수 있습니다" }
    ],
    dishes: [
      { name: "보리밥", tip: "쌀에 20~30% 섞어 지어 베타글루칸 보충" },
      { name: "보리 미역국", tip: "보리밥 말아 미역·채소와 함께" },
      { name: "볶은 보리차", tip: "볶아 끓여 카페인 없이 수분 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "redbean", name: "팥", en: "Red bean (adzuki)", emoji: "🫘", category: "견과·곡류", season: "연중(수확 10월)",
    summary: "철·칼륨·식이섬유가 많은 콩류 — 붓기와 변비에 도움",
    per100g: { kcal: 356, carbs: 68.4, protein: 19.3, fat: 0.1, fiber: 12.2 },
    micros: [
      { name: "칼륨", amount: "1180", unit: "mg" },
      { name: "철", amount: "5.6", unit: "mg" },
      { name: "비타민 B1", amount: "0.54", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "피로회복", "체중관리"],
    benefits: "식이섬유(12.2g)와 사포닌이 장 운동과 콜레스테롤·혈당 관리에 도움을 주고, 칼륨(1,180mg)이 나트륨 배출과 부종 완화에 기여합니다. 철분(5.6mg)과 비타민 B1이 조혈과 피로 회복을 돕습니다.",
    cautions: "전분이 많아 밥과 함께 많이 먹으면 열량이 높아집니다. 팥죽·팥빵은 설탕이 많이 들어가므로 간식은 소량, 당뇨가 있으면 조리 시 당을 줄이세요. 불려 익히지 않으면 소화가 힘들고 배탈이 날 수 있습니다.",
    daily: "하루 30~50g(밥·죽으로)",
    goodPairs: [
      { name: "쌀", why: "팥밥으로 보완해 식이섬유·칼륨을 보충합니다" },
      { name: "단호박", why: "단호박과 팥죽, 설탕은 적게 넣어요" }
    ],
    badPairs: [
      { name: "당뇨 환자", why: "팥죽·단팥의 당분이 높아 소량으로 드세요" }
    ],
    dishes: [
      { name: "팥밥", tip: "쌀에 팥을 섞어 지어 식이섬유·철 보충" },
      { name: "팥죽", tip: "불려 푹 끓여 설탕 대신 소량으로" },
      { name: "팥 단호박 찜", tip: "단호박에 팥소를 넣어 간식으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 제철농식품"
  },
  {
    id: "mungbean", name: "녹두", en: "Mung bean", emoji: "🫘", category: "견과·곡류", season: "연중",
    summary: "비타민 B군·엽산·철분과 해독 성분이 있는 녹색 콩",
    per100g: { kcal: 352, carbs: 60.1, protein: 24.5, fat: 1.5, fiber: 22.4 },
    micros: [
      { name: "엽산", amount: "428", unit: "µg" },
      { name: "철", amount: "4.1", unit: "mg" },
      { name: "칼륨", amount: "1420", unit: "mg" }
    ],
    tags: ["피로회복", "간건강", "장건강", "혈압"],
    benefits: "단백질(24.5g)과 식이섬유(22.4g), 엽산(428µg)·철분이 풍부해 조혈·피로 회복과 장 건강에 도움을 줍니다. 칼륨(1,420mg)이 나트륨 배출을 돕고, 전통적으로 해열·해독 식재료로 쓰였습니다.",
    cautions: "녹두빈대떡·녹두죽은 기름·당이 더해지니 적당량만 드세요. 생녹두에는 소화를 방해하는 성분이 있어 반드시 충분히 익혀 먹고, 식이섬유가 많아 한 번에 많이 먹으면 가스가 찹니다.",
    daily: "하루 30~50g(익혀서)",
    goodPairs: [
      { name: "쌀", why: "녹두죽·녹두밥으로 열·당 분해를 보완합니다" },
      { name: "돼지고기", why: "돼지고기와 녹두로 단백질·철을 보충합니다" }
    ],
    badPairs: [
      { name: "생녹두", why: "충분히 익혀야 소화·식중독 위험을 줄일 수 있습니다" }
    ],
    dishes: [
      { name: "녹두죽", tip: "불려 푹 끓여 담백하게, 설탕은 적게" },
      { name: "녹두 빈대떡", tip: "기름은 적게, 채소·고사리를 넣어" },
      { name: "녹두밥", tip: "쌀과 섞어 지어 단백질·엽산 보충" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "pinenut", name: "잣", en: "Pine nut", emoji: "🫘", category: "견과·곡류", season: "가을~겨울",
    summary: "소나무 씨 — 마그네슘·아연·철과 불포화지방이 많은 견과",
    per100g: { kcal: 673, carbs: 13.1, protein: 13.7, fat: 68.4, fiber: 3.7 },
    micros: [
      { name: "마그네슘", amount: "251", unit: "mg" },
      { name: "아연", amount: "6.5", unit: "mg" },
      { name: "철", amount: "5.5", unit: "mg" }
    ],
    tags: ["피로회복", "항산화", "피부", "근육·뼈"],
    benefits: "마그네슘(251mg)·아연(6.5mg)·철분과 비타민 E가 풍부해 에너지 대사·면역·항산화와 뼈 건강에 기여합니다. 리놀레산 등 불포화지방산이 혈관 건강에 도움을 줄 수 있습니다.",
    cautions: "열량이 높아(100g당 673kcal) 하루 한 줌(15~20g)이 적당합니다. 견과 알레르기가 있거나 잘 체하는 사람은 소량부터, 멍든 잣은 곰팡이독 위험이 있으니 버리세요.",
    daily: "하루 15~20g(한 줌)",
    goodPairs: [
      { name: "채소·나물", why: "나물에 고소한 지방과 마그네슘을 보충합니다" },
      { name: "죽·수프", why: "으깬 잣을 넣어 부드럽게, 소화가 편합니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "견과류 알레르기가 있으면 피하세요" }
    ],
    dishes: [
      { name: "잣 두부무침", tip: "갈아서 두부·채소에 무쳐 고소하게" },
      { name: "잣죽", tip: "불려 갈아 죽에 넣어 부드러운 영양식" },
      { name: "잣 샐러드 토핑", tip: "살짝 볶아 채소 위에 뿌려" }
    ],
    source: "USDA FoodData Central · 농촌진흥청 국가표준식품성분 DB"
  },
  {
    id: "cashew", name: "캐슈넛", en: "Cashew", emoji: "🥜", category: "견과·곡류", season: "연중(수확 3~5월)",
    summary: "고소하고 부드러운 견과 — 마그네슘·구리·아연이 풍부",
    per100g: { kcal: 553, carbs: 30.2, protein: 18.2, fat: 43.9, fiber: 3.3 },
    micros: [
      { name: "마그네슘", amount: "292", unit: "mg" },
      { name: "구리", amount: "2.2", unit: "mg" },
      { name: "아연", amount: "5.8", unit: "mg" }
    ],
    tags: ["피로회복", "면역", "근육·뼈", "항산화"],
    benefits: "마그네슘(292mg)과 구리·아연이 에너지 대사와 면역·뼈 건강에 기여하고, 불포화지방산이 심혈관에 도움을 줄 수 있습니다. 단백질과 식이섬유가 포만감을 줍니다.",
    cautions: "열량이 높아 하루 한 줌(약 20g)으로 제한하세요. 견과 알레르기가 있거나 아주 어린아이에게는 통으로 주지 말고, 소금·설탕 코팅 제품은 나트륨·당이 높으니 생·무염을 고르세요.",
    daily: "하루 15~25g",
    goodPairs: [
      { name: "샐러드·요거트", why: "토핑으로 마그네슘·단백질을 보충합니다" },
      { name: "바나나", why: "칼륨·마그네슘을 함께 보충합니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "견과류 알레르기가 있으면 피하세요" }
    ],
    dishes: [
      { name: "캐슈넛 브로콜리 볶음", tip: "살짝 볶은 캐슈넛을 채소와 함께" },
      { name: "캐슈넛 밀크", tip: "불려 갈아 두유처럼 마시기" },
      { name: "캐슈넛 샐러드 토핑", tip: "잘게 부숴 요거트·샐러드에" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "brazilnut", name: "브라질너트", en: "Brazil nut", emoji: "🥜", category: "견과·곡류", season: "연중",
    summary: "셀레늄이 압도적으로 많은 견과 — 하루 1~2알이면 충분",
    per100g: { kcal: 659, carbs: 11.7, protein: 14.3, fat: 67.1, fiber: 7.5 },
    micros: [
      { name: "셀레늄", amount: "1917", unit: "µg" },
      { name: "마그네슘", amount: "376", unit: "mg" },
      { name: "구리", amount: "1.74", unit: "mg" }
    ],
    tags: ["항산화", "면역", "피로회복", "피부"],
    benefits: "셀레늄(100g당 1,917µg)이 항산화 효소 활성과 갑상선 호르몬 대사·면역에 필수적입니다. 마그네슘·구리와 불포화지방이 뼈·혈관 건강에 기여합니다.",
    cautions: "셀레늄이 매우 농축돼 있어 하루 1~2알(5~10g)을 넘기지 마세요. 장기간 과량 섭취하면 셀레늄 중독(탈모·손발 저림·메스꺼움)이 생길 수 있고, 셀레늄 보충제와 겹치지 않게 주의하세요.",
    daily: "하루 1~2알(약 5~10g)",
    goodPairs: [
      { name: "요거트", why: "단백질·칼슘과 함께 간단한 셀레늄을 보충합니다" },
      { name: "과일", why: "과일과 곁들여 포만감·항산화를 챙깁니다" }
    ],
    badPairs: [
      { name: "셀레늄 보충제", why: "중복 섭취로 상한량(400µg/일)을 넘지 않게 주의하세요" }
    ],
    dishes: [
      { name: "브라질너트 스낵", tip: "하루 1~2알만 간단히 씹어 먹기" },
      { name: "브라질너트 요거트 토핑", tip: "잘게 부숴 요거트에 올려 셀레늄 보충" },
      { name: "브라질너트 샐러드 토핑", tip: "살짝 다져 샐러드·채소 위에 올려요" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "sunflowerseed", name: "해바라기씨", en: "Sunflower seed", emoji: "🌻", category: "견과·곡류", season: "가을",
    summary: "비타민 E와 불포화지방이 풍부한 씨앗 간식",
    per100g: { kcal: 584, carbs: 20.0, protein: 20.8, fat: 51.5, fiber: 8.6 },
    micros: [
      { name: "비타민 E", amount: "35.2", unit: "mg" },
      { name: "마그네슘", amount: "325", unit: "mg" },
      { name: "셀레늄", amount: "53", unit: "µg" }
    ],
    tags: ["항산화", "피부", "피로회복", "면역"],
    benefits: "비타민 E(35.2mg)가 세포막을 산화로부터 보호하고 피부·혈관 건강을 돕습니다. 마그네슘·셀레늄과 불포화지방산이 혈압·콜레스테롤 관리와 항산화에 기여합니다.",
    cautions: "열량이 높고 씨 껍질이 거칠어 과량 먹으면 위·장이 불편할 수 있으니 하루 한 줌(20g)이 적당합니다. 염분·설탕으로 볶은 제품은 나트륨·당이 높아 무염·생 것을 고르세요.",
    daily: "하루 15~25g",
    goodPairs: [
      { name: "샐러드", why: "비타민 E·마그네슘을 채소와 함께 보충합니다" },
      { name: "요거트", why: "단백질·칼슘과 불포화지방을 보충합니다" }
    ],
    badPairs: [
      { name: "견과·씨 알레르기", why: "견과·씨 알레르기가 있으면 반드시 피하세요" }
    ],
    dishes: [
      { name: "해바라기씨 오트밀 토핑", tip: "볶아 오트밀·요거트에 뿌려 비타민 E" },
      { name: "해바라기씨 샐러드", tip: "채소·드레싱에 견과처럼 토핑" },
      { name: "해바라기씨 버터", tip: "갈아 무가당 스프레드로" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "whiterice", name: "백미", en: "White Rice", emoji: "🍚", category: "견과·곡류", season: "가을",
    summary: "소화가 잘 되는 대표 탄수화물 — 에너지원 쌀",
    per100g: { kcal: 360, carbs: 79.0, protein: 6.6, fat: 0.8, fiber: 0.5 },
    micros: [
      { name: "탄수화물", amount: "79.0", unit: "g" },
      { name: "비타민 B1", amount: "0.1", unit: "mg" },
      { name: "인", amount: "110", unit: "mg" }
    ],
    tags: ["피로회복", "면역", "혈압"],
    benefits: "소화가 잘 되는 탄수화물 급원으로 뇌와 근육의 에너지원이 됩니다. 단백질과 인·마그네슘이 들어 있어 에너지 대사와 뼈·근육 기능을 돕고, 속이 편해 회복기 식단에 적합합니다.",
    cautions: "정제된 탄수화물이라 혈당을 빠르게 올릴 수 있어 당뇨병 환자는 잡곡을 섞거나 양을 조절하세요. 흰쌀밥만 많이 먹으면 섬유질이 부족하니 채소·단백질과 함께 드세요.",
    daily: "하루 1~2공기(150~300g, 밥 기준)",
    goodPairs: [
      { name: "현미", why: "현미를 섞으면 식이섬유와 비타민이 보충됩니다" },
      { name: "달걀", why: "달걀 단백질을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "당뇨 약물", why: "혈당을 빠르게 올릴 수 있어 잡곡을 섞고 양을 조절하세요" }
    ],
    dishes: [
      { name: "쌀밥", tip: "물만 잘 맞춰 지으면 윤기 있는 밥이 돼요" },
      { name: "누룽지", tip: "밥솥 바닥에 눌은 밥으로 만드는 구수한 누룽지" },
      { name: "쌀죽", tip: "쌀을 불려 부드럽게 끓인 속 편한 쌀죽" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "blackrice", name: "흑미", en: "Black Rice", emoji: "🍚", category: "견과·곡류", season: "가을",
    summary: "안토시아닌이 풍부한 검은 쌀",
    per100g: { kcal: 355, carbs: 75.5, protein: 8.5, fat: 2.5, fiber: 3.5 },
    micros: [
      { name: "안토시아닌", amount: "풍부", unit: "" },
      { name: "식이섬유", amount: "3.5", unit: "g" },
      { name: "철", amount: "1.5", unit: "mg" }
    ],
    tags: ["항산화", "피로회복", "혈압"],
    benefits: "안토시아닌이 풍부해 항산화와 혈관 건강에 도움을 줍니다. 식이섬유와 철분, 마그네슘이 장 건강과 빈혈 예방, 혈압 관리에 기여하며 현미보다 쫄깃해 밥에 섞기 좋습니다.",
    cautions: "껍질이 단단해 소화가 어려울 수 있으니 물에 불리거나 백미와 섞어 드세요. 위장이 약하면 많이 먹지 말고, 혈액응고에 영향이 있을 수 있어 항응고제 복용자는 양을 일정하게 유지하세요.",
    daily: "하루 30~80g(밥에 섞는 양)",
    goodPairs: [
      { name: "백미", why: "백미와 섞으면 소화 부담을 줄이면서 항산화를 챙깁니다" },
      { name: "검은콩", why: "검은콩과 함께 밥을 지으면 항산화와 단백질이 풍부해집니다" }
    ],
    badPairs: [
      { name: "와파린", why: "항응고제 복용자는 섭취량을 일정하게 유지하세요" }
    ],
    dishes: [
      { name: "흑미밥", tip: "백미와 섞어 지은 검은빛 밥" },
      { name: "흑미 주먹밥", tip: "흑미밥을 뭉쳐 만든 한입 주먹밥" },
      { name: "흑미죽", tip: "흑미를 갈아 끓인 부드러운 죽" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "glutinousrice", name: "찹쌀", en: "Glutinous Rice", emoji: "🍚", category: "견과·곡류", season: "가을",
    summary: "쫄깃한 식감이 좋은 끈기 있는 쌀",
    per100g: { kcal: 356, carbs: 78.5, protein: 7.0, fat: 1.0, fiber: 0.6 },
    micros: [
      { name: "탄수화물", amount: "78.5", unit: "g" },
      { name: "인", amount: "100", unit: "mg" },
      { name: "마그네슘", amount: "30", unit: "mg" }
    ],
    tags: ["피로회복", "장건강", "면역"],
    benefits: "에너지원인 탄수화물이 풍부하고 단백질·인·마그네슘이 들어 있어 에너지 대사와 뼈·근육 기능에 기여합니다. 쫄깃한 식감이 포만감을 주고 떡·죽 등 다양한 요리에 쓰입니다.",
    cautions: "소화가 느려 위가 약하거나 소화불량이 있으면 많이 먹지 말고 잘 씹어 드세요. 찹쌀떡·인절미에 당이 많이 들어가므로 당뇨병 환자는 양을 조절하세요.",
    daily: "하루 50~150g",
    goodPairs: [
      { name: "대추", why: "찹쌀과 대추로 떡·죽을 만들면 소화가 편하고 영양이 보충됩니다" },
      { name: "밤", why: "찹쌀과 견과를 함께 먹으면 단백질·탄수화물 균형이 좋습니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·소화 불량", why: "당이 높거나 소화가 어려울 수 있어 양을 조절하고 잘 씹으세요" }
    ],
    dishes: [
      { name: "찹쌀밥", tip: "찹쌀을 불려 쫄깃하게 지은 찹쌀밥" },
      { name: "찹쌀떡", tip: "찹쌀을 쪄서 만드는 쫄깃한 떡" },
      { name: "찹쌀죽", tip: "찹쌀을 갈아 끓인 쫄깃한 죽" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "sorghum", name: "수수", en: "Sorghum", emoji: "🌾", category: "견과·곡류", season: "가을",
    summary: "폴리페놀과 식이섬유가 풍부한 고대 곡물",
    per100g: { kcal: 349, carbs: 72.0, protein: 10.4, fat: 3.1, fiber: 6.0 },
    micros: [
      { name: "식이섬유", amount: "6.0", unit: "g" },
      { name: "마그네슘", amount: "130", unit: "mg" },
      { name: "폴리페놀", amount: "풍부", unit: "" }
    ],
    tags: ["항산화", "혈당", "장건강"],
    benefits: "폴리페놀과 식이섬유가 풍부해 항산화와 장 건강, 혈당 관리에 도움을 줍니다. 마그네슘과 단백질이 근육·신경 기능과 에너지 대사에 기여하며 탄닌 성분이 혈당 상승을 완만하게 합니다.",
    cautions: "탄닌이 있어 과량 먹으면 변비나 소화 불편이 생길 수 있으니 백미와 섞어 적당량 드세요. 철분 흡수를 방해할 수 있어 빈혈이 있으면 보충제와 시간을 두는 것이 좋습니다.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "백미", why: "백미와 섞어 밥을 지으면 소화가 편하고 식이섬유를 보충합니다" },
      { name: "팥", why: "팥과 함께 잡곡밥을 지으면 영양 균형이 좋습니다" }
    ],
    badPairs: [
      { name: "변비·빈혈", why: "탄닌이 철분 흡수를 방해할 수 있어 과량을 피하고 보충제와 시간을 두세요" }
    ],
    dishes: [
      { name: "수수밥", tip: "백미에 수수를 섞어 지은 잡곡밥" },
      { name: "수수부꾸미", tip: "수수 반죽을 부쳐 팥소를 넣은 전병" },
      { name: "수수죽", tip: "수수를 갈아 끓인 고소한 죽" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "foxtailmillet", name: "조", en: "Foxtail Millet", emoji: "🌾", category: "견과·곡류", season: "가을",
    summary: "철분과 식이섬유가 풍부한 작은 알곡",
    per100g: { kcal: 351, carbs: 73.0, protein: 10.5, fat: 3.0, fiber: 6.5 },
    micros: [
      { name: "식이섬유", amount: "6.5", unit: "g" },
      { name: "철", amount: "3.0", unit: "mg" },
      { name: "마그네슘", amount: "120", unit: "mg" }
    ],
    tags: ["장건강", "혈당", "피로회복"],
    benefits: "식이섬유와 철분이 풍부해 장 건강과 빈혈 예방, 혈당 관리에 도움을 줍니다. 단백질과 마그네슘이 에너지 대사와 근육·신경 기능에 기여하며 알칼리성 곡물로 균형 잡힌 밥상에 좋습니다.",
    cautions: "껍질이 있어 소화가 어려울 수 있으니 불려서 백미와 섞어 드세요. 철분 흡수를 방해하는 성분이 있어 빈혈이 있으면 보충제와 시간을 두고, 과식하지 마세요.",
    daily: "하루 30~80g",
    goodPairs: [
      { name: "백미", why: "백미와 섞어 밥을 지으면 소화가 편하고 섬유질을 보충합니다" },
      { name: "당근", why: "당근과 함께 볶으면 베타카로틴과 철분을 챙깁니다" }
    ],
    badPairs: [
      { name: "소화 불량·빈혈", why: "껍질이 소화를 어렵게 하고 철분 흡수를 방해할 수 있어 불려 적당량만 드세요" }
    ],
    dishes: [
      { name: "조밥", tip: "조를 섞어 지은 고소한 잡곡밥" },
      { name: "조죽", tip: "조를 갈아 끓인 부드러운 죽" },
      { name: "조 전병", tip: "조가루 반죽을 얇게 부친 전병" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "buckwheat", name: "메밀", en: "Buckwheat", emoji: "🌾", category: "견과·곡류", season: "가을",
    summary: "루틴과 식이섬유가 풍부한 메밀",
    per100g: { kcal: 343, carbs: 71.5, protein: 13.3, fat: 3.4, fiber: 10.0 },
    micros: [
      { name: "루틴", amount: "풍부", unit: "" },
      { name: "식이섬유", amount: "10.0", unit: "g" },
      { name: "마그네슘", amount: "230", unit: "mg" }
    ],
    tags: ["혈압", "혈당", "항산화"],
    benefits: "루틴이 혈관 건강과 혈압 관리에 도움을 줄 수 있고, 식이섬유가 장 건강과 혈당·콜레스테롤 관리에 기여합니다. 단백질과 마그네슘이 에너지 대사와 근육·신경 기능을 돕습니다.",
    cautions: "메밀 알레르기가 드물게 심한 반응을 일으킬 수 있으니 첫 섭취 시 주의하세요. 소화가 약하면 많이 먹지 말고, 메밀국수의 국물은 나트륨이 높아 적게 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "무", why: "무즙과 함께 메밀국수를 먹으면 소화와 풍미를 돕습니다" },
      { name: "달걀", why: "달걀 단백질을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "메밀 알레르기", why: "심한 알레르기 반응이 날 수 있으니 첫 섭취 시 주의하세요" }
    ],
    dishes: [
      { name: "메밀국수", tip: "삶아서 간장 육수에 즐기는 메밀국수" },
      { name: "메밀전병", tip: "메밀 반죽에 채소를 넣어 부친 전병" },
      { name: "메밀묵", tip: "메밀가루로 쫄깃하게 굳힌 묵" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · USDA FoodData Central"
  },
  {
    id: "quinoa", name: "퀴노아", en: "Quinoa", emoji: "🌾", category: "견과·곡류", season: "연중(수입)",
    summary: "완전 단백질에 가까운 식이섬유 풍부 곡물",
    per100g: { kcal: 368, carbs: 64.2, protein: 14.1, fat: 6.1, fiber: 7.0 },
    micros: [
      { name: "단백질", amount: "14.1", unit: "g" },
      { name: "식이섬유", amount: "7.0", unit: "g" },
      { name: "마그네슘", amount: "197", unit: "mg" }
    ],
    tags: ["근육·뼈", "혈당", "면역"],
    benefits: "필수 아미노산이 균형 잡힌 단백질과 식이섬유가 풍부해 근육 유지와 장 건강, 혈당 관리에 도움을 줍니다. 마그네슘과 철분이 뼈·신경 기능과 피로 회복에 기여하며 글루텐이 없습니다.",
    cautions: "겉면의 사포닌은 쓴맛이 나니 흐르는 물에 잘 씻어 드세요. 소화가 약하면 불려서 익혀 먹고, 퓨린이 다소 있어 통풍 환자는 양을 조절하는 것이 좋습니다.",
    daily: "하루 50~100g(익힌 것 기준 1/2~1컵)",
    goodPairs: [
      { name: "브로콜리", why: "퀴노아의 단백질과 브로콜리의 비타민 C를 함께 챙깁니다" },
      { name: "아보카도", why: "건강한 지방을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 다소 있어 통풍 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "퀴노아밥", tip: "백미에 퀴노아를 섞어 지은 밥" },
      { name: "퀴노아 샐러드", tip: "퀴노아와 채소로 만든 든든한 샐러드" },
      { name: "퀴노아 스프", tip: "퀴노아와 채소를 넣어 끓인 든든한 스프" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "lentil", name: "렌틸콩", en: "Lentil", emoji: "🫘", category: "견과·곡류", season: "연중(수입)",
    summary: "단백질과 철분이 풍부해 수프로 좋은 콩",
    per100g: { kcal: 352, carbs: 63.4, protein: 24.6, fat: 1.1, fiber: 10.7 },
    micros: [
      { name: "단백질", amount: "24.6", unit: "g" },
      { name: "철", amount: "6.5", unit: "mg" },
      { name: "엽산", amount: "479", unit: "µg" }
    ],
    tags: ["혈당", "피로회복", "장건강"],
    benefits: "단백질과 식이섬유가 풍부해 포만감과 혈당 관리, 장 건강에 도움을 줍니다. 철분과 엽산이 빈혈 예방과 세포 분열에 기여하고, 삶아서 수프·밥에 넣기 좋습니다.",
    cautions: "콩류 알레르기가 있으면 피하고, 삶지 않은 렌틸콩은 소화가 어려우니 충분히 익혀 드세요. 퓨린이 있어 통풍 환자는 양을 조절하고, 철분 흡수를 돕기 위해 비타민 C 식품과 함께 드세요.",
    daily: "하루 50~100g(익힌 것 기준 1/2~1컵)",
    goodPairs: [
      { name: "토마토", why: "토마토의 비타민 C가 렌틸콩 철분 흡수를 돕습니다" },
      { name: "양파", why: "양파와 함께 끓이면 수프의 풍미와 영양이 좋아집니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 있어 통풍 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "렌틸콩 수프", tip: "렌틸콩과 채소를 끓인 든든한 수프" },
      { name: "렌틸콩밥", tip: "렌틸콩을 섞어 지은 고소한 밥" },
      { name: "렌틸콩 샐러드", tip: "삶은 렌틸콩과 채소를 버무린 샐러드" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "pea", name: "완두콩", en: "Pea", emoji: "🫘", category: "견과·곡류", season: "봄·여름",
    summary: "식이섬유와 단백질이 풍부한 마른 완두콩",
    per100g: { kcal: 345, carbs: 62.4, protein: 22.0, fat: 2.0, fiber: 12.0 },
    micros: [
      { name: "단백질", amount: "22.0", unit: "g" },
      { name: "식이섬유", amount: "12.0", unit: "g" },
      { name: "철", amount: "4.0", unit: "mg" }
    ],
    tags: ["장건강", "혈당", "근육·뼈"],
    benefits: "마른 완두콩은 단백질과 식이섬유가 풍부해 장 건강과 혈당 관리, 근육 유지에 도움을 줍니다. 철분과 엽산이 빈혈 예방에 기여하고, 포만감이 커 체중 관리 식단에 좋습니다.",
    cautions: "콩류 알레르기가 있으면 피하고, 불리지 않고 삶으면 소화가 어려우니 하룻밤 불려 충분히 익혀 드세요. 퓨린이 있어 통풍 환자는 양을 조절하고, 가스가 차면 천천히 씹어 드세요.",
    daily: "하루 50~100g(익힌 것 기준)",
    goodPairs: [
      { name: "백미", why: "백미와 섞어 밥을 지으면 단백질과 식이섬유를 보충합니다" },
      { name: "당근", why: "당근과 함께 볶으면 색과 영양이 살아납니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "퓨린이 있어 통풍 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "완두콩밥", tip: "불린 완두콩을 섞어 지은 밥" },
      { name: "완두콩 수프", tip: "완두콩을 끓여 만든 됨됨한 수프" },
      { name: "완두콩 조림", tip: "간장·꿀로 조린 밥반찬" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "pistachio", name: "피스타치오", en: "Pistachio", emoji: "🥜", category: "견과·곡류", season: "가을",
    summary: "루테인과 단백질이 풍부한 견과",
    per100g: { kcal: 560, carbs: 27.2, protein: 20.2, fat: 45.3, fiber: 10.3 },
    micros: [
      { name: "루테인·제아잔틴", amount: "1200", unit: "µg" },
      { name: "단백질", amount: "20.2", unit: "g" },
      { name: "칼륨", amount: "1025", unit: "mg" }
    ],
    tags: ["눈건강", "혈압", "항산화"],
    benefits: "루테인과 제아잔틴이 풍부해 황반 보호 등 눈 건강에 도움을 줍니다. 불포화지방산과 단백질, 칼륨이 혈압·콜레스테롤 관리와 근육 유지에 기여하고 폴리페놀이 항산화를 돕습니다.",
    cautions: "열량이 높아 하루 20~30g(약 20~25알)으로 양을 조절하세요. 소금에 절인 제품은 나트륨이 높아 고혈압 환자는 무염 제품을 고르고, 견과 알레르기 체질은 주의하세요.",
    daily: "하루 20~30g",
    goodPairs: [
      { name: "그릭요거트", why: "피스타치오의 단백질과 요거트 유산균을 함께 챙깁니다" },
      { name: "블루베리", why: "베리류의 안토시아닌과 함께 눈 건강을 돕습니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "견과 알레르기가 있으면 피하고 소량부터 확인하세요" }
    ],
    dishes: [
      { name: "피스타치오 볶음", tip: "팬에 살짝 볶아 고소하게 즐겨요" },
      { name: "피스타치오 요거트볼", tip: "피스타치오를 올린 고소한 요거트볼" },
      { name: "피스타치오 쿠키", tip: "피스타치오를 넣어 구운 고소한 쿠키" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "macadamia", name: "마카다미아", en: "Macadamia", emoji: "🥜", category: "견과·곡류", season: "연중(수입)",
    summary: "단일불포화지방이 풍부한 고소한 견과",
    per100g: { kcal: 718, carbs: 13.8, protein: 7.9, fat: 75.8, fiber: 8.6 },
    micros: [
      { name: "단일불포화지방", amount: "풍부", unit: "" },
      { name: "망간", amount: "1.6", unit: "mg" },
      { name: "마그네슘", amount: "130", unit: "mg" }
    ],
    tags: ["혈압", "항산화", "피부"],
    benefits: "단일불포화지방산이 풍부해 혈중 콜레스테롤과 혈압 관리에 도움을 줍니다. 망간과 마그네슘이 뼈 대사와 신경·근육 기능에 기여하고, 비타민 E가 피부와 항산화에 좋습니다.",
    cautions: "열량과 지방이 매우 높아 하루 10~15알(15~20g)로 양을 조절하세요. 견과 알레르기 체질은 주의하고, 강아지에게는 절대 먹이지 마세요(마카다미아 중독).",
    daily: "하루 15~20g",
    goodPairs: [
      { name: "그릭요거트", why: "마카다미아의 고소함과 요거트 유산균을 함께 즐깁니다" },
      { name: "블루베리", why: "베리류의 항산화 성분과 함께 노화 방지에 도움을 줍니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "견과 알레르기가 있으면 피하고 소량부터 확인하세요" }
    ],
    dishes: [
      { name: "마카다미아 구이", tip: "약불에 구워 고소함을 살린 구이" },
      { name: "마카다미아 요거트볼", tip: "마카다미아를 올린 요거트볼" },
      { name: "마카다미아 쿠키", tip: "마카다미아를 넣어 바삭하게 구운 쿠키" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "pecan", name: "피칸", en: "Pecan", emoji: "🥜", category: "견과·곡류", season: "가을",
    summary: "식이섬유와 아연이 풍부한 고소한 견과",
    per100g: { kcal: 691, carbs: 13.9, protein: 9.2, fat: 72.0, fiber: 9.6 },
    micros: [
      { name: "식이섬유", amount: "9.6", unit: "g" },
      { name: "마그네슘", amount: "121", unit: "mg" },
      { name: "아연", amount: "4.5", unit: "mg" }
    ],
    tags: ["혈압", "혈당", "항산화"],
    benefits: "식이섬유와 불포화지방산이 풍부해 혈당·콜레스테롤 관리와 장 건강에 도움을 줍니다. 마그네슘과 아연이 혈압과 면역, 뼈 건강에 기여하고 비타민 E가 항산화에 좋습니다.",
    cautions: "열량이 높아 하루 15~20g(약 5~7알)으로 양을 조절하세요. 견과 알레르기 체질은 주의하고, 보관 중 산패되기 쉬우니 밀폐해 냉장 보관하며 오래된 것은 버리세요.",
    daily: "하루 15~20g",
    goodPairs: [
      { name: "그릭요거트", why: "피칸의 고소함과 요거트 유산균을 함께 즐깁니다" },
      { name: "사과", why: "사과와 견과류의 조합은 식이섬유와 항산화를 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "견과 알레르기", why: "견과 알레르기가 있으면 피하고 소량부터 확인하세요" }
    ],
    dishes: [
      { name: "피칸 볶음", tip: "약불에 볶아 고소함을 살린 피칸" },
      { name: "피칸 타르트", tip: "피칸을 올려 구운 달콤한 타르트" },
      { name: "피칸 요거트볼", tip: "피칸을 올린 고소한 요거트볼" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "chestnut", name: "밤", en: "Chestnut", emoji: "🌰", category: "견과·곡류", season: "가을",
    summary: "포슬한 탄수화물과 비타민 C가 함께 든 알싸한 가을 간식",
    per100g: { kcal: 153, carbs: 33.5, protein: 3.2, fat: 0.7, fiber: 6.0 },
    micros: [
      { name: "비타민 C", amount: "19.4", unit: "mg" },
      { name: "칼륨", amount: "442", unit: "mg" },
      { name: "엽산", amount: "62", unit: "µg" }
    ],
    tags: ["면역", "장건강", "피로회복", "혈압"],
    benefits: "밤은 탄수화물과 식이섬유가 풍부해 에너지 보충과 장 건강에 도움을 줍니다. 비타민 C와 엽산, 칼륨이 면역 기능과 혈압 관리, 피로 회복에 기여하며 알싸한 맛 성분이 소화를 돕습니다.",
    cautions: "생밤은 탄수화물이 많아 많이 먹으면 배가 더부룩할 수 있으니 당뇨병 환자는 한 번에 3~4알로 양을 조절하세요. 견과 알레르기가 있으면 소량부터 확인하고, 반드시 껍질을 벗겨 드세요.",
    daily: "하루 5~8알(50~80g)",
    goodPairs: [
      { name: "찹쌀", why: "찹쌀과 밤을 함께 넣어 밥·떡을 만들면 탄수화물과 단백질 균형이 좋습니다" },
      { name: "대추", why: "밤과 대추를 함께 즐기면 가을 제철 영양과 단맛을 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "당뇨 약물·소화 불량", why: "밤은 탄수화물이 많아 혈당이 오를 수 있으니 양을 조절하고 잘 씹어 드세요" }
    ],
    dishes: [
      { name: "군밤", tip: "에어프라이어에 물을 살짝 뿌려 구운 간식" },
      { name: "밤조림", tip: "설탕·간장에 윤기 나게 조린 밤맛탕" },
      { name: "밤밥", tip: "밤을 썰어 넣어 고소하게 지은 밥" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4('23) · 농식품올바로"
  },
  /* ---------------- 단백질·해산물 (50) ---------------- */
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
    dishes: [
      { name: "달걀찜", tip: "뭉근히 쪄 부드럽고 단백질 그대로" },
      { name: "달걀말이", tip: "채소를 넣어 말아 균형 잡힌 반찬" },
      { name: "반숙 달걀", tip: "6~7분 삶아 노른자 영양과 식감 모두" }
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
    dishes: [
      { name: "닭가슴살 샐러드", tip: "삶아 찢어 채소·드레싱과 함께" },
      { name: "닭가슴살 스테이크", tip: "소금·허브에 재워 팬에 구워요" },
      { name: "닭가슴살 채소죽", tip: "잘게 찢어 죽에 넣어 소화 편하게" }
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
    dishes: [
      { name: "연어구이", tip: "껍질째 굽되 연기는 피하고 살짝만" },
      { name: "연어 포케볼", tip: "현미밥·아보카도·채소와 함께" },
      { name: "연어 스테이크", tip: "팬에 구워 레몬을 곁들여" }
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
    dishes: [
      { name: "고등어구이", tip: "굽거나 에어프라이어로 기름을 빼요" },
      { name: "고등어 무조림", tip: "무와 조려 칼슘·DHA 보충" },
      { name: "고등어 쌈밥", tip: "구운 살을 상추·깻잎에 싸 먹기" }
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
    dishes: [
      { name: "오징어 숙회", tip: "1~2분만 데쳐 단백질·타우린 보존" },
      { name: "오징어볶음", tip: "채소와 볶아 매운 양념은 줄이기" },
      { name: "오징어 무국", tip: "무와 함께 끓여 담백한 국으로" }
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
    dishes: [
      { name: "새우구이", tip: "껍질째 굽거나 데쳐 칼슘·단백질" },
      { name: "새우 채소볶음", tip: "아스파라거스·마늘과 함께 볶기" },
      { name: "새우 달걀찜", tip: "달걀과 함께 쪄 부드러운 단백질 반찬" }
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
    dishes: [
      { name: "멸치볶음", tip: "설탕을 줄여 볶아 칼슘 반찬으로" },
      { name: "멸치 다시마 육수", tip: "무·양파와 끓여 맑은 국물로" },
      { name: "멸치 아몬드 볶음", tip: "견과와 함께 칼슘·마그네슘 보충" }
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
    dishes: [
      { name: "소고기 안심 스테이크", tip: "그릴에 구워 철·아연·단백질 보충" },
      { name: "소고기 장조림", tip: "국물은 싱겁게, 얇게 찢어 반찬으로" },
      { name: "소고기 무국", tip: "무와 끓여 소화 편하고 단백질 보충" }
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
    dishes: [
      { name: "미역국", tip: "소고기·멸치와 끓여 요오드·칼슘" },
      { name: "미역 초무침", tip: "데쳐 식초·오이와 새콤하게" },
      { name: "미역 냉국", tip: "차게 끓여 수분·칼슘 보충" }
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
    dishes: [
      { name: "김밥", tip: "밥 양은 줄이고 채소·달걀로 균형" },
      { name: "김부각", tip: "찹쌀풀 발라 말린 뒤 바삭하게 구워" },
      { name: "김국수", tip: "잘게 부숴 국수에 토핑으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB(김, 말린것) · USDA FoodData Central"
  },
  {
    id: "oyster", name: "굴", en: "Oyster", emoji: "🦪", category: "단백질·해산물", season: "겨울~초봄",
    summary: "아연·철·타우린·비타민 B12가 풍부한 '바다의 우유'",
    per100g: { kcal: 84, carbs: 5.1, protein: 10.5, fat: 2.4, fiber: 0 },
    micros: [
      { name: "아연", amount: "15.9", unit: "mg" },
      { name: "비타민 B12", amount: "28.4", unit: "µg" },
      { name: "타우린", amount: "1006", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "피부", "간건강"],
    benefits: "아연(15.9mg)과 철·비타민 B12가 풍부해 면역 기능과 조혈·피로 회복에 도움을 줍니다. 타우린(1,006mg)이 콜레스테롤 배출과 간 해독·눈 건강에 기여하고, 아르기닌·글리코겐이 활력 보충을 돕습니다.",
    cautions: "노로바이러스 등 식중독 위험이 있어 생굴은 신선한 것을 깨끗이 씻어 신속히 먹고, 면역력이 약한 사람·임산부·노인은 익혀 먹는 것이 안전합니다. 알레르기·통풍(퓨린)이 있으면 과량 섭취를 피하세요.",
    daily: "하루 50~100g(익힌 기준)",
    goodPairs: [
      { name: "레몬", why: "비타민 C가 철분 흡수를 돕습니다" },
      { name: "부추", why: "철·아연과 식이섬유를 보충합니다" }
    ],
    badPairs: [
      { name: "면역저하·임산부", why: "생굴 식중독 위험이 있어 반드시 익혀 드세요" }
    ],
    dishes: [
      { name: "굴밥", tip: "씻은 굴을 밥 위에 올려 익혀 아연·철 보충" },
      { name: "굴무침", tip: "데쳐 식초·채소와 무쳐 부담 없이" },
      { name: "굴 된장찌개", tip: "익혀 먹어 안전하고 단백질·아연 보충" }
    ],
    source: "식약처 식품영양성분 DB · 표준수산물성분표(2023) · 국립수산과학원"
  },
  {
    id: "abalone", name: "전복", en: "Abalone", emoji: "🐚", category: "단백질·해산물", season: "가을~봄",
    summary: "저지방 고단백 — 타우린·철·칼슘과 비타민 B1이 있는 해산물",
    per100g: { kcal: 91, carbs: 5.1, protein: 15.0, fat: 0.7, fiber: 0 },
    micros: [
      { name: "타우린", amount: "1391", unit: "mg" },
      { name: "철", amount: "2.4", unit: "mg" },
      { name: "칼슘", amount: "49", unit: "mg" }
    ],
    tags: ["피로회복", "간건강", "눈건강", "면역"],
    benefits: "단백질(15g)과 타우린(1,391mg)이 풍부해 피로 회복과 간·혈관·눈 건강에 도움을 줍니다. 철분(2.4mg)·칼슘·비타민 B1이 조혈과 뼈·에너지 대사에 기여합니다.",
    cautions: "껍질에 붙은 내장과 검은 막은 깨끗이 손질하고 익혀 드세요. 퓨린·콜레스테롤이 있어 통풍·고지혈증 관리는 적당량, 알레르기가 있으면 피하세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "쌀·죽", why: "전복죽으로 부드럽게 소화가 편합니다" },
      { name: "마늘·버터", why: "향과 함께 구워 단백질 섭취를 돕습니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 과량 섭취를 피하고 적당량만" }
    ],
    dishes: [
      { name: "전복죽", tip: "잘게 썰어 참기름에 볶다가 끓여 소화 편하게" },
      { name: "전복 버터구이", tip: "얇게 썰어 살짝 구워 쫄깃하게" },
      { name: "전복 숙회", tip: "데쳐 초간장에 담가 담백하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "octopus", name: "문어", en: "Octopus", emoji: "🐙", category: "단백질·해산물", season: "가을~겨울",
    summary: "저지방 고단백 — 타우린과 마그네슘·철이 있는 해산물",
    per100g: { kcal: 70, carbs: 0.1, protein: 16.4, fat: 0.7, fiber: 0 },
    micros: [
      { name: "마그네슘", amount: "55", unit: "mg" },
      { name: "철", amount: "0.6", unit: "mg" },
      { name: "칼륨", amount: "290", unit: "mg" }
    ],
    tags: ["피로회복", "근육·뼈", "혈압", "체중관리"],
    benefits: "단백질(16.4g)이 많고 지방이 적어 근육 생성과 체중 관리에 유리합니다. 타우린이 피로 회복과 콜레스테롤·혈압 관리에 기여하고, 마그네슘·철·칼륨이 신경·근육과 조혈에 도움을 줍니다.",
    cautions: "질기므로 잘 삶아 부드럽게 익히고, 큰 문어·내장에는 카드뮴 등 중금속이 축적될 수 있어 과량·자주 먹지 마세요. 콜레스테롤·퓨린이 있어 통풍·고지혈증은 적당량만 드세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "초간장·와사비", why: "담백하게 곁들여 소화·식감을 살립니다" },
      { name: "숙주·부추", why: "채소와 볶아 식이섬유를 보충합니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 과량 섭취를 피하고 적당량만" }
    ],
    dishes: [
      { name: "문어 숙회", tip: "1~2분 데쳐 얇게 썰어 초간장에" },
      { name: "문어 연포탕", tip: "채소·멸치 육수에 끓여 담백하게" },
      { name: "문어볶음", tip: "채소와 볶아 양념은 줄이기" }
    ],
    source: "식약처 식품영양성분 DB · 국립수산과학원"
  },
  {
    id: "manilacl", name: "바지락", en: "Manila clam", emoji: "🐚", category: "단백질·해산물", season: "연중(봄~여름)",
    summary: "비타민 B12·철·타우린과 EPA·DHA가 풍부한 조개",
    per100g: { kcal: 74, carbs: 3.2, protein: 12.3, fat: 0.9, fiber: 0 },
    micros: [
      { name: "비타민 B12", amount: "74", unit: "µg" },
      { name: "철", amount: "2.7", unit: "mg" },
      { name: "타우린", amount: "1052", unit: "mg" }
    ],
    tags: ["간건강", "피로회복", "면역", "혈압"],
    benefits: "비타민 B12(74µg)와 철분(2.7mg)이 조혈과 신경 건강·피로 회복에 기여하고, 타우린(1,052mg)이 간 해독과 콜레스테롤·혈압 관리에 도움을 줍니다. EPA·DHA와 칼슘도 보충됩니다.",
    cautions: "해감을 잘 해 모래·흙을 빼고, 국물은 나트륨이 높아 싱겁게 간을 맞추세요. 패류 알레르기·통풍(퓨린)이 있으면 적당량만, 산지·시기 따라 패독소 우려가 있으니 믿을 만한 곳에서 사고 충분히 익혀 드세요.",
    daily: "하루 50~100g(살 기준)",
    goodPairs: [
      { name: "무·미나리", why: "바지락 무국·미나리탕으로 수분·칼륨을 보충합니다" },
      { name: "청경채", why: "채소와 볶아 철·칼슘을 보충합니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 국물은 적게, 살 위주로 드세요" }
    ],
    dishes: [
      { name: "바지락 미역국", tip: "해감한 바지락과 미역으로 칼슘·철 보충" },
      { name: "바지락 칼국수", tip: "국물은 싱겁게, 채소 듬뿍" },
      { name: "바지락무침", tip: "데쳐 양념을 적게 하여 담백하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "porktenderloin", name: "돼지고기 안심", en: "Pork tenderloin", emoji: "🥩", category: "단백질·해산물", season: "연중",
    summary: "지방이 적고 단백질·비타민 B1이 풍부한 돼지고기 부위",
    per100g: { kcal: 123, carbs: 0, protein: 22.2, fat: 3.1, fiber: 0 },
    micros: [
      { name: "비타민 B1", amount: "0.87", unit: "mg" },
      { name: "아연", amount: "1.9", unit: "mg" },
      { name: "철", amount: "0.78", unit: "mg" }
    ],
    tags: ["피로회복", "근육·뼈", "면역", "수면·집중"],
    benefits: "단백질(22.2g)이 풍부하고 지방이 3.1g으로 적어 근육 생성과 체중 관리에 좋습니다. 비타민 B1(0.87mg)이 탄수화물 대사를 도와 피로 회복에 기여하고, 아연·철·비타민 B12가 면역과 조혈을 돕습니다.",
    cautions: "고기 표면은 충분히 익혀 드세요(중심 온도 71℃ 이상 권장). 포화지방·콜레스테롤이 있으니 국물·소스는 싱겁게, 신장 질환이나 고단백 제한이 있으면 양을 조절하세요.",
    daily: "하루 100~150g(익힌 기준)",
    goodPairs: [
      { name: "마늘·양파", why: "비타민 B1 흡수와 풍미를 높입니다" },
      { name: "파프리카·채소", why: "철 흡수와 식이섬유를 보완합니다" }
    ],
    badPairs: [
      { name: "고단백 식이 제한(신장질환)", why: "단백질 양을 전문가와 상의해 조절하세요" }
    ],
    dishes: [
      { name: "돼지 안심 스테이크", tip: "얇게 썰어 팬에 구워 부드럽게" },
      { name: "돼지 안심 채소말이", tip: "파프리카·버섯을 말아 구이" },
      { name: "돼지 안심 버섯볶음", tip: "버섯·채소와 볶아 담백하게" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "duck", name: "오리고기", en: "Duck meat", emoji: "🦆", category: "단백질·해산물", season: "연중",
    summary: "살코기 기준 단백질·철·나이아신이 풍부한 붉은살",
    per100g: { kcal: 117, carbs: 0, protein: 21.0, fat: 3.1, fiber: 0 },
    micros: [
      { name: "철", amount: "2.6", unit: "mg" },
      { name: "나이아신", amount: "5.2", unit: "mg" },
      { name: "비타민 D", amount: "1.3", unit: "µg" }
    ],
    tags: ["피로회복", "면역", "근육·뼈", "피부"],
    benefits: "살코기는 단백질(21g)이 많고 지방이 3.1g으로 적어 근육·체중 관리에 유리합니다. 철분(2.6mg)과 나이아신·비타민 D가 조혈·에너지 대사와 면역에 기여합니다.",
    cautions: "껍질에는 지방이 많아(껍질 포함 242kcal/100g) 훈제·구이는 나트륨·지방이 높으니 껍질을 일부 떼고 드세요. 충분히 익혀 먹고, 통풍·고지혈증이 있으면 적당량만 드세요.",
    daily: "하루 100~150g(살코기, 익힌 기준)",
    goodPairs: [
      { name: "배·무", why: "오리주물럭에 배·무로 소화·담백함을 보완합니다" },
      { name: "부추·채소", why: "철분 흡수와 식이섬유를 보충합니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 과량 섭취를 피하고 국물은 적게" }
    ],
    dishes: [
      { name: "오리 주물럭", tip: "배·양파를 갈아 넣어 부드럽게, 기름은 빼기" },
      { name: "오리 훈제 샐러드", tip: "얇게 썰어 채소와 곁들여 소스는 적게" },
      { name: "오리 백숙", tip: "채소·마늘과 끓여 기름을 걷어내고" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "soymilk", name: "두유", en: "Soy milk", emoji: "🥛", category: "단백질·해산물", season: "연중",
    summary: "콩을 갈아 만든 식물성 음료 — 단백질·칼슘과 이소플라본",
    per100g: { kcal: 39, carbs: 2.6, protein: 3.2, fat: 1.7, fiber: 0 },
    micros: [
      { name: "칼슘", amount: "111", unit: "mg" },
      { name: "비타민 D", amount: "1.6", unit: "µg" },
      { name: "이소플라본", amount: "풍부", unit: "" }
    ],
    tags: ["근육·뼈", "피부", "혈압", "수면·집중"],
    benefits: "식물성 단백질과 칼슘(111mg)이 뼈·근육 건강에 도움을 주고, 콩 이소플라본이 항산화·여성 건강에 기여합니다. 포화지방이 적고 유당이 없어 우유가 불편한 사람의 대안이 됩니다.",
    cautions: "가공두유는 당분이 더해진 제품이 많아 '무가당'을 고르세요. 콩 알레르기가 있으면 피하고, 갑상선 기능 저하·호르몬 관련 질환으로 약을 먹는 경우 전문가와 상의하세요.",
    daily: "하루 1~2컵(200~400ml)",
    goodPairs: [
      { name: "바나나·견과", why: "스무디로 단백질·칼슘·식이섬유를 보충합니다" },
      { name: "귀리", why: "오트밀에 두유로 베타글루칸·단백질을 함께" }
    ],
    badPairs: [
      { name: "콩 알레르기", why: "대두 단백질 알레르기가 있으면 피하세요" }
    ],
    dishes: [
      { name: "두유 스무디", tip: "바나나·견과와 갈아 칼슘·단백질" },
      { name: "두유 버섯 수프", tip: "우유 대신 두유로 담백하게" },
      { name: "두유 요거트볼", tip: "무가당 두유에 과일·견과를 곁들여" }
    ],
    source: "식약처 식품영양성분 DB · USDA FoodData Central"
  },
  {
    id: "saury", name: "꽁치", en: "Pacific saury", emoji: "🐟", category: "단백질·해산물", season: "가을~겨울",
    summary: "등푸른 생선 — 단백질·DHA·EPA가 풍부한 가을 제철 생선",
    per100g: { kcal: 142, carbs: 0.4, protein: 22.7, fat: 4.7, fiber: 0 },
    micros: [
      { name: "나이아신", amount: "6.4", unit: "mg" },
      { name: "철", amount: "1.7", unit: "mg" },
      { name: "비타민 B2", amount: "0.28", unit: "mg" }
    ],
    tags: ["혈압", "눈건강", "피로회복", "근육·뼈"],
    benefits: "오메가3 지방산(DHA·EPA)이 풍부해 중성지방·혈압 관리와 눈·뇌 건강에 도움을 줍니다. 단백질(22.7g)과 나이아신·철·칼슘이 근육과 피로 회복, 뼈 건강에 기여합니다.",
    cautions: "기름이 많아 구우면 연기가 나니 굽거나 에어프라이어로 기름을 빼세요. 등푸른 생선은 퓨린이 있어 통풍 환자는 국물·과량 섭취를 주의하고, 생선 알레르기가 있으면 피하세요.",
    daily: "하루 70~100g(1토막)",
    goodPairs: [
      { name: "무", why: "꽁치 무조림으로 칼슘 흡수와 담백함을 더합니다" },
      { name: "레몬", why: "비타민 C로 철 흡수와 비린내를 줄입니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 국물·과량 섭취를 주의하세요" }
    ],
    dishes: [
      { name: "꽁치구이", tip: "굽거나 에어프라이어로 기름을 빼고 레몬 곁들임" },
      { name: "꽁치 무조림", tip: "무와 함께 조려 칼슘·DHA 보충" },
      { name: "꽁치 통조림 샐러드", tip: "살을 발라 채소·식초에 무쳐" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "galchi", name: "갈치", en: "Cutlassfish", emoji: "🐟", category: "단백질·해산물", season: "가을·겨울",
    summary: "DHA·EPA와 단백질이 풍부한 가을·겨울 대표 생선",
    per100g: { kcal: 136, carbs: 0, protein: 17.8, fat: 7.4, fiber: 0 },
    micros: [
      { name: "단백질", amount: "17.8", unit: "g" },
      { name: "비타민 D", amount: "5.6", unit: "µg" },
      { name: "칼륨", amount: "320", unit: "mg" }
    ],
    tags: ["근육·뼈", "눈건강", "피부"],
    benefits: "양질의 단백질과 DHA·EPA 등 오메가-3 지방산이 풍부해 근육과 뼈 건강, 두뇌·눈 건강, 혈중 중성지방 관리에 기여합니다. 구이나 조림으로 익혀도 단백질과 지방산이 잘 보존되고, 비타민 D와 칼륨을 함께 보충할 수 있습니다.",
    cautions: "푸린이 있어 통풍이나 고요산혈증이 있으면 조림 국물을 많이 마시지 말고 적당량만 드세요. 생선 알레르기가 있거나 항응고제를 복용하면 고용량 어유와 겹치지 않게 주의하고, 신선한 갈치는 내장을 빨리 제거해 보관하세요.",
    daily: "하루 100~150g(1토막 정도)",
    goodPairs: [
      { name: "무", why: "무의 소화 효소와 칼륨이 비린내를 잡고 소화를 돕습니다" },
      { name: "부추", why: "부추 향이 비린내를 줄이고 면역에 도움을 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물·고푸린 음식", why: "푸린이 있어 통풍 환자는 조림 국물을 많이 먹지 않도록 주의하세요" }
    ],
    dishes: [
      { name: "갈치조림", tip: "무와 고추장 양념으로 비린내 없이 국물까지 맛있게" },
      { name: "갈치구이", tip: "소금 간 후 노릇하게 구워 담백하게 즐겨요" },
      { name: "갈치튀김", tip: "튀김옷 입혀 바삭하게, 아이들 반찬으로 좋아요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "samchi", name: "삼치", en: "Spanish Mackerel", emoji: "🐟", category: "단백질·해산물", season: "가을·겨울",
    summary: "DHA와 비타민 D가 풍부한 고단백 등푸른 생선",
    per100g: { kcal: 153, carbs: 0, protein: 19.5, fat: 8.5, fiber: 0 },
    micros: [
      { name: "단백질", amount: "19.5", unit: "g" },
      { name: "비타민 D", amount: "7.1", unit: "µg" },
      { name: "오메가-3", amount: "1.6", unit: "g" }
    ],
    tags: ["근육·뼈", "눈건강", "혈압"],
    benefits: "고단백·고지방 등푸른 생선으로 DHA·EPA가 혈관과 두뇌·눈 건강을 돕고, 비타민 D가 뼈와 면역에 기여합니다. 단백질 함량이 높아 근육 유지와 포만감에도 좋으며 구이·조림 모두 영양 손실이 적습니다.",
    cautions: "지방이 많아 상하기 쉬우므로 잡은 날 바로 익히거나 냉동 보관하세요. 푸린이 있어 통풍 환자는 양을 줄이고, 날것보다 충분히 익혀 먹는 것이 안전합니다. 고등어 알레르기가 있으면 주의하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "레몬", why: "레몬의 신맛이 비린내를 줄이고 식후 소화를 돕습니다" },
      { name: "무", why: "무 즙이 생선살을 부드럽고 담백하게 해 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 구이 위주로 적당량만 드세요" }
    ],
    dishes: [
      { name: "삼치 소금구이", tip: "겉만 바삭하게 구워 기름기를 살려요" },
      { name: "삼치 무조림", tip: "무와 간장 양념으로 부드럽게 조려요" },
      { name: "삼치 데리야키 구이", tip: "단짠 데리야키 소스로 밥반찬에 딱" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "jogi", name: "조기", en: "Yellow Croaker", emoji: "🐟", category: "단백질·해산물", season: "가을·봄",
    summary: "담백한 살과 부드러운 고소함이 어울리는 조기",
    per100g: { kcal: 108, carbs: 0, protein: 17.6, fat: 3.9, fiber: 0 },
    micros: [
      { name: "단백질", amount: "17.6", unit: "g" },
      { name: "니아신", amount: "3.8", unit: "mg" },
      { name: "인", amount: "220", unit: "mg" }
    ],
    tags: ["근육·뼈", "피부", "눈건강"],
    benefits: "지방이 적고 단백질이 풍부해 부담 없이 근육과 뼈를 보충할 수 있습니다. 니아신과 인이 에너지 대사와 뼈·치아 형성에 기여하고, 조림·구이 모두 담백해 소화 부담이 적습니다.",
    cautions: "알레르기 반응이 드물지 않아 생선 알레르기가 있으면 피하세요. 굴비처럼 소금에 절인 조기는 나트륨이 높아 고혈압 환자는 물에 담가 소금기를 빼고 조리하는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무의 칼륨이 염분 배출을 돕고 비린내를 줄입니다" },
      { name: "부추", why: "부추의 향과 섬유질이 소화와 포만감을 돕습니다" }
    ],
    badPairs: [
      { name: "고혈압 약물·저염 식이", why: "소금에 절인 굴비는 나트륨이 높아 양을 줄이고 물에 담가 염분을 빼세요" }
    ],
    dishes: [
      { name: "조기 소금구이", tip: "소금만 뿌려 담백하게 구워요" },
      { name: "조기 매운탕", tip: "고추장 국물로 칼칼하게 끓여요" },
      { name: "조기 간장조림", tip: "간장·물엿으로 윤기 나게 조려요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "myeongtae", name: "명태", en: "Pollock", emoji: "🐟", category: "단백질·해산물", season: "겨울·봄",
    summary: "살이 부드럽고 지방이 적어 소화가 편한 흰살 생선",
    per100g: { kcal: 73, carbs: 0, protein: 16.6, fat: 0.8, fiber: 0 },
    micros: [
      { name: "단백질", amount: "16.6", unit: "g" },
      { name: "셀레늄", amount: "25", unit: "µg" },
      { name: "비타민 B12", amount: "3.0", unit: "µg" }
    ],
    tags: ["근육·뼈", "체중관리", "피로회복"],
    benefits: "지방이 적고 단백질이 풍부해 체중 관리 중에도 부담이 적고, 셀레늄과 비타민 B12가 항산화와 적혈구 생성·피로 회복을 돕습니다. 살이 부드러워 국물 요리나 찜으로 위가 약한 사람도 먹기 편합니다.",
    cautions: "말린 명태(북어)나 명란젓은 나트륨이 높아 고혈압·신장 질환자는 양을 제한하세요. 생태를 날로 먹으면 기생충 위험이 있으니 충분히 익혀 먹는 것이 안전합니다.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "무", why: "무와 함께 끓이면 국물이 시원하고 소화를 돕습니다" },
      { name: "두부", why: "두부의 식물성 단백질을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "고혈압·신장 질환", why: "북어·명란은 나트륨이 높아 생태 위주로 적당량만 드세요" }
    ],
    dishes: [
      { name: "명태 맑은탕", tip: "무와 대파로 시원하게 끓인 맑은탕" },
      { name: "명태 찜", tip: "고춧가루 양념으로 부드럽게 쪄요" },
      { name: "명태 구이", tip: "버터 향으로 담백한 구이를 즐겨요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "gwangeo", name: "광어", en: "Flatfish", emoji: "🐟", category: "단백질·해산물", season: "연중",
    summary: "쫄깃한 흰살과 낮은 지방, 담백한 맛의 광어",
    per100g: { kcal: 84, carbs: 0, protein: 18.0, fat: 1.3, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.0", unit: "g" },
      { name: "칼륨", amount: "380", unit: "mg" },
      { name: "비타민 B12", amount: "1.5", unit: "µg" }
    ],
    tags: ["근육·뼈", "체중관리", "피부"],
    benefits: "지방이 적고 단백질이 풍부해 근육을 유지하고 체중 관리에 도움이 됩니다. 칼륨이 혈압과 수분 균형을 돕고, 비타민 B12가 적혈구 생성과 피부·점막 건강에 기여합니다.",
    cautions: "날로 먹을 때는 신선도와 위생이 중요하며, 면역력이 약하거나 임신 중이면 익힌 요리를 권합니다. 알레르기 체질은 첫 섭취 시 주의하고, 냉동 광어는 완전히 해동 후 조리하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 vitamin C를 더합니다" },
      { name: "깻잎", why: "깻잎의 향과 식이섬유가 회와 궁합이 좋습니다" }
    ],
    badPairs: [
      { name: "면역 저하·임신", why: "생회는 기생충·세균 위험이 있어 익힌 요리가 안전합니다" }
    ],
    dishes: [
      { name: "광어 회무침", tip: "새콤달콤한 초고추장으로 버무려요" },
      { name: "광어 구이", tip: "소금·버터로 쫄깃한 살을 살려요" },
      { name: "광어 매운탕", tip: "고춧가루와 무로 얼큰하게 끓여요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "ureok", name: "우럭", en: "Rockfish", emoji: "🐟", category: "단백질·해산물", season: "가을·겨울",
    summary: "쫄깃한 살과 담백한 국물이 좋은 우럭",
    per100g: { kcal: 92, carbs: 0, protein: 19.4, fat: 1.6, fiber: 0 },
    micros: [
      { name: "단백질", amount: "19.4", unit: "g" },
      { name: "칼슘", amount: "60", unit: "mg" },
      { name: "타우린", amount: "130", unit: "mg" }
    ],
    tags: ["근육·뼈", "간건강", "혈압"],
    benefits: "단백질이 풍부하고 지방이 적어 근육과 뼈 건강에 좋습니다. 타우린이 간 기능과 혈압·혈중 콜레스테롤 관리에 기여하고, 칼슘과 인이 뼈를 튼튼하게 돕습니다.",
    cautions: "푸린이 다소 있어 통풍 환자는 국물을 많이 마시지 마세요. 살이 쫄깃해 잘 익혀 먹어야 하며, 생회는 신선한 경우에만 위생 관념 있는 업소에서 드세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무가 국물을 시원하게 하고 소화를 돕습니다" },
      { name: "대파", why: "대파의 향미가 비린내를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 탕 국물 섭취를 줄이세요" }
    ],
    dishes: [
      { name: "우럭 매운탕", tip: "칼칼한 국물로 시원하게 끓여요" },
      { name: "우럭 찜", tip: "된장 양념으로 담백하게 쪄요" },
      { name: "우럭 구이", tip: "소금구이로 껍질까지 바삭하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "jangeo", name: "장어", en: "Eel", emoji: "🐟", category: "단백질·해산물", season: "여름",
    summary: "비타민 A·D와 오메가-3가 풍부한 기력 보양 생선",
    per100g: { kcal: 236, carbs: 0.5, protein: 17.6, fat: 17.8, fiber: 0 },
    micros: [
      { name: "단백질", amount: "17.6", unit: "g" },
      { name: "비타민 A", amount: "1000", unit: "µg RAE" },
      { name: "EPA+DHA", amount: "1.1", unit: "g" }
    ],
    tags: ["피로회복", "피부", "눈건강"],
    benefits: "비타민 A와 D, 오메가-3가 풍부해 여름철 기력 회복과 피부·눈 건강, 뼈 건강에 도움을 줍니다. 단백질과 철분도 넉넉해 빈혈 예방과 피로 회복에 기여합니다.",
    cautions: "지방과 열량이 높아 과식하면 소화가 부담되고 체중 관리 중에는 양을 조절하세요. 양념장에 당이 많으므로 당뇨병 환자는 소스 양을 줄이고, 푸린이 있어 통풍 환자도 주의해야 합니다.",
    daily: "하루 50~100g(1/2~1마리)",
    goodPairs: [
      { name: "생강", why: "생강이 비린내를 잡고 소화를 돕습니다" },
      { name: "부추", why: "부추의 섬유질과 향이 장어구이와 잘 어울립니다" }
    ],
    badPairs: [
      { name: "통풍·당뇨", why: "열량과 푸린, 양념 당분이 높아 양을 조절하고 소스는 적게 드세요" }
    ],
    dishes: [
      { name: "장어 양념구이", tip: "달콤한 양념으로 겉을 바삭하게 구워요" },
      { name: "장어 덮밥", tip: "양념장에 밥을 비벼 든든한 한 그릇" },
      { name: "장어 탕", tip: "맑은 국물에 장어를 넣어 보양식으로" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "daegu", name: "대구", en: "Cod", emoji: "🐟", category: "단백질·해산물", season: "겨울·봄",
    summary: "살이 희고 담백해 국물 요리에 좋은 대구",
    per100g: { kcal: 72, carbs: 0, protein: 16.4, fat: 0.7, fiber: 0 },
    micros: [
      { name: "단백질", amount: "16.4", unit: "g" },
      { name: "비타민 B12", amount: "2.5", unit: "µg" },
      { name: "칼륨", amount: "360", unit: "mg" }
    ],
    tags: ["근육·뼈", "체중관리", "간건강"],
    benefits: "지방이 거의 없고 단백질이 풍부한 흰살 생선으로, 체중 관리와 근육 유지에 좋습니다. 비타민 B12와 칼륨이 피로 회복과 혈압·수분 균형을 돕고, 소화가 잘 돼 회복기 식단에 적합합니다.",
    cautions: "알레르기가 있으면 피하고, 대구 간이나 알은 비타민 A가 매우 높아 임신 중에는 과량 섭취하지 마세요. 말린 대구(코다리)는 나트륨이 높아 조림 양을 조절하는 것이 좋습니다.",
    daily: "하루 100~200g",
    goodPairs: [
      { name: "무", why: "무와 함께 맑은탕으로 끓이면 시원하고 소화가 편합니다" },
      { name: "두부", why: "두부 단백질을 더해 포만감을 높입니다" }
    ],
    badPairs: [
      { name: "임신 중 대구간 섭취", why: "대구 간은 비타민 A가 매우 높아 임신 중에는 과량을 피하세요" }
    ],
    dishes: [
      { name: "대구 지리탕", tip: "맑은 국물에 대구살을 부드럽게 끓여요" },
      { name: "대구 버터구이", tip: "버터와 레몬으로 고소하게 구워요" },
      { name: "대구 스테이크", tip: "허브와 함께 팬에 구워 담백하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "gajami", name: "가자미", en: "Flounder", emoji: "🐟", category: "단백질·해산물", season: "겨울·봄",
    summary: "살이 얇고 담백해 구이로 좋은 가자미",
    per100g: { kcal: 86, carbs: 0, protein: 18.2, fat: 1.4, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.2", unit: "g" },
      { name: "비타민 B12", amount: "1.6", unit: "µg" },
      { name: "인", amount: "200", unit: "mg" }
    ],
    tags: ["근육·뼈", "체중관리", "피부"],
    benefits: "고단백·저지방 생선으로 근육과 뼈를 보충하고 체중 관리에 도움이 됩니다. 인과 비타민 B12가 뼈 대사와 적혈구 생성에 기여하며, 부드러운 살이 소화가 편합니다.",
    cautions: "살이 얇아 과하게 구우면 뻣뻣해지므로 조리 시간을 짧게 하세요. 푸린이 다소 있어 통풍 환자는 국물 섭취를 줄이고, 생선 알레르기가 있으면 주의하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 상큼함을 더합니다" },
      { name: "무", why: "무를 곁들이면 소화가 편하고 담백합니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 조림 국물을 줄이세요" }
    ],
    dishes: [
      { name: "가자미 구이", tip: "얇게 썰어 노릇하게 굽는 담백한 구이" },
      { name: "가자미 조림", tip: "간장 양념으로 밥에 싸 먹기 좋게 조려요" },
      { name: "가자미 튀김", tip: "가늘게 썰어 바삭하게 튀겨요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "agwi", name: "아귀", en: "Monkfish", emoji: "🐟", category: "단백질·해산물", season: "겨울·봄",
    summary: "쫄깃한 살과 담백한 맛으로 매운탕에 좋은 아귀",
    per100g: { kcal: 78, carbs: 0, protein: 16.0, fat: 1.5, fiber: 0 },
    micros: [
      { name: "단백질", amount: "16.0", unit: "g" },
      { name: "비타민 B12", amount: "1.2", unit: "µg" },
      { name: "셀레늄", amount: "22", unit: "µg" }
    ],
    tags: ["근육·뼈", "체중관리", "피부"],
    benefits: "지방이 적고 단백질이 풍부해 근육을 유지하고 체중 관리에 도움이 됩니다. 셀레늄과 비타민 B12가 항산화와 피로 회복, 피부 건강에 기여하며 쫄깃한 식감이 포만감을 줍니다.",
    cautions: "아귀간은 지방과 콜레스테롤이 높아 과식하지 마세요. 푸린이 있어 통풍 환자는 매운탕 국물을 많이 마시지 말고, 날것은 기생충 위험이 있어 충분히 익혀 드세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무와 미나리를 함께 넣으면 국물이 시원합니다" },
      { name: "미나리", why: "미나리의 향과 섬유질이 아귀탕과 잘 어울립니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 매운탕 국물을 적게 드세요" }
    ],
    dishes: [
      { name: "아귀 매운탕", tip: "무와 미나리로 칼칼하고 시원하게" },
      { name: "아귀 찜", tip: "콩나물을 깔고 매콤하게 쪄요" },
      { name: "아귀 튀김", tip: "매콤한 양념에 버무린 바삭한 튀김" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "byeongeo", name: "병어", en: "Pomfret", emoji: "🐟", category: "단백질·해산물", season: "봄·가을",
    summary: "부드러운 살과 고소한 맛이 일품인 병어",
    per100g: { kcal: 122, carbs: 0, protein: 18.3, fat: 5.4, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.3", unit: "g" },
      { name: "비타민 B12", amount: "2.0", unit: "µg" },
      { name: "칼슘", amount: "100", unit: "mg" }
    ],
    tags: ["근육·뼈", "눈건강", "피부"],
    benefits: "단백질과 칼슘이 넉넉해 근육과 뼈 건강에 좋고, 비타민 B12와 오메가-3가 피로 회복과 혈관·눈 건강에 기여합니다. 살이 부드러워 구이나 조림으로 소화가 편합니다.",
    cautions: "지방이 있어 상하기 쉬우니 신선할 때 조리하세요. 푸린이 있어 통풍 환자는 국물 섭취를 줄이고, 알레르기 체질은 주의하는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무의 소화 효소가 비린내를 줄이고 소화를 돕습니다" },
      { name: "부추", why: "부추의 향이 비린내를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 국물 섭취를 줄이세요" }
    ],
    dishes: [
      { name: "병어 구이", tip: "소금 간 후 고소하게 구워요" },
      { name: "병어 조림", tip: "간장 양념으로 부드럽게 조려요" },
      { name: "병어 매운탕", tip: "고추장 국물로 칼칼하게 끓여요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "chamchi", name: "참치", en: "Tuna", emoji: "🐟", category: "단백질·해산물", season: "연중",
    summary: "고단백·저지방 생참치 — 셀레늄과 B12가 풍부",
    per100g: { kcal: 110, carbs: 0, protein: 24.4, fat: 0.5, fiber: 0 },
    micros: [
      { name: "단백질", amount: "24.4", unit: "g" },
      { name: "셀레늄", amount: "90", unit: "µg" },
      { name: "비타민 B12", amount: "9.4", unit: "µg" }
    ],
    tags: ["근육·뼈", "피로회복", "혈압"],
    benefits: "생참치는 단백질이 매우 풍부하고 지방이 적어 근육 유지와 체중 관리에 유리합니다. 셀레늄과 비타민 B12가 항산화와 피로 회복, 적혈구 생성에 크게 기여하고 칼륨이 혈압 관리에 도움을 줍니다.",
    cautions: "수은이 축적될 수 있어 임신 중이거나 어린이는 큰 참치를 많이 먹지 말고 적당량만 드세요. 캔참치는 나트륨과 기름이 들어간 제품이 있으니 영양표시를 확인하고, 생참치도 위생 있는 곳에서 드세요.",
    daily: "하루 100~150g(캔참치는 1캔 이내)",
    goodPairs: [
      { name: "아보카도", why: "아보카도의 건강한 지방이 참치 단백질과 영양 균형을 맞춥니다" },
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 신선함을 더합니다" }
    ],
    badPairs: [
      { name: "임신·영유아", why: "수은 축적을 고려해 큰 참치는 적당량만 드세요" }
    ],
    dishes: [
      { name: "참치 아보카도 덮밥", tip: "참치와 아보카도를 비벼 먹는 한 그릇" },
      { name: "참치 스테이크", tip: "겉만 살짝 구워 속은 촉촉하게" },
      { name: "참치 샐러드", tip: "채소와 함께 가볍게 버무려요" }
    ],
    source: "USDA FoodData Central · 국립수산과학원 표준수산물성분표(2023)"
  },
  {
    id: "imyeonsu", name: "임연수어", en: "Atka Mackerel", emoji: "🐟", category: "단백질·해산물", season: "가을·겨울",
    summary: "고소한 기름기와 담백한 살이 어울리는 임연수어",
    per100g: { kcal: 116, carbs: 0, protein: 19.0, fat: 4.2, fiber: 0 },
    micros: [
      { name: "단백질", amount: "19.0", unit: "g" },
      { name: "비타민 D", amount: "4.5", unit: "µg" },
      { name: "오메가-3", amount: "1.2", unit: "g" }
    ],
    tags: ["근육·뼈", "눈건강", "피부"],
    benefits: "단백질과 오메가-3가 풍부해 근육과 뼈, 눈·뇌 건강에 기여합니다. 비타민 D가 칼슘 흡수를 도와 뼈를 튼튼하게 하고, 고소한 기름기가 포만감을 줍니다.",
    cautions: "푸린이 있어 통풍 환자는 양을 줄이고, 생선 알레르기가 있으면 주의하세요. 구이나 조림 모두 기름기가 빠지므로 타지 않게 적당한 불에서 익히는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무가 비린내를 줄이고 소화를 돕습니다" },
      { name: "레몬", why: "레몬즙이 기름진 맛을 깔끔하게 잡아 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 국물 요리를 적당량만 드세요" }
    ],
    dishes: [
      { name: "임연수어 구이", tip: "소금구이로 고소함을 살려요" },
      { name: "임연수어 조림", tip: "간장 양념에 무를 더해 조려요" },
      { name: "임연수어 튀김", tip: "바삭한 튀김옷으로 아이 반찬에 좋아요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "songeo", name: "송어", en: "Trout", emoji: "🐟", category: "단백질·해산물", season: "봄·가을",
    summary: "오메가-3와 비타민 D가 풍부한 민물 송어",
    per100g: { kcal: 141, carbs: 0, protein: 20.5, fat: 6.2, fiber: 0 },
    micros: [
      { name: "단백질", amount: "20.5", unit: "g" },
      { name: "비타민 D", amount: "5.0", unit: "µg" },
      { name: "오메가-3", amount: "1.4", unit: "g" }
    ],
    tags: ["근육·뼈", "눈건강", "혈압"],
    benefits: "고단백 어류로 오메가-3 지방산이 혈관과 두뇌·눈 건강을 돕고, 비타민 D가 뼈와 면역에 기여합니다. 살이 부드럽고 담백해 구이·스테이크 등 다양한 요리에 어울립니다.",
    cautions: "날로 먹을 때는 양식장 위생 인증을 확인해야 하며, 임신 중이나 면역력이 약하면 익혀 먹는 것이 안전합니다. 푸린이 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 상큼함을 더합니다" },
      { name: "아보카도", why: "건강한 지방을 더해 영양 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "면역 저하·임신", why: "생송어는 기생충 위험이 있어 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "송어 구이", tip: "소금·후추 간으로 담백하게 구워요" },
      { name: "송어 스테이크", tip: "버터와 허브로 고소하게 구워요" },
      { name: "송어 포케", tip: "채소와 밥을 곁들인 가벼운 한 그릇" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "bangeo", name: "방어", en: "Yellowtail", emoji: "🐟", category: "단백질·해산물", season: "겨울",
    summary: "기름진 살과 DHA가 풍부한 겨울 대표 생선",
    per100g: { kcal: 175, carbs: 0, protein: 20.5, fat: 9.8, fiber: 0 },
    micros: [
      { name: "단백질", amount: "20.5", unit: "g" },
      { name: "비타민 D", amount: "5.5", unit: "µg" },
      { name: "DHA", amount: "1.3", unit: "g" }
    ],
    tags: ["근육·뼈", "눈건강", "피로회복"],
    benefits: "단백질과 DHA·EPA가 풍부해 근육과 두뇌·눈 건강을 돕고, 비타민 D가 뼈 건강에 기여합니다. 겨울철 기름진 살은 고소한 맛과 풍부한 에너지를 제공합니다.",
    cautions: "지방과 열량이 높아 과식하면 체중 관리에 부담이 됩니다. 푸린이 있어 통풍 환자는 양을 줄이고, 생회를 먹을 때는 신선도와 위생을 확인하세요.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "무", why: "무가 기름진 맛을 깔끔하게 잡아 줍니다" },
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 상큼함을 더합니다" }
    ],
    badPairs: [
      { name: "통풍·체중관리", why: "지방과 푸린이 높아 과식하지 말고 적당량만 드세요" }
    ],
    dishes: [
      { name: "방어 구이", tip: "소금구이로 기름진 살을 살려요" },
      { name: "방어 조림", tip: "간장 양념으로 밥에 어울리게 조려요" },
      { name: "방어 샤브샤브", tip: "채소와 함께 끓여 담백하게 즐겨요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "jeoneo", name: "전어", en: "Gizzard Shad", emoji: "🐟", category: "단백질·해산물", season: "가을",
    summary: "가을 별미 — 뼈째 구워 칼슘과 DHA를 챙겨요",
    per100g: { kcal: 132, carbs: 0, protein: 18.8, fat: 6.2, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.8", unit: "g" },
      { name: "칼슘", amount: "100", unit: "mg" },
      { name: "비타민 D", amount: "4.0", unit: "µg" }
    ],
    tags: ["근육·뼈", "눈건강", "피부"],
    benefits: "단백질과 DHA가 풍부하고, 뼈째 구워 먹으면 칼슘을 넉넉히 섭취할 수 있어 뼈 건강에 좋습니다. 비타민 D가 칼슘 흡수를 돕고 오메가-3가 혈관과 눈 건강에 기여합니다.",
    cautions: "잔가시가 많아 어린이나 노약자는 주의하세요. 기름기가 있어 빠르게 상하므로 신선할 때 조리하고, 푸린이 있어 통풍 환자는 양을 조절하세요.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "무", why: "무와 함께 조리면 소화가 편하고 비린내가 줄어요" },
      { name: "레몬", why: "레몬즙이 고소한 맛을 깔끔하게 해 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 국물 섭취를 줄이세요" }
    ],
    dishes: [
      { name: "전어 구이", tip: "뼈째 노릇하게 구워 칼슘을 챙겨요" },
      { name: "전어 조림", tip: "간장·고추장 양념으로 뼈까지 부드럽게 조려요" },
      { name: "전어 튀김", tip: "바삭하게 튀겨 뼈까지 먹는 별미" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "domi", name: "도미", en: "Sea Bream", emoji: "🐟", category: "단백질·해산물", season: "봄·가을",
    summary: "담백한 흰살과 타우린이 풍부한 도미",
    per100g: { kcal: 118, carbs: 0, protein: 19.6, fat: 3.9, fiber: 0 },
    micros: [
      { name: "단백질", amount: "19.6", unit: "g" },
      { name: "타우린", amount: "150", unit: "mg" },
      { name: "칼륨", amount: "380", unit: "mg" }
    ],
    tags: ["근육·뼈", "혈압", "피부"],
    benefits: "단백질이 풍부하고 지방이 적당해 근육과 피부 건강에 좋습니다. 타우린과 칼륨이 혈압·혈중 콜레스테롤 관리와 피로 회복에 기여하며, 담백해 소화 부담이 적습니다.",
    cautions: "알레르기 체질은 주의하고, 생회는 신선도와 위생을 확인하세요. 푸린이 있어 통풍 환자는 담백한 구이 위주로 적당량만 드시는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무가 국물을 시원하게 하고 소화를 돕습니다" },
      { name: "대파", why: "대파 향이 생선 비린내를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 국물 요리를 줄이세요" }
    ],
    dishes: [
      { name: "도미 구이", tip: "소금구이로 담백하게 구워요" },
      { name: "도미 매운탕", tip: "칼칼한 국물로 시원하게 끓여요" },
      { name: "도미 찜", tip: "된장 양념으로 부드럽게 쪄요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "nakji", name: "낙지", en: "Small Octopus", emoji: "🐙", category: "단백질·해산물", season: "연중",
    summary: "타우린과 단백질이 풍부한 쫄깃한 낙지",
    per100g: { kcal: 54, carbs: 2.0, protein: 11.7, fat: 0.6, fiber: 0 },
    micros: [
      { name: "단백질", amount: "11.7", unit: "g" },
      { name: "타우린", amount: "180", unit: "mg" },
      { name: "철", amount: "1.2", unit: "mg" }
    ],
    tags: ["피로회복", "혈압", "체중관리"],
    benefits: "고단백·저지방 해산물로 체중 관리에 좋고, 타우린과 철분이 피로 회복과 혈압·혈중 콜레스테롤 관리에 기여합니다. 쫄깃한 식감이 포만감을 오래 유지시켜 줍니다.",
    cautions: "날로 먹는 산낙지는 기생충과 질식 위험이 있어 씹는 것을 주의하고, 어린이·노약자는 익혀 드세요. 푸린이 있어 통풍 환자는 양을 줄이고, 알레르기 체질은 주의하세요.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "미나리", why: "미나리의 향과 섬유질이 낙지와 잘 어울립니다" },
      { name: "부추", why: "부추의 향이 비린내를 잡고 소화를 돕습니다" }
    ],
    badPairs: [
      { name: "통풍·기생충 위험", why: "산낙지는 익혀 먹고 통풍 환자는 양을 줄이세요" }
    ],
    dishes: [
      { name: "낙지 볶음", tip: "매콤한 고추장 양념으로 쫄깃하게 볶아요" },
      { name: "낙지 연포탕", tip: "맑은 국물에 낙지와 채소를 넣어 시원하게" },
      { name: "낙지 탕탕이", tip: "삶은 낙지를 매콤한 초장에 찍어 먹어요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "jukkumi", name: "주꾸미", en: "Webfoot Octopus", emoji: "🐙", category: "단백질·해산물", season: "봄·가을",
    summary: "봄철 별미 — 쫄깃한 살과 타우린이 풍부한 주꾸미",
    per100g: { kcal: 57, carbs: 1.8, protein: 12.8, fat: 0.6, fiber: 0 },
    micros: [
      { name: "단백질", amount: "12.8", unit: "g" },
      { name: "타우린", amount: "160", unit: "mg" },
      { name: "아연", amount: "1.3", unit: "mg" }
    ],
    tags: ["피로회복", "체중관리", "혈압"],
    benefits: "고단백·저지방으로 체중 관리에 좋고 타우린이 피로 회복과 간·혈관 건강에 기여합니다. 아연이 면역과 피부 재생을 돕고 쫄깃한 식감이 포만감을 줍니다.",
    cautions: "푸린이 있어 통풍 환자는 양을 줄이고, 알레르기 체질은 주의하세요. 매운 양념 볶음은 나트륨이 높아 국물·양념을 적게 먹는 것이 좋습니다.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "미나리", why: "미나리가 주꾸미의 풍미를 살리고 소화를 돕습니다" },
      { name: "부추", why: "부추의 향과 섬유질이 잘 어울립니다" }
    ],
    badPairs: [
      { name: "통풍 약물", why: "푸린이 있어 통풍 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "주꾸미 볶음", tip: "매콤달콤한 양념으로 쫄깃하게 볶아요" },
      { name: "주꾸미 숙회", tip: "끓는 물에 살짝 데쳐 초장에 찍어요" },
      { name: "주꾸미 샤브샤브", tip: "담백한 육수에 채소와 함께 끓여요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "kkotge", name: "꽃게", en: "Blue Crab", emoji: "🦀", category: "단백질·해산물", season: "봄·가을",
    summary: "단백질·칼슘·아연이 풍부한 봄·가을 꽃게",
    per100g: { kcal: 79, carbs: 0.5, protein: 16.0, fat: 1.3, fiber: 0 },
    micros: [
      { name: "단백질", amount: "16.0", unit: "g" },
      { name: "칼슘", amount: "110", unit: "mg" },
      { name: "아연", amount: "2.5", unit: "mg" }
    ],
    tags: ["근육·뼈", "면역", "피로회복"],
    benefits: "단백질과 칼슘이 풍부해 근육과 뼈 건강에 좋고, 아연이 면역 기능과 상처 회복을 돕습니다. 타우린이 피로 회복과 간 건강에 기여하며 살이 부드러워 소화가 편합니다.",
    cautions: "갑각류 알레르기가 있으면 피해야 하고, 조개·게류는 반드시 충분히 익혀 드세요. 게장은 나트륨과 염분이 높아 고혈압·신장 질환자는 양을 줄여야 합니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "무", why: "무를 곁들이면 국물이 시원하고 소화를 돕습니다" },
      { name: "대파", why: "대파 향이 게 특유의 비린내를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "갑각류 알레르기·고혈압", why: "게장은 염분이 높아 양을 줄이고 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "꽃게탕", tip: "시원한 국물에 꽃게를 듬뿍 넣어 끓여요" },
      { name: "꽃게 찜", tip: "찜기에 쪄서 살의 단맛을 살려요" },
      { name: "꽃게 간장게장", tip: "간장물에 담가 짭짤달콤하게 절여요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "daegae", name: "대게", en: "Snow Crab", emoji: "🦀", category: "단백질·해산물", season: "겨울·봄",
    summary: "다리살이 달콤하고 담백한 겨울·봄 대게",
    per100g: { kcal: 72, carbs: 0.8, protein: 15.4, fat: 1.0, fiber: 0 },
    micros: [
      { name: "단백질", amount: "15.4", unit: "g" },
      { name: "아연", amount: "2.8", unit: "mg" },
      { name: "칼슘", amount: "80", unit: "mg" }
    ],
    tags: ["근육·뼈", "면역", "체중관리"],
    benefits: "지방이 적고 단백질이 풍부해 체중 관리와 근육 유지에 좋습니다. 아연과 칼슘이 면역과 뼈 건강에 기여하고, 달콤한 다리살이 부담 없이 먹기 좋습니다.",
    cautions: "갑각류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 내장(게장)은 지방과 콜레스테롤이 높아 과식하지 말고, 고혈압 환자는 간장 양념을 줄이세요.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "레몬", why: "레몬즙이 게살의 단맛을 살리고 비린내를 줄입니다" },
      { name: "식초", why: "초간장에 찍으면 담백함이 살아납니다" }
    ],
    badPairs: [
      { name: "갑각류 알레르기", why: "알레르기 반응이 나올 수 있어 첫 섭취 시 주의하세요" }
    ],
    dishes: [
      { name: "대게 찜", tip: "김 오른 찜기에 쪄서 단맛을 살려요" },
      { name: "대게 버터구이", tip: "다리살을 버터에 구워 고소하게" },
      { name: "대게 내장죽", tip: "게 내장과 육수로 고소한 죽을 끓여요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "kkolmak", name: "꼬막", en: "Cockle", emoji: "🐚", category: "단백질·해산물", season: "겨울·봄",
    summary: "철분과 단백질이 풍부한 겨울·봄 조개",
    per100g: { kcal: 68, carbs: 2.5, protein: 12.6, fat: 1.1, fiber: 0 },
    micros: [
      { name: "단백질", amount: "12.6", unit: "g" },
      { name: "철", amount: "3.0", unit: "mg" },
      { name: "비타민 B12", amount: "2.0", unit: "µg" }
    ],
    tags: ["피로회복", "간건강", "면역"],
    benefits: "철분과 단백질, 비타민 B12가 풍부해 빈혈 예방과 피로 회복에 좋습니다. 타우린이 간 건강과 혈중 콜레스테롤 관리에 기여하고, 아연과 셀레늄이 면역을 돕습니다.",
    cautions: "조개류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 조개는 모래와 염분이 있으니 해감 후 조리하고, 통풍 환자는 양을 조절하는 것이 좋습니다.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "쪽파", why: "쪽파의 향이 꼬막 무침의 맛을 살려 줍니다" },
      { name: "부추", why: "부추의 섬유질과 향이 해산물과 잘 어울립니다" }
    ],
    badPairs: [
      { name: "갑각류·조개 알레르기", why: "조개 알레르기가 있으면 피하고 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "꼬막 무침", tip: "삶은 꼬막을 매콤한 양념에 무쳐요" },
      { name: "꼬막 비빔밥", tip: "꼬막 무침을 밥과 비벼 먹는 한 그릇" },
      { name: "꼬막 전", tip: "꼬막살을 반죽에 섞어 노릇하게 부쳐요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "honghap", name: "홍합", en: "Mussel", emoji: "🐚", category: "단백질·해산물", season: "연중",
    summary: "철분과 타우린이 많은 겨울·봄 홍합",
    per100g: { kcal: 67, carbs: 2.7, protein: 11.5, fat: 1.8, fiber: 0 },
    micros: [
      { name: "단백질", amount: "11.5", unit: "g" },
      { name: "철", amount: "3.5", unit: "mg" },
      { name: "셀레늄", amount: "30", unit: "µg" }
    ],
    tags: ["피로회복", "면역", "근육·뼈"],
    benefits: "철분과 단백질이 풍부해 빈혈 예방과 피로 회복에 좋습니다. 타우린과 셀레늄이 간 건강과 항산화·면역 기능에 기여하고, 망간과 아연이 뼈와 대사에 도움을 줍니다.",
    cautions: "조개류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 조개는 염분이 있어 국물에서 간을 보고, 통풍 환자는 푸린이 있어 양을 줄이는 것이 좋습니다.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "미역", why: "미역과 함께 국을 끓이면 칼슘과 철분을 함께 보충합니다" },
      { name: "두부", why: "두부 단백질을 더해 균형 잡힌 국물이 됩니다" }
    ],
    badPairs: [
      { name: "통풍·조개 알레르기", why: "푸린이 있어 통풍 환자는 국물 섭취를 줄이고 알레르기 체질은 피하세요" }
    ],
    dishes: [
      { name: "홍합탕", tip: "맑은 국물에 홍합과 대파를 넣어 시원하게" },
      { name: "홍합 찜", tip: "찜기에 쪄서 홍합의 단맛을 그대로" },
      { name: "홍합 미역국", tip: "홍합과 미역으로 진한 국물을 내요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "garibi", name: "가리비", en: "Scallop", emoji: "🐚", category: "단백질·해산물", season: "겨울·봄",
    summary: "단맛이 살아 있는 살과 비타민 B12가 풍부한 가리비",
    per100g: { kcal: 78, carbs: 3.0, protein: 14.5, fat: 1.3, fiber: 0 },
    micros: [
      { name: "단백질", amount: "14.5", unit: "g" },
      { name: "비타민 B12", amount: "1.5", unit: "µg" },
      { name: "마그네슘", amount: "40", unit: "mg" }
    ],
    tags: ["근육·뼈", "면역", "체중관리"],
    benefits: "고단백·저지방 조개로 근육 유지와 체중 관리에 좋습니다. 비타민 B12와 마그네슘이 피로 회복과 신경·근육 기능, 뼈 건강에 기여하고 단맛이 뛰어나 담백하게 즐길 수 있습니다.",
    cautions: "조개류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 관자는 생으로 먹기도 하지만 위생을 확인하고, 통풍 환자는 양을 조절하는 것이 좋습니다.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "버터", why: "버터의 고소함이 가리비 단맛과 잘 어울립니다" },
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 신선함을 더합니다" }
    ],
    badPairs: [
      { name: "조개 알레르기", why: "조개 알레르기가 있으면 피하고 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "가리비 버터구이", tip: "버터에 구워 단맛과 고소함을 살려요" },
      { name: "가리비 찜", tip: "찜기에 쪄서 담백하게 즐겨요" },
      { name: "가리비 파스타", tip: "가리비와 마늘 향이 어우러진 파스타" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "kijogae", name: "키조개", en: "Pen Shell", emoji: "🐚", category: "단백질·해산물", season: "연중",
    summary: "큼직한 관자살이 쫄깃하고 담백한 키조개",
    per100g: { kcal: 68, carbs: 3.0, protein: 12.0, fat: 1.2, fiber: 0 },
    micros: [
      { name: "단백질", amount: "12.0", unit: "g" },
      { name: "타우린", amount: "120", unit: "mg" },
      { name: "철", amount: "2.0", unit: "mg" }
    ],
    tags: ["피로회복", "근육·뼈", "면역"],
    benefits: "단백질과 타우린이 풍부해 피로 회복과 간 건강에 좋습니다. 철분과 아연이 빈혈 예방과 면역 기능에 기여하고, 쫄깃한 관자살이 포만감을 줍니다.",
    cautions: "조개류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 큰 관자는 속까지 잘 익히고, 통풍 환자는 양을 조절하는 것이 좋습니다.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "버터", why: "버터의 고소함이 관자살과 잘 어울립니다" },
      { name: "레몬", why: "레몬즙이 비린내를 줄이고 맛을 깔끔하게 합니다" }
    ],
    badPairs: [
      { name: "조개 알레르기", why: "조개 알레르기가 있으면 피하고 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "키조개 버터구이", tip: "큼직한 관자를 버터에 노릇하게 구워요" },
      { name: "키조개 샐러드", tip: "채소와 함께 상큼하게 즐겨요" },
      { name: "키조개 탕", tip: "맑은 국물에 관자와 채소를 넣어 시원하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "sora", name: "소라", en: "Turbo Shell", emoji: "🐚", category: "단백질·해산물", season: "봄·여름",
    summary: "쫄깃한 식감과 타우린이 풍부한 소라",
    per100g: { kcal: 83, carbs: 4.1, protein: 14.4, fat: 1.0, fiber: 0 },
    micros: [
      { name: "단백질", amount: "14.4", unit: "g" },
      { name: "타우린", amount: "130", unit: "mg" },
      { name: "마그네슘", amount: "50", unit: "mg" }
    ],
    tags: ["피로회복", "근육·뼈", "간건강"],
    benefits: "단백질과 타우린이 풍부해 피로 회복과 간 건강에 기여합니다. 마그네슘과 인이 근육·신경과 뼈 건강을 돕고, 쫄깃한 식감이 포만감을 줍니다.",
    cautions: "조개류 알레르기가 있으면 피하고, 반드시 충분히 익혀 드세요. 쓸개 주머니를 제거하지 않으면 씁쓸하므로 손질을 꼼꼼히 하고, 통풍 환자는 양을 조절하세요.",
    daily: "하루 80~120g",
    goodPairs: [
      { name: "청양고추", why: "매운 초장과 함께 먹으면 담백함이 살아납니다" },
      { name: "쪽파", why: "쪽파의 향이 소라 무침과 잘 어울립니다" }
    ],
    badPairs: [
      { name: "조개 알레르기", why: "조개 알레르기가 있으면 피하고 충분히 익혀 드세요" }
    ],
    dishes: [
      { name: "소라 숙회", tip: "끓는 물에 데쳐 초장에 찍어 먹어요" },
      { name: "소라 무침", tip: "쪽파와 매콤한 양념으로 무쳐요" },
      { name: "소라 죽", tip: "소라의 감칠맛을 살린 부드러운 죽" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "meongge", name: "멍게", en: "Sea Squirt", emoji: "🐚", category: "단백질·해산물", season: "봄·여름",
    summary: "향긋한 바다 향과 아연이 풍부한 멍게",
    per100g: { kcal: 32, carbs: 3.0, protein: 4.7, fat: 0.2, fiber: 0 },
    micros: [
      { name: "단백질", amount: "4.7", unit: "g" },
      { name: "아연", amount: "1.5", unit: "mg" },
      { name: "요오드", amount: "30", unit: "µg" }
    ],
    tags: ["면역", "피로회복", "체중관리"],
    benefits: "저열량·저지방이지만 단백질과 아연, 요오드가 들어 있어 체중 관리와 면역·갑상선 건강에 도움을 줍니다. 타우린과 콜린이 피로 회복과 간 건강에 기여합니다.",
    cautions: "향과 식감이 독특해 처음에는 소량으로 시작하세요. 갑각류·해산물 알레르기가 있으면 피하고, 요오드가 있어 갑상선 질환이 있으면 전문가와 상의해야 합니다.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "쪽파", why: "쪽파의 향과 매콤한 양념이 멍게와 잘 어울립니다" },
      { name: "깻잎", why: "깻잎의 향이 비린내를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "갑상선 질환", why: "요오드가 있어 갑상선 질환이 있으면 양을 조절하고 상의하세요" }
    ],
    dishes: [
      { name: "멍게 비빔밥", tip: "멍게와 채소를 밥에 비벼 먹는 봄 별미" },
      { name: "멍게 초무침", tip: "새콤달콤한 초고추장에 버무려요" },
      { name: "멍게 된장국", tip: "된장 국물에 멍게를 넣어 시원하게" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "haesam", name: "해삼", en: "Sea Cucumber", emoji: "🐚", category: "단백질·해산물", season: "겨울·봄",
    summary: "쫄깃한 식감과 단백질이 특징인 해삼",
    per100g: { kcal: 46, carbs: 1.0, protein: 10.4, fat: 0.3, fiber: 0 },
    micros: [
      { name: "단백질", amount: "10.4", unit: "g" },
      { name: "콘드로이틴 황산", amount: "풍부", unit: "" },
      { name: "칼슘", amount: "90", unit: "mg" }
    ],
    tags: ["근육·뼈", "면역", "피부"],
    benefits: "고단백·저지방 해산물로 근육과 피부 건강에 도움을 줍니다. 콘드로이틴 황산과 뮤코다당류가 관절·연골 건강에 기여하고, 칼슘과 철분이 뼈와 피로 회복에 도움을 줍니다.",
    cautions: "날로 먹는 해삼은 위생과 신선도가 중요하니 믿을 수 있는 곳에서 드세요. 해산물 알레르기 체질은 주의하고, 쫄깃해 씹기 어려운 어린이나 노약자는 잘게 썰어 드리세요.",
    daily: "하루 50~100g",
    goodPairs: [
      { name: "쪽파", why: "쪽파의 매콤한 향이 해삼 초무침과 잘 어울립니다" },
      { name: "부추", why: "부추의 향이 해삼 특유의 냄새를 잡아 줍니다" }
    ],
    badPairs: [
      { name: "해산물 알레르기", why: "해산물 알레르기가 있으면 피하고 날것은 위생을 확인하세요" }
    ],
    dishes: [
      { name: "해삼 숙회", tip: "데쳐서 초장에 찍어 담백하게" },
      { name: "해삼 초무침", tip: "오이와 함께 새콤달콤하게 무쳐요" },
      { name: "해삼 볶음", tip: "채소와 함께 센 불에 빠르게 볶아요" }
    ],
    source: "국립수산과학원 표준수산물성분표(2023) · 식약처 식품영양성분 DB"
  },
  {
    id: "dasima", name: "다시마", en: "Kelp", emoji: "🌿", category: "단백질·해산물", season: "연중",
    summary: "알긴산과 요오드가 풍부한 육수 재료 다시마",
    per100g: { kcal: 13, carbs: 3.1, protein: 1.2, fat: 0.1, fiber: 3.5 },
    micros: [
      { name: "요오드", amount: "250", unit: "µg" },
      { name: "칼슘", amount: "80", unit: "mg" },
      { name: "알긴산", amount: "풍부", unit: "" }
    ],
    tags: ["장건강", "혈압", "체중관리"],
    benefits: "알긴산 등 식이섬유가 풍부해 장 운동과 혈당·콜레스테롤 관리에 도움을 줍니다. 칼륨과 요오드가 혈압과 갑상선 호르몬 합성에 기여하고, 저열량이라 체중 관리에도 좋습니다.",
    cautions: "요오드가 높아 갑상선 기능 항진·저하증이 있으면 과량 섭취를 피하고 전문가와 상의하세요. 미역·다시마의 알긴산은 철분 흡수를 방해할 수 있어 보충제와는 시간을 두는 것이 좋습니다.",
    daily: "하루 5~10g(마른 것 기준), 육수로는 1~2장",
    goodPairs: [
      { name: "무", why: "무와 함께 육수를 내면 감칠맛이 살아납니다" },
      { name: "미역", why: "미역과 함께 먹으면 알긴산과 미네랄을 보충합니다" }
    ],
    badPairs: [
      { name: "갑상선 질환·요오드 과다", why: "요오드가 높아 갑상선 질환이 있으면 과량을 피하고 상의하세요" }
    ],
    dishes: [
      { name: "다시마 육수", tip: "채소·국·국물 요리에 쓰는 기본 맑은 육수" },
      { name: "다시마 초무침", tip: "새콤한 초장에 다시마를 무쳐요" },
      { name: "다시마 튀각", tip: "바삭하게 튀긴 다시마를 간식·반찬으로" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 국립수산과학원 표준수산물성분표(2023)"
  },
  {
    id: "parae", name: "파래", en: "Sea Lettuce", emoji: "🌿", category: "단백질·해산물", season: "봄·겨울",
    summary: "철분과 칼슘이 풍부한 짙은 녹색 해조류",
    per100g: { kcal: 26, carbs: 3.4, protein: 2.9, fat: 0.3, fiber: 3.0 },
    micros: [
      { name: "철", amount: "2.5", unit: "mg" },
      { name: "칼슘", amount: "180", unit: "mg" },
      { name: "비타민 A", amount: "150", unit: "µg RAE" }
    ],
    tags: ["간건강", "장건강", "항산화"],
    benefits: "철분과 칼슘이 풍부해 빈혈 예방과 뼈 건강에 좋습니다. 식이섬유와 엽록소·폴리페놀이 장 운동과 항산화, 간 건강에 기여하며 저열량이라 부담 없이 먹을 수 있습니다.",
    cautions: "염분이 있어 국물·무침 간을 신경 쓰고 고혈압 환자는 양을 조절하세요. 요오드가 있어 갑상선 질환이 있으면 과량을 피하고, 해조류 알레르기 체질은 주의하세요.",
    daily: "하루 30~100g",
    goodPairs: [
      { name: "마늘", why: "마늘의 향이 파래 특유의 냄새를 잡아 줍니다" },
      { name: "참기름", why: "참기름이 파래의 철분과 지용성 비타민 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "갑상선 질환·고혈압", why: "요오드와 염분이 있어 갑상선 질환·고혈압 환자는 양을 조절하세요" }
    ],
    dishes: [
      { name: "파래 무침", tip: "마늘과 참기름으로 고소하게 무쳐요" },
      { name: "파래 국", tip: "된장 국물에 파래를 풀어 넣은 시원한 국" },
      { name: "파래 전", tip: "파래와 부침가루로 노릇하게 부쳐요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 국립수산과학원 표준수산물성분표(2023)"
  },
  {
    id: "beef_sirloin", name: "소고기 등심", en: "Beef Sirloin", emoji: "🥩", category: "단백질·해산물", season: "연중",
    summary: "마블링과 단백질·철분이 풍부한 소고기 등심",
    per100g: { kcal: 254, carbs: 0, protein: 18.6, fat: 19.6, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.6", unit: "g" },
      { name: "철", amount: "2.5", unit: "mg" },
      { name: "아연", amount: "4.5", unit: "mg" }
    ],
    tags: ["근육·뼈", "피로회복", "면역"],
    benefits: "양질의 단백질과 철분(헴철), 아연이 풍부해 근육 생성과 빈혈 예방, 피로 회복, 면역 기능에 크게 기여합니다. 비타민 B12와 크레아틴도 에너지 대사와 근력 유지에 도움을 줍니다.",
    cautions: "포화지방과 열량이 높아 과식하면 혈중 콜레스테롤과 체중 관리에 부담이 됩니다. 붉은 고기를 많이 먹으면 대장 건강에 좋지 않으니 주 2~3회, 1회 100~150g 정도로 조절하세요. 고혈압·고지혈증 환자는 기름기 적은 부위를 고르는 것이 좋습니다.",
    daily: "하루 100~150g(주 2~3회 이내)",
    goodPairs: [
      { name: "마늘", why: "마늘의 유황 화합물이 고기 소화와 혈관 건강을 돕습니다" },
      { name: "브로콜리", why: "브로콜리의 식이섬유와 비타민 C가 균형을 맞춥니다" }
    ],
    badPairs: [
      { name: "고지혈증·대장 건강", why: "포화지방이 높아 과식하지 말고 기름기 적은 부위로 조절하세요" }
    ],
    dishes: [
      { name: "등심 스테이크", tip: "겉을 바삭하게, 속은 촉촉하게 굽는 스테이크" },
      { name: "소고기 불고기", tip: "간장 양념에 재워 부드럽게 볶아요" },
      { name: "등심 샐러드", tip: "구운 등심과 채소를 곁들인 한 그릇" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(축산물) · USDA FoodData Central"
  },
  {
    id: "pork_neck", name: "돼지 목살", en: "Pork Neck", emoji: "🥩", category: "단백질·해산물", season: "연중",
    summary: "고소한 지방과 단백질이 균형 잡힌 돼지 목살",
    per100g: { kcal: 176, carbs: 0, protein: 18.5, fat: 11.0, fiber: 0 },
    micros: [
      { name: "단백질", amount: "18.5", unit: "g" },
      { name: "비타민 B1", amount: "0.6", unit: "mg" },
      { name: "아연", amount: "2.5", unit: "mg" }
    ],
    tags: ["근육·뼈", "피로회복", "면역"],
    benefits: "단백질과 비타민 B1이 풍부해 근육 유지와 탄수화물 대사, 피로 회복에 도움을 줍니다. 아연과 철분이 면역과 빈혈 예방에 기여하고, 고소한 지방이 포만감을 줍니다.",
    cautions: "지방과 포화지방이 높아 과식하면 체중과 혈중 콜레스테롤 관리에 부담이 됩니다. 구이할 때는 불에 직접 닿지 않게 익히고, 고기를 충분히 익혀 드세요. 고혈압 환자는 소금·양념을 줄이는 것이 좋습니다.",
    daily: "하루 100~150g",
    goodPairs: [
      { name: "마늘", why: "마늘의 유황 성분이 돼지고기 소화와 피로 회복을 돕습니다" },
      { name: "김치", why: "김치의 유산균과 식이섬유가 기름진 맛을 잡아 줍니다" }
    ],
    badPairs: [
      { name: "고지혈증·고혈압", why: "포화지방과 나트륨이 높아 양을 줄이고 소금·양념을 조절하세요" }
    ],
    dishes: [
      { name: "목살 구이", tip: "겉을 바삭하게 구워 고소함을 살려요" },
      { name: "목살 김치찌개", tip: "묵은지와 함께 끓인 얼큰한 찌개" },
      { name: "목살 스테이크", tip: "허브 소금으로 담백하게 구워요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4(축산물) · USDA FoodData Central"
  },
  /* ---------------- 발효·건강식품 (22) ---------------- */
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
    dishes: [
      { name: "김치찌개", tip: "두부·돼지고기와 끓여 단백질·유산균" },
      { name: "김치볶음밥", tip: "식은밥·달걀로 빠른 한 끼" },
      { name: "김치전", tip: "기름은 적게 얇게 부쳐 간식으로" }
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
    dishes: [
      { name: "그릭요거트볼", tip: "견과·베리 토핑으로 단백질 간식" },
      { name: "그릭요거트 드레싱", tip: "레몬·허브와 섞어 샐러드에" },
      { name: "그릭요거트 오트밀", tip: "오트밀에 얹어 아침 단백질 보충" }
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
    dishes: [
      { name: "낫또밥", tip: "따뜻한 밥에 간장·겨자로 비타민 K·낫또키나아제" },
      { name: "낫또 아보카도", tip: "아보카도와 섞어 좋은 지방·단백질" },
      { name: "낫또 김치비빔밥", tip: "김치·채소와 비벼 유산균·식이섬유" }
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
    dishes: [
      { name: "된장찌개", tip: "두부·채소로 간을 싱겁게 맞춰요" },
      { name: "된장 쌈장", tip: "된장에 견과·마늘을 넣어 만든 쌈장" },
      { name: "된장 무침", tip: "데친 채소에 된장을 약간만 넣어 나트륨 ↓" }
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
    dishes: [
      { name: "녹차 라떼", tip: "우유·두유에 녹차가루를 타 카테킨·칼슘" },
      { name: "녹차 요거트", tip: "요거트에 섞어 카테킨·유산균" },
      { name: "녹차밥", tip: "밥 지을 때 소량 넣어 은은한 향" }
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
    dishes: [
      { name: "생강차", tip: "얇게 썰어 끓여 목 보습·진저롤" },
      { name: "생강청", tip: "꿀에 절여 따뜻한 물에 소량 타서" },
      { name: "생강 대추차", tip: "대추와 함께 따뜻하게 끓여요" }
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
    dishes: [
      { name: "강황밥", tip: "소량 넣어 노란 밥, 후추와 함께 흡수 ↑" },
      { name: "강황 라떼(골든밀크)", tip: "우유·계피와 끓여 쿠르쿠민" },
      { name: "강황 요거트 닭가슴살", tip: "강황·요거트에 재워 구워요" }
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
    dishes: [
      { name: "꿀 레몬차", tip: "따뜻한 물에 꿀·레몬을 소량" },
      { name: "꿀 토스트", tip: "통곡물 빵에 얇게 발라 에너지 보충" },
      { name: "꿀 요거트", tip: "요거트에 소량 곁들여 설탕 대신" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "cheonggukjang", name: "청국장", en: "Cheonggukjang", emoji: "🍲", category: "발효·건강식품", season: "연중",
    summary: "삶은 콩을 고초균으로 발효한 한국 발효콩 — 바실러스균·나또키나아제",
    per100g: { kcal: 217, carbs: 12.8, protein: 20.8, fat: 9.6, fiber: 8.8 },
    micros: [
      { name: "칼슘", amount: "137", unit: "mg" },
      { name: "철", amount: "4.6", unit: "mg" },
      { name: "마그네슘", amount: "170", unit: "mg" }
    ],
    tags: ["장건강", "혈압", "면역", "근육·뼈"],
    benefits: "고초균(바실러스균)이 장내 유익균을 늘려 장 건강과 배변에 도움을 주고, 나또키나아제가 혈전 형성과 혈압 관리에 기여합니다. 콩 단백질이 아미노산으로 잘 흡수되고, 이소플라본·식이섬유(8.8g)·칼슘이 풍부합니다.",
    cautions: "나트륨이 높아(1,135mg/100g) 국물은 적게 먹고 간은 싱겁게 맞추세요. 퓨린이 있어 통풍 환자는 적당량만, 맛·냄새가 강해 처음엔 소량부터 드세요.",
    daily: "하루 30~50g(찌개·장으로)",
    goodPairs: [
      { name: "두부·버섯", why: "청국장찌개로 칼슘·단백질·식이섬유를 보충합니다" },
      { name: "김치·채소", why: "유산균·식이섬유와 함께 장 건강을 돕습니다" }
    ],
    badPairs: [
      { name: "통풍 환자", why: "퓨린이 있어 과량 섭취를 피하고 국물은 적게" }
    ],
    dishes: [
      { name: "청국장찌개", tip: "두부·버섯 넣고 싱겁게 끓여 간은 적게" },
      { name: "청국장 비빔밥", tip: "데운 밥에 채소·김을 곁들여" },
      { name: "청국장 가루 두유", tip: "가루를 두유에 타 마시기" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "vinegar", name: "현미식초", en: "Brown rice vinegar", emoji: "🍶", category: "발효·건강식품", season: "연중",
    summary: "현미를 발효시킨 천연발효식초 — 식초산과 미량 아미노산",
    per100g: { kcal: 17, carbs: 4.2, protein: 0.1, fat: 0, fiber: 0 },
    micros: [
      { name: "초산(아세트산)", amount: "4.5", unit: "g" },
      { name: "칼륨", amount: "19", unit: "mg" },
      { name: "아미노산", amount: "풍부", unit: "" }
    ],
    tags: ["혈당", "혈압", "체중관리", "장건강"],
    benefits: "식초산(아세트산)이 식후 혈당 상승을 완만하게 하고 포만감을 돕습니다. 또한 신맛이 위산 분비를 자극해 소화를 돕고, 현미 발효 과정에서 생긴 아미노산·폴리페놀이 항산화에 기여합니다.",
    cautions: "원액을 그대로 마시면 치아 에나멜과 식도가 상할 수 있어 반드시 물에 희석하고 빨대로 마신 뒤 물로 입안을 헹구세요. 위궤양·역류성식도염이 있으면 피하고, 시중 단맛 식초음료는 당이 많으니 확인하세요.",
    daily: "하루 1~2큰술(15~30ml), 물에 희석해서",
    goodPairs: [
      { name: "물·꿀 소량", why: "물에 희석해 식전에 소량 마시면 좋습니다" },
      { name: "샐러드", why: "드레싱으로 올리브유와 함께 쓰면 새콤하게" }
    ],
    badPairs: [
      { name: "위궤양·역류성식도염", why: "산도가 높아 증상을 악화시킬 수 있어 피하세요" }
    ],
    dishes: [
      { name: "현미식초 물", tip: "물 1컵에 1큰술 희석해 식전에 소량" },
      { name: "초무침 샐러드", tip: "올리브유·식초 드레싱으로 채소에" },
      { name: "식초 장아찌", tip: "오이·무를 식초에 절여 새콤한 반찬" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "cinnamon", name: "계피", en: "Cinnamon", emoji: "🪵", category: "발효·건강식품", season: "연중",
    summary: "향신료 — 신남알데하이드와 망간이 풍부한 계피가루",
    per100g: { kcal: 247, carbs: 80.6, protein: 4.0, fat: 1.2, fiber: 53.1 },
    micros: [
      { name: "망간", amount: "17.5", unit: "mg" },
      { name: "칼슘", amount: "1002", unit: "mg" },
      { name: "철", amount: "8.3", unit: "mg" }
    ],
    tags: ["혈당", "항산화", "혈압", "면역"],
    benefits: "신남알데하이드 등 폴리페놀이 인슐린 감수성과 식후 혈당·혈압 관리에 도움을 줄 수 있습니다. 망간(17.5mg)·칼슘·철이 뼈와 대사에 기여하고, 향이 위장 운동과 소화를 돕습니다.",
    cautions: "시나몬(카시아 계피)에는 쿠마린이 있어 하루 1작은술(2~3g) 이상 장기 복용하면 간에 부담이 될 수 있습니다. 간 질환·항응고제 복용자는 전문가와 상의하고, 계피 향신료 알레르기에도 주의하세요.",
    daily: "하루 1/2~1작은술(1~3g)",
    goodPairs: [
      { name: "귀리·요거트", why: "식후 혈당을 완만하게 하고 향을 더합니다" },
      { name: "강황·우유", why: "골든밀크로 항산화 시너지를 냅니다" }
    ],
    badPairs: [
      { name: "항응고제", why: "쿠마린·혈액 응고 영향 가능성이 있어 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "계피 우유(골든밀크)", tip: "우유·강황 소량과 끓여 향긋하게" },
      { name: "계피 오트밀", tip: "오트밀·요거트에 뿌려 혈당 부담 ↓" },
      { name: "계피 사과구이", tip: "사과를 구워 계피가루를 뿌려" }
    ],
    source: "USDA FoodData Central"
  },
  {
    id: "blackgarlic", name: "흑마늘", en: "Black garlic", emoji: "🧄", category: "발효·건강식품", season: "연중",
    summary: "마늘을 60~80℃에서 숙성한 흑마늘 — S-알릴시스테인과 항산화 폴리페놀",
    per100g: { kcal: 210, carbs: 43.0, protein: 8.3, fat: 0.5, fiber: 4.0 },
    micros: [
      { name: "S-알릴시스테인(SAC)", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "1200", unit: "mg" },
      { name: "칼슘", amount: "27", unit: "mg" }
    ],
    tags: ["항산화", "면역", "피로회복", "혈압"],
    benefits: "숙성 과정에서 생긴 S-알릴시스테인(SAC)과 증가한 폴리페놀이 생마늘보다 높은 항산화·항염 작용을 보여 면역과 혈관·피로 관리에 기여합니다. 매운 자극이 줄어 위가 약한 사람도 먹기 쉽습니다.",
    cautions: "당분이 생마늘보다 늘어 당뇨·체중 관리 중이면 하루 1~2쪽으로 제한하세요. 항응고제·항혈소판제·혈압약 복용 중에는 섭취량을 전문가와 상의하고, 수술 전 2주 전부터는 줄이는 것이 좋습니다.",
    daily: "하루 1~3쪽(약 10~20g)",
    goodPairs: [
      { name: "요거트", why: "유산균과 함께 간단한 항산화를 보충합니다" },
      { name: "채소·나물", why: "식이섬유와 함께 혈압·면역 관리에 도움을 줍니다" }
    ],
    badPairs: [
      { name: "항응고제·수술 전", why: "출혈 경향을 높일 수 있어 섭취량을 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "흑마늘 요거트볼", tip: "잘게 썰어 요거트에 올려 SAC·유산균" },
      { name: "흑마늘밥", tip: "밥 지을 때 2~3쪽 넣어 은은한 단맛" },
      { name: "흑마늘 꿀절임", tip: "꿀에 절여 하루 1쪽씩 간식으로" }
    ],
    source: "농촌진흥청 국립농업과학원(흑마늘 성분 자료) · 식약처 식품영양성분 DB"
  },
  {
    id: "gochujang", name: "고추장", en: "Gochujang", emoji: "🌶️", category: "발효·건강식품", season: "연중",
    summary: "발효 매운맛 양념 — 캡사이신과 유기산이 들어 있어요",
    per100g: { kcal: 240, carbs: 48.0, protein: 6.0, fat: 2.0, fiber: 3.0 },
    micros: [
      { name: "나트륨", amount: "2800", unit: "mg" },
      { name: "캡사이신", amount: "풍부", unit: "" },
      { name: "베타카로틴", amount: "800", unit: "µg" }
    ],
    tags: ["면역", "체중관리", "항산화"],
    benefits: "발효 과정에서 생성된 유기산과 효소가 소화와 장 건강에 도움을 주고, 캡사이신이 신진대사와 포만감을 높여 체중 관리에 기여합니다. 베타카로틴과 폴리페놀이 항산화에도 도움을 줍니다.",
    cautions: "나트륨이 높아 고혈압·신장 질환자는 한 큰술 이내로 양을 조절하고 국물은 적게 드세요. 매운맛이 위를 자극할 수 있어 위염·역류성 식도염 환자는 주의하고, 당분이 있어 당뇨병 환자도 양을 조절하세요.",
    daily: "하루 1~2큰술(15~30g)",
    goodPairs: [
      { name: "두부", why: "두부의 담백한 단백질과 고추장 양념이 잘 어울립니다" },
      { name: "더덕", why: "더덕구이에 고추장 양념을 더하면 풍미가 살아납니다" }
    ],
    badPairs: [
      { name: "고혈압·신장 질환", why: "나트륨이 높아 한 큰술 이내로 조절하고 국물은 적게 드세요" }
    ],
    dishes: [
      { name: "고추장 비빔밥", tip: "고추장 양념으로 비벼 먹는 한 그릇" },
      { name: "고추장 떡볶이", tip: "고추장 양념으로 국물 떡볶이를 끓여요" },
      { name: "고추장 멸치볶음", tip: "고추장 양념으로 매콤달콤하게 볶아요" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "soysauce", name: "양조간장", en: "Brewed Soy Sauce", emoji: "🍶", category: "발효·건강식품", season: "연중",
    summary: "콩을 발효해 만든 기본 양념 간장",
    per100g: { kcal: 64, carbs: 8.0, protein: 7.0, fat: 0.1, fiber: 0 },
    micros: [
      { name: "나트륨", amount: "5800", unit: "mg" },
      { name: "아미노산", amount: "풍부", unit: "" },
      { name: "칼륨", amount: "400", unit: "mg" }
    ],
    tags: ["면역", "항산화", "장건강"],
    benefits: "발효 과정에서 생긴 아미노산과 펩타이드가 감칠맛을 내고, 폴리페놀과 메라노이딘이 항산화에 기여합니다. 소량으로도 풍미를 높여 요리의 소금 사용을 줄이는 데 도움을 줍니다.",
    cautions: "나트륨이 매우 높아 하루 1~2큰술 이내로 사용하고 고혈압·신장 질환자는 저염 간장을 선택하세요. 글루텐이 있어 셀리악병이나 밀 알레르기가 있으면 글루텐프리 간장을 쓰세요.",
    daily: "하루 1~2큰술(15~30ml)",
    goodPairs: [
      { name: "두부", why: "두부부침에 소량의 간장을 더하면 담백한 양념이 됩니다" },
      { name: "달걀", why: "달걀찜에 간장을 조금 넣으면 감칠맛이 살아납니다" }
    ],
    badPairs: [
      { name: "고혈압·신장 질환", why: "나트륨이 매우 높아 저염 간장을 쓰고 양을 줄이세요" }
    ],
    dishes: [
      { name: "간장 달걀조림", tip: "간장 양념에 달걀을 조린 밥반찬" },
      { name: "간장 두부조림", tip: "간장 양념으로 두부를 조려요" },
      { name: "간장 검은콩조림", tip: "간장 양념으로 검은콩을 조린 밥반찬" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "perillaoil", name: "들기름", en: "Perilla Oil", emoji: "🌿", category: "발효·건강식품", season: "연중",
    summary: "알파리놀렌산이 풍부한 고소한 오메가-3 기름",
    per100g: { kcal: 884, carbs: 0, protein: 0, fat: 100, fiber: 0 },
    micros: [
      { name: "알파리놀렌산", amount: "60", unit: "g" },
      { name: "비타민 E", amount: "50", unit: "mg" },
      { name: "오메가-3", amount: "60", unit: "g" }
    ],
    tags: ["혈압", "피부", "항산화"],
    benefits: "알파리놀렌산(오메가-3)이 풍부해 혈중 중성지방과 혈압·혈관 건강에 도움을 줍니다. 비타민 E와 폴리페놀이 항산화에 기여하고 피부·점막을 건강하게 유지하는 데 좋습니다.",
    cautions: "열에 약해 튀김보다는 무침·나물에 마무리로 1~2작은술을 쓰는 것이 좋습니다. 열량이 높아 하루 1~2작은술로 양을 조절하고, 항응고제 복용자는 고용량 섭취를 피하세요. 개봉 후 냉장 보관하세요.",
    daily: "하루 1~2작은술(5~10ml)",
    goodPairs: [
      { name: "시금치", why: "나물에 들기름을 더하면 지용성 비타민 흡수가 높아집니다" },
      { name: "김", why: "김밥·무침에 들기름을 두르면 고소함과 오메가-3를 챙깁니다" }
    ],
    badPairs: [
      { name: "항응고제", why: "오메가-3가 출혈 경향을 높일 수 있어 고용량 섭취를 피하세요" }
    ],
    dishes: [
      { name: "들기름 막국수", tip: "들기름 양념에 비벼 먹는 고소한 국수" },
      { name: "들기름 나물무침", tip: "들기름 향으로 고소하게 무치는 나물" },
      { name: "들기름 김구이", tip: "들기름을 발라 바삭하게 구운 김" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "oliveoil", name: "올리브유", en: "Olive Oil", emoji: "🫒", category: "발효·건강식품", season: "연중",
    summary: "단일불포화지방과 폴리페놀이 풍부한 기름",
    per100g: { kcal: 884, carbs: 0, protein: 0, fat: 100, fiber: 0 },
    micros: [
      { name: "단일불포화지방", amount: "73", unit: "g" },
      { name: "비타민 E", amount: "14", unit: "mg" },
      { name: "폴리페놀", amount: "풍부", unit: "" }
    ],
    tags: ["혈압", "혈당", "항산화"],
    benefits: "올레산 등 단일불포화지방산이 풍부해 LDL 콜레스테롤을 낮추고 HDL을 보호해 혈관·혈압 관리에 도움을 줍니다. 폴리페놀과 비타민 E가 항산화·염증 완화에 기여합니다.",
    cautions: "열량이 높아 하루 2~3큰술(20~30ml) 이내로 사용하세요. 엑스트라버진 올리브유는 발연점이 낮아 튀김보다는 볶음·샐러드·마무리용으로 쓰고, 개봉 후에는 서늘한 곳에 보관하세요.",
    daily: "하루 2~3큰술(20~30ml)",
    goodPairs: [
      { name: "토마토", why: "올리브유가 토마토의 라이코펜 흡수를 높입니다" },
      { name: "브로콜리", why: "지용성 비타민 K 흡수를 돕습니다" }
    ],
    badPairs: [
      { name: "과량 섭취·체중관리", why: "열량이 높아 하루 2~3큰술 이내로 조절하세요" }
    ],
    dishes: [
      { name: "올리브유 토마토 냉파스타", tip: "올리브유와 토마토로 만드는 가벼운 파스타" },
      { name: "올리브유 허브 치킨", tip: "올리브유와 허브로 구운 닭가슴살" },
      { name: "올리브유 샐러드 드레싱", tip: "올리브유와 식초로 만드는 기본 드레싱" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "sesameoil", name: "참기름", en: "Sesame Oil", emoji: "🫗", category: "발효·건강식품", season: "연중",
    summary: "세사몰린과 비타민 E가 들어 있는 고소한 기름",
    per100g: { kcal: 884, carbs: 0, protein: 0, fat: 100, fiber: 0 },
    micros: [
      { name: "세사몰린", amount: "풍부", unit: "" },
      { name: "비타민 E", amount: "30", unit: "mg" },
      { name: "단일불포화지방", amount: "40", unit: "g" }
    ],
    tags: ["혈압", "항산화", "피부"],
    benefits: "참깨의 리그난·세사몰린과 비타민 E가 항산화와 혈관·피부 건강에 도움을 줍니다. 고소한 향이 요리의 풍미를 살려 적은 양으로도 만족감을 주고, 나물의 지용성 비타민 흡수를 돕습니다.",
    cautions: "열량이 높아 하루 1~2작은술로 양을 조절하고, 참깨 알레르기가 있으면 피하세요. 참기름은 가열보다는 마무리용으로 쓰고 개봉 후 냉장 보관하면 산패를 줄일 수 있습니다.",
    daily: "하루 1~2작은술(5~10ml)",
    goodPairs: [
      { name: "시금치", why: "시금치 나물에 참기름을 더하면 베타카로틴 흡수가 높아집니다" },
      { name: "김", why: "김에 참기름을 바르면 고소함과 지용성 성분을 챙깁니다" }
    ],
    badPairs: [
      { name: "참깨 알레르기", why: "참깨 알레르기가 있으면 피하세요" }
    ],
    dishes: [
      { name: "참기름 비빔밥", tip: "참기름을 둘러 고소하게 비비는 밥" },
      { name: "참기름 나물무침", tip: "참기름의 고소함으로 무치는 나물" },
      { name: "참기름 김자반", tip: "참기름과 소금으로 볶은 김자반" }
    ],
    source: "농촌진흥청 국가표준식품성분 DB 10.4 · 식약처 식품영양성분 DB"
  },
  {
    id: "flaxseedoil", name: "아마씨유", en: "Flaxseed Oil", emoji: "🌾", category: "발효·건강식품", season: "연중",
    summary: "알파리놀렌산이 많은 오메가-3 기름",
    per100g: { kcal: 884, carbs: 0, protein: 0, fat: 100, fiber: 0 },
    micros: [
      { name: "알파리놀렌산", amount: "53", unit: "g" },
      { name: "리그난", amount: "풍부", unit: "" },
      { name: "비타민 E", amount: "0.5", unit: "mg" }
    ],
    tags: ["혈압", "항산화", "피부"],
    benefits: "알파리놀렌산(오메가-3)이 풍부해 혈중 중성지방과 염증·혈압 관리에 도움을 줄 수 있습니다. 리그난과 폴리페놀이 항산화에 기여하고 피부·점막 건강에도 좋습니다.",
    cautions: "산패되기 쉬워 반드시 냉장 보관하고 가열하지 말고 샐러드·요거트에 1작은술 정도만 사용하세요. 항응고제 복용자는 고용량 섭취를 피하고, 견과·씨앗 알레르기가 있으면 주의하세요.",
    daily: "하루 1작은술(5ml)",
    goodPairs: [
      { name: "그릭요거트", why: "요거트에 아마씨유를 조금 넣으면 오메가-3를 보충합니다" },
      { name: "오트밀", why: "오트밀에 아마씨유를 더하면 지방산 균형이 좋아집니다" }
    ],
    badPairs: [
      { name: "항응고제", why: "오메가-3가 출혈 경향을 높일 수 있어 고용량을 피하세요" }
    ],
    dishes: [
      { name: "아마씨유 샐러드 드레싱", tip: "가열하지 않고 상큼하게 만드는 드레싱" },
      { name: "아마씨유 요거트볼", tip: "아마씨유를 더한 영양 요거트볼" },
      { name: "아마씨유 오트밀", tip: "아마씨유를 더한 아침 오트밀" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "cacaonibs", name: "카카오닙스", en: "Cacao Nibs", emoji: "🍫", category: "발효·건강식품", season: "연중(수입)",
    summary: "플라바놀과 마그네슘이 풍부한 카카오 알갱이",
    per100g: { kcal: 540, carbs: 42.0, protein: 13.5, fat: 36.0, fiber: 20.0 },
    micros: [
      { name: "식이섬유", amount: "20.0", unit: "g" },
      { name: "마그네슘", amount: "250", unit: "mg" },
      { name: "플라바놀", amount: "풍부", unit: "" }
    ],
    tags: ["혈압", "항산화", "수면·집중"],
    benefits: "카카오 플라바놀이 혈관 내피 기능과 혈압 관리에 도움을 줄 수 있고, 마그네슘과 철분이 신경·근육과 피로 회복에 기여합니다. 식이섬유가 풍부해 장 건강과 포만감에도 좋습니다.",
    cautions: "카페인·테오브로민이 있어 늦은 오후나 밤에 많이 먹으면 잠들기 어려울 수 있으니 오전에 소량 드세요. 열량이 있어 하루 1~2큰술로 양을 조절하고, 카카오 알레르기나 역류성 식도염이 있으면 주의하세요.",
    daily: "하루 1~2큰술(5~10g)",
    goodPairs: [
      { name: "바나나", why: "바나나와 함께 먹으면 마그네슘과 칼륨을 보충합니다" },
      { name: "그릭요거트", why: "카카오닙스를 요거트에 올리면 항산화와 단백질을 함께 챙깁니다" }
    ],
    badPairs: [
      { name: "수면 장애·역류성 식도염", why: "카페인과 테오브로민이 있어 늦은 시간이나 역류성 식도염이 있으면 양을 줄이세요" }
    ],
    dishes: [
      { name: "카카오닙스 스무디", tip: "카카오닙스를 넣어 만든 초콜릿 스무디" },
      { name: "카카오닙스 요거트볼", tip: "카카오닙스를 올린 고소한 요거트볼" },
      { name: "카카오닙스 에너지볼", tip: "카카오닙스와 견과로 만든 에너지볼" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "propolis", name: "프로폴리스", en: "Propolis", emoji: "🍯", category: "발효·건강식품", season: "연중",
    summary: "플라보노이드가 풍부한 벌집 유래 건강식품",
    per100g: { kcal: 300, carbs: 70.0, protein: 3.0, fat: 2.0, fiber: 1.0 },
    micros: [
      { name: "플라보노이드", amount: "풍부", unit: "" },
      { name: "아르테필린 C", amount: "풍부", unit: "" },
      { name: "카페산 유도체", amount: "풍부", unit: "" }
    ],
    tags: ["면역", "항산화", "피부"],
    benefits: "플라보노이드와 카페산 유도체가 풍부해 항산화와 면역, 구강·목 건강에 도움을 줄 수 있습니다. 벌집에서 온 천연 물질로 상처 회복과 피부 건강에도 활용되며 철저히 정제된 제품이 안전합니다.",
    cautions: "벌꿀·벌침 알레르기가 있으면 심한 알레르기 반응이 생길 수 있어 피하세요. 원액은 자극이 강해 물에 희석하거나 제품 표시량을 따르고, 아스피린 알레르기·임신·수유부는 전문가와 상의하세요. 어린이에게는 권하지 않습니다.",
    daily: "하루 5~15방울(제품 표시량)",
    goodPairs: [
      { name: "꿀", why: "꿀에 희석해 목을 부드럽게 하며 먹기 좋습니다" },
      { name: "생강", why: "생강차에 프로폴리스를 한 방울 더하면 목 보호에 좋습니다" }
    ],
    badPairs: [
      { name: "벌 알레르기", why: "벌꿀·벌침 알레르기가 있으면 심한 반응이 생길 수 있어 피하세요" }
    ],
    dishes: [
      { name: "프로폴리스 꿀물", tip: "프로폴리스를 꿀물에 풀어 마시는 음료" },
      { name: "프로폴리스 요거트볼", tip: "프로폴리스를 한 방울 더한 요거트볼" },
      { name: "프로폴리스 레몬물", tip: "레몬과 프로폴리스를 더한 상큼한 물" }
    ],
    source: "식약처 식품영양성분 DB · 농촌진흥청 국가표준식품성분 DB 10.4"
  },
  {
    id: "spirulina", name: "스피룰리나", en: "Spirulina", emoji: "🍵", category: "발효·건강식품", season: "연중",
    summary: "단백질과 철분이 매우 풍부한 미세조류",
    per100g: { kcal: 290, carbs: 23.9, protein: 57.5, fat: 7.7, fiber: 3.6 },
    micros: [
      { name: "단백질", amount: "57.5", unit: "g" },
      { name: "철", amount: "28.5", unit: "mg" },
      { name: "베타카로틴", amount: "400", unit: "µg" }
    ],
    tags: ["면역", "항산화", "체중관리"],
    benefits: "단백질이 60%에 가까워 필수 아미노산과 철분, 베타카로틴을 보충할 수 있습니다. 피코시아닌이 항산화·염증 완화에 기여하고, 식이섬유와 영양 밀도로 포만감과 체중 관리에 도움을 줍니다.",
    cautions: "요오드와 철분이 높아 갑상선 질환이나 철분 과잉증이 있으면 전문가와 상의하세요. 페닐케톤뇨증(PKU) 환자는 페닐알라닌을 고려해야 하고, 미세조류 알레르기 체질은 주의하세요. 하루 1~3g의 소량부터 시작하세요.",
    daily: "하루 1~3g(1/2~1작은술)",
    goodPairs: [
      { name: "바나나", why: "스피룰리나의 철분과 바나나를 함께 스무디로 마시면 부담이 적습니다" },
      { name: "레몬", why: "레몬즙이 특유의 풋내를 줄여 줍니다" }
    ],
    badPairs: [
      { name: "갑상선 질환·PKU", why: "요오드가 높고 페닐알라닌이 있어 해당 질환이 있으면 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "스피룰리나 스무디", tip: "스피룰리나를 넣은 초록빛 스무디" },
      { name: "스피룰리나 요거트볼", tip: "스피룰리나를 섞은 초록 요거트볼" },
      { name: "스피룰리나 레몬물", tip: "레몬으로 풋내를 잡은 스피룰리나 물" }
    ],
    source: "USDA FoodData Central · 식약처 식품영양성분 DB"
  },
  {
    id: "redginseng", name: "홍삼", en: "Red Ginseng", emoji: "🌿", category: "발효·건강식품", season: "연중",
    summary: "진세노사이드가 풍부한 기력 보양 건강식품",
    per100g: { kcal: 290, carbs: 65.0, protein: 4.0, fat: 0.5, fiber: 3.0 },
    micros: [
      { name: "진세노사이드", amount: "풍부", unit: "" },
      { name: "식이섬유", amount: "3.0", unit: "g" },
      { name: "칼륨", amount: "300", unit: "mg" }
    ],
    tags: ["면역", "피로회복", "수면·집중"],
    benefits: "진세노사이드가 면역 기능과 피로 회복, 집중력에 도움을 줄 수 있습니다. 혈액 순환과 항산화에도 기여한다고 알려져 있으며, 홍삼차·청으로 간편하게 섭취할 수 있습니다.",
    cautions: "열이 많거나 불면·가슴 두근거림이 생기면 양을 줄이고, 고혈압 약·당뇨 약·항응고제 복용 중이면 전문가와 상의하세요. 임신·수유부와 어린이는 제품 표시를 확인하고, 카페인과 함께 과량 섭취하지 마세요.",
    daily: "하루 1~3g(제품 표시량)",
    goodPairs: [
      { name: "꿀", why: "홍삼청에 꿀을 더하면 쓴맛이 줄고 먹기 좋습니다" },
      { name: "생강", why: "홍삼차에 생강을 더하면 몸을 따뜻하게 해 줍니다" }
    ],
    badPairs: [
      { name: "고혈압 약·항응고제", why: "약물과 상호작용 가능성이 있어 복용 중이면 전문가와 상의하세요" }
    ],
    dishes: [
      { name: "홍삼차", tip: "홍삼을 우려낸 따뜻한 보양차" },
      { name: "홍삼청", tip: "홍삼을 꿀에 절여 간편하게 먹는 청" },
      { name: "홍삼 요거트볼", tip: "홍삼청을 더한 보양 요거트볼" }
    ],
    source: "식약처 식품영양성분 DB · 농촌진흥청 국가표준식품성분 DB 10.4"
  }
];

if (typeof window !== "undefined") {
  window.FOODS = FOODS;
}
