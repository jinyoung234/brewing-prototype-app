// data.js — Brew Master 데이터 + "Coffee Compass" 맛 예측 엔진.
// Plain JS. 모든 것을 window.BW 에 부착.

(function () {
  // ── 맛 축 (오각형) ────────────────────────────────────────────
  const AXES = [
    { key: 'sweet',  label: '단맛',   color: 'var(--taste-sweet)' },
    { key: 'acid',   label: '신맛',   color: 'var(--taste-acid)' },
    { key: 'clean',  label: '클린컵', color: 'var(--taste-clean)' },
    { key: 'body',   label: '바디감', color: 'var(--taste-body)' },
    { key: 'bitter', label: '쓴맛',   color: 'var(--taste-bitter)' },
  ];

  // 변수 범위 + 그라인더 클릭 환산(코만단테 근사)
  const VARS = {
    temp:  { label: '물 온도', unit: '°C', min: 84, max: 96, step: 1, base: 92 },
    grind: { label: '분쇄도',  unit: 'μm', min: 600, max: 1100, step: 20, base: 800,
             clicks: (um) => Math.round((um - 400) / 28) },
    dose:  { label: '원두량',  unit: 'g',  min: 12, max: 24, step: 0.5, base: 16 },
    ratio: { label: '물 비율', unit: ':1', min: 13, max: 18, step: 0.5, base: 16 },
  };

  // ── Coffee Compass: 변수 → 5축 맛(0..1) ──────────────────────
  function predict(v) {
    const clamp = (x) => Math.max(0.08, Math.min(1, x));
    const dT = (v.temp - VARS.temp.base) / 6;
    const dG = (v.grind - VARS.grind.base) / 250;
    const dD = (v.dose - VARS.dose.base) / 6;
    const dR = (v.ratio - VARS.ratio.base) / 3;
    const vTime = (v.time == null) ? 165 : v.time;
    const dTime = (vTime - 165) / 60;
    const extraction = dT * 0.9 + dTime * 0.7 - dG * 0.6;
    const strength = dD * 0.9 - dR * 0.8;
    return {
      sweet:  clamp(0.55 + extraction * 0.30 - Math.max(0, extraction - 0.6) * 0.5),
      bitter: clamp(0.42 + Math.max(0, extraction) * 0.55 + Math.max(0, dT) * 0.12),
      acid:   clamp(0.55 + dG * 0.45 - extraction * 0.30),
      body:   clamp(0.50 + strength * 0.45 - dG * 0.20),
      clean:  clamp(0.55 + dG * 0.22 - Math.max(0, strength) * 0.30 - Math.max(0, extraction - 0.5) * 0.4),
    };
  }

  // 변수별 한 줄 효과 (텍스트 예측 — 종합 단정 X)
  const VAR_EFFECT = {
    temp:  ['물 온도를 올리면 추출 수율이 높아져 단맛·쓴맛이 함께 강조돼요.', '물 온도를 낮추면 과추출이 줄어 깔끔하고 산뜻해져요.'],
    grind: ['분쇄도를 굵게 하면 추출이 빨라져 산미가 돋보이고 바디감이 가벼워져요.', '분쇄도를 곱게 하면 접촉 면적이 늘어 바디감과 단맛이 진해져요.'],
    dose:  ['원두량을 늘리면 전체 농도(TDS)가 진해져 묵직한 한 잔이 돼요.', '원두량을 줄이면 농도가 가벼워져 차처럼 산뜻해져요.'],
    ratio: ['물 비율을 높이면 더 가볍고 마시기 편한 농도가 돼요.', '물 비율을 낮추면 더 진하고 집중된 맛이 돼요.'],
  };
  function varEffect(key, base, val) {
    if (val === base || !VAR_EFFECT[key]) return null;
    return val > base ? VAR_EFFECT[key][0] : VAR_EFFECT[key][1];
  }
  const VAR_TAG = {
    temp:  ['수율↑ 단맛·쓴맛↑', '과추출↓ 깔끔'], grind: ['산미↑ 바디↓', '바디↑ 단맛↑'],
    dose:  ['농도↑ 묵직', '농도↓ 산뜻'], ratio: ['가볍게', '진하게'],
  };
  function varTag(key, base, val) {
    if (val === base || !VAR_TAG[key]) return null;
    return val > base ? VAR_TAG[key][0] : VAR_TAG[key][1];
  }

  // ── 비교 로직: Brew Ratio 기준 농도 변화(%) (PRD 2.2) ─────────
  // 농도 ∝ dose / water = 1 / ratio. 낮은 ratio = 진함.
  function concentrationDelta(baseRatio, newRatio) {
    if (baseRatio === newRatio) return { pct: 0, dir: 0, text: '농도는 거의 같아요.' };
    const pct = Math.round((baseRatio / newRatio - 1) * 100);
    const stronger = newRatio < baseRatio;
    return {
      pct: Math.abs(pct), dir: stronger ? 1 : -1,
      text: stronger
        ? `추출 비율 1:${baseRatio} → 1:${newRatio} · 농도가 약 ${Math.abs(pct)}% 진해져요.`
        : `추출 비율 1:${baseRatio} → 1:${newRatio} · 농도가 약 ${Math.abs(pct)}% 옅어져요.`,
    };
  }

  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.round(s % 60))).padStart(2, '0')}`;
  const waterOf = (steps) => steps.reduce((a, b) => a + b.pour, 0);
  const timeOf = (steps) => (steps.length ? steps[steps.length - 1].at + 40 : 40);

  // ── 원두 보관함 (OCR 스캔으로 채워지는 곳) ────────────────────
  const BEANS = [
    { id: 'ethio', name: '에티오피아 예가체프 코체레', origin: '에티오피아 · 예가체프',
      process: '워시드', roast: '라이트', roaster: '프릳츠 커피', tint: 'var(--coffee-caramel)',
      notes: ['자스민', '베르가못', '레몬'], scanned: true, recRecipe: '하리오 V60 · 92°C · 1:16' },
    { id: 'colo', name: '콜롬비아 핑크버번', origin: '콜롬비아 · 우일라',
      process: '내추럴', roast: '미디엄', roaster: '센터 커피', tint: 'var(--coffee-bean)',
      notes: ['딸기', '흑설탕', '레드와인'], scanned: true, recRecipe: '칼리타 · 90°C · 1:15' },
  ];

  // OCR이 "인식한" 결과 (스캔 데모용) — 수동 보정 단계로 넘어감
  const OCR_RESULT = {
    name: '케냐 키리냐가 AA', origin: '케냐 · 키리냐가',
    process: '워시드', roast: '미디엄 라이트', roaster: '커피 리브레',
    notes: ['블랙커런트', '자몽', '토마토'], recRecipe: 'V60 · 93°C · 1:16',
    raw: ['KENYA KIRINYAGA AA', 'Washed Process', 'Roast: Medium-Light',
          'Notes: Blackcurrant, Grapefruit, Tomato', 'Brew: V60 93C 1:16'],
  };

  // ── 레시피 (내 것 + 커뮤니티) ─────────────────────────────────
  // author.isMe / forkOf(원작자) 로 포크 출처 표기.
  const MY_RECIPES = [
    {
      id: 'r-ethio', title: '에티오피아 예가체프 · 나의 V3', beanId: 'ethio',
      author: { name: '나', isMe: true }, tint: 'var(--coffee-caramel)', type: 'HOT',
      dripper: '오리가미 드리퍼', filter: '카펙 아바카', grinder: '코만단테 C40',
      vars: { temp: 92, grind: 800, dose: 16, ratio: 16 }, version: 3,
      steps: [
        { at: 0,   pour: 40, label: '뜸들이기 (블루밍)', tip: '중심부터 바깥으로 원을 그리며 적셔주세요.' },
        { at: 45,  pour: 80, label: '2차 푸어', tip: '단맛을 결정하는 구간이에요. 가늘게 부어주세요.' },
        { at: 80,  pour: 70, label: '3차 푸어', tip: '' },
        { at: 120, pour: 66, label: '4차 푸어', tip: '물 빠짐을 보며 마무리해주세요.' },
      ],
      note: '플로럴한 향과 베르가못 산미. 어제 내린 건 산미가 조금 날카로웠음.',
      updated: '어제', rating: 4, ratingTag: '향이 좋아요',
    },
    {
      id: 'r-kalita-fork', title: '칼리타 웨이브 · 균형 한 잔', beanId: 'colo',
      author: { name: '나', isMe: true }, forkOf: { name: '카페 모먼트' },
      tint: 'var(--coffee-bean)', type: 'HOT',
      dripper: '칼리타 웨이브 155', filter: '웨이브 필터', grinder: '바라짜 엔코어',
      vars: { temp: 91, grind: 750, dose: 18, ratio: 15 }, version: 1,
      steps: [
        { at: 0,   pour: 40, label: '뜸들이기', tip: '40ml로 30초간 부풀려주세요.' },
        { at: 30,  pour: 90, label: '2차 푸어', tip: '가운데 동전 크기로 유지하며 부어주세요.' },
        { at: 80,  pour: 70, label: '3차 푸어', tip: '' },
        { at: 130, pour: 70, label: '4차 푸어', tip: '수면이 절반쯤 내려가면 부어주세요.' },
      ],
      note: '카페 모먼트 레시피를 가져와 원두량만 늘림.',
      updated: '3일 전', rating: 5, ratingTag: '완벽해요',
    },
  ];

  // 커뮤니티(타인) 레시피 — 홈 피드 + 가져오기/포크 대상
  const COMMUNITY = [
    {
      id: 'c-champ', title: '4:6 메소드 · 밝은 산미', beanId: 'ethio',
      author: { name: '바리스타 정인성' }, avatar: '정', badge: '국가대표', tint: 'var(--coffee-caramel)', type: 'HOT',
      dripper: '하리오 V60', filter: '하리오 전용 필터', grinder: '바라짜 엔코어',
      vars: { temp: 93, grind: 900, dose: 20, ratio: 15 },
      stars: 4.8, downloads: 12840,
      desc: '테츠 카츠야의 4:6 메소드. 앞 2번의 푸어로 단맛·산미 밸런스를, 뒤 3번으로 농도를 잡습니다.',
      steps: [
        { at: 0,   pour: 50, label: '뜸들이기 (블루밍)', tip: '중심부터 바깥으로 원을 그리며 천천히 적셔주세요.' },
        { at: 45,  pour: 70, label: '2차 푸어', tip: '단맛을 결정하는 구간이에요. 가늘게 부어주세요.' },
        { at: 90,  pour: 60, label: '3차 푸어', tip: '' },
        { at: 130, pour: 60, label: '4차 푸어', tip: '농도를 채우는 구간입니다.' },
        { at: 165, pour: 60, label: '5차 푸어', tip: '물 빠짐을 보며 마무리해주세요.' },
      ],
    },
    {
      id: 'c-kalita', title: '칼리타 웨이브 · 균형 잡힌 한 잔', beanId: 'colo',
      author: { name: '카페 모먼트' }, avatar: '모', badge: '인기', tint: 'var(--coffee-bean)', type: 'HOT',
      dripper: '칼리타 웨이브 155', filter: '웨이브 필터', grinder: '코만단테 C40',
      vars: { temp: 91, grind: 750, dose: 18, ratio: 15 },
      stars: 4.6, downloads: 9120,
      desc: '평평한 바닥으로 추출이 고르게 일어나 실패가 적어요. 입문자에게 가장 추천하는 레시피.',
      steps: [
        { at: 0,   pour: 40, label: '뜸들이기', tip: '40ml로 30초간 부풀려주세요.' },
        { at: 30,  pour: 90, label: '2차 푸어', tip: '가운데 동전 크기로 유지하며 부어주세요.' },
        { at: 80,  pour: 70, label: '3차 푸어', tip: '' },
        { at: 130, pour: 70, label: '4차 푸어', tip: '수면이 절반쯤 내려가면 부어주세요.' },
      ],
    },
    {
      id: 'c-ice', title: '아이스 플래시 브루 · 청량한 산미', beanId: 'colo',
      author: { name: '바리스타 한지유' }, avatar: '한', badge: '여름', tint: 'var(--coffee-crema)', type: 'ICE',
      dripper: '하리오 V60', filter: '하리오 전용 필터', grinder: '펠로우 오드',
      vars: { temp: 94, grind: 700, dose: 22, ratio: 9 },
      stars: 4.7, downloads: 7430,
      desc: '얼음 위로 바로 추출하는 급속 냉각 방식. 향이 살아있고 깔끔한 아이스 한 잔.',
      steps: [
        { at: 0,  pour: 50, label: '뜸들이기', tip: '서버에 얼음 120g을 먼저 담아주세요.' },
        { at: 40, pour: 80, label: '2차 푸어', tip: '' },
        { at: 90, pour: 70, label: '3차 푸어', tip: '얼음에 닿아 식는 향을 느껴보세요.' },
      ],
    },
  ];

  // ── 기물 추천 옵션 (드리퍼/필터/그라인더) — 기록 세팅에서 사용 ──
  const SETUP = {
    dripper: ['하리오 V60', '칼리타 웨이브 155', '오리가미 드리퍼', '케멕스', '클레버 드리퍼'],
    filter:  ['하리오 전용 필터', '웨이브 필터', '카펙 아바카', '케멕스 전용 필터'],
    grinder: ['코만단테 C40', '바라짜 엔코어', '타임모어 C3', '펠로우 오드', '1zpresso JX'],
  };

  window.BW = {
    AXES, VARS, predict, feedback: null, varEffect, varTag, concentrationDelta,
    fmt, waterOf, timeOf, BEANS, OCR_RESULT, MY_RECIPES, COMMUNITY, SETUP,
  };
  window.bwFmt = fmt;
})();
