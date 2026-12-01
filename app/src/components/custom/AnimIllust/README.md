# AnimIllust

- **무엇:** 움직이는 2D 그림 — SVG 를 페이지 안에 넣고(inline), 화면에 35% 들어올 때 한 번 묶음(class)마다 움직임 (translate · scale · opacity · 회전 없음 · 반복 없음 · 움직임 줄이기 = 완성된 모습)
- **왜 SEED로 안 됐나:** SEED 에 그림 안 부분을 움직이는 부품 없음 (`ImageFrame` 은 `<img>` 한 장)
- **쓴 SEED 토큰:** duration d1 ~ d6 · timing enter · enter-expressive · dimension x2 ~ x16 · 예외 E7(long-1 · long-2)
- **props:** `name`(problem-1 ~ 3 · persona-1 ~ 3) · `alt` · `className`
- **소스:** assets/2d-claude/landing/anim/*.svg (생성 _gen/gen-anim.cjs) → app/src/assets/anim/ (`?raw`)
- **쓰는 곳:** Problem(문제 그림 3) · Persona(사람 그림 3)
- **근거:** 각성 님 2026-11-18 「스크롤로 보일 때마다 2D 그래픽 모션」 · 「썸네일 그래픽 디테일」
- **r3 (2026-12-01):** 문제 3 그림 교체 — `problem-3-scattered.svg`(원본 `assets/2d-claude/landing-b/`) · 가운데 「?」 + 흩어진 메모 · 표 · 사진 조각 5 · 묶음 `memo-1` · `sheet` · `memo-2` · `photo-1` · `photo-2` · `q` · 움직임 `burst`(가운데에서 사방으로 · long-1 · d1 간격) → 「?」 pop. 옛 달력 그림(`problem-3.svg`)은 앱에서 뺌(원본은 `assets/2d-claude/landing/anim/`에 그대로).
