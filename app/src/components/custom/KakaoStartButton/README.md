# KakaoStartButton

- **무엇:** 카카오 시작 버튼 — 서비스 주소로 같은 탭 이동. 크기 large(히어로 · 닫는 장) · floating(떠 있는 버튼 안)
- **왜 SEED로 안 됐나:** SEED `ActionButton` variant 7개(brandSolid · neutralSolid · neutralWeak · criticalSolid · brandOutline · neutralOutline · ghost)에 카카오 고정색 · 왼쪽 심볼 배치가 없음 (서비스도 같은 이유로 Custom)
- **쓴 SEED 부품:** `ProgressCircle`(이동 중)
- **쓴 토큰:** x13 · x12 · x5 · x2 · x4_5 · r3 · t6 Bold · pressed-scale · color-transition · static-black-alpha-50/100 · shadow-s2 · stroke-neutral-subtle · 예외 E2
- **props:** `size: "large" | "floating"` · `where` · `tabIndex?` · `linkRef?`
- **상태:** 기본 · 호버(검정 알파 덧칠) · 눌림(scale .98) · 포커스(두 겹 링) · 진행 중(0.4초 뒤 심볼 → ProgressCircle · aria-busy · 다시 누름 무시 · pageshow 에서 풀림) · 비활성 없음(늘 링크)
- **쓰는 곳:** Hero · Closing · ChapterMark(작은 크기 · 3판)
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** 포커스 바깥 띠 = --bl-ring-gap(밤에서 밤색)
