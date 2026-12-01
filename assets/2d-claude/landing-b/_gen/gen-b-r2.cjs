// Bookself landing 시안 B — 다듬기 r2 소스 (W4 승인 2026-11-19 · 설계 _workspace/drafts/ux-plan-landing-b-r2-20261119.md)
//   B-S12a paper-grain.svg · B-S12b paper-grain-night.svg · B-S10′ desk-stack.svg · B-S11′ stage-closing-b.svg · T5 bookplate.svg(점 3개 삭제)
// 규칙(gen-b.cjs 와 같음): 외곽선 · 그라데이션 · 필터 · text 없음 · viewBox 만 · 2~3톤 · 둥근 모서리 · 정지 기울기 ±3° 이내
// 색: 책등 6색(--bl-spine-1..6) · 종이(--bl-bg-paper · -deep) · 밤(--bl-bg-night = green-1000 #0a2b24) — 선반 나무만 3D kit WOOD 와 같은 값(기존 B-S11 그대로)
// 실행: node gen-b-r2.cjs (gen-b.cjs 끝에서도 불러 r1 재생성 뒤 r2 판이 덮어쓰게 함). 처음 실행 때 지금 파일을 _gen/old/ 에 백업(이미 있으면 건너뜀).
const fs = require('fs'), path = require('path');
const ROOT = '<PROJECT_ROOT>';
const OUT = ROOT + '/assets/2d-claude/landing-b';
const APP = ROOT + '/app/public/assets/illust-b';
const OLD = OUT + '/_gen/old';

// tokens-ext.css 실제 값
const S1 = '#e5484d', S2 = '#f5b83d', S3 = '#f28c38', S4 = '#2a2d31', S5 = '#2e5e4e', S6 = '#2e3866';
const PAPER = '#f7f3ec', PDEEP = '#efe8dc', NIGHT = '#0a2b24';
const WOOD = '#d9b98c', WOOD2 = '#c9a57a'; // three/kit.ts WOOD · WOOD_DARK (선반 — 3D 끝 모습과 같은 색)

const n = v => +(+v).toFixed(1);
const op = o => (o === undefined || o === 1) ? '' : ` fill-opacity="${o}"`;
const R = (x, y, w, h, rx, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${f}"${op(o)}/>`;
const E = (cx, cy, rx, ry, f, o) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${op(o)}/>`;
const P = (d, f, o) => `<path d="${d}" fill="${f}"${op(o)}/>`;
const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
const svg = (vb, comment, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none">\n<!-- ${comment} -->\n${body}\n</svg>\n`;

// 백업 (처음 한 번)
fs.mkdirSync(OLD, { recursive: true });
for (const f of ['desk-stack.svg', 'stage-closing-b.svg', 'bookplate.svg']) {
  const to = path.join(OLD, f);
  if (!fs.existsSync(to) && fs.existsSync(path.join(OUT, f))) fs.copyFileSync(path.join(OUT, f), to);
}

const files = [];
const write = (rel, s) => { fs.writeFileSync(path.join(OUT, rel), s); fs.copyFileSync(path.join(OUT, rel), path.join(APP, rel)); files.push([rel, Buffer.byteLength(s)]); };
let seed = 19; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// =====================================================================
// B-S12a / b 종이 결 타일 64×64 — 아주 작은 점(둥근 끝 0 길이 획) + 짧은 섬유 결
// 이음매: 모든 표시를 가장자리 2 안쪽에 둠(잘리지 않음 → 반복해도 끊김 없음)
// =====================================================================
(function grain() {
  seed = 19;
  const pt = () => [n(3 + rnd() * 58), n(3 + rnd() * 58)];
  const dots = (k) => Array.from({ length: k }, () => { const [x, y] = pt(); return `M${x} ${y}h0`; }).join('');
  const fibers = (k) => Array.from({ length: k }, () => {
    const x = n(8 + rnd() * 48), y = n(6 + rnd() * 52); const a = // 섬유는 길이(≤5)만큼 안쪽에서 시작 — 가장자리에서 잘리지 않게
 (rnd() - .5) * 1.2 + (rnd() < .5 ? 0 : Math.PI), L = 2.5 + rnd() * 2.5;
    const dx = n(Math.cos(a) * L), dy = n(Math.sin(a) * L * .5), bx = n(dx * .5 + (rnd() - .5) * 1.2), by = n(dy * .5 + (rnd() - .5) * 1.2);
    return `M${x} ${y}q${bx} ${by} ${dx} ${dy}`;
  }).join('');
  const dA = dots(26), dB = dots(14), fC = fibers(9);
  const stroke = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-opacity="${o}"/>`;
  const body = (c, oA, oB, oC) => stroke(dA, c, .9, oA) + stroke(dB, c, 1.4, oB) + stroke(fC, c, .5, oC);
  write('paper-grain.svg', svg('0 0 64 64', 'B-S12a 종이 결 타일 64×64(x16 × 4) · 바탕 투명 · 종이 판(#f7f3ec · #efe8dc) 위 background-repeat · 먹 #2a2d31 점 26(r.45 · 14%) + 점 14(r.7 · 8%) + 섬유 9(.5 · 10%) · 평균 밝기 변화 2% 이내 · 이음매 없음 · 정지 · aria 없음(CSS 배경)', body(S4, .14, .08, .1)));
  write('paper-grain-night.svg', svg('0 0 64 64', 'B-S12b 종이 결 타일 밤 판용 64×64 · 바탕 투명 · 밤(#0a2b24) · 밤 장 판 위 background-repeat · 종이 #f7f3ec 점 26(10%) + 점 14(6%) + 섬유 9(7%) · 같은 배치 · 평균 밝기 변화 2% 이내 · 정지', body(PAPER, .1, .06, .07)));
})();

// 누운 책 (옆모습 · r2 판 — 그늘 먹 · 빛 종이)
function lying(x, y, w, h, f, band) {
  return R(x, y, w, h, Math.min(7, h * .22), f) + R(x, y + h * .7, w, h * .3, 5, S4, .18)
    + R(x + 12, y + h * .17, w * .3, 3.5, 1.8, PAPER, .28) + R(x + w * .55, y + h * .3, w * .26, h * .26, 3, band, .6)
    + R(x + w - 10, y + 3, 6, h - 6, 3, PAPER, .9);
}

// =====================================================================
// B-S10′ 표지 옆 책 더미 — 누운 책 3권 · 그림 맨 아래 = 바닥선(책상 모서리) · 접지 그림자 2톤
// =====================================================================
(function deskStack() {
  const H = 96;
  // 접지 그림자: 바닥선 위 반 타원 2겹 — 넓은 빛 바닥(종이 13% · 밤 벽 위에서 책상 윗면처럼 보임) + 좁은 접지 띠(밤 90% · 책 발치)
  const half = (cx, rx, ry, f, o) => P(`M${n(cx - rx)} ${H}A${n(rx)} ${n(ry)} 0 0 1 ${n(cx + rx)} ${H}Z`, f, o);
  let b = half(110, 108, 10, PAPER, .13) + half(110, 98, 4, NIGHT, .9);
  const books = [[26, H - 32, 168, 32, S5, S2, 0], [36, H - 62, 146, 30, S3, PAPER, -2], [32, H - 90, 136, 28, S4, S2, 2]];
  b += books.map(([x, y, w, h, f, band, r]) => r ? G(`rotate(${r} ${x + w / 2} ${y + h})`, lying(x, y, w, h, f, band)) : lying(x, y, w, h, f, band)).join('');
  write('desk-stack.svg', svg(`0 0 220 ${H}`, `B-S10′ 표지 옆 책 더미 220×${H} · 누운 책 3권(초록 · 주황 −2° · 먹 +2° — 아래 책 위에 얹힌 축으로 기울임) · 그림 맨 아래 y${H} = 바닥선(아래 여백 0 · CSS 에서 책상 모서리에 맞춤) · 접지 그림자 2톤(종이 13% 반 타원 rx108 ry10 + 밤 #0a2b24 90% 반 타원 rx98 ry4 — 책 양옆으로 빛 바닥 · 발치 어둠이 드러남) · 바탕 투명(밤 벽 위) · 글자 없음 · aria-hidden`, b));
})();

// =====================================================================
// B-S11′ 맺음 정지 그림 — 3D 끝 모습(누운 2 + 선 책 9 + 빈자리에 꽂힌 남색 Vol.01)
// 단위: 3D 1 = 120 · 선반 7.4 = 888 = 그림 폭 1000 의 89% · 무대 360(1.25:1) · 712×40svh(≈2:1)에 contain
// =====================================================================
(function closing() {
  const K = 120, VW = 1000, VH = 500, cx = VW / 2;
  const SX0 = cx - 3.7 * K, SW = 7.4 * K;  // 선반 x 56 ~ 944
  const BASE = 400;                         // 책 바닥 = 선반 윗면 안쪽
  // 바닥 빛 (밤 위 아주 옅게 — 기존 B-S11 의 바닥 빛 자리 · 종이색)
  let b = E(cx, 470, 452, 14, PAPER, .05);
  // 선반 윗면 (책 뒤로 보이는 판)
  b += R(SX0, BASE - 10, SW, 18, 6, WOOD);
  // 선 책
  const stand = (x, w, h, f, band, kind) => {
    const y = BASE - h, rx = Math.min(w * .16, 6);
    let s = R(x, y, w, h, rx, f) + R(x + w * .72, y, w * .28, h, rx, S4, .18);
    if (kind === 0) s += R(x, y + h * .12, w, Math.max(5, h * .035), 0, band, .9) + R(x, y + h * .84, w, Math.max(4, h * .025), 0, band, .9);
    else s += R(x + w * .2, y + h * .3, w * .44, h * .22, 4, band, .6);
    return s + R(x + w * .15, y + 7, Math.max(3, w * .11), h * .18, 2, PAPER, .22);
  };
  // 누운 책 2 (왼쪽) — 길이 1.6 · 1.45 / 두께 .3 · .28
  const LX = SX0 + .3 * K;
  b += lying(LX, BASE - .3 * K, 1.6 * K, .3 * K, S3, PAPER) + lying(LX + .1 * K, BASE - .58 * K, 1.45 * K, .28 * K, PDEEP, S5);
  // 선 책 9 — 왼 5 · [Vol.01] · 오른 4 · 높이 2.0 ~ 2.6(4단) · 두께 .3 ~ .45 · 빈 사이 .03
  const GAP = .03 * K;
  const left = [[.42, 2.4, S5, S2, 0], [.3, 2.0, PDEEP, S5, 0], [.45, 2.6, S1, PAPER, 0], [.36, 2.2, S2, PAPER, 1], [.4, 2.4, S4, S2, 0]];
  const right = [[.38, 2.2, S3, PAPER, 0], [.3, 2.0, PDEEP, S1, 1], [.44, 2.6, S5, PAPER, 0], [.4, 2.2, S2, S4, 0]];
  let x = LX + 1.6 * K + .14 * K;
  left.forEach(([d, h, f, band, k]) => { b += stand(x, d * K, h * K, f, band, k); x += d * K + GAP; });
  // Vol.01 — 남색 SPINE[5] · 높이 2.8 · 두께 .62 · 위아래 종이 띠 2 + 가운데 노랑 띠 1 · 정면 · 글자 없음
  const vx = x + GAP, vw = .62 * K, vh = 2.8 * K, vy = BASE - vh;
  b += R(vx, vy, vw, vh, 7, S6) + R(vx + vw * .74, vy, vw * .26, vh, 7, S4, .2)
    + R(vx, vy + 26, vw, 7, 0, PAPER, .92) + R(vx, vy + 40, vw, 3, 0, PAPER, .7)
    + R(vx, vy + vh / 2 - 7, vw, 14, 0, S2)
    + R(vx, vy + vh - 43, vw, 3, 0, PAPER, .7) + R(vx, vy + vh - 33, vw, 7, 0, PAPER, .92)
    + R(vx + 9, vy + 10, 7, 72, 3.5, PAPER, .22);
  x = vx + vw + GAP * 2;
  right.forEach(([d, h, f, band, k], i) => {
    const w = d * K, last = i === right.length - 1;
    const s = stand(x, w, h * K, f, band, k);
    b += last ? G(`rotate(3 ${n(x + w)} ${BASE})`, s) : s; // 오른쪽 끝 1권만 +3° (오른쪽 아래 모서리 축)
    x += w + GAP;
  });
  const fill = (x - LX) / SW;
  // 선반 앞면 (윗면 앞 끝 · 앞판 · 앞 턱) + 윗면 빛
  b += R(SX0, BASE - 2, SW, 10, 4, WOOD) + R(SX0, BASE + 6, SW, 26, 10, WOOD2) + R(SX0, BASE + 6, SW, 8, 4, WOOD) + R(SX0 + 16, BASE + 1, SW * .3, 3, 1.5, PAPER, .35);
  write('stage-closing-b.svg', svg(`0 0 ${VW} ${VH}`, `B-S11′ 맺음 정지 그림(3D 끝 모습 · 움직임 줄이기 · WebGL 없음 · 실패 때) ${VW}×${VH}(2:1 · contain — 360 무대 1.25:1 · 1024+ 712×40svh 모두 선반 = 무대 폭 약 89%) · 바탕 투명(밤 #0a2b24 위) · 3D 1 = ${K} · 선반 x${SX0}~${SX0 + SW}(7.4) · 책 바닥 y${BASE} · 누운 책 2(주황 · 종이) + 선 책 9(왼 5 · 오른 4 · 높이 2.0~2.6 · 두께 .3~.45 · 오른쪽 끝 1권 +3°) + 남색 Vol.01(x${n(vx)}~${n(vx + vw)} · y${n(vy)}~${BASE} · 2.8 × .62 · 위아래 종이 띠 · 가운데 노랑 띠 · 글자 없음) · 선반 채움 약 ${Math.round(fill * 100)}% · aria 는 놓는 쪽에서`, b));
})();

// (T5 점 3개 삭제 판은 아래 B-S04′ 다시 그림으로 대체 — T5 판 백업 _gen/old/bookplate-t5.svg)
for (const [f, to] of [['cover-cloth.svg', 'cover-cloth.svg'], ['endpaper.svg', 'endpaper.svg'], ['bookplate.svg', 'bookplate-t5.svg']]) {
  const t = path.join(OLD, to);
  if (!fs.existsSync(t) && fs.existsSync(path.join(OUT, f))) fs.copyFileSync(path.join(OUT, f), t);
}
const CREAM2 = '#fbf6ec'; // --blb-paper-edge (종이 단면 · 머리띠)
// 상대 휘도 · 대비 (sRGB) — 면지 대비 맞춤용
const lin = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t);
const L = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]);
const ratio = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };

// =====================================================================
// B-S01′ 표지 천 (히어로 7-2) — 타일 x2(8) · 대비 r1 의 약 절반 · 가로 실(밝게) · 세로 실(어둡게) 2톤 직조
// =====================================================================
(function cloth() {
  const b = R(0, 0, 8, 8, 0, S6)
    + R(0, 1, 8, 1, 0, '#ffffff', .025) + R(0, 5, 8, 1, 0, '#ffffff', .02)
    + R(2, 0, 1, 8, 0, S4, .07) + R(6, 0, 1, 8, 0, S4, .05)
    + R(3.5, 3, 1.5, 1, .5, '#ffffff', .03);
  write('cover-cloth.svg', svg('0 0 8 8', 'B-S01′ 표지 천 결 타일 8×8(x2) · CSS background-size 8px · 남색 #2e3866 바탕 포함 · 대비 r1 의 약 절반(흰 2~3% · 먹 5~7%) · 가로 · 세로 실 2톤 · 멀리서는 단색 남색 · 펼친 면 하드커버 판에도 같은 타일', b));
})();

// =====================================================================
// B-S03′ 면지 무늬 (히어로 7-3) — 타일 96 · 작은 책 1 + 점 2 · 종이 깊은 색 위 약 1.15 : 1
// =====================================================================
(function endpaper() {
  // 먹(spine-4)을 paper-deep 위에 얼마나 얹으면 1.15 : 1 인지 계산
  let a = 0; while (ratio(rgb(PDEEP), mix(PDEEP, S4, a)) < 1.15) a += .005;
  a = +a.toFixed(3);
  const a2 = +(a * .6).toFixed(3);
  // 작은 책: 몸(a) + 띠 2줄(종이 단면색 — 몸 안 밝은 두 줄) · 기울기 −3° · 점 2(a2) — half-drop 배치
  const book = (x, y, rot) => G(`rotate(${rot} ${x + 5} ${y + 26})`, R(x, y, 10, 26, 2, S4, a) + R(x, y + 5, 10, 1.6, 0, PDEEP) + R(x, y + 20, 10, 1.4, 0, PDEEP));
  const b = R(0, 0, 96, 96, 0, PDEEP)
    + book(22, 18, -3)
    + `<circle cx="70" cy="62" r="2" fill="${S4}" fill-opacity="${a2}"/>` + `<circle cx="34" cy="80" r="1.6" fill="${S4}" fill-opacity="${a2}"/>`;
  const rc = ratio(rgb(PDEEP), mix(PDEEP, S4, a)).toFixed(3);
  write('endpaper.svg', svg('0 0 96 96', `B-S03′ 면지 무늬 타일 96×96(x16 × 1.5) · 바탕 #efe8dc 포함 · 작은 책 1(먹 ${Math.round(a * 1000) / 10}% → 대비 ${rc} : 1 · 띠 2줄 · −3°) + 점 2(먹 ${Math.round(a2 * 1000) / 10}%) · 그림 면적 r1 타일의 약 1/4 · 가장자리에 걸치지 않음(이음매 없음)`, b));
  console.log('endpaper ink alpha', a, 'contrast', rc);
})();

// =====================================================================
// B-S04′ 장서표 (히어로 7-3-1) — 3:4 · 종이 + 단면 1px + 이중 인쇄 괘선 + 네 귀 책 장식 + 책 6권 그림 + 이름 밑줄 + 도장 자리 점선
// 글자(「장서표」 · 「이 책의 주인」 · Vol.01)는 DOM — 자리는 주석에 비율로
// =====================================================================
(function bookplate() {
  const VW = 240, VH = 320;
  const ring = (x, y, w, h, t, f, o) => P(`M${x} ${y}h${w}v${h}h${-w}z M${x + t} ${y + t}v${h - 2 * t}h${w - 2 * t}v${-(h - 2 * t)}z`, f, o);
  let b = R(0, 0, VW, VH, 3, PAPER)
    + `<rect x=".5" y=".5" width="${VW - 1}" height="${VH - 1}" rx="2.5" stroke="${S4}" stroke-opacity=".05"/>`   // 붙인 종이 단면(static-black-alpha-200 ≈ 5%)
    + ring(14, 14, VW - 28, VH - 28, 2, S6) + ring(20, 20, VW - 40, VH - 40, 1, S6);                                // 이중 괘선 바깥 2 · 간격 4 · 안쪽 1
  // 네 귀 장식 — 안쪽 괘선 귀 안에 작은 책 1권(종이 띠 2) · 반듯하게
  const corner = (x, y) => R(x, y, 7, 11, 1.5, S6) + R(x, y + 2.5, 7, 1.2, 0, PAPER) + R(x, y + 7.5, 7, 1, 0, PAPER);
  b += corner(25, 25) + corner(VW - 32, 25) + corner(25, VH - 36) + corner(VW - 32, VH - 36); // 안쪽 괘선 네 귀 안
  // 그림: 책 6권 + 선반 (폭 40% = 96)
  const sp = [[S1, 14, 26], [S6, 13, 30], [S2, 11, 23], [S5, 15, 28], [S3, 11, 21], [S4, 13, 29]];
  const tw = sp.reduce((a, s) => a + s[1] + 2.5, 0) - 2.5;
  let x = VW / 2 - tw / 2; const base = 98;
  sp.forEach(([f, w, h]) => { b += R(x, base - h, w, h, 2, f) + R(x + w * .72, base - h, w * .28, h, 2, S4, .16) + R(x, base - h + 4, w, 1.4, 0, PAPER, .7); x += w + 2.5; });
  b += R(VW / 2 - 52, base, 104, 3, 1.5, S6, .85);
  // 이름 칸 밑줄 하나 (폭 70% of 안쪽 200 = 140 · 남색 40%)
  b += R(50, 186, 140, 1, 0, S6, .4);
  // 도장 자리 — 점선 1px 정사각(stroke-neutral-muted = static-black-alpha-300 ≈ 6%보다 조금 진하게 · 먹 30%)
  const SX = 154, SY = 226, SS = 58;
  b += `<rect x="${SX + .5}" y="${SY + .5}" width="${SS - 1}" height="${SS - 1}" rx="2" stroke="${S4}" stroke-opacity=".3" stroke-dasharray="3 3"/>`;
  const pc = (v, t) => (v / t * 100).toFixed(1);
  write('bookplate.svg', svg(`0 0 ${VW} ${VH}`, `B-S04′ 장서표 ${VW}×${VH}(3:4 · 1440 에서 266×355 ≈ ×1.108) · 종이 #f7f3ec + 단면 1px(먹 5%) + 남색 이중 괘선(바깥 2 · 간격 4 · 안쪽 1) + 네 귀 작은 책 + 책 6권 그림(폭 40% · 선반 y${base}) + 이름 밑줄 1(x50~190 · y186 · 남색 40%) + 도장 자리 점선 정사각 x${SX}~${SX + SS} · y${SY}~${SY + SS}(비율 x ${pc(SX, VW)}~${pc(SX + SS, VW)}% · y ${pc(SY, VH)}~${pc(SY + SS, VH)}% · 266 폭에서 약 64px) · 회전 0 · 아래 점 없음 · 글자는 DOM: 「장서표」 x40~200 · y30~52(가운데 · 비율 y 9.4~16.3%) / 「이 책의 주인」 x40~200 · y112~134(가운데 · y 35~41.9%) / 이름 쓰는 칸 y146~184(밑줄 위) / Vol.01 x40~130 · y244~266(왼쪽 · 도장 자리 세로 가운데 · y 76.3~83.1%)`, b));
})();

// =====================================================================
// B-S13a / b 1장 끝 넓은 2단 책장 (8-2) — a = 책장 전체(오른쪽으로 옅어짐 · 끝은 종이로 녹음) · b = 왼쪽 38% 색 · 라벨 겹(경계는 책 단위 투명도 계단)
// 두 벌: 가로 넓은 판(1080×288 — 1440 · 768) · 360 판(328×176). a 아래 · b 위 · 같은 viewBox · 같은 자리. 글자 · 숫자 없음
// 덮개(종이 판 translateX)는 CSS — 두 겹 모두 정지
// =====================================================================
function shelfWide(VW, VH, tierH, shelfH, wMin, wMax, sfx, sd) {
  seed = sd;
  const pal = [S1, S6, S2, S5, S3, S4, CREAM2];
  const tiers = [0, 1].map(i => i * (tierH + shelfH) + tierH); // 책 바닥 y
  const REC = .38;
  let A = '', Bk = '', shelves = '';
  // 선반 3겹(윗면 종이 단면 · 앞면 paper-deep + 먹 13% · 닿는 그늘 먹 5%) — 오른쪽 끝 30%는 계단 투명도로 종이에 녹음
  const steps = 14;
  for (const by of tiers) {
    const seg = (x0, x1, o) => R(x0, by, x1 - x0, shelfH * .28, 0, CREAM2, o) + R(x0, by + shelfH * .28, x1 - x0, shelfH * .52, 0, PDEEP, o) + R(x0, by + shelfH * .28, x1 - x0, shelfH * .52, 0, S4, .13 * o) + R(x0, by + shelfH * .8, x1 - x0, shelfH * .2, 0, S4, .05 * o);
    const x70 = VW * .7;
    shelves += seg(0, x70, 1);
    for (let k = 0; k < steps; k++) { const x0 = x70 + (VW - x70) * k / steps, x1 = x70 + (VW - x70) * (k + 1) / steps; shelves += seg(x0, x1 + .2, +(1 - (k + 1) / (steps + 1)).toFixed(2)); }
  }
  A += shelves;
  for (const by of tiers) {
    let x = wMin * .3;
    while (x < VW) {
      const t = x / VW;
      // 오른쪽으로 갈수록 사이가 벌어지고(늘어남이 끝에서 성김) 끝 8%는 비움
      if (t > .92) break;
      const w = wMin + rnd() * (wMax - wMin), h = tierH * (.62 + rnd() * .3), f = pal[Math.floor(rnd() * pal.length)];
      const tilt = rnd() < .06 ? (rnd() < .5 ? -3 : 3) : 0;
      const y = by - h, rx = Math.min(w * .2, 2.5);
      const wrap = s => tilt ? G(`rotate(${tilt} ${n(tilt > 0 ? x + w : x)} ${by})`, s) : s;
      // a 겹: 흐려진 책 — paper-deep 바탕 + 색 투명도 3단계(.5 → .3 → .15) → 끝은 paper-deep 만 옅게
      const stage = t < .5 ? .42 : t < .64 ? .26 : t < .76 ? .13 : 0;
      const ghost = t < .76 ? 1 : t < .84 ? .6 : .3;
      A += wrap(R(x, y, w, h, rx, PDEEP, ghost) + (stage ? R(x, y, w, h, rx, f, stage) : ''));
      // b 겹: 기록된 책(왼쪽 38%) — 색 + 종이 라벨 띠 1~2 + 짧은 제목 막대 · 오른쪽 경계 3권은 투명도 계단(.75 · .5 · .25)
      if (t < REC + .03) {
        const fo = t < REC - .03 ? 1 : t < REC ? .75 : t < REC + .015 ? .5 : .25;
        const band = f === CREAM2 || f === S2 ? S4 : PAPER;
        const g = `<g${fo < 1 ? ` opacity="${fo}"` : ''}>` + R(x, y, w, h, rx, f) + R(x + w * .7, y, w * .3, h, rx, S4, .16)
          + R(x, y + h * .1, w, Math.max(1.2, h * .035), 0, band, .85) + (rnd() < .6 ? R(x, y + h * .86, w, Math.max(1, h * .025), 0, band, .85) : '')
          + R(x + w * .38, y + h * .26, Math.max(1, w * .24), h * (.22 + rnd() * .16), Math.max(.5, w * .1), band, .7) + '</g>';
        Bk += wrap(g);
      }
      x += w + (t < .5 ? wMin * .12 : t < .76 ? wMin * .25 : wMin * (.6 + rnd()));
    }
  }
  // 끝 점 2 (늘어남이 계속된다는 여운 · paper-deep)
  A += `<circle cx="${n(VW * .95)}" cy="${n(tiers[0] - tierH * .2)}" r="${n(wMin * .18)}" fill="${PDEEP}"/><circle cx="${n(VW * .975)}" cy="${n(tiers[1] - tierH * .2)}" r="${n(wMin * .15)}" fill="${PDEEP}"/>`;
  const note = `${VW}×${VH} · 2단(단 ${tierH} + 선반 ${shelfH}) · 책등 폭 ${wMin}~${wMax}`;
  write(`shelf-wide-faded${sfx}.svg`, svg(`0 0 ${VW} ${VH}`, `B-S13a 1장 끝 넓은 책장 — 흐려지는 겹(아래) ${note} · 책은 끝까지 이어지되 색이 paper-deep 쪽으로 3단계(42 · 26 · 13%) → 76% 뒤는 바탕 판만 옅게 · 선반도 오른쪽 30% 계단으로 종이에 녹음 · 라벨 없음 · 바탕 투명(종이 #f7f3ec 위)`, A));
  write(`shelf-wide-recorded${sfx}.svg`, svg(`0 0 ${VW} ${VH}`, `B-S13b 1장 끝 넓은 책장 — 기록된 겹(위 · 정지) ${note} · 왼쪽 약 38%(x≈${Math.round(VW * REC)}) 책만 · 책등 6색 + 크림 + 종이 라벨 띠 1~2 + 제목 막대(글자 아님) · 오른쪽 경계 3단계 투명도(75 · 50 · 25%) · B-S13a 와 같은 자리에 겹침 · 나머지 투명`, Bk));
}
shelfWide(1080, 288, 128, 16, 14, 22, '', 31);
shelfWide(328, 176, 77, 11, 6, 10, '-m', 37);

for (const [f, s] of files) console.log(String(s).padStart(6), 'B r2', f);
