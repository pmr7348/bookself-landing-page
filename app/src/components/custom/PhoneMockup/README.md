# PhoneMockup

- **무엇:** 휴대폰 틀 하나 · 화면 375:812 · 여러 화면 중 active 만 보임(틀은 그대로 화면만 교체) · 「예시 화면」 배지는 틀 바깥 아래. 크기 full · half(위 55%) · thumb
- **왜 SEED로 안 됐나:** SEED `ImageFrame` · `AspectRatio` · `Badge`로 비율 · 배지는 조합되지만 기기 틀(두께 · 바깥/안 모서리)이 없음 — 틀만 얇게 더함
- **쓴 SEED 부품:** `Badge`(neutral · weak)
- **쓴 토큰:** gray-1000 · r6 · r4 · r3 · shadow-s3 · x2 · x12 · stroke-neutral-subtle · d3 exit · d5 enter · 예외 E4
- **props:** `size?` · `screens[]` · `active?` · `overlay?` · `showExample?` · `eager?`
- **상태:** 화면 교체(옛 화면 투명도 → 새 화면 아래 x2 에서) · 이미지 지연 불러오기(지금 · 다음 장면만 먼저) · 움직임 줄이기(투명도만)
- **쓰는 곳:** Persona(thumb) · Solution(full) · Value(half)
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** 크기 full / tilt / half · 정지 기울기(E15) · 「예시 화면」 틀 위 오른쪽 모서리 · 화면 shift(「봐야 할 자리」)
- **r3 (2026-12-01 · W4 r3 L2):** `float?` — 화면 상자(`screenBox`) 기준으로 화면 밖까지 나올 수 있는 겹(화면은 overflow 숨김 그대로). ③-2 돋보기 쪽지(화면 폭 × 1.08 · 화면 56%)에 씀. `overlay` 는 그대로 화면 안 겹(바코드 · 한 줄 평 강조 띠).
