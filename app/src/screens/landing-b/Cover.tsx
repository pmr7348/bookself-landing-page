import { useCallback, useEffect, useRef, useState } from "react";
import { COMMON } from "../../data/landing";
import { B_CH, B_COVER, B_TOC, B_TOC_NO } from "../../data/landing-b";
import { KakaoStartButton } from "../../components/custom/KakaoStartButton";
import { scrollToId, useReducedMotion, useScrollProgress } from "../../lib/motion";
import { BigLines, Sticker } from "./parts";
import { ILLUST_B } from "./assets";
import h from "./hero-r2.module.css";

/** 펼친 끝 지점 — 무대 진행 0.85 (V1 · V2) */
const OPEN_AT = 0.85;
/** 장서인 찍힘 — 진행 0.8 을 처음 넘을 때 한 번 (H-m2 · V1 마지막 박자) */
const STAMP_AT = 0.8;

/**
 * 「표지로」 · 떠 있는 「표지로」 공용 (c1 · W9 r2 #7) — ① 표지 무대의 펼친 끝(p 0.85)으로 **즉시** 옮기고 ② 거기서 맨 위까지만 부드럽게(책이 덮임)
 * → 맨 위에 닿은 뒤 표지 큰 문장(#hero-title)에 초점. 페이지 끝에서 맨 위까지 긴 부드러운 스크롤 동안 ③ 쪽 넘김 · 판 덮기 · 노선이 번쩍이지 않게.
 * 움직임 줄이기 = 즉시 맨 위 + 초점.
 */
export function backToCover(reduced: boolean) {
  const focus = () => requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById("hero-title")?.focus({ preventScroll: true })));
  const stage = document.querySelector<HTMLElement>("[data-cover-stage]");
  if (reduced || !stage) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return focus();
  }
  const top = stage.getBoundingClientRect().top + window.scrollY;
  const openEnd = top + (stage.offsetHeight - window.innerHeight) * OPEN_AT;
  if (window.scrollY > openEnd) window.scrollTo({ top: openEnd, behavior: "instant" });
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!("onscrollend" in window)) return void setTimeout(focus, 1200);
    // 맨 위에 닿은 scrollend 에서만 초점 · 사용자가 스크롤로 끊으면(휠 · 터치 · 키) 대기만 풂 (r2 W9 2차 N2)
    const stop = () => {
      removeEventListener("scrollend", onEnd);
      removeEventListener("wheel", stop);
      removeEventListener("touchstart", stop);
      removeEventListener("keydown", stop);
    };
    const onEnd = () => {
      if (window.scrollY > 2) return;
      stop();
      focus();
    };
    addEventListener("scrollend", onEnd);
    addEventListener("wheel", stop, { passive: true, once: true });
    addEventListener("touchstart", stop, { passive: true, once: true });
    addEventListener("keydown", stop, { once: true });
  });
}

/**
 * 표지 → 면지 · 차례 (W2 r2 7장 히어로 보강 · V1) — sticky 무대 200svh.
 * 진행 p: 0 ~ .15 닫힘 안내 사라짐 · .15 ~ .6 표지 겉면 scaleX 1 → 0(책등 축) · (1024+) .6 ~ .85 왼쪽 판 + 면지가 펼쳐지고 책 묶음이 W/2 만큼 옮김 · 펼침 안내 나타남.
 * 첫 화면 = 닫힌 표지 · 책상 · 카카오 · 닫힘 안내 (새 움직임 0 · 새 요청 0). 면지 무늬 · 장서표 그림 · 장서인은 첫 화면 뒤에(data-late).
 * 차례 = 목록 링크 4(키보드 · 화면 읽기) + 책등 선반(포인터 전용 · aria-hidden · tabIndex -1). 움직임 줄이기 = 표지 → 카카오 → 차례 쪽 → 차례 안내가 흐름으로.
 */
export function Cover() {
  const reduced = useReducedMotion();
  const stage = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [late, setLate] = useState(false);
  const onP = useCallback((p: number) => {
    setOpen(p >= 0.5);
    if (p > 0) setLate(true);
    if (p >= STAMP_AT) setStamped(true);
  }, []);
  useScrollProgress(stage, "pin", onP);

  // 펼친 면 그림은 첫 화면을 다 받은 뒤 (첫 화면 2초 · 스크롤을 시작하면 바로)
  useEffect(() => {
    let t = 0;
    const go = () => {
      t = window.setTimeout(() => setLate(true), 600);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => {
      window.removeEventListener("load", go);
      clearTimeout(t);
    };
  }, []);

  const openBook = () => {
    const el = stage.current;
    if (!el) return;
    if (reduced) return scrollToId("toc", true);
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * OPEN_AT, behavior: "smooth" });
  };

  const goChapter = (id: string) => {
    history.replaceState(null, "", `#${id}`);
    scrollToId(id, reduced);
    document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
  };

  const flat = reduced;
  return (
    <header
      className={h.stage}
      ref={stage}
      data-cover-stage=""
      data-flat={flat || undefined}
      data-open={open || undefined}
      data-stamped={stamped || undefined}
      data-late={late || undefined}
      data-seed-color-mode="dark-only"
    >
      <div className={h.pin}>
        <div className={h.bundle}>
          <div className={h.book}>
            {/* 오른쪽 쪽 = 차례 — 표지 아래 처음부터 깔려 있음 */}
            <nav id="toc" className={h.toc} aria-label={B_TOC.label} inert={!open && !flat} data-seed-color-mode="light-only">
              <p className={h.tocTitle} aria-hidden="true">
                {B_TOC.label}
              </p>
              <ol className={h.tocList}>
                {B_TOC.chapters.map((c, i) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      className={h.tocRow}
                      data-ch={c.no}
                      onClick={(e) => {
                        e.preventDefault();
                        goChapter(c.id);
                      }}
                    >
                      <span className={h.tocLine}>
                        <span className={h.tocText}>
                          <span className={h.tocNo}>{B_TOC_NO(c.no)}</span> <span className={h.tocName}>{c.short}</span>
                        </span>
                        <span className={h.tocLeader} aria-hidden="true" />
                        <span className={h.tocPageNo} aria-hidden="true">
                          {B_CH[i].page}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              {/* 책등 선반 — 목록과 같은 일(포인터 전용) */}
              <div className={h.shelf} aria-hidden="true">
                <div className={h.shelfUnit}>
                  <div className={h.spines}>
                    {B_TOC.chapters.map((c) => (
                      <a
                        key={c.id}
                        href={`#${c.id}`}
                        tabIndex={-1}
                        className={h.spine}
                        data-ch={c.no}
                        data-spine={c.spine}
                        draggable={false}
                        onClick={(e) => {
                          e.preventDefault();
                          goChapter(c.id);
                        }}
                      >
                        <span className={h.spineNo}>{c.no}</span>
                        <span className={h.spineName}>{c.short}</span>
                      </a>
                    ))}
                  </div>
                  <span className={h.shelfBoard} />
                </div>
              </div>
            </nav>

            {/* 1024+ 왼쪽 판(앞표지 안쪽) + 면지 + 장서표 — 장식 */}
            <div className={h.leaf} aria-hidden="true">
              <div className={h.endpaper}>
                <div className={h.plate}>
                  <p className={h.plateMark}>{B_TOC.plateMark}</p>
                  <p className={h.plateOwner}>{B_TOC.plateOwner}</p>
                  <p className={h.plateVol}>{B_COVER.vol}</p>
                  <span className={h.plateSlot}>{late && <Sticker src={ILLUST_B.sealStamp} kind="seal" label={B_COVER.seal} className={h.plateSeal} />}</span>
                </div>
              </div>
            </div>

            {/* 표지 겉면 */}
            <div className={h.front} inert={open && !flat}>
              <div className={h.frontInner}>
                <p className={h.kicker}>{B_COVER.kicker}</p>
                <div className={h.art}>
                  <img src={ILLUST_B.coverArt} alt="" fetchPriority="high" decoding="async" />
                </div>
                <h1 id="hero-title" className={h.title} tabIndex={-1}>
                  <BigLines lines={B_COVER.title} accent={B_COVER.accent} />
                </h1>
                <p className={h.brand}>
                  <img src="/assets/brand/app-icon.svg" alt="" width={24} height={24} />
                  <span>{COMMON.brand}</span>
                  <span className={h.vol} aria-hidden="true">
                    {B_COVER.vol}
                  </span>
                </p>
              </div>
              <span className={h.shade} aria-hidden="true" />
              {!flat && <button type="button" className={h.frontBtn} aria-label={B_COVER.open} aria-controls="toc" onClick={openBook} />}
            </div>
          </div>

          <img className={h.deskStack} src={ILLUST_B.deskStack} alt="" aria-hidden="true" loading="lazy" />

          <div id="hero-start" className={h.cta}>
            <KakaoStartButton size="large" where="cover" />
          </div>
          {/* 안내 한 자리 — 닫힘(표지) · 펼침(차례)이 나눠 씀 (7-5) */}
          <div className={h.hint} aria-hidden="true">
            {!flat && <p className={h.hintClosed}>{B_COVER.hint}</p>}
            <p className={h.hintOpen}>{B_TOC.hint}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
