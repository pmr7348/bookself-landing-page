import { useEffect, useRef, useState, type Ref } from "react";
import { ProgressCircle } from "@seed-design/react";
import { COMMON, LINKS } from "../../../data/landing";
import styles from "./KakaoStartButton.module.css";

type Props = {
  size: "large" | "small";
  where: string;
  tabIndex?: number;
  linkRef?: Ref<HTMLAnchorElement>;
};

/** 카카오 시작 버튼 — 카카오 버튼 가이드 고정색(E2) · 심볼 왼쪽 · 레이블 가운데 · 모서리 r3 · 같은 탭 (W4 C5) */
export function KakaoStartButton({ size, where, tabIndex, linkRef }: Props) {
  const [busy, setBusy] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // 서비스에서 뒤로 왔을 때(bfcache) 「이동 중」을 푼다 (W2 4장)
  useEffect(() => {
    const reset = () => {
      window.clearTimeout(timer.current);
      setBusy(false);
    };
    const onVis = () => document.visibilityState === "visible" && reset();
    window.addEventListener("pageshow", reset);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.removeEventListener("pageshow", reset);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <a
      ref={linkRef}
      className={styles.root}
      data-size={size}
      data-busy={busy || undefined}
      href={LINKS.start}
      tabIndex={tabIndex}
      aria-busy={busy || undefined}
      data-where={where}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (busy) {
          e.preventDefault();
          return;
        }
        // 0.4초가 넘으면 「이동 중」 (W2 6장)
        timer.current = window.setTimeout(() => setBusy(true), 400);
      }}
    >
      <span className={styles.symbol} aria-hidden="true">
        {busy ? (
          <ProgressCircle.Root size="24" tone="neutral" aria-hidden="true"><ProgressCircle.Track /><ProgressCircle.Range /></ProgressCircle.Root>
        ) : (
          <svg viewBox="0 0 24 24" focusable="false">
            <path
              fill="currentColor"
              d="M12 3.6c-5.08 0-9.2 3.22-9.2 7.2 0 2.56 1.71 4.81 4.29 6.09l-.9 3.3c-.08.3.26.54.52.37l3.93-2.6c.44.04.9.06 1.36.06 5.08 0 9.2-3.22 9.2-7.2S17.08 3.6 12 3.6Z"
            />
          </svg>
        )}
      </span>
      <span className={styles.label}>{COMMON.kakao}</span>
      {busy && (
        <span className="bl-sr-only" role="status">
          {COMMON.kakaoBusy}
        </span>
      )}
    </a>
  );
}
