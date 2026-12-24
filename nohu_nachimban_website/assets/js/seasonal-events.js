/*!
 * 노후 나침반 — 공휴일·기념일·계절 자동 애니메이션 엔진 (영구·다년도 반복 · 단일 관리 파일)
 * -----------------------------------------------------------------------------
 * · index.html에서 아래 1줄로 불러옵니다.
 *     <script src="assets/js/seasonal-events.js?v=20261224-season1"></script>
 * · 외부 이미지·폰트·CDN·외부 요청 0건 (100% 순수 CSS / Canvas / SVG)
 * · 모든 노출 시각은 브라우저 시간대와 무관하게 KST(+09:00) 고정 판정
 *     - 시작일 00:00:00+09:00 ~ 종료일 23:59:59+09:00 (양끝 포함)
 * · 2027년 한 해가 아니라 매년 자동 반복되는 3층 구조
 *     ① RECURRING_SOLAR       고정 양력 공휴일·기념일 (MM-DD, 연도 없음) → 2027·2028·2029·2030… 영구 반복
 *     ② RECURRING_AMBIENCE    계절 배경 효과 (MM-DD, 연도 없음 · 겨울 12-24~03-31 연말→연초 걸침) → 매년 영구 반복
 *     ③ EVENTS_BY_YEAR        음력 명절(설날·정월대보름·부처님오신날·추석)·동지·대체공휴일 (연도별 1블록)
 *        - 2027: 우주항공청 「2027년 월력요항」 기준 확정
 *        - 2028~2030: 한국천문연구원 음양력 기준 음력 날짜만 미리 입력(공식 월력요항 발표 전)
 *        - 매년 하반기 우주항공청 월력요항 발표 후 다음 해 블록을 추가·갱신하면 끝 (AI 크레딧 0원)
 * · 두 레이어는 서로 독립: ① 계절 배경(캔버스) ② 기념일 인사 카드(+카드별 effect)
 * · 경건한 날(tone: 'solemn' 또는 'dignified')은 배경 효과를 자동으로 끄고 차분한 배지만 표시
 * · prefers-reduced-motion: reduce → 움직이는 캔버스 미생성, 카드만 정적으로 표시
 * · URL 테스트 파라미터
 *     ?event=YYYY-MM-DD  → 그 날 12:00 KST로 시뮬레이션 미리보기 (2028·2029 등 미래 연도 포함)
 *     ?event=off / ?xmas=off → 모든 카드·효과 강제 끔 (DOM 0개)
 *     ?snow=off (또는 ?ambience=off) → 계절 배경 효과만 끔
 *     ?xmas=preview → 2026-12-24 미리보기(이전 링크 호환)
 * · 새 고정 기념일: RECURRING_SOLAR 배열에 한 항목 추가
 * · 새 음력·대체공휴일: EVENTS_BY_YEAR['연도'] 블록에 추가 → 커밋·푸시
 * -----------------------------------------------------------------------------
 * 2027년 공휴일·대체공휴일 검증 출처 (확인일 2026-12-24):
 *   - 우주항공청 「2027년 월력요항」(공고 제2026-0078호, 2026-06-29)
 *   - 「관공서의 공휴일에 관한 규정」 대통령령 제36290호 (2026 개정: 노동절 5/1 · 제헌절 7/17 공휴일 편입)
 *   - 대체공휴일 7일: 2/9(설날) · 5/3(노동절) · 7/19(제헌절) · 8/16(광복절) · 10/4(개천절) · 10/11(한글날) · 12/27(성탄절)
 *   - 정월대보름 2/21 · 동지 12/22: 한국천문연구원 2027년 달력자료
 * 2028~2030년 음력 날짜 (한국천문연구원 음양력 기준 · 공식 월력요항 발표 전 잠정):
 *   - 2028: 설날 1/27(연휴 1/26~28) · 정월대보름 2/10 · 부처님오신날 5/2 · 추석 10/3(연휴 10/2~4) · 동지 12/21
 *   - 2029: 설날 2/13(연휴 2/12~14) · 정월대보름 2/27 · 부처님오신날 5/20 · 추석 9/22(연휴 9/21~23) · 동지 12/21
 *   - 2030: 설날 2/3(연휴 2/2~4) · 정월대보름 2/17 · 부처님오신날 5/9 · 추석 9/12(연휴 9/11~13) · 동지 12/22
 *   ※ 2028~2030 대체공휴일은 아직 공식 확정 전이라 넣지 않았습니다. (2028년 KASI 잠정 달력자료에는
 *     개천절·추석이 겹치는 10/5이 대체공휴일로 표기되어 있으나, 공식 월력요항 발표 후 확정 반영합니다.)
 */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ===== URL 파라미터 ===== */
  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }
  var eventParam = params ? (params.get('event') || '') : '';
  var xmasParam = params ? (params.get('xmas') || '') : '';
  var snowParam = params ? (params.get('snow') || '') : '';
  var ambienceParam = params ? (params.get('ambience') || '') : '';

  // ?event=off · ?xmas=off → 모든 카드·효과 강제 끔 (스타일·DOM 전혀 만들지 않음)
  if (eventParam === 'off' || xmasParam === 'off') return;

  /* ===== KST 시각 판정 ===== */
  var now = Date.now();
  var simulatedDate = '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(eventParam)) {
    var simMs = Date.parse(eventParam + 'T12:00:00+09:00');
    if (!isNaN(simMs)) { now = simMs; simulatedDate = eventParam; }
  } else if (xmasParam === 'preview') {
    now = Date.parse('2026-12-24T12:00:00+09:00');
    simulatedDate = '2026-12-24';
  }

  // 브라우저 시간대와 무관하게 KST(+09:00) 달력 날짜 계산
  var kstDate = new Date(now + 9 * 3600 * 1000);
  var kstYear = kstDate.getUTCFullYear();
  var kstMonth = kstDate.getUTCMonth() + 1;
  var kstDay = kstDate.getUTCDate();
  var mdNum = kstMonth * 100 + kstDay;

  var ambienceOff = snowParam === 'off' || ambienceParam === 'off';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* =====================================================================
   * ① 고정 양력 공휴일·기념일 — 연도 없이 MM-DD 범위, 매년 영구 자동 반복
   * ===================================================================== */
  var RECURRING_SOLAR = [
    {
      id: 'newyear',
      startMD: '01-01', endMD: '01-03',
      tone: 'festive', effect: 'goldSparkle',
      badge: '🌅 새해 · 1월 1일~3일',
      title: '🌅 새해 복 많이 받으세요!',
      subtitle: '새해에도 건강과 평안이 가득하시길',
      signature: '노후 나침반 드림',
      watermark: '🌅',
      ariaLabel: '새해 인사'
    },
    {
      id: 'samiljeol',
      startMD: '03-01', endMD: '03-01',
      tone: 'solemn', effect: null,
      badge: '🇰🇷 3·1절',
      title: '🇰🇷 3·1절',
      subtitle: '순국선열의 숭고한 뜻을 기립니다',
      signature: '노후 나침반 드림',
      emblem: 'taegeuk',
      ariaLabel: '3·1절 기념 인사'
    },
    {
      id: 'labor-day',
      startMD: '05-01', endMD: '05-01',
      tone: 'warm', effect: 'goldSparkle',
      badge: '🌷 노동절 · 5월 1일',
      title: '🌷 노동절, 수고 많으셨습니다',
      subtitle: '땀 흘려 일해 온 모든 분께 존경과 감사를 전합니다',
      signature: '노후 나침반 드림',
      watermark: '🌷',
      ariaLabel: '노동절 인사'
    },
    {
      id: 'childrens-day',
      startMD: '05-05', endMD: '05-05',
      tone: 'festive', effect: 'goldSparkle',
      badge: '🎈 어린이날 · 5월 5일',
      title: '🎈 어린이날, 행복 가득한 하루',
      subtitle: '아이들의 환한 웃음이 가득한 하루 되세요',
      signature: '노후 나침반 드림',
      watermark: '🎈',
      ariaLabel: '어린이날 인사'
    },
    {
      id: 'parents-day',
      startMD: '05-08', endMD: '05-08',
      tone: 'warm', effect: null,
      badge: '🌺 어버이날 · 5월 8일',
      title: '🌺 어버이날, 늘 감사합니다',
      subtitle: '부모님의 크신 사랑에 감사드리며, 늘 건강하시길 바랍니다',
      signature: '노후 나침반 드림',
      watermark: '🌺',
      ariaLabel: '어버이날 인사'
    },
    {
      id: 'teachers-day',
      startMD: '05-15', endMD: '05-15',
      tone: 'warm', effect: null,
      badge: '🌷 스승의 날 · 5월 15일',
      title: '🌷 스승의 날, 감사한 마음을 전합니다',
      subtitle: '가르침의 은혜를 기억하며, 선생님께 감사드립니다',
      signature: '노후 나침반 드림',
      watermark: '🌷',
      ariaLabel: '스승의 날 인사'
    },
    {
      id: 'memorial-day',
      startMD: '06-06', endMD: '06-06',
      tone: 'solemn', effect: null,
      badge: '🕯️ 현충일 · 6월 6일 추모',
      title: '🕯️ 현충일 — 순국선열을 기립니다',
      subtitle: '나라를 위해 목숨 바친 순국선열과 호국영령을 추모합니다',
      signature: '노후 나침반 드림',
      watermark: '🕯️',
      ariaLabel: '현충일 추모 인사'
    },
    {
      id: 'constitution-day',
      startMD: '07-17', endMD: '07-17',
      tone: 'dignified', effect: null,
      badge: '📜 제헌절 · 7월 17일',
      title: '📜 제헌절, 헌법의 뜻을 되새깁니다',
      subtitle: '국가와 국민의 기본을 세운 헌법의 정신을 기립니다',
      signature: '노후 나침반 드림',
      watermark: '📜',
      ariaLabel: '제헌절 인사'
    },
    {
      id: 'liberation-day',
      startMD: '08-15', endMD: '08-15',
      tone: 'solemn', effect: null,
      badge: '🇰🇷 광복절 · 8월 15일',
      title: '🇰🇷 광복절',
      subtitle: '조국의 빛을 되찾은 날, 그 숭고한 뜻을 기립니다',
      signature: '노후 나침반 드림',
      emblem: 'taegeuk',
      ariaLabel: '광복절 기념 인사'
    },
    {
      id: 'seniors-day',
      startMD: '10-02', endMD: '10-02',
      tone: 'warm', effect: null,
      badge: '🌼 노인의 날 · 10월 2일',
      title: '🌼 노인의 날, 오늘도 빛나세요',
      subtitle: '존경과 감사의 마음을 담아, 늘 건강하고 행복하시길 바랍니다',
      signature: '노후 나침반 드림',
      watermark: '🌼',
      ariaLabel: '노인의 날 인사'
    },
    {
      id: 'gaecheonjeol',
      startMD: '10-03', endMD: '10-03',
      tone: 'dignified', effect: null,
      badge: '🇰🇷 개천절 · 10월 3일',
      title: '🇰🇷 개천절',
      subtitle: '우리 겨레가 세워진 날, 그 역사와 뜻을 기립니다',
      signature: '노후 나침반 드림',
      emblem: 'taegeuk',
      ariaLabel: '개천절 기념 인사'
    },
    {
      id: 'hangeul-day',
      startMD: '10-09', endMD: '10-09',
      tone: 'dignified', effect: null,
      badge: '📖 한글날 · 10월 9일',
      title: '📖 한글날, 우리 말글을 소중히',
      subtitle: '세종대왕께서 만드신 한글, 그 가치를 되새깁니다',
      signature: '노후 나침반 드림',
      watermark: '📖',
      ariaLabel: '한글날 인사'
    },
    {
      id: 'christmas',
      startMD: '12-24', endMD: '12-25',
      tone: 'festive', effect: 'goldSparkle',
      badge: '✨ 12월 24일 · 25일',
      title: '🎄 Merry Christmas!',
      subtitle: '따뜻하고 평안한 성탄절 보내세요',
      signature: '노후 나침반 드림',
      watermark: '🎄',
      ariaLabel: '메리 크리스마스 인사'
    }
  ];

  /* =====================================================================
   * ② 계절 배경 효과 — 연도 없이 MM-DD 범위, 매년 영구 자동 반복
   *    · startMD > endMD 이면 연말→연초 걸침(겨울 눈송이 12-24 ~ 03-31)
   * ===================================================================== */
  var RECURRING_AMBIENCE = [
    { id: 'winter-snow',   startMD: '12-24', endMD: '03-31', type: 'snow' },
    { id: 'spring-sakura', startMD: '04-01', endMD: '04-15', type: 'sakura' },
    { id: 'autumn-leaves', startMD: '10-20', endMD: '11-10', type: 'autumn' }
  ];

  /* =====================================================================
   * ③ 연도별 음력·변동·대체공휴일 (EVENTS_BY_YEAR)
   *    · lunar: 음력 명절·절기 (설날 연휴·정월대보름·부처님오신날·추석 연휴·동지)
   *    · substitutes: 고정 양력 이벤트에 덧붙는 대체공휴일 (base = RECURRING_SOLAR.id)
   *      → base 카드 내용을 그대로 쓰고 날짜만 연장 (예: 2027 노동절 대체 5/3)
   *    · 매년 하반기 우주항공청 월력요항 발표 후 다음 해 블록을 1개 추가하고
   *      대체공휴일을 확정 반영하면 영구 운영 완료 (AI 크레딧 0원)
   * ===================================================================== */
  var EVENTS_BY_YEAR = {
    '2027': {
      // 2027 정미년 — 우주항공청 「2027년 월력요항」·한국천문연구원 달력자료 (확정)
      lunar: [
        {
          id: 'seollal-2027',
          start: '2027-02-06', end: '2027-02-09', // 설날 2/7 + 주말 + 대체 2/9
          tone: 'festive', effect: 'goldSparkle',
          badge: '🧧 설날 연휴 · 2월 6일~9일',
          title: '🧧 설날 복 많이 받으세요!',
          subtitle: '가족과 함께 따뜻하고 풍성한 설 연휴 보내세요',
          signature: '노후 나침반 드림',
          watermark: '🧧',
          ariaLabel: '설날 인사'
        },
        {
          id: 'daeboreum-2027',
          start: '2027-02-21', end: '2027-02-21',
          tone: 'warm', effect: 'goldSparkle',
          badge: '🌕 정월대보름 · 2월 21일',
          title: '🌕 정월대보름, 한 해 건강하세요',
          subtitle: '밝은 보름달처럼 한 해 내내 건강하고 평안하시길',
          signature: '노후 나침반 드림',
          watermark: '🌕',
          ariaLabel: '정월대보름 인사'
        },
        {
          id: 'buddhas-birthday-2027',
          start: '2027-05-13', end: '2027-05-13',
          tone: 'warm', effect: 'lantern',
          badge: '🪷 부처님오신날 · 5월 13일',
          title: '🪷 부처님오신날, 마음이 평안하시길',
          subtitle: '자비와 지혜가 가득한 하루 보내세요',
          signature: '노후 나침반 드림',
          watermark: '🏮',
          ariaLabel: '부처님오신날 인사'
        },
        {
          id: 'chuseok-2027',
          start: '2027-09-14', end: '2027-09-16',
          tone: 'festive', effect: 'goldSparkle',
          badge: '🌕 추석 연휴 · 9월 14일~16일',
          title: '🌕 풍성한 한가위 보내세요',
          subtitle: '가족과 함께 넉넉하고 풍성한 한가위 보내세요',
          signature: '노후 나침반 드림',
          watermark: '🌕',
          ariaLabel: '추석 인사'
        },
        {
          id: 'dongji-2027',
          start: '2027-12-22', end: '2027-12-22',
          tone: 'warm', effect: null,
          badge: '🥣 동지 · 12월 22일',
          title: '🥣 동지, 따뜻한 팥죽 드세요',
          subtitle: '한 해 중 밤이 가장 긴 날, 따뜻한 팥죽으로 건강 챙기세요',
          signature: '노후 나침반 드림',
          watermark: '🥣',
          ariaLabel: '동지 인사'
        }
      ],
      // 2027년 확정 대체공휴일 7일 중 음력 연휴에 이미 포함된 2/9(설날)를 뺀 6일
      substitutes: [
        { base: 'labor-day',        start: '2027-05-03', end: '2027-05-03' },
        { base: 'constitution-day', start: '2027-07-19', end: '2027-07-19' },
        { base: 'liberation-day',   start: '2027-08-16', end: '2027-08-16' },
        { base: 'gaecheonjeol',     start: '2027-10-04', end: '2027-10-04' },
        { base: 'hangeul-day',      start: '2027-10-11', end: '2027-10-11' },
        { base: 'christmas',        start: '2027-12-26', end: '2027-12-27' }
      ]
    },
    '2028': {
      // 2028 무신년(윤5월) — 한국천문연구원 음양력 기준 음력 날짜 (월력요항 발표 전)
      // ※ 대체공휴일은 공식 월력요항 발표 후 substitutes에 추가 (KASI 잠정 달력자료: 10/5 개천절·추석 겹침 대체 예시)
      lunar: [
        { id: 'seollal-2028', start: '2028-01-26', end: '2028-01-28', tone: 'festive', effect: 'goldSparkle', badge: '🧧 설날 연휴 · 1월 26일~28일', title: '🧧 설날 복 많이 받으세요!', subtitle: '가족과 함께 따뜻하고 풍성한 설 연휴 보내세요', signature: '노후 나침반 드림', watermark: '🧧', ariaLabel: '설날 인사' },
        { id: 'daeboreum-2028', start: '2028-02-10', end: '2028-02-10', tone: 'warm', effect: 'goldSparkle', badge: '🌕 정월대보름 · 2월 10일', title: '🌕 정월대보름, 한 해 건강하세요', subtitle: '밝은 보름달처럼 한 해 내내 건강하고 평안하시길', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '정월대보름 인사' },
        { id: 'buddhas-birthday-2028', start: '2028-05-02', end: '2028-05-02', tone: 'warm', effect: 'lantern', badge: '🪷 부처님오신날 · 5월 2일', title: '🪷 부처님오신날, 마음이 평안하시길', subtitle: '자비와 지혜가 가득한 하루 보내세요', signature: '노후 나침반 드림', watermark: '🏮', ariaLabel: '부처님오신날 인사' },
        { id: 'chuseok-2028', start: '2028-10-02', end: '2028-10-04', tone: 'festive', effect: 'goldSparkle', badge: '🌕 추석 연휴 · 10월 2일~4일', title: '🌕 풍성한 한가위 보내세요', subtitle: '가족과 함께 넉넉하고 풍성한 한가위 보내세요', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '추석 인사' },
        { id: 'dongji-2028', start: '2028-12-21', end: '2028-12-21', tone: 'warm', effect: null, badge: '🥣 동지 · 12월 21일', title: '🥣 동지, 따뜻한 팥죽 드세요', subtitle: '한 해 중 밤이 가장 긴 날, 따뜻한 팥죽으로 건강 챙기세요', signature: '노후 나침반 드림', watermark: '🥣', ariaLabel: '동지 인사' }
      ],
      substitutes: []
    },
    '2029': {
      // 2029 기유년 — 한국천문연구원 음양력 기준 음력 날짜 (월력요항 발표 전 · 대체공휴일은 발표 후 추가)
      lunar: [
        { id: 'seollal-2029', start: '2029-02-12', end: '2029-02-14', tone: 'festive', effect: 'goldSparkle', badge: '🧧 설날 연휴 · 2월 12일~14일', title: '🧧 설날 복 많이 받으세요!', subtitle: '가족과 함께 따뜻하고 풍성한 설 연휴 보내세요', signature: '노후 나침반 드림', watermark: '🧧', ariaLabel: '설날 인사' },
        { id: 'daeboreum-2029', start: '2029-02-27', end: '2029-02-27', tone: 'warm', effect: 'goldSparkle', badge: '🌕 정월대보름 · 2월 27일', title: '🌕 정월대보름, 한 해 건강하세요', subtitle: '밝은 보름달처럼 한 해 내내 건강하고 평안하시길', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '정월대보름 인사' },
        { id: 'buddhas-birthday-2029', start: '2029-05-20', end: '2029-05-20', tone: 'warm', effect: 'lantern', badge: '🪷 부처님오신날 · 5월 20일', title: '🪷 부처님오신날, 마음이 평안하시길', subtitle: '자비와 지혜가 가득한 하루 보내세요', signature: '노후 나침반 드림', watermark: '🏮', ariaLabel: '부처님오신날 인사' },
        { id: 'chuseok-2029', start: '2029-09-21', end: '2029-09-23', tone: 'festive', effect: 'goldSparkle', badge: '🌕 추석 연휴 · 9월 21일~23일', title: '🌕 풍성한 한가위 보내세요', subtitle: '가족과 함께 넉넉하고 풍성한 한가위 보내세요', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '추석 인사' },
        { id: 'dongji-2029', start: '2029-12-21', end: '2029-12-21', tone: 'warm', effect: null, badge: '🥣 동지 · 12월 21일', title: '🥣 동지, 따뜻한 팥죽 드세요', subtitle: '한 해 중 밤이 가장 긴 날, 따뜻한 팥죽으로 건강 챙기세요', signature: '노후 나침반 드림', watermark: '🥣', ariaLabel: '동지 인사' }
      ],
      substitutes: []
    },
    '2030': {
      // 2030 경술년 — 한국천문연구원 음양력 기준 음력 날짜 (월력요항 발표 전 · 대체공휴일은 발표 후 추가)
      lunar: [
        { id: 'seollal-2030', start: '2030-02-02', end: '2030-02-04', tone: 'festive', effect: 'goldSparkle', badge: '🧧 설날 연휴 · 2월 2일~4일', title: '🧧 설날 복 많이 받으세요!', subtitle: '가족과 함께 따뜻하고 풍성한 설 연휴 보내세요', signature: '노후 나침반 드림', watermark: '🧧', ariaLabel: '설날 인사' },
        { id: 'daeboreum-2030', start: '2030-02-17', end: '2030-02-17', tone: 'warm', effect: 'goldSparkle', badge: '🌕 정월대보름 · 2월 17일', title: '🌕 정월대보름, 한 해 건강하세요', subtitle: '밝은 보름달처럼 한 해 내내 건강하고 평안하시길', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '정월대보름 인사' },
        { id: 'buddhas-birthday-2030', start: '2030-05-09', end: '2030-05-09', tone: 'warm', effect: 'lantern', badge: '🪷 부처님오신날 · 5월 9일', title: '🪷 부처님오신날, 마음이 평안하시길', subtitle: '자비와 지혜가 가득한 하루 보내세요', signature: '노후 나침반 드림', watermark: '🏮', ariaLabel: '부처님오신날 인사' },
        { id: 'chuseok-2030', start: '2030-09-11', end: '2030-09-13', tone: 'festive', effect: 'goldSparkle', badge: '🌕 추석 연휴 · 9월 11일~13일', title: '🌕 풍성한 한가위 보내세요', subtitle: '가족과 함께 넉넉하고 풍성한 한가위 보내세요', signature: '노후 나침반 드림', watermark: '🌕', ariaLabel: '추석 인사' },
        { id: 'dongji-2030', start: '2030-12-22', end: '2030-12-22', tone: 'warm', effect: null, badge: '🥣 동지 · 12월 22일', title: '🥣 동지, 따뜻한 팥죽 드세요', subtitle: '한 해 중 밤이 가장 긴 날, 따뜻한 팥죽으로 건강 챙기세요', signature: '노후 나침반 드림', watermark: '🥣', ariaLabel: '동지 인사' }
      ],
      substitutes: []
    }
  };

  /* ===== 이벤트 해석 (현재 KST 연도의 이벤트 창을 만든다) ===== */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function mdToNum(md) {
    var p = md.split('-');
    return parseInt(p[0], 10) * 100 + parseInt(p[1], 10);
  }

  function cloneEvent(src, overrides) {
    var out = {};
    for (var k in src) { if (Object.prototype.hasOwnProperty.call(src, k)) out[k] = src[k]; }
    for (var o in overrides) { if (Object.prototype.hasOwnProperty.call(overrides, o)) out[o] = overrides[o]; }
    return out;
  }

  function buildEventsForYear(year) {
    var list = [];
    var y = String(year);
    var i;
    // ① 고정 양력 (매년 반복)
    for (i = 0; i < RECURRING_SOLAR.length; i++) {
      var r = RECURRING_SOLAR[i];
      list.push(cloneEvent(r, {
        start: y + '-' + r.startMD + 'T00:00:00+09:00',
        end: y + '-' + r.endMD + 'T23:59:59+09:00'
      }));
    }
    // ③ 연도별 음력·변동·대체공휴일
    var yearly = EVENTS_BY_YEAR[y];
    if (yearly) {
      var lunar = yearly.lunar || [];
      for (i = 0; i < lunar.length; i++) {
        var e = lunar[i];
        list.push(cloneEvent(e, {
          start: String(e.start) + 'T00:00:00+09:00',
          end: String(e.end) + 'T23:59:59+09:00'
        }));
      }
      var subs = yearly.substitutes || [];
      for (i = 0; i < subs.length; i++) {
        var s = subs[i];
        var base = null;
        for (var b = 0; b < RECURRING_SOLAR.length; b++) {
          if (RECURRING_SOLAR[b].id === s.base) { base = RECURRING_SOLAR[b]; break; }
        }
        if (!base) continue;
        list.push(cloneEvent(base, {
          id: base.id + '-sub-' + y,
          start: String(s.start) + 'T00:00:00+09:00',
          end: String(s.end) + 'T23:59:59+09:00',
          substitute: true
        }));
      }
    }
    return list;
  }

  var eventsThisYear = buildEventsForYear(kstYear);

  function findEvent(t) {
    var match = null;
    for (var i = 0; i < eventsThisYear.length; i++) {
      var ev = eventsThisYear[i];
      if (t >= Date.parse(ev.start) && t <= Date.parse(ev.end)) {
        // 겹치는 경우 더 늦게 시작한 이벤트를 우선 (예: 2028-10-03 추석·개천절 겹침 → 개천절)
        if (!match || Date.parse(ev.start) >= Date.parse(match.start)) match = ev;
      }
    }
    return match;
  }

  function findAmbience(md) {
    for (var i = 0; i < RECURRING_AMBIENCE.length; i++) {
      var a = RECURRING_AMBIENCE[i];
      var s = mdToNum(a.startMD), e = mdToNum(a.endMD);
      if (s <= e) {
        if (md >= s && md <= e) return a;
      } else {
        // 연말→연초 걸침 (예: 겨울 눈송이 12-24 ~ 03-31)
        if (md >= s || md <= e) return a;
      }
    }
    return null;
  }

  var event = findEvent(now);
  var ambience = findAmbience(mdNum);
  var isCalm = !!(event && (event.tone === 'solemn' || event.tone === 'dignified'));
  var ambienceOn = !ambienceOff && !isCalm && !!ambience;
  var effectName = event && event.effect && !isCalm ? event.effect : null;
  var effectOn = !!effectName;

  // 오늘은 카드도 배경 효과도 없음 → 스타일·DOM·스크립트 아무것도 만들지 않고 100% 평소 상태
  if (!event && !ambienceOn) return;

  /* ===== 스타일 (1회만 주입) ===== */
  var STYLE_ID = 'seasonalEventsStyle';
  var CSS = [
    '#seasonGreeting{position:fixed;top:162px;left:0;right:0;z-index:10001;display:flex;justify-content:center;padding:0 12px;pointer-events:none;box-sizing:border-box;max-width:100vw}',
    '.season-canvas{position:fixed;top:0;right:0;bottom:0;left:0;width:100%;height:100%;pointer-events:none;z-index:10000;opacity:1;transition:opacity 2.4s ease}',
    '.season-card{position:relative;width:min(500px,100%);max-width:100%;box-sizing:border-box;pointer-events:auto;margin:0;padding:20px 24px 16px;text-align:center;color:#fdf3df;background:radial-gradient(340px 150px at 50% -20%,rgba(233,194,123,.24),transparent 70%),linear-gradient(145deg,#132b45 0%,#1b3a5c 100%);border:2px solid #c8963e;border-radius:20px;box-shadow:0 18px 42px rgba(8,18,32,.42),inset 0 0 0 1px rgba(246,220,171,.16),0 0 26px rgba(200,150,62,.26);overflow:hidden;word-break:keep-all;overflow-wrap:anywhere;font-family:Pretendard,"Noto Sans KR","Malgun Gothic",sans-serif;animation:seasonCardDrop .85s cubic-bezier(.22,1,.36,1) both}',
    '.season-card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#c8963e 18%,#f6dcab 50%,#c8963e 82%,transparent);opacity:.95}',
    '.season-card.tone-warm{background:radial-gradient(340px 150px at 50% -20%,rgba(240,200,130,.26),transparent 70%),linear-gradient(145deg,#1a3045 0%,#27405a 100%);border-color:#d5a356}',
    '.season-card.tone-dignified{background:radial-gradient(340px 150px at 50% -20%,rgba(220,200,160,.18),transparent 70%),linear-gradient(145deg,#162a3f 0%,#1f3853 100%);border-color:#b08a4a;box-shadow:0 16px 38px rgba(8,18,32,.4),inset 0 0 0 1px rgba(246,220,171,.12),0 0 18px rgba(176,138,74,.2)}',
    '.season-card.tone-solemn{background:linear-gradient(145deg,#1b2634 0%,#263547 100%);border:1.5px solid #98a4b1;box-shadow:0 14px 34px rgba(8,18,32,.38),inset 0 0 0 1px rgba(255,255,255,.06);color:#ece8df}',
    '.season-card.tone-solemn::before{background:linear-gradient(90deg,transparent,#98a4b1 18%,#e3e7ec 50%,#98a4b1 82%,transparent);opacity:.85}',
    '.season-card.tone-solemn .season-title{color:#f1ede4;text-shadow:none}',
    '.season-card.tone-solemn .season-badge{border-color:rgba(200,208,216,.58);background:rgba(255,255,255,.07);color:#e6e9ee}',
    '.season-card.tone-solemn .season-sub{color:#dcd9d1}',
    '.season-card.tone-solemn .season-close{border-color:#98a4b1;background:rgba(255,255,255,.06);color:#e9edf2}',
    '.season-card.tone-solemn .season-close:hover{background:rgba(255,255,255,.14);border-color:#c5ced8}',
    '.season-card.tone-solemn .season-close:focus-visible{outline:3px solid #c5ced8;outline-offset:2px}',
    '.season-sparkle{position:absolute;color:#f0d38f;pointer-events:none;filter:drop-shadow(0 0 4px rgba(240,211,143,.7));animation:seasonTwinkle 2.4s ease-in-out infinite}',
    '.season-sparkle-1{top:13px;left:14px;width:18px;height:18px;animation-delay:0s}',
    '.season-sparkle-2{top:16px;right:16px;width:14px;height:14px;animation-delay:.8s}',
    '.season-sparkle-3{bottom:16px;left:22px;width:12px;height:12px;animation-delay:1.5s}',
    '.season-watermark{position:absolute;right:12px;bottom:8px;font-size:54px;line-height:1;opacity:.16;pointer-events:none;-webkit-user-select:none;user-select:none}',
    '.season-watermark.season-emblem{width:58px;height:58px;opacity:.24;right:12px;bottom:10px}',
    '.season-badge{display:inline-flex;align-items:center;justify-content:center;gap:4px;max-width:100%;padding:4px 14px;border-radius:999px;border:1px solid rgba(233,194,123,.65);background:rgba(200,150,62,.18);color:#f6dcab;font-size:clamp(12px,3.4vw,13.5px);font-weight:800;letter-spacing:.02em;line-height:1.4;white-space:normal;box-sizing:border-box}',
    '.season-title{margin:10px 0 6px;font-family:"Noto Serif KR",Georgia,"Times New Roman",serif;font-weight:900;font-size:clamp(24px,6.4vw,34px);line-height:1.28;letter-spacing:-.01em;color:#f8dfa9;text-shadow:0 2px 12px rgba(200,150,62,.35)}',
    '.season-title.season-title--long{font-size:clamp(20px,5.2vw,28px)}',
    '.season-sub{margin:0 auto;max-width:430px;font-size:clamp(14.5px,4.1vw,16.5px);font-weight:600;line-height:1.65;color:#f3ead6}',
    '.season-close{margin-top:12px;min-height:40px;min-width:92px;padding:6px 24px;border:1.5px solid #c8963e;border-radius:999px;background:rgba(200,150,62,.14);color:#f6dcab;font-family:inherit;font-size:clamp(14px,3.8vw,16px);font-weight:800;line-height:1.3;cursor:pointer;transition:background .2s ease,border-color .2s ease}',
    '.season-close:hover{background:rgba(200,150,62,.32);border-color:#e9c27b}',
    '.season-close:focus-visible{outline:3px solid #e9c27b;outline-offset:2px}',
    '#seasonGreeting.is-leaving .season-card{animation:seasonCardLeave .55s ease forwards}',
    '@keyframes seasonCardDrop{0%{opacity:0;transform:translateY(-26px) scale(.96)}100%{opacity:1;transform:translateY(0) scale(1)}}',
    '@keyframes seasonCardLeave{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(-22px) scale(.97)}}',
    '@keyframes seasonTwinkle{0%,100%{opacity:.35;transform:scale(.8) rotate(0deg)}50%{opacity:1;transform:scale(1.15) rotate(20deg)}}',
    '.season-sub-keep{white-space:nowrap}',
    '@media (max-width:560px){#seasonGreeting{top:164px;padding:0 10px}.season-card{padding:18px 16px 14px;border-radius:18px}.season-watermark{font-size:40px;right:8px;bottom:6px}.season-watermark.season-emblem{width:42px;height:42px}.season-close{min-height:44px;padding:8px 26px}}',
    '@media (prefers-reduced-motion:reduce){.season-card{animation:none!important}.season-sparkle{animation:none!important;opacity:.8}#seasonGreeting.is-leaving .season-card{animation:none!important;opacity:0}}'
  ].join('\n');

  function injectStyle() {
    if (doc.getElementById(STYLE_ID)) return;
    var st = doc.createElement('style');
    st.id = STYLE_ID;
    st.appendChild(doc.createTextNode(CSS));
    (doc.head || root).appendChild(st);
  }

  /* ===== 캔버스 레이어 (계절 배경 + 카드 effect) ===== */
  var layers = [];
  var rafId = null, lastTs = 0, running = false;
  var fadeTimer = null, fading = false, stopTimer = null;

  function particleCount(layer) {
    return (window.innerWidth || 1280) <= 720 ? layer.mobileCount : layer.desktopCount;
  }

  function resizeLayer(layer) {
    var vw = window.innerWidth || doc.documentElement.clientWidth || 390;
    var vh = window.innerHeight || doc.documentElement.clientHeight || 844;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    layer.W = vw; layer.H = vh;
    layer.canvas.width = Math.round(vw * dpr);
    layer.canvas.height = Math.round(vh * dpr);
    layer.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = particleCount(layer);
    if (layer.particles.length !== n) layer.make(layer, n);
  }

  function onResize() {
    for (var i = 0; i < layers.length; i++) resizeLayer(layers[i]);
  }

  function frame(ts) {
    if (!running) return;
    if (!lastTs) lastTs = ts;
    var dt = Math.min(ts - lastTs, 64);
    lastTs = ts;
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i];
      l.ctx.clearRect(0, 0, l.W, l.H);
      l.draw(l, dt);
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function addLayer(kind, type) {
    if (reduceMotion) return null; // 동작 줄이기: 캔버스 미생성
    var cfg = LAYER_CFG[type];
    if (!cfg) return null;
    var canvas = doc.createElement('canvas');
    canvas.className = 'season-canvas';
    canvas.id = kind === 'ambience' ? 'seasonAmbienceCanvas' : 'seasonEffectCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.setAttribute('data-season-layer', type);
    doc.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');
    if (!ctx) { canvas.parentNode.removeChild(canvas); return null; }
    var layer = {
      kind: kind, type: type, canvas: canvas, ctx: ctx,
      W: 0, H: 0, particles: [],
      desktopCount: cfg.desktop, mobileCount: cfg.mobile,
      make: cfg.make, draw: cfg.draw
    };
    layers.push(layer);
    resizeLayer(layer);
    if (!running) {
      running = true;
      lastTs = 0;
      rafId = window.requestAnimationFrame(frame);
    }
    return layer;
  }

  /* ----- 겨울 눈송이 (흰색·은은한 금빛) ----- */
  function makeSnow(layer, n) {
    var W = layer.W, H = layer.H, arr = [];
    for (var i = 0; i < n; i++) {
      var gold = Math.random() < 0.36;
      arr.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1 + Math.random() * 1.75,
        vy: 16 + Math.random() * 30,
        swayAmp: 10 + Math.random() * 26,
        swayFreq: 0.00045 + Math.random() * 0.00065,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.4,
        color: gold ? '240, 207, 148' : '255, 255, 255',
        star: gold && Math.random() < 0.5
      });
    }
    layer.particles = arr;
  }

  function drawSnow(layer, dt) {
    var ctx = layer.ctx, W = layer.W, H = layer.H, flakes = layer.particles;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * dt / 1000;
      f.phase += f.swayFreq * dt;
      if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; }
      var x = f.x + Math.sin(f.phase) * f.swayAmp;
      ctx.fillStyle = 'rgb(' + f.color + ')';
      ctx.globalAlpha = f.alpha * 0.28;
      ctx.beginPath(); ctx.arc(x, f.y, f.r * 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = f.alpha;
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      if (f.star) {
        var s = f.r * 2.6;
        ctx.globalAlpha = f.alpha * 0.75;
        ctx.strokeStyle = 'rgb(' + f.color + ')';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(x - s, f.y); ctx.lineTo(x + s, f.y);
        ctx.moveTo(x, f.y - s); ctx.lineTo(x, f.y + s);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ----- 봄 벚꽃잎 (연분홍 꽃잎 흩날림) ----- */
  function makeSakura(layer, n) {
    var W = layer.W, H = layer.H, arr = [];
    var colors = ['255, 166, 190', '255, 184, 204', '250, 148, 174', '255, 205, 218'];
    for (var i = 0; i < n; i++) {
      arr.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 4.5 + Math.random() * 5,
        vy: 24 + Math.random() * 28,
        swayAmp: 14 + Math.random() * 26,
        swayFreq: 0.0006 + Math.random() * 0.0008,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.0024,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpd: 0.0011 + Math.random() * 0.0013,
        alpha: 0.68 + Math.random() * 0.27,
        color: colors[i % colors.length]
      });
    }
    layer.particles = arr;
  }

  function drawSakura(layer, dt) {
    var ctx = layer.ctx, W = layer.W, H = layer.H, ps = layer.particles;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      p.y += p.vy * dt / 1000;
      p.phase += p.swayFreq * dt;
      p.rot += p.rotSpd * dt;
      p.flipPhase += p.flipSpd * dt;
      if (p.y > H + 14) { p.y = -14; p.x = Math.random() * W; }
      var x = p.x + Math.sin(p.phase) * p.swayAmp;
      var r = p.r;
      ctx.save();
      ctx.translate(x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(Math.cos(p.flipPhase), 1);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = 'rgb(' + p.color + ')';
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.bezierCurveTo(r * 0.95, -r * 0.55, r * 0.78, r * 0.75, 0, r);
      ctx.bezierCurveTo(-r * 0.78, r * 0.75, -r * 0.95, -r * 0.55, 0, -r);
      ctx.fill();
      ctx.strokeStyle = 'rgba(222, 108, 142, 0.38)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  /* ----- 가을 단풍잎 (따뜻한 단풍·은행빛 잎 흩날림) ----- */
  var MAPLE_UNIT = [
    [0, -1.0], [0.16, -0.56], [0.62, -0.78], [0.44, -0.30], [0.98, -0.18], [0.52, 0.08],
    [0.72, 0.62], [0.22, 0.42], [0.06, 0.92], [-0.06, 0.92], [-0.22, 0.42], [-0.72, 0.62],
    [-0.52, 0.08], [-0.98, -0.18], [-0.44, -0.30], [-0.62, -0.78], [-0.16, -0.56]
  ];

  function makeAutumn(layer, n) {
    var W = layer.W, H = layer.H, arr = [];
    var colors = ['217, 119, 43', '184, 70, 44', '227, 178, 60', '156, 90, 45', '201, 86, 58'];
    for (var i = 0; i < n; i++) {
      var k = Math.random();
      arr.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 6 + Math.random() * 6,
        vy: 26 + Math.random() * 34,
        vx: -12 + Math.random() * 24,
        swayAmp: 12 + Math.random() * 24,
        swayFreq: 0.0005 + Math.random() * 0.0007,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.0032,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpd: 0.0009 + Math.random() * 0.0011,
        alpha: 0.62 + Math.random() * 0.28,
        kind: k < 0.58 ? 'maple' : (k < 0.85 ? 'ginkgo' : 'oval'),
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    layer.particles = arr;
  }

  function drawAutumn(layer, dt) {
    var ctx = layer.ctx, W = layer.W, H = layer.H, ps = layer.particles;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      p.y += p.vy * dt / 1000;
      p.x += p.vx * dt / 1000;
      p.phase += p.swayFreq * dt;
      p.rot += p.rotSpd * dt;
      p.flipPhase += p.flipSpd * dt;
      if (p.y > H + 16) { p.y = -16; p.x = Math.random() * W; }
      if (p.x < -20) p.x = W + 20;
      if (p.x > W + 20) p.x = -20;
      var x = p.x + Math.sin(p.phase) * p.swayAmp;
      var r = p.r;
      var sx = Math.cos(p.flipPhase);
      if (Math.abs(sx) < 0.18) sx = sx < 0 ? -0.18 : 0.18;
      ctx.save();
      ctx.translate(x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(sx, 1);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = 'rgb(' + p.color + ')';
      if (p.kind === 'maple') {
        ctx.beginPath();
        for (var j = 0; j < MAPLE_UNIT.length; j++) {
          var u = MAPLE_UNIT[j];
          if (j === 0) ctx.moveTo(u[0] * r, u[1] * r); else ctx.lineTo(u[0] * r, u[1] * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(90, 45, 20, 0.45)';
        ctx.lineWidth = Math.max(0.6, r * 0.08);
        ctx.beginPath(); ctx.moveTo(0, r * 0.55); ctx.lineTo(0, r * 1.1); ctx.stroke();
      } else if (p.kind === 'ginkgo') {
        ctx.beginPath();
        ctx.moveTo(0, r * 0.8);
        ctx.arc(0, r * 0.8, r * 1.18, -Math.PI * 0.82, -Math.PI * 0.18, false);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(90, 45, 20, 0.45)';
        ctx.lineWidth = Math.max(0.6, r * 0.08);
        ctx.beginPath(); ctx.moveTo(0, r * 0.8); ctx.lineTo(0, r * 1.28); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.bezierCurveTo(r * 0.75, -r * 0.55, r * 0.75, r * 0.6, 0, r);
        ctx.bezierCurveTo(-r * 0.75, r * 0.6, -r * 0.75, -r * 0.55, 0, -r);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  /* ----- 카드 effect: goldSparkle (은은한 금빛 반짝임) ----- */
  function makeSparkles(layer, n) {
    var W = layer.W, H = layer.H, arr = [];
    var colors = ['246, 220, 155', '240, 200, 110', '255, 240, 200'];
    for (var i = 0; i < n; i++) {
      arr.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.4 + Math.random() * 2.6,
        vy: -(4 + Math.random() * 9),
        swayAmp: 6 + Math.random() * 14,
        swayFreq: 0.0005 + Math.random() * 0.0007,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.0011 + Math.random() * 0.0016,
        tphase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.4,
        color: colors[i % colors.length]
      });
    }
    layer.particles = arr;
  }

  function drawSparkles(layer, dt) {
    var ctx = layer.ctx, W = layer.W, H = layer.H, ps = layer.particles;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      p.y += p.vy * dt / 1000;
      p.phase += p.swayFreq * dt;
      p.tphase += p.twinkle * dt;
      if (p.y < -14) { p.y = H + 14; p.x = Math.random() * W; }
      var tw = 0.5 + 0.5 * Math.sin(p.tphase);
      var a = p.alpha * tw * tw;
      if (a < 0.02) continue;
      var x = p.x + Math.sin(p.phase) * p.swayAmp;
      var s = p.r;
      ctx.fillStyle = 'rgb(' + p.color + ')';
      ctx.globalAlpha = a * 0.28;
      ctx.beginPath(); ctx.arc(x, p.y, s * 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.moveTo(x, p.y - s * 2.3);
      ctx.quadraticCurveTo(x + s * 0.28, p.y - s * 0.28, x + s * 2.3, p.y);
      ctx.quadraticCurveTo(x + s * 0.28, p.y + s * 0.28, x, p.y + s * 2.3);
      ctx.quadraticCurveTo(x - s * 0.28, p.y + s * 0.28, x - s * 2.3, p.y);
      ctx.quadraticCurveTo(x - s * 0.28, p.y - s * 0.28, x, p.y - s * 2.3);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  /* ----- 카드 effect: lantern (부처님오신날 연등 금빛) ----- */
  function makeLanterns(layer, n) {
    var W = layer.W, H = layer.H, arr = [];
    for (var i = 0; i < n; i++) {
      arr.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 6 + Math.random() * 7,
        vy: -(12 + Math.random() * 18),
        swayAmp: 8 + Math.random() * 16,
        swayFreq: 0.0005 + Math.random() * 0.0006,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.5 + Math.random() * 0.3,
        warm: Math.random() < 0.5 ? '245, 175, 75' : '250, 196, 112'
      });
    }
    layer.particles = arr;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawLanterns(layer, dt) {
    var ctx = layer.ctx, W = layer.W, H = layer.H, ps = layer.particles;
    for (var i = 0; i < ps.length; i++) {
      var p = ps[i];
      p.y += p.vy * dt / 1000;
      p.phase += p.swayFreq * dt;
      if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; }
      var x = p.x + Math.sin(p.phase) * p.swayAmp;
      var r = p.r;
      var g = ctx.createRadialGradient(x, p.y, 0, x, p.y, r * 3.4);
      g.addColorStop(0, 'rgba(255, 206, 120, ' + (p.alpha * 0.42) + ')');
      g.addColorStop(1, 'rgba(255, 180, 80, 0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, p.y, r * 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = 'rgb(' + p.warm + ')';
      roundRectPath(ctx, x - r * 0.62, p.y - r * 0.78, r * 1.24, r * 1.56, r * 0.42);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 238, 188, ' + (p.alpha * 0.9) + ')';
      ctx.beginPath(); ctx.arc(x, p.y + r * 0.04, r * 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(150, 92, 38, ' + p.alpha + ')';
      ctx.fillRect(x - r * 0.36, p.y - r * 0.98, r * 0.72, r * 0.2);
      ctx.fillRect(x - r * 0.36, p.y + r * 0.78, r * 0.72, r * 0.2);
    }
    ctx.globalAlpha = 1;
  }

  var LAYER_CFG = {
    snow: { desktop: 45, mobile: 24, make: makeSnow, draw: drawSnow },
    sakura: { desktop: 28, mobile: 16, make: makeSakura, draw: drawSakura },
    autumn: { desktop: 26, mobile: 15, make: makeAutumn, draw: drawAutumn },
    goldSparkle: { desktop: 24, mobile: 14, make: makeSparkles, draw: drawSparkles },
    lantern: { desktop: 14, mobile: 9, make: makeLanterns, draw: drawLanterns }
  };

  /* ===== 자동 페이드아웃(배경 15초) · 정리 ===== */
  function fadeAllOut(delay) {
    if (!layers.length || fading) return;
    if (fadeTimer) window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(function () {
      fadeTimer = null;
      if (!layers.length) return;
      fading = true;
      for (var i = 0; i < layers.length; i++) layers[i].canvas.style.opacity = '0';
      stopTimer = window.setTimeout(stopAllLayers, 2500);
    }, delay);
  }

  function stopAllLayers() {
    running = false;
    if (rafId !== null) { window.cancelAnimationFrame(rafId); rafId = null; }
    if (stopTimer) { window.clearTimeout(stopTimer); stopTimer = null; }
    window.removeEventListener('resize', onResize);
    for (var i = 0; i < layers.length; i++) {
      var c = layers[i].canvas;
      if (c && c.parentNode) c.parentNode.removeChild(c);
    }
    layers = [];
    fading = false;
  }

  /* ===== 기념일 인사 카드 ===== */
  var wrap = null, hideTimer = null, cardShown = false;
  var SPARKLE = '<svg class="season-sparkle season-sparkle-NUM" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.9 6.8 4.3 10.2 12 12-7.7 1.8-11.1 5.2-12 12-.9-6.8-4.3-10.2-12-12C7.7 10.2 11.1 6.8 12 0z" fill="currentColor"/></svg>';
  var TAEGEUK = '<svg class="season-watermark season-emblem" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#f4efe3"/><path d="M32 3a29 29 0 0 1 0 58 14.5 14.5 0 0 1 0-29 14.5 14.5 0 0 0 0-29z" fill="#c0473f"/><path d="M32 3a29 29 0 0 0 0 58 14.5 14.5 0 0 0 0-29 14.5 14.5 0 0 1 0-29z" fill="#2a4f86"/></svg>';

  function buildCard(ev) {
    var el = doc.createElement('div');
    el.id = 'seasonGreeting';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', ev.ariaLabel || '기념일 인사');
    el.setAttribute('data-season-event', ev.id);
    var calm = ev.tone === 'solemn' || ev.tone === 'dignified';
    var sparkles = calm ? '' : (SPARKLE.replace('NUM', '1') + SPARKLE.replace('NUM', '2') + SPARKLE.replace('NUM', '3'));
    var mark = ev.emblem === 'taegeuk'
      ? TAEGEUK
      : '<span class="season-watermark" aria-hidden="true">' + (ev.watermark || '') + '</span>';
    var sub = ev.subtitle + ' · <span class="season-sub-keep">' + (ev.signature || '노후 나침반 드림') + '</span>';
    var titleChars = ev.title.replace(/[^가-힣]/g, '').length;
    var titleCls = 'season-title' + (titleChars > 12 ? ' season-title--long' : '');
    el.innerHTML =
      '<div class="season-card tone-' + ev.tone + '" id="seasonCard" data-season-tone="' + ev.tone + '">' +
        sparkles + mark +
        '<span class="season-badge">' + ev.badge + '</span>' +
        '<h2 class="' + titleCls + '" id="seasonGreetingTitle">' + ev.title + '</h2>' +
        '<p class="season-sub">' + sub + '</p>' +
        '<button type="button" class="season-close" id="seasonCloseBtn">닫기</button>' +
      '</div>';
    return el;
  }

  function showCard() {
    if (cardShown || !doc.body) return;
    cardShown = true;
    wrap = buildCard(event);
    doc.body.appendChild(wrap);
    var btn = wrap.querySelector('#seasonCloseBtn');
    if (btn) btn.addEventListener('click', function () {
      dismissCard();
      fadeAllOut(5000); // 닫기 → 배경 효과는 5초 뒤 천천히 페이드아웃
    });
    fadeAllOut(15000);  // 안 닫아도 배경 효과는 15초쯤 자연스럽게 잦아듦
    hideTimer = window.setTimeout(dismissCard, 9000); // 9초 뒤 카드만 우아하게 위로 사라짐
  }

  function dismissCard() {
    if (hideTimer) { window.clearTimeout(hideTimer); hideTimer = null; }
    if (!wrap || wrap.classList.contains('is-leaving')) return;
    var target = wrap;
    wrap = null;
    target.classList.add('is-leaving');
    window.setTimeout(function () {
      if (target && target.parentNode) target.parentNode.removeChild(target);
    }, reduceMotion ? 40 : 600);
  }

  /* ===== 초기화 ===== */
  function init() {
    injectStyle();

    // ① 계절 배경 레이어 ② 카드 효과 레이어 (reduced-motion이면 생성 안 함)
    if (ambienceOn) addLayer('ambience', ambience.type);
    if (effectOn) addLayer('effect', effectName);
    if (layers.length) window.addEventListener('resize', onResize, { passive: true });

    // 점검·테스트용 표식 (화면에는 보이지 않음)
    root.setAttribute('data-season-year', String(kstYear));
    root.setAttribute('data-season-event', event ? event.id : 'none');
    root.setAttribute('data-season-ambience', ambienceOn ? ambience.id : 'none');
    root.setAttribute('data-season-effect', effectOn ? effectName : 'none');

    // 카드가 없는 날(계절 배경만)은 15초 뒤 자연스럽게 페이드아웃하고 끝
    if (!event) {
      fadeAllOut(15000);
      return;
    }

    // 카드 등장 시점: 웰컴 인트로가 닫혀 홈 본문이 보일 때
    // (#essential-corners 같은 #앵커로 들어와 인트로를 건너뛴 경우·인트로 없는 진입은 즉시)
    var gate = doc.getElementById('welcomeGate');
    if (!gate) { showCard(); return; }
    function isOpen() { return !gate.hidden && gate.classList.contains('is-open'); }
    function introDone() {
      if (isOpen()) return false;
      return gate.hidden || !gate.classList.contains('is-leaving');
    }
    if (introDone()) { showCard(); return; }
    if (typeof MutationObserver !== 'undefined') {
      var mo = new MutationObserver(function () {
        if (introDone()) { mo.disconnect(); showCard(); }
      });
      mo.observe(gate, { attributes: true, attributeFilter: ['hidden', 'class'] });
    } else {
      var iv = window.setInterval(function () {
        if (introDone()) { window.clearInterval(iv); showCard(); }
      }, 250);
    }
  }

  // 점검·테스트용 읽기 전용 정보
  window.NohuSeasonalEvents = {
    version: '2.0.0',
    now: now,
    kstYear: kstYear,
    simulatedDate: simulatedDate || null,
    eventId: event ? event.id : null,
    ambienceId: ambienceOn ? ambience.id : null,
    effect: effectOn ? effectName : null,
    isCalm: isCalm,
    reduceMotion: reduceMotion,
    yearsLoaded: Object.keys(EVENTS_BY_YEAR)
  };

  init();
})();
