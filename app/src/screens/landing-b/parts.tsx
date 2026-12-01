import { Fragment, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { useInView } from "../../lib/motion";
import { B_CHAPTER_READ, B_MARK_LEAD, B_MARK_NAME, B_PAGE } from "../../data/landing-b";
import { ILLUST_B } from "./assets";
import s from "./b.module.css";

/** 큰 문장 한 줄 안의 강조 낱말 하나 — 명조 400 + 형광 밑줄 (B 7-1 · nowrap) */
export function Accent({ line, word }: { line: string; word?: string }) {
  if (!word || !line.includes(word)) return <>{line}</>;
  const [a, b] = line.split(word);
  return (
    <>
      {a}
      <em className={s.accent}>{word}</em>
      {b}
    </>
  );
}

/** 큰 문장 — 줄마다 span(뜻 단위) · 강조 낱말은 한 번만 */
export function BigLines({ lines, accent }: { lines: readonly string[]; accent?: string }) {
  let used = false;
  return (
    <>
      {lines.map((l, i) => {
        const hit = !used && accent && l.includes(accent);
        if (hit) used = true;
        return (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className={s.line} style={{ "--i": i } as CSSProperties}>
              {hit ? <Accent line={l} word={accent} /> : l}
            </span>
          </Fragment>
        );
      })}
    </>
  );
}

/** 화면에 들어오면 한 번 data-shown */
export function Reveal({ as: Tag = "div", className, children, threshold = 0.25, ...rest }: { as?: ElementType; className?: string; children: ReactNode; threshold?: number; [k: string]: unknown }) {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { threshold, once: true });
  return (
    <Tag ref={ref} className={className} data-shown={shown || undefined} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * 장 속표지 판 (r2 · W2 r2 3장 · 2026-11-19) — 진짜 책 속표지: 가운데 축 하나에 장 이름 → 채운 명조 장 번호 → 장 색 괘선 → (머리말) → 큰 문장 → 부제 → 쪽 번호 · 종이 결 · 소유물은 오른쪽 위 모서리 칸 0 ~ 1개
 */
export function ChapterTitle({
  no,
  id,
  lines,
  accent,
  page,
  kicker,
  sub,
  sticker,
}: {
  no: number;
  id: string;
  lines: readonly string[];
  accent?: string;
  page: number;
  kicker?: string;
  sub?: string | readonly string[];
  sticker?: ReactNode;
}) {
  return (
    <Reveal className={`${s.titlePlate} ${s.r2}`} threshold={0.2} data-no={no}>
      {sticker && <div className={s.plateSticker}>{sticker}</div>}
      <p className={s.plateMark} aria-hidden="true">
        {B_MARK_NAME(no)}
      </p>
      <p className={s.plateNo} aria-hidden="true">
        {no}
      </p>
      <span className={s.plateRule} aria-hidden="true" />
      {kicker && <p className={s.plateKicker}>{kicker}</p>}
      <h2 id={id} className={s.plateTitle} tabIndex={-1}>
        <span className="bl-sr-only">{B_CHAPTER_READ(no)}</span>
        <BigLines lines={lines} accent={accent} />
      </h2>
      {sub && <p className={s.plateSub}>{typeof sub === "string" ? sub : sub.map((l, i) => <span key={i} className={s.subLine}>{l}{i < sub.length - 1 ? " " : ""}</span>)}</p>}
      <p className={s.platePage} aria-hidden="true">
        {B_PAGE(page)}
      </p>
    </Reveal>
  );
}

/** 스티커 · 도장 — 장식 그림(누를 수 없음 · DOM 회전 0 · 기울기는 SVG 안) · 글자는 그림 위 DOM 으로 얹음(kind 마다 글자 자리) */
export function Sticker({ src, kind, label, className }: { src: string; kind: "seal" | "x2" | "returned" | "barcode" | "virtual" | "example"; label?: string; className?: string }) {
  return (
    <span className={`${s.sticker} ${className ?? ""}`} data-kind={kind} aria-hidden="true">
      <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
      {label && <span className={s.stickerLabel}>{label}</span>}
    </span>
  );
}

/** 장 머리 띠 이름 — 보이는 글자 「n장 · 이름」, 화면 읽기는 이름만 (W9 문구 B #8) */
export function MarkName({ no }: { no: number }) {
  return (
    <>
      {/* 리본 = 다이컷 없는 아이콘 모양(mask) + 장 색 토큰 (W9 r2 #4 · 3장 밤 위 fg-brand) */}
      <span className={s.markRibbon} data-no={no} style={{ "--ribbon": `url("${ILLUST_B.ribbon[no - 1]}")` } as CSSProperties} aria-hidden="true" />
      <span aria-hidden="true">{B_MARK_LEAD(no)}</span>
      {B_MARK_NAME(no)}
    </>
  );
}
