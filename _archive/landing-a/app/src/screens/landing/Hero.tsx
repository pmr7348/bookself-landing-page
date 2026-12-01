import { useRef } from "react";
import { COMMON, HERO } from "../../data/landing";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { KakaoStartButton } from "../../components/custom/KakaoStartButton";
import { Stage3D } from "../../components/custom/Stage3D";
import { useScrollProgress } from "../../lib/motion";
import s from "./landing.module.css";

/**
 * 프롤로그 = ① 히어로 (3판 · 밤) — 데스크톱: 글 5칸(머리말 → 큰 문장 → 버튼 → 안내) 세로 가운데 + 오른쪽 6칸 3D 무대 상자(4:3)
 * 모바일: 머리말 → 큰 문장 → 3D 무대 상자 → 버튼. 물체 3개 · 상자 밖으로 안 나감 (W2 v3 C-2 · ref:calm-01).
 * 빠질 때 3D 무대만 위로 x8 · 투명도 1 → 0.4 (V2 · 스크롤 진행).
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "leave");
  return (
    <section ref={ref} id="hero" className={s.hero} data-seed-color-mode="dark-only" aria-labelledby="hero-title">
      <header className={`bl-wrap ${s.heroHead}`}>
        <p className={s.heroBrand}>
          <img src="/assets/brand/app-icon.svg" alt="" width={24} height={24} />
          <span>{COMMON.brand}</span>
        </p>
      </header>
      <div className={`bl-wrap ${s.heroGrid}`}>
        <div className={s.heroCopy}>
          <ChapterOpener as="h1" id="hero-title" size="hero" kicker={HERO.slogan} lines={HERO.title} accentLine={1} shown />
          <div id="hero-start" className={s.heroCta}>
            <KakaoStartButton size="large" where="hero" />
          </div>
          <p className={s.heroCue}>{HERO.cue}</p>
        </div>
        <figure className={s.heroStage}>
          <div className={s.heroBox}>
            <Stage3D scene="hero" still="/assets/illust/stage-hero-v3.svg" stillAlt={HERO.stageAlt} trackId="hero" />
          </div>
          <figcaption className={s.stageCaption} aria-hidden="true">{COMMON.example}</figcaption>
        </figure>
      </div>
    </section>
  );
}
