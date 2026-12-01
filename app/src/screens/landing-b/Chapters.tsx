import { useEffect } from "react";
import { B_CLOSING } from "../../data/landing-b";
import { SheetCover } from "../../components/custom/SheetCover";
import { scrollToId } from "../../lib/motion";
import { ScrollTop } from "./ScrollTop";
import { ProblemB, ProblemEndB } from "./ProblemB";
import { PersonaB } from "./PersonaB";
import { SolutionB, DifferenceB } from "./SolutionB";
import { ValueB } from "./ValueB";
import { ClosingB, Colophon } from "./ClosingB";

/**
 * 표지 아래 1 ~ 4장 · 맺음 · 판권면 — 따로 묶음(첫 화면 뒤에 받음 · 첫 화면 2초 · r2 2026-11-20).
 * 해시로 바로 들어온 경우(/#ch-3 등)는 이 묶음이 그려진 뒤에 그 장으로 옮김 · 초점은 그 장 제목.
 */
export default function Chapters({ onGo }: { onGo: (target: string) => void }) {
  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    const t = window.setTimeout(() => {
      if (h.startsWith("solution-")) return onGo(h);
      if (!document.getElementById(h)) return;
      scrollToId(h, true);
      document.getElementById(`${h}-title`)?.focus({ preventScroll: true });
    }, 100);
    return () => clearTimeout(t);
  }, [onGo]);

  return (
    <>
      <main>
        <ProblemB />
        <SheetCover underTone="paper" tone="paper-deep" under={<ProblemEndB />} roundBottom>
          <PersonaB onGo={onGo} />
        </SheetCover>
        <SolutionB />
        <SheetCover underTone="night" tone="paper" under={<DifferenceB />} roundBottom>
          <ValueB />
        </SheetCover>
        <ClosingB />
      </main>
      <Colophon />
      <ScrollTop hideOnDown label={B_CLOSING.toCover} />
    </>
  );
}
