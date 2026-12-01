import { useState, type CSSProperties } from "react";
import { ChipTabs } from "@seed-design/react";
import { CHAPTERS, CHAPTER_TOTAL, PERSONA, PROBLEM } from "../../data/landing";
import { AnimIllust, type ArtName } from "../../components/custom/AnimIllust";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { ThoughtBubble } from "../../components/custom/ThoughtBubble";
import { GlyphChevronRight } from "../../lib/glyphs";
import { scrollToId, useReducedMotion } from "../../lib/motion";
import { RevealRow } from "./parts";
import s from "./landing.module.css";

/**
 * ② 페르소나 (3판 · 진한 종이) — 카드 3장: 데스크톱 한 줄(같은 높이) · 모바일 세로. 사람마다 휴대폰은 없음(③과 중복).
 * 칩(모바일만 · 고정하지 않음): 누르면 해당 카드로 이동 (V9 · W2 v3 C-2 · ref:calm-06)
 */
export function Persona({ onGo }: { onGo: (target: string) => void }) {
  const reduced = useReducedMotion();
  const [chip, setChip] = useState<string>(PERSONA.people[0].id);
  const ids = PERSONA.people.map((p) => `persona-${p.id}`);

  return (
    <section id="chapter-2" className={s.chapter} data-tone="paper-deep" aria-labelledby="ch2-title">
      <ChapterMark no={CHAPTERS[1].no} total={CHAPTER_TOTAL} name={CHAPTERS[1].name} tone="paper-deep" />
      <div className={`bl-wrap ${s.opener}`}>
        <ChapterOpener id="ch2-title" size="chapter" lines={PERSONA.title} after={PERSONA.virtual} />
      </div>
      <div className={`bl-wrap ${s.chipRow}`}>
        <ChipTabs.Root
          className={s.personaChips}
          variant="neutralSolid"
          size="medium"
          contentLayout="hug"
          value={chip}
          onValueChange={(v) => {
            setChip(v);
            const el = document.getElementById(`persona-${v}`);
            if (el) {
              el.setAttribute("data-shown", "");
              el.style.transition = "none";
              el.style.translate = "0 0";
              el.style.opacity = "1";
            } // 도착 위치가 흔들리지 않게 — 드러남 이동을 끈 뒤 스크롤 (W9 UX v3 #16)
            scrollToId(`persona-${v}`, reduced);
          }}
        >
          <ChipTabs.List aria-label={PERSONA.chipsLabel}>
            {PERSONA.people.map((p) => (
              <ChipTabs.Trigger key={p.id} value={p.id}>
                {p.chip}
              </ChipTabs.Trigger>
            ))}
          </ChipTabs.List>
        </ChipTabs.Root>
      </div>
      <ul className={`bl-wrap ${s.cards}`}>
        {PERSONA.people.map((p, i) => (
          <RevealRow key={p.id} id={ids[i]} className={s.card} style={{ "--k": i } as CSSProperties}>
            <article aria-labelledby={`pname-${p.id}`} className={s.cardInner}>
              <div className={s.plate} data-ratio="4:3">
                <AnimIllust className={s.plateImg} name={`persona-${i + 1}` as ArtName} alt={p.imgAlt} />
                <div className={s.plateBubble}>
                  <ThoughtBubble text={p.thought} lead={PROBLEM.thoughtLead} />
                </div>
              </div>
              <div className={s.cardBody}>
                <p className={s.cardKicker}>
                  {p.chip} <span className={s.dot} aria-hidden="true">·</span> {PERSONA.virtualBadge}
                </p>
                <h3 id={`pname-${p.id}`} className={s.cardName}>
                  {p.name}
                </h3>
                <p className={s.cardIntro}>{p.intro}</p>
                <dl className={s.cardList}>
                  <div>
                    <dt>{PERSONA.pain}</dt>
                    <dd>{p.pain}</dd>
                  </div>
                  <div>
                    <dt>{PERSONA.want}</dt>
                    <dd>{p.want}</dd>
                  </div>
                </dl>
                <a
                  className={s.cardLink}
                  href={`#${p.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onGo(p.target);
                  }}
                >
                  <span className={s.cardLinkMain}>
                    {PERSONA.link}
                    {GlyphChevronRight}
                  </span>{" "}
                  <span className={s.cardLinkHint}>{p.linkHint}</span>
                </a>
              </div>
            </article>
          </RevealRow>
        ))}
      </ul>
    </section>
  );
}
