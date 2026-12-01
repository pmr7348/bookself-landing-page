import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
// SEED CSS — 전체(all.css 약 480KB) 대신 기본 토큰 + 실제로 쓰는 부품 레시피만 (첫 화면 2초 · 2026-11-19)
// 새 SEED 부품을 쓰면 그 레시피 CSS 를 여기 한 줄 더한다.
import "@seed-design/css/base.css";
import "@seed-design/css/recipes/accordion.css";
import "@seed-design/css/recipes/action-button.css";
import "@seed-design/css/recipes/chip-tabs.css";
import "@seed-design/css/recipes/footer.css";
import "@seed-design/css/recipes/progress-circle.css";
import "./styles/tokens-ext.css";
import "./styles/base.css";

// 랜딩 = 시안 B 「한 권의 책」 (각성 님 선택 2026-11-19 · 시안 A 는 _archive/landing-a/ 로 보관). 옛 주소 /b 도 같은 화면.
// 받는 동안은 body 밤 바탕 · 빌드 때 head 에서 이 묶음을 미리 받음(vite.config.ts)
const LandingB = lazy(() => import("./screens/landing-b/LandingB").then((m) => ({ default: m.LandingB })));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Suspense fallback={null}>
      <LandingB />
    </Suspense>
  </StrictMode>,
);
