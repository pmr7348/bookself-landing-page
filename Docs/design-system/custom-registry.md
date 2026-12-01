# Custom 등록부

> 덧붙이기만 한다 (harness/workflow.md W10). 기존 항목은 지우거나 고쳐 쓰지 않고, 대체가 생기면 새 항목에 「X를 대체」 · 옛 항목은 상태만 deprecated.
> 각 항목 = 컴포넌트 폴더 README.md 와 같은 내용.

## ChapterMark

- **경로:** `app/src/components/custom/ChapterMark/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 장 표시 — 장 안 sticky 띠 · 번호 / 이름 · 4칸 진행 점 · 누를 수 없음 (ref:grail-07)
- **왜 SEED로 안 됐나:** SEED `Tabs` · `ChipTabs`는 누르는 이동 도구 · `PageBanner` · `InlineBanner`는 알림 띠 — 「번호 + 이름 + 진행 점」 부품 없음
- **쓴 SEED 부품:** —
- **쓴 토큰:** x12 · global-gutter · x6 · t3 · fg-brand · stroke-neutral-muted · fg-neutral · static-white(-alpha-300) · x1_5 · x1 · full · d3 · 예외 E4 · E6 · E8
- **props:** `no` · `name` · `index` · `total?` · `tone: paper | paper-deep | green` · `id?`
- **상태:** 정적(진행 점만 지금 장까지 채움)
- **쓰는 곳:** Problem · Persona · Solution · Value
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## ChapterOpener

- **경로:** `app/src/components/custom/ChapterOpener/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 큰 글자 장면 — 장을 여는 큰 문장(뜻 단위 줄) · 들어올 때 한 번 줄마다 올라옴 (ref:grail-01)
- **왜 SEED로 안 됐나:** SEED `Text` 가장 큰 글자 t14 = 48px · 디스플레이 크기가 없음 → 예외 E5
- **쓴 SEED 부품:** —
- **쓴 토큰:** x12 · x4 · t5 Bold · t6 · fg-brand · fg-neutral(-muted) · static-white(-alpha-800) · d6 enter · d2 · 예외 E5 · E6
- **props:** `lines` · `as?` · `size?: display-1 | display-2` · `tone?` · `kicker?` · `after?` · `id?` · `strong?` · `full?`
- **상태:** 들어오기 전(투명) · 들어온 뒤 · 움직임 줄이기(정지)
- **쓰는 곳:** Problem(끝 장면) · Persona · Solution(여는 장면 · 차별점) · Value
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## FloatingStart

- **경로:** `app/src/components/custom/FloatingStart/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 화면 아래 가운데 떠 있는 시작 버튼. 히어로 버튼이 화면 밖 ~ 닫는 장이 아래 20% 선에 닿기 전까지만 보임
- **왜 SEED로 안 됐나:** SEED `ExtendedFab`(neutralSolid · layerFloating)은 카카오 색 불가 · `Float`는 부모 안 상대 위치라 화면 고정 · 숨김 규칙 없음
- **쓴 SEED 부품:** — (안에 KakaoStartButton floating)
- **쓴 토큰:** x4 · d3 exit · d5 enter · d2(움직임 줄이기) · 예외 E8
- **props:** `heroButtonId` · `closingId`
- **상태:** 숨김(inert · 투명도 0) · 보임 · 초점이 있으면 숨기지 않음
- **쓰는 곳:** Landing
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## KakaoStartButton

- **경로:** `app/src/components/custom/KakaoStartButton/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 카카오 시작 버튼 — 서비스 주소로 같은 탭 이동. 크기 large(히어로 · 닫는 장) · floating(떠 있는 버튼 안)
- **왜 SEED로 안 됐나:** SEED `ActionButton` variant 7개(brandSolid · neutralSolid · neutralWeak · criticalSolid · brandOutline · neutralOutline · ghost)에 카카오 고정색 · 왼쪽 심볼 배치가 없음 (서비스도 같은 이유로 Custom)
- **쓴 SEED 부품:** `ProgressCircle`(이동 중)
- **쓴 토큰:** x13 · x12 · x5 · x2 · x4_5 · r3 · t6 Bold · pressed-scale · color-transition · static-black-alpha-50/100 · shadow-s2 · stroke-neutral-subtle · 예외 E2
- **props:** `size: "large" | "floating"` · `where` · `tabIndex?` · `linkRef?`
- **상태:** 기본 · 호버(검정 알파 덧칠) · 눌림(scale .98) · 포커스(두 겹 링) · 진행 중(0.4초 뒤 심볼 → ProgressCircle · aria-busy · 다시 누름 무시 · pageshow 에서 풀림) · 비활성 없음(늘 링크)
- **쓰는 곳:** Hero · Closing · FloatingStart
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## PhoneMockup

- **경로:** `app/src/components/custom/PhoneMockup/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 휴대폰 틀 하나 · 화면 375:812 · 여러 화면 중 active 만 보임(틀은 그대로 화면만 교체) · 「예시 화면」 배지는 틀 바깥 아래. 크기 full · half(위 55%) · thumb
- **왜 SEED로 안 됐나:** SEED `ImageFrame` · `AspectRatio` · `Badge`로 비율 · 배지는 조합되지만 기기 틀(두께 · 바깥/안 모서리)이 없음 — 틀만 얇게 더함
- **쓴 SEED 부품:** `Badge`(neutral · weak)
- **쓴 토큰:** gray-1000 · r6 · r4 · r3 · shadow-s3 · x2 · x12 · stroke-neutral-subtle · d3 exit · d5 enter · 예외 E4
- **props:** `size?` · `screens[]` · `active?` · `overlay?` · `showExample?` · `eager?`
- **상태:** 화면 교체(옛 화면 투명도 → 새 화면 아래 x2 에서) · 이미지 지연 불러오기(지금 · 다음 장면만 먼저) · 움직임 줄이기(투명도만)
- **쓰는 곳:** Persona(thumb) · Solution(full) · Value(half)
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## PinnedStage

- **경로:** `app/src/components/custom/PinnedStage/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 고정 무대 — sticky 무대 + 장면 칸(스크롤 거리) · 화면 가운데 선이 지나는 칸이 지금 장면 · 높이 < 600 이면 풀림(차례로 쌓음)
- **왜 SEED로 안 됐나:** SEED에 스크롤에 묶인 장면 교체 부품 없음
- **쓴 SEED 부품:** —
- **쓴 토큰:** x12 · 예외 E6(장면 칸 높이)
- **props:** `count` · `sceneHeight` · `ids?` · `onActive?` · `children(active, unpinned)` · `tone?` · `label?`
- **상태:** 고정 · 풀림 · 장면 교체는 칸 경계를 지날 때 한 번(스크롤 문지르기 없음)
- **쓰는 곳:** Problem · Persona · Solution · Value
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## SheetCover

- **경로:** `app/src/components/custom/SheetCover/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 장 경계 판 덮기 — 앞 장 마지막 화면은 제자리(투명도 1 → 0.6), 다음 장이 위 모서리 r6 판으로 올라와 덮음 · 회전 0 · 그림자 없음 (ref:grail-09)
- **왜 SEED로 안 됐나:** SEED에 스크롤 레이아웃 부품 없음 (`Layout` · `Box`는 정적 배치)
- **쓴 SEED 부품:** —
- **쓴 토큰:** r6 · bg-brand-solid · 예외 E4 · 스크롤 진행(--p)
- **props:** `under` · `underTone` · `tone` · `children`
- **상태:** 스크롤 진행 · 움직임 줄이기(투명도 변화 없음)
- **쓰는 곳:** Landing (① → ② · ③ → ④)
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## Stage3D

- **경로:** `app/src/components/custom/Stage3D/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 3D 무대 — 같은 구도 2D 정지 그림 먼저 · 첫 화면 뒤 한가할 때 three.js 지연 불러오기 · 첫 프레임 뒤 교체(d6) · 필요할 때만 그림 · 화면 밖이면 멈춤
- **왜 SEED로 안 됐나:** SEED 범위 밖 (three.js)
- **쓴 SEED 부품:** —
- **쓴 토큰:** d6 easing · 예외 E7(long-2) · E9(3D 재질)
- **props:** `scene: hero | closing` · `still` · `stillAlt` · `trackId`
- **상태:** 정지 그림 · 3D · 안 불러옴(WebGL 없음 · 움직임 줄이기 · 데이터 절약) · 실패 → 정지 그림 그대로(문구 없음)
- **쓰는 곳:** Hero · Closing
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)

## ThoughtBubble

- **경로:** `app/src/components/custom/ThoughtBubble/`
- **상태:** active · 등록 2026-11-18 (landing 회차 · W9 2차 심각 0)
- **무엇:** 속마음 말풍선 — 불투명 흰 면 · 꼬리 하나 · 화면 읽기 머리 「속마음:」
- **왜 SEED로 안 됐나:** SEED `HelpBubble`은 어두운 팝오버(위치 지정 · 닫기) · `Callout`은 아이콘 알림 상자(꼬리 없음)
- **쓴 SEED 부품:** —
- **쓴 토큰:** x3 · x4 · r5 · bg-layer-default · t5 Medium · x2 · x5
- **props:** `text` · `lead` · `tail?`
- **상태:** 정적 (장면 안에서 작게 → 제자리 · 움직임 줄이기면 정지)
- **쓰는 곳:** Problem · Persona
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **토큰 예외:** W4 승인 E1 ~ E9 중 위 「쓴 토큰」에 적은 것만 (Docs/visual-spec/landing.md 0장)


> 2026-11-18 덧붙임 — `ChapterMark` 진행 표시를 점 → 짧은 막대(x3 × x1)로 바꿈. 무대 장면 점과 모양을 가름 (W9 UX #28 · 각성 님 「제안대로」). 위 항목의 「4칸 진행 점」은 「4칸 진행 막대」로 읽는다.

## PatternTile (2026-11-18 · 2회차 덧붙임)

- **무엇:** 무늬 타일 — 둥근 사각 3:4 · 책에서 온 2D 무늬(S1 6종) · 뒤 층(z back) · 정지 기울기 · 장식(aria-hidden) · 움직이지 않음 (ref:grail-27)
- **왜 SEED로 안 됐나:** SEED에 장식 그래픽 카드 부품 없음 (`ImageFrame`은 내용 이미지용 · 기울기 · 잘림 배치 없음)
- **쓴 SEED 부품:** —
- **쓴 토큰:** r6 · 예외 E8′(z back) · E15(정지 기울기)
- **props:** `name`(concentric · spines · barcode · ribbon · calendar · shelf) · `tilt`(deg) · `className` · `style`(자리 · 폭은 쓰는 곳이 줌)
- **상태:** 정적
- **쓰는 곳:** Persona(사람 색 블록) · Solution(무대 뒤 · 원 번짐 · 차별점 구석) · Value(크롭 휴대폰 뒤)
- **근거:** W4 v2 승인 (_workspace/drafts/w4-v2/w4-proposal-landing-v2-20261118.md) · 시각 명세 2판 2-2 · W2 v2 C14

> 2026-11-18 2회차 덧붙임 — ChapterMark · ChapterOpener · PhoneMockup · SheetCover · PinnedStage · FloatingStart · Stage3D · KakaoStartButton 의 2판 변경은 각 README 「2판」 줄이 정본이다 (W4 v2 · 명세 2판). ChapterMark 는 막대 대신 「01 / 04」 표기로 바뀌어 위 #28 덧붙임을 대체한다.

## 3회차 덧붙임 (2026-11-18 · W4 v3 · 명세 3판)

- **ChapterMark (3판):** 장 이름 · (1024+) 「01 / 04」 · 1px 진행선(장 안 스크롤 비율) · 오른쪽 **작은 카카오 버튼** — 화면 위에 붙은 띠 하나에서만 · 페이지 안 카카오 버튼이 보이면 숨김 · 숨을 때 inert. 떠 있는 시작 버튼을 대신한다.
- **KakaoStartButton:** 크기 `small` 추가(보이는 높이 x9 36 · 누름 영역 44 · 레이블 t4 · 모서리 12 그대로) · `floating` 폐기.
- **FloatingStart:** **삭제**(코드 폴더 지움) — 머리 띠 작은 카카오 버튼으로 대체(W4 v3 Q6). 위 등록 기록은 이력으로 남긴다.
- **ChapterOpener (3판):** 폭 맞춤(E5′) 폐기 · `size` hero(t13 → t14) · chapter(t11 → t12 → t13) · statement(t8 → t9 → t11 → t12) · 명조 유지 · `wideJoin`(1024+ 줄 합치기).
- **PhoneMockup (3판):** 기울기 제거 · 크기 full · half · 「예시 화면」은 틀 바로 아래 가운데 캡션(t3) · `caption` 끄기 가능.
- **PatternTile:** 3판에서 **쓰지 않음**(장식 타일 0) — 코드 · 소스는 남김.
- **PinnedStage:** 끝 여분 50svh(마지막 장면도 같은 거리만큼 머묾) · 3판에서는 ③에만 사용.
- **SheetCover:** `leadNarrow`(1023 이하 lead) 추가.
- **Stage3D:** 첫 장면을 숨긴 채 재고 → 보임 → 그 뒤 들어오는 연출(보이지 않는 연출 없음) · 정지 그림 stage-hero-v3 · stage-closing-v3(완성된 모습).


## AnimIllust (2026-11-18 덧붙임)

- 움직이는 2D 그림 — inline SVG · 화면 35% 들어오면 한 번 · 묶음(class)마다 translate · scale · opacity · 움직임 줄이기 = 완성된 모습. 쓰는 곳: ① 문제 그림 3 · ② 사람 그림 3(디테일 높여 새로 그림). 자세한 것: app/src/components/custom/AnimIllust/README.md
- 맨 위로 버튼(오른쪽 아래)은 SEED ActionButton neutralWeak iconOnly 인라인 — Custom 아님 (screens/landing/ScrollTop.tsx)

## 시안 B (/b) 덧붙임 — 2026-11-19 (W10)

새 Custom 컴포넌트 없음 — B 의 표지 · 차례 · 속표지 판 · 스티커 · 독자 카드 · 펼친 책 · 노선도 · 기능 확인표 · 판권면은 화면 코드(`app/src/screens/landing-b/`)로 두고, 값은 SEED 토큰 + `tokens-ext.css` 「시안 B」 묶음(B-E1 ~ B-E9)만 쓴다. 다른 화면에서 다시 쓰게 되면 그때 Custom 으로 올린다.

| 부품 | 바뀐 것 | 근거 |
|---|---|---|
| PinnedStage | `unpinQuery?` — 무대를 푸는 조건(기본 `(max-height: 599px)`) · B ③ 은 모바일 높이 740 · 데스크톱 716 미만에서 풂 | W2 B 4-5 · W9 UX B #1 |
| Stage3D · closingScene | `vol01?` — 닫는 장 선반에 남색 「Vol.01」 하드커버가 마지막에 꽂힘 (시안 A 는 그대로) | W4 B Q1 · B-E9 |
| ScrollTop (화면 부품 · 공용) | `hideOnDown?` — B 에서는 내려 읽는 동안 숨김 · 올릴 때 나타남 · 초점은 맨 위에 닿은 뒤(scrollend) | W9 UX B #11 · #12 |
| ChapterMark | `name` 이 글자 대신 조각(ReactNode)도 받음 — B 는 「n장 · 」을 `aria-hidden` 으로 감싸 화면 읽기에는 장 이름만 (시안 A 는 그대로 글자) | W9 문구 B #8 (2026-11-19) |
| ScrollTop (화면 부품 · 공용) | `label?` — 버튼 이름(기본 `COMMON.toTop` 「맨 위로」) · B 는 판권면 「표지로」와 같은 이름 | W9 문구 B #14 (2026-11-19) |
| ScrollTop (화면 부품 · 공용) | 시안 A 도 `hideOnDown` — 가이드 7-1 (A · B 모두 내릴 때 숨김) | W9 UX 저녁 #3 (2026-11-19) |
| (보관) ChapterOpener · ThoughtBubble · PatternTile | 시안 A 전용 — `_archive/landing-a/app/src/components/custom/` 로 옮김 (2026-11-19) | 각성 님 「시안 A 리셋」 |

### 시안 B r2 다듬기 덧붙임 — 2026-11-20 (W10)

| 부품 | 바뀐 것 | 근거 |
|---|---|---|
| SheetCover | `lead` · `leadNarrow` 삭제 — 앞 화면 내용 바닥을 ResizeObserver 로 재서 그 아래 x8 에서 판이 올라옴(폭마다 같은 간격) | W9 UX r2 보통 2 |
| PinnedStage | 지금 장면을 IntersectionObserver 대신 스크롤 위치로 계산 · 끝 여분 칸은 마지막 장면 (PageDown 건너뜀 방지) | W9 UX r2 보통 1 |
| ChapterMark | 작은 카카오 버튼은 오른쪽 끝 겹침 층 · 버튼이 보이면 「n / 4」는 투명도로 비킴 | W2 r2 T2 |
| Stage3D · closingScene | 꽉 찬 선반(서 있는 9 + 누운 2) · 빈자리 한 칸에 남색 Vol.01 하나만 꽂힘(300ms 멈춤 + 900ms) · scale 상한 1.4 | W2 r2 5장 |
| KakaoStartButton | 덧칠 층 alpha-50(설치본에 없음) → 기본 alpha-100 · 눌림 alpha-200 | W9 UX r2 2차 N3 |

새 Custom 없음 — 노선도(`Metro.tsx`) · 3장 단계 목록 · 히어로(표지 · 펼친 면 · 차례) · 1장 끝 책장은 화면 코드(`app/src/screens/landing-b/`)로 둔다. 스타일은 `metro.module.css` · `solution-r2.module.css` · `hero-r2.module.css` · `media.module.css`.

### 시안 B r3 덧붙임 — 2026-12-01 (W7 · W10 전 기록)

| 부품 | 바뀐 것 | 근거 |
|---|---|---|
| PhoneMockup | `float?` — 화면 상자(`screenBox`) 기준으로 화면 밖까지 나올 수 있는 겹(화면 `overflow` 숨김은 그대로). ③-2 돋보기 쪽지(화면 폭 × 1.08 · 화면 56%)에 씀. `overlay`(화면 안 겹)는 그대로 — 한 줄 평 강조 띠 · 바코드 겹침 | W4 r3 L2 · 명세 `Docs/visual-spec/landing-b.md` r3-3 |
| AnimIllust | 문제 3 그림 교체 — `problem-3-scattered.svg`(원본 `assets/2d-claude/landing-b/`) · 묶음 `memo-1` · `sheet` · `memo-2` · `photo-1` · `photo-2` · `q` · 움직임 `burst`(가운데에서 사방으로 · long-1 · d1 간격) → 「?」 pop · 옛 달력 그림은 앱에서 뺌 | W4 r3 L7 · 명세 r3-1 |

새 Custom 없음 — 돋보기 쪽지 · 흐르는 쪽 덧붙임 · 기능 확인표 4묶음 · 노선도 표기(배지 없음)는 화면 코드(`SolutionB.tsx` · `solution-r2.module.css` · `ValueB.tsx` · `b.module.css` · `Metro.tsx` · `metro.module.css`). 소유 탭은 SEED `ChipTabs` 재사용(규칙 개정 · 같은 탭 다시 누름 처리).
