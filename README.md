# Bookself 랜딩 페이지

**책을 많이 가진 사람**에게 「내 책을 몰라서 생기는 불편」을 공감시키고, 바코드 스캔 한 번으로 그 불편을 끝낸다는 것을 보여 주는 **Bookself 서비스 소개 랜딩 페이지**예요.
컨셉은 「한 권의 책」 — 표지를 넘기면 차례가 나오고, 네 장(문제 · 사람 · 해결 · 가치)을 지나 마지막 장에서 시작해요.

- 배포: https://bookself-landing.vercel.app
- 구현: React 19 · TypeScript · Vite · [당근 SEED 디자인 시스템](https://github.com/daangn/seed-design) · three.js(마지막 장 3D 선반)
- 소개 영상: 60초 · 1080×1920 · HTML/CSS 장면을 프레임마다 렌더해 만든 영상

## 폴더

| 폴더 | 내용 |
|---|---|
| `app/` | 랜딩 구현 — `npm install` → `npm run dev` |
| `assets/` | 직접 만든 2D 그림(SVG) · 가공 스크립트 · 소개 영상 제작 소스(`processed/promo-video/`) |
| `Docs/` | 기획(PRD) · UX 가이드 · 문구 가이드 · 시각 명세 · 레퍼런스 분석 노트 |
| `harness/` · `.claude/` | AI 에이전트와 함께 작업한 순서(하네스)와 에이전트 · 스킬 정의 |
| `_workspace/` | 회차별 설계 점검 · 문구 초안 · 검수 기록 · 확인 캡처 |
| `_archive/` | 고르지 않은 시안 A 보관본 |

## 공개본에서 빠진 것

- **레퍼런스 화면 이미지** — 다른 사이트 · 앱의 화면 캡처는 저작권 · 이용 약관 때문에 올리지 않았어요. 분석 노트(`Docs/reference/*/notes.md`)는 남겨 두었고, 노트 속 이미지 링크는 열리지 않아요.
- **로컬 경로** — 작업 PC 경로는 자리표시로 바꿨어요. 스크립트를 다시 돌리려면 아래 값으로 바꿔 쓰세요.
  - `<PROJECT_ROOT>` — 이 저장소를 내려받은 폴더
  - `<SERVICE_ROOT>` — Bookself 서비스 앱 폴더(이 저장소에는 없어요)
- **비밀값** — 이 프로젝트는 서버 없는 정적 사이트라 API 키 · 토큰이 없어요. `.env` · 배포 연결 정보는 저장소에 올리지 않아요. 자동 배포를 붙일 때는 토큰을 코드에 넣지 말고 GitHub Secrets에 두세요.

## 그림 · 글꼴

- 2D 그림 · 영상 그래픽 · 음악은 이 저장소의 코드로 직접 만든 것이에요.
- 앱 화면은 Bookself 서비스의 **예시 화면**(모의 데이터)이에요. 책 제목 · 금액 · 한 줄 평 · 메모 글은 실제와 관계없어요.
- 글꼴: Pretendard · Hahmlet — SIL Open Font License(`app/public/assets/fonts/`).
