import type { CSSProperties } from "react";
import { CHAPTERS, CHAPTER_TOTAL, VALUE, crop } from "../../data/landing";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { PhoneMockup } from "../../components/custom/PhoneMockup";
import { RevealRow } from "./parts";
import s from "./landing.module.css";

/**
 * ④ 기대효과 및 가치 (3판 · 종이) — 데스크톱: 휴대폰 M 3대 한 줄(같은 높이 · 같은 위) + 같은 칸 아래 머리말 · 제목 · 설명.
 * 모바일: 가치마다 머리말 → 제목 → 설명 → 휴대폰. 들어오면 왼쪽부터 차례로 올라옴 (V15 · W2 v3 C-2 · ref:calm-04)
 */
export function Value() {
  return (
    <section id="chapter-4" className={s.chapter} data-tone="paper" aria-labelledby="ch4-title">
      <ChapterMark no={CHAPTERS[3].no} total={CHAPTER_TOTAL} name={CHAPTERS[3].name} />
      <div className={`bl-wrap ${s.opener}`}>
        <ChapterOpener id="ch4-title" size="chapter" lines={VALUE.title} />
      </div>
      <ol className={`bl-wrap ${s.values}`} aria-label={VALUE.listLabel}>
        {VALUE.items.map((v, i) => (
          <RevealRow key={v.word} className={s.value} style={{ "--k": i } as CSSProperties}>
            <div className={s.valueText}>
              <p className={s.valueKicker}>{v.word}</p>
              <h3 className={s.rowTitle}>{v.title}</h3>
              <p className={s.rowDesc}>{v.desc}</p>
            </div>
            <div className={s.valuePlate}>
              <PhoneMockup size="half" screens={[{ key: v.crop, ...crop(v.crop), alt: v.alt }]} />
            </div>
          </RevealRow>
        ))}
      </ol>
    </section>
  );
}
