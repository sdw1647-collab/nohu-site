/**
 * 노후 나침반 — 사이트 통합 검색 (assets/js/site-search.js)
 * ------------------------------------------------------------
 * 2026-12-24 신설
 * - 100% 브라우저 로컬 검색: 외부 API·CDN·서버·추적 코드 없음.
 * - data.js(NOHU_DATA)를 열 때마다 다시 읽어, 자동 동기화로 목록이 늘어나도
 *   검색 대상이 저절로 함께 갱신됩니다.
 * - 상단 헤더의 🔍 버튼과 홈(index.html)의 슬림 검색바가 같은 모달을 엽니다.
 */
(function () {
  'use strict';

  var RECOMMENDED = ['혈압', '장기요양', '비대면진료', '보이스피싱', '유족연금', '임의계속가입', '스마트폰'];

  // 유형 순서: 결과 섹션·필터 탭 공통
  var TYPE_ORDER = ['guide', 'safety', 'shorts', 'blog', 'oldpop'];
  var TYPE_LABEL = {
    all: '전체',
    guide: '가이드·슬라이드',
    safety: '생활금융',
    shorts: '쇼츠',
    blog: '블로그',
    oldpop: '올드팝',
  };
  var SECTION_LABEL = {
    guide: '가이드·슬라이드',
    safety: '생활금융·사기예방',
    shorts: '쇼츠',
    blog: '블로그',
    oldpop: '올드팝',
  };
  var MAX_PER_GROUP = 5;
  var HOME_DEBOUNCE_MS = 450;

  // ------------------------------------------------------------
  // 1. 가이드·슬라이드·안내 페이지 목록 (실제 파일명·제목·키워드)
  // ------------------------------------------------------------
  var EASY_TERMS = [
    '국민연금 임의계속가입', '건강보험 임의계속가입', '분할연금', '기초연금 소득인정액', '피부양자',
    '공시가격', '종합부동산세', '양도소득세', '취득세', '생산적금융 ISA', '비과세', '자기부담금',
    '실손보험 4세대', '의료자문', '독립손해사정사', '지연이자', '스미싱', '파밍', '보이스피싱',
    '원격제어 앱', '연말정산 간소화', '소득공제 vs 세액공제', '연금저축 vs IRP', '퇴직연금 DB/DC',
    '근감소증', '당화혈색소', '혈압 수축기/이완기', '고지혈증', '골밀도', '복약 순응도', '주택연금',
    '즉시연금', '유족연금', '조기노령연금', '연기연금', '재산세', '증여세', '상속세', '연금소득세',
    '기본공제', '해약환급금', '납입면제', '갱신형 vs 비갱신형', '예금자보호', '휴면예금', '대사증후군',
    '수면무호흡증', '백내장', '황반변성', '대상포진', '인지기능', '경도인지장애',
    '소멸시효', '내용증명', '진로변경 제한선', '흰색 실선', '난폭운전',
  ];

  var INSURANCE_DOC_KEYWORDS = [
    '보험금', '보험금 청구', '보험사', '보험사 조사', '조사 서류', '서명', '개인정보 동의서',
    '의료기록', '열람 동의서', '심평원', '진료기록', '의료자문', '의료자문 동의서', '합의서',
    '지연이자', '권리 포기', '독립손해사정사', '1332', '금융감독원', '손해보험', '생명보험',
  ];

  var GUIDES_INDEX = [
    {
      title: '🌊 954만 은퇴 파도 모션 대시보드 — 내 통장 100만 원은 10년 뒤 74만 원?',
      url: 'boom-954.html',
      badge: '특집',
      meta: '특집 · 인터랙티브 대시보드 · 2차 베이비붐',
      desc: '1964~1974년생 954만 명 2차 베이비붐 세대의 은퇴가 나라 빚·금리·물가와 내 통장 돈의 가치에 어떤 영향을 주는지 움직이는 그래프와 물컵 시뮬레이터로 1분 만에 이해하는 5070 필수 경제 해설입니다(투자 권유 아님).',
      keywords: [
        '954만', '954만 명', '954만명', '은퇴 파도', '2차 베이비붐', '베이비붐', '베이비붐 세대', '1964', '1974',
        '물가', '물가 상승', '인플레이션', '74만', '74만 원', '100만 원', '10년 뒤', '돈의 가치', '화폐 가치', '감가상각',
        '대시보드', '모션 대시보드', '물컵 시뮬레이터', '시뮬레이터', '은퇴', '정년', '정년 60세', '평균 53세', '53세',
        '출생아', '고령화', '국가채무', '금리', '연금', '노후', '경제 해설',
      ],
      thumb: 'assets/images/boom-954-og.jpg',
    },
    {
      title: '사후 1·3·6개월 행정·상속·세무 실행 순서 5분 총정리 (13장 슬라이드)',
      url: 'post-death-checklist-2026.html',
      badge: '슬라이드',
      meta: '슬라이드 · 13장 · 사후 행정·상속·세무',
      desc: '사망진단서·사망신고(1개월)부터 안심상속 원스톱 서비스, 상속포기·한정승인·단순승인 비교, 자동차·휴대폰 정리, 상속세·상속 취득세·피상속인 종합소득세(6개월), 장례비 공제, 유족연금·반환일시금·건강보험 환급금까지 13장 슬라이드로 정리했습니다.',
      keywords: [
        '사후', '사후 정리', '사후 처리', '사후 1·3·6개월', '사후 행정', '사후 체크리스트', '상속', '상속 절차',
        '사망', '사망신고', '사망진단서', '1개월', '과태료', '장례', '장례비', '장례비용 공제',
        '안심상속', '안심상속 원스톱', '안심상속 원스톱 서비스', '원스톱 서비스', '재산 조회', '채무 조회',
        '상속포기', '한정승인', '단순승인', '상속 승인', '상속재산', '빚', '채무', '3개월',
        '상속세', '상속 취득세', '취득세', '피상속인 종합소득세', '종합소득세', '6개월', '신고 기한',
        '자동차 상속이전', '상속이전', '명의이전', '휴대폰 해지', '자동이체', '구독 해지',
        '국민연금', '유족연금', '반환일시금', '사망일시금', '건강보험 환급금', '환급금',
        '가족 실행 체크리스트', '체크리스트', 'O/X 퀴즈', '부모님 사망', '임종', '유족',
      ],
    },
    {
      title: '부모님·내 노후 지키는 장기요양보험 5분 총정리 (2026~2027)',
      url: 'long-term-care-guide-2026.html',
      badge: '슬라이드',
      meta: '슬라이드 · 13장 · 노인장기요양보험',
      desc: '노인장기요양보험 신청부터 방문조사·의사소견서·등급판정, 재가급여·시설급여·본인부담률·월 한도액까지 13장 슬라이드로 정리했습니다.',
      keywords: [
        '장기요양', '장기요양보험', '노인장기요양보험', '노인장기요양', '등급', '1등급', '2등급', '3등급',
        '4등급', '5등급', '인지지원등급', '등급판정', '인정신청', '신청방법', '방문조사', '의사소견서',
        '재가급여', '시설급여', '특별현금급여', '가족요양비', '방문요양', '방문목욕', '방문간호',
        '주야간보호', '단기보호', '복지용구', '본인부담금', '본인부담률', '보험료율', '한도액', '치매',
        '요양보호사', '장기요양인정', '심사청구', '이의신청', '재신청', '가족휴가제', '통합재가',
        '65세', '공단', '1577-1000', '장기요양 등급', '장기요양 신청',
      ],
    },
    {
      title: '2027 생활·정책 변화 14선 — 은행·교통·건강·복지 한눈에',
      url: '2027-life-guide.html',
      badge: '가이드',
      meta: '가이드 · 2027년 생활·정책 변화 + 생활 분리배출·폐가전 보강',
      desc: '2026년 12월 24일부터 2027년 10월까지 달라지는 은행 영업시간·HPV 무료접종·요양병원 간병비·K-패스·노인일자리 등 14가지에 생활 분리배출·폐가전 보강(2027-01-01 시행 종이팩 분리배출, 2026-12-10 시행 대형 폐가전 11종 무상회수 1599-0903)을 더해 표 한 장으로 훑어봅니다.',
      keywords: [
        '2027', '2027년', '생활 변화', '정책 변화', '제도 변화', '은행 영업시간', '영업시간 단축',
        '9시 30분', '청년 문화패스', '문화패스', '고속도로 갓길', '갓길 정차', '무인 단속', '과태료',
        '휴게소', '실속 커피', 'HPV', 'HPV 백신', '자궁경부암', '무료접종', '9가', '요양병원',
        '간병비', '수시 적성검사', '고령 운전자', '적성검사', '공공심야약국', '심야약국', '최저임금',
        '10700원', 'K-패스', '모두의 카드', '교통비', '노인일자리', '임플란트', '무치악', '자동 복지',
        '복지급여', '코인 과세', '가상자산', '예금자보호', '1억',
        '분리배출', '종이팩', '종이팩 분리배출', '우유팩', '두유팩', '멸균팩', '헹구기', '납작하게',
        '공동주택', '의무관리대상', '대형 폐가전', '폐가전', '폐가전 무상회수', '무상회수',
        '무상방문수거', '1599-0903', 'E-순환거버넌스', '안마의자', '안마의자 폐기', '의류건조기',
        '식기세척기', '러닝머신', '전기정수기', '복사기', '자동판매기', '귤껍질', '아이스팩',
      ],
    },
    {
      title: '2027년 꼭 챙길 연금·건보료 핵심 변화 4가지',
      url: '2027-pension-guide.html',
      badge: '슬라이드',
      meta: '슬라이드 · 2027 연금·건보료',
      desc: '국민연금 보험료율 10% 돌파, 기초연금 차등지급, 건보료율 동결과 장기요양보험료율 인상, 피부양자 경계선까지 2027년 연금·건보료 변화를 슬라이드로 정리했습니다.',
      keywords: [
        '2027', '2027년', '연금', '건보료', '국민연금', '보험료율', '10%', '기초연금', '차등지급',
        '건강보험', '건보료율', '동결', '장기요양보험료율', '피부양자', '피부양자 탈락', '종부세',
        '양도세', 'ISA', '임플란트', 'K-패스', '타임라인', '시뮬레이터', '피부양자 판정',
      ],
    },
    {
      title: '이달의 꼭 챙길 일 — 5070 월간 체크리스트',
      url: 'monthly-check.html',
      badge: '가이드',
      meta: '생활 코너 · 12개월 체크리스트',
      desc: '1월부터 12월까지 매달 놓치면 손해 보는 핵심 할 일 5가지를 체크리스트로 정리했습니다. 국가건강검진·연말정산·자동차세 연납·종합소득세·독감 예방접종까지.',
      keywords: [
        '이달의 꼭 챙길 일', '이달의 챙길 일', '월간 체크리스트', '체크리스트', '월별', '12월', '1월',
        '국가건강검진', '건강검진', '연말정산', '영수증', '기부금', '의료비', '독감', '예방접종',
        '혈압', '한파', '자동차세', '연납', '설', '명절', '스미싱', '택배 사기', '낙상', '건강보험료',
        '고지서', '조정신청', '기초연금', '국민연금', '수급 신청', '종합소득세', '연금저축', 'IRP',
        '황사', '미세먼지', '전세', '월세', '꽃가루', '알레르기', '자동차 정기검사', '근로장려금',
        '자녀장려금', '진드기', '가정의 달', '재산세', '여름', '폭염', '태풍', '추석', '김장',
        '난방', '보일러', '연말정산 간소화',
      ],
    },
    {
      title: '스마트폰 1분 따라하기 — 갤럭시·아이폰 쉬운 사용법 12편',
      url: 'smartphone-guide.html',
      badge: '가이드',
      meta: '생활 코너 · 12편',
      desc: '글씨·화면 키우기, 스미싱 차단, 키오스크 주문, 병원 예약·건강보험 앱, 카카오톡 사진 정리, 위급 도움 요청, 정부24 등본, 모바일 신분증, 송금, 유튜브 자막, 스팸 차단까지 12편.',
      keywords: [
        '스마트폰', '갤럭시', '아이폰', '삼성', '휴대폰', '글씨 크게', '글씨 키우기', '화면 키우기',
        '스미싱', '스미싱 차단', '모르는 번호', '키오스크', '무인 주문기', '병원 예약', '건강보험 앱',
        'The건강보험', '카카오톡', '카톡', '단톡방', '알림 끄기', '사진 저장', '사진 정리', '위급',
        '도움 요청', '응급', '정부24', '주민등록등본', '등본', '모바일 신분증', '운전면허증',
        '주민등록증', '카카오페이', '모바일 송금', '송금', '유튜브', '자막', '소리 조절',
        '가족 단톡방', '동영상', '스팸', '스팸 전화', '스팸 문자', '자동 차단',
      ],
    },
    {
      title: '초등학생도 아는 용어 한 줄 사전 — 5070 필수 용어 54개',
      url: 'easy-terms.html',
      badge: '가이드',
      meta: '생활 코너 · 용어 54개 · 4컷 만화',
      desc: '공시가격·임의계속가입·실손보험 4세대·주택연금·유족연금·증여세·예금자보호·대상포진까지 헷갈리는 용어 54개를 초등학생 눈높이 한 줄 풀이와 쉽게 보는 4컷 만화로 찾아봅니다.',
      keywords: ['용어', '용어 사전', '사전', '쉬운 말', '4컷 만화', '만화', '한 줄 사전'].concat(EASY_TERMS),
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 01 — 글자 치기 귀찮을 때, 말로 물어보는 AI 3분 입문',
      url: 'easy-ai.html#voice-ai',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 1편 말로 묻기',
      desc: 'AI를 모르는 걸 친절히 알려 주는 말동무 비서로 생각하고, 앱 열기 → 마이크 누르기 → 친구한테 말하듯 물어보기 3단계로 따라 합니다. 날씨·옷차림, 오십견 스트레칭, 칠순 축하 문자 질문 예시를 복사해 바로 쓸 수 있습니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '챗GPT', '챗지피티', '제미나이', '음성', '음성 인식',
        '말로 물어보기', '말로 묻기', '마이크', '음성 질문', 'AI 입문', '챗봇', '말동무', '비서',
        '질문 예시', '날씨', '옷차림', '오십견', '스트레칭', '축하 문자', '칠순',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 02 — 냉장고 사진 찍어 “오늘 저녁 뭐 해 먹을까?” 물어보기',
      url: 'easy-ai.html#fridge-photo',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 2편 냉장고 사진',
      desc: '냉장고 문을 열고 사진을 찍어 AI에게 보여 주면 그 재료로 만들 수 있는 요리를 제안해 줍니다. 냉장고 안 사진 찍기 → 카메라·+ 버튼으로 올리기 → 건강 조건 말해 주기 3단계와 저녁 반찬·싱겁게 만드는 질문 예시를 담았습니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '챗GPT', '냉장고', '냉장고 사진', '사진', '카메라',
        '요리', '저녁 메뉴', '저녁 메뉴 추천', '오늘 저녁', '반찬', '레시피', '재료', '음식', '혈압',
        '싱겁게', '저염', '유통기한', '알레르기',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 03 — 자녀 목소리 흉내 내는 AI 딥페이크 보이스피싱 1초 구별법',
      url: 'easy-ai.html#deepfake-scam',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 3편 딥페이크 목소리',
      desc: '짧은 목소리만으로도 자녀 목소리를 흉내 내는 AI 딥페이크 보이스피싱을 1초에 구별하는 4단계 — 가족 암호 정하기, 일단 전화 끊기, 저장해 둔 진짜 번호로 다시 걸기, 경찰청 112·금융감독원 1332·거래 은행 콜센터 지급정지 요청.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '딥페이크', '딥보이스', 'AI 보이스피싱', '보이스피싱',
        '목소리', '자녀 목소리', '가족 암호', '전화 끊기', '112', '1332', '경찰청', '금융감독원',
        '지급정지', '거래 은행', '콜센터', '118', '스미싱', '유료 전화',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 04 — 처방전·약봉지·고지서 사진 찍어 쉬운 말로 풀어 보기',
      url: 'easy-ai.html#document-photo',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 4편 약봉지·고지서',
      desc: '처방전·약봉지·고지서를 사진으로 찍어 AI에게 쉬운 말로 풀어 달라고 물어봅니다. 촬영 전 성함·주민등록번호·전화번호·주소·바코드/환자번호 가리기, 글자 선명하게 찍기, 초등학생도 알게 풀어 달라고 하기와 주의할 점을 담았습니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '챗GPT', '처방전', '약봉지', '고지서', '사진',
        '사진 찍기', '가리기', '개인정보', '주민등록번호', '바코드', '환자번호', '복용량', '식전', '식후',
        '납부기한', '금액', '의사', '약사', '주의할 음식',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 05 — 병원·약국 다녀온 날, 말로 10초 요약·가족 카톡 정리하기',
      url: 'easy-ai.html#hospital-memo',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 5편 병원 메모 정리',
      thumb: 'assets/img/easy-ai/easy-ai-05-memo.webp',
      desc: '병원·약국에서 들은 내용을 스마트폰에 대고 10초만 말하면 AI가 먹는 약·먹는 시간·다음 진료일·조심할 것으로 정리해 가족 카톡방에 보낼 수 있게 해 줍니다. 이름·전화번호·예약번호는 말하지 않기, 처방전·약봉투와 대조하기를 안내합니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '병원', '약국', '병원 메모', '진료 메모', '복약',
        '약 먹는 시간', '다음 진료일', '가족 카톡', '카톡 정리', '요약', '10초', '음성', '말로', '처방전',
        '약봉투', '개인정보', '예약번호', '실명', '전화번호',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 06 — 기차·버스·명소 정보로 하루 나들이 동선표 쉽게 짜기',
      url: 'easy-ai.html#trip-plan',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 6편 나들이 동선표',
      thumb: 'assets/img/easy-ai/easy-ai-06-trip.webp',
      desc: '가고 싶은 곳과 나가는 시간만 말하면 AI가 오전·점심·오후 순서로 하루 나들이 동선표를 표처럼 짜 줍니다. 첫차·막차·요금·영업시간은 코레일·버스 앱·카카오맵·네이버지도에서 꼭 다시 확인하도록 안내합니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '나들이', '당일치기', '하루 나들이', '동선', '동선표',
        '여행 계획', '기차', '기차표', '버스', '첫차', '막차', '요금', '코레일', '카카오맵', '네이버지도',
        '명소', '부부 여행', '산책', '비 오면',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 07 — 경조사·명절·친구 단톡방 따뜻한 인사말·답장 3초 만에 쓰기',
      url: 'easy-ai.html#warm-message',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 7편 인사말·답장',
      thumb: 'assets/img/easy-ai/easy-ai-07-message.webp',
      desc: '경조사 축하·위로·명절 인사·친구 단톡방 답장을 누구에게 무슨 일로 보내는지만 말하면 AI가 써 줍니다. 말투(존댓말·친근한 반말·짧게)를 골라 부탁하고 내 말투로 고쳐 보내는 3단계와 질문 예시를 담았습니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', '인사말', '답장', '카톡 답장', '경조사', '축하 문자',
        '위로', '명절 인사', '설 인사', '추석 인사', '단톡방', '말투', '존댓말', '반말', '짧게', '따뜻한',
        '문자', '카톡',
      ],
    },
    {
      title: '🤖 시니어 쉬운 AI · 편 08 — AI가 엉뚱한 소리 할 때 1초 만에 잡아내는 확인법 3가지',
      url: 'easy-ai.html#ai-factcheck',
      badge: '가이드',
      meta: '생활 코너 · 시니어 쉬운 AI · 8편 AI 확인법',
      thumb: 'assets/img/easy-ai/easy-ai-08-factcheck.webp',
      desc: 'AI가 그럴듯하게 틀린 말을 할 때 출처·날짜 묻기, 공식 누리집·앱과 대조하기, 건강·돈·법률은 공식 기관 번호(129·132·1332·1372)로 재확인하기 3가지로 잡아냅니다.',
      keywords: [
        '시니어 쉬운 AI', '쉬운 AI', 'AI', '인공지능', 'AI 확인', '팩트체크', '사실 확인', '출처', '날짜',
        '공식 사이트', '공식 기관', '129', '132', '1332', '1372', '보건복지상담센터', '법률구조공단',
        '금융감독원', '소비자상담센터', '거짓 정보', '확인법', '틀린 말',
      ],
    },
    {
      title: '🎁 2027 무료 선물 · 나의 나침반 다이어리 — 일기·감사 3줄·건강·가계부·습관·달력',
      url: '2027-compass-diary.html?v=20261226-home',
      badge: '가이드',
      meta: '무료 선물 · 2027 다이어리 · 광고 없음',
      desc: '일기·감사 3줄·건강·가계부·습관·연간 목표·2027 공휴일 달력까지 광고 없이 평생 무료! 기록은 내 휴대폰·PC 안에만 저장되고, 매달 말일 JSON으로 백업해요.',
      keywords: [
        '다이어리', '2027', '2027 다이어리', '무료 선물', '무료', '선물', '일기', '일기장', '감사',
        '감사 3줄', '감사일기', '가계부', '건강', '습관', '목표', '연간 목표', '달력', '공휴일',
        '2027 공휴일', '백업', 'JSON', '광고 없음', '나의 나침반', '평생 무료',
      ],
    },
    {
      title: '보험사 조사 서류 서명 전 점검 8선 · 6탭 요약',
      url: 'insurance-docs-check-8-2026.html',
      badge: '가이드',
      meta: '6탭 요약 · 보험금 청구',
      desc: '보험금 청구 후 보험사가 보내온 조사 서류에 서명하기 전 꼭 확인해야 할 8가지를 6개 탭으로 정리했습니다.',
      keywords: INSURANCE_DOC_KEYWORDS,
    },
    {
      title: '보험사 조사 서류, 서명 전 5분 점검 (심화 보강판)',
      url: 'insurance-docs-slides-deep-2026.html',
      badge: '슬라이드',
      meta: '슬라이드 · 14장 · 심화 보강판',
      desc: '보험사 조사 서류 서명 전 점검 기준 8선과 관련 법령·표준약관을 심화 보강한 14장 슬라이드입니다.',
      keywords: INSURANCE_DOC_KEYWORDS.concat(['슬라이드', '심화', '표준약관', '법령', '5분 점검']),
    },
    {
      title: '2027년 1월 연말정산 부모님 공제·의료비 체크리스트 · 6탭 요약',
      url: 'ep08-yearend-tax-parents-2027.html',
      badge: '가이드',
      meta: '6탭 요약 · 연말정산 부모님 공제',
      desc: '2027년 1월 연말정산에서 부모님 기본공제(소득금액 100만 원·총급여 500만 원 이하)와 만 65세 이상 의료비 세액공제, 2028년부터 달라지는 300만·750만 원 기준, 간소화 일정(2027-01-20~03-10)을 6개 탭으로 정리했습니다.',
      keywords: [
        '연말정산', '2027 연말정산', '부모님 공제', '부모님 기본공제', '기본공제', '부양가족', '부양가족 공제',
        '의료비', '의료비 세액공제', '65세 이상', '만 65세', '실손보험금', '본인부담상한', '간소화', '간소화 서비스',
        '일괄제공', '홈택스', '손택스', '공적연금', '516만 원', '5,166,666원', '300만 원', '750만 원', '소득금액 100만 원',
      ],
    },
    {
      title: '비대면진료 기준 한 장 — 12월 24일 시행 HTML 슬라이드 (9장)',
      url: 'https://sdw1647-collab.github.io/telemedicine-slides.html',
      badge: '슬라이드',
      meta: '슬라이드 · 9장 · 비대면진료',
      desc: '12월 24일부터 시행하는 비대면진료 기준을 9장 슬라이드로 정리했습니다. 재진·초진 기준, 같은 의원 월 2회 건강보험, 초진 7일 처방, 약 수령 방법.',
      keywords: [
        '비대면진료', '비대면 진료', '비대면', '12월 24일', '12월24일', '시행', '재진', '초진',
        '6개월', '같은 의원', '월 2회', '월2회', '건강보험', '전액 본인부담', '본인부담', '7일',
        '처방', '약국', '약 수령', '약수령', '보건복지부', '슬라이드', '원격진료', '화상진료',
      ],
      external: true,
    },
    {
      title: '건강 정보 — 5070 시니어 건강 쇼츠 모아보기 & 30초 건강 자가체크',
      url: 'health.html',
      badge: '페이지',
      meta: '건강 정보 · 자가체크 · 건강 쇼츠',
      desc: '5070 시니어 건강 쇼츠 모아보기와 30초 건강 자가체크, 부모님과 함께 보는 건강 체크리스트를 한곳에서 볼 수 있습니다.',
      keywords: [
        '건강', '건강 정보', '건강 쇼츠', '시니어 건강', '자가체크', '30초 건강 자가체크', '체크리스트',
        '부모님 건강', '혈압', '혈당', '식단', '약', '뇌', '기억력', '관절', '근력', '치아', '검진',
        '비대면진료',
      ],
    },
    {
      title: '📅 2027 나이별 국가건강검진 달력 — 홀수년생·짝수년생 암검진 한눈에',
      url: 'health.html#checkup-calendar',
      badge: '건강 도구',
      meta: '건강 정보 · 2027 건강검진 · 나이별 암검진',
      desc: '출생연도(홀수·짝수년생), 나이대(50·60·70대+), 성별을 누르면 2027년에 받을 일반건강검진·6대 국가암검진(위암·대장암·간암·유방암·자궁경부암·폐암)과 나이별 추가검사(골밀도·폐기능·C형간염 항체 등)를 바로 골라 보여 드립니다.',
      keywords: [
        '건강검진', '나이별 검진', '나이별 건강검진', '2027 건강검진', '2027년 건강검진', '국가건강검진',
        '일반건강검진', '암검진', '6대 암검진', '위암 검진', '대장암 검진', '간암 검진', '유방암 검진',
        '자궁경부암 검진', '폐암 검진', '골밀도', '골밀도 검사', '폐기능 검사', 'C형간염 항체',
        '인지기능장애 검사', '생활습관평가', '우울증 검사', '홀수년생', '짝수년생', '검진 달력',
        '건강검진 달력', '검진 대상', '검진 주기', '2027',
      ],
    },
    {
      title: '연금·건보료 — 6탭 쉬운 요약 & 연금·피부양자 계산기',
      url: 'pension.html',
      badge: '페이지',
      meta: '연금·건보료 · 6탭 요약 · 계산기',
      desc: '국민연금 조기·연기 수령액 비교기와 건강보험 피부양자 간단 체크기, 2026년 연금·건보료 6탭 쉬운 요약 카드입니다.',
      keywords: [
        '연금', '건보료', '국민연금', '조기수령', '조기노령연금', '연기연금', '감액', '증액', 'A값',
        '소득', '재산', '피부양자', '건강보험', '피부양자 계산기', '연금 계산기', '퇴직', '노령연금',
        '부양가족', '보험료',
      ],
    },
    {
      title: '생활금융 · 사기 예방 — 숨은 돈·비과세·생활비 절약 & 보이스피싱 예방',
      url: 'safety.html',
      badge: '페이지',
      meta: '생활금융 · 사기·피싱 예방',
      desc: '숨은 보험금·휴면예금 찾기, 카드 포인트 현금화, 비과세 종합저축, 금리 비교, K-패스·통신비 감면부터 보이스피싱·스미싱 예방까지 모은 생활금융 안내입니다.',
      keywords: [
        '생활금융', '사기', '사기 예방', '사기예방', '보이스피싱', '스미싱', '파밍', '메신저피싱',
        '원격앱', '원격제어', '숨은 돈', '숨은 보험금', '휴면예금', '카드 포인트', '포인트 현금화',
        '비과세 종합저축', '금리 비교', '파킹통장', '생활비 절약', 'K-패스', '통신비 감면', '가족·증여',
        '보험금 청구', '112', '1332', '1394', '118', '1577-5500', '신고',
      ],
    },
    {
      title: '쇼츠 모아보기 — 노후 나침반 유튜브 쇼츠 전체',
      url: 'shorts.html',
      badge: '페이지',
      meta: '쇼츠 보관함',
      desc: '연금·세금·혜택부터 뇌·기억력, 혈압·혈관, 식단·약, 관절·근력까지 시니어 건강 쇼츠를 키워드와 주제로 찾아보는 쇼츠 보관함입니다.',
      keywords: ['쇼츠', '유튜브 쇼츠', '숏폼', '영상', '유튜브', '전체 쇼츠', '쇼츠 모아보기', '쇼츠 보관함'],
    },
    {
      title: '블로그 전체 글 — 노후 나침반 네이버 블로그 보관함',
      url: 'blog.html',
      badge: '페이지',
      meta: '블로그 보관함',
      desc: '연금·기초연금, 건보료·세금·혜택, 자산·투자, 시니어 건강, 생활·AI·기타 주제의 네이버 블로그 모든 글을 키워드와 주제로 찾아보세요.',
      keywords: ['블로그', '네이버 블로그', '블로그 글', '보관함', '전체 글', '포스팅', '글 모음'],
    },
    {
      title: '오늘의 올드팝 — 5070 추억의 올드팝 라운지',
      url: 'oldpop.html',
      badge: '페이지',
      meta: '올드팝 라운지',
      desc: '월~토요일마다 쉬어가기 좋은 5070 시니어 맞춤 추억의 올드팝을 소개하는 라운지입니다.',
      keywords: ['올드팝', '추억의 올드팝', '7080', '팝송', '음악', '노래', '추억', '라운지', '오늘의 올드팝'],
    },
    {
      title: '동산중 12회 올드팝 주크박스 — 추억의 올드팝 듣기',
      url: 'jukebox.html',
      badge: '페이지',
      meta: '주크박스 · 올드팝 듣기',
      desc: '추억의 올드팝을 1970년대 호두나무 스테레오 콘솔 주크박스로 듣고, 신청곡도 남길 수 있습니다.',
      keywords: ['주크박스', '올드팝', '추억의 올드팝', '음악', '노래', '동산중', '신청곡', '듣기', '콘솔'],
    },
    {
      title: '질문·주제 제안 — 노후 나침반',
      url: 'contact.html',
      badge: '페이지',
      meta: '질문·제안',
      desc: '구글 설문지로 간편하게 남기는 노후 나침반 질문·주제 제안 창구입니다.',
      keywords: ['질문', '제안', '문의', '건의', '설문지', '구글 설문지', '주제 제안', '질문·제안'],
    },
    {
      title: '안내 — 개인정보처리방침·공식 출처·면책 안내',
      url: 'info.html',
      badge: '페이지',
      meta: '안내',
      desc: '노후 나침반 개인정보처리방침(1년 보관 후 파기), 공식 출처 목록, 의료·금융 면책 안내 페이지입니다.',
      keywords: [
        '안내', '개인정보', '개인정보처리방침', '개인정보 보호', '출처', '공식 출처', '면책', '이용 안내',
        '운영자', '이메일',
      ],
    },
  ];

  // ------------------------------------------------------------
  // 2. 공통 유틸
  // ------------------------------------------------------------
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str == null ? '' : str).toLowerCase().replace(/\s+/g, '');
  }

  function tokensOf(query) {
    return String(query == null ? '' : query)
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .map(norm)
      .filter(Boolean);
  }

  function safeArr(v) {
    return Array.isArray(v) ? v : [];
  }

  function getData() {
    return window.NOHU_DATA && typeof window.NOHU_DATA === 'object' ? window.NOHU_DATA : {};
  }

  // 공백을 무시한 하이라이트: 원문 인덱스로 되돌려 <mark>로 감싼다. (반드시 esc 처리)
  function normMap(raw) {
    var out = '';
    var map = [];
    for (var i = 0; i < raw.length; i++) {
      var ch = raw.charAt(i);
      if (/\s/.test(ch)) continue;
      var low = ch.toLowerCase();
      for (var k = 0; k < low.length; k++) {
        out += low.charAt(k);
        map.push(i);
      }
    }
    return { text: out, map: map };
  }

  function highlight(raw, tokens) {
    var text = String(raw == null ? '' : raw);
    if (!text || !tokens || !tokens.length) return esc(text);
    var nm = normMap(text);
    var ranges = [];
    tokens.forEach(function (tok) {
      if (!tok) return;
      var from = 0;
      while (from <= nm.text.length - tok.length) {
        var idx = nm.text.indexOf(tok, from);
        if (idx === -1) break;
        var start = nm.map[idx];
        var end = nm.map[idx + tok.length - 1] + 1;
        ranges.push([start, end]);
        from = idx + tok.length;
      }
    });
    if (!ranges.length) return esc(text);
    ranges.sort(function (a, b) {
      return a[0] - b[0] || b[1] - a[1];
    });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) {
        if (r[1] > last[1]) last[1] = r[1];
      } else {
        merged.push([r[0], r[1]]);
      }
    });
    var html = '';
    var cursor = 0;
    merged.forEach(function (r) {
      if (r[0] > cursor) html += esc(text.slice(cursor, r[0]));
      html += '<mark>' + esc(text.slice(r[0], r[1])) + '</mark>';
      cursor = r[1];
    });
    html += esc(text.slice(cursor));
    return html;
  }

  function makeSnippet(raw, tokens, maxLen) {
    var text = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!text) return '';
    var max = maxLen || 110;
    if (text.length <= max) return text;
    var nm = normMap(text);
    var first = -1;
    (tokens || []).forEach(function (tok) {
      var idx = nm.text.indexOf(tok);
      if (idx !== -1) {
        if (first === -1 || idx < first) first = idx;
      }
    });
    var start = 0;
    if (first !== -1) {
      var rawPos = nm.map[first] || 0;
      start = Math.max(0, rawPos - Math.floor(max / 4));
    }
    var end = Math.min(text.length, start + max);
    if (end - start < max) start = Math.max(0, end - max);
    return (start > 0 ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
  }

  // ------------------------------------------------------------
  // 3. 검색 색인 만들기 (data.js를 열 때마다 새로 읽음)
  // ------------------------------------------------------------
  function makeItem(o) {
    o._titleN = norm(o.title);
    o._keysN = norm(o.keys);
    o._metaN = norm(o.meta);
    o._bodyN = norm(o.body);
    o._allN = o._titleN + '|' + o._keysN + '|' + o._metaN + '|' + o._bodyN;
    return o;
  }

  // 2026-12-26 — 검색 결과 왼쪽 40×40 썸네일/아이콘: thumb가 있으면 실제 카툰 그림, 없으면 카테고리 색 배지 + 이모지
  function guideVisual(g) {
    var u = String(g.url || '');
    var t = String(g.title || '');
    if (g.thumb) return { thumb: g.thumb, icon: '🤖', tone: 'purple' };
    if (u.indexOf('easy-ai.html') === 0) return { icon: '🤖', tone: 'purple' };
    if (u === 'health.html' || t.indexOf('건강') !== -1) return { icon: '🏥', tone: 'green' };
    if (u.indexOf('pension') !== -1 || t.indexOf('연금') !== -1) return { icon: '💰', tone: 'gold' };
    return { icon: '📝', tone: 'navy' };
  }

  function safetyVisual(c) {
    if (c.thumb) return { thumb: c.thumb, icon: '⚖️', tone: 'green' };
    var law = String(c.lawCategory || '');
    if (law.indexOf('혜택') !== -1) return { icon: '💰', tone: 'gold' };
    return { icon: '⚖️', tone: 'green' };
  }

  function buildIndex() {
    var d = getData();
    var items = [];

    // 3-1. 가이드·슬라이드·안내 페이지
    GUIDES_INDEX.forEach(function (g, i) {
      var extra = '';
      if (g.url === 'health.html') {
        extra = safeArr(d.HEALTH_CHECKLIST)
          .map(function (c) {
            return c && c.text ? c.text : '';
          })
          .join(' ');
      }
      if (g.url === 'pension.html') {
        extra = safeArr(d.PENSION_TABS)
          .map(function (t) {
            return [t.label || '', t.heading || '', safeArr(t.points).join(' '), t.note || ''].join(' ');
          })
          .join(' ');
      }
      var gv = guideVisual(g);
      items.push(
        makeItem({
          type: 'guide',
          order: i,
          badge: g.badge || '가이드',
          thumb: gv.thumb || '',
          icon: gv.icon,
          tone: gv.tone,
          title: g.title,
          url: g.url,
          meta: g.meta || '',
          snippet: g.desc || '',
          keys: safeArr(g.keywords).join(' '),
          body: [g.desc || '', extra].join(' '),
          external: !!g.external || /^https?:\/\//i.test(g.url),
        })
      );
    });

    // 3-2. 쇼츠 (SHORTS_LIST + 누락된 HEALTH_SHORTS는 합치고 중복 제거)
    var shorts = safeArr(d.SHORTS_LIST).slice();
    var seenUrls = {};
    shorts.forEach(function (s) {
      if (s && s.youtubeUrl) seenUrls[s.youtubeUrl] = true;
    });
    safeArr(d.HEALTH_SHORTS).forEach(function (s) {
      if (s && s.youtubeUrl && !seenUrls[s.youtubeUrl]) {
        seenUrls[s.youtubeUrl] = true;
        shorts.push(s);
      }
    });
    shorts.forEach(function (s, i) {
      if (!s || !s.title) return;
      var url = s.youtubeUrl || '';
      items.push(
        makeItem({
          type: 'shorts',
          order: i,
          badge: '쇼츠',
          icon: '🎬',
          tone: 'purple',
          title: s.title,
          url: url || 'shorts.html',
          meta: [s.category || '', s.duration || ''].filter(Boolean).join(' · '),
          snippet: s.summary || '',
          keys: safeArr(s.keywords).join(' '),
          body: s.summary || '',
          external: /^https?:\/\//i.test(url),
        })
      );
    });

    // 3-3. 생활금융·사기 예방 카드 (SAFETY_CASES)
    safeArr(d.SAFETY_CASES).forEach(function (c, i) {
      if (!c || !c.title) return;
      var sv = safetyVisual(c);
      items.push(
        makeItem({
          type: 'safety',
          order: i,
          badge: '생활금융',
          thumb: sv.thumb || '',
          icon: sv.icon,
          tone: sv.tone,
          title: c.title,
          url: 'safety.html#cases',
          meta: [c.category || '', c.type || ''].filter(Boolean).join(' · '),
          snippet: c.method || c.tip || '',
          keys: safeArr(c.keywords).join(' '),
          body: [c.method || '', c.tip || '', c.source || ''].join(' '),
          external: false,
        })
      );
    });

    // 3-4. 블로그 글 (BLOG_POSTS)
    safeArr(d.BLOG_POSTS).forEach(function (p, i) {
      if (!p || !p.title) return;
      var url = p.url || 'blog.html';
      items.push(
        makeItem({
          type: 'blog',
          order: i,
          badge: '블로그',
          icon: '📝',
          tone: 'gold',
          title: p.title,
          url: url,
          meta: [p.category || '', p.date || ''].filter(Boolean).join(' · '),
          snippet: '',
          keys: p.category || '',
          body: '',
          external: /^https?:\/\//i.test(url),
        })
      );
    });

    // 3-5. 올드팝 (OLDPOP_LIST)
    safeArr(d.OLDPOP_LIST).forEach(function (o, i) {
      if (!o || !o.title) return;
      var url = o.youtubeUrl || 'oldpop.html';
      items.push(
        makeItem({
          type: 'oldpop',
          order: i,
          badge: '올드팝',
          icon: '🎧',
          tone: 'purple',
          title: o.title,
          url: url,
          meta: [o.artist || '', o.year || '', o.day || '', o.mood || ''].filter(Boolean).join(' · '),
          snippet: o.story || '',
          keys: [o.artist || '', o.year || '', o.day || '', o.mood || ''].join(' '),
          body: o.story || '',
          external: /^https?:\/\//i.test(url),
        })
      );
    });

    return items;
  }

  function searchItems(items, query) {
    var tokens = tokensOf(query);
    if (!tokens.length) return { tokens: [], results: [] };
    var full = tokens.join('');
    var results = [];
    items.forEach(function (it, idx) {
      var ok = tokens.every(function (t) {
        return it._allN.indexOf(t) !== -1;
      });
      if (!ok) return;
      var score = 0;
      if (it._titleN.indexOf(full) !== -1) score += 60;
      var allTitle = true;
      tokens.forEach(function (t) {
        if (it._titleN.indexOf(t) !== -1) {
          score += 30;
        } else {
          allTitle = false;
          if (it._keysN.indexOf(t) !== -1) score += 14;
          if (it._metaN.indexOf(t) !== -1) score += 6;
          if (it._bodyN.indexOf(t) !== -1) score += 4;
        }
      });
      if (allTitle) score += 20;
      results.push({ item: it, score: score, idx: idx });
    });
    results.sort(function (a, b) {
      return b.score - a.score || a.idx - b.idx;
    });
    return { tokens: tokens, results: results };
  }

  function groupResults(results) {
    var g = { guide: [], safety: [], shorts: [], blog: [], oldpop: [] };
    results.forEach(function (r) {
      if (g[r.item.type]) g[r.item.type].push(r);
    });
    return g;
  }

  // ------------------------------------------------------------
  // 4. 모달 UI
  // ------------------------------------------------------------
  var items = [];
  var query = '';
  var activeType = 'all';
  var currentTokens = [];
  var currentResults = [];
  var grouped = { guide: [], safety: [], shorts: [], blog: [], oldpop: [] };
  var lastFocus = null;

  var modal, dialog, input, form, tabsEl, bodyEl, closeBtn, homeForm, homeInput;
  var homeTimer = null;
  var homeComposing = false;

  function countsText() {
    var c = { guide: 0, safety: 0, shorts: 0, blog: 0, oldpop: 0 };
    items.forEach(function (it) {
      if (c[it.type] != null) c[it.type]++;
    });
    return (
      '가이드·슬라이드 ' + c.guide + ' · 생활금융·사기예방 ' + c.safety + ' · 쇼츠 ' + c.shorts +
      ' · 블로그 ' + c.blog + ' · 올드팝 ' + c.oldpop + ' — 모두 ' + items.length + '개'
    );
  }

  function chipsHtml() {
    return RECOMMENDED.map(function (w) {
      return '<button type="button" class="ss-chip" data-ss-chip="' + esc(w) + '">' + esc(w) + '</button>';
    }).join('');
  }

  function ensureModal() {
    modal = document.getElementById('siteSearchModal');
    if (modal) return;
    modal = document.createElement('div');
    modal.id = 'siteSearchModal';
    modal.className = 'site-search-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="site-search-backdrop" data-ss-close></div>' +
      '<div class="site-search-dialog" role="dialog" aria-modal="true" aria-labelledby="siteSearchTitle">' +
        '<div class="site-search-head">' +
          '<h2 class="site-search-title" id="siteSearchTitle"><span aria-hidden="true">🔍</span> 사이트 통합 검색</h2>' +
          '<button type="button" class="site-search-close" data-ss-close aria-label="검색창 닫기">×</button>' +
        '</div>' +
        '<form class="site-search-form" role="search" autocomplete="off">' +
          '<span class="site-search-icon" aria-hidden="true">🔍</span>' +
          '<label class="skip-link" for="siteSearchInput">검색어 입력</label>' +
          '<input class="site-search-input" id="siteSearchInput" type="search" placeholder="건강·연금·가이드 검색" autocomplete="off" />' +
          '<button type="submit" class="site-search-submit">검색</button>' +
        '</form>' +
        '<div class="site-search-tabs" role="tablist" aria-label="검색 결과 유형" hidden></div>' +
        '<div class="site-search-body" id="siteSearchBody"></div>' +
        '<p class="site-search-foot" id="siteSearchFoot"></p>' +
      '</div>';
    document.body.appendChild(modal);

    dialog = modal.querySelector('.site-search-dialog');
    input = modal.querySelector('#siteSearchInput');
    form = modal.querySelector('.site-search-form');
    tabsEl = modal.querySelector('.site-search-tabs');
    bodyEl = modal.querySelector('#siteSearchBody');
    closeBtn = modal.querySelector('.site-search-close');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      runSearch(input.value, true);
    });

    input.addEventListener('input', function (e) {
      if (e && e.isComposing) return;
      runSearch(input.value, true);
    });

    tabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-ss-tab]') : null;
      if (!btn) return;
      activeType = btn.getAttribute('data-ss-tab') || 'all';
      renderTabs();
      renderBody();
      if (bodyEl) bodyEl.scrollTop = 0;
    });

    bodyEl.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-ss-chip]') : null;
      if (chip) {
        var word = chip.getAttribute('data-ss-chip') || '';
        input.value = word;
        activeType = 'all';
        runSearch(word, true);
        try {
          input.focus();
          input.setSelectionRange(word.length, word.length);
        } catch (err) {}
        return;
      }
      var jump = e.target.closest ? e.target.closest('[data-ss-tab-jump]') : null;
      if (jump) {
        activeType = jump.getAttribute('data-ss-tab-jump') || 'all';
        renderTabs();
        renderBody();
        if (bodyEl) bodyEl.scrollTop = 0;
        return;
      }
      var link = e.target.closest ? e.target.closest('[data-ss-result]') : null;
      if (link) {
        // 같은 창 이동·새 창 열기 모두 모달을 닫은 뒤 이동
        setTimeout(function () {
          closeModal(true);
        }, 0);
      }
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal || (e.target.closest && e.target.closest('[data-ss-close]'))) {
        closeModal(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        closeModal(false);
      } else if (e.key === 'Tab' && dialog) {
        var focusables = dialog.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function renderEmpty() {
    tabsEl.hidden = true;
    tabsEl.innerHTML = '';
    bodyEl.innerHTML =
      '<div class="ss-empty">' +
        '<p class="ss-hint">찾고 싶은 단어를 입력하거나 아래 추천 검색어를 눌러 보세요.</p>' +
        '<div class="ss-chips" aria-label="추천 검색어">' + chipsHtml() + '</div>' +
        '<p class="ss-scope">검색 대상: ' + esc(countsText()) + '</p>' +
      '</div>';
    var foot = document.getElementById('siteSearchFoot');
    if (foot) foot.textContent = '검색은 이 브라우저 안에서만 이뤄지며, 입력한 검색어는 어디에도 전송·저장되지 않습니다.';
  }

  function renderTabs() {
    if (!query) {
      tabsEl.hidden = true;
      tabsEl.innerHTML = '';
      return;
    }
    var total = currentResults.length;
    var html = '<button type="button" class="ss-tab' + (activeType === 'all' ? ' is-active' : '') +
      '" role="tab" aria-selected="' + (activeType === 'all' ? 'true' : 'false') + '" data-ss-tab="all">' +
      esc(TYPE_LABEL.all) + ' <span>' + total + '</span></button>';
    TYPE_ORDER.forEach(function (t) {
      var n = grouped[t] ? grouped[t].length : 0;
      if (!n) return;
      html += '<button type="button" class="ss-tab' + (activeType === t ? ' is-active' : '') +
        '" role="tab" aria-selected="' + (activeType === t ? 'true' : 'false') + '" data-ss-tab="' + t + '">' +
        esc(TYPE_LABEL[t]) + ' <span>' + n + '</span></button>';
    });
    tabsEl.hidden = false;
    tabsEl.innerHTML = html;
  }

  function itemHtml(r, tokens) {
    var it = r.item;
    var snippet = '';
    if (it.snippet) {
      var piece = makeSnippet(it.snippet, tokens, 110);
      if (piece) snippet = '<span class="ss-item-snippet">' + highlight(piece, tokens) + '</span>';
    }
    var target = it.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    var meta = it.meta ? '<span class="ss-item-meta">' + esc(it.meta) + '</span>' : '';
    var thumb;
    if (it.thumb) {
      thumb = '<span class="ss-item-thumb"><img class="ss-thumb-img" src="' + esc(it.thumb) + '" alt="" width="40" height="40" loading="lazy" decoding="async" /></span>';
    } else {
      thumb = '<span class="ss-item-thumb ss-thumb-tone-' + esc(it.tone || 'navy') + '" aria-hidden="true">' + esc(it.icon || '🔎') + '</span>';
    }
    return (
      '<li>' +
        '<a class="ss-item" href="' + esc(it.url) + '"' + target + ' data-ss-result>' +
          thumb +
          '<span class="ss-item-body">' +
            '<span class="ss-item-top"><span class="ss-badge ss-badge-' + esc(it.type) + '">' + esc(it.badge) + '</span></span>' +
            '<span class="ss-item-title">' + highlight(it.title, tokens) + '</span>' +
            meta +
            snippet +
          '</span>' +
        '</a>' +
      '</li>'
    );
  }

  function groupHtml(type, list, tokens, isAll) {
    if (!list || !list.length) return '';
    var shown = isAll ? list.slice(0, MAX_PER_GROUP) : list;
    var more = '';
    if (isAll && list.length > MAX_PER_GROUP) {
      more =
        '<button type="button" class="ss-more" data-ss-tab-jump="' + type + '">' +
        esc(SECTION_LABEL[type]) + ' 결과 ' + list.length + '건 모두 보기 →</button>';
    }
    return (
      '<section class="ss-group" data-ss-group="' + type + '">' +
        '<div class="ss-group-head">' +
          '<h3 class="ss-group-title">' + esc(SECTION_LABEL[type]) +
            ' <span class="ss-group-count">' + list.length + '건</span></h3>' +
        '</div>' +
        '<ul class="ss-list">' + shown.map(function (r) { return itemHtml(r, tokens); }).join('') + '</ul>' +
        more +
      '</section>'
    );
  }

  function renderBody() {
    var foot = document.getElementById('siteSearchFoot');
    if (!query) {
      renderEmpty();
      return;
    }
    if (foot) foot.textContent = '검색은 이 브라우저 안에서만 이뤄지며, 입력한 검색어는 어디에도 전송·저장되지 않습니다.';

    if (!currentResults.length) {
      bodyEl.innerHTML =
        '<div class="ss-noresult">' +
          '<p class="ss-noresult-title">‘' + esc(query) + '’에 맞는 결과를 찾지 못했습니다.</p>' +
          '<p class="ss-hint">띄어쓰기를 바꾸거나 다른 단어로 찾아보시고, 아래 추천 검색어도 눌러 보세요.</p>' +
          '<div class="ss-chips" aria-label="추천 검색어">' + chipsHtml() + '</div>' +
        '</div>';
      return;
    }

    var html = '';
    if (activeType === 'all') {
      html += '<p class="ss-summary" aria-live="polite"><strong>‘' + esc(query) + '’</strong> 검색 결과 총 <strong>' +
        currentResults.length + '</strong>건</p>';
      TYPE_ORDER.forEach(function (t) {
        html += groupHtml(t, grouped[t], currentTokens, true);
      });
    } else {
      var list = grouped[activeType] || [];
      html += '<p class="ss-summary" aria-live="polite"><strong>‘' + esc(query) + '’</strong> · ' +
        esc(SECTION_LABEL[activeType]) + ' <strong>' + list.length + '</strong>건</p>';
      html += groupHtml(activeType, list, currentTokens, false);
    }
    bodyEl.innerHTML = html;
  }

  function runSearch(raw, resetTab) {
    query = String(raw == null ? '' : raw).trim();
    if (resetTab) activeType = 'all';
    if (!query) {
      currentTokens = [];
      currentResults = [];
      grouped = { guide: [], safety: [], shorts: [], blog: [], oldpop: [] };
      renderEmpty();
      return;
    }
    var res = searchItems(items, query);
    currentTokens = res.tokens;
    currentResults = res.results;
    grouped = groupResults(currentResults);
    if (activeType !== 'all' && !(grouped[activeType] && grouped[activeType].length)) {
      activeType = 'all';
    }
    renderTabs();
    renderBody();
  }

  function openModal(q) {
    ensureModal();
    items = buildIndex(); // data.js 자동 동기화 반영
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('site-search-open');
    input.value = q == null ? '' : String(q);
    activeType = 'all';
    runSearch(input.value, true);
    window.requestAnimationFrame(function () {
      setTimeout(function () {
        try {
          input.focus();
          input.setSelectionRange(input.value.length, input.value.length);
        } catch (err) {}
      }, 30);
    });
  }

  function closeModal(skipRestore) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('site-search-open');
    if (homeInput) homeInput.value = '';
    if (!skipRestore && lastFocus && typeof lastFocus.focus === 'function') {
      try {
        lastFocus.focus();
      } catch (err) {}
    }
  }

  function scheduleHomeOpen() {
    if (homeTimer) clearTimeout(homeTimer);
    homeTimer = setTimeout(function () {
      homeTimer = null;
      if (!homeInput) return;
      var q = homeInput.value.trim();
      if (!q) return;
      homeInput.value = '';
      openModal(q);
    }, HOME_DEBOUNCE_MS);
  }

  function init() {
    // 헤더 🔍 버튼
    document.querySelectorAll('[data-site-search-open]').forEach(function (btn) {
      if (btn.getAttribute('data-ss-bound') === '1') return;
      btn.setAttribute('data-ss-bound', '1');
      btn.addEventListener('click', function () {
        openModal('');
      });
    });

    // 홈 슬림 검색바
    homeForm = document.getElementById('homeSearchForm');
    homeInput = document.getElementById('homeSearchInput');
    if (homeForm && homeInput) {
      homeForm.addEventListener('submit', function (e) {
        e.preventDefault();
        if (homeTimer) {
          clearTimeout(homeTimer);
          homeTimer = null;
        }
        var q = homeInput.value.trim();
        homeInput.value = '';
        openModal(q);
      });
      homeInput.addEventListener('compositionstart', function () {
        homeComposing = true;
        if (homeTimer) {
          clearTimeout(homeTimer);
          homeTimer = null;
        }
      });
      homeInput.addEventListener('compositionend', function () {
        homeComposing = false;
        if (homeInput.value.trim()) scheduleHomeOpen();
      });
      homeInput.addEventListener('input', function (e) {
        if (homeComposing || (e && e.isComposing) || homeInput.isComposing) return;
        if (homeInput.value.trim()) scheduleHomeOpen();
      });
    }

    ensureModal();

    window.NOHU_SITE_SEARCH = {
      open: openModal,
      close: closeModal,
      index: buildIndex,
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
