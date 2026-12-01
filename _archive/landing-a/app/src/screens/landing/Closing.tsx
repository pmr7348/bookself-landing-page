import { CLOSING, COMMON, icon } from "../../data/landing";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { KakaoStartButton } from "../../components/custom/KakaoStartButton";
import { Stage3D } from "../../components/custom/Stage3D";
import s from "./landing.module.css";

/**
 * 닫는 장 (3판 · 밤) — ④ 판이 걷히며 드러남 · 3D 선반(무대 상자 · 책만 · V16) → 큰 문장 2줄 → 카카오 버튼 → 신뢰 줄 → 주소.
 * 모바일 왼쪽 정렬 · 데스크톱 가운데 한 열(선반과 같은 축) — 문장 · 버튼은 처음부터 보임 (W2 v3 C-2 · ref:calm-03)
 */
export function Closing() {
  return (
    <section id="closing" className={s.closing} data-seed-color-mode="dark-only" aria-labelledby="closing-title">
      <div className={`bl-wrap ${s.closingInner}`}>
        <div className={s.closingStage}>
          <Stage3D scene="closing" still="/assets/illust/stage-closing-v3.svg" stillAlt="" trackId="closing" />
        </div>
        <ChapterOpener id="closing-title" size="chapter" lines={CLOSING.title} align="wide-center" />
        <div id="closing-cta" className={s.closingCta}>
          <KakaoStartButton size="large" where="closing" />
        </div>
        <ul className={s.trust} aria-label={CLOSING.trustLabel}>
          {CLOSING.trust.map((t) => (
            <li key={t.text}>
              <img src={icon(t.icon)} alt="" />
              {t.text}
            </li>
          ))}
        </ul>
        <p className={s.domain}>{COMMON.domain}</p>
      </div>
    </section>
  );
}
