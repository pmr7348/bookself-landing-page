import { Fragment, useEffect, useRef } from "react";
import { PROBLEM } from "../../data/landing";
import { B_CH, B_PROBLEM, B_TOTAL } from "../../data/landing-b";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { AnimIllust, type ArtName } from "../../components/custom/AnimIllust";
import { subscribe, useReducedMotion } from "../../lib/motion";
import { BigLines, ChapterTitle, MarkName, Reveal } from "./parts";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";
import h from "./hero-r2.module.css";

const SPINE = ["spine-1", "spine-6", "spine-3"] as const; // 문제 색 점 · 어긋난 판 (빨강 · 남색 · 주황)

/** 1장 (①) — 속표지 → 문제 카드 3(그림 판 · 도장 · 속마음 쪽지) · 데스크톱 행 = 글 5칸 + 그림 6칸 (B 4-3 · V7) */
export function ProblemB() {
  const ch = B_CH[0];
  return (
    <section id="ch-1" className={s.chapter} data-tone="paper" aria-labelledby="ch-1-title">
      <ChapterMark no="1" total={B_TOTAL} name={<MarkName no={1} />} />
      <div className="bl-wrap">
        <ChapterTitle no={1} id="ch-1-title" lines={ch.title} accent={ch.accent} page={ch.page} sub={ch.sub} />
        <ol className={s.problemList} aria-label={PROBLEM.listLabel}>
          {PROBLEM.items.map((p, i) => (
            <Reveal as="li" key={p.no} className={s.problemRow} threshold={0.3} data-spine={SPINE[i]}>
              <div className={s.problemText}>
                <p className={s.rowLabel} aria-hidden="true">
                  <i aria-hidden="true" />
                  {B_PROBLEM.rowLabel(p.no)}
                </p>
                <h3 className={s.rowTitle}>{p.title.map((l, j) => (
                  <Fragment key={l}>
                    {j > 0 && " "}
                    <span className="bl-keep">{l}</span>
                  </Fragment>
                ))}</h3>
                <p className={s.note}>
                  <span className="bl-sr-only">{PROBLEM.thoughtLead} </span>
                  {p.thought}
                </p>
                <p className={s.rowDesc}>{p.desc}</p>
              </div>
              <div className={s.problemPlate}>
                <AnimIllust className={s.problemArt} name={`problem-${i + 1}` as ArtName} alt={B_PROBLEM.alts[i]} />
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * ① 끝 (W2 r2 8장) — 글 7칸 왼쪽(큰 문장 → 배경 단락 한 덩어리) + 열 전체 폭 2단 책장(흐려지는 겹 아래 · 기록된 겹 위 · 종이 덮개).
 * 스크롤 진행 M3: 그림 위 끝이 화면 85% → 40% 를 지나는 동안 덮개가 오른쪽으로 밀려 책장이 45% → 100% 로 늘어남 · 기록 겹은 그대로 · 되돌아가지 않음.
 * 2장 판 덮기 진행에 묶지 않음 · 움직임 줄이기 = 처음부터 전체 그림(덮개 없음).
 */
export function ProblemEndB() {
  const art = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = art.current;
    if (!el) return;
    if (reduced) {
      el.style.setProperty("--r", "1");
      return;
    }
    let max = 0;
    let done = false;
    let unsub: (() => void) | undefined;
    unsub = subscribe(() => {
      if (done) return;
      const top = el.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const r = Math.min(1, Math.max(0, (vh * 0.85 - top) / (vh * 0.45)));
      if (r > max) {
        max = r;
        el.style.setProperty("--r", r.toFixed(4));
      }
      if (max > 0 && max < 1) el.dataset.live = "";
      else delete el.dataset.live;
      if (max >= 1) {
        done = true;
        queueMicrotask(() => unsub?.());
      }
    });
    if (done) unsub();
    return () => unsub?.();
  }, [reduced]);
  const failed = () => art.current?.setAttribute("data-failed", "");
  return (
    <div className={`bl-wrap ${h.end}`}>
      <div className={h.endText}>
        <p className={s.endTitle}>
          <BigLines lines={PROBLEM.closing} accent={B_PROBLEM.closingAccent} />
        </p>
        <p className={h.endBody}>
          <span className="bl-sr-only">{PROBLEM.backgroundLabel}: </span>
          {PROBLEM.background.join(" ")}
        </p>
      </div>
      <div ref={art} className={h.endArt}>
        <picture>
          <source media="(min-width: 768px)" srcSet={ILLUST_B.shelfFaded} />
          <img src={ILLUST_B.shelfFadedM} alt={B_PROBLEM.endArtAlt} loading="lazy" decoding="async" onError={failed} />
        </picture>
        <picture>
          <source media="(min-width: 768px)" srcSet={ILLUST_B.shelfRecorded} />
          <img src={ILLUST_B.shelfRecordedM} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </picture>
        <span className={h.endCover} aria-hidden="true" />
      </div>
    </div>
  );
}
