import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { useScrollProgress } from "../../../lib/motion";
import styles from "./SheetCover.module.css";

type Tone = "paper" | "paper-deep" | "night";
type Props = {
  /** 앞 장의 마지막 화면 — 제자리에 머물고 투명도만 1 → 0.6 (밤 위를 덮을 땐 0.4) */
  under: ReactNode;
  underTone: Tone;
  tone: Tone;
  children: ReactNode;
  /** 판 아래 모서리도 둥글게 (④ → 닫는 장 「판 걷힘」) */
  roundBottom?: boolean;
};

const dark = (t: Tone) => (t === "night" ? { "data-seed-color-mode": "dark-only" } : {});

/**
 * 장 경계 판 덮기 — 다음 장이 위 모서리 r6 판으로 아래에서 올라와 앞 장 마지막 화면을 덮는다. 회전 0 · 그림자 없음 (W2 v2 C10′ · ref:grail-09)
 * 판 시작점 = 앞 화면 **내용 높이를 잰 값** + x8 (W9 r2 #2 · 가이드 4-1 「판은 내용 바로 아래에서」).
 * 폭마다 고정 svh(lead)를 두지 않는다 — 글꼴 · 줄바꿈 · 그림 비율이 바뀌어도 ResizeObserver 가 다시 잰다. 재기 전(첫 그림)은 100svh.
 */
export function SheetCover({ under, underTone, tone, children, roundBottom }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  useScrollProgress(wrap, "pin");

  useEffect(() => {
    const w = wrap.current;
    const p = pin.current;
    if (!w || !p) return;
    // 내용 높이 = 앞 화면 안 맨 아래 내용(자식의 자식)의 바닥 − 앞 화면 위 (min-height · 아래 패딩 같은 빈 상자는 빼고 잼)
    const measure = () => {
      const top = p.getBoundingClientRect().top;
      let bottom = top;
      for (const box of Array.from(p.children)) {
        const kids = box.children.length ? Array.from(box.children) : [box];
        for (const k of kids) {
          const r = k.getBoundingClientRect();
          if (r.height > 0) bottom = Math.max(bottom, r.bottom);
        }
      }
      const h = Math.ceil(bottom - top);
      if (h > 0) w.style.setProperty("--lead", `calc(${h}px + var(--seed-dimension-x8))`);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    for (const box of Array.from(p.children)) {
      ro.observe(box);
      for (const k of Array.from(box.children)) ro.observe(k);
    }
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div ref={wrap} className={styles.wrap} data-tone={underTone} style={{ "--fade": underTone === "night" ? 0.6 : 0.4 } as CSSProperties} {...dark(underTone)}>
        <div ref={pin} className={styles.pin}>
          {under}
        </div>
      </div>
      <div className={styles.sheet} data-tone={tone} data-round-bottom={roundBottom || undefined} {...dark(tone)}>
        {children}
      </div>
    </>
  );
}
