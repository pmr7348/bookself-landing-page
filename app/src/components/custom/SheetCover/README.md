# SheetCover

- **무엇:** 장 경계 판 덮기 — 앞 장 마지막 화면은 제자리(투명도 1 → 0.6), 다음 장이 위 모서리 r6 판으로 올라와 덮음 · 회전 0 · 그림자 없음 (ref:grail-09)
- **왜 SEED로 안 됐나:** SEED에 스크롤 레이아웃 부품 없음 (`Layout` · `Box`는 정적 배치)
- **쓴 SEED 부품:** —
- **쓴 토큰:** r6 · bg-brand-solid · 예외 E4 · 스크롤 진행(--p)
- **props:** `under` · `underTone` · `tone` · `children`
- **상태:** 스크롤 진행 · 움직임 줄이기(투명도 변화 없음)
- **쓰는 곳:** Landing (① → ② · ③ → ④)
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** tone night(다크 하위 트리) · 밤 위를 덮을 때 앞 화면 1 → 0.4 · roundBottom(판 걷힘)
- **W9 r2 #2 (2026-11-20):** `lead` · `leadNarrow`(고정 svh) 삭제 → 앞 화면 내용 높이를 ResizeObserver 로 재어 판 시작점 = 내용 바닥 + x8 (`--lead` px). 폭 · 글꼴이 바뀌어도 판이 내용 바로 아래에서 올라옴
