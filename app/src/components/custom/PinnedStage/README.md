# PinnedStage

- **무엇:** 고정 무대 — sticky 무대 + 장면 칸(스크롤 거리) · 화면 가운데 선이 지나는 칸이 지금 장면 · 높이 < 600 이면 풀림(차례로 쌓음)
- **왜 SEED로 안 됐나:** SEED에 스크롤에 묶인 장면 교체 부품 없음
- **쓴 SEED 부품:** —
- **쓴 토큰:** x12 · 예외 E6(장면 칸 높이)
- **props:** `count` · `sceneHeight` · `ids?` · `onActive?` · `children(active, unpinned)` · `tone?` · `label?`
- **상태:** 고정 · 풀림 · 장면 교체는 칸 경계를 지날 때 한 번(스크롤 문지르기 없음)
- **쓰는 곳:** Problem · Persona · Solution · Value
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** ③에만 사용 · sceneHeightAt(③-4 피크 90svh) · tone night
- **시안 B (2026-11-18):** `unpinQuery?` — 무대를 푸는 조건(기본 `(max-height: 599px)`) · B ③ 펼친 책은 모바일 높이 740 · 데스크톱 716 미만에서 풂
- **W9 r2 #1 (2026-11-20):** 지금 장면 판정을 관찰자(IO) → 스크롤 위치 계산으로 — 가운데 선이 끝 여분(꼬리) · 무대 아래면 마지막 장면. Space · PageDown 으로 칸을 건너뛰어도 마지막 장면(③-4)이 빠지지 않음
