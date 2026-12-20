# 노후 나침반 홈페이지 배포 가이드 (초보자용 5단계)

이 프로젝트는 **복잡한 프로그램 설치 없이** 그대로 업로드하면 바로 작동하도록 만든 **노후 나침반** 정적 홈페이지 + 문의 접수 서버리스 백엔드입니다.

---

## 폴더 구성 한눈에 보기

- `index.html` — 홈 (허브 바로가기 카드, 노후 나침반 대표 쇼츠 3선, 주제별 네이버 블로그 대표 글 최신 6편)
- `pension.html` — 연금·건보료 (6탭 쉬운 요약 + 국민연금 조기·연기 비교기 + 2026 피부양자 간단 체크기 + 연금·세금 관련 쇼츠·블로그 연동)
- `health.html` — 건강 정보 (5070 건강 쇼츠 검색·필터 + 부모님 체크리스트 자동 저장)
- `shorts.html` — 쇼츠 모아보기 (유튜브 채널에 공개된 쇼츠 전편 검색·주제 필터·총 편수 표시)
- `blog.html` — 블로그 전체 글 보관함 (네이버 블로그 전체 글 검색·주제 필터·총 편수 표시, 클릭 시 새 창으로 이동)
- `oldpop.html` — 오늘의 올드팝 (월~토 추천 라운지)
- `contact.html` — 질문·주제 제안 (최소 수집 3항목, 개인정보 동의, 허니팟, 서버리스 연동)
- `info.html` — 안내 (개인정보처리방침, 공식 출처 목록, 의료·금융 면책 안내)
- `assets/css/style.css` — 전체 디자인 (네이비·골드·초록·아이보리, 글씨 크기 조절 17/20/23px)
- `assets/js/data.js` — **새 글·쇼츠·올드팝 추가하는 곳 (복붙 한 줄!)**
- `assets/js/app.js` — 공통 기능 (글씨 크기 저장, 공유하기, 검색/필터, 문의 전송)
- `assets/js/calculators.js` — 2026년 공식 기준 간단 계산기 2종
- `netlify/functions/submit-inquiry.js` — 문의 접수용 안전한 서버리스 함수
- `supabase_schema.sql` — Supabase DB 테이블 생성 및 보안(RLS) 설정 SQL
- `netlify.toml` — Netlify 배포·보안 헤더 설정
- `.env.example` — 환경변수 이름 예시 (실제 비밀 키 입력 금지!)

---

## 5단계로 끝내는 실제 배포 방법

### 1단계: GitHub(깃허브)에 프로젝트 올리기
1. [GitHub](https://github.com)에 로그인하고 **New repository**를 누릅니다.
2. 저장소 이름을 예: `nohu-nachimban-site`로 만들고 **Private** 또는 **Public**을 선택합니다.
3. 압축을 푼 폴더 안의 **모든 파일과 폴더**(`index.html`, `assets/`, `netlify/`, `netlify.toml` 등)를 업로드(Upload files → Commit)합니다.
   - 주의: `.env` 파일(실제 비밀 키가 들어간 파일)은 **절대 GitHub에 올리지 마세요.**

### 2단계: Supabase 데이터베이스 만들기 (문의 저장소)
1. [Supabase](https://supabase.com)에서 무료 프로젝트를 새로 만듭니다.
2. 왼쪽 메뉴 **SQL Editor** → **New query**를 누릅니다.
3. 이 프로젝트 안의 `supabase_schema.sql` 파일 내용을 **전체 복사해서 붙여넣기 → Run**을 누릅니다.
   - `inquiries` 테이블 생성 + **RLS(외부 직접 조회 차단)**가 한 번에 설정됩니다.
4. **Project Settings → API**에서 아래 2가지를 메모해 둡니다.
   - `Project URL` → `SUPABASE_URL`
   - `service_role` 키 (비밀 키!) → `SUPABASE_SERVICE_ROLE_KEY`

### 3단계: Resend 이메일 알림 키 준비 (선택 사항)
문의가 들어왔을 때 내 이메일로 바로 알림을 받고 싶다면 설정합니다. (설정하지 않아도 DB 저장은 정상 작동합니다.)
1. [Resend](https://resend.com)에 가입하고 **API Keys**에서 새 키(`re_...`)를 발급받습니다.
2. 아래 3가지를 메모합니다.
   - `RESEND_API_KEY`: 발급받은 키
   - `ADMIN_NOTIFICATION_EMAIL`: 알림을 받을 내 이메일
   - `RESEND_FROM_EMAIL`: 발신자 주소 (테스트 기본값: `노후 나침반 <onboarding@resend.dev>`)

### 4단계: Netlify에 연결하고 환경변수 입력하기
1. [Netlify](https://app.netlify.com)에 로그인 → **Add new site → Import an existing project**를 누릅니다.
2. GitHub에서 1단계에 올린 `nohu-nachimban-site` 저장소를 선택합니다.
3. 빌드 설정은 `netlify.toml`에 이미 들어 있으므로 **Deploy site**를 누릅니다.
4. 배포가 끝나면 **Site configuration → Environment variables → Add a variable**에서 아래 값을 등록합니다.
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY` (선택)
   - `ADMIN_NOTIFICATION_EMAIL` (선택)
   - `RESEND_FROM_EMAIL` (선택)
5. 환경변수를 추가한 뒤에는 **Deploys → Trigger deploy → Deploy site**로 한 번 다시 배포해야 적용됩니다.

### 5단계: 최종 동작 확인하기
1. 배포된 주소(`https://내사이트.netlify.app`)를 **스마트폰과 PC**에서 열어 봅니다.
2. 상단 **글씨 크기 버튼(보통/크게/아주 크게)**을 눌렀을 때 다른 페이지로 이동해도 유지되는지 확인합니다.
3. `pension.html` 계산기 2종에 숫자를 넣어 결과가 자연스럽게 바뀌는지 확인합니다.
4. `contact.html`에서 테스트 문의를 한 건 보내고, **Supabase → Table Editor → inquiries**에 저장되었는지 확인합니다.
5. `assets/js/data.js`의 `privacyEmail`을 실제 운영 이메일 주소로 바꾼 뒤 GitHub에 저장하면 자동으로 반영됩니다.

---

## 콘텐츠 추가·교체하는 아주 쉬운 방법

`assets/js/data.js` 파일만 열어 보세요.
- **새 건강 쇼츠 추가**: `HEALTH_SHORTS` 목록의 한 줄을 복사해 붙여넣고 제목·요약·링크만 바꿉니다. (전체 쇼츠 모아보기는 `SHORTS_LIST`에 맨 위에 한 줄 추가)
- **새 올드팝 추가**: `OLDPOP_LIST` 목록의 한 줄을 복사해 요일(`월요일`~`토요일`)·제목·가수·유튜브 검색 링크만 바꿉니다.
- **홈 주제별 블로그 글 수정**: `BLOG_POSTS`에서 수정합니다. (`category`는 `연금·기초연금` / `건보료·세금·혜택` / `자산·투자` / `시니어 건강` / `생활·AI·기타` 중 하나, 최신순)

수정 후 GitHub에 업로드하면 Netlify가 약 1분 안에 자동으로 새 화면으로 바꿔 줍니다.

---

## 보관 기간(1년) 만료 문의 정리 참고

`inquiries` 테이블에는 접수 시점으로부터 1년 뒤 날짜가 `expires_at`에 자동 저장됩니다.  
정기적으로 **Supabase → SQL Editor**에서 아래 한 줄을 실행하시면 만료된 개인정보를 깔끔하게 삭제할 수 있습니다.

```sql
delete from public.inquiries where expires_at < now();
```

---

## 기준 수치 안내 (2026년 공식 기준)

- **국민연금 조기수령**: 연 6%(월 0.5%) 감액, 최대 5년(-30%), 평생 유지, 2026년 A값 **3,193,511원**
- **국민연금 연기연금**: 연 7.2%(월 0.6%) 증액, 최대 5년(+36%)
- **건강보험 피부양자**: 연 소득 합계 **2,000만 원 이하**, 재산세 과세표준 **5억 4,000만 원 이하** (5.4억 초과~9억 이하는 연 소득 **1,000만 원 이하**, 9억 초과 탈락, 형제·자매 1.8억 이하)
- **공식 확인처**: 국민연금공단(1355, nps.or.kr) / 국민건강보험공단(1577-1000, nhis.or.kr)
