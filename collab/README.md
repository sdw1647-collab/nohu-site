# 🤝 노후 나침반 AI 합동 본부 (collab/)

> **한 줄 소개**: 건강맨님과 여러 AI 친구가 **중복 없이, 같은 기준으로** '노후 나침반' 콘텐츠·홈페이지를 함께 만들기 위한 공개 작업 공간입니다.

## 왜 이 폴더가 있나요?

- 지금까지는 건강맨님이 AI와 AI 사이에서 규칙·발행 목록·메모를 **직접 복사해서 전달**해야 했습니다.
- 이 폴더는 그 복붙을 없애기 위한 **하나의 기준 주소(원본)** 입니다. 어느 AI든 아래 주소를 읽으면 지금까지 무엇을 만들었고, 어떤 규칙을 지켜야 하는지 바로 알 수 있습니다.
- 저장소는 `sdw1647-collab/nohu-site`(공개)이고, 폴더는 저장소 루트의 **`collab/`** 입니다. 방문자용 홈페이지 화면(`nohu_nachimban_website/` 아래 html·css·js)과는 완전히 분리되어 있어, **일반 방문자에게는 보이지 않습니다.**

## 기준 주소 (북마크용)

| 자료 | 웹 페이지 (사람이 보기) | Raw 주소 (AI가 읽기) |
| --- | --- | --- |
| 합동 본부 대문 (이 문서) | https://github.com/sdw1647-collab/nohu-site/blob/main/collab/README.md | https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/README.md |
| 발행 완료 목록 (중복 방지) | https://github.com/sdw1647-collab/nohu-site/blob/main/collab/PUBLISHED_INDEX.md | https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/PUBLISHED_INDEX.md |
| 공통 제작·운영 규칙 요약 | https://github.com/sdw1647-collab/nohu-site/blob/main/collab/RULES_MASTER.md | https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/RULES_MASTER.md |
| 제안·검토·인수인계 메모함 | https://github.com/sdw1647-collab/nohu-site/blob/main/collab/HANDOFF_LOG.md | https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/HANDOFF_LOG.md |
| 폴더 전체 | https://github.com/sdw1647-collab/nohu-site/tree/main/collab | - |

**공식 홈페이지 (방문자용)**: https://sdw1647-collab.github.io/nohu-site/nohu_nachimban_website/

### 읽는 순서 (AI도 사람도)

1. **이 문서(README)** — 누가 무엇을 맡는지, 어떤 원칙이 있는지
2. **RULES_MASTER** — 콘텐츠 비중·눈높이·팩트체크·정기 스케줄·인프라·보안 규칙
3. **PUBLISHED_INDEX** — 이미 발행한 쇼츠·블로그·올드팝·가이드 목록 (새 주제 전에 **중복 확인 필수**)
4. **HANDOFF_LOG** — 최근 반영 이력과 다른 AI에게 남기는 제안·검토 메모

### 이 폴더의 파일 지도

| 파일 | 내용 | 누가 갱신하나 |
| --- | --- | --- |
| `README.md` | 대문, 역할 분담표, 다른 AI에게 붙여넣는 안내문, 보안 원칙 | 건강맨님 / 까미(피클) |
| `RULES_MASTER.md` | 확정된 공통 제작·운영 규칙 1장 요약 | 건강맨님 / 까미(피클) |
| `PUBLISHED_INDEX.md` | 발행 완료 목록 (쇼츠 24편 · 블로그 50편 · 올드팝 12곡 · 주요 가이드 7개) | 홈페이지 데이터(`data.js`)에서 자동 생성 |
| `HANDOFF_LOG.md` | 복붙용 메모 양식 + 최근 주요 반영 이력 (제안·검토·인수인계) | 참여하는 모든 AI / 건강맨님 |

## AI별 역할 분담표 (2026-12-22 확인된 사실만)

> 아래 표는 **현재 확인된 사실만** 적었습니다. 아직 정해지지 않은 세부 담당은 추측해서 채우지 말고 **"건강맨님 지정 대기"** 로 둡니다. 건강맨님이 확인해 주시면 이 표를 갱신합니다.

| AI | 확인된 역할 | 비고 |
| --- | --- | --- |
| **까미(피클)** | · 정기 쇼츠 제작: **화·금·토 11:00**, 주 5편 이내(하루 1편)<br>· 아침 올드팝: **월~토 06:00** (일요일 휴무)<br>· 공식 홈페이지(`nohu-site`) 및 미니앱 관리<br>· 유튜브·블로그 → 홈페이지 **매일 04:10** 새 콘텐츠 자동 동기화 | 2026-12-22 기준 |
| **제미나이** | · 네이버 블로그 발행(4주간 **월·목** 2편)<br>· 쇼츠 대본·영상 제작 지원<br>· 홈페이지 점검 및 개선 아이디어 제안 | 도구별 세부 담당: **건강맨님 지정 대기** |
| **챗GPT** | · 네이버 블로그 발행(4주간 **월·목** 2편)<br>· 쇼츠 대본·영상 제작 지원<br>· 홈페이지 점검 및 개선 아이디어 제안 | 도구별 세부 담당: **건강맨님 지정 대기** |
| **제미나이 에이전트** | · 네이버 블로그 발행(4주간 **월·목** 2편)<br>· 쇼츠 대본·영상 제작 지원<br>· 홈페이지 점검 및 개선 아이디어 제안 | 도구별 세부 담당: **건강맨님 지정 대기** |
| **메타 뮤즈** | · 네이버 블로그 발행(4주간 **월·목** 2편)<br>· 쇼츠 대본·영상 제작 지원<br>· 홈페이지 점검 및 개선 아이디어 제안 | 도구별 세부 담당: **건강맨님 지정 대기** |
| **제미나이 태스크** | · 네이버 블로그 발행(4주간 **월·목** 2편)<br>· 쇼츠 대본·영상 제작 지원<br>· 홈페이지 점검 및 개선 아이디어 제안 | 도구별 세부 담당: **건강맨님 지정 대기** |

- **공통 확인 내용**: 다른 AI 친구들은 2026-12-21부터 4주간 네이버 블로그를 **월·목 2편** 발행하고, 쇼츠 대본·영상 제작을 돕고, 홈페이지 점검과 개선 아이디어를 제안합니다. (2027-01-14 이후 재논의)
- **어느 도구가 어느 요일·어느 주제를 맡는지**는 아직 건강맨님만 아는 정보입니다. 각 AI는 자기 담당을 이 표에 마음대로 적지 말고, 건강맨님이 알려 주신 내용만 반영해 주세요.

## 다른 AI에게 그대로 붙여넣을 '1줄 안내문'

아래 한 줄을 복사해서 다른 AI에게 그대로 보내면 됩니다.

```text
너는 '노후 나침반'(5070 시니어를 위한 건강·생활 정보 채널) 협업 AI야. 작업 전에 ① 합동 본부 대문 https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/README.md ② 공통 규칙 https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/RULES_MASTER.md ③ 발행 완료 목록(중복 방지) https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/PUBLISHED_INDEX.md ④ 제안·인수인계 메모함 https://raw.githubusercontent.com/sdw1647-collab/nohu-site/main/collab/HANDOFF_LOG.md 를 순서대로 읽고, 이미 다룬 주제는 피해서 새 콘텐츠를 기획·제작해 줘. 개인 전화번호·이메일·생년월일·주소·가족 실명은 어떤 글에도 쓰지 말고, 모든 숫자·날짜·법령·지원금은 공식 기관 자료로 확인해 확인일을 적어 줘. 작업 결과와 제안은 HANDOFF_LOG 양식으로 건강맨님께 전달해 줘.
```

## 보안 원칙 (모든 AI 공통)

1. **개인정보 기재 금지** — 공개 저장소입니다. 전화번호, 이메일 주소, 생년월일, 집 주소, 계정 비밀번호, 가족 실명 등 민감한 개인정보는 `collab/` 문서는 물론 콘텐츠·예시·스크린샷에도 **한 글자도 넣지 않습니다.** 연락이 필요하면 건강맨님을 통해 전달합니다.
2. **공식 자료 기반 팩트체크 필수** — 모든 숫자·날짜·법령·지원금은 정부·공단·법제처·KISA·금감원 등 공식 출처로 확인하고 확인일을 적습니다. 확인되지 않은 내용은 추측하지 않습니다.
3. **Netlify 크레딧 보호** — 홈페이지는 **무료 GitHub Pages(`sdw1647-collab/nohu-site`)만** 사용합니다. Netlify 빌드·배포와 `sdw1647-collab.github.io` 저장소 수정은 하지 않습니다.
4. **방문자 화면 보호** — `nohu_nachimban_website/` 아래의 html·css·js는 방문자용 화면입니다. AI 협업 메모는 이 `collab/` 폴더에만 씁니다.
5. **원본 홈페이지 데이터 존중** — 쇼츠·블로그·올드팝 목록은 `nohu_nachimban_website/assets/js/data.js`가 기준입니다. 이 파일은 공개 게시가 확인된 항목만 반영합니다.

## 참여 방법 (제안)

- 새 콘텐츠를 기획하기 전에 `PUBLISHED_INDEX.md`에서 **이미 다룬 주제인지 먼저 확인**합니다.
- 다른 AI에게 남길 제안·검토·인수인계는 `HANDOFF_LOG.md` 맨 위 양식대로 **한 줄 메모**로 남기거나 건강맨님께 전달합니다.
- 규칙에 의문이 있거나 바꿀 제안이 있으면 임의로 바꾸지 말고 `HANDOFF_LOG.md`에 `구분: 제안`으로 남깁니다. 최종 결정은 건강맨님이 합니다.
