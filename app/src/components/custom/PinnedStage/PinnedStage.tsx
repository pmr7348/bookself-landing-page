import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { subscribe } from "../../../lib/motion";
import styles from "./PinnedStage.module.css";

type Props = {
  count: number;
  /** 장면 칸 높이 변수 (E6) — 예: "--bl-scene-phone" */
  sceneHeight: string;
  /** 특정 장면만 다른 높이 (③-4 피크 · E6′) */
  sceneHeightAt?: Record<number, string>;
  /** 장면 칸 id (해시 이동 대상) */
  ids?: (string | undefined)[];
  onActive?: (i: number) => void;
  /** active: 지금 장면 · fixed: 무대가 풀렸는지(짧은 화면 — 장면을 차례로 쌓아 보인다) */
  children: (active: number, unpinned: boolean) => ReactNode;
  tone?: "paper" | "paper-deep" | "night";
  label?: string;
  /** 무대를 푸는 조건(미디어 쿼리) — 기본 화면 높이 < 600 · 시안 B ③ 은 모바일 740 · 데스크톱 716 (B 4-5) */
  unpinQuery?: string;
};

/**
 * 고정 무대 — sticky 무대 하나 + 장면 칸(스크롤 거리). 화면 가운데 선이 지나는 칸이 지금 장면(끝 여분 · 그 아래 = 마지막 장면).
 * 장면 교체는 칸 경계를 지날 때 한 번 재생(스크롤에 묶어 문지르지 않음). 스크롤 속도 · 방향을 바꾸지 않는다.
 * 화면 높이 < 600 이면 무대를 풀고 장면을 차례로 쌓는다 (W2 2장 · 명세 3장).
 */
export function PinnedStage({ count, sceneHeight, sceneHeightAt, ids, onActive, children, tone = "paper", label, unpinQuery = "(max-height: 599px)" }: Props) {
  const [active, setActive] = useState(0);
  const [unpinned, setUnpinned] = useState(() => typeof window !== "undefined" && window.matchMedia(unpinQuery).matches);
  const cells = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const m = window.matchMedia(unpinQuery);
    const on = () => setUnpinned(m.matches);
    m.addEventListener("change", on);
    on();
    return () => m.removeEventListener("change", on);
  }, [unpinQuery]);

  // 지금 장면 = 화면 가운데 선이 지나는 칸 — 스크롤 위치로 계산(관찰자 대신 · W9 r2 #1).
  // 한 번에 칸을 건너뛰는 스크롤(Space · PageDown ≈ 0.9화면)에서도 「건너뛴 칸」이 없다: 가운데 선이 끝 여분(꼬리) · 무대 아래에 있어도 마지막 장면, 첫 칸 위면 첫 장면.
  const last = useRef(-1);
  useEffect(() => {
    const root = cells.current;
    if (!root || unpinned) return;
    last.current = -1;
    const list = Array.from(root.querySelectorAll<HTMLElement>("[data-i]"));
    return subscribe(() => {
      const mid = window.innerHeight / 2;
      let i = 0;
      for (let k = 0; k < list.length; k++) {
        if (list[k].getBoundingClientRect().top <= mid) i = k;
        else break;
      }
      if (i === last.current) return;
      last.current = i;
      setActive(i);
      onActive?.(i);
    });
  }, [unpinned, onActive, count]);

  return (
    <div className={styles.root} data-tone={tone} data-unpinned={unpinned || undefined} style={{ "--scene-h": `var(${sceneHeight})` } as CSSProperties} aria-label={label} role={label ? "group" : undefined}>
      <div className={styles.stage}>{children(active, unpinned)}</div>
      {!unpinned && (
        <div ref={cells} className={styles.cells} aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <div key={i} className={styles.cell} data-i={i} id={ids?.[i]} style={sceneHeightAt?.[i] ? ({ "--scene-h": `var(${sceneHeightAt[i]})` } as CSSProperties) : undefined} />
          ))}
          {/* 끝 여분 — 마지막 장면이 머무는 자리 (가운데 선이 여기 있으면 마지막 장면) */}
          <div className={styles.tail} data-tail="" />
        </div>
      )}
    </div>
  );
}
