import { Suspense, lazy, useCallback, useEffect } from "react";
import { COMMON } from "../../data/landing";
import { B_META } from "../../data/landing-b";
import { scrollToId, useAfterFirstPaint, useReducedMotion } from "../../lib/motion";
import { Cover } from "./Cover";
import s from "./b.module.css";

// 표지 아래 장들은 따로 묶음 — 첫 화면(표지)을 그린 뒤 받음 (r2 첫 화면 2초)
const Chapters = lazy(() => import("./Chapters"));

/**
 * 시안 B (/b) — 「Bookself를 한 권의 책으로 읽는다」 (W2 B · W4 B 승인 2026-11-18)
 * 표지(밤) → 면지 · 차례 → 1장(종이) → 2장(진한 종이 · 판 덮기) → 3장(밤) → 4장(종이 · 판 덮기) → 맺음(밤 · 판 걷힘) → 판권면
 */
export function LandingB() {
  const reduced = useReducedMotion();
  const rest = useAfterFirstPaint(); // 표지 먼저 · 아래 장은 다음 순간에

  useEffect(() => {
    document.title = B_META.title;
    document.documentElement.dataset.variant = "b";
  }, []);

  // 독자 카드 「n단계 · …」 · 해시 → ③ 그 장면 칸 (해시는 replaceState — 뒤로 가기에 쌓지 않음 · B 5장)
  const goSolution = useCallback(
    (target: string) => {
      history.replaceState(null, "", `#${target}`);
      scrollToId(target, reduced);
      // 칸 id 「solution-N…」 → N단계 제목에 초점 (r3 — solution-2-oneliner · -3-record · -4-memos 도 같은 규칙)
      const step = Math.max(0, Number(/^solution-(\d)/.exec(target)?.[1] ?? 1) - 1);
      const focus = () =>
        document
          .getElementById(`step-title-${step}`)
          ?.focus({ preventScroll: true });
      if (reduced)
        window.setTimeout(focus, 300); // 무대가 그 단계를 그린 뒤
      else if ("onscrollend" in document.documentElement) {
        // 누른 링크에 초점이 가며 생기는 짧은 스크롤도 scrollend 를 내므로(360 덱) — 그 단계 제목이 화면에 들어온 뒤의 scrollend 에서만 초점 (최대 4초)
        const t0 = performance.now();
        const onEnd = () => {
          const el = document.getElementById(`step-title-${step}`);
          const r = el?.getBoundingClientRect();
          const inView = !!r && r.bottom > 0 && r.top < innerHeight;
          if (!inView && performance.now() - t0 < 4000) return;
          removeEventListener("scrollend", onEnd);
          el?.focus({ preventScroll: true });
        };
        addEventListener("scrollend", onEnd);
      } else setTimeout(focus, 1200);
    },
    [reduced],
  );

  return (
    <div className={s.root}>
      <a className={s.skip} href="#ch-1-title">
        {COMMON.skip}
      </a>
      <Cover />
      {rest && (
        <Suspense fallback={null}>
          <Chapters onGo={goSolution} />
        </Suspense>
      )}
    </div>
  );
}
