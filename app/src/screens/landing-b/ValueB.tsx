import type { CSSProperties } from "react";
import { VALUE, crop } from "../../data/landing";
import { B_COVER, B_CH, B_TOTAL, B_VALUE } from "../../data/landing-b";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { PhoneMockup } from "../../components/custom/PhoneMockup";
import { ChapterTitle, MarkName, Reveal, Sticker } from "./parts";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";

const SPINE = ["spine-1", "spine-5", "spine-3"] as const;

/** 4장 (④ · 종이) — 속표지(장서인) → 가치 3(형광 머리말 · 휴대폰 M 위 어긋난 판 · r3 기록 = 메모 모아 보기) → 기능 확인표(8장 사실 15줄 · 4묶음 · 숫자 없음) (B 4-7 · r3 1-7) */
export function ValueB() {
  const ch = B_CH[3];
  const r = B_VALUE.checklist;
  return (
    <section id="ch-4" className={s.chapter} data-tone="paper" aria-labelledby="ch-4-title">
      <ChapterMark no="4" total={B_TOTAL} name={<MarkName no={4} />} />
      <div className="bl-wrap">
        <ChapterTitle no={4} id="ch-4-title" lines={ch.title} accent={ch.accent} page={ch.page} sub={ch.sub} sticker={<Sticker src={ILLUST_B.seal} kind="seal" label={B_COVER.seal} />} />
        <ol className={s.values} aria-label={VALUE.listLabel}>
          {VALUE.items.map((v, i) => (
            <Reveal as="li" key={v.word} className={s.value} data-spine={SPINE[i]} style={{ "--k": i } as CSSProperties}>
              <div className={s.valueText}>
                <p className={s.valueKicker}>
                  <span>{v.word}</span>
                </p>
                <h3 className={s.rowTitle}>{v.title}</h3>
                <p className={s.rowDesc}>{v.desc}</p>
              </div>
              <div className={s.valuePlate}>
                <PhoneMockup size="half" screens={[{ key: v.crop, ...crop(v.crop), alt: v.alt }]} />
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal as="aside" className={s.receipt} threshold={0.3} aria-labelledby="receipt-title">
          <div className={s.receiptPaper}>
            <p id="receipt-title" className={s.receiptTitle}>
              {r.title}
            </p>
            <p className={s.receiptSub}>{r.sub}</p>
            {/* r3 — 3장 4단계와 같은 번호 원 · 이름 4묶음 (명세 r3-6 · 1024+ 2 × 2) */}
            <div className={s.checkGroups}>
              {r.groups.map((g) => (
                <div key={g.no} className={s.checkGroup} role="group" aria-labelledby={`check-g${g.no}`}>
                  <p className={s.checkHead}>
                    <span className={s.checkNo} aria-hidden="true">
                      {g.no}
                    </span>
                    <span id={`check-g${g.no}`}>{g.name}</span>
                  </p>
                  <ul className={s.receiptLines}>
                    {g.lines.map((l) => (
                      <li key={l}>
                        <span>{l}</span>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="m3.5 8.4 2.8 2.8 6.2-6.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* r2 (각성 님 「제안대로」 2026-11-20) — 영수증 모양(톱니 가장자리 · 바코드) 없앰 · 확인 목록 카드 · 장서인만 남김 */}
            <div className={s.receiptFoot} aria-hidden="true">
              <Sticker src={ILLUST_B.seal} kind="seal" label={B_COVER.seal} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
