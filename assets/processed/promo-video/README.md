# Bookself 소개 영상 — 랜딩 사본 (가공)

원본: `<SERVICE_ROOT>\promo-video\` (서비스 폴더 · 고치지 않음). 랜딩 문구와 맞추려고 자막만 바꿔 다시 렌더한 사본이다.

| 날짜 | 바꾼 것 | 이유 |
|---|---|---|
| 2026-11-19 | 자막 #4 「빌려준 책은 어디로?」 → 「빌렸던 책, 다 읽었나?」 | 랜딩 문제 2 개정(서비스에 없는 「빌려준 책」 삭제 · 각성 님 결정) — 문제 카드 속마음과 같은 문장 |
| 2026-11-19 | 자막 #13 「산 책 · 빌린 책 · 살 책까지」 → 「내 책 · 빌린 책 · 살 책까지」 | 서비스 소유 상태 이름 |

다시 만들기: `node 04-render/render.mjs --stills 9.5,40` (확인) → `node 04-render/render.mjs` (전체) → `05-output/bookself-intro-60s.mp4` 를 `app/public/assets/media/bookself-intro-60s-v2.mp4` 로 복사(이름에 판 번호 — 캐시 방지). 그림 · 음악은 원본과 같다(`02-assets/audio/soundtrack.wav` 그대로).
| 2026-11-19 | S2b 꼬리표 「빌려 간 친구: ?」 → 「읽은 기록: ?」 (남에게 빌려준 책 기록은 서비스에 없음) |
| 2026-12-01 | **r3 새 영상** — `01-plan/timeline.json`(시각 정본) · `02-assets/generate-svg-r3.mjs` → `svg-r3/` · `captures-r3/` · `04-render/make-audio-r3.mjs` → `soundtrack-r3.wav`(−14 LUFS) · `03-composition/index-r3.html` · `04-render/render-r3.mjs` → `05-output/bookself-intro-60s-r3.mp4` · `poster-r3.png` · `stills-r3/`. 자막 = W5 확정(V3-01 ~ 18) · 끝 고지 추가. `script.md` · `storyboard.md`를 r3로 새로 씀(옛 판은 `01-plan/_v2/`). v2 파일은 그대로 둠 | 설계 ux-plan-landing-b-r3-20261130 2장 · W4 승인 2026-12-01 |

다시 만들기 (r3): `node 02-assets/generate-svg-r3.mjs` → `node 04-render/make-audio-r3.mjs` → `node 04-render/render-r3.mjs --stills --guides`(확인) → `node 04-render/render-r3.mjs`(전체 · 약 10분).
