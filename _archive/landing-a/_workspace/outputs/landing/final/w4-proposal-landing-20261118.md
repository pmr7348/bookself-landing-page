# W4 컴포넌트 제안 — common · landing

> 작성 2026-11-18 · 상태: **승인됨** (2026-11-18 각성 님 「너의 제안대로 진행해줘」 — 매칭표 · Custom 9 · 토큰 예외 E1 ~ E9 · Q1 ~ Q8 모두 기본안)
> 입력: W2 `_workspace/drafts/ux-plan-landing-20261118.md`(블록 37) · W5 `ux-copy-landing-20261118.md`(211자리) · R3 `Docs/reference/*/notes.md` · SEED 설치본 `app/node_modules/@seed-design/react` 2.6.1 · `css` 2.9.2 (`Docs/design-system/seed-catalog.md` 0장)
> 판정 순서: SEED → 기존 Custom(등록부 비어 있음) → 새 Custom. 「없다」는 설치본 코드를 열어 확인했다 (W3.5).

## 1. 매칭표

### 1-1. common

| # | 요소 | 판정 | 이름 · 부품 | variant · props | 근거 (기획 의도) | 파일 · 인라인 |
|---|---|---|---|---|---|---|
| C1 | 건너뛰기 링크 | SEED | `VisuallyHidden` + 링크 | 초점 받을 때만 보임 | 키보드 첫 초점 (가이드 8장) | 인라인 |
| C2 | 히어로 머리 줄 (아이콘 + Bookself) | SEED | `Inline` · `Text` | textStyle t6Bold | 고정 · 링크 아님 (W2 C2) | 인라인 |
| C3 | 장 표시 | **Custom** | `ChapterMark` | `no` · `name` · `total` · `current` | 장마다 sticky 띠 · 번호 + 이름 + 4칸 점 · 누를 수 없음 (`ref:grail-07`) | 파일 |
| C4 | 큰 글자 장면 | **Custom** | `ChapterOpener` | `lines[]` · `accent?` | 장마다 한 화면 큰 문장 (`ref:grail-01`) — 6곳 | 파일 |
| C5 | 카카오 시작 버튼 | **Custom** | `KakaoStartButton` | `size: large \| floating` · `where` | 카카오 가이드 고정색 · 심볼 왼쪽 · 모서리 12 · 같은 탭 | 파일 |
| C6 | 떠 있는 시작 버튼 | **Custom** | `FloatingStart` (안에 C5 floating) | `hidden` | 히어로 버튼 · 닫는 장이 보이면 숨김 · 숨을 때 `inert` (`ref:grail-17`) | 파일 |
| C7 | 떠 있는 버튼 아래 여백 | 인라인 | — | 버튼 높이 + `x8` + 안전 영역 | 글이 버튼 뒤로 가지 않게 | 인라인 |
| C8 | 휴대폰 틀 + 「예시 화면」 | **Custom (SEED 조합)** | `PhoneMockup` (안 `AspectRatio` · `ImageFrame` · `Badge`) | `src` · `alt` · `size: full \| half \| thumb` · `crop?` | 모든 앱 화면 20자리 같은 틀 · 「예시 화면」 Badge(neutral · weak)는 틀 바깥 아래 | 파일 |
| C9 | 속마음 말풍선 | **Custom** | `ThoughtBubble` | `text` · `tail: left \| right` | 불투명 흰 면 · 꼬리 하나 · ① ② 같은 모양 | 파일 |
| C10 | 장 경계 판 덮기 | **Custom** | `SheetCover` | `children` | 위 모서리 r6 판이 올라와 덮음 · 회전 0 · 그림자 없음 (모바일 성능) | 파일 |
| C11 | 3D 무대 | **Custom** | `Stage3D` (three.js · `app/src/three/`) | `scene: hero \| closing` · 2D 정지 그림 먼저 | 첫 화면 2초 · 캔버스 2개 · 화면 밖 멈춤 · 움직임 줄이기 · WebGL 없음이면 2D | 파일 |
| C12 | 바닥글 | SEED | `Footer.LinkText` (size medium) · `Divider` · `Text` | — | 링크 3 · 저작권 줄 · 같은 탭 | 인라인 |
| C13 | 바탕 흐름 · 색 | 토큰 | SEED 색 토큰 + 예외 E1 · E4 | — | 2장 안 A/B | — |
| C14 | 고정 무대 틀 | **Custom** | `PinnedStage` | `scenes[]` · `sceneHeight` · `onScene` | ① 문제 · ② 사람 · ③ 휴대폰 · ④ 가치 — 4곳 같은 문법 (sticky · DOM 순서 유지 · 짧은 화면이면 풀림) | 파일 |

### 1-2. landing

| # | 요소 | 판정 | 이름 · 부품 | variant · props | 근거 | 파일 · 인라인 |
|---|---|---|---|---|---|---|
| L1 | 히어로 배치 (360 세로 · 1024+ 두 열) | SEED | `Columns`(1024+) · `Text` | — | 360×800(640)에 문장 · 이름 · 버튼 (PRD 6장) | 인라인 |
| L2 | 히어로 3D | Custom | `Stage3D` hero | 앱 카드 1장 [제안 1] | | (C11) |
| L3 | ① 문제 무대 (3장면) | Custom 조합 | `PinnedStage` + `ThoughtBubble` + 2D 그림 | — | 영상 S2와 같은 그림 · 순서 | 인라인 |
| L4 · L5 · L15 · L17 | 장을 여는 큰 문장 · 배경 단락 · 차별점 | Custom | `ChapterOpener` + `Text` | — | | (C4) |
| L6 | ② 사람 고르기 칩 | **SEED** | `ChipTabs` | variant neutralSolid · size large · contentLayout fill | 탭 목록 · `aria-selected` 기본 제공 | 인라인 |
| L6 | ② 사람 카드 | 인라인 | `Text` · `Badge`(가상의 인물) · `ThoughtBubble` | — | 이 장에서만 씀 | 인라인 |
| L7 | 「솔루션에서 보기 ›」 + 썸네일 | **SEED 조합** | `LinkContent` + `PhoneMockup` thumb | size t5 · weight bold · 뒤 아이콘 | 해당 단계로 이동 | 인라인 |
| L8 | ③ 진입 숲 초록 원 번짐 | 인라인 | CSS | scale + opacity만 | ③ 연출 하나 | 인라인 |
| L9 · L10 · L11 · L13 | ③ 휴대폰 무대 · 단계 장면 | Custom 조합 | `PinnedStage` + `PhoneMockup` full + `Badge`(이름표) | — | 앱 화면 11장 [제안 3] | 인라인 |
| L12 | ③-3 내 책 · 빌린 책 · 살 책 칩 | **SEED** | `ChipTabs` | variant neutralOutline(초록 바탕 위) · size medium | 고르면 화면만 교체 · 자동 넘김 없음 | 인라인 |
| L14 | ③ 단계 진행 막대 4칸 | 인라인 | CSS | `aria-hidden` | 누를 수 없는 표시 | 인라인 |
| L16 | 소개 영상 | **SEED 조합** | `ActionButton`(neutralSolid · iconOnly · 재생/일시정지) · `ActionButton`(neutralSolid · small · withText · 소리 켜기) · `ProgressCircle`(불러오는 중) · `Accordion`(글로 보기) | — | 음소거 자동 재생 · 한 번 재생 · 다시 보기 | 인라인 |
| L18 | ④ 가치 무대 (3장면) | Custom 조합 | `PinnedStage` + `PhoneMockup` half + 2D 아이콘 | 크롭에 버튼 · 탭바 · 해석 카드 넣지 않음 | [제안 4] | 인라인 |
| L19 | 닫는 장 | Custom | `Stage3D` closing + `KakaoStartButton` large | 휴대폰 화면은 로그인 위쪽 크롭(구글 버튼 잘라 냄) [제안 2] | | (C5 · C11) |
| L20 | 신뢰 정보 4줄 | 인라인 | `Text` + 2D 아이콘 | textStyle t4 · fg-neutral-muted | 카카오 버튼 바로 아래 | 인라인 |

## 2. W3.5 반박 기록 — Custom 9개가 왜 SEED로 안 되나

| Custom | 설치본에서 찾아 본 것 | 반증 실패 사유 |
|---|---|---|
| `ChapterMark` | `Tabs` · `ChipTabs`(stickyList) · `PageBanner` · `InlineBanner` | 탭은 누를 수 있는 이동 도구(장 표시는 누를 수 없음) · 배너는 알림 띠(닫기 · 아이콘). 「번호 + 이름 + 진행 점」을 그리는 부품 없음 |
| `ChapterOpener` | `Text` textStyle | 가장 큰 글자가 t14 = 48px. 히어로 · 장 문장은 디스플레이 크기가 필요 → **토큰 예외 E5** |
| `KakaoStartButton` | `ActionButton` variant 7개(brandSolid · neutralSolid · neutralWeak · criticalSolid · brandOutline · neutralOutline · ghost) | 카카오 고정색 · 심볼 배치 variant 없음 (서비스도 같은 이유로 Custom) → **예외 E2** |
| `FloatingStart` | `ExtendedFab`(neutralSolid · layerFloating) · `FloatingActionButton` · `Float` | Fab은 카카오 색 불가 · `Float`는 부모 안 상대 위치라 화면 고정 · 숨김 규칙 없음 |
| `PhoneMockup` | `ImageFrame` · `AspectRatio` · `Badge` | 비율 · 테두리 · 배지는 SEED로 조합 — 기기 틀(두께 · 바깥/안 모서리) 하나만 얇게 더함 |
| `ThoughtBubble` | `HelpBubble` · `Callout` | HelpBubble은 어두운 팝오버(위치 지정 · 닫기) · Callout은 아이콘 알림 상자(꼬리 없음). 종이 위 불투명 흰 말풍선 없음 |
| `SheetCover` · `PinnedStage` | `Layout` · `Box` · `ScrollFog` | 스크롤에 묶인 sticky 장면 교체 · 판 덮기 레이아웃 없음 |
| `Stage3D` | — | SEED 범위 밖 (three.js) |

W2가 Custom 후보로 본 것 중 **SEED로 되돌린 것 3개**: 바닥글 링크 → `Footer.LinkText` · 「솔루션에서 보기」 → `LinkContent` · 영상 조작 버튼 → `ActionButton` neutralSolid(반투명 대신 불투명 진한 원 — 「모양이 조금 다르다」는 Custom 사유가 아님).

## 3. 토큰 예외 요청

| # | 무엇 | 왜 | 가장 가까운 SEED | 안 받으면 |
|---|---|---|---|---|
| E1 | 브랜드 색을 숲 초록으로 — SEED 브랜드 변수 **값만** 덮어씀 (`--seed-color-bg-brand-solid` 등 = #2E5E4E 계열, 서비스 `book/src/styles/brand.css`와 같은 값) | PRD 9장 · 서비스와 같은 색 | 기본 brand = 당근 주황 | 랜딩이 주황이 됨 |
| E2 | 카카오 버튼 고정색 3개 (#FEE500 · #000 · #000 85%) | 카카오 버튼 가이드 | 없음 | 가이드 위반 |
| E3 | 책등 팔레트 6색 (서비스 `--op-spine-1~6`과 같은 값) | 2D 일러스트 · 3D 책 · 진행 점 | palette 색 | 서비스 · 영상과 색이 달라짐 |
| E4 | 종이색 바탕 #F7F3EC + 한 단계 진한 면 (② 장) | PRD 9장 「따뜻한 종이색 배경」 | `bg-layer-default`(흰색) · `bg-layer-basement` | 흰 바탕 앱 화면처럼 보임 |
| E5 | 디스플레이 글자 3단계 (모바일 40 → 데스크톱 최대 약 96px, 폭 비례) | 장마다 큰 글자 장면 (grail 컨셉) | t14 = 48px | 큰 글자 장면이 일반 제목처럼 작아짐 |
| E6 | 구간 · 장면 여백 (64px 위 단계 · 장면 칸 높이 svh) | 장면 칸 · 장 사이 숨 | x16 = 64px | 장 리듬이 빽빽해짐 |
| E7 | 연출 시간 3단계 (약 600 · 900 · 1200ms, 곡선은 SEED `enter-expressive`) | 3D 내려앉음 · 원 번짐 · 닫는 장 | d6 = 300ms | 연출이 짧아 툭 끊김 |
| E8 | 쌓임 층 3개 (장 표시 · 떠 있는 버튼 · 3D 캔버스) | 고정 요소 여럿 | 없음 | 겹침 순서가 부품마다 제각각 |
| E9 | 3D 재질 · 빛 값 (색은 E3에서) | three.js 코드 안 색 | — | 3D만 다른 색 |

정확한 수치는 W6 시각 명세에서 토큰 이름과 함께 확정한다. 코드에는 `/* token-exception: E# */`.

## 4. 함께 확인받을 것 (W2 · W5 · R3에서 올라온 것)

| # | 무엇 | 제안 (기본안) |
|---|---|---|
| Q1 | 바탕 비중 | **안 A** — 종이색이 주인, 어두운 면은 ③ 숲 초록만(약 30%) · 안 B는 ① 문제 무대 · 닫는 장도 어둡게(약 55%, grail에 더 가까움) |
| Q2 | 앱 노출 제안 1 ~ 5 | 승인 — ① 히어로 3D에 앱 카드 1장 ② 닫는 장 휴대폰(로그인 위쪽만 · 구글 버튼 잘라 냄) ③ ③ 앱 화면 6 → 11장 ④ 가치 3개에 앱 화면 위쪽 절반 ⑤ 판 덮기 · 원 번짐은 회전 없이 2D 이동만. 앱 화면 노출 자리 6 → 20 |
| Q3 | 새로 찍을 서비스 캡처 2장 | `books--borrowed-tab`(빌린 책 탭) · `search--results-not-owned--book-manage-sheet`(권수 맞춘 것) — 서비스 원본은 고치지 않고, 서비스 앱을 모의 데이터로 띄워 이 폴더 `assets/processed/`에 찍어 둔다 |
| Q4 | SEED 버전 | 서비스와 같은 2.6.1 · 2.9.2 (최신 3.3.0 아님) |
| Q5 | PRD 고칠 곳 3 | ④ 가치 3 「빌렸다가 **다 읽고** 반납한 책도 「없지만 읽음」으로 남아요」(안 읽고 반납하면 기록이 지워지는 서비스 동작) · 8장 사실 목록에 「살 책 정가 합계」 추가(수아) · 4장 ③ 캡처 표를 11장으로 |
| Q6 | 3D 제작 | three.js 코드 기하 (Blender glTF 아님 — 가볍고 첫 화면 2초에 유리) |
| Q7 | 떠 있는 버튼 모양 | 카카오 가이드 모서리 12 (grail식 완전 둥근 알약 아님) |
| Q8 | 바닥글 링크 이름 | 서비스 화면 이름과 같게 「이용약관 · 개인정보 처리방침 · 의견 남기기」(링크 이름 = 도착지 이름) · 의견 남기기는 로그인이 필요하면 그대로 로그인 화면으로 감 |

## 5. 참고 — 서비스 쪽에 알릴 것 (이 프로젝트 범위 밖)

- 서비스 약관 · 개인정보 문구(content.json tos-5 · privacy-5)가 도서 정보 출처를 아직 「알라딘」으로 적고 있음 (서비스 PRD 2026-11-17은 카카오 책 검색).
- 영상 자막 #13 「산 책」 ↔ 서비스 이름 「내 책」.
