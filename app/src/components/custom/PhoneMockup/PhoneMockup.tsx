import type { CSSProperties, ReactNode } from "react";
import { COMMON } from "../../../data/landing";
import styles from "./PhoneMockup.module.css";

export type Screen = { src: string; srcSet: string; alt: string; key: string; shift?: number };

type Props = {
  /** full: 휴대폰 전체 · half: 위쪽 크롭(④) (명세 3판) — 폭은 쓰는 곳이 정한다(L 320 · M 256) */
  size?: "full" | "half";
  /** 화면 여러 장 — active 인 것만 보인다(틀은 그대로, 화면만 교체 · V11) */
  screens: Screen[];
  active?: number;
  overlay?: ReactNode;
  /** 화면 밖으로 나올 수 있는 겹(화면 상자 기준 · 화면 overflow 밖) — ③-2 돋보기 쪽지 (r3 · 명세 r3-3) */
  float?: ReactNode;
  eager?: boolean;
  className?: string;
  /** 「예시 화면」 캡션을 숨김(쓰는 곳이 따로 둘 때) */
  caption?: boolean;
};

/** 휴대폰 틀 하나 (3판) — 반듯하게(회전 0) · 「예시 화면」은 틀 바로 아래 가운데 한 줄 캡션(t3) (W2 v3 C-1 · bookself:P3) */
export function PhoneMockup({ size = "full", screens, active = 0, overlay, float, eager = false, className, caption = true }: Props) {
  return (
    <figure className={`${styles.root} ${className ?? ""}`} data-size={size}>
      <div className={styles.frame}>
        <div className={styles.screenBox}>
        <div className={styles.screen}>
          {screens.map((s, i) => (
            <img
              key={s.key}
              className={styles.img}
              src={s.src}
              srcSet={s.srcSet}
              alt={i === active ? s.alt : ""}
              aria-hidden={i === active ? undefined : true}
              data-on={i === active || undefined}
              style={{ "--shift": `${-(s.shift ?? 0)}%` } as CSSProperties}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
            />
          ))}
          {overlay}
        </div>
        {float}
        </div>
      </div>
      {caption && <figcaption className={styles.caption}>{COMMON.example}</figcaption>}
    </figure>
  );
}
