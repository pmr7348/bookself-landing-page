import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { ChipTabs } from "@seed-design/react";
import { COMMON, SOLUTION, crop, shot } from "../../data/landing";
import { B_COVER, B_CH, B_MARK, B_PAGE, B_SOLUTION, B_TOTAL } from "../../data/landing-b";
import { ChapterMark } from "../../components/custom/ChapterMark";
import { PinnedStage } from "../../components/custom/PinnedStage";
import { PhoneMockup } from "../../components/custom/PhoneMockup";
import { scrollToId, subscribe, useReducedMotion } from "../../lib/motion";
import { IntroVideo } from "./IntroVideo";
import { Metro } from "./Metro";
import { ChapterTitle, MarkName, Reveal, Sticker } from "./parts";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";
import r from "./solution-r2.module.css";

/** 소유 탭 3 — 탭 순서 = 서비스 탭 순서 (내 책 · 빌린 책 · 사고 싶은 책) · 대체 텍스트 원본은 SOLUTION.ownTabs (B3-47 · 48 · 51) */
const OWN_SCREENS = SOLUTION.ownTabs.map((t, i) => ({ id: t.id, label: t.label, screen: t.screen, alt: B_SOLUTION.ownAlts[i] }));

/** ③ 「내 서재 Vol.01」 하위 화면 14 — 장면표 한 곳(SOLUTION.scenes · W5 r3 14-1 · W2 r3 1-4-1) · 목록 장면 alt = 소유 탭 alt */
const SCENES = SOLUTION.scenes.map((sc) => ({ ...sc, alt: sc.own !== undefined ? OWN_SCREENS[sc.own].alt : (sc.alt ?? "") }));
/** 단계 첫 장면 [0, 3, 6, 12] · 그 칸 id */
const STEP_START = SOLUTION.steps.map((_, st) => SCENES.findIndex((sc) => sc.step === st));
const STEP_CELL = STEP_START.map((i) => SCENES[i].id as string);
/**
 * 소유 탭 — 스크롤이 고르는 값 (r3 1-4-3): 3단계 첫 목록 장면(내 책)부터 켜짐 · 반납 질문 · 기록 단계는 바로 앞 탭(빌린 책) 값.
 * 관리 창(장면 6)은 자리만(undefined) · 3단계 밖도 undefined.
 */
const TAB_OF: (number | undefined)[] = (() => {
  let last: number | undefined;
  return SCENES.map((sc) => {
    if (sc.step !== 2) return undefined;
    if (sc.own !== undefined) last = sc.own;
    return last;
  });
})();
/** 탭 값 → 그 탭 목록 장면 칸 (직접 고르면 이 화면) */
const OWN_SCENE = OWN_SCREENS.map((_, k) => SCENES.findIndex((sc) => sc.own === k));
/** ③-2 돋보기 쪽지 장면 (register--already-registered) */
const ZOOM = SCENES.findIndex((sc) => sc.zoom);
const PHONE_ID = "solution-phone";
const FLOW_PHONE_ID = "solution-phone-flow";
/** 흐르는 쪽 3번 쪽 — 해시로 오면 그 탭 (기록 단계는 빌린 책 안의 흐름) */
const FLOW_TAB_OF_HASH: Record<string, number> = { "solution-3-borrowed": 1, "solution-3-record": 1, "solution-3-wish": 2 };

/** 1024+ 인가 — 고정 무대 왼쪽 쪽을 단계 목록(1024+) / 한 쪽 글(1023 이하)로 나눔 */
function useWide() {
  const q = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

/**
 * 3장 (③ · 밤) — 속표지(바코드 라벨) → 펼친 책 「내 서재 Vol.01」(고정 무대 · 단계 경계 = 쪽 넘김 V11) → 노선도 → (영상 — v3 전 숨김).
 * 1024+: 왼쪽 쪽 = 이 장의 차례(세로 단계 목록 · 지금 단계만 펼침) / 오른쪽 쪽 = 휴대폰 (W2 r2 4-2).
 * 1023 이하: 한 쪽(글 위 · 3단계는 소유 탭 자리 · 휴대폰 아래 높이 맞춤) (4-3).
 * 무대는 모바일 높이 ≥ 740 · 데스크톱 ≥ 716 에서만 고정 — 아니면 흐르는 쪽 4장(2번 쪽 쪽지 · 3번 쪽 탭 늘 켜짐 + 반쪽 휴대폰 · r3 1-4-4 · 1-4-5).
 * 소유 탭(r3 1-4-3): 스크롤 연동(장면 7 내 책 · 8 ~ 10 빌린 책 · 11 사고 싶은 책) · 누르면 「직접 고름」 — 장면이 바뀌면 풀림 · 같은 탭 다시 눌러도 그 목록 화면.
 * 장면 4: 돋보기 쪽지 + 한 줄 평 노랑 띠(휴대폰 안 · 쪽지 안 같은 박자 · 처음 한 번만 자람 · M3 · 명세 r3-3).
 */
export function SolutionB() {
  const reduced = useReducedMotion();
  const wide = useWide();
  const ch = B_CH[2];
  const screens = SCENES.map((sc, i) => ({ key: `b-${i}`, ...shot(sc.screen), alt: sc.alt }));

  // 쪽 넘김 방향 (10-2 a1) — 앞으로 = 책등 축에서 펼침 · 되넘김 = 거울 방향
  const [flip, setFlip] = useState<{ step: number; dir?: "fwd" | "back" }>({ step: 0 });
  // 직접 고른 소유 탭 (null = 스크롤 연동)
  const [picked, setPicked] = useState<number | null>(null);
  // 흐르는 쪽 3번 쪽의 탭 (늘 켜짐 · 처음 내 책)
  const [flowOwn, setFlowOwn] = useState(0);
  // 돋보기 쪽지 — 장면 3(검색 결과)에 들어오면 미리 받음 · 띠가 한 번 다 자라면 그 뒤로는 끝값
  const [zoomWanted, setZoomWanted] = useState(false);
  const [zoomSeen, setZoomSeen] = useState(false);

  const onActive = useCallback((i: number) => {
    const step = SCENES[i].step;
    setFlip((f) => (f.step === step ? f : { step, dir: step > f.step ? "fwd" : "back" }));
    setPicked(null); // 장면이 바뀌면 직접 고름 풀림 (r3 — 반납 · 기록 장면이 가려지는 막다른 길 방지)
    if (i >= ZOOM - 1) setZoomWanted(true);
  }, []);
  const grown = useCallback(() => setZoomSeen(true), []);

  return (
    <section id="ch-3" className={`${s.chapter} ${s.underSheet}`} data-tone="night" data-seed-color-mode="dark-only" aria-labelledby="ch-3-title">
      <ChapterMark no="3" total={B_TOTAL} name={<MarkName no={3} />} tone="night" />
      <div className="bl-wrap">
        <ChapterTitle no={3} id="ch-3-title" lines={ch.title} accent={ch.accent} page={ch.page} kicker={ch.kicker} sub={ch.sub} sticker={<Sticker src={ILLUST_B.barcode} kind="barcode" label={B_COVER.isbn} />} />
        <p className={s.exampleNote}>{COMMON.exampleNote}</p>
      </div>
      <PinnedStage
        count={SCENES.length}
        sceneHeight="--blb-scene"
        ids={SCENES.map((sc) => sc.id)}
        tone="night"
        label={SOLUTION.stepsLabel}
        onActive={onActive}
        unpinQuery="(max-width: 1023px) and (max-height: 739px), (min-width: 1024px) and (max-height: 715px)"
      >
        {(cur, unpinned) => {
          if (unpinned) {
            return (
              <ol className={`bl-wrap ${s.flowPages}`} data-seed-color-mode="light-only">
                {SOLUTION.steps.map((_, i) => {
                  const sc = SCENES[STEP_START[i]];
                  const flowScreens =
                    i === 2
                      ? OWN_SCREENS.map((o) => ({ key: o.screen, ...shot(o.screen), alt: o.alt }))
                      : [{ key: sc.screen, ...shot(sc.screen), alt: sc.alt }];
                  // 이 쪽에 속한 장면 칸 id (해시 · 독자 카드 링크 도착점 — 흐르는 쪽은 쪽 머리에)
                  const anchors = SCENES.filter((x) => x.step === i && x.id && x.id !== STEP_CELL[i]).map((x) => x.id as string);
                  return (
                    <Reveal as="li" key={i} className={s.flowPage} id={STEP_CELL[i]}>
                      {anchors.length > 0 && (
                        // 쪽 머리 도착점 — 쪽 격자 칸을 차지하지 않게 겹으로 (빈 간격 생기지 않음)
                        <div className={r.flowAnchors}>
                          {anchors.map((a) => (
                            <span key={a} id={a} className={s.anchor} />
                          ))}
                        </div>
                      )}
                      <div className={r.flowText}>
                        <StepText
                          step={i}
                          stepOf
                          onTitleFocus={
                            i === 2
                              ? () => {
                                  // 독자 카드 링크 · 해시로 도착(#solution-3-borrowed · -record · -wish) → 그 탭을 보여 줌
                                  const t = FLOW_TAB_OF_HASH[location.hash.slice(1)];
                                  if (t !== undefined) setFlowOwn(t);
                                }
                              : undefined
                          }
                        />
                        {i === 0 && <Webcam className={r.flowWebcam} />}
                        {i === 2 && <OwnTabs value={flowOwn} onChange={setFlowOwn} controls={FLOW_PHONE_ID} on />}
                      </div>
                      <div className={s.flowPhone} id={i === 2 ? FLOW_PHONE_ID : undefined}>
                        <PhoneMockup
                          screens={flowScreens}
                          active={i === 2 ? flowOwn : 0}
                          overlay={
                            i === 0 ? (
                              <span className={s.scanOverlay} data-on aria-hidden="true">
                                <img src="/assets/illust/scan-barcode-overlay.svg" alt="" />
                              </span>
                            ) : undefined
                          }
                        />
                      </div>
                      {i === 1 && (
                        <figure className={r.addendum} data-kind="slip">
                          <Slip variant="static" alt={B_SOLUTION.addenda.oneliner.alt} />
                          <AddendumCaption note={B_SOLUTION.addenda.oneliner.note} />
                        </figure>
                      )}
                      {i === 2 && (
                        <figure className={r.addendum} data-kind="half">
                          <PhoneMockup size="half" caption={false} screens={[{ key: "flow-return-record", ...crop(B_SOLUTION.addenda.record.crop), alt: B_SOLUTION.addenda.record.alt }]} />
                          <AddendumCaption note={B_SOLUTION.addenda.record.note} />
                        </figure>
                      )}
                      <p className={s.pageNo} aria-hidden="true">
                        {B_PAGE(B_SOLUTION.pages[i][0])}
                      </p>
                    </Reveal>
                  );
                })}
              </ol>
            );
          }
          const step = SCENES[cur].step;
          const tabScene = TAB_OF[cur];
          const ownOn = tabScene !== undefined;
          const ownValue = picked ?? tabScene ?? 0;
          // 휴대폰: 직접 고른 탭이 있으면 그 탭 목록 화면 · 아니면 지금 장면
          const active = ownOn && picked !== null ? OWN_SCENE[picked] : cur;
          const zoomOn = cur === ZOOM && active === ZOOM;
          const leafDir = flip.step === step ? flip.dir : undefined;
          const ownTabs = step === 2 && <OwnTabs value={ownValue} onChange={setPicked} controls={PHONE_ID} on={ownOn} />;
          return (
            <div className={`bl-wrap ${s.bookStage}`}>
              <div className={s.spread} data-seed-color-mode="light-only">
                <div className={`${s.leftPage} ${r.leftPage}`}>
                  <p className={s.runningHead} aria-hidden="true">
                    <span>{B_SOLUTION.runningHead}</span>
                    <span>{B_MARK(3)}</span>
                  </p>
                  {wide ? (
                    <nav className={r.stepList} aria-label={B_SOLUTION.chipsLabel}>
                      <ol>
                        {SOLUTION.steps.map((st, i) => (
                          <li key={i}>
                            {i === step ? (
                              <div className={r.rowNow} aria-current="step">
                                <span className={r.no} aria-hidden="true">
                                  {i + 1}
                                </span>
                                {/* 쪽 넘김 잎 — 펼친 행 내용만 새 잎으로 (scaleX · 회전 0 · 목록 틀은 그대로) */}
                                <div key={step} className={`${s.leaf} ${r.leaf}`} data-flip={leafDir ? true : undefined} data-dir={leafDir}>
                                  <StepText step={i} />
                                  {i === 0 && <Webcam className={r.rowWebcam} />}
                                  {ownTabs}
                                </div>
                              </div>
                            ) : (
                              <button type="button" className={r.row} onClick={() => scrollToId(STEP_CELL[i], reduced)}>
                                <span className={r.no} aria-hidden="true">
                                  {i + 1}
                                </span>
                                <span className={r.rowTitle}>{st.title.join(" ")}</span>
                                <span className={r.chev} aria-hidden="true">
                                  ›
                                </span>
                              </button>
                            )}
                          </li>
                        ))}
                      </ol>
                    </nav>
                  ) : (
                    <div key={step} className={`${s.leaf} ${r.leaf}`} data-flip={leafDir ? true : undefined} data-dir={leafDir}>
                      <StepText step={step} stepOf />
                      {ownTabs}
                    </div>
                  )}
                  <p className={s.pageNo} aria-hidden="true">
                    {B_PAGE(B_SOLUTION.pages[step][0])}
                  </p>
                </div>
                <div className={s.rightPage}>
                  <div className={s.phoneFit} id={PHONE_ID}>
                    <PhoneMockup
                      screens={screens}
                      active={active}
                      overlay={
                        <>
                          <span className={s.scanOverlay} data-on={cur === 0 || undefined} aria-hidden="true">
                            <img src="/assets/illust/scan-barcode-overlay.svg" alt="" />
                          </span>
                          {/* 휴대폰 안 한 줄 평 강조 띠 — 캡처 % 좌표(B-E13 · 명세 r3-0) · 쪽지 띠와 같은 박자 */}
                          <span className={r.phoneBar} data-on={zoomOn || undefined} data-grow={(!zoomSeen && !reduced) || undefined} aria-hidden="true" />
                        </>
                      }
                      float={zoomWanted ? <Slip variant="stage" on={zoomOn} grow={!zoomSeen && !reduced} onGrown={grown} /> : undefined}
                    />
                  </div>
                  <p className={`${s.pageNo} ${s.pageNoRight}`} aria-hidden="true">
                    {B_PAGE(B_SOLUTION.pages[step][1])}
                  </p>
                </div>
              </div>
            </div>
          );
        }}
      </PinnedStage>
      <div className="bl-wrap">
        <Metro />
        {/* r3 F4 — 새 영상(v3) 전에는 블록을 그리지 않음 (SOLUTION.video.show) */}
        {SOLUTION.video.show && (
          <div className={s.videoBlock}>
            <IntroVideo />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * 돋보기 쪽지 (r3 1-4-4 · 정보 · 누를 수 없음) — 꼬리표 「나만 보는 한 줄 평」 + 크롭 zoom-oneliner + 노랑 띠.
 * stage: 고정 무대 휴대폰 위(화면 폭 × 1.08 · 화면 56%) · aria-hidden(뜻은 장면 4 대체 텍스트) · 받기 전엔 그리지 않음 · 실패 → 없음.
 * static: 흐르는 쪽 2번 쪽 덧붙임(늘 보임 · 이미지 alt 읽힘 · 실패 → 비율 자리 + 대체 텍스트).
 */
function Slip({ variant, on, grow, onGrown, alt = "" }: { variant: "stage" | "static"; on?: boolean; grow?: boolean; onGrown?: () => void; alt?: string }) {
  const [st, setSt] = useState<"loading" | "ready" | "failed">("loading");
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = img.current;
    if (el?.complete) setSt(el.naturalWidth > 0 ? "ready" : "failed"); // 캐시에서 바로 온 경우
  }, []);
  if (variant === "stage" && st === "failed") return null;
  const stage = variant === "stage";
  return (
    <div
      className={r.slip}
      data-variant={variant}
      data-ready={st === "ready" || undefined}
      data-on={stage ? on || undefined : true}
      data-grow={stage ? grow || undefined : undefined}
      aria-hidden={stage ? true : undefined}
    >
      <p className={r.slipTag}>{B_SOLUTION.zoom.tag}</p>
      <div className={r.slipCrop}>
        <img
          ref={img}
          {...crop(B_SOLUTION.zoom.crop)}
          alt={stage ? B_SOLUTION.zoom.alt : alt}
          loading={stage ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          onLoad={() => setSt("ready")}
          onError={() => setSt("failed")}
        />
        <span
          className={r.slipBar}
          aria-hidden="true"
          onTransitionEnd={(e) => {
            if (e.propertyName === "scale" && on) onGrown?.();
          }}
        />
      </div>
    </div>
  );
}

/** 흐르는 쪽 덧붙임 캡션 — 「(문구) · 예시 화면」 (웹캠 캡션과 같은 틀 · 모든 폭) */
function AddendumCaption({ note }: { note: string }) {
  return (
    <figcaption className={r.addCaption}>
      {note} <span className={r.exampleTag}>{COMMON.example}</span>
    </figcaption>
  );
}

/** 단계 글 — (「단계 n / 4」 · 1023 이하 · 흐르는 쪽) · 단계 제목(뜻 단위 줄) · 설명 */
function StepText({ step, stepOf, onTitleFocus }: { step: number; stepOf?: boolean; onTitleFocus?: () => void }) {
  const st = SOLUTION.steps[step];
  return (
    <div className={s.stepText}>
      {stepOf && (
        <p className={s.stepOf} aria-hidden="true">
          {B_SOLUTION.stepOf(step + 1)}
        </p>
      )}
      <h3 id={`step-title-${step}`} className={`${s.stepTitle} ${r.stepTitle}`} tabIndex={-1} onFocus={onTitleFocus}>
        <span className="bl-sr-only">{SOLUTION.stepRead(step + 1)}</span>
        {st.title.map((l, j) => (
          <Fragment key={j}>
            <span className={r.titleLine}>{l}</span>
            {j < st.title.length - 1 ? " " : null}
          </Fragment>
        ))}
      </h3>
      <p className={s.stepDesc}>{st.desc}</p>
    </div>
  );
}

/** 1단계 웹캠 창 (1024+ · 정보 · 누를 수 없음) — 16:10 브라우저 창 틀 · 「노트북 웹캠으로도 스캔해요 · 예시 화면」 */
function Webcam({ className }: { className?: string }) {
  return (
    <figure className={`${s.webcam} ${className ?? ""}`}>
      <div className={s.webcamFrame}>
        <i aria-hidden="true" />
        <img {...shot("register--webcam")} alt={B_SOLUTION.webcam.alt} loading="lazy" decoding="async" />
      </div>
      <figcaption>
        {B_SOLUTION.webcam.note} <span className={s.webcamTag}>{COMMON.example}</span>
      </figcaption>
    </figure>
  );
}

/**
 * 소유 탭 (SEED ChipTabs · neutralOutline · medium · hug) + 안내 줄 — 누르면 휴대폰 화면이 바로 바뀜 (W2 r2 4-2 · 4-5).
 * on=false(관리 창 장면 · 탭 장면 밖): 자리는 그대로 · 투명도 0 + inert + aria-hidden (레이아웃 밀림 0).
 */
function OwnTabs({ value, onChange, controls, on }: { value: number; onChange: (v: number) => void; controls: string; on: boolean }) {
  return (
    <div className={r.ownSlot} data-on={on || undefined} aria-hidden={on ? undefined : true} inert={!on}>
      <ChipTabs.Root
        className={r.ownTabs}
        variant="neutralOutline"
        size="medium"
        contentLayout="hug"
        value={OWN_SCREENS[value].id}
        onValueChange={(v) => onChange(Math.max(0, OWN_SCREENS.findIndex((o) => o.id === v)))}
      >
        <ChipTabs.List aria-label={B_SOLUTION.ownLabel}>
          {OWN_SCREENS.map((o) => (
            // 같은 탭 다시 누름도 그 목록 화면으로 (onValueChange 는 같은 값에서 안 불림 · r3 1-4-3 · M1)
            <ChipTabs.Trigger key={o.id} value={o.id} aria-controls={controls} onClick={() => onChange(OWN_SCREENS.findIndex((x) => x.id === o.id))}>
              {o.label}
            </ChipTabs.Trigger>
          ))}
        </ChipTabs.List>
      </ChipTabs.Root>
      <p className={r.ownHint}>{B_SOLUTION.ownHint}</p>
    </div>
  );
}

/** ③ 마지막 화면 — 차별점 · 「지금 내 책장」 아래 형광 밑줄이 문장이 화면 70% → 45% 를 지나는 동안 자람 (V16) */
export function DifferenceB() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return void el.style.setProperty("--hl", "1");
    let max = 0;
    return subscribe(() => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const mid = r.top + r.height / 2;
      const p = Math.min(1, Math.max(0, (vh * 0.7 - mid) / (vh * 0.25)));
      if (p > max) {
        max = p;
        el.style.setProperty("--hl", p.toFixed(3));
      }
    });
  }, []);
  const d = B_SOLUTION.difference;
  return (
    <div ref={ref} className={`bl-wrap ${s.difference}`}>
      <p className={s.diffText}>
        {d.lines.map((l, i) => {
          const joinWide = d.wideJoin.includes(i);
          return (
            <span key={i} className={s.diffLine} data-join={joinWide || undefined}>
              {l.includes(B_SOLUTION.differenceAccent) ? (
                <>
                  <em className={`${s.accent} ${s.accentGrow}`}>{B_SOLUTION.differenceAccent}</em>
                  {l.replace(B_SOLUTION.differenceAccent, "")}
                </>
              ) : (
                l
              )}
              {i < d.lines.length - 1 ? " " : ""}
            </span>
          );
        })}
      </p>
    </div>
  );
}
