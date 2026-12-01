import { useEffect, useRef, useState } from "react";
import { subscribe } from "../../../lib/motion";
import styles from "./Stage3D.module.css";

type Props = {
  scene: "hero" | "closing";
  /** 같은 구도 2D 정지 그림 — 첫 화면의 주인공 · 3D가 안 뜰 때 그대로 */
  still: string;
  stillAlt: string;
  /** 스크롤 진행을 잴 요소 id — hero: 이 요소가 위로 빠지는 정도 · closing: 이 요소가 화면 아래에서 위로 들어오는 정도 */
  trackId: string;
  /** 시안 B — 닫는 장에 남색 Vol.01 이 마지막에 꽂힘 */
  vol01?: boolean;
};

type SceneApi = {
  load(): Promise<void>;
  setProgress(p: number): void;
  setVisible(v: boolean): void;
  resize(): void;
  dispose(): void;
  playIntro?: (onFirst: () => void) => void;
};

const canWebGL = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};

/**
 * 3D 무대 — 순서: ① 2D 정지 그림 먼저 ② 첫 화면 뒤 · 한가할 때 three.js 지연 불러오기 ③ 첫 프레임 준비되면 정지 그림 → 캔버스(투명도 d6).
 * 안 불러옴: WebGL 없음 · 움직임 줄이기 · 데이터 절약. 화면 밖 · 탭 숨김이면 그리지 않음. 캔버스는 aria-hidden (W2 C11).
 */
export function Stage3D({ scene, still, stillAlt, trackId, vol01 }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  // 2D 정지 그림은 3D 를 쓸 수 없을 때만 (움직임 줄이기 · 데이터 절약 · WebGL 없음 · 느린 기기 · 실패) — 평소에는 3D 가 준비되기 전 2D 가 잠깐 보이지 않게 (각성 님 2026-11-18)
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData || !canWebGL()) {
      setFallback(true);
      return;
    }

    let api: SceneApi | null = null;
    let disposed = false;
    let off: (() => void) | undefined;
    let io: IntersectionObserver | undefined;
    const mobile = window.matchMedia("(max-width: 767px)").matches;

    const start = async () => {
      try {
        if (scene === "hero") {
          const { createHeroScene } = await import("../../../three/heroScene");
          api = createHeroScene(canvas.current!, { mobile, introMs: 1200 /* E7 long-3 — 책이 한 권씩 쌓임 */ });
        } else {
          const { createClosingScene } = await import("../../../three/closingScene");
          api = createClosingScene(canvas.current!, { mobile, vol01 });
        }
        await api.load();
        if (disposed) return api.dispose();
        const target = document.getElementById(trackId);
        const update = () => {
          if (!target || !api) return;
          const r = target.getBoundingClientRect();
          const vh = window.innerHeight;
          const p = scene === "hero" ? -r.top / r.height : (vh - r.top) / vh;
          api.setProgress(Math.min(1, Math.max(0, p)));
        };
        off = subscribe(update);
        io = new IntersectionObserver(([e]) => api?.setVisible(e.isIntersecting));
        io.observe(box.current!);
        window.addEventListener("resize", api.resize);
        // 숨긴 채 30프레임을 그려 재고, 평균이 50ms 안일 때만 3D를 보인다 — 느린 기기는 정지 그림 그대로 (W9 UX 2차 2-4)
        const measure = () => {
          let n = 0;
          const t0 = performance.now();
          const tick = () => {
            if (disposed || !api) return;
            api.setProgress(n % 2 ? 0.0001 : 0); // 한 프레임씩 그리게 함
            if (++n < 30) return void requestAnimationFrame(tick);
            if ((performance.now() - t0) / 30 > 50) {
              window.removeEventListener("resize", api.resize);
              api.dispose();
              api = null;
              off?.();
              io?.disconnect();
              setFallback(true);
              return;
            }
            update(); // 재는 동안 바꾼 진행값을 지금 스크롤 위치로 되돌림
            setLive(true);
            // 캔버스가 보인 뒤 들어오는 연출 시작 — 보이지 않는 연출 없음 (W9 UX v3 #13 · V1)
            const p = api.playIntro;
            if (p) window.setTimeout(() => p(() => {}), 300);
          };
          requestAnimationFrame(tick);
        };
        measure(); // 첫 장면(시작 프레임)을 숨긴 채 재고 → 통과하면 보이고 → 연출
      } catch {
        setLive(false);
        setFallback(true); // 정지 그림으로 · 실패 문구 없음 (C-73 · C-74)
      }
    };
    // 히어로: 첫 화면을 그린 뒤 · 한가할 때 / 닫는 장: 1.5화면 앞에 오면 (W2 7장 · W9 UX 1차 #4)
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    let id = 0;
    let near: IntersectionObserver | undefined;
    if (scene === "hero") id = w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 1500 }) : window.setTimeout(start, 600);
    else {
      near = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        near?.disconnect();
        void start();
      }, { rootMargin: "150% 0px" });
      near.observe(box.current!);
    }
    return () => {
      disposed = true;
      if (scene === "hero" && !w.requestIdleCallback) window.clearTimeout(id);
      near?.disconnect();
      off?.();
      io?.disconnect();
      if (api) {
        window.removeEventListener("resize", api.resize);
        api.dispose();
      }
    };
  }, [scene, trackId, vol01]);

  return (
    <div ref={box} className={styles.root} data-scene={scene} data-live={live || undefined}>
      {fallback && <img className={styles.still} src={still} alt={stillAlt} loading="lazy" decoding="async" />}
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
