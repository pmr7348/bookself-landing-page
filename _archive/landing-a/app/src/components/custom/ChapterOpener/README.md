# ChapterOpener

- **무엇:** 큰 글자 장면 — 장을 여는 큰 문장(뜻 단위 줄) · 들어올 때 한 번 줄마다 올라옴 (ref:grail-01)
- **왜 SEED로 안 됐나:** SEED `Text` 가장 큰 글자 t14 = 48px · 디스플레이 크기가 없음 → 예외 E5
- **쓴 SEED 부품:** —
- **쓴 토큰:** x12 · x4 · t5 Bold · t6 · fg-brand · fg-neutral(-muted) · static-white(-alpha-800) · d6 enter · d2 · 예외 E5 · E6
- **props:** `lines` · `as?` · `size?: display-1 | display-2` · `tone?` · `kicker?` · `after?` · `id?` · `strong?` · `full?`
- **상태:** 들어오기 전(투명) · 들어온 뒤 · 움직임 줄이기(정지)
- **쓰는 곳:** Problem(끝 장면) · Persona · Solution(여는 장면 · 차별점) · Value
- **근거:** W4 승인 매칭표 (_workspace/drafts/w4-proposal-landing-20261118.md) · 시각 명세 Docs/visual-spec/landing.md 3장
- **2판 (2026-11-18 · W4 v2):** 명조(E12) · 폭 맞춤 크기(E5′ · em · step xl/l/m) · wideJoin(1024+ 줄 합치기) · 왼쪽 정렬 기본
