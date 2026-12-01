import { useEffect, useState, type CSSProperties } from "react";
import { PERSONA, PROBLEM } from "../../data/landing";
import { B_CH, B_PERSONA, B_TOTAL } from "../../data/landing-b";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { AnimIllust, type ArtName } from "../../components/custom/AnimIllust";
import { GlyphChevronRight } from "../../lib/glyphs";
import { useReducedMotion } from "../../lib/motion";
import { ChapterTitle, MarkName, Reveal, Sticker } from "./parts";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";

const SPINE = ["spine-6", "spine-4", "spine-3"] as const;
const STACK_Q = "(max-width: 1023px) and (min-height: 760px)";

/** 덱이 쌓이는 화면인지 — 쌓일 때만 카드 머리가 「그 카드로 가기」 버튼 */
function useStacked() {
  const [on, setOn] = useState(() => typeof window !== "undefined" && window.matchMedia(STACK_Q).matches);
  useEffect(() => {
    const m = window.matchMedia(STACK_Q);
    const f = () => setOn(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return on;
}

/**
 * 2장 (②) — 속표지(가상의 인물 고지 + 이름표) → 도서 대출 카드 3장 (B 4-4).
 * 모바일 · 태블릿: 화면 높이 ≥ 760 이면 카드가 위에 탭만 남기고 쌓임(sticky 위치 고정 · 애니메이션 없음) · 아니면 흐름.
 * 1024+: 세 장 한 줄 비교.
 */
/** 쌓인 카드로 가기 — sticky 카드는 지금 붙은 위치가 목표로 계산되므로 덱 위 + 앞 카드 높이 합으로 흐름 위치를 잰다 */
function goCard(i: number, reduced: boolean) {
  const cards = [...document.querySelectorAll<HTMLElement>("[data-card]")];
  const deck = cards[0]?.parentElement;
  if (!deck) return;
  const gap = parseFloat(getComputedStyle(deck).rowGap) || 0;
  let y = deck.getBoundingClientRect().top + window.scrollY;
  for (let k = 0; k < i; k++) y += cards[k].offsetHeight + gap;
  const top = parseFloat(getComputedStyle(cards[i]).top) || 0;
  window.scrollTo({ top: y - top, behavior: reduced ? "auto" : "smooth" });
}

export function PersonaB({ onGo }: { onGo: (target: string) => void }) {
  const reduced = useReducedMotion();
  const stacked = useStacked();
  const ch = B_CH[1];
  return (
    <section id="ch-2" className={s.chapter} data-tone="paper-deep" aria-labelledby="ch-2-title">
      <ChapterMark no="2" total={B_TOTAL} name={<MarkName no={2} />} tone="paper-deep" />
      <div className="bl-wrap">
        <ChapterTitle no={2} id="ch-2-title" lines={ch.title} accent={ch.accent} page={ch.page} sub={ch.sub} sticker={<Sticker src={ILLUST_B.virtual} kind="virtual" label={PERSONA.virtualBadge} />} />
        <ol className={s.deck} aria-label={PERSONA.chipsLabel}>
          {PERSONA.people.map((p, i) => {
            return (
              <Reveal as="li" key={p.id} id={`card-${p.id}`} className={s.card} data-card="" data-spine={SPINE[i]} style={{ "--i": i } as CSSProperties} threshold={0.15}>
                {stacked ? (
                  <button type="button" className={s.cardTab} onClick={() => goCard(i, reduced)}>
                    <span>{B_PERSONA.head(p.chip)}</span>
                  </button>
                ) : (
                  <p className={s.cardTab}>
                    <span>{B_PERSONA.head(p.chip)}</span>
                  </p>
                )}
                <div className={s.cardBody}>
                  <div className={s.cardHead}>
                    <div>
                      <h3 className={s.cardName}>{p.name}</h3>
                      <p className={s.cardIntro}>{p.intro}</p>
                    </div>
                    <div className={s.cardArt}>
                      <AnimIllust name={`persona-${i + 1}` as ArtName} alt={p.imgAlt} />
                    </div>
                  </div>
                  <p className={s.note}>
                    <span className="bl-sr-only">{PROBLEM.thoughtLead} </span>
                    {p.thought}
                  </p>
                  <dl className={s.cardLines}>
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
                    className={s.cardGo}
                    href={`#${p.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onGo(p.target);
                    }}
                  >
                    <span>
                      {p.linkHint}
                    </span>
                    <span className={s.goIcon}>{GlyphChevronRight}</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
