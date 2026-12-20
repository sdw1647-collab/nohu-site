/**
 * ============================================================
 * 노후 나침반 콘텐츠 데이터 파일 (assets/js/data.js)
 * ============================================================
 *
 * [초보자용 추가·수정 방법]
 * 아래 배열에 있는 한 줄을 그대로 복사(Ctrl+C)해서 바로 아래 줄에 붙여넣기(Ctrl+V)한 뒤,
 * 따옴표('...') 안의 글자만 바꾸면 홈페이지 화면에 자동으로 반영됩니다!
 * 주의: 각 항목 끝의 쉼표(,)를 지우지 마세요.
 *
 * 1. 연금·건보료 6탭 요약 추가/수정 -> PENSION_TABS
 * 2. 시니어 건강 쇼츠 추가/수정       -> HEALTH_SHORTS
 * 3. 부모님과 함께 보는 체크리스트    -> HEALTH_CHECKLIST
 * 4. 월~토 오늘의 올드팝 추가/수정 -> OLDPOP_LIST
 * 5. 네이버 블로그 대표 글 & 주제별 필터 -> BLOG_POSTS
 */

window.NOHU_DATA = {
  // 공식 채널·이메일 안내 (운영자 정보 변경 시 여기만 수정하세요)
  SITE_META: {
    brandName: '노후 나침반',
    tagline: '5070 시니어를 위한 쉬운 연금·건강·일상 안내소',
    siteUrl: 'https://nohu-nachimban.netlify.app',
    youtubeChannelUrl: 'https://www.youtube.com/@노후나침반-w3q',
    blogUrl: 'https://blog.naver.com/nohu_nachimban',
    privacyEmail: 'sdw1647@gmail.com', // 운영자 이메일 (개인정보 수정·삭제 요청 접수)
    inquiryFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLScQR1cT6LGiyH6G5VtnqvT0pw98l8IkuSAWqEcbONqrCgzpCg/viewform', // 질문·주제 제안 구글 설문지
    sixTabHubUrl: 'https://sdw1647-collab.github.io/', // 한눈에 보는 6탭 모바일 요약집 (GitHub Pages)
    lastUpdated: '2026-12-20', // 첫 화면 상단 배지·하단 기준일에 자동 반영됩니다.
  },

  // ------------------------------------------------------------
  // 1. 네이버 블로그 최신 대표 글 (홈 index.html 주제별 필터 · pension.html/health.html 관련 글 자동 연동)
  //    category 는 '연금·기초연금' / '건보료·혜택' / '시니어 건강' 중 하나로 적어 주세요.
  // 복붙 예시: { category: '시니어 건강', title: '글 제목', date: '2026.12.19', url: 'https://blog.naver.com/nohu_nachimban/글번호' },
  // ------------------------------------------------------------
  BLOG_POSTS: [
    {
      category: '시니어 건강',
      title: '겨울철 혈압 혈당 낮추는 식단, 2026년 12월 질병관리청 기준 5070 국물·간식 전·후 비교표',
      date: '2026.12.19',
      url: 'https://blog.naver.com/nohu_nachimban/224523172045',
    },
    {
      category: '연금·기초연금',
      title: '[2027년 개편 추진] 기초연금 차등 지급 OX, 하위 30% 월 38만 원·부부감액 10% 핵심 정리',
      date: '2026.12.18',
      url: 'https://blog.naver.com/nohu_nachimban/224521952012',
    },
    {
      category: '연금·기초연금',
      title: '2026년 국민연금 유족연금 총정리 | 배우자 사망 시 40·50·60%, 내 연금과 겹치면 30%만 더합니다',
      date: '2026.12.17',
      url: 'https://blog.naver.com/nohu_nachimban/224521379876',
    },
    {
      category: '시니어 건강',
      title: '겨울철 혈압·혈관 지키는 식탁 총정리 | 하루 소금 5g 줄이고 꼭 챙길 제철 음식 5가지와 혈압약 주의사항',
      date: '2026.12.17',
      url: 'https://blog.naver.com/nohu_nachimban/224520286427',
    },
    {
      category: '건보료·혜택',
      title: '2026년 건강보험료 조정신청 총정리 | 퇴직·폐업 후 올랐다면 12월분부터 줄이는 3가지 체크',
      date: '2026.12.16',
      url: 'https://blog.naver.com/nohu_nachimban/224520128394',
    },
    {
      category: '건보료·혜택',
      title: '2027년 보험료·연금 문턱 총정리 | 국민연금 10%, 건보료 동결, 기초연금 개편',
      date: '2026.12.16',
      url: 'https://blog.naver.com/nohu_nachimban/224519011867',
    },
  ],

  // ------------------------------------------------------------
  // 3. 연금·건보료 6탭 쉬운 요약 카드 (pension.html)
  // 탭 순서는 6개 고정: core, early, delay, income, property, checklist
  // ------------------------------------------------------------
  PENSION_TABS: [
    {
      id: 'core',
      label: '① 한눈에 핵심',
      heading: '2026년 연금·건보료, 이 3가지만 기억하세요',
      points: [
        '국민연금은 출생연도별 정상 수령 나이(만 61~65세)를 기준으로 최대 5년 앞당기거나(조기), 최대 5년 늦춰(연기) 받을 수 있습니다.',
        '건강보험 피부양자는 ① 부양요건 ② 소득요건(연 2,000만 원 이하) ③ 재산요건(재산세 과세표준 5.4억 원 이하)을 모두 충족해야 합니다.',
        '모든 수치는 개인의 가입 기간·소득·가족 상황에 따라 달라지므로 최종 결정 전 반드시 공단(국민연금 1355 / 건강보험 1577-1000)에서 확인하세요.',
      ],
      note: '기준 시점: 2026년 공식 안내 기준 정리',
    },
    {
      id: 'early',
      label: '② 조기수령 기준',
      heading: '국민연금 조기노령연금 — 일찍 받는 대신 평생 줄어듭니다',
      points: [
        '신청 조건: 국민연금 가입기간 10년 이상 + 신청 시점 월평균소득금액이 2026년 A값(3,193,511원) 이하일 때 가능합니다.',
        '감액률: 1년 일찍 받을 때마다 연 6%(월 0.5%)씩 줄어들며, 최대 5년 앞당기면 30%가 감액된 금액을 평생 받습니다.',
        '주의사항: 조기수령 중에 A값을 초과하는 소득이 생기면 연금 지급이 전액 정지됩니다. 또한 연기연금으로 바꿀 수 없습니다.',
      ],
      note: '예시: 월 100만 원 예정자가 5년 조기수령 시 월 70만 원(부양가족연금·물가상승분 제외).',
    },
    {
      id: 'delay',
      label: '③ 연기연금 기준',
      heading: '국민연금 연기연금 — 늦게 받는 대신 매달 더 받습니다',
      points: [
        '증액률: 1년 늦출 때마다 연 7.2%(월 0.6%)씩 늘어나며, 최대 5년 미루면 원래 금액의 136%를 평생 받습니다.',
        '부분 연기 가능: 연금액 전액(100%)뿐 아니라 50%~90% 중 원하는 비율만 선택해 늦출 수 있습니다.',
        '고려할 점: 건강 상태와 기대수명, 그리고 늘어난 연금이 건강보험 피부양자 소득 기준(연 2,000만 원)을 넘기지 않는지 함께 살펴보세요.',
      ],
      note: '예시: 월 100만 원 예정자가 5년 전액 연기 시 월 136만 원(부양가족연금·물가상승분 제외).',
    },
    {
      id: 'income',
      label: '④ 소득·A값 변화',
      heading: '2026년 일하면서 연금 받을 때 소득 기준',
      points: [
        '2026년 국민연금 A값(전체 가입자 최근 3년간 평균소득월액)은 월 3,193,511원입니다.',
        '2026년 6월 17일부터 노령연금 재직자 감액 1·2구간이 폐지되어, A값 초과 소득 200만 원 미만(월 약 5,193,511원 미만)까지는 감액 없이 전액 수령할 수 있습니다.',
        '건강보험 피부양자 판정 시 공적연금(국민연금 등)은 100% 전액 소득으로 합산됩니다. (지역가입자 보험료 산정 시에는 50% 반영)',
      ],
      note: '감액 제외·보험료 산정 시 소득세법상 소득금액(공제 후 금액) 기준을 공단에서 꼭 확인하세요.',
    },
    {
      id: 'property',
      label: '⑤ 피부양자 재산',
      heading: '집값이 아니라 ‘재산세 과세표준’을 확인하세요',
      points: [
        '기본 구간: 재산세 과세표준 합계 5억 4,000만 원 이하이고 연 소득 합계 2,000만 원 이하이면 요건을 충족합니다.',
        '중간 구간: 과세표준이 5억 4,000만 원 초과 ~ 9억 원 이하라면 연 소득 합계가 1,000만 원 이하일 때만 피부양자를 유지할 수 있습니다.',
        '초과 구간: 과세표준이 9억 원을 넘으면 소득과 관계없이 탈락합니다. (형제·자매는 과세표준 1억 8,000만 원 이하 기준)',
      ],
      note: '재산세 과세표준은 매년 6월 1일 기준으로 그해 11월부터 반영되며, 위택스(wetax.go.kr)나 재산세 고지서에서 확인할 수 있습니다.',
    },
    {
      id: 'checklist',
      label: '⑥ 신청 전 점검',
      heading: '결정하기 전 5가지 필수 체크',
      points: [
        '국민연금공단(nps.or.kr / 1355)에서 내 가입기간과 예상 노령연금액을 먼저 조회합니다.',
        '위택스나 재산세 고지서에서 본인·배우자 각각의 재산세 과세표준 합계를 확인합니다.',
        '프리랜서(3.3%)·부업 등 사업소득이 있는지, 특히 주택임대소득이 있는지 점검합니다(주택임대소득은 예외 없이 피부양자 제외).',
        '기혼자는 배우자 한 명만 소득 요건을 넘어도 부부 모두 피부양자에서 동반 탈락할 수 있음을 기억합니다.',
        '매년 11월 자격 재판정 전에 국민건강보험공단(1577-1000) 모의계산과 전화 상담으로 최종 확인합니다.',
      ],
      note: '아래 계산기는 이해를 돕기 위한 참고용 도구이며 공식 판정을 대신하지 않습니다.',
    },
  ],

  // ------------------------------------------------------------
  // 4. 시니어 건강 쇼츠 모아보기 (health.html)
  // ★ 실제 공개 게시한 건강 쇼츠만 최신 회차부터 모았습니다 (2026-12-19 기준 7편).
  // 복붙 한 줄 추가 예시 (맨 위에 붙여 넣으면 최신순 유지):
  // { id: 'h8', category: '관절·근력', title: '제목', duration: '55초', summary: '한 줄 요약', keywords: ['무릎','스트레칭'], youtubeUrl: 'https://www.youtube.com/shorts/영상ID' },
  // ------------------------------------------------------------
  HEALTH_SHORTS: [
    {
      id: 'h1',
      category: '뇌·기억력',
      title: '깜빡이는 기억력, 뇌 게임보다 이것! (뉴욕대 뇌과학자가 밝힌 3가지)',
      duration: '54초',
      summary: '뉴욕대 웬디 스즈키 교수가 밝힌 기억력 지키는 습관 — 10분 걷기로 뇌를 키우고, 잠 7~8시간·사람과 대화·남에게 설명하기를 챙겨 보세요.',
      keywords: ['기억력', '뇌건강', '걷기', '치매', '수면'],
      youtubeUrl: 'https://www.youtube.com/shorts/3Io0WtLEV0U',
    },
    {
      id: 'h2',
      category: '혈압·혈관',
      title: '낮잠, 30분 넘으면 이렇게 됩니다 (미국심장학회 18년 연구)',
      duration: '54초',
      summary: '미국심장학회 18년 연구 — 낮잠은 20분 안팎, 길어도 30분까지. 밤잠 7~9시간을 먼저 챙기세요.',
      keywords: ['낮잠', '수면', '심혈관', '혈압', '고혈압'],
      youtubeUrl: 'https://www.youtube.com/shorts/-mRmCj0JEwY',
    },
    {
      id: 'h3',
      category: '식단·약',
      title: '그 한 모금이 약효를 떨어뜨립니다 (5070 약 복용법)',
      duration: '54초',
      summary: '약은 미지근한 물 한 컵(200~250mL)으로! 커피·녹차, 우유, 자몽주스는 약효를 떨어뜨릴 수 있어요.',
      keywords: ['약', '복용법', '커피', '우유', '자몽주스'],
      youtubeUrl: 'https://www.youtube.com/shorts/7F_TYHeRlPY',
    },
    {
      id: 'h4',
      category: '관절·근력',
      title: '냉찜질? 온찜질? 헷갈리면 더 붓습니다',
      duration: '54초',
      summary: '붓고 뜨거우면 냉찜질(10분), 뻣뻣하면 온찜질(15~20분). 20~30분 이상 냉찜질은 동상 위험이 있습니다.',
      keywords: ['냉찜질', '온찜질', '염좌', '무릎', '어깨'],
      youtubeUrl: 'https://www.youtube.com/shorts/Fy-yf8dzCPk',
    },
    {
      id: 'h5',
      category: '치아·검진',
      title: '12월 31일 지나면 이 혜택 사라집니다 (5070 잇몸·전신 건강)',
      duration: '51초',
      summary: '12월 31일 지나면 올해 혜택은 끝! 만 19세 이상 건강보험 스케일링 연 1회, 의원급 본인부담 1만 8천 원 안팎입니다.',
      keywords: ['스케일링', '치석제거', '건강보험', '치아', '잇몸'],
      youtubeUrl: 'https://www.youtube.com/shorts/-sOypg6yRKk',
    },
    {
      id: 'h6',
      category: '혈압·혈관',
      title: '겨울 아침 이불에서 벌떡 일어나면 위험합니다 (5070 필수 3가지)',
      duration: '53초',
      summary: '이불 속 1분 준비운동, 미지근한 물 한두 컵, 외출 전 보온으로 겨울 아침 혈압 급상승(모닝 서지)을 막아 보세요.',
      keywords: ['혈압', '모닝서지', '아침', '겨울', '혈관'],
      youtubeUrl: 'https://www.youtube.com/shorts/wzfGkVoSBLQ',
    },
    {
      id: 'h7',
      category: '혈당·식습관',
      title: '식사 후 30분, 이 습관이 혈당 200·혈관을 망칩니다 (5070 필수)',
      duration: '38초',
      summary: '식후 바로 눕기와 믹스커피·과일을 피하고, 식사 후 30분 가볍게 걸어 혈당 스파이크를 잡아 보세요.',
      keywords: ['혈당', '식후', '걷기', '식습관', '혈관'],
      youtubeUrl: 'https://www.youtube.com/shorts/MisIX0Gsplw',
    },
  ],

  // ------------------------------------------------------------
  // 5. 부모님과 함께 보는 건강 체크리스트 (health.html — 체크 상태 자동 저장)
  // 복붙 한 줄 추가 예시: { id: 'c9', text: '체크할 내용' },
  // ------------------------------------------------------------
  HEALTH_CHECKLIST: [
    { id: 'c1', text: '아침·저녁 정해진 시간에 혈압과 컨디션을 가볍게 기록해 보았다.' },
    { id: 'c2', text: '하루 20~30분 무리가 가지 않는 속도로 걷기나 의자 스트레칭을 했다.' },
    { id: 'c3', text: '물이나 따뜻한 차를 한꺼번에 말고 조금씩 나누어 마셨다.' },
    { id: 'c4', text: '욕실·현관 바닥에 물기나 걸려 넘어질 물건이 없는지 살폈다.' },
    { id: 'c5', text: '복용 중인 약과 영양제를 겹치지 않게 정리해 두었다(변경 시 의사·약사 상담).' },
    { id: 'c6', text: '매 끼니 두부·달걀·생선·살코기 등 단백질 반찬을 조금씩 챙겼다.' },
    { id: 'c7', text: '올해 국가건강검진 및 예방접종 대상 여부를 확인했다.' },
    { id: 'c8', text: '가슴 통증·어지럼증·급한 호흡곤란 등 이상 신호가 있으면 지체 없이 병원 상담을 받기로 약속했다.' },
  ],

  // ------------------------------------------------------------
  // 6. 월~토 오늘의 올드팝 라운지 (oldpop.html)
  // ★ 단톡방에 실제 공유한 곡(#01~#10)을 최신 회차부터 모아 두었습니다.
  // 복붙 예시:
  // { id: 'p11', day: '월요일', mood: '따뜻한 저녁', title: '#11 곡 제목', artist: '가수명', year: '1970년대', story: '한 줄 감상 안내', youtubeUrl: 'https://www.youtube.com/watch?v=...' }
  // ------------------------------------------------------------
  OLDPOP_LIST: [
    {
      id: 'p10',
      day: '토요일',
      mood: '경쾌한 주말',
      title: '#10 Sultans of Swing',
      artist: 'Dire Straits',
      year: '1978',
      story: '런던의 작은 펍에서 본 무명 밴드의 연주에서 영감을 얻은 곡으로, 손끝이 저절로 리듬을 타는 경쾌한 기타 선율이 주말을 신나게 합니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=h0ffIJ7ZO4U',
    },
    {
      id: 'p9',
      day: '금요일',
      mood: '따뜻한 우정',
      title: "#09 You've Got a Friend",
      artist: 'Carole King',
      year: '1971',
      story: '힘든 날 곁을 지켜 주는 친구를 떠올리게 하는 따뜻한 곡으로, 캐럴 킹이 직접 쓰고 불러 많은 이들의 마음을 위로했습니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=eAR_Ff5A8Rk',
    },
    {
      id: 'p8',
      day: '목요일',
      mood: '겨울 추억',
      title: '#08 Last Christmas',
      artist: 'Wham!',
      year: '1984',
      story: '겨울이면 어김없이 생각나는 크리스마스 명곡으로, 스무 살 조지 마이클이 만든 산뜻한 멜로디가 오래도록 사랑받고 있습니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=1AqeRd-VMxU',
    },
    {
      id: 'p7',
      day: '수요일',
      mood: '담백한 록',
      title: '#07 Have You Ever Seen the Rain',
      artist: 'Creedence Clearwater Revival',
      year: '1971',
      story: '화창한 날 내리는 비를 보며 밴드 안팎의 어려움을 담담하게 그린 곡으로, 맑은 멜로디 속에 깊은 이야기가 배어 있습니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=u1V8YRJnr4Q',
    },
    {
      id: 'p6',
      day: '화요일',
      mood: '부드러운 선율',
      title: '#06 It Never Rains in Southern California',
      artist: 'Albert Hammond',
      year: '1972',
      story: '꿈을 안고 캘리포니아에 간 청년의 씁쓸한 이야기를 부드러운 목소리와 멜로디로 담은 곡입니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=meDpNwem0Vo',
    },
    {
      id: 'p5',
      day: '월요일',
      mood: '월요일 응원',
      title: '#05 Monday, Monday',
      artist: 'The Mamas & The Papas',
      year: '1966',
      story: '월요일 아침의 설렘과 수고로움을 경쾌한 화음으로 풀어낸 곡으로, 한 주의 시작을 가볍게 열어 줍니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=h81Ojd3d2rY',
    },
    {
      id: 'p4',
      day: '일요일',
      mood: '밝은 일요일',
      title: '#04 Beautiful Sunday',
      artist: 'Daniel Boone',
      year: '1972',
      story: '상쾌한 멜로디와 밝은 목소리로 일요일 아침을 기분 좋게 깨워 주는 곡입니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=exjLe4xQsE8',
    },
    {
      id: 'p3',
      day: '토요일',
      mood: '따스한 햇살',
      title: '#03 Here Comes the Sun',
      artist: 'The Beatles',
      year: '1969',
      story: '어두웠던 겨울을 지나 다시 찾아온 봄 햇살을 기리며 조지 해리슨이 쓴 곡으로, 따스한 기타 소리가 마음까지 녹여 줍니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=KQetemT1sWc',
    },
    {
      id: 'p2',
      day: '금요일',
      mood: '깊은 위로',
      title: '#02 Bridge over Troubled Water',
      artist: 'Simon & Garfunkel',
      year: '1970',
      story: '마음이 흔들리는 날, 조용히 손을 잡아 주는 듯한 목소리와 피아노가 든든한 위로가 되어 줍니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=4G-YQA_bsOU',
    },
    {
      id: 'p1',
      day: '목요일',
      mood: '잔잔한 비',
      title: '#01 Rain',
      artist: 'José Feliciano',
      year: '1969',
      story: '잔잔한 기타와 부드러운 목소리로 창밖의 비를 천천히 바라보게 만드는 곡입니다.',
      youtubeUrl: 'https://www.youtube.com/watch?v=SlLzUp2lt4Q',
    },
  ],
};
