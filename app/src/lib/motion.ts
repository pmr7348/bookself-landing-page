import { useEffect, useState, type RefObject } from "react";

/** 움직임 줄이기 — 바뀌면 다시 그린다 */
export function useReducedMotion() {
  const q = "(prefers-reduced-motion: reduce)";
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** 요소가 화면에 들어왔는지 (한 번 들어오면 계속 true 로 둘 수 있다) */
export function useInView<T extends Element>(ref: RefObject<T | null>, opts: { rootMargin?: string; threshold?: number; once?: boolean } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (opts.once) io.disconnect();
        } else if (!opts.once) setInView(false);
      },
      { rootMargin: opts.rootMargin ?? "0px", threshold: opts.threshold ?? 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, opts.rootMargin, opts.threshold, opts.once]);
  return inView;
}

/**
 * 스크롤 진행값 — 요소가 화면을 지나는 정도(0 ~ 1)를 CSS 변수 --p 로 쓴다 (명세 9장 「스크롤 진행」 · 토큰 대상 아님).
 * mode "through": 요소 위가 화면 아래에 닿을 때 0 → 요소 아래가 화면 위에 닿을 때 1
 * mode "leave": 요소 위가 화면 위에 있을 때 0 → 요소가 화면 위로 다 빠지면 1 (히어로)
 * mode "pin": 요소 위가 화면 위에 닿을 때 0 → 요소 아래가 화면 아래에 닿을 때 1 (sticky 묶음용)
 * transform · opacity 만 이 값으로 바꾼다.
 */
type Listener = () => void;
const listeners = new Set<Listener>();
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    listeners.forEach((l) => l());
  });
}
export function subscribe(l: Listener) {
  if (listeners.size === 0) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
  }
  listeners.add(l);
  l();
  return () => {
    listeners.delete(l);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    }
  };
}

export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: "through" | "pin" | "leave" = "through",
  onProgress?: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return subscribe(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p =
        mode === "leave"
          ? -r.top / r.height
          : mode === "through"
          ? (vh - r.top) / (vh + r.height)
          : r.height <= vh
            ? r.top <= 0
              ? 1
              : 0
            : -r.top / (r.height - vh);
      const v = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v.toFixed(4));
      onProgress?.(v);
    });
  }, [ref, mode, onProgress]);
}

/** 해시로 장면 칸에 갈 때 · 칩으로 갈 때 — 움직임 줄이기면 즉시 */
export function scrollToId(id: string, reduced: boolean) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}

/**
 * 첫 화면을 먼저 그린 뒤 true — 그 아래 구간은 다음 순간에 그린다 (첫 화면 2초 · 2026-11-19).
 * 보급형 폰에서 페이지 전체를 한 번에 그리는 시간(약 1초)을 첫 화면 뒤로 미룬다. 주소에 해시(#…)가 있으면 바로 true.
 */
export function useAfterFirstPaint() {
  const [ready, setReady] = useState(() => location.hash.length > 1);
  useEffect(() => {
    if (ready) return;
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setReady(true));
    });
    return () => cancelAnimationFrame(id);
  }, [ready]);
  return ready;
}
