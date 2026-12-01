# 시각 명세 — common · landing (W6)

> 작성 2026-11-18 · 화면 키 `common` · `landing`
> 입력: W2 `_workspace/drafts/ux-plan-landing-20261118.md`(블록 · 흐름 · D1~D10 · 상호작용 · 움직임 · 상태 — **이 명세는 W2 결정에 토큰 이름을 붙인다. 행동 규칙은 W2 해당 장을 그대로 따른다**) · W5 `ux-copy-landing-20261118.md`(문구 id) · W4 승인 `w4-proposal-landing-20261118.md`(매칭표 · E1~E9 · Q1~Q8 기본안)
> 값은 SEED 2.9.2 토큰(`--seed-*`) 또는 승인된 토큰 예외(`--bl-*`, E번호)뿐이다. 비율(%, svh, 375:812)은 크기 관계라 토큰 대상이 아니다.

---

## 3판 — landing 3회차 「안정된 레이아웃 + 움직임으로 몰입」 (2026-11-18 · W4 v3 승인) — **2판 · 1판과 다르면 이 장을 따른다**

입력: W2 v3 `_workspace/drafts/ux-audit-landing-v3-20261118.md` (**장면 구도 C-2 · 글자 크기 C-3 · 움직임 V1 ~ V18 C-4 · 상태 표 C-5 · C-6 은 그 문서 값 그대로**) · W4 v3 `_workspace/drafts/w4-v3/` · W5 v3 `ux-copy-landing-v3-20261118.md` · 레퍼런스 ref:calm-01 ~ 07.

### 3-0. 토큰 예외 정리

| E | 3판 |
|---|---|
| E5′ 폭 맞춤 큰 문장 | **폐기** → 큰 문장은 SEED `--seed-font-size-t11 ~ t14` 단계 값 (C-3) · 명조(E12)는 서체만 유지 · 자간 `-0.01em`(E12 부속) |
| E14 큰 단어 · 배경 번호 | **폐기** |
| E15 정지 기울기 | **폐기** — DOM 회전 0 |
| E6′ 장면 칸 피크 | **폐기** (③ 틀 고정) · `--bl-scene-phone` 유지 · ① 데스크톱 고정 무대 칸 `--bl-scene-problem: 80svh` 다시 추가 |
| E6 장 사이 | `--bl-space-chapter` 상한 160 → **128** |
| E8′ z 5층 | 유지(겹침이 줄어 back · device · text · label 만 씀) |
| 유지 | E1 ~ E4 · E7 · E8 · E9 · E10 · E11 · E12 |

### 3-1. 격자 (C-2)

모바일 1열(거터 16) · 768 ~ 1023 1열 최대 640 · 1024+ 12열 1080 — **글 5칸 + 1칸 비움 + 화면 6칸**(열 사이 24). 화면 칸 안 그림 · 휴대폰은 **연한 판**(r6 · 종이 장 `--bl-bg-paper-deep` · ② `--bl-bg-paper` · 밤 장 `--seed-color-bg-brand-weak`) 위 가운데. 휴대폰 L 320 · M 256(모바일 L = min(76vw, 288)). 간격 단계 x2 · x4 · x8 · x12 · x16.

### 3-2. 부품 변경

| 부품 | 3판 |
|---|---|
| `ChapterMark` | 장 이름 · (1024+) 「01 / 04」 · **아래 1px 진행선(장 안 스크롤 비율 · scaleX)** · **오른쪽 작은 카카오 버튼**(페이지 안 카카오 버튼이 보이면 숨김 · V18) |
| `FloatingStart` | **삭제** (머리 띠 버튼이 대신) — 히어로 · 닫는 장 사이 구간은 머리 띠가 늘 있음 |
| `KakaoStartButton` | 크기 `small`(높이 x9 36 · 레이블 t4 · 심볼 x4) 추가 · `floating` 폐기 |
| `ChapterOpener` | 폭 맞춤 제거 · `size`: hero(t13/t14) · chapter(t11 → t12 → t13) · statement(t8 → t9 → t12) · 명조 |
| `PhoneMockup` | `tilt` 제거 · 크기 L · M · 「예시 화면」 = **틀 바로 아래 가운데 캡션 한 줄(t3)** |
| `PatternTile` | **쓰지 않음**(장식 0) — 파일은 남김(등록부 기록) |
| `Stage3D` | 무대 상자(히어로 4:3 · 닫는 장 열 폭 × 30svh) 안에만 그림 · 정지 그림 `stage-hero-v3.svg` · `stage-closing-v3.svg` |
| `SheetCover` · `PinnedStage` | 유지 · PinnedStage 는 ① 데스크톱 · ③ |

### 3-3. 3D (Q4 · Q9)

히어로: 물체 3 — 책 한 줄(6 ~ 8권 · 한 칸 빔) · 빨간 책(빈 칸에 꽂힘 · V1) · 반듯한 앱 화면 카드(회전 y ≤ 0.15 · 텍스처 2배 · 「예시 화면」 굽지 않음 — 상자 아래 캡션). 모든 물체가 상자 안. 닫는 장: 선반 + 책만(타일 · 앱 화면 제거) · V16.

---

## 2판 — landing 2회차 시각 퀄리티 (2026-11-18 · W4 v2 승인) — **1판과 다르면 이 장을 따른다**

입력: W2 v2 `_workspace/drafts/ux-plan-landing-v2-20261118.md`(장면별 구도 · 층 · y 값 · 「봐야 할 자리」 표 · 상호작용 상태 표 7-0 — **구도 값은 그 문서 3장을 그대로 따른다**) · W4 v2 `_workspace/drafts/w4-v2/w4-proposal-landing-v2-20261118.md` · W5 v2 문구(`ux-copy-landing-v2-20261118.md`).

### 2-0. 새 토큰 예외 (tokens-ext.css)

| E | 이름 · 값 | 왜 |
|---|---|---|
| E10 | `--bl-bg-night: var(--seed-color-palette-green-1000)` (= #0a2b24, `:root`에서 한 번 받아 계산 값 상속 — 새 hex 아님) · `meta theme-color` #0a2b24 | 밤 장 바탕 (PRD 9장) |
| E11 | `html:root [data-seed-color-mode="dark-only"]`에 E1 다시: `--seed-color-fg-brand` #a9c6ba(밤 강조 글자 8.3:1) · `bg-brand-solid` #2e5e4e · `stroke-brand-weak` #a9c6ba 등 | SEED 다크 기본이 당근 주황 |
| E12 | `--bl-font-family-display: "Bookself Display", "Noto Serif KR", "AppleMyungjo", serif` · `@font-face` 함렛 서브셋 400 · 700 (`/assets/fonts/hahmlet-display-{ko,la}-{400,700}.woff2` · `font-display: swap`) · 히어로 700 ko만 `<link rel="preload">` | 큰 문장 명조 |
| E5′ | (크기 조정 뒤 — 개정 이력 참고) 폭 맞춤: `font-size: clamp(28px, var(--bl-col) × 0.8 / (var(--em) + 0.2), var(--cap))` · `--bl-col: min(100vw − 2 × 거터, 1080px)` · 상한 `--bl-display-xl` 128px · `-l` 112px · `-m` 80px · 줄 높이 1.04 / 1.08 / 1.14 · 자간 `--bl-letter-spacing-serif` -0.02em · 문장마다 `--em`(W2 v2 2-4 표, W8 실측으로 교체) | 큰 문장 = 그림 (ref:grail-26) |
| E14 | `--bl-font-size-word: clamp(96px, 30vw, 160px)` (큰 단어 돈 · 시간 · 기록) · `--bl-font-size-ghost: clamp(160px, 50vw, 320px)` (배경 번호) | SEED t14 48이 최대 |
| E8′ | `--bl-z-back` 0 · `--bl-z-figure` 1 · `--bl-z-device` 2 · `--bl-z-text` 3 · `--bl-z-label` 4 (기존 10 · 30 · 50 그대로) | 겹침 층 |
| E15 | `--bl-tilt-device` 5deg · `--bl-tilt-device-strong` 6deg · `--bl-tilt-block` 4deg · 타일은 자리마다 4 · 8 · 10deg — **정지 값만, 애니메이션 중 바뀌지 않음** | 깊이 (정지) |
| E5′ · E14 부속 | 큰 문장 · 큰 이름 · 행 제목 자간(−0.01 ~ −0.06em) · 큰 단어 · 배경 번호 줄 높이 1 · 밤 위 신뢰 아이콘 invert — 같은 예외 번호 안의 타이포 조정으로 본다 (W9 UX v2 2-L1) | 글자 맞춤 |
| E6′ | 삭제: `--bl-scene-problem` · `--bl-scene-persona` · `--bl-scene-value` · 유지: `--bl-scene-phone` 60svh(768+ 70svh) · 추가: `--bl-scene-phone-peak` 90svh(③-4) · 원 번짐 거리 60svh | 무대 정리 |
| E9′ | three.js 밤 조명: 주광 2.2 → 2.6 · 뒤쪽 테두리 빛(rim) #a9c6ba 0.9 하나 추가 · 무늬 타일 텍스처(S1 SVG를 캔버스로) · 둥근 카드 두께 0.08 · 바탕 투명(CSS 밤) | 밤에서 윤곽 |

### 2-1. 바탕 리듬 · 다크 하위 트리

프롤로그 **밤** → ① 종이 → ② 진한 종이 → ③ **밤** → ④ 종이 → 닫는 장 · 바닥글 **밤**. 밤 장 요소에 `data-seed-color-mode="dark-only"` + `background: var(--bl-bg-night)`. 밤 장 글자 = SEED 다크 의미 토큰(`fg-neutral` · `fg-neutral-muted` · `fg-neutral-subtle`) — 직접 흰색 · 알파 쓰지 않음. 강조 = `fg-brand`(E11 → #a9c6ba). 포커스 링 바깥 띠: 종이 `palette-static-white` / 밤 `--bl-bg-night`.

### 2-2. 부품 (1판 3장 대체 · 추가)

| 부품 | 2판 | 근거 |
|---|---|---|
| `ChapterMark` | 높이 x12 · sticky · 불투명(장 바탕) · 왼쪽 장 이름 `t3` Medium · 오른쪽 「01 / 04」 `t3` Bold tabular · 막대 없앰 · 아래 1px `stroke-neutral-muted` · tone `paper` · `paper-deep` · `night`(다크 하위 트리) | W2 v2 C3′ |
| `ChapterOpener` → 큰 문장 | 명조 E12 · 폭 맞춤 E5′(`--em` · 단계 xl/l/m) · 왼쪽 정렬(차별점만 가운데) · 내용 높이만(화면 높이 채우지 않음) · 줄마다 opacity + x2 한 번(M3 d5 · 줄 지연 d1) | W2 v2 2-4 |
| `PhoneMockup` | 크기 `full`(③: 폭 min(300 / 340 / 360) · 아래 잘림) · `tilt`(② 168 · ④ 200 · 1440 240 / 300 · 정지 기울기 E15) · `half`(④ 크롭) · 「예시 화면」 Badge = 틀 위 오른쪽 모서리에 반쯤 걸침 · 밤에서 틀 바깥 1px `stroke-neutral-muted` · 화면 이동 `shift`(%) translateY M2 d5 | W2 v2 C8′ · 3-4 표 |
| `PatternTile` **새로** | 3:4 · r5(폭 ≤ 120) / r6 · S1 SVG 6종 · 그림자 없음 · `aria-hidden` · 정지 기울기 · 움직이지 않음 | W2 v2 C14 |
| 편집 라벨 (인라인) | 가는 선(1px `stroke-neutral-muted`) 위 왼쪽 라벨 `t3` Medium muted + 오른쪽 번호 `t3` Bold tabular · 라벨 ↔ 선 x2 · 선 ↔ 내용 x4 | W2 v2 C15 |
| `SheetCover` | 밤 위를 덮을 때 앞 화면 opacity 1 → 0.4 · tone `night` 추가 | W2 v2 C10′ |
| `PinnedStage` | ③에만. 장면 칸 `--bl-scene-phone` · ③-4 `--bl-scene-phone-peak` | W2 v2 3-4 |
| `FloatingStart` | 1024+ 오른쪽 아래(right x6) · 바깥 1px 테두리는 종이 장에서만 | W2 v2 Q8 · 7-0 |
| `Stage3D` | 정지 그림 밤판(S5 · S6) · 히어로 캔버스 폭 100vw · 위 · 아래 가림막(밤 → 투명 x16 / x24) | W2 v2 3-1 · 3-7 |

### 2-3. 장면 — W2 v2 3장 값을 토큰으로

| 장면 | 토큰 맞춤 (W2 v2 px → 토큰) |
|---|---|
| 프롤로그 3-1 | 머리 줄 x12 · 앱 아이콘 x6 · 슬로건 `t3` muted 오른쪽 2줄 · 문장 E5′ xl `--em` 5.63(1024+ 한 줄 8.41) · 강조 줄 `fg-brand` · 캔버스 높이 `calc(100svh − 340px)` 최소 x16 × 2.5 · 버튼 large · 안내 `t3` muted(높이 ≥ 700) |
| ① 3-2 | 여는 문장 E5′ l 6.04 · 행: 라벨 → 그림(폭 132vw · 16:10 · 넘김 18% 번갈아) → 제목 `t12` Bold(1024+ `t13`) → 설명 `t5` muted · 행 사이 x16 · 배경 번호 E14 ghost `--bl-bg-paper-deep` · 말풍선 그림 위 겹침 · 장 끝 C-30 E5′ m 7.96 + 2단(라벨 칸 x16 + x2 = 72 · 본문 `t5`) + S4 책등 줄 높이 120(x16 × 2 − 8 대신 비율 맞춤 · 폭 100vw) |
| ② 3-3 | 여는 문장 E5′ m 8.79 · 칩 줄 sticky top x12 · 높이 x14 · 사람 화면 min-height `calc(100svh − 104px)` · 색 블록 폭 62% · 높이 300(비율 0.83) · 기울기 −E15 block · 그림 폭 110vw · 휴대폰 tilt 168 · −E15 strong · 이름 `t13` Bold 두 줄 · 「1 / 3」 `t3` Bold muted · 2단 · 링크 줄 `t5` Bold + 단계 이름 `t4` muted · 높이 ≥ x11 |
| ③ 3-4 · 3-5 | 원 = `--bl-bg-night` · 진행 60svh · 원 40%부터 여는 문장 opacity · 여는 문장 E5′ xl 4.12 · 무대: 막대 → 「단계 n / 4」 → 제목 `t10` 2줄 칸 → 설명 `t5` 3줄 칸 → 이름표 → 휴대폰 full(위 끝 고정 · 아래 잘림) · 타일 2장 · 「봐야 할 자리」 shift 표 그대로 · 영상 라벨 줄 · Accordion 다크 · 차별점 E5′ m 7.30 가운데 · 높이 = 내용 + x16 · 타일 2장 구석 |
| ④ 3-6 | 여는 문장 E5′ l 8.54 · 행: 라벨 → 큰 단어 E14 word `fg-brand` → tilt 크롭 휴대폰 폭 200 ± E15 device(넘김 15%) + 뒤 타일 폭 140 → 제목 `t12` → 설명 `t5` · 행 사이 x16 · 판 아래 모서리 r6 |
| 닫는 장 3-7 | 밤 · 캔버스 38svh 최소 200 · 문장 E5′ l 7.28(360 3줄) · 버튼 large · 신뢰 줄 `t4` muted 다크 · 도메인 `t3` subtle · 바닥글 밤 |

### 2-4. 움직임 — W2 v2 7-0 표 그대로 (회전 정지 · transform · opacity만 · 움직임 줄이기 = opacity d2)

---

## 0. 토큰 예외 정의 — `app/src/styles/tokens-ext.css` 한 곳 (W4 승인 E1 ~ E9)

> 선 두께 · 포커스 링(2px · 바깥 흰 띠 · 테두리 1px)은 SEED 컴포넌트가 쓰는 기본 관례 값을 따르며 토큰 예외로 세지 않는다. JS 안 시간 값(히어로 3D 첫 등장 `introMs` 900 = E7 long-2 · 느린 기기 판정 50ms 측정 기준)은 같은 값을 주석으로 표시한다 (W9 UX #31).

| E | 이름 | 값 | 가장 가까운 SEED |
|---|---|---|---|
| E1 | SEED 브랜드 변수 값만 덮어씀: `--seed-color-bg-brand-solid` #2e5e4e · `-pressed` #254c3f · `--seed-color-bg-brand-weak` #e6efeb · `-pressed` #d3e3dc · `--seed-color-fg-brand` #2e5e4e · `--seed-color-fg-brand-contrast` #1f4236 · `--seed-color-stroke-brand-solid` #2e5e4e · `--seed-color-stroke-brand-weak` #a9c6ba | 서비스 `book/src/styles/brand.css`와 같은 값 | 당근 주황 |
| E2 | `--bl-kakao-container` #fee500 · `--bl-kakao-symbol` #000000 · `--bl-kakao-label` rgba(0,0,0,.85) | 카카오 버튼 가이드 | — |
| E3 | `--bl-spine-1` #e5484d · `-2` #f5b83d · `-3` #f28c38 · `-4` #2a2d31 · `-5` #2e5e4e · `-6` #2e3866 | 서비스 `--op-spine-1~6` | palette |
| E4 | `--bl-bg-paper` #f7f3ec · `--bl-bg-paper-deep` #efe8dc | PRD 9장 종이색 | `--seed-color-bg-layer-default`(흰색) |
| E5 | `--bl-font-size-display-1` clamp(48px, 2rem + 5vw, 104px) · `--bl-line-height-display-1` 1.08 · `--bl-font-size-display-2` clamp(40px, 1.75rem + 3.6vw, 72px) · `--bl-line-height-display-2` 1.15 · `--bl-letter-spacing-display` -0.035em | 큰 글자 장면 | t14 48 / t13 40 (모바일 하한이 SEED 값과 같다) |
| E6 | `--bl-space-chapter` clamp(96px, 10vw, 160px) · `--bl-content-max` 1080px · 장면 칸 높이 `--bl-scene-problem` 80svh · `--bl-scene-persona` 90svh · `--bl-scene-phone` 60svh(768+ 70svh) · `--bl-scene-value` 70svh | 장 사이 숨 · PRD 2장 최대 폭 | x16 64 |
| E7 | `--bl-duration-long-1` 600ms · `--bl-duration-long-2` 900ms · `--bl-duration-long-3` 1200ms (곡선은 SEED `--seed-timing-function-enter-expressive`) | 3D 내려앉음 · 닫는 장 | d6 300ms |
| E8 | `--bl-z-chapter` 10 · `--bl-z-floating` 30 · `--bl-z-skip` 50 | 고정 요소 쌓임 | — |
| E9 | three.js 재질: 색은 E3 · 종이 단면 #fbf6ec · 종이 결 #e8dcc8 · 선반 #d9b98c · 선반 앞 #c9a57a · 크림 책 #f3e9d8 · 카드 바탕 #ffffff · 「예시 화면」 배지 #efe8dc · 카드 틀 · 「예시 화면」 글자 #1f2a26 · 거칠기 0.7 · 금속 0 · 톤매핑 Neutral · 빛 3개(주광 #fff1dc · 반대 #dfe9ff · 반구 #fff8ee / #8a7a66) (W9 UX 1차 #24 — 쓰인 값을 목록에 모두 적음) | 무광 | — |

코드에서 예외 값을 쓸 때는 `/* token-exception: E# */`.

## 1. 정보 위계

| 화면 | 1순위 | 2순위 | 3순위 | 근거 |
|---|---|---|---|---|
| 프롤로그 | 큰 문장 「그 책, / 집에 있던가?」 | 카카오 시작 버튼 | 3D 책 무대 · 슬로건 | PRD 6장 · W2 L1 |
| ① | 문제 그림 + 제목 | 속마음 말풍선 | 설명 · 진행 점 | W2 L3 |
| ② | 사람 이름 + 속마음 | 칩 | 불편 · 원하는 것 · 솔루션 링크 | W2 L6 |
| ③ | 고정 휴대폰 화면 | 단계 제목 | 설명 · 이름표 · 진행 막대 | W2 L9 · 각성 님 앱 노출 |
| ④ | 가치 단어 + 제목 | 앱 크롭 | 설명 | W2 L18 |
| 닫는 장 | 큰 문장 | 카카오 버튼 | 3D 선반 · 신뢰 줄 | W2 L19 |

## 2. 화면 골격

### 2-1. 390 (360 · 375 같음)

```
[프롤로그 100svh − 48]  아이콘·Bookself(48) / 3D 무대(남는 높이, 최소 192) / 큰 문장 2줄 / 슬로건 / 카카오 large / x6
[① 장 표시 01 (sticky 48)]  ← 프롤로그 아래 끝에 걸쳐 보임
  구간 제목 L1-21 (t10 Bold)
  [문제 무대 sticky · 3장면 × 80svh]  그림 4:3 / 제목 / 설명 / 말풍선 / 3칸 점
  [장면] C-30 큰 문장(display-2) + 배경 단락 L1-40
[판 덮기 r6 ↑] [② 장 표시 02]  여는 장면: L2-02(display-2) + L2-03 가상 인물
  [사람 무대 sticky · 3장면 × 90svh]  칩 3 / 그림 / 이름 / 소개 / 말풍선 / 불편 · 원하는 것 / 솔루션 링크(썸네일)
[초록 원 번짐] [③ 장 표시 03 · 초록]  여는 장면: L3-02 kicker + L3-03(display-2)
  [휴대폰 무대 sticky · 9장면 × 60svh]  진행 막대 4칸 + 단계 제목 / 휴대폰(min(52svh, 폭)) / 설명 + 이름표 ≤3 / 알약 여백
  [장면] 차별점 L3-40 (display-2) · 휴대폰 물러남
  [영상 9:16] 포스터 · 재생 원 · 소리 버튼 · 캡션 · 글로 보기
[판 덮기] [④ 장 표시 04]  여는 장면: L4-02(display-2)
  [가치 무대 sticky · 3장면 × 70svh]  단어 + 아이콘 / 제목 / 설명 / 반쪽 휴대폰 크롭
  [닫는 장 100svh]  3D 선반(위 45%) / 큰 문장 L4-40 / 카카오 large / 신뢰 줄 4 / 주소
[바닥글] Divider / 아이콘 + 슬로건 / 링크 3 / 저작권
[떠 있는 시작 버튼]  하단 가운데 · 히어로 버튼이 화면 밖 ~ 닫는 장 아래 20% 선까지
```

**폭 · 높이 기준선** (미디어 쿼리 — CSS 변수를 쓸 수 없는 자리): 폭 768 = SEED `md` · 폭 1024 = PRD 2장 `tablet-landscape`(W2가 두 열을 시작하는 폭으로 정함 — SEED `lg` 1280보다 앞) · 폭 ≤ 374 = 360 줄바꿈 전용 · 높이 ≥ 700 = 내려 보기 안내 · 높이 < 600 = 무대 풀림(W2 2장).

### 2-2. 1440 (1024+)

- 열 = `--bl-content-max` 1080 가운데 · 바탕은 화면 전폭.
- 프롤로그: 두 열 6/6 — 왼쪽 문장 · 슬로건 · 버튼(세로 가운데) / 오른쪽 3D 무대.
- ② 무대: 칩 가로 3(모바일과 같은 줄 · 카드 위에 한 묶음 · 세로 가운데 · 사이 x6) + 이름 · 소개 · 말풍선 / 오른쪽 그림 · 불편 · 원하는 것 · 썸네일 (W9 UX #29 · 2-6에서 구현에 맞춤).
- ③ 무대: 왼쪽 단계 제목(t12) · 가운데 휴대폰(높이 min(70svh, 640px 상당 = 화면 비율)) · 오른쪽 설명 + 이름표. 단계마다 좌우를 뒤집지 않는다.
- ④ 무대: 왼쪽 글 / 오른쪽 크롭.
- 닫는 장: 위 3D 선반(열 폭) · 아래 문장 · 버튼 가운데.

## 3. 부품 해부

| 부품 | 내용 | SEED · Custom | 토큰 | 결정 근거 |
|---|---|---|---|---|
| `ChapterMark` | 「01」 / 이름 두 줄 · 오른쪽 4칸 막대 | Custom (`Text`) | 높이 `--seed-dimension-x12` · 좌우 `--seed-dimension-spacing-x-global-gutter` · 번호 `t3` Bold `--seed-color-fg-brand`(초록 장에서는 흰색) · 이름 `t3` Medium `--seed-color-fg-neutral` · 막대 `--seed-dimension-x3` × `--seed-dimension-x1` · 둥근 `--seed-radius-full` · 막대 사이 `--seed-dimension-x1` · 채운 막대 `--seed-color-fg-neutral` / 빈 막대 `--seed-color-stroke-neutral-muted` (장 진행 = 막대 · 무대 장면 진행 = 원 점 — 모양으로 가름, W9 UX #28) · 바탕 = 장 바탕 불투명 · z `--bl-z-chapter` | W2 C3 |
| `ChapterOpener` | 큰 문장 2줄 (뜻 단위 span) | Custom (`Text`) | `--bl-font-size-display-2` / `-1`(히어로 · 닫는 장) · 굵기 `--seed-font-weight-bold` · 자간 `--bl-letter-spacing-display` · 색 `--seed-color-fg-neutral`(초록 장 `--seed-color-fg-neutral-inverted`) · 높이 80svh · 위 장 표시 아래에서 시작 | W2 C4 |
| `KakaoStartButton` large | 심볼 왼쪽 · 레이블 가운데 | Custom | 높이 `x13` · 최대 폭 400 = `x16`×6.25 → **열 폭 100%, 최대 `x16`×6 (384)** · 모서리 `--seed-radius-r3` · 심볼 `x4_5` · 심볼-레이블 `x2` · 레이블 `t6` Bold · 색 E2 · 호버 덧칠 `--seed-color-palette-static-black-alpha-50` · 눌림 `-alpha-100` + scale .98 (`--seed-duration-pressed-scale` · `--seed-timing-function-pressed-scale`) · 진행 중 `ProgressCircle` size 작은 neutral | W2 C5 · 6장 |
| `KakaoStartButton` floating | 같은 모양 | Custom | 높이 `x12` · 좌우 `x5` · 바깥 테두리 1px `--seed-color-stroke-neutral-subtle` · 그림자 `--seed-shadow-s2` | W2 C6 |
| `FloatingStart` | 화면 고정 | Custom | 아래 `calc(env(safe-area-inset-bottom) + var(--seed-dimension-x4))` · z `--bl-z-floating` · 나타남 translateY `x4`→0 + 투명도 `--seed-duration-d5` `--seed-timing-function-enter` · 숨김 `d3` `exit` | W2 C6 · 6장 |
| `PhoneMockup` full | 틀 + 화면 375:812 + 아래 Badge | Custom(`AspectRatio`·`ImageFrame`·`Badge`) | 틀 두께 = 폭 4% · 틀 색 `--seed-color-palette-gray-1000` · 바깥 모서리 `--seed-radius-r6` · 안 `r4` · 그림자 `--seed-shadow-s3`(움직이지 않음) · 「예시 화면」 `Badge` tone neutral · variant weak · size medium · 틀 아래 `x2` | W2 C8 · D5 · D6 |
| `PhoneMockup` half | 위쪽 55%만 보이는 틀 | 〃 | 틀 아래는 무대 면 안으로 잘림 · 크롭 이미지 | W2 L18 |
| `PhoneMockup` thumb | 작은 휴대폰 (폭 `x16`) | 〃 | 틀 두께 0 · 모서리 `r3` · 테두리 1px `--seed-color-stroke-neutral-subtle` · 그림자 없음 | W2 C8 |
| `ThoughtBubble` | 말풍선 + 꼬리 | Custom | 면 `--seed-color-bg-layer-default` · 모서리 `--seed-radius-r5` · 안쪽 `x3`/`x4` · 글자 `t5` Regular `--seed-color-fg-neutral` · 꼬리 `x3` 삼각 · 그림자 없음 · 화면 읽기 머리 L1-38 | W2 C9 |
| `SheetCover` | 다음 장 판 | Custom | 위 모서리 `--seed-radius-r6` · 회전 0 · 그림자 없음 · 앞 장 마지막 화면 투명도 1→0.6 (스크롤 진행) | W2 C10 |
| `PinnedStage` | sticky 무대 + 장면 칸 | Custom | 무대 `position: sticky; top: var(--seed-dimension-x12)`(장 표시 아래) · 높이 `calc(100svh − x12)` · 장면 칸 높이 E6 · 짧은 화면(<600) 풀림 | W2 2장 |
| `Stage3D` | 캔버스 + 2D 정지 그림 | Custom | 캔버스 2개 · DPR 상한 모바일 1.5 / 데스크톱 2 · 교체 투명도 `--seed-duration-d6` `easing` · 내려앉음 `--bl-duration-long-2` `enter-expressive` | W2 C11 |
| ② 칩 | 사람 고르기 | SEED `ChipTabs` neutralSolid · large · fill | (SEED 소유) · 선택은 SEED 진한 채움 + 흰 글자로 구분 — 체크 아이콘 없음 (색 외 구분은 채움 · 글자색 대비, W9 UX #29에서 구현에 맞춤) | W2 L6 |
| ③-3 칩 | 내 책 · 빌린 책 · 살 책 | SEED `ChipTabs` neutralOutline · medium · fill | 초록 위 대비 W8 실측 — 미달이면 칩 줄 바탕을 `--seed-color-bg-layer-default` 알약 면으로 감싼다(값 추가 없음) | W2 L12 |
| 「솔루션에서 보기 ›」 | 썸네일 + 글 + 아이콘 | SEED `LinkContent` size t5 · weight bold | 줄 높이 ≥ `x11`(44) · 썸네일 폭 `x12` · 썸네일-글 `x3` · 눌림 면 `--seed-color-bg-transparent-pressed` `r3` | W2 L7 |
| 영상 원 · 소리 · 다시 시도 | | SEED `ActionButton` neutralSolid iconOnly large · neutralSolid small withText · neutralOutline small | (SEED 소유) · 원은 영상 가운데 · 소리는 오른쪽 아래 `x3` | W4 2장 |
| 「영상 내용 글로 보기」 | | SEED `Accordion` | (SEED 소유) | W2 L16 |
| 바닥글 링크 | | SEED `Footer.LinkText` size medium + `Divider` | 링크 사이 `x5` · 360 두 줄 | W2 C12 |
| 신뢰 줄 | 아이콘 + 글 | 인라인 `Text` | 글 `t4` `--seed-color-fg-neutral-muted` · 아이콘 `x4` `--seed-color-fg-neutral-subtle` · 줄 사이 `x2` | W2 L20 |
| ③ 진행 막대 | 4칸 | 인라인 | 칸 높이 `x1` · 사이 `x1` · 지금 `--seed-color-palette-static-white` · 지난 `--seed-color-palette-static-white-alpha-600` · 남은 `-alpha-300` · `aria-hidden` | W2 L14 |
| 초록 원 번짐 | 단색 원 | 인라인 | 색 `--seed-color-bg-brand-solid` · scale 0→대각선 · 스크롤 진행 | W2 L8 |

## 4. 간격 위계

부품 안 `--seed-dimension-x2`(8) < 제목 ↔ 내용 `x4`(16) < 묶음 사이 `x8`(32) < 무대 안 큰 덩어리 `x12`(48) < 장 사이 `--bl-space-chapter`(96~160). 같은 관계 같은 값: 그림 ↔ 제목 `x4` · 제목 ↔ 설명 `x2` · 설명 ↔ 말풍선 `x4`. 화면 좌우 = `--seed-dimension-spacing-x-global-gutter`(16) · 768 `x6` · 1024+ 열 1080.

## 5. 텍스트 슬롯

| 자리 | 문구 id (W5) | 최대 · 줄 | 글자 토큰 |
|---|---|---|---|
| 히어로 큰 문장 | L1-01 「그 책, / 집에 있던가?」 · 「집에 있던가?」 초록 | 2줄 고정 | display-1 · 360 · 375는 하한 48 |
| 슬로건 | L1-02 (360은 L1-03 두 줄) | 22자 | `t6` Regular muted · 「Bookself」 Bold |
| 내려 보기 | L1-05 (화면 높이 ≥ 700일 때만) | 9자 | `t4` muted |
| ① 구간 제목 | L1-21 | 2줄 | `t10` Bold (1024+ `t12`) |
| 문제 3 | L1-23~37 · 속마음 L1-24 · 29 · 34 | 제목 2줄 · 설명 2줄 | 제목 `t10` Bold · 설명 `t5` muted · 말풍선 `t5` |
| ① 끝 장면 | C-30 + 배경 단락 L1-40 | 2줄 + 3줄 | display-2 · 단락 `t6` muted |
| ② 여는 장면 | L2-02 + L2-03 | 2줄 + 1줄 | display-2 · `t4` muted |
| ② 칩 · 카드 | L2-04~21 · 썸네일 L2-30~32 | 이름 1줄(9자) | 이름 `t10` Bold · 소개 `t4` muted · 머리 `t3` Bold muted · 본문 `t5` |
| ③ 여는 장면 | L3-02 kicker + L3-03 | 1 + 2줄 | kicker `t5` Bold `-alpha-800` 흰 · display-2 흰 |
| ③ 단계 | 제목 L3-13 · 16 · 19 · 22 · 설명 14 · 17 · 20 · 23 · 이름표 15 · 18 · 24 (③-3 첫 장면 이름표 「소유 상태」 · 「독서 상태」) | 제목 2줄 칸 고정 · 설명 3줄 | 제목 `t10`(1024+ `t12`) Bold 흰 · 설명 `t5` `-alpha-800` 흰 · 이름표 `Badge` |
| ③ 대체 텍스트 | L3-30~36 (캡처 확정본은 W7에서 열어 보고 채움) | — | — |
| 차별점 | L3-40 · 강조 L3-41 (360 에서는 6줄 허용 — 뜻 단위 줄바꿈 · W9 UX 2차 2-8) (W9 문구 1차 — 5줄 「다른 독서 앱이 / 읽은 책을 기록한다면, / Bookself는 / 지금 내 책장을 / 기록해요」 · 굵은 낱말은 줄을 넘지 않음) | 5줄 | display-2 흰 · 강조만 Bold, 나머지 Regular |
| 영상 | L3-50~65 + **「다시 보기」(메인 추가 — W9 writer 검수 대상)** | | 제목 `t8` Bold 흰 · 캡션 `t3` `-alpha-800` |
| ④ 여는 장면 | L4-02 | 2줄 | display-2 |
| 가치 3 | L4-04~12 · 크롭 이름표 L4-20 · 22 · 시간 크롭은 `register--bulk-done`(W2) — 이름표 「한 번에 등록」 | 제목 1줄 | 단어 `t14` Bold 초록 · 제목 `t10` Bold · 설명 `t5` muted |
| 닫는 장 | L4-40 (360 3줄 허용) · 버튼 C-40 · 주소 L4-42 | | display-1 · 주소 `t3` muted |
| 신뢰 줄 | L4-31~34 | 16자 한 줄 | `t4` muted |
| 바닥글 | **Q8: 「이용약관 · 개인정보 처리방침 · 의견 남기기」**(W5 C-51~53 대신) · 저작권 C-57 (가) | 360 두 줄 | `t4` |
| 쓰지 않는 자리 | C-02 · C-08~14 · C-31 · C-32 · C-33 · L1-06 · L1-10~12 · L3-12 · L4-14 | — | W2 C2 · L1c · L14 |

## 6. 색 · 바탕 (Q1 안 A)

프롤로그 · ① `--bl-bg-paper` → ② `--bl-bg-paper-deep` → ③ `--seed-color-bg-brand-solid`(E1 숲 초록) → ④ · 닫는 장 · 바닥글 `--bl-bg-paper`. 채운 버튼은 카카오(E2) 하나 — 같은 화면에 둘 보이지 않음(W2 C6 숨김 규칙). 글자: 종이 위 `--seed-color-fg-neutral`(15.4:1) · 보조 `--seed-color-fg-neutral-muted`(종이 5.98 · 진한 종이 5.44) · 초록 위 `--seed-color-palette-static-white`(7.4) · 보조 `--seed-color-palette-static-white-alpha-800`(약 6.3). `--seed-color-fg-neutral-subtle`(3.1)은 글자에 쓰지 않는다. 포커스 링 `--seed-color-stroke-focus-ring` 2px + 바깥 2px `--seed-color-palette-static-white`.

## 7. 상태

W2 7장 표 그대로. 토큰: 이미지 자리 면 `--bl-bg-paper-deep` · 캡처 실패 화면 = 종이색 + 앱 아이콘(`x12`) 가운데 · 영상 불러오는 중 `ProgressCircle` + L3-58 · 실패 L3-59 + 「다시 시도」 `ActionButton` neutralOutline · 움직임 줄이기 = 8장 표의 「움직임 줄이기」 열 · WebGL 없음 = 2D 정지 그림(N4).

## 8. 시각 디테일 (D1 ~ D10)

W2 5장 결정에 다음 토큰을 붙인다 — D1 글자: display-1/2(E5) · `t14` · `t12` · `t10` · `t6` · `t5` · `t4` · `t3` (한 화면 3~4단계) · D2: 뜻 단위 span + `word-break: keep-all` + `text-wrap: balance` · D3: 왼쪽 선 = 거터 · D4: 4장 · D5: 틀 하나 · 캡처 WebP 1x/2x · 크롭 경계는 행 사이 · D6: 모서리 r3/r4/r5/r6/full · 그림자 `--seed-shadow-s3`(휴대폰) · `--seed-shadow-s2`(알약)만 · D7: 아이콘 `x4` · `x6` 두 단계 · `currentColor` · D8: 6장 링 · D9: 무대 높이는 가장 긴 장면 기준 고정 · D10: 임시물 금지 · 소스 없으면 같은 비율 자리.

## 9. 상호작용 · 움직임

시간 단계 → 토큰: **짧은** = `--seed-duration-d2` · `d3` · **중간** = `d4` · `d5` · `d6` · **긴** = `--bl-duration-long-1~3`(E7) · **스크롤 진행** = 토큰 대상 아님(스크롤 위치에 비례). 곡선: 들어옴 `--seed-timing-function-enter` · 나감 `exit` · 연출 `enter-expressive` · 눌림 `--seed-timing-function-pressed-scale` + `--seed-duration-pressed-scale`(2.9.2에 있음 — W2 확인할 것 9 해결) · 색 전환 `--seed-duration-color-transition` `easing`. 상호작용 상태 11부품 · 장면 움직임 12가지 · 움직임 줄이기 = **W2 6장 · 6-1 표를 그대로** 구현한다. 이 페이지 연출 M4: 프롤로그 3D · ③ 원 번짐 · 닫는 장 3D 선반.

추가 결정:
- 장면 교체는 장면 칸 경계를 지날 때 한 번 재생(IntersectionObserver) — 스크롤 문지르기 아님.
- 부드러운 스크롤(Lenis)은 쓰지 않는다 — 스크롤 속도를 바꾸지 않음(W2 2장 「스크롤을 잠그거나 방향 · 속도를 바꾸지 않는다」). 6-1 표의 Lenis 줄은 「끔」으로 확정.
- ③ 「휴대폰 물러남」은 넣지 않는다 (W9 UX 1차 #26 — 무대가 풀리며 자연스럽게 위로 빠짐 · W2 6-1 해당 줄 삭제).
- 스크롤 진행 값(히어로 빠짐 · 판 덮기 앞 화면 · 원 번짐 · 닫는 장 3D)은 requestAnimationFrame 하나로 읽어 CSS 변수(`--p`)에 쓰고, transform · opacity만 바꾼다.

## 10. 토큰 예외

W4 승인 E1 ~ E9 (0장). 그 밖 없음.

## 개정 이력

| 날짜 | 무엇 |
|---|---|
| 2026-11-18 | 각성 님 요청: ① 문제 그림 · ② 사람 그림이 화면에 들어올 때 부분마다 움직임(AnimIllust · inline SVG · E7 long-1 · 묶음별 rise · slideIn · stamp · blink · 점 자취 · flyAway · drop · pop · scatter · grow · popOut) · 사람 그림 3장 디테일 높여 새로 그림 · 오른쪽 아래 「맨 위로」 버튼(SEED ActionButton neutralWeak iconOnly · 히어로를 지나면 나타남 · 초점은 히어로 문장) |
| 2026-11-18 | 각성 님 요청: 히어로 2D 정지 그림이 잠깐 보이던 것 제거 — 정지 그림은 3D를 못 쓸 때만(움직임 줄이기 · WebGL 없음 · 데이터 절약 · 느린 기기 · 실패) · V1 → 빈 선반에 책 6권이 한 권씩 내려와 꽂히고 마지막 빨간 책(E7 long-3 1200ms) · 닫는 장 Stage3D 도 같은 규칙 |
| 2026-11-18 | 3판 W9 반영: ① 데스크톱 고정 무대 → 흐르는 행(글 5칸 | 그림 6칸 · UX 2차 N1 (나)) · ③ 칩은 휴대폰 판 위쪽에 겹침 · 차별점 V14 읽는 구간 inView · SheetCover leadNarrow · 고정 무대 끝 여분 · 768 열 640 · 히어로 정지 그림 = 3D 끝 프레임 · 768 히어로 큰 문장 t13(C-3 표의 768 t14 를 t13 으로 정정) |
| 2026-11-18 | **3판** — landing 3회차 안정된 레이아웃(W4 v3 승인): E5′ · E14 · E15 · E6′ 폐기 · 격자 5+1+6 · 머리 띠 카카오 버튼 · FloatingStart 삭제 · 3D 3물체 무대 상자 · 장면 · 글자 · 움직임은 W2 v3 C-2 ~ C-6 |
| 2026-11-18 | W9 UX v2 2차 반영: ②→③ 원 번짐 없앰 → 판 걷힘(② roundBottom) — W4 v2 승인 연출(M4 원 번짐) 변경 — 각성 님 확인 2026-11-18 「제안대로」 · ③ 휴대폰 창 이동(shift) · ① 768+ 원본 그림 · 3D 카드 띠 비례 |
| 2026-11-18 | 2판 크기 조정 (각성 님 「큼지막한 느낌 · PC · 노트북 · 태블릿 · 모바일 대응」): E5′ 상한 xl min(88px, 13vw) · l min(72px, 11vw) · m min(56px, 9.5vw) · 바닥 28 · 열 폭 80%만 채움(--bl-display-fill) · E14 큰 단어 clamp(72, 21vw, 120) · 배경 번호 clamp(120, 34vw, 220) · 행 제목 t10(1024+ t12) · 이름 t12(t13) · 단계 제목 t9(t11) · 태블릿 768 ~ 1023 · 낮은 노트북(높이 < 820) 규칙 |
| 2026-11-18 | **2판** — landing 2회차 시각 퀄리티(W4 v2 승인): 밤 장 · 명조 · 폭 맞춤 큰 문장 · E10 ~ E16 · 부품 변경 · 장면 토큰 맞춤 (2판 장) |
| 2026-11-18 | W9 가벼움 반영 (각성 님 「제안대로」): 장 표시 막대(#28) · 칩 체크 없음 · 칩 가로 · 썸네일 x12 구현에 맞춤(#29) · 0장 관례 값 한 줄(#31) |
| 2026-11-18 | W9 1차 반영 — E9 색 목록 · 차별점 5줄 · 휴대폰 물러남 삭제 · 영상은 ③ 흐름 안(판 덮기 앞 화면은 차별점) · 「예시 화면」 한 모양(틀 아래 Badge) · 3D 느린 기기 되돌림 |
| 2026-11-18 | 작성 — W2 · W5 맞춤(② · ③ · ④ 여는 문장을 구간 제목으로 · 바닥글 이름 Q8 · 시간 크롭 bulk-done · 「다시 보기」 추가) |
| 2026-11-19 | 문제 2 문구 개정(「빌려준 책」 삭제 · 제목 줄마다 nowrap) · 성능: SEED CSS 는 base + 쓰는 레시피 5개만 · 본문 글꼴 「Pretendard Landing」 글자 묶음(73KB, 미리 받기) — 화면 값 변화 없음 |
