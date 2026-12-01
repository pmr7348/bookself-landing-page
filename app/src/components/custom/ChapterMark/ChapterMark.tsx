import { useEffect, useRef, useState, type ReactNode } from "react";
import { KakaoStartButton } from "../KakaoStartButton";
import { subscribe } from "../../../lib/motion";
import styles from "./ChapterMark.module.css";

type Tone = "paper" | "paper-deep" | "night";

/** 페이지 안 카카오 버튼(히어로 · 닫는 장)이 화면에 있는지 — 있으면 머리 띠 버튼을 숨긴다 (V18 · P1 한 화면 채운 버튼 하나) */
function usePageCtaVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const els = ["hero-start", "closing-cta"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setVisible([...seen.values()].some(Boolean));
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return visible;
}

/**
 * 장 머리 띠 (3판) — sticky · 왼쪽 장 이름 · (1024+) 「01 / 04」 · 아래 1px 진행선(장 안 스크롤 비율 · V3)
 * · 오른쪽 작은 카카오 버튼(페이지 안 카카오 버튼이 보이면 숨김 · V18) — 떠 있는 시작 버튼을 대신함 (W4 v3 Q6)
 */
export function ChapterMark({ no, total, name, tone = "paper", id, hidden }: { no: string; total: string; name: ReactNode; tone?: Tone; id?: string; hidden?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const ctaVisible = usePageCtaVisible();
  const [stuck, setStuck] = useState(false); // 화면 위에 붙어 있는 띠 하나에서만 버튼을 보임 (W9 문구 v3 #4)

  useEffect(() => {
    const el = root.current;
    const sec = el?.parentElement;
    if (!el || !sec) return;
    return subscribe(() => {
      const r = sec.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      el.style.setProperty("--chapter-p", p.toFixed(4));
      const top = el.getBoundingClientRect().top;
      setStuck(top <= 1 && r.bottom > el.offsetHeight * 2);
    });
  }, []);

  const showCta = !ctaVisible && stuck && !hidden;
  return (
    <div ref={root} className={styles.root} data-tone={tone} aria-hidden={hidden || undefined} {...(tone === "night" ? { "data-seed-color-mode": "dark-only" } : {})}>
      <div className={styles.inner}>
        <p className={styles.name} id={id}>
          {name}
        </p>
        <div className={styles.right} data-cta={showCta || undefined}>
          <p className={styles.count} aria-hidden="true">
            {no} <span className={styles.slash}>/</span> {total}
          </p>
          <div className={styles.cta} data-show={showCta || undefined} inert={!showCta}>
            <KakaoStartButton size="small" where={`chapter-${no}`} />
          </div>
        </div>
      </div>
      <span className={styles.progress} aria-hidden="true" />
    </div>
  );
}
