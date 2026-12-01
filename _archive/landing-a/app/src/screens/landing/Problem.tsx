import { Fragment } from "react";
import { CHAPTERS, CHAPTER_TOTAL, PROBLEM } from "../../data/landing";
import { AnimIllust, type ArtName } from "../../components/custom/AnimIllust";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { ThoughtBubble } from "../../components/custom/ThoughtBubble";
import { EditorialLabel, RevealRow } from "./parts";
import s from "./landing.module.css";

/** 문제 그림 판 — 연한 판(16:10) 안에 원본 그림 · 말풍선은 판 왼쪽 아래 한 자리 */
function Figure({ i, on = true, quietBubble = false }: { i: number; on?: boolean; quietBubble?: boolean }) {
  const p = PROBLEM.items[i];
  return (
    <div className={s.plate} data-on={on || undefined}>
      <AnimIllust className={s.plateImg} name={`problem-${i + 1}` as ArtName} alt={p.alt} />
      <div className={s.plateBubble} aria-hidden={quietBubble || undefined}>
        <ThoughtBubble text={p.thought} lead={PROBLEM.thoughtLead} />
      </div>
    </div>
  );
}

/** ① 배경 및 문제정의 (3판 · 종이) — 흐르는 행 · 데스크톱은 「글 5칸 | 그림 6칸」 같은 방향 (W9 UX v3 2차 N1 (나) · ref:calm-02) */
export function Problem() {
  return (
    <section id="chapter-1" className={`${s.chapter} ${s.firstSheet}`} data-tone="paper" aria-labelledby="ch1-title" tabIndex={-1}>
      <ChapterMark no={CHAPTERS[0].no} total={CHAPTER_TOTAL} name={CHAPTERS[0].name} />
      <div className={`bl-wrap ${s.opener}`}>
        <ChapterOpener id="ch1-title" size="chapter" lines={PROBLEM.title} />
      </div>
      <Rows />
    </section>
  );
}

function Rows() {
  return (
    <ol className={`bl-wrap ${s.rows}`} aria-label={PROBLEM.listLabel}>
      {PROBLEM.items.map((p, i) => (
        <RevealRow key={p.no} className={s.problemRow}>
          <EditorialLabel label={PROBLEM.rowLabel} no={p.no} />
          <Figure i={i} />
          <h3 className={s.rowTitle}>{p.title.map((l, j) => (
            <Fragment key={l}>
              {j > 0 && " "}
              <span className="bl-keep">{l}</span>
            </Fragment>
          ))}</h3>
          <p className={s.rowDesc}>{p.desc}</p>
        </RevealRow>
      ))}
    </ol>
  );
}

/** ① 끝 장면 — C-30 큰 문장 + 「배경」 + 흐려지는 책등 줄(열 안 · 스크롤에 따라 흐림이 번짐 · V7) */
export function ProblemEnd() {
  return (
    <div className={`bl-wrap ${s.problemEnd}`}>
      <ChapterOpener as="p" size="chapter" lines={PROBLEM.closing} />
      <div className={s.bgBlock}>
        <p className={s.bgLabel}>{PROBLEM.backgroundLabel}</p>
        <p className={s.bgBody}>{PROBLEM.background.join(" ")}</p>
      </div>
      <div className={s.spineWrap} aria-hidden="true">
        <img className={s.spineFade} src="/assets/illust/spine-fade.svg" alt="" loading="lazy" decoding="async" />
        <span className={s.spineVeil} />
      </div>
    </div>
  );
}
