import { useCallback, useEffect, useState } from "react";
import { COMMON } from "../../data/landing";
import type { OwnTab } from "../../data/landing";
import { SheetCover } from "../../components/custom/SheetCover";
import {
  scrollToId,
  useAfterFirstPaint,
  useReducedMotion,
} from "../../lib/motion";
import { Hero } from "./Hero";
import { Problem, ProblemEnd } from "./Problem";
import { Persona } from "./Persona";
import { Solution, SolutionEnd } from "./Solution";
import { Value } from "./Value";
import { Closing } from "./Closing";
import { PageFooter } from "./PageFooter";
import { ScrollTop } from "./ScrollTop";
import s from "./landing.module.css";

/** 랜딩 한 페이지 (2판) — 밤 프롤로그(3D) → 종이 ① → 진한 종이 ② → 밤 ③ → 종이 ④ → 밤 닫는 장 · 바닥글 (W2 v2 2-2 · grail 컨셉 구성) */
export function Landing() {
  const reduced = useReducedMotion();
  const rest = useAfterFirstPaint(); // 히어로 먼저 · 아래 구간은 다음 순간에
  const [ownTab, setOwnTab] = useState<OwnTab>("own");

  // 페르소나 → 솔루션 장면 (해시로 — 공유될 수 있고 뒤로 가기로 돌아옴 · W2 4장)
  const goSolution = useCallback(
    (target: string) => {
      const map: Record<string, { cell: string; tab?: OwnTab }> = {
        "solution-1": { cell: "solution-1" },
        "solution-3-borrowed": { cell: "solution-3-tabs", tab: "borrowed" },
        "solution-3-wish": { cell: "solution-3-tabs", tab: "wish" },
      };
      const hit = map[target];
      if (!hit) return;
      if (hit.tab) setOwnTab(hit.tab);
      history.pushState(null, "", `#${target}`);
      if (document.getElementById(hit.cell)) scrollToId(hit.cell, reduced);
      else
        scrollToId(`step-title-${hit.cell === "solution-1" ? 0 : 2}`, reduced);
      const focusTitle = () =>
        document
          .getElementById(`step-title-${hit.cell === "solution-1" ? 0 : 2}`)
          ?.focus({ preventScroll: true });
      if (reduced) focusTitle();
      else if ("onscrollend" in document.documentElement)
        addEventListener("scrollend", focusTitle, { once: true });
      else setTimeout(focusTitle, 1200);
    },
    [reduced],
  );

  // 해시로 바로 들어온 경우
  useEffect(() => {
    if (!rest) return;
    const h = location.hash.slice(1);
    if (h.startsWith("solution-")) window.setTimeout(() => goSolution(h), 300);
    else if (h && document.getElementById(h)) window.setTimeout(() => scrollToId(h, true), 100); // 묶음을 따로 받아 브라우저 기본 이동이 빠짐
  }, [goSolution, rest]);

  return (
    <>
      <a className={s.skip} href="#hero-title">
        {COMMON.skip}
      </a>
      <main>
        <Hero />
        {rest && (
          <>
            <Problem />
            <SheetCover
              underTone="paper"
              tone="paper-deep"
              under={<ProblemEnd />}
              lead={74}
              roundBottom
            >
              <Persona onGo={goSolution} />
            </SheetCover>
            <Solution ownTab={ownTab} onOwnTab={setOwnTab} />
            <SheetCover
              underTone="night"
              tone="paper"
              under={<SolutionEnd />}
              roundBottom
              lead={42}
              leadNarrow={46}
            >
              <Value />
            </SheetCover>
            <Closing />
          </>
        )}
      </main>
      {rest && <PageFooter />}
      {rest && <ScrollTop hideOnDown />}
    </>
  );
}
