import { useRef } from "react";
import { useInView } from "../../../lib/motion";
import styles from "./AnimIllust.module.css";
import problem1 from "../../../assets/anim/problem-1.svg?raw";
import problem2 from "../../../assets/anim/problem-2.svg?raw";
import problem3 from "../../../assets/anim/problem-3-scattered.svg?raw"; // r3 LS-04 — 흩어진 메모 · 표 · 사진 조각 (원본 assets/2d-claude/landing-b/)
import persona1 from "../../../assets/anim/persona-1.svg?raw";
import persona2 from "../../../assets/anim/persona-2.svg?raw";
import persona3 from "../../../assets/anim/persona-3.svg?raw";

const ART = { "problem-1": problem1, "problem-2": problem2, "problem-3": problem3, "persona-1": persona1, "persona-2": persona2, "persona-3": persona3 } as const;
export type ArtName = keyof typeof ART;

/**
 * 움직이는 2D 그림 — SVG 를 페이지 안에 넣고, 화면에 35% 들어올 때 한 번 부분마다 움직인다
 * (translate · scale · opacity 만 · 반복 없음 · 움직임 줄이기 = 완성된 모습) — 각성 님 2026-11-18 「스크롤로 보일 때마다 2D 그래픽 모션」
 * 그림 안 묶음 이름(class)은 assets/2d-claude/landing/anim/*.svg 와 맞춘다.
 */
export function AnimIllust({ name, alt, className }: { name: ArtName; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { threshold: 0.35, once: true });
  return (
    <div
      ref={ref}
      className={`${styles.root} ${className ?? ""}`}
      data-art={name}
      data-play={play || undefined}
      role="img"
      aria-label={alt}
      dangerouslySetInnerHTML={{ __html: ART[name] }}
    />
  );
}
