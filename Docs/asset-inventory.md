# Bookself 랜딩 소스 현황 · 부족한 소스

> 판: 2판 (2026-11-18 · Bookself 랜딩 기준 개정)
> 기준: `Docs/prd/PRD.md` 4장(구간별 그림 · 화면) · 8장(일러스트 · 앱 화면 · 영상 출처)
> 역할: 무엇이 있고, 어디에 쓰고, 무엇이 모자라며, 모자란 것을 **누가 · 어떤 도구로** 만들지 정한다. 서비스 쪽 원본(`<SERVICE_ROOT>\`)은 고치지 않는다 — 필요한 것은 이 폴더 `app/public/` 또는 `assets/`로 복사 · 가공해서 쓴다.

---

## 1. 있는 것 (서비스 · 영상 폴더)

| 출처 | 양 · 형식 | 품질 판단 | 쓸 곳 (PRD) |
|---|---|---|---|
| `book/design/04-build/captures/*@mobile.png` | 서비스 화면 캡처 · 750×1624(375 기준 2배) PNG. 등록 · 검색 · 책 · 히스토리 · 로그인 등 상태별 | 선명 · 모의 데이터(책 제목 가상). **캡처는 서비스 쪽에서 다시 찍는 중일 수 있다** — 쓸 때 파일 시각 확인 | ③ 솔루션 4단계 휴대폰 목업 — `register--first-success` · `register--bulk-select` · `search--results` · `books--default` · `books--default--return-dialog` · `history--default` (4장 ③) · 보조: `register--default`(스캔 화면) · `books--wish-tab`(사고 싶은 책 · 정가 합계) |
| `book/promo-video/02-assets/svg/` | SVG 10 — 서점 책장 · 빨간 책 앞/책등 · 책 뒷면 바코드 · 책등 줄 · 달력 · 손 2 · 앱 아이콘 · 카카오 심볼 | 서비스 2D 언어 그대로 · 좋음 | ① 히어로 서점 책장(영상 S1) · 문제 카드 그림(같은 빨간 책 · 달력) · ③ 스캔 장면 바코드 · 파비콘 · 로고 |
| `book/public/assets/2d-claude/` | SVG 17 + 아이콘 14 — 첫 등록 · 빈 서재 · 히스토리 연 요약 · 로그인 히어로 · 온보딩 3 · 상태 그림 | 좋음 | ④ 가치 아이콘 후보 · 신뢰 정보 아이콘 · 상태 그림 |
| `book/promo-video/05-output/bookself-intro-60s.mp4` (원본 · 2026-11-19 같은 자막으로 교체) → 랜딩은 자막 고친 사본 `app/public/assets/media/bookself-intro-60s-v2.mp4` (2026-11-19) | 60초 · 1080×1920(세로) · 약 7.6MB | 좋음 · 자막 박힘 | ③ 끝 소개 영상 (4장 ③) |
| `book/promo-video/05-output/poster.png` · `stills/` | 포스터 1080×1920 · 스틸 16장 | 좋음 | 영상 포스터 · 공유 미리보기(og:image) 후보 |
| `book/promo-video/01-plan/script.md` | 자막 대본 16줄 | — | 문구 출처 (PRD 8장) |

## 2. 모자란 것

| # | 무엇 | 쓸 곳 | 만들 도구 · 폴더 | 상태 |
|---|---|---|---|---|
| A1 | 문제 카드 그림 3장 — 같은 빨간 책 두 권 + ×2 도장 · 점선 따라 날아가는 책 + 빈자리 · 넘어가는 달력 + 「?권」 (영상 S2와 같은 그림 · 같은 순서) | ① 문제 카드 (4장 ①) | Claude 2D · `assets/2d-claude/landing/` | 영상 SVG로 일부 조합 가능 · 나머지 새로 |
| A2 | 페르소나 그림 3장 — 사람 얼굴 대신 「책 상황」(400권 책장 · 도서관 책 더미와 반납일 · 흩어진 캡처와 합계) | ② 페르소나 카드 (4장 ② · 가상 인물 표시) | Claude 2D · `assets/2d-claude/landing/` | 새로 |
| A3 | 가치 그림 3개 — 돈 · 시간 · 기록 | ④ 가치 (4장 ④) | Claude 2D · `assets/2d-claude/landing/` | 서비스 일러스트로 대체 가능한지 W3에서 확인 |
| A4 | 3D 책 장면 — 떠 있는 책 · 빨간 책 「?」 · 선반에 꽂히는 세 권 | 히어로 · 마지막 CTA (2026-11-17 결정) | three.js 코드 · `app/src/three/` | 새로 (W6 명세 후) |
| A5 | 3D 대체 그림 (WebGL 없음 · 움직임 줄이기) | 히어로 · 마지막 CTA | Claude 2D (영상 SVG 조합) | 새로 |
| A6 | 공유 미리보기 이미지 1200×630 | og:image | 스크립트 가공(poster · 스틸) · `assets/processed/` | 새로 |
| A7 | 가벼운 앱 화면 (WebP 변환) | ③ 휴대폰 목업 — 첫 화면 2초 목표 (6장) | 스크립트 · `assets/processed/` | 새로 |

## 3. 권리 · 표시

- 앱 화면은 모의 데이터라 **「예시 화면」** 으로 알 수 있게 한다.
- 영상 · 일러스트 · 캡처는 모두 자사(서비스 · 영상) 소스다. 외부 이미지 · 폰트는 쓰지 않는다 (서체 Pretendard — 패키지로 싣는다). 예외: 큰 문장 명조 **함렛(Hahmlet · OFL)** — npm `@fontsource/hahmlet`에서 받아 쓰는 글자만 잘라(서브셋) `assets/processed/fonts/` → `app/public/assets/fonts/`에 자체 호스팅. 외부 글꼴 서비스(CDN)는 쓰지 않는다 (PRD 9장 · W4 v2 2026-11-18).
- 레퍼런스 캡처(`Docs/reference/`)는 분석용이다. 화면에 넣지 않는다.


## 2회차 새 소스 (2026-11-18 · W4 v2)

| # | 파일 (assets/2d-claude/landing/) | 쓰는 곳 | 비고 |
|---|---|---|---|
| S1 | tiles/tile-concentric · spines · barcode · ribbon · calendar · shelf .svg (300×400) | 무늬 타일(PatternTile) · 3D 타일 텍스처 | 글자 없음 · 이음 무늬 아님 |
| S2 | problem-1/2/3-bleed.svg (640×400) | ① 문제 행 넘김판 | 넘김 쪽 18% 잘려도 뜻 남음 |
| S3 | persona-1/2/3-bleed.svg (600×400) | ② 사람 화면 | 오른쪽 위 휴대폰 자리 비움 |
| S4 | spine-fade.svg (1600×120) | ① 장 끝 | 종이(#f7f3ec) 위 전제 · 투명도 단계 |
| S5 · S6 | stage-hero-night.svg · stage-closing-night.svg | 3D 대체 · 움직임 줄이기 | object-fit cover 구도 |
| P1 | assets/processed/fonts/hahmlet-display-{ko,la}-{400,700}.woff2 | 큰 문장 명조 | app/scripts/subset-font.mjs 로 다시 만듦 · OFL |

| A1 | anim/problem-1 ~ 3.svg (기존 그림 · 묶음만 나눔) · anim/persona-1 ~ 3.svg (디테일 높여 새로 그림) · stage-hero-v3 · stage-closing-v3 | 움직이는 그림(AnimIllust) · 3D 대체 그림 | _gen/gen-anim.cjs · gen-v3.cjs |

생성 스크립트: assets/2d-claude/landing/_gen/gen.cjs (공개 폴더 복사: app/public/assets/illust/).

## 개정 이력

| 날짜 | 무엇 |
|---|---|
| 2026-10-29 | 1판 (OPK 소스 현황) |
| 2026-11-18 | 첫 구현 시안 삭제(각성 님 「이전 작업은 리셋」) — 시안 줄 제거 · A4 「새로」 |
| 2026-11-18 | 2판. Bookself 랜딩 기준으로 전면 개정 (각성 님 「현재 폴더의 문서들을 우리 서비스에 맞게 재수정」) |
| 2026-11-18 | landing 2회차 W4 v2: 명조 서브셋 예외 · 새 2D 소스 S1 ~ S6(무늬 타일 · 넘김판 · 책등 줄 · 밤 정지 그림) 예정 |
| 2026-11-19 | 시안 B 소스 57개(assets/2d-claude/landing-b/ · 앱 사본 app/public/assets/illust-b/ · 생성 _gen/gen-b.cjs) · 웹캠 창 캡처 register--webcam@1x/2x.webp(서비스 register--default@tablet-landscape 가공) · 시안 A persona-2 반납일 꼬리표 → 「다 읽으셨나요?」 카드(persona-2-v2.svg · 앱 사본 덮어씀) |
| 2026-11-19 | 본문 글꼴 「Pretendard Landing」 — Pretendard(OFL) 랜딩 글자 449자 묶음 73KB (`assets/processed/fonts/make-pretendard-landing.mjs` → `app/public/assets/fonts/pretendard-landing.woff2` · 라이선스 PRETENDARD-OFL.txt). 문구를 바꾸면 다시 실행 · 없는 글자는 조각 글꼴이 이어받음 (첫 화면 2초) |
| 2026-11-19 | 소개 영상 랜딩 사본 `assets/processed/promo-video/` — 원본(book/promo-video) 복사 후 자막 #4 · #13 만 고쳐 다시 렌더 → `app/public/assets/media/bookself-intro-60s-v2.mp4` 로 교체(옛 파일 삭제). 원본은 고치지 않음 |
| 2026-11-19 | 소개 영상 2차 — S2b 꼬리표 「빌려 간 친구: ?」 → 「읽은 기록: ?」 · concept.md 문제 줄 맞춤. 다시 렌더해 랜딩 `bookself-intro-60s-v2.mp4` · 서비스 원본 `book/promo-video/05-output/` 둘 다 교체(원본 수정은 각성 님 승인) |
| 2026-11-19 | 시안 B r2 소스 4종(W4 승인) — 종이 결 타일 `paper-grain.svg`(B-S12a) · `paper-grain-night.svg`(B-S12b) 새로 · `desk-stack.svg`(B-S10′ 접지 그림자 · 바닥선 = 그림 아래 끝) · `stage-closing-b.svg`(B-S11′ 맺음 끝 모습 2:1) 새 판 · `bookplate.svg`(T5 아래 점 3개 삭제). 생성 `_gen/gen-b-r2.cjs`(gen-b.cjs 끝에서 불러씀) · 앱 사본 `app/public/assets/illust-b/` 같은 이름 · 옛 판 백업 `assets/2d-claude/landing-b/_gen/old/` |
| 2026-11-19 | 시안 B r2 히어로 · 1장 끝 보강 소스(W4 승인) — `cover-cloth.svg`(B-S01′ 8 타일 · 대비 절반) · `endpaper.svg`(B-S03′ 96 타일 · 1.15:1) · `bookplate.svg`(B-S04′ 다시 그림 · 글은 DOM) 새 판 · `shelf-wide-faded(-m).svg` · `shelf-wide-recorded(-m).svg`(B-S13a/b 새로 · 가로 판 1080×288 + 360 판 328×176). desk-stack(B-S10′)은 7-2와 맞아 그대로. 생성 `_gen/gen-b-r2.cjs` · 앱 사본 `app/public/assets/illust-b/` · 옛 판 백업 `_gen/old/`(cover-cloth · endpaper · bookplate-t5) |
| 2026-11-19 | 장서인 「찍힌 도장」판 `stickers/st-1-seal-stamp.svg` (seal.svg 에서 흰 다이컷 · 반짝임만 뺌 · 장서표 도장 자리용) · Hahmlet 서브셋에 「차례」 추가(app/scripts/subset-font.mjs) |
| 2026-12-01 | 시안 B r3 앱 화면 소스(W4 승인 2026-12-01) — 서비스 11-30 캡처로 가공 화면 14장(`app/public/assets/screens/` · 새 이름 `register--already-registered` · `books--book-manage`(← `books--grid--book-manage-sheet`) · `books--default--return-record-step-filled` · `history--memos`) · 크롭 5(`value-money` · `value-time` · `value-record`(← history--memos) · 새 `zoom-oneliner` · `flow-return-record`) · 빌린 책 탭 직접 캡처 `assets/processed/captures/books--borrowed-tab@mobile.png`(11-30 빌드 · 2권) · 영상 캡처 `assets/processed/promo-video/02-assets/captures-r3/`(2x 14 · 3x 6 · 전체 길이 1). `process-assets.mjs` 는 서비스 캡처 먼저 · 기본 실행은 화면 · 크롭만(`--all` 일 때 영상 · 그림). 옛 판 백업 `assets/processed/captures/_old-20261118/` · `assets/processed/_old-screens-20261118/`. 목록 · 좌표 `_workspace/drafts/r3-sources-20261201.md` |
| 2026-12-01 | W9 r3 1차 반영 — 13행 「살 책」→「사고 싶은 책」(A38) · 표지 채운 캡처 `assets/processed/captures/covers-filled/`(books--default · history--memos · history--memo-search-results — 서비스 원본과 다름 · 모의 데이터) · 랜딩 모의 표지 4장 `assets/2d-claude/landing-b/covers/`(city-dawn · folded-map · underline-afternoon · paused-sentences · `_make-covers.mjs`) · `zoom-oneliner` 3x 원본에서 글 묶음만 다시 자름 · OG 장식 원 판 안으로(`process-assets.mjs --og`) · 문제 1 · 3 그림 기울기 ±3°. 옛 판 백업 `assets/processed/_old-screens-20261201-w9/` · `captures-r3/_old-20261201-nocover/` |
