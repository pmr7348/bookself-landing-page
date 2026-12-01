# 시안 A (/) 보관 — 2026-11-19

각성 님이 시안 B 「한 권의 책」을 최종안으로 고르고 「시안 A 관련 내용은 리셋 · 혼동 방지」를 요청해 지우지 않고 이곳으로 옮겼다 (git 이 없어 삭제는 되돌릴 수 없음). 앱 빌드 · 하네스 작업 대상이 아니다.

| 옮긴 것 | 원래 위치 |
|---|---|
| 화면 코드 (Hero · Problem · Persona · Solution · Value · Closing · PageFooter · parts · landing.module.css · 원본 ScrollTop · IntroVideo) | `app/src/screens/landing/` |
| A 전용 부품 ChapterOpener · ThoughtBubble · PatternTile | `app/src/components/custom/` |
| 시각 명세 | `Docs/visual-spec/landing.md` |
| 초안 · W4 제안 (1 ~ 3회차) | `_workspace/drafts/` |
| 검수 (1 ~ 3회차) | `_workspace/reviews/` |
| 확정본 · 캡처 | `_workspace/outputs/landing/` |

B 로 가져간 것: 문구 데이터 `app/src/data/landing.ts`(B 가 함께 씀 · 그대로 둠) · 맨 위로 · 소개 영상(`app/src/screens/landing-b/` 로 복사 · 스타일은 `media.module.css`) · 3장 소유 탭 직접 누르기(B 다듬기 r2 에서 다시 구현 예정).
남겨 둔 것: 공용 부품(Stage3D 의 hero 장면 포함) · `public/assets/` 그림 파일 · `tokens-ext.css` 의 A 토큰 — 화면에 나오지 않아 혼동이 없고, 지우려면 쓰임새를 하나씩 확인해야 해서 다음 정리 때 본다.
