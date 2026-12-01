import { useRef } from "react";
import { ChipTabs } from "@seed-design/react";
import { CHAPTERS, CHAPTER_TOTAL, COMMON, SOLUTION, shot, type OwnTab } from "../../data/landing";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { ChapterOpener } from "../../components/custom/ChapterOpener";
import { PinnedStage } from "../../components/custom/PinnedStage";
import { PhoneMockup } from "../../components/custom/PhoneMockup";
import { scrollToId, useInView, useReducedMotion } from "../../lib/motion";
import { IntroVideo } from "./IntroVideo";
import s from "./landing.module.css";

/** 단계마다 첫 장면 칸 (해시 · 목록 누름 이동) */
const STEP_CELL = ["solution-1", "solution-2", "solution-3", "solution-4"];

/**
 * ③ 솔루션 (3판 · 밤) — 여는 문장 → 고정 무대: 휴대폰 틀 · 위치 고정, 화면만 교체(V11).
 * 데스크톱: 왼쪽 5칸 단계 목록 늘 보임(지금 단계만 설명 펼침) · 오른쪽 6칸 연한 판 위 휴대폰.
 * 모바일: 위 진행 막대 · 지금 단계 제목 · 설명 / 아래 휴대폰을 화면 높이에 맞춰 축소(자르거나 흐리지 않음) (W2 v3 C-2 · ref:calm-02)
 */
export function Solution({ ownTab, onOwnTab }: { ownTab: OwnTab; onOwnTab: (t: OwnTab) => void }) {
  const reduced = useReducedMotion();
  const scenes = SOLUTION.scenes;
  const ids = scenes.map((sc, i) => (i === 6 ? "solution-3-tabs" : sc.id));
  const screens = [
    ...scenes.map((sc, i) => (i === 6 ? { key: "own-own", ...shot("books--default"), alt: SOLUTION.ownTabs[0].alt } : { key: `sc-${i}`, ...shot(sc.screen), alt: sc.alt })),
    { key: "own-borrowed", ...shot("books--borrowed-tab"), alt: SOLUTION.ownTabs[1].alt },
    { key: "own-wish", ...shot("books--wish-tab"), alt: SOLUTION.ownTabs[2].alt },
  ];
  const screenIndex = (cur: number) => (cur !== 6 ? cur : ownTab === "own" ? 6 : ownTab === "borrowed" ? 9 : 10);
  const stageRef = useRef<HTMLDivElement>(null);
  const risen = useInView(stageRef, { rootMargin: "0px 0px -10% 0px", once: true }); // V10 휴대폰이 아래에서 올라옴

  return (
    <section id="chapter-3" className={`${s.chapter} ${s.underSheet}`} data-tone="night" data-seed-color-mode="dark-only" aria-labelledby="ch3-title">
      <ChapterMark no={CHAPTERS[2].no} total={CHAPTER_TOTAL} name={CHAPTERS[2].name} tone="night" />
      <div className={`bl-wrap ${s.opener}`}>
        <ChapterOpener id="ch3-title" size="chapter" kicker={SOLUTION.kicker} lines={SOLUTION.title} after={SOLUTION.summary.map((l, j) => (
            <span key={l} className="bl-line">
              {l}
              {j < SOLUTION.summary.length - 1 ? " " : null}
            </span>
          ))} />
        <p className={s.openerNote}>{COMMON.exampleNote}</p>
      </div>
      <div ref={stageRef} data-risen={risen || undefined} className={s.solutionStage}>
        <PinnedStage count={scenes.length} sceneHeight="--bl-scene-phone" ids={ids} tone="night" label={SOLUTION.stepsLabel}>
          {(cur, unpinned) => {
            const step = scenes[cur].step;
            if (unpinned) {
              return (
                <div className={`bl-wrap ${s.phoneList}`}>
                  {SOLUTION.steps.map((st, i) => {
                    const sc = scenes.find((x) => x.step === i)!;
                    return (
                      <div key={i} className={s.phoneListItem} id={`solution-${i + 1}`}>
                        {i === 2 && <span id="solution-3-tabs" />}
                        <h3 id={`step-title-${i}`} className={s.stepTitle} tabIndex={-1}>
                          <span className={s.stepNo} aria-hidden="true">
                            {String(i + 1).padStart(2, "0")}
                          </span>{" "}
                          <span className="bl-sr-only">{SOLUTION.stepRead(i + 1)}</span>
                          {st.title.join(" ")}
                        </h3>
                        <p className={s.stepDesc}>{st.desc}</p>
                        <div className={s.phoneSmall}>
                          <PhoneMockup screens={[{ key: sc.screen, ...shot(sc.screen), alt: sc.alt }]} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            }
            return (
              <div className={`bl-wrap ${s.stepStage}`}>
                <div className={s.stepText}>
                  <span className={s.bar} aria-hidden="true">
                    {SOLUTION.steps.map((_, i) => (
                      <i key={i} data-state={i < step ? "done" : i === step ? "now" : undefined} />
                    ))}
                  </span>
                  <ol className={s.stepNav}>
                    {SOLUTION.steps.map((st, i) => (
                      <li key={i} className={s.stepNavItem} data-on={i === step || undefined}>
                        <h3 id={`step-title-${i}`} className={s.stepTitle} tabIndex={-1}>
                          <button type="button" className={s.stepNavBtn} onClick={() => scrollToId(STEP_CELL[i], reduced)} aria-current={i === step ? "step" : undefined}>
                            <span className={s.stepNo} aria-hidden="true">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="bl-sr-only">{SOLUTION.stepRead(i + 1)}</span>
                            {st.title.join(" ")}
                          </button>
                        </h3>
                        <p className={s.stepDesc}>{st.desc}</p>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className={s.stepPhone}>
                  <div className={s.ownChipsSlot} data-on={cur === 6 || undefined} aria-hidden={cur !== 6 ? true : undefined} inert={cur !== 6}>
                    <ChipTabs.Root className={s.ownChips} variant="neutralOutline" size="medium" contentLayout="hug" value={ownTab} onValueChange={(v) => onOwnTab(v as OwnTab)}>
                      <ChipTabs.List aria-label={SOLUTION.ownTabsLabel}>
                        {SOLUTION.ownTabs.map((t) => (
                          <ChipTabs.Trigger key={t.id} value={t.id}>
                            {t.label}
                          </ChipTabs.Trigger>
                        ))}
                      </ChipTabs.List>
                    </ChipTabs.Root>
                  </div>
                  <div className={s.stepPhoneFit}>
                    <PhoneMockup
                      screens={screens}
                      active={screenIndex(cur)}
                      overlay={
                        <span className={s.scanOverlay} data-on={cur === 0 || undefined} aria-hidden="true">
                          <img src="/assets/illust/scan-barcode-overlay.svg" alt="" />
                        </span>
                      }
                    />
                  </div>
                </div>
              </div>
            );
          }}
        </PinnedStage>
      </div>
      <div className={`bl-wrap ${s.videoBlock}`}>
        <IntroVideo />
      </div>
    </section>
  );
}

/** 차별점 — 읽는 구간(화면 60%)에 들면 한 번: 「읽은 책」 흐려짐 · 「지금 내 책장」 또렷 (V14 · W9 UX v3 #3) */
function useOnce(threshold: number) {
  const ref = useRef<HTMLDivElement>(null);
  const on = useInView(ref, { threshold, once: true });
  return [ref, on] as const;
}

/** ③ 마지막 화면 — 차별점 (모바일 왼쪽 · 1024+ 가운데 2줄) · 스크롤에 따라 「읽은 책」 흐려지고 「지금 내 책장」 밝아짐 (V14) */
export function SolutionEnd() {
  const [ref, on] = useOnce(0.6);
  return (
    <div ref={ref} className={`bl-wrap ${s.difference}`} data-on={on || undefined}>
      <ChapterOpener as="p" size="statement" lines={SOLUTION.difference.lines} wideJoin={SOLUTION.difference.wideJoin} strong={SOLUTION.difference.strong} align="wide-center" />
    </div>
  );
}
