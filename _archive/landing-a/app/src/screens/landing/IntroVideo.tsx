import { useEffect, useRef, useState } from "react";
import { Accordion, ActionButton, Icon, PrefixIcon, ProgressCircle } from "@seed-design/react";
import { GlyphChevronDown, GlyphVideoPause, GlyphVideoPlay, GlyphVideoSoundOff, GlyphVideoSoundOn } from "../../lib/glyphs";
import { SOLUTION } from "../../data/landing";
import { useInView, useReducedMotion } from "../../lib/motion";
import s from "./landing.module.css";

type State = "idle" | "loading" | "playing" | "paused" | "ended" | "error" | "manual";
const V = SOLUTION.video;

/**
 * 소개 영상 — 화면에 25% 들어오면 그때 불러와 음소거 자동 재생 · 나가면 일시정지 · 한 번 재생 후 멈춤 · 끝나면 「다시 보기」.
 * 움직임 줄이기 · 자동 재생이 막히면 「영상 보기」. 기본 controls 막대 없음 (W2 L16 · 6장 · 7장 · T01).
 */
export function IntroVideo() {
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("idle");
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);
  const playedOnce = useRef(false); // 끝까지 본 영상은 다시 자동 재생하지 않음 (W9 UX 2차 2-1)
  const loaded = useRef(false);
  const near = useInView(box, { rootMargin: "100% 0px", once: true });

  const load = () => {
    const v = vid.current!;
    if (!loaded.current) {
      v.src = "/assets/media/bookself-intro-60s-v2.mp4"; // 2026-11-19 자막 #4 · #13 다시 렌더 (assets/processed/promo-video)
      loaded.current = true;
    }
  };
  const play = async (byUser = false) => {
    const v = vid.current!;
    load();
    setState("loading");
    try {
      await v.play();
    } catch {
      setState(byUser ? "error" : "manual"); // 자동 재생 거절은 오류 아님 (W2 7장)
    }
  };

  useEffect(() => {
    const el = box.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        const v = vid.current!;
        if (e.intersectionRatio >= 0.25) {
          if (reduced) {
            setState((st) => (st === "idle" ? "manual" : st));
            return;
          }
          if (!userPaused.current && !playedOnce.current && v.paused && !v.ended) void play();
        } else if (!v.paused) v.pause();
      },
      { threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  const toggle = () => {
    const v = vid.current!;
    if (state === "playing") {
      userPaused.current = true;
      v.pause();
    } else {
      userPaused.current = false;
      if (state === "ended") v.currentTime = 0;
      void play(true);
    }
  };

  const showPlayIcon = state !== "playing" && state !== "loading";
  const centerLabel = state === "playing" ? V.pause : V.play;

  return (
    <div className={s.video}>
      <div className={s.videoHead}>
        <h3 className={s.videoTitle}>{V.title}</h3>
        <span className={s.edNo} aria-hidden="true">
          {V.tag}
        </span>
      </div>
      <div ref={box} className={s.videoFrame} data-state={state}>
        <video
          ref={vid}
          className={s.videoEl}
          poster={near ? "/assets/media/poster.webp" : undefined}
          muted={muted}
          playsInline
          preload="none"
          aria-label={V.label}
          onPlaying={() => setState("playing")}
          onPause={() => setState((st) => (st === "ended" ? st : "paused"))}
          onWaiting={() => setState("loading")}
          onEnded={() => {
            playedOnce.current = true;
            const v = vid.current!;
            loaded.current = false;
            v.removeAttribute("src");
            v.load(); // 포스터로 되돌림
            setState("ended");
          }}
          onError={() => loaded.current && setState("error")}
        />
        {state === "error" ? (
          <div className={s.videoError} role="status">
            <p>{V.error}</p>
            <ActionButton variant="neutralOutline" size="small" onClick={() => void play(true)}>
              {V.retry}
            </ActionButton>
          </div>
        ) : (
          <div className={s.videoCenter}>
            {state === "loading" ? (
              <span className={s.videoLoading} role="status">
                <ProgressCircle.Root size="40" tone="staticWhite" aria-hidden="true"><ProgressCircle.Track /><ProgressCircle.Range /></ProgressCircle.Root>
                <span className="bl-sr-only">{V.loading}</span>
              </span>
            ) : state === "manual" || state === "ended" || state === "idle" ? (
              <ActionButton variant="neutralSolid" size="large" layout="iconOnly" aria-label={state === "ended" ? V.replay : V.play} onClick={toggle} className={s.videoToggle}>
                <Icon svg={GlyphVideoPlay} />
              </ActionButton>
            ) : (
              <ActionButton variant="neutralSolid" size="large" layout="iconOnly" aria-label={centerLabel} onClick={toggle} className={s.videoToggle} data-dim={state === "playing" || undefined}>
                <Icon svg={showPlayIcon ? GlyphVideoPlay : GlyphVideoPause} />
              </ActionButton>
            )}
          </div>
        )}
        {state !== "error" && (
          <div className={s.videoSound}>
            <ActionButton
              variant="neutralSolid"
              size="small"
              onClick={() => {
                const v = vid.current!;
                v.muted = !muted;
                setMuted(!muted);
                if (muted && v.paused) void play(true);
              }}
            >
              <PrefixIcon svg={muted ? GlyphVideoSoundOff : GlyphVideoSoundOn} />
              {muted ? V.soundOn : V.soundOff}
            </ActionButton>
          </div>
        )}
      </div>
      <p className={s.videoCaption}>{V.caption}</p>
      <Accordion.Root className={s.transcript} variant="inline" size="medium">
        <Accordion.Item value="t">
          <Accordion.Header>
            <Accordion.Trigger>
              <Accordion.Title>{V.transcriptOpen}</Accordion.Title>
              <Accordion.SuffixIcon>
                <Icon svg={GlyphChevronDown} />
              </Accordion.SuffixIcon>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content>
            <Accordion.Body>
              <ol className={s.transcriptList}>
                {V.transcript.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
            </Accordion.Body>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </div>
  );
}
