# SEED 카탈로그 (설치본 기준)

> 생성: 2026-10-29 · 출처: (OPK 때의) `app/node_modules/@seed-design/react` · `@seed-design/css` **3.1.0**
> **2026-11-18: 이 폴더의 `app/`은 아직 SEED가 설치되지 않았다.** Bookself 랜딩 첫 W3에서 `app/`에 SEED를 설치하고 설치본으로 이 카탈로그를 **다시 만든다** (버전이 다르면 1 · 2장 이름 · 값을 고친다). 서비스(`book/`)는 `@seed-design/react` 2.6 · `@seed-design/css` 2.9 를 쓴다 — 랜딩도 같은 버전으로 맞출지 W3에서 정한다.
> 쓰는 곳: `harness/workflow.md` W3 · W3.5. SEED 버전을 올리면 다시 만든다.
> 이 문서의 이름 · 값은 설치본에서 읽은 것이다. 「없다」고 적기 전에 이 표 → 설치본 recipe(`css/recipes/*.css`) 순으로 확인한다.

---

## 0. 이 폴더 설치본 — `@seed-design/react` 2.6.1 · `@seed-design/css` 2.9.2 (2026-11-18 확인)

> 서비스(`book/`)와 같은 버전. 최신은 3.3.0 — 브랜드 덮어쓰기 방식을 서비스와 같게 쓰려고 2.x로 맞췄다 (W4에서 확인받는다). **아래 1 · 2장은 OPK 때 3.1.0 기준이라 이름이 다를 수 있다 — W3에서는 이 0장과 설치본을 먼저 본다.**

| 묶음 | 컴포넌트 (`app/node_modules/@seed-design/react/lib/components/`) |
|---|---|
| 레이아웃 · 기본 | Box · Flex · Stack · Inline · Columns · Grid · GridItem · Float · Layout · AspectRatio · Divider · Text · Icon · VisuallyHidden · Portal · ConsistentWidth · ResponsivePair |
| 행동 | ActionButton · ToggleButton · ActionChip · ControlChip · Fab · ExtendedFab · FloatingActionButton · ContextualFloatingButton · ReactionButton · FieldButton · LinkContent |
| 입력 | TextField · Field · Fieldset · Checkbox · RadioGroup · RadioGroupField · Switch · Select · SelectBox · SegmentedControl · Slider · QuantityPicker · DatePicker · TimePicker · WheelPicker · AttachmentInput · AttachmentDisplay |
| 선택 · 태그 | Chip · ChipTabs · Tabs · TagGroup · Badge · NotificationBadge · Count |
| 덮개 | Dialog · ContentDialog · ResponsiveDialog · BottomSheet · BottomSheetHandle · ActionSheet · ExtendedActionSheet · MenuSheet · SwipeableMenuSheet · Menu · HelpBubble · HelpBubbleTooltip · SidePanel · ResponsiveSidePanel |
| 탐색 | NavigationMenu · SideNavigation · Accordion · List · Footer |
| 상태 · 피드백 | Snackbar · Callout · InlineBanner · PageBanner · Skeleton · LoadingIndicator · ProgressCircle · ContentPlaceholder · IdentityPlaceholder · PullToRefresh · ScrollFog |
| 이미지 | ImageFrame · Avatar |
| 당근 전용 (미사용) | MannerTemp · MannerTempBadge · Celsius |
| 기타 | Article |

토큰 (base.css 실측): 글자 `--seed-font-size-t1`~`t14` = 11 · 12 · 13 · 14 · 16 · 18 · 20 · 22 · 24 · 26 · 28 · 32 · 40 · 48px(배율 clamp) · 간격 `--seed-dimension-x0_5`~`x16` = 2 ~ 64px · 모서리 `--seed-radius-r1`~`r6` · `-full` · 그림자 `--seed-shadow-s1`~`s3` · 시간 `--seed-duration-d1`~`d6` = 50 ~ 300ms · 곡선 `--seed-timing-function-{linear,easing,enter,exit,enter-expressive,exit-expressive}` · 브랜드 기본값은 당근 주황(`palette-carrot-600`) → 서비스처럼 숲 초록으로 덮어쓴다(3장 L1) · 바탕 `--seed-color-bg-layer-default` = 흰색(gray-00).

**랜딩 후보 부품의 variant (설치본 `css/recipes/*.d.ts` 실측 2026-11-18)**

| 레시피 | variant · props |
|---|---|
| action-button | variant brandSolid · neutralSolid · neutralWeak · criticalSolid · brandOutline · neutralOutline · ghost / size xsmall · small · medium · large / layout withText · iconOnly |
| chip | variant solid · outlineStrong · outlineWeak / size small · medium · large / layout withText · iconOnly |
| chip-tabs | variant neutralSolid · neutralOutline / size medium · large / contentLayout fill · hug / stickyList |
| control-chip · action-chip | size small · medium / layout withText · iconOnly |
| tabs | size small · medium / contentLayout · triggerLayout fill · hug / stickyList |
| badge | tone neutral · brand · informative · positive · warning · critical / variant weak · solid · outline / size medium · large |
| callout | tone neutral · informative · positive · warning · critical · magic |
| inline-banner | variant neutralWeak · positiveWeak · informativeWeak · warningWeak · warningSolid · criticalWeak · criticalSolid |
| extended-fab | variant neutralSolid · layerFloating / size small · medium |
| floating-action-button | extended (boolean) |
| toggle-button | variant brandSolid · neutralWeak / size xsmall · small |
| footer | size medium · large |
| image-frame | stroke (boolean) |
| text | textStyle screenTitle · articleBody · articleNote · t1~t14 × Regular · Medium · Bold / maxLines none · single · multi |


---

## 1. 컴포넌트 (`@seed-design/react` export)

| 묶음 | 컴포넌트 |
|---|---|
| 레이아웃 · 기본 | `Box` · `Flex` · `Stack` · `Grid` · `GridItem` · `Float` · `Layout` · `AspectRatio` · `Divider` · `Text` · `Icon` · `VisuallyHidden` · `Portal` · `ConsistentWidth` · `ResponsivePair` |
| 행동 | `ActionButton` · `ToggleButton` · `FloatingActionButton` · `ContextualFloatingButton` · `ReactionButton` · `FieldButton` |
| 입력 | `TextField` · `Field` · `Fieldset` · `Checkbox` · `RadioGroup` · `RadioGroupField` · `Switch` · `Select` · `SelectBox` · `SegmentedControl` · `Slider` · `QuantityPicker` · `DatePicker` · `WheelPicker` · `SearchInput` · `AttachmentInput` · `AttachmentDisplay` |
| 선택 · 태그 | `Chip` · `ChipTabs` · `Tabs` · `TagGroup` · `Badge` · `NotificationBadge` · `Count` |
| 덮개 | `Dialog` · `AlertDialog` · `ResponsiveDialog` · `BottomSheet` · `BottomSheetHandle` · `MenuSheet` · `SwipeableMenuSheet` · `Menu` · `Popover` · `HelpBubble` · `HelpBubbleTooltip` · `SidePanel` · `ResponsiveSidePanel` |
| 탐색 | `NavigationMenu` · `SideNavigation` · `Accordion` · `List` · `Footer` |
| 상태 · 피드백 | `Snackbar` · `Callout` · `PageBanner` · `Skeleton` · `LoadingIndicator` · `ProgressCircle` · `ContentPlaceholder`(※ 이미지 자리 회색 박스 — 빈 상태용 아님) · `IdentityPlaceholder` · `PullToRefresh` · `ScrollFog` |
| 이미지 | `ImageFrame` · `Avatar` |
| 당근 전용 (Bookself 미사용) | `MannerTemp` · `MannerTempBadge` · `Celsius` |
| 기타 | `Article` |

recipe(스타일) 목록: `css/recipes/` — accordion · action-button · app-bar · badge · bottom-sheet · callout · checkbox · chip · chip-tabs · dialog · field · floating-action-button · footer · image-frame · list-item · menu · page-banner · popover · progress-circle · radio · segmented-control · select · side-navigation · skeleton · snackbar · switch · tabs · tag-group · text · text-input · toggle-button 등.

## 2. 토큰

### 2-1. 색 (semantic 우선)

| 묶음 | 토큰 (예) | 기본값 |
|---|---|---|
| 바탕 | `--seed-color-bg-layer-default` · `-layer-basement` · `-neutral-muted` · `-neutral-weak` · `-neutral-inverted` · `-overlay` | gray-00 · gray-200 · gray-100 · gray-200 · gray-900 · black-alpha-700 |
| 브랜드 바탕 | `--seed-color-bg-brand-solid` · `-brand-weak` | **carrot(당근 주황)** 600 · 100 |
| 긍정(그린) | `--seed-color-bg-positive-solid` · `-positive-weak` | green-700 · green-100 |
| 글자 | `--seed-color-fg-neutral` · `-neutral-muted` · `-neutral-subtle` · `-neutral-inverted` · `-placeholder` · `-brand` · `-positive` | gray-1000 · gray-800 · gray-700 · gray-00 · gray-600 · carrot-600 · green-700 |
| 선 | `--seed-color-stroke-neutral-weak` · `-neutral-subtle` · `-neutral-muted` · `-neutral-solid` · `-focus-ring` | gray-400 · black-α200 · black-α300 · gray-800 · blue-600 |
| 팔레트 | `--seed-color-palette-{gray,green,blue,red,yellow,purple,carrot}-{100…1000}` · `static-white(-alpha-*)` · `static-black(-alpha-*)` | gray는 **차가운 회색** (`#f7f8f9` … `#1a1c20`) |

- 그린 팔레트: 100 `#edfaf6` · 300 `#b9e9d2` · 500 `#42c593` · 700 `#079171` · 800 `#00745f` · 900 `#075445` · 1000 `#0a2b24`.

### 2-2. 크기 · 간격 · 모양 · 움직임

| 토큰 | 범위 | 랜딩에서의 한계 |
|---|---|---|
| `--seed-dimension-x1` … `x16` | 4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 36 · 40 · 48 · 52 · 56 · 64px | 섹션 사이 여백(120~200px)이 없다 |
| `--seed-font-size-t1` … `t14` | 11 · 12 · 13 · 14 · 16 · 18 · 20 · 22 · 24 · 26 · 28 · 32 · 40 · 48px (+ `-static`) | 디스플레이 제목(64~160px)이 없다 |
| `--seed-line-height-t1` … `t14` | 15 … 60px | 디스플레이 행간 없음 |
| `--seed-font-weight-{regular,medium,bold}` | 400 · 500 · 700 | 세리프 디스플레이 굵기는 별도 |
| `--seed-radius-r1` … `r6` | 4 · 8 · 12 · 16 · 20 · 24px | 충분 |
| `--seed-shadow-s1` … `s3` | 1 · 2 · 4px 그림자 | 충분 (고급 화면은 그림자를 거의 안 씀) |
| `--seed-duration-d1` … `d6` | 50ms … 300ms | 등장 연출(600ms~1.2s)이 없다 |
| `--seed-timing-function-{linear,easing,enter,exit,enter-expressive,exit-expressive}` | — | 충분 (`enter-expressive` 활용) |
| 글꼴 | SEED는 시스템 고딕 계열 | 영문 세리프 디스플레이가 없다 |

### 2-3. SEED의 웹 층 (2026-10-29 확인)

SEED는 앱 전용이 아니다. 설치본과 토큰 원본(`@seed-design/rootage-artifacts` 3.1.0)에서 확인한 웹용 장치:

| 장치 | 내용 |
|---|---|
| 브레이크포인트 | `@seed-design/css/breakpoints` — base 0 · **sm 480 · md 768 · lg 1280 · xl 1440** (`mediaQueries` 제공) |
| 반응형 속성 | `Box` 계열 `--seed-box-*-{sm,md,lg,xl}` (padding · margin · gap · display · width · flex-direction …) · `useBreakpoint` · `useBreakpointValue` · `BreakpointProvider` |
| 반응형 컴포넌트 | `ResponsiveDialog` · `ResponsiveSidePanel` · `ResponsivePair` · `SideNavigation` · `Grid` |
| 웹 타이포 | 토큰 원본 설명: **t11 ~ t14(28 · 32 · 40 · 48px)는 「sm 이상에서만 쓰기를 권장」** — 이것이 SEED의 웹 큰 글자 층이다. 그 위(디스플레이)는 없다 |
| 간격 | 최대 x16 = 64px. 웹 전용 큰 간격은 없다 |

→ **결론:** 브레이크포인트 · 반응형 속성은 SEED 것을 그대로 쓴다. 웹 큰 글자는 t11~t14까지 SEED, 그 위의 디스플레이 · 구간 여백 · 연출 시간만 랜딩 웹 토큰 예외로 더한다 (아래 3장). 미디어 쿼리 값은 SEED 브레이크포인트를 따른다 — 따로 정하지 않는다.

## 3. 랜딩에서 본 빈자리 (W4 토큰 예외 후보 — 승인 전)

SEED는 모바일 앱 UI 시스템이다. 랜딩의 큰 글자 · 넓은 여백 · 스크롤 연출 · 3D에는 스케일이 모자란다. 아래는 **후보**이고, W4에서 승인된 것만 `app/src/styles/` 한 곳에 정의한다 (값의 근거와 가장 가까운 SEED 값을 함께 적는다). 새 변수 이름은 W4에서 정한다.

| # | 빈자리 | 제안 방향 | 근거 |
|---|---|---|---|
| L1 | 브랜드 색 | 서비스와 같이 SEED 브랜드 변수 값만 숲 초록으로 덮어쓴다 (`book/src/styles/brand.css` 방식) | PRD 9장 숲 초록 #2E5E4E · 서비스와 같은 색 |
| L2 | 카카오 버튼 고정색 | 컨테이너 · 심볼 · 레이블 고정색 (서비스 design-rules 4절 예외와 같음) | 카카오 버튼 가이드 |
| L3 | 책등 팔레트 6색 | 서비스 `--op-spine-1~6` 과 같은 값 | 일러스트 · 3D 책 색 · 머리 띠 진행 표시 |
| L4 | 종이색 바탕 · 어두운 구간 바탕 | 종이색 #F7F3EC 와 그 단계 · ① 구간 어두운 바탕 | PRD 9장 「따뜻한 종이색 배경」 · SEED 바탕은 흰색 계열 |
| L5 | 디스플레이 글자 크기 | 히어로 · 구간 제목용 큰 글자 (모바일은 화면 폭 비례) | SEED 최대 48px(t14)의 연장 |
| L6 | 구간 여백 | 구간 사이 큰 여백 | SEED 최대 64px(x16)의 연장 |
| L7 | 연출 시간 | 등장 연출용 긴 시간 (곡선은 SEED `enter-expressive`) · 스크롤에 묶인 진행은 토큰 대상 아님 | SEED 최대 300ms(d6)의 연장 |
| L8 | 쌓임 층 | 머리 띠 · 떠 있는 시작 버튼 · 3D 캔버스 층 | 고정 요소가 여럿 |
| L9 | 3D 재질 · 빛 | three.js 재질 색 · 빛 세기 (책등 팔레트 L3에서 가져옴) | 코드 안 색이라 CSS 토큰 밖 |

## 개정 이력

| 날짜 | 무엇 |
|---|---|
| 2026-10-29 | 생성 (OPK app 설치본 3.1.0) |
| 2026-11-18 | 0장 추가 — 이 폴더 설치본 2.6.1 · 2.9.2 컴포넌트 · 토큰 실측 |
| 2026-11-18 | Bookself 랜딩 기준 개정 — 3장 OPK 예외(E1~E10)를 랜딩 후보(L1~L9)로 교체 · 다음 W3에서 설치본으로 다시 만들 것 표시 (각성 님 「현재 폴더의 문서들을 우리 서비스에 맞게 재수정」) |
