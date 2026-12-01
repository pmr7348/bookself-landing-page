import { useRef, type CSSProperties, type ReactNode } from "react";
import { useInView } from "../../../lib/motion";
import styles from "./ChapterOpener.module.css";

type Props = {
  lines: readonly string[];
  as?: "h1" | "h2" | "p";
  /** 3판 글자 크기 — hero t13 → t14 · chapter t11 → t12 → t13 · statement t8 → t9 → t12 (명세 3판 · W2 v3 C-3) */
  size?: "hero" | "chapter" | "statement";
  /** 1024+ 에서 앞 줄에 이어 붙일 줄 번호 (차별점 4줄 → 2줄) */
  wideJoin?: number[];
  align?: "start" | "center" | "wide-center";
  kicker?: ReactNode;
  after?: ReactNode;
  id?: string;
  /** 굵게 할 낱말 (나머지는 보통 굵기) — 차별점 */
  strong?: readonly string[];
  /** 강조색으로 칠할 줄 번호 */
  accentLine?: number;
  shown?: boolean;
  className?: string;
};

/** 큰 문장 (3판) — 명조 · SEED 글자 단계 · 뜻 단위 줄 · 들어올 때 한 번 줄마다 드러남 (V4) */
export function ChapterOpener({ lines, as: Tag = "h2", size = "chapter", wideJoin, align = "start", kicker, after, id, strong, accentLine, shown: shownProp, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const shown = shownProp ?? seen;
  let k = 0;
  const render = (line: string) => {
    if (!strong) return line;
    const hit = strong.find((s) => line.includes(s));
    if (!hit) return <span className={styles.light}>{line}</span>;
    const [a, b] = line.split(hit);
    return (
      <>
        {a && <span className={styles.light}>{a}</span>}
        <strong data-k={k++}>{hit}</strong>
        {b && <span className={styles.light}>{b}</span>}
      </>
    );
  };
  return (
    <div ref={ref} className={`${styles.root} ${className ?? ""}`} data-size={size} data-align={align} data-wide-join={wideJoin ? true : undefined} data-shown={shown || undefined}>
      {kicker && <p className={styles.kicker}>{kicker}</p>}
      <Tag className={styles.title} id={id} tabIndex={Tag === "h1" ? -1 : undefined}>
        {lines.map((l, i) => (
          <span key={i} className={styles.line} data-accent={i === accentLine || undefined} data-join={wideJoin?.includes(i) || undefined} style={{ "--i": i } as CSSProperties}>
            {render(l)}
            {i < lines.length - 1 ? " " : null}
          </span>
        ))}
      </Tag>
      {after && <div className={styles.after}>{after}</div>}
    </div>
  );
}
