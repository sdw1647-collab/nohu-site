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
 * 2. 시니어 건강 쇼츠 추가/수정       -> HEALTH_SHORTS (health.html)
 * 3. 부모님과 함께 보는 체크리스트    -> HEALTH_CHECKLIST
 * 4. 월~토 오늘의 올드팝 추가/수정 -> OLDPOP_LIST
 * 5. 네이버 블로그 전체 글 보관함   -> BLOG_POSTS (blog.html · 홈 · pension · health)
 * 6. 쇼츠 전체 모아보기              -> SHORTS_LIST (shorts.html · 홈 대표 3선 · pension)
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
  // 1. 네이버 블로그 전체 글 (blog.html 보관함 · 홈 index.html 주제별 최신 6편 · pension.html/health.html 관련 글 자동 연동)
  //    ★ 네이버 블로그 RSS(rss.blog.naver.com/nohu_nachimban.xml)에서 확인된 실제 제목·날짜·주소만 최신순으로 모았습니다 (2026-12-20 기준 50편).
  //    category 는 '연금·기초연금' / '건보료·세금·혜택' / '시니어 건강' / '생활·AI·기타' 중 하나로 적어 주세요.
  // 복붙 예시: { category: '시니어 건강', title: '글 제목', date: '2026.12.19', url: 'https://blog.naver.com/nohu_nachimban/글번호' },
  // ------------------------------------------------------------
  BLOG_POSTS: [
    {
      category: '시니어 건강',
      title: '겨울철 혈압 혈당 낮추는 식단, 「2026년 12월 질병관리청 기준」 5070 국물·간식 전·후 비교표',
      date: '2026.12.19',
      url: 'https://blog.naver.com/nohu_nachimban/224523172045',
    },
    {
      category: '연금·기초연금',
      title: '[2027년 개편 추진] 기초연금 차등 지급 OX, 「하위 30% 월 38만 원·부부감액 10%」 5070 핵심 정리',
      date: '2026.12.18',
      url: 'https://blog.naver.com/nohu_nachimban/224521952012',
    },
    {
      category: '연금·기초연금',
      title: '2026년 국민연금 유족연금 총정리 | 배우자 사망 시 「40·50·60%」, 내 연금과 겹치면 30%만 더합니다',
      date: '2026.12.18',
      url: 'https://blog.naver.com/nohu_nachimban/224521379876',
    },
    {
      category: '시니어 건강',
      title: '겨울철 혈압·혈관 지키는 식탁 총정리 | 하루 소금 5g 줄이고 꼭 챙길 제철 음식 5가지와 혈압약 주의사항',
      date: '2026.12.17',
      url: 'https://blog.naver.com/nohu_nachimban/224520286427',
    },
    {
      category: '건보료·세금·혜택',
      title: '2026년 건강보험료 조정신청 총정리 | 퇴직·폐업 후 올랐다면, 「12월분부터」 줄이는 3가지 체크',
      date: '2026.12.17',
      url: 'https://blog.naver.com/nohu_nachimban/224520128394',
    },
    {
      category: '건보료·세금·혜택',
      title: '2027년 보험료·연금 문턱 총정리 | 국민연금 10%, 건보료 동결, 기초연금 개편',
      date: '2026.12.16',
      url: 'https://blog.naver.com/nohu_nachimban/224519011867',
    },
    {
      category: '건보료·세금·혜택',
      title: '주택임대소득 2026년 5070 — 1주택도 「12억원」 넘으면 세금·건보료 달라집니다 ①②③',
      date: '2026.12.16',
      url: 'https://blog.naver.com/nohu_nachimban/224518920055',
    },
    {
      category: '연금·기초연금',
      title: '[2026년 쟁점] 65세 정년 연장 논의, 「5070 연금 공백기」 막는 3가지 방어막',
      date: '2026.12.15',
      url: 'https://blog.naver.com/nohu_nachimban/224517643134',
    },
    {
      category: '연금·기초연금',
      title: '국민연금 2027년 10% 인상, 5070 지역가입자 부담 줄이고 내 연금 지키는 3가지',
      date: '2026.12.15',
      url: 'https://blog.naver.com/nohu_nachimban/224516888417',
    },
    {
      category: '건보료·세금·혜택',
      title: '건강보험료 갑자기 오른 이유, 2026년 11월 새 기준과 2027년 5070 건보료 Q&A 4가지',
      date: '2026.12.13',
      url: 'https://blog.naver.com/nohu_nachimban/224514460664',
    },
    {
      category: '연금·기초연금',
      title: '국민연금 10년 기초연금 비교, 2026년 5070 내 연금 늘리는 방법 3가지',
      date: '2026.12.12',
      url: 'https://blog.naver.com/nohu_nachimban/224513723772',
    },
    {
      category: '건보료·세금·혜택',
      title: '2026년 12월 국회 통과! 2027년부터 달라지는 5070 우리 집 세금 4가지 (연말 마감 혜택까지)',
      date: '2026.12.12',
      url: 'https://blog.naver.com/nohu_nachimban/224513721139',
    },
    {
      category: '연금·기초연금',
      title: '연금저축·IRP, 세금부터 건보료·운용까지 5070이 꼭 알아야 할 핵심 정리',
      date: '2026.12.11',
      url: 'https://blog.naver.com/nohu_nachimban/224512470872',
    },
    {
      category: '연금·기초연금',
      title: '국민연금 조기수령, 5년 일찍 받으면 손해일까? 2026년 팩트체크와 현실적 선택 기준',
      date: '2026.12.09',
      url: 'https://blog.naver.com/nohu_nachimban/224510115198',
    },
    {
      category: '생활·AI·기타',
      title: '인공지능에게 일 맡길 때 꼭 알아야 할 4가지, 모르면 손해입니다',
      date: '2026.12.09',
      url: 'https://blog.naver.com/nohu_nachimban/224509693147',
    },
    {
      category: '건보료·세금·혜택',
      title: '기준시가 신고는 끝났다? 2026~2027 달라지는 상속·증여 세정 환경과 실전 대비 전략',
      date: '2026.12.08',
      url: 'https://blog.naver.com/nohu_nachimban/224508923976',
    },
    {
      category: '건보료·세금·혜택',
      title: '가족 간 계좌이체, 차용과 상속세, 사전 소명 실전 가이드',
      date: '2026.12.08',
      url: 'https://blog.naver.com/nohu_nachimban/224508287312',
    },
    {
      category: '시니어 건강',
      title: '60세 이후 밤마다 깨는 야간뇨, 생리학적 원인부터 숙면 되찾는 저녁 루틴까지',
      date: '2026.12.08',
      url: 'https://blog.naver.com/nohu_nachimban/224508239280',
    },
    {
      category: '건보료·세금·혜택',
      title: '2026년 부동산 세제 대수술! 5070 은퇴 가구 세금 폭탄 피하는 황금 공식(부부 공동명의가 답일까? 종부세·건강보험료 수천만 원 아끼는 명의 변경 전략)',
      date: '2026.08.28',
      url: 'https://blog.naver.com/nohu_nachimban/224393447595',
    },
    {
      category: '생활·AI·기타',
      title: '[중요: 2026년 부동산 계약] 내 자산 지키는 빌라 구분법과 안전 특약 3가지(전세 사기 피하려면? 5070 세대를 위한 [중요: 등기부등본 및 건축물대장 해독법])',
      date: '2026.08.04',
      url: 'https://blog.naver.com/nohu_nachimban/224368153010',
    },
    {
      category: '생활·AI·기타',
      title: '은퇴 후 30년 자산 수성 전략! 왜 5070 세대에 S&P 500이 필수일까?(원금 보존과 수익을 동시에? 시니어 맞춤형 미국 주식 ETF 투자 비법)',
      date: '2026.07.28',
      url: 'https://blog.naver.com/nohu_nachimban/224360147238',
    },
    {
      category: '연금·기초연금',
      title: '[중요: 2026년 연금 제도 개편], 모으는 연금에서 \'쓰는 연금\'으로 세금 수백만 원 아끼는 인출 법칙(사적연금 IRP와 연금저축 100% 활용하는 3단계 절세 로드맵)',
      date: '2026.07.14',
      url: 'https://blog.naver.com/nohu_nachimban/224346003759',
    },
    {
      category: '건보료·세금·혜택',
      title: '아파트 한 채만 있어도 세금 폭탄? 2026년 상속세·증여세 시니어 맞춤형 절세 가이드 2탄(자녀에게 줄까, 며느리에게 줄까? 상속세 0원으로 만드는 10년 주기 사전증여 전략)',
      date: '2026.07.04',
      url: 'https://blog.naver.com/nohu_nachimban/224336125053',
    },
    {
      category: '건보료·세금·혜택',
      title: '부모 자식 간 계좌이체, 잘못하면 세금 폭탄? 국세청 감시 피하는 합법적 차용 방법([중요: 5070 필독] 자녀 자산 형성 돕는 안전한 자산이전 전략과 차용증 확정일자 받는 법)',
      date: '2026.07.02',
      url: 'https://blog.naver.com/nohu_nachimban/224333934554',
    },
    {
      category: '연금·기초연금',
      title: '2026년 바뀐 연금제도 모르면 손해! 노후 건강보험료 폭탄 피하고 50% 절세하는 핵심 비법(사적연금 연 1,500만 원의 비밀: 은퇴 후 건보료 피부양자 자격 철통 방어하는법)',
      date: '2026.07.01',
      url: 'https://blog.naver.com/nohu_nachimban/224333215542',
    },
    {
      category: '시니어 건강',
      title: '식후 치솟는 혈당 스파이크 잡고 근감소증 막는 시니어 맞춤형 5단계 영양 가이드(70대 근육이 20대의 절반? 2026년 노후를 바꾸는 \'근육 저축\'과 식사 순서의 비밀)',
      date: '2026.06.26',
      url: 'https://blog.naver.com/nohu_nachimban/224327675018',
    },
    {
      category: '건보료·세금·혜택',
      title: '2026년 건보료 폭탄 피하려면? 피부양자 자격 유지 조건과 사적연금 인출 전략의 모든 것(은퇴 후 월 500만 원 생활비쓰면서 건강보험료 \'0원\' 만드는 합법적인 자산 인출 순)',
      date: '2026.06.23',
      url: 'https://blog.naver.com/nohu_nachimban/224324298265',
    },
    {
      category: '건보료·세금·혜택',
      title: '자녀에게 짐 아닌 선물을! 시니어를 위한 2026 상속세 면제 한도의 법칙("서울 집 한 채 있으면 대상?" 2026년 상속세 기준과 똑똑한 절세 비법)',
      date: '2026.06.20',
      url: 'https://blog.naver.com/nohu_nachimban/224321651172',
    },
    {
      category: '연금·기초연금',
      title: '2026년 연금 수령의 판도가 바뀝니다! 노후 자산 수명을 늘리는 \'지키는 인출 전략\' 총정리',
      date: '2026.06.18',
      url: 'https://blog.naver.com/nohu_nachimban/224320033408',
    },
    {
      category: '생활·AI·기타',
      title: '밤잠 설치는 주식은 그만! 안전하고 든든한 2026년 은퇴 자산 관리 완벽 가이드(5070 세대 필독! 수수료 0.1% 아껴서 노후 자금 3,500만 원 늘리는 비결)',
      date: '2026.06.16',
      url: 'https://blog.naver.com/nohu_nachimban/224317831534',
    },
    {
      category: '건보료·세금·혜택',
      title: 'ETF 투자 절세 가이드 | 계좌 배치 하나로 수익률이 달라집니다',
      date: '2026.06.10',
      url: 'https://blog.naver.com/nohu_nachimban/224311440842',
    },
    {
      category: '생활·AI·기타',
      title: '5070 은퇴 후 \'월배당 파이프라인\'으로 제2의 월급 만드는 법: 2026 건보료·개편 완벽 가이드(원금 까먹는 고배당은 독(毒)! 시니어를 위한 2026 안전한 월배당 ETF',
      date: '2026.05.27',
      url: 'https://blog.naver.com/nohu_nachimban/224298138555',
    },
    {
      category: '생활·AI·기타',
      title: '5070 연금 계좌 비상! 나스닥 100 지수 40년 만의 개편과 은퇴 자산 지키는 법(내가 묻어둔 ISA·연금 속 나스닥 100, 5월 1일부터 바뀌는 4대 변화 총정리)',
      date: '2026.05.22',
      url: 'https://blog.naver.com/nohu_nachimban/224293213572',
    },
    {
      category: '건보료·세금·혜택',
      title: '세금으로 새는 돈 완벽 방어! 5070 시니어를 위한 \'슈퍼 ISA\' 절세 전략과 실전 지침(배당소득세 비과세의 마법, \'국민성장형 ISA\'로 풍요로운 노후 준비하기)',
      date: '2026.05.19',
      url: 'https://blog.naver.com/nohu_nachimban/224289957521',
    },
    {
      category: '생활·AI·기타',
      title: '2026년, 예금만 하기엔 아까운 이유? 5070을 위한 \'제2의 월급\' 채권 투자법("원금은 지키고 이자는 따박따박" 시니어를 위한 2026 채권 투자 골든타임)',
      date: '2026.05.14',
      url: 'https://blog.naver.com/nohu_nachimban/224285032547',
    },
    {
      category: '건보료·세금·혜택',
      title: '대한민국 미래 산업에 투자하고 내 지갑도 불리는 \'국민성장펀드\' 가이드(세금 환급만 최대 462만 원? 2026년형 역대급 절세 펀드 완벽 분석)',
      date: '2026.05.10',
      url: 'https://blog.naver.com/nohu_nachimban/224280689461',
    },
    {
      category: '연금·기초연금',
      title: '"국민연금만으론 부족해" 은퇴 후 매달 336만 원 만드는 3층 연금 로드맵(2026년 건보료 인상 비상! 5070이 반드시 사수해야 할 \'피부양자\' 자격 전략)',
      date: '2026.05.07',
      url: 'https://blog.naver.com/nohu_nachimban/224277412167',
    },
    {
      category: '시니어 건강',
      title: '기운 없는 5070 주목! 하루 5분 매달리기로 \'생존 근육\' 지키는 비결(굽은 등 펴고 치매까지 예방? 시니어 맞춤형 \'매달리기\' 기적의 효과)',
      date: '2026.05.06',
      url: 'https://blog.naver.com/nohu_nachimban/224276297479',
    },
    {
      category: '건보료·세금·혜택',
      title: '자식 싸움 막는 노후 지혜: 2026년 바뀌는 상속·증여 절세 전략 총정리("며느리·손주에게 주라고요?" 국세청도 합법적으로 인정하는 상속 절세 비법)',
      date: '2026.05.02',
      url: 'https://blog.naver.com/nohu_nachimban/224272591514',
    },
    {
      category: '생활·AI·기타',
      title: '"내 돈이 나보다 먼저 죽으면 어쩌나?" 인플레이션과 하락장을 이기는 4% 인출의 마법(26년 초고령사회 생존법: \'모으는 노후\'에서 \'나오는 노후\'로 갈아타는 3단계 핵심 전략)',
      date: '2026.04.30',
      url: 'https://blog.naver.com/nohu_nachimban/224270410385',
    },
    {
      category: '생활·AI·기타',
      title: '"집만 한 채 있는데 어쩌죠?" 5070 세대를 위한 노후 자금 리모델링 전략(대한민국 평균의 배신! 내 진짜 노후 자산과 매달 120만 원 채우는 법)',
      date: '2026.04.29',
      url: 'https://blog.naver.com/nohu_nachimban/224268873599',
    },
    {
      category: '연금·기초연금',
      title: '은퇴 후 현금흐름 2배로 늘리는 법: 2026 개편안 맞춤형 연금 인출 가이드[2026년 바뀌는 연금 세제, 모르면 내 돈 수백만 원 사라집니다 (은퇴자 필수)]',
      date: '2026.04.27',
      url: 'https://blog.naver.com/nohu_nachimban/224266681714',
    },
    {
      category: '건보료·세금·혜택',
      title: '[2026년 건보료 폭탄 주의보] 내 연금 지키는 5070 완벽 대비책!("몰라서 건보료 수십만 원 냈습니다" 2026년 확 바뀌는 금융환경, 지금 당장 바꿔야 할 통장들)',
      date: '2026.04.25',
      url: 'https://blog.naver.com/nohu_nachimban/224264827346',
    },
    {
      category: '연금·기초연금',
      title: '2026년 국민연금 개편안 총정리! 5070 시니어가 꼭 알아야 할 3가지 핵심 전략(노후 자산 2배 늘리는 법, 2026년 국민연금 맞춤형 가이드로 든든하게 준비하세요)',
      date: '2026.04.23',
      url: 'https://blog.naver.com/nohu_nachimban/224262698822',
    },
    {
      category: '연금·기초연금',
      title: '100세 시대, 마르지 않는 샘물 만들기: 5070을 위한 전략적 연금 설계도(늦었다고 생각할 때가 가장 빠른 골든타임! 15년 만에 7억 만드는 시니어 노후 준비법)',
      date: '2026.04.23',
      url: 'https://blog.naver.com/nohu_nachimban/224262079158',
    },
    {
      category: '건보료·세금·혜택',
      title: '"수익률보다 무서운 세금 폭탄?" 5070 은퇴자가 반드시 알아야 할 ETF 절세 가이드("남는 게 없다고요?" 은퇴 자산 2배로 지키는 \'833만 원의 법칙\'과 ISA 활용법)',
      date: '2026.04.21',
      url: 'https://blog.naver.com/nohu_nachimban/224260276621',
    },
    {
      category: '건보료·세금·혜택',
      title: 'ETF 15.4% 세금만 믿었다가 건보료 폭탄? 5070 은퇴자가 꼭 알아야 할 절세 비밀(똑똑한 시니어의 ETF 투자법! ISA 계좌로 세금과 건보료 걱정 없이 수익 내는 법)',
      date: '2026.04.18',
      url: 'https://blog.naver.com/nohu_nachimban/224256624261',
    },
    {
      category: '생활·AI·기타',
      title: '월 500만 원 현금흐름 만들기! 시니어를 위한 2026 노후 자산 필승 전략(2026년 달라지는 연금 제도, 모르면 손해 보는 \'은퇴 귀족\'의 비밀)',
      date: '2026.04.18',
      url: 'https://blog.naver.com/nohu_nachimban/224256564171',
    },
    {
      category: '연금·기초연금',
      title: '든든한 노후를 위한 IRP 로드맵: 세금은 줄이고 자산은 불리는 비결(퇴직금 지키는 5070 IRP 전략, \'이것\' 모르면 건보료 폭탄 맞습니다)',
      date: '2026.04.16',
      url: 'https://blog.naver.com/nohu_nachimban/224254707834',
    },
    {
      category: '연금·기초연금',
      title: '퇴직금 세금 50% 줄이는 법? 시니어를 위한 IRP 연금 인출 전략 총정리(노후 자금, 이제 \'적립\'보다 \'인출\'이 핵심입니다! 2026 IRP 절세 청사진)',
      date: '2026.04.16',
      url: 'https://blog.naver.com/nohu_nachimban/224254313206',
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
  // 4-1. 쇼츠 모아보기 전체 목록 (shorts.html · 홈 대표 3선 · pension.html 연금·세금 쇼츠)
  // ★ 유튜브 채널 @노후나침반-w3q 에 공개된 쇼츠 전편을 최신순으로 정리했습니다 (2026-12-20 기준 22편).
  //   비공개 영상은 빠지며, 새 쇼츠를 올리면 맨 위에 한 줄만 추가하면 됩니다.
  // 복붙 예시: { id: 's23', category: '시니어 건강', title: '제목', duration: '54초', summary: '한 줄 요약', keywords: ['혈압','걷기'], youtubeUrl: 'https://www.youtube.com/shorts/영상ID' },
  // ------------------------------------------------------------
  SHORTS_LIST: [
    {
      id: 's1',
      category: '뇌·기억력',
      title: '깜빡이는 기억력, 뇌 게임보다 이것! (뉴욕대 뇌과학자가 밝힌 3가지)',
      duration: '54초',
      summary: '뉴욕대 웬디 스즈키 교수가 밝힌 기억력 지키는 습관 — 10분 걷기로 뇌를 키우고, 잠 7~8시간·사람과 대화·남에게 설명하기를 챙겨 보세요.',
      keywords: ['기억력', '뇌건강', '걷기', '치매', '수면'],
      youtubeUrl: 'https://www.youtube.com/shorts/3Io0WtLEV0U',
    },
    {
      id: 's2',
      category: '기타 건강',
      title: '콜레스테롤 아니었다? 80대 건강 지키는 의외의 2가지 (하버드대 85년 연구)',
      duration: '48초',
      summary: '하버드대 성인발달연구(85년) — 80대 건강을 가르는 건 콜레스테롤·혈압보다 관계 만족도! 지지대를 잡고 한 발 서기(양발 1분씩)와 오늘 먼저 안부 연락하기를 챙겨 보세요.',
      keywords: ['80대건강', '한발서기', '낙상예방', '하버드연구', '인간관계'],
      youtubeUrl: 'https://www.youtube.com/shorts/P6Dl1x9_Tcc',
    },
    {
      id: 's3',
      category: '연금·세금·혜택',
      title: '기초연금 38만 원, 아무나 받는 걸까요? (2027 개편안 OX)',
      duration: '55초',
      summary: '2027년 기초연금 개편안(국회 논의 중) — 소득 하위 30% 월 38만 원, 하위 45% 이하 부부 감액은 20%→10%로 완화. OX 6가지로 핵심만 정리했습니다.',
      keywords: ['기초연금', '2027개편', '차등지급', '부부감액', '노후연금'],
      youtubeUrl: 'https://www.youtube.com/shorts/iRWGS7-RXoU',
    },
    {
      id: 's4',
      category: '연금·세금·혜택',
      title: '기준금리 내렸는데 내 주담대는 왜 그대로일까? (5060 대응 3가지)',
      duration: '49초',
      summary: '기준금리가 내려도 내 주담대 고지서는 왜 그대로일까요? 은퇴·소득 감소 시기 대환대출 전에 챙길 3가지(금리·만기 점검, 금리인하요구권, 주거비 30~40% 기준)를 정리했습니다.',
      keywords: ['주담대', '기준금리', '대환대출', '금리인하요구권', '5060재테크'],
      youtubeUrl: 'https://www.youtube.com/shorts/4a4JzoAuISU',
    },
    {
      id: 's5',
      category: '혈압·혈관',
      title: '낮잠, 30분 넘으면 이렇게 됩니다 (미국심장학회 18년 연구)',
      duration: '54초',
      summary: '미국심장학회 18년 연구 — 낮잠은 20분 안팎, 길어도 30분까지. 밤잠 7~9시간을 먼저 챙기세요.',
      keywords: ['낮잠', '수면', '심혈관', '혈압', '고혈압'],
      youtubeUrl: 'https://www.youtube.com/shorts/-mRmCj0JEwY',
    },
    {
      id: 's6',
      category: '연금·세금·혜택',
      title: '집 갈아탈 때 3년인 줄 알았는데, 2년입니다',
      duration: '54초',
      summary: '2026년 10월 1일부터 두 집이 모두 조정대상지역이면 일시적 2주택 처분 기한이 3년→2년으로 줄었습니다. 기한의 기준은 계약일이 아니라 잔금일!',
      keywords: ['갈아타기', '일시적2주택', '양도세', '처분기한', '잔금일'],
      youtubeUrl: 'https://www.youtube.com/shorts/iWl2jG21J5E',
    },
    {
      id: 's7',
      category: '연금·세금·혜택',
      title: '부부 연금 180만 원, 혼자 남으면 98만 원?',
      duration: '37초',
      summary: '유족연금은 가입기간에 따라 기본연금액의 40·50·60%. 내 연금과 겹치면 본인 연금 100% + 유족연금 30%를 고르게 되어, 혼자 살게 될 달의 1인 기준으로 생활비를 다시 계산해 보세요.',
      keywords: ['유족연금', '국민연금', '중복급여', '부부연금', '노후생활비'],
      youtubeUrl: 'https://www.youtube.com/shorts/8IEGE-PfoJ0',
    },
    {
      id: 's8',
      category: '식단·약',
      title: '매일 먹는 혈압약, 이것과 같이 드시나요? 꼭 확인할 3가지',
      duration: '49초',
      summary: '자몽주스, 바나나·시금치 같은 칼륨 음식, 짠 국물과 임의 중단 — 혈압약과 함께 조심할 3가지를 질병관리청 등 공식 자료로 확인했습니다.',
      keywords: ['혈압약', '고혈압', '자몽주스', '칼륨', '복약주의'],
      youtubeUrl: 'https://www.youtube.com/shorts/NrEJTb-ML_E',
    },
    {
      id: 's9',
      category: '연금·세금·혜택',
      title: '148만 원, 12월 31일 안 넣으면 끝입니다',
      duration: '36초',
      summary: '연금저축 600만 원 + IRP 300만 원, 합쳐 900만 원까지 세액공제. 12월 31일까지 넣은 돈만 올해 세금에서 최대 148만 5천 원 돌려받을 수 있습니다.',
      keywords: ['연금저축', 'IRP', '세액공제', '연말정산', '12월31일'],
      youtubeUrl: 'https://www.youtube.com/shorts/4NXapfw6eaY',
    },
    {
      id: 's10',
      category: '기타 건강',
      title: '목이 칼칼하면 습도부터 보세요',
      duration: '54초',
      summary: '겨울철 실내 습도는 40~50%가 기준! 습도계로 확인하고, 가습기 물은 매일 새로 갈고 하루 3번 10~30분 환기해 보세요.',
      keywords: ['실내습도', '가습기', '환기', '겨울건강', '목건강'],
      youtubeUrl: 'https://www.youtube.com/shorts/4pMRqqXWCy8',
    },
    {
      id: 's11',
      category: '식단·약',
      title: '그 한 모금이 약효를 떨어뜨립니다 (5070 약 복용법)',
      duration: '54초',
      summary: '약은 미지근한 물 한 컵(200~250mL)으로! 커피·녹차, 우유, 자몽주스는 약효를 떨어뜨릴 수 있어요.',
      keywords: ['약', '복용법', '커피', '우유', '자몽주스'],
      youtubeUrl: 'https://www.youtube.com/shorts/7F_TYHeRlPY',
    },
    {
      id: 's12',
      category: '관절·근력',
      title: '냉찜질? 온찜질? 헷갈리면 더 붓습니다',
      duration: '54초',
      summary: '붓고 뜨거우면 냉찜질(10분), 뻣뻣하면 온찜질(15~20분). 20~30분 이상 냉찜질은 동상 위험이 있습니다.',
      keywords: ['냉찜질', '온찜질', '염좌', '무릎', '어깨'],
      youtubeUrl: 'https://www.youtube.com/shorts/Fy-yf8dzCPk',
    },
    {
      id: 's13',
      category: '기타 건강',
      title: '주머니에 손 넣고 걸으면 위험합니다! 장갑부터 챙기세요',
      duration: '52초',
      summary: '빙판길에서는 손이 자유로워야 균형을 잡기 쉽습니다. 장갑을 끼고 보폭을 10~20% 줄여 천천히, 밑창이 미끄럽지 않은 낮은 굽 신발을 신으세요.',
      keywords: ['빙판길', '낙상예방', '장갑', '겨울건강', '보행안전'],
      youtubeUrl: 'https://www.youtube.com/shorts/54AYpmYoR4I',
    },
    {
      id: 's14',
      category: '치아·검진',
      title: '12월 31일 지나면 이 혜택 사라집니다 (5070 잇몸·전신 건강)',
      duration: '51초',
      summary: '12월 31일 지나면 올해 혜택은 끝! 만 19세 이상 건강보험 스케일링 연 1회, 의원급 본인부담 1만 8천 원 안팎입니다.',
      keywords: ['스케일링', '치석제거', '건강보험', '치아', '잇몸'],
      youtubeUrl: 'https://www.youtube.com/shorts/-sOypg6yRKk',
    },
    {
      id: 's15',
      category: '혈압·혈관',
      title: '겨울 아침 이불에서 벌떡 일어나면 위험합니다 (5070 필수 3가지)',
      duration: '53초',
      summary: '이불 속 1분 준비운동, 미지근한 물 한두 컵, 외출 전 보온으로 겨울 아침 혈압 급상승(모닝 서지)을 막아 보세요.',
      keywords: ['혈압', '모닝서지', '아침', '겨울', '혈관'],
      youtubeUrl: 'https://www.youtube.com/shorts/wzfGkVoSBLQ',
    },
    {
      id: 's16',
      category: '관절·근력',
      title: '계단 무릎 통증, 무릎만 보지 마세요',
      duration: '53초',
      summary: '계단 내려갈 때 무릎이 시큰하다면 허벅지 근육부터! 의자에 앉았다 천천히 일어나기를 통증 없는 범위에서 5회부터 시작해 보세요.',
      keywords: ['무릎통증', '허벅지근육', '의자운동', '관절건강', '계단'],
      youtubeUrl: 'https://www.youtube.com/shorts/vSPbfT4mYU4',
    },
    {
      id: 's17',
      category: '혈당·식습관',
      title: '식사 후 30분, 이 습관이 혈당 200·혈관을 망칩니다 (5070 필수)',
      duration: '38초',
      summary: '식후 바로 눕기와 믹스커피·과일을 피하고, 식사 후 30분 가볍게 걸어 혈당 스파이크를 잡아 보세요.',
      keywords: ['혈당', '식후', '걷기', '식습관', '혈관'],
      youtubeUrl: 'https://www.youtube.com/shorts/MisIX0Gsplw',
    },
    {
      id: 's18',
      category: '연금·세금·혜택',
      title: '2027 세금, 이것만은 12월 31일 전에 하세요 (100만 원 + 종부세 14억)',
      duration: '38초',
      summary: '12월 31일이 지나면 끝나는 자녀 혼인신고 세액공제(부부 최대 100만 원)와 연금저축·IRP 납입, 2027년부터 실거주 1주택 종부세 공제 14억 원까지 38초로 정리했습니다.',
      keywords: ['2027세금', '혼인신고', '세액공제', '종부세', '연금저축'],
      youtubeUrl: 'https://www.youtube.com/shorts/FYIFje67jNk',
    },
    {
      id: 's19',
      category: '연금·세금·혜택',
      title: '가족한테 2억 보냈다가 세금 폭탄? 국세청이 10년 치를 봅니다 (차용증 3조건)',
      duration: '62초',
      summary: '가족 간 무이자 차용은 연 4.6% 기준 이자 차액이 연 1,000만 원을 넘으면 증여세 대상. 국세청이 인정하는 차용증 3조건(내용증명·확정일자, 구체적 계약, 실제 이체·상환 기록)을 확인하세요.',
      keywords: ['차용증', '증여세', '계좌이체', '국세청', '가족간거래'],
      youtubeUrl: 'https://www.youtube.com/shorts/h8BZ8bHobtI',
    },
    {
      id: 's20',
      category: '연금·세금·혜택',
      title: '12월 31일 지나면 100만 원 날립니다! 2027 달라지는 세금 4가지 (5070 필수)',
      duration: '58초',
      summary: '2027년부터 실거주 1주택 종부세 공제 14억, 만 60세 이상 지방 이주 양도세 감면, 고배당 분리과세, 그리고 12월 31일 막차 혜택까지 4가지로 정리했습니다.',
      keywords: ['2027세금', '종부세', '양도세', '분리과세', '연말혜택'],
      youtubeUrl: 'https://www.youtube.com/shorts/tggoWNy0d_Y',
    },
    {
      id: 's21',
      category: '연금·세금·혜택',
      title: '2026년 건강보험료 또 올랐다? 10가구 중 3가구, 평균 9만 5,860원',
      duration: '62초',
      summary: '11월부터 지역가입자 10가구 중 3가구의 건보료가 평균 9만 5,860원 올랐습니다. 피부양자 탈락 기준과 조정신청·주택금융부채 공제 등 줄이는 방법을 정리했습니다.',
      keywords: ['건강보험료', '지역가입자', '피부양자', '조정신청', '건보료절감'],
      youtubeUrl: 'https://www.youtube.com/shorts/nTRgN_JXOYc',
    },
    {
      id: 's22',
      category: '연금·세금·혜택',
      title: '국민연금 10년 내면 기초연금보다 적다? 2026년 숫자로 확인',
      duration: '68초',
      summary: '평균소득으로 국민연금 10년(월 약 34만 3,300원)은 기초연금 최대(34만 9,700원)와 약 6,400원 차이. 둘은 함께 받을 수 있고, 추납·임의계속가입·부부가입으로 늘릴 수 있습니다.',
      keywords: ['국민연금', '기초연금', '추납', '임의계속가입', '부부가입'],
      youtubeUrl: 'https://www.youtube.com/shorts/ryQ83hIMAI4',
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
