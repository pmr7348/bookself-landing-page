import { Footer } from "@seed-design/react";
import { CLOSING, COMMON, icon } from "../../data/landing";
import { B_CLOSING } from "../../data/landing-b";
import { KakaoStartButton } from "../../components/custom/KakaoStartButton";
import { Stage3D } from "../../components/custom/Stage3D";
import { useReducedMotion } from "../../lib/motion";
import { BigLines } from "./parts";
import { backToCover } from "./Cover";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";

/** 맺음 (닫는 장 · 밤) — 3D 선반에 남색 Vol.01 이 마지막에 꽂힘(V18 · M4) → 큰 문장 → 카카오 → 신뢰 4줄 (B 4-8) */
export function ClosingB() {
  return (
    <section id="closing" className={s.closing} data-seed-color-mode="dark-only" aria-labelledby="closing-title">
      <div className={`bl-wrap ${s.closingInner}`}>
        <div className={s.closingStage}>
          <Stage3D scene="closing" still={ILLUST_B.closingStill} stillAlt="" trackId="closing" vol01 />
        </div>
        <h2 id="closing-title" className={s.closingTitle}>
          <BigLines lines={B_CLOSING.title} accent={B_CLOSING.accent} />
        </h2>
        <div id="closing-cta" className={s.closingCta}>
          <KakaoStartButton size="large" where="closing-b" />
        </div>
        <ul className={s.trust} aria-label={CLOSING.trustLabel}>
          {CLOSING.trust.map((t) => (
            <li key={t.text}>
              <img src={icon(t.icon)} alt="" />
              {t.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** 판권면 — 책 맨 뒤 쪽 형식(이름 · 슬로건 · 링크 · 주소 · ©) + 「표지로」 (B 4-8) */
export function Colophon() {
  const reduced = useReducedMotion();
  return (
    <footer className={s.colophon} data-seed-color-mode="dark-only">
      <div className={`bl-wrap ${s.colophonInner}`}>
        <p className={s.colophonLabel} aria-hidden="true">
          {B_CLOSING.colophon}
        </p>
        <p className={s.colophonBrand}>
          <img src="/assets/brand/app-icon.svg" alt="" width={24} height={24} />
          <strong>{COMMON.brand}</strong>
        </p>
        <p className={s.colophonSlogan}>{COMMON.slogan}</p>
        <dl className={s.colophonRows}>
          {B_CLOSING.rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.value}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label={COMMON.footerNav}>
          <ul className={s.colophonLinks}>
            {COMMON.footer.map((l) => (
              <li key={l.label}>
                <Footer.LinkText size="medium" href={l.href}>
                  {l.label}
                </Footer.LinkText>
              </li>
            ))}
          </ul>
        </nav>
        <p className={s.colophonMeta}>
          <span>{COMMON.copyright}</span>
        </p>
        <a
          className={s.toCover}
          href="#hero-title"
          onClick={(e) => {
            e.preventDefault();
            backToCover(reduced); // 펼친 끝으로 즉시 → 맨 위까지만 부드럽게 (c1)
          }}
        >
          {B_CLOSING.toCover}
        </a>
      </div>
    </footer>
  );
}
