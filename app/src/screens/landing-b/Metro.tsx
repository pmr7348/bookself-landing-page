import { useRef } from "react";
import { B_PAGE, B_SOLUTION } from "../../data/landing-b";
import { useInView } from "../../lib/motion";
import s from "./metro.module.css";

/**
 * ③ 끝 노선도 「소유와 독서, 따로 가는 길」 (설계 r2 6장 · W4 r2 Q1 · Q2)
 * - 내 책 = 굵은 본선 · 사고 싶은 책 지선이 위에서 「직접 내 책으로」를 거쳐 「읽기 전」에 합류 · 빌린 책 지선이 「읽었어요」 → 환승 캡슐로 「없지만 읽음」
 * - r3 (명세 r3-4): 배지 없음 — 노선은 둥근 끝이 0에서 시작 · 이름표는 기점 위(가로) · 오른쪽(세로) · 「정가 합계」는 기점 아래 왼쪽 · 범례 = 노선 색 띠 + 이름
 * - 지도 세 벌(1024+ 984 · 768 ~ 1023 576 · ~767 세로 296) — viewBox = 실제 px 라 글자가 늘거나 줄지 않음 · CSS 로 하나만 보임
 * - 지도 SVG 는 aria-hidden · 화면 읽기는 srList (B2-40)
 * - V14′: 카드가 40% 들어오면 한 번 — 노선마다 clipPath 사각형 scale 0 → 1 (본선 → 지선 d2 → 환승 캡슐 d6) · 글자는 처음부터 보임 · 움직임 줄이기 = 완성 그림
 * SVG 안 숫자는 좌표 · 색과 글자 크기는 모두 CSS(토큰)
 */
const M = B_SOLUTION.metro;
const L = M.lines;
type LineId = "own" | "borrowed" | "wish";
const LINE: Record<LineId, string> = { own: s.own, borrowed: s.bor, wish: s.wish };

/** 꼬리표 알약 폭 어림 — Pretendard 한글 ≈ 0.95em · 공백 0.3em · 그 밖 0.6em */
const textW = (t: string, fs: number) => [...t].reduce((w, ch) => w + (ch === " " ? 0.3 : /[ㄱ-힣]/.test(ch) ? 0.95 : 0.6) * fs, 0);

type Geo = {
  W: number;
  H: number;
  fs: number; // 역 이름 글자 크기 (CSS 토큰과 같은 값 — 좌표 계산용)
  fsClass: string; // 역 이름 글자 크기 클래스 (토큰)
  main: number; // 본선 굵기
  branch: number; // 지선 굵기
  r: number; // 상태 역 바깥 반지름
  ring: number; // 상태 역 고리 굵기
  d: number; // 행동 마름모 반 대각선
  cap: number; // 환승 캡슐 폭
  bar: [number, number]; // 종점 가로대 (굵기 · 길이)
  R: number; // 꺾임 반지름 x6
  gap: number; // 역 ↔ 이름 간격 x2
};

/* ── 가로 지도 (1440: 984 × 400 · 격자 136 / 768: 576 × 420 · 격자 84) ── */
type HGeo = Geo & { VW: number; cell: number; y: { wish: number; own: number; bor: number; branch: number }; wishX: number };

const WIDE: HGeo = {
  W: 984, H: 400, fs: 14, fsClass: s.t4, main: 8, branch: 6, r: 10, ring: 4, d: 8, cap: 24, bar: [6, 24], R: 24, gap: 8,
  VW: 848, // 그림이 끝나는 폭(종점 · 「없지만 읽음」 글까지) — 카드 가운데 정렬용 (r2 메인)
  cell: 136, y: { wish: 40, own: 170, bor: 290, branch: 360 }, wishX: 110,
};
const MID: HGeo = {
  W: 576, H: 420, fs: 13, fsClass: s.t3, main: 6, branch: 4, r: 8, ring: 3, d: 7, cap: 20, bar: [4, 20], R: 24, gap: 8,
  VW: 552,
  cell: 84, y: { wish: 40, own: 170, bor: 300, branch: 370 }, wishX: 90, // r3 — 「사고 싶은 책」 이름 끝 78 · 역 고리 82 ~ 98 · 꺾임 시작 102
};

/* ── 세로 지도 (360: 296 × 536 · 행 간격 56 ~ 64) ── */
const VERT: Geo = { W: 296, H: 536, fs: 13, fsClass: s.t3, main: 6, branch: 4, r: 8, ring: 3, d: 6, cap: 24, bar: [6, 24], R: 24, gap: 12 };

const dia = (x: number, y: number, d: number) => `M${x} ${y - d}L${x + d} ${y}L${x} ${y + d}L${x - d} ${y}Z`;

function Station({ x, y, g, wish }: { x: number; y: number; g: Geo; wish?: boolean }) {
  return (
    <>
      {wish && <circle className={s.edge} cx={x} cy={y} r={g.r + 1} />}
      <circle className={s.st} cx={x} cy={y} r={g.r - g.ring / 2} strokeWidth={g.ring} />
    </>
  );
}

function Act({ x, y, g, wish }: { x: number; y: number; g: Geo; wish?: boolean }) {
  return <path className={wish ? `${s.act} ${s.actEdge}` : s.act} d={dia(x, y, g.d)} />;
}

/** 꼬리표 「정가 합계」 — 선 테두리 알약 · 채움 없음 (누를 수 없음) · x = 왼쪽 끝 · y = 가운데 */
function Tag({ x, y, fs }: { x: number; y: number; fs: number }) {
  const w = textW(L.wish.tag, fs) + 16;
  const h = fs + 10;
  const left = x;
  return (
    <g className={LINE.wish}>
      <rect className={s.tag} x={left} y={y - h / 2} width={w} height={h} rx={h / 2} />
      <text className={`${s.label} ${s.t3}`} x={left + w / 2} y={y} dy="0.36em" textAnchor="middle">
        {L.wish.tag}
      </text>
    </g>
  );
}

/** 노선 드러냄 사각형 — clipPath 안 (가로 scaleX · 세로 scaleY) */
function Wipe({ id, g, dir, late }: { id: string; g: Geo; dir: "x" | "y"; late?: boolean }) {
  return (
    <clipPath id={id}>
      <rect className={`${dir === "x" ? s.wipeX : s.wipeY} ${late ? s.late : ""}`} x={-8} y={-8} width={g.W + 16} height={g.H + 16} />
    </clipPath>
  );
}

function HMap({ g, uid, className }: { g: HGeo; uid: string; className: string }) {
  const c = (i: number) => g.cell / 2 + g.cell * i;
  const { wish: yW, own: yO, bor: yB, branch: yBr } = g.y;
  const { R } = g;
  // 노선 기점 — 둥근 끝(선 굵기 / 2)이 x 0 에서 시작 (r3 · 배지 없음) · 사고 싶은 책은 먹 테두리 선(+2) 기준
  const x0 = { own: g.main / 2, bor: g.branch / 2, wish: (g.branch + 2) / 2 };
  // 이름표 아랫선 = 선 위 끝 − x2 (기점 위 · 왼쪽 x 0)
  const nameY = (y: number, w: number) => y - w / 2 - 8;
  const capX = c(5);
  const termX = capX + Math.round(g.cell * 0.4);
  const brEnd = c(4) + g.cell / 2;
  const yJoin = (yW + yO) / 2;
  const below = (y: number) => y + g.r + g.gap + g.fs * 0.8;
  const above = (y: number) => y - g.r - g.gap - g.fs * 0.2;
  const T = `${s.label} ${g.fsClass}`;
  const wishPath = `M${x0.wish} ${yW}H${c(1) - R}A${R} ${R} 0 0 1 ${c(1)} ${yW + R}V${yO}`;
  const branchPath = `M${c(3)} ${yB}A${R} ${R} 0 0 1 ${c(3) + R} ${yB + R}V${yBr - R}A${R} ${R} 0 0 0 ${c(3) + 2 * R} ${yBr}H${brEnd}`;
  const [bw, bl] = g.bar;
  return (
    <svg className={`${s.map} ${className}`} width={g.VW} height={g.H} viewBox={`0 0 ${g.VW} ${g.H}`}>
      <defs>
        <Wipe id={`${uid}-own`} g={g} dir="x" />
        <Wipe id={`${uid}-bor`} g={g} dir="x" late />
        <Wipe id={`${uid}-wish`} g={g} dir="x" late />
      </defs>

      {/* 빌린 책 지선 (먹) + 갈래 */}
      <g className={LINE.borrowed} clipPath={`url(#${uid}-bor)`}>
        <path className={s.line} d={`M${x0.bor} ${yB}H${capX}`} strokeWidth={g.branch} />
        <path className={s.line} d={branchPath} strokeWidth={g.branch} />
        <rect className={s.bar} x={brEnd - bw / 2} y={yBr - bl / 2} width={bw} height={bl} rx={bw / 2} />
        <Station x={c(1)} y={yB} g={g} />
        <Act x={c(2)} y={yB} g={g} />
        <Act x={c(3)} y={yB} g={g} />
        <Act x={c(4)} y={yB} g={g} />
        <Act x={c(4)} y={yBr} g={g} />
      </g>

      {/* 내 책 본선 (남색 · 굵게) */}
      <g className={LINE.own} clipPath={`url(#${uid}-own)`}>
        <path className={s.line} d={`M${x0.own} ${yO}H${termX}`} strokeWidth={g.main} />
        <rect className={s.bar} x={termX - bw / 2} y={yO - bl / 2} width={bw} height={bl} rx={bw / 2} />
      </g>

      {/* 사고 싶은 책 지선 (주황 · 먹 1px 테두리 — W4 Q1) → 「직접 내 책으로」 → 「읽기 전」 합류 (W4 Q2) */}
      <g className={LINE.wish} clipPath={`url(#${uid}-wish)`}>
        <path className={`${s.line} ${s.edgeLine}`} d={wishPath} strokeWidth={g.branch + 2} />
        <path className={s.line} d={wishPath} strokeWidth={g.branch} />
        <Station x={g.wishX} y={yW} g={g} wish />
        <Act x={c(1)} y={yJoin} g={g} wish />
      </g>

      {/* 본선 역 — 합류선 위에 */}
      <g className={LINE.own} clipPath={`url(#${uid}-own)`}>
        <Station x={c(1)} y={yO} g={g} />
        <Station x={c(2)} y={yO} g={g} />
        <Station x={c(3)} y={yO} g={g} />
      </g>

      {/* 환승 캡슐 — 세로 · 본선 ~ 빌린 책 선 */}
      <rect className={s.capsule} x={capX - g.cap / 2} y={yO - g.cap / 2} width={g.cap} height={yB - yO + g.cap} rx={g.cap / 2} />

      {/* 글자 — 처음부터 보임 · 노선 이름표 = 기점 위 (r3) */}
      <text className={T} x={0} y={nameY(yW, g.branch + 2)}>{L.wish.name}</text>
      <text className={T} x={0} y={nameY(yO, g.main)}>{L.own.name}</text>
      <text className={T} x={0} y={nameY(yB, g.branch)}>{L.borrowed.name}</text>

      {/* 「정가 합계」 — 기점 아래 왼쪽(이름표와 같은 왼쪽 선) · 선 아래 x2 */}
      <Tag x={0} y={yW + (g.branch + 2) / 2 + 8 + (g.fs - 1 + 10) / 2} fs={g.fs - 1} />
      <text className={T} x={c(1) + g.d + g.gap} y={yJoin} dy="0.36em">{L.wish.join}</text>

      {L.own.stations.map((t, i) => (
        <text key={t} className={T} x={c(i + 1)} y={below(yO)} textAnchor="middle">{t}</text>
      ))}
      <text className={T} x={capX + g.cap / 2 + g.gap + 2} y={(yO + yB) / 2 - 2}>{L.own.transfer}</text>
      <text className={`${s.muted} ${s.t3}`} x={capX + g.cap / 2 + g.gap + 2} y={(yO + yB) / 2 + g.fs + 4}>{M.transferNote}</text>

      <text className={T} x={c(1)} y={below(yB)} textAnchor="middle">{L.borrowed.state}</text>
      <text className={T} x={c(2)} y={below(yB)} textAnchor="middle">{L.borrowed.acts[0]}</text>
      {/* 「다 읽으셨나요?」 — 아래는 갈래가 내려가는 자리라 선 위 */}
      <text className={T} x={c(3)} y={above(yB)} textAnchor="middle">{L.borrowed.acts[1]}</text>
      <text className={T} x={c(4)} y={below(yB)} textAnchor="middle">{L.borrowed.acts[2]}</text>
      <text className={T} x={c(4)} y={below(yBr)} textAnchor="middle">{L.borrowed.branch.act}</text>
      <text className={`${s.muted} ${g.fsClass}`} x={brEnd + bw / 2 + g.gap + 2} y={yBr} dy="0.36em">{L.borrowed.branch.end}</text>
    </svg>
  );
}

function VMap({ className }: { className: string }) {
  const g = VERT;
  const uid = "mv";
  const { R } = g;
  const xO = 24; // 본선
  const xB = 160; // 빌린 책 · 사고 싶은 책
  const xBr = xB + 2 * R; // 갈래
  const y = {
    wish: 16, wishSt: 64, join: 104, turn: 152, // 사고 싶은 책
    own: 112, own1: 176, own2: 240, own3: 304, // 내 책
    bor: 200, bor1: 256, bor2: 312, bor3: 368, bor4: 424, // 빌린 책
    brAct: 440, brEnd: 488, cap: 480, end: 524,
  };
  const [bw, bl] = g.bar;
  const T = `${s.label} ${g.fsClass}`;
  const right = (x: number) => x + g.r + g.gap; // 선 오른쪽 이름
  const left = (x: number) => x - g.r - g.gap; // 선 왼쪽 이름 (빌린 책 — 오른쪽은 갈래 자리)
  const wishPath = `M${xB} ${y.wish}V${y.turn - R}A${R} ${R} 0 0 1 ${xB - R} ${y.turn}H${xO + R}A${R} ${R} 0 0 0 ${xO} ${y.own1}`;
  const branchPath = `M${xB} ${y.bor3}A${R} ${R} 0 0 0 ${xB + R} ${y.bor3 + R}A${R} ${R} 0 0 1 ${xBr} ${y.bor3 + 2 * R}V${y.brEnd}`;
  return (
    <svg className={`${s.map} ${className}`} width={g.W} height={g.H} viewBox={`0 0 ${g.W} ${g.H}`}>
      <defs>
        <Wipe id={`${uid}-own`} g={g} dir="y" />
        <Wipe id={`${uid}-bor`} g={g} dir="y" late />
        <Wipe id={`${uid}-wish`} g={g} dir="y" late />
      </defs>

      <g className={LINE.borrowed} clipPath={`url(#${uid}-bor)`}>
        <path className={s.line} d={`M${xB} ${y.bor}V${y.cap}`} strokeWidth={g.branch} />
        <path className={s.line} d={branchPath} strokeWidth={g.branch} />
        <rect className={s.bar} x={xBr - bl / 2} y={y.brEnd - bw / 2} width={bl} height={bw} rx={bw / 2} />
        <Station x={xB} y={y.bor1} g={g} />
        <Act x={xB} y={y.bor2} g={g} />
        <Act x={xB} y={y.bor3} g={g} />
        <Act x={xB} y={y.bor4} g={g} />
        <Act x={xBr} y={y.brAct} g={g} />
      </g>

      <g className={LINE.own} clipPath={`url(#${uid}-own)`}>
        <path className={s.line} d={`M${xO} ${y.own}V${y.end}`} strokeWidth={g.main} />
        <rect className={s.bar} x={xO - bl / 2} y={y.end - bw / 2} width={bl} height={bw} rx={bw / 2} />
      </g>

      <g className={LINE.wish} clipPath={`url(#${uid}-wish)`}>
        <path className={`${s.line} ${s.edgeLine}`} d={wishPath} strokeWidth={g.branch + 2} />
        <path className={s.line} d={wishPath} strokeWidth={g.branch} />
        <Station x={xB} y={y.wishSt} g={g} wish />
        <Act x={xB} y={y.join} g={g} wish />
      </g>

      <g className={LINE.own} clipPath={`url(#${uid}-own)`}>
        <Station x={xO} y={y.own1} g={g} />
        <Station x={xO} y={y.own2} g={g} />
        <Station x={xO} y={y.own3} g={g} />
      </g>

      {/* 환승 캡슐 — 가로 · 본선 ~ 빌린 책 선 */}
      <rect className={s.capsule} x={xO - g.cap / 2} y={y.cap - g.cap / 2} width={xB - xO + g.cap} height={g.cap} rx={g.cap / 2} />

      {/* 노선 이름표 — 기점(위 끝 둥근 끝) 오른쪽 · 역 이름 줄과 같은 왼쪽 선 (r3 · 배지 없음) */}
      <text className={T} x={right(xB)} y={y.wish} dy="0.36em">{L.wish.name}</text>
      <text className={T} x={right(xO)} y={y.own} dy="0.36em">{L.own.name}</text>
      <text className={T} x={right(xB)} y={y.bor} dy="0.36em">{L.borrowed.name}</text>

      <Tag x={right(xB)} y={y.wishSt} fs={g.fs} />
      <text className={T} x={right(xB)} y={y.join} dy="0.36em">{L.wish.join}</text>

      {L.own.stations.map((t, i) => (
        <text key={t} className={T} x={right(xO)} y={[y.own1, y.own2, y.own3][i]} dy="0.36em">{t}</text>
      ))}
      <text className={T} x={right(xO)} y={y.cap + g.cap / 2 + 14} dy="0.36em">
        {L.own.transfer}
        <tspan className={s.muted}>{` · ${M.transferNote}`}</tspan>
      </text>

      <text className={T} x={left(xB)} y={y.bor1} dy="0.36em" textAnchor="end">{L.borrowed.state}</text>
      {L.borrowed.acts.map((t, i) => (
        <text key={t} className={T} x={left(xB)} y={[y.bor2, y.bor3, y.bor4][i]} dy="0.36em" textAnchor="end">{t}</text>
      ))}
      <text className={T} x={right(xBr) - 2} y={y.brAct} dy="0.36em">{L.borrowed.branch.act}</text>
      <text className={`${s.muted} ${g.fsClass}`} x={right(xBr) - 2} y={y.brEnd - g.fs * 0.6}>
        {L.borrowed.branch.endLines.map((t, i) => (
          <tspan key={t} x={right(xBr) - 2} dy={i === 0 ? 0 : "1.25em"}>{t}</tspan>
        ))}
      </text>
    </svg>
  );
}

function Symbol({ kind }: { kind: (typeof M.legend.symbols)[number]["kind"] }) {
  return (
    <svg className={s.sym} width="16" height="16" viewBox="0 0 16 16">
      {kind === "state" && <circle className={s.st} cx="8" cy="8" r="5" strokeWidth="3" />}
      {kind === "act" && <path className={s.act} d={dia(8, 8, 6)} />}
      {kind === "transfer" && <rect className={s.capsule} x="1" y="3" width="14" height="10" rx="5" />}
      {kind === "end" && <rect className={s.bar} x="6.5" y="1" width="3" height="14" rx="1.5" />}
    </svg>
  );
}

export function Metro() {
  const ref = useRef<HTMLElement>(null);
  const shown = useInView(ref, { threshold: 0.4, once: true });
  return (
    <article ref={ref} className={s.card} data-shown={shown || undefined} aria-labelledby="metro-title" data-seed-color-mode="light-only">
      <header className={s.head}>
        <div className={s.headText}>
          <p className={s.mark} aria-hidden="true">
            {M.mark} · {B_PAGE(M.page)}
          </p>
          <h3 id="metro-title" className={s.title}>
            {M.title}
          </h3>
          <p className={s.sub}>{M.sub}</p>
        </div>
        <div className={s.legend} aria-hidden="true">
          <ul className={s.legendRow}>
            {M.legend.lines.map((id) => (
              <li key={id} className={LINE[id]}>
                <span className={s.legendStrip} aria-hidden="true" />
                {L[id].name}
              </li>
            ))}
          </ul>
          <ul className={`${s.legendRow} ${s.legendSyms}`}>
            {M.legend.symbols.map((x) => (
              <li key={x.kind} className={LINE.borrowed}>
                <Symbol kind={x.kind} />
                {x.label}
              </li>
            ))}
          </ul>
        </div>
      </header>
      {/* 화면 읽기 — 지도는 그림 (B2-40) */}
      <ol className="bl-sr-only">
        {M.srList.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      <div className={s.maps} aria-hidden="true">
        <HMap g={WIDE} uid="mw" className={s.wide} />
        <HMap g={MID} uid="mm" className={s.mid} />
        <VMap className={s.vert} />
      </div>
    </article>
  );
}
