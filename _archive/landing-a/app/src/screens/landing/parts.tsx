import { useRef, type ElementType, type ReactNode } from "react";
import { useInView } from "../../lib/motion";
import s from "./landing.module.css";

/** 편집 라벨 (인라인 · W2 v2 C15) — 가는 선 위 왼쪽 라벨 + 오른쪽 번호 · 누를 수 없음 */
export function EditorialLabel({ label, no, hidden = true, as: Tag = "p" }: { label: ReactNode; no?: string; hidden?: boolean; as?: ElementType }) {
  return (
    <Tag className={s.edLabel} aria-hidden={hidden || undefined}>
      <span>{label}</span>
      {no && <span className={s.edNo}>{no}</span>}
    </Tag>
  );
}

/** 화면에 25% 들어올 때 한 번 드러나는 행 — 안쪽 요소는 [data-shown] 으로 움직인다 (M3 · 한 번만) */
export function RevealRow({ as: Tag = "li", className, children, ...rest }: { as?: ElementType; className?: string; children: ReactNode; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { threshold: 0.25, once: true });
  return (
    <Tag ref={ref} className={className} data-shown={shown || undefined} {...rest}>
      {children}
    </Tag>
  );
}
