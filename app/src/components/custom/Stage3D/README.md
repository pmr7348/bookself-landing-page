# Stage3D

- **무엇:** 3D 무대 — 같은 구도 2D 정지 그림 먼저 · 첫 화면 뒤 한가할 때 three.js 지연 불러오기 · 첫 프레임 뒤 교체(d6) · 필요할 때만 그림 · 화면 밖이면 멈춤
- **왜 SEED로 안 됐나:** SEED 범위 밖 (three.js)
- **쓴 SEED 부품:** —
- **쓴 토큰:** d6 easing · 예외 E7(long-2) · E9(3D 재질)
- **props:** `scene: hero | closing` · `still` · `stillAlt` · `trackId`
- **상태:** 정지 그림 · 3D · 안 불러옴(WebGL 없음 · 움직임 줄이기 · 데이터 절약) · 실패 → 정지 그림 그대로(문구 없음)
- **쓰는 곳:** Hero · Closing
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** 정지 그림 밤판 · object-fit cover · 3D 밤 조명 · 무늬 타일(T1 · T2)
- **시안 B (2026-11-19):** `vol01?` — 닫는 장에 표지와 같은 남색 「Vol.01」 하드커버가 마지막에 꽂힘(closingScene `vol01` 옵션 · 시안 A 는 그대로)
