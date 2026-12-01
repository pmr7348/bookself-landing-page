import type { CSSProperties } from "react";
import styles from "./PatternTile.module.css";

/** S1 무늬 이름 — 파일은 /assets/illust/tiles/tile-<name>.svg */
export type TileName = string;

/**
 * 무늬 타일 — 둥근 사각 3:4 · 책에서 온 2D 무늬(S1) · 그림자 없음 · 장식(aria-hidden) · 정지 기울기 · 움직이지 않음 (W2 v2 C14 · ref:grail-27).
 * 자리(left · top · right · bottom · width)는 쓰는 곳이 className · style 로 준다 — 화면 가장자리에서 잘리게.
 */
export function PatternTile({ name, tilt = 0, className, style }: { name: TileName; tilt?: number; className?: string; style?: CSSProperties }) {
  return (
    <span className={`${styles.root} ${className ?? ""}`} style={{ "--tilt": `${tilt}deg`, ...style } as CSSProperties} aria-hidden="true">
      <img src={`/assets/illust/tiles/tile-${name}.svg`} alt="" loading="lazy" decoding="async" draggable={false} />
    </span>
  );
}
