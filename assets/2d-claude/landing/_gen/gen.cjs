// Bookself landing v2 — 2D SVG sources S1~S6 generator (fill only · no stroke/gradient/filter/text)
const fs = require('fs'), path = require('path');
const OUT = '<PROJECT_ROOT>/assets/2d-claude/landing';
fs.mkdirSync(OUT + '/tiles', { recursive: true });

// ---- colors (tokens-ext E1/E3/E4 + 1회차 SVG에서 이미 쓰는 톤 + 밤 E10/E11)
const RED = '#e5484d', YEL = '#f5b83d', ORA = '#f28c38', INK = '#2a2d31', GRN = '#2e5e4e', NAV = '#2e3866';
const PAPER = '#f7f3ec', PDEEP = '#efe8dc', GRN_P = '#254c3f';
const CREAM = '#e8dcc8', CREAM2 = '#fbf6ec', WOOD = '#d9b98c', WOOD2 = '#c9a57a', SH = '#1f2a26', GREY = '#b9ae9c', GREY2 = '#8c8273', W = '#ffffff';
const NIGHT = '#0a2b24', NACC = '#a9c6ba';

const n = v => +(+v).toFixed(1);
const op = o => (o === undefined || o === 1) ? '' : ` fill-opacity="${o}"`;
const R = (x, y, w, h, rx, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${f}"${op(o)}/>`;
const C = (cx, cy, r, f, o) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${f}"${op(o)}/>`;
const E = (cx, cy, rx, ry, f, o, rot) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${op(o)}${rot ? ` transform="rotate(${rot} ${n(cx)} ${n(cy)})"` : ''}/>`;
const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
// merge consecutive <rect>s (no transform) with same fill+opacity into one <path> — paint order kept
const rectPath = (x, y, w, h, r) => {
  r = Math.min(r || 0, w / 2, h / 2);
  if (!r) return `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;
  return `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}v${n(h - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}h${n(-(w - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}v${n(-(h - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`;
};
const RECT_RE = /^<rect x="([-\d.]+)" y="([-\d.]+)" width="([-\d.]+)" height="([-\d.]+)"(?: rx="([-\d.]+)")? fill="(#[0-9a-f]{6})"(?: fill-opacity="([\d.]+)")?\/>/;
function optimize(body) {
  let out = '', i = 0, run = null;
  const flush = () => { if (!run) return; const p = `<path d="${run.d}" fill="${run.f}"${run.o ? ` fill-opacity="${run.o}"` : ''}/>`; out += p.length < run.raw.length ? p : run.raw; run = null; };
  while (i < body.length) {
    const m = body.startsWith('<rect', i) ? RECT_RE.exec(body.slice(i, i + 200)) : null;
    if (m && !body.slice(i, i + m[0].length).includes('transform')) {
      const [raw, x, y, w, h, rx, f, o] = m; const d = rectPath(+x, +y, +w, +h, +(rx || 0));
      if (run && run.f === f && run.o === o) { run.d += d; run.n++; run.raw += raw; } else { flush(); run = { f, o, d, n: 1, raw }; }
      i += raw.length; continue;
    }
    flush();
    // inside <clipPath> keep as is
    if (body.startsWith('<clipPath', i)) { const e = body.indexOf('</clipPath>', i) + 11; out += body.slice(i, e); i = e; continue; }
    out += body[i++];
  }
  flush(); return out;
}
const svg = (w, h, comment, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" fill="none">\n<!-- ${comment} -->\n${optimize(body)}\n</svg>\n`;
let clipN = 0;
const clipRect = (x, y, w, h, rx, inner, pfx = 'c') => { const id = pfx + (clipN++); return `<clipPath id="${id}">${R(x, y, w, h, rx, W)}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };

// deterministic pseudo-random
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const setSeed = s => { seed = s; };

// fill-only "stroke" helpers
const polar = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
function arcBand(cx, cy, r, t, a0, a1, f, caps = true) {
  const ro = r + t / 2, ri = r - t / 2, lg = (a1 - a0) > 180 ? 1 : 0;
  const [a, b] = polar(cx, cy, ro, a0), [c, d] = polar(cx, cy, ro, a1), [e, g] = polar(cx, cy, ri, a1), [h, i] = polar(cx, cy, ri, a0);
  let s = `<path d="M${n(a)} ${n(b)}A${n(ro)} ${n(ro)} 0 ${lg} 1 ${n(c)} ${n(d)}L${n(e)} ${n(g)}A${n(ri)} ${n(ri)} 0 ${lg} 0 ${n(h)} ${n(i)}Z" fill="${f}"/>`;
  if (caps) { const [p, q] = polar(cx, cy, r, a0), [u, v] = polar(cx, cy, r, a1); s += C(p, q, t / 2, f) + C(u, v, t / 2, f); }
  return s;
}
function bar(x1, y1, x2, y2, t, f, o) {
  const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<rect x="${n(x1 - t / 2)}" y="${n(y1 - t / 2)}" width="${n(len + t)}" height="${n(t)}" rx="${n(t / 2)}" fill="${f}"${op(o)} transform="rotate(${n(ang)} ${n(x1)} ${n(y1)})"/>`;
}
const qmark = (x, y, s, f) => G(`translate(${n(x)} ${n(y)}) scale(${s})`, arcBand(0, 0, 20, 12, 175, 450, f) + bar(0, 20, 0, 32, 12, f) + C(0, 54, 7.5, f));
const dotsQ = (p0, p1, p2, step, r, f, o) => { // quadratic bezier dotted trail
  let s = '', L = 0, prev = p0; const pts = [];
  for (let k = 0; k <= 200; k++) { const t = k / 200, x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]; L += Math.hypot(x - prev[0], y - prev[1]); prev = [x, y]; if (k === 0 || L >= step) { pts.push([x, y]); L = 0; } }
  pts.forEach(p => s += C(p[0], p[1], r, f, o)); return s;
};

// ---- building blocks (same language as 1회차)
// standing spine: x, bottom y, w, h
function spine(x, yb, w, h, col, band, kind = 0) {
  const y = yb - h, rx = Math.min(w * .18, 6);
  let s = R(x, y, w, h, rx, col) + R(x + w * .72, y, w * .28, h, rx, SH, .16);
  if (kind === 0) s += R(x, y + h * .14, w, Math.max(3, h * .05), 0, band, .9) + R(x, y + h * .8, w, Math.max(2, h * .035), 0, band, .9);
  else s += R(x + w * .22, y + h * .32, w * .44, h * .3, Math.min(4, w * .12), band, .6);
  s += R(x + w * .16, y + Math.min(8, h * .05), w * .12, h * .2, w * .06, W, .22);
  return s;
}
const BAND = { [RED]: CREAM2, [YEL]: W, [ORA]: CREAM2, [INK]: YEL, [GRN]: YEL, [NAV]: CREAM, [CREAM]: GRN };
// lying book (spine facing viewer): x,y,w,h
function lying(x, y, w, h, col, band) {
  return R(x, y, w, h, 7, col) + R(x, y + h * .7, w, h * .3, 5, SH, .16) + R(x + 16, y + 6, w * .3, 4, 2, W, .25) + R(x + w * .38, y + h * .3, w * .26, h * .22, 3, band, .6);
}
// red book front cover with filled concentric rings (no stroke)
function redBook(w, h, id) {
  const s = w / 300; let rings = '';
  for (let k = 7; k >= 0; k--) rings += E(190, 170, 40 + k * 22, 31 + k * 17, k % 2 ? W : RED, k % 2 ? .16 : 1, -18);
  const inner = R(-10, -10, 330, 440, 0, RED) + rings;
  return G(`scale(${n(s)})`,
    R(14, 0, 300, 420, 14, PAPER) + R(14, 6, 300, 3, 0, CREAM) + R(14, 411, 300, 3, 0, CREAM) +
    clipRect(0, 0, 300, 420, 14, inner, id) + R(0, 0, 22, 420, 10, SH, .14) +
    C(196, 168, 7, W) + R(44, 318, 150, 18, 9, W) + R(44, 346, 92, 10, 5, W, .7) + R(40, 18, 10, 120, 5, W, .18));
}
const shadowE = (cx, cy, rx, ry, o = .1) => E(cx, cy, rx, ry, SH, o);
// shelf plank
const plank = (x, y, w, h = 16) => R(x, y, w, h, h / 2, WOOD) + R(x, y + h * .55, w, h * .45, h * .22, WOOD2) + R(x + 12, y + 2, w * .22, 2, 1, W, .35);
// row of standing spines; returns svg; heights random within range
const PAL6 = [RED, YEL, ORA, INK, GRN, NAV];
function spineRow(x0, x1, yb, hMin, hMax, cols, s0, gapEvery = 0) {
  setSeed(s0); let x = x0, s = '', i = 0;
  while (x < x1) { const w = 22 + Math.floor(rnd() * 14), h = hMin + rnd() * (hMax - hMin), col = cols[i % cols.length]; s += spine(x, yb, w, h, col, BAND[col] || CREAM2, rnd() > .7 ? 1 : 0); x += w + 2; i++; }
  return s;
}

// ================= S1 tiles (300x400, fill edge to edge) =================
const TW = 300, TH = 400;
const T = {};
T.concentric = () => { // 빨간 책 동심원
  let s = R(0, 0, TW, TH, 0, RED);
  for (let k = 11; k >= 0; k--) s += E(158, 196, 22 + k * 26, 17 + k * 20, k % 2 ? W : RED, k % 2 ? .16 : 1, -18);
  s += C(162, 194, 9, W) + R(0, 0, 18, TH, 0, SH, .12);
  return s;
};
T.spines = (lite) => { // 책등 줄 6색 · 판 전체 (lite = 장면 속 작은 카드용 · 하이라이트 · 둘째 띠 생략)
  const cols = [RED, NAV, YEL, GRN, ORA, INK, CREAM, RED, GRN, YEL, NAV, ORA];
  const ws = [30, 24, 34, 26, 22, 32, 28, 24, 30, 26, 34, 28];
  let s = R(0, 0, TW, TH, 0, INK), x = -8;
  cols.forEach((c, i) => { const w = ws[i]; s += R(x, -10, w, TH + 20, 3, c) + R(x + w * .72, -10, w * .28, TH + 20, 3, SH, .16);
    const b = BAND[c]; const y1 = 40 + (i % 3) * 18, y2 = 300 + (i % 2) * 22;
    if (i % 4 === 1) s += R(x + w * .2, 150 + (i % 3) * 14, w * .46, 64, 4, b, .6); else s += R(x, y1, w, 9, 0, b, .9) + (lite ? '' : R(x, y1 + 15, w, 4, 0, b, .9));
    s += R(x, y2, w, 6, 0, b, .9) + (lite ? '' : R(x + w * .16, 12 + (i % 2) * 10, w * .12, 70, 2, W, .22)); x += w + 2; });
  return s;
};
T.barcode = () => { // 바코드 · 남색 바탕
  let s = R(0, 0, TW, TH, 0, NAV), solid = "", soft = "";
  [[22, 104, 3], [148, 104, 11], [274, 104, 23]].forEach(([y, h, sd], row) => {
    setSeed(sd); let x = -6 + row * 9;
    s += R(-10, y - 8, TW + 20, h + 16, 0, W, .06);
    while (x < TW + 6) { const w = [3, 3, 5, 7, 3, 10][Math.floor(rnd() * 6)], g = [3, 4, 6][Math.floor(rnd() * 3)]; const guard = rnd() > .9;
      const r = R(x, y, w, h + (guard ? 10 : 0), 0, PAPER, rnd() > .82 ? .55 : 1); if (r.includes("opacity")) soft += r; else solid += r; x += w + g; } });
  return s + solid + soft;
};
T.ribbon = () => { // 책갈피 리본 · 노랑 바탕 + 책 위 끝(종이 띠)
  let s = R(0, 0, TW, TH, 0, YEL);
  const ribbon = (x, y, w, len, c) => `<path d="M${x} ${y}h${w}v${len}l${-w / 2} ${-w * .45}l${-w / 2} ${w * .45}Z" fill="${c}"/>` + R(x + w * .7, y, w * .3, len - w * .3, 0, SH, .12);
  const pages = (y) => { let p = R(-10, y, TW + 20, 46, 6, CREAM2); for (let k = 0; k < 4; k++) p += R(-10, y + 9 + k * 8, TW + 20, 2, 1, CREAM); return p + R(-10, y + 38, TW + 20, 8, 4, SH, .1); };
  const colsA = [[8, 120, ORA], [62, 160, RED], [118, 104, GRN], [178, 150, ORA], [236, 128, RED], [290, 160, GRN]];
  const colsB = [[-20, 150, GRN], [34, 120, ORA], [92, 160, RED], [150, 112, GRN], [206, 150, ORA], [262, 124, RED]];
  s += pages(-12);
  colsA.forEach(([x, l, c]) => s += ribbon(x, 30, 30, l, c));
  s += pages(200);
  colsB.forEach(([x, l, c]) => s += ribbon(x, 242, 30, l, c));
  return s;
};
T.calendar = () => { // 달력 칸
  let s = `<defs><rect id="cc" width="38" height="38" rx="10" fill="${CREAM}" fill-opacity="0.6"/></defs>` + R(0, 0, TW, TH, 0, W) + R(0, 0, TW, 74, 0, RED) + R(110, 30, 80, 18, 9, W, .9);
  s += R(56, -16, 20, 58, 10, INK) + R(224, -16, 20, 58, 10, INK);
  const mark = { '1,2': RED, '2,4': GRN, '3,1': YEL, '4,5': RED, '5,3': GRN, '2,0': YEL };
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
    const x = -14 + c * 46, y = 92 + r * 46, k = `${r},${c}`;
    if (r === 0) { s += R(x + 8, y + 6, 24, 8, 4, GREY, .7); continue; }
    if (mark[k] === RED) s += `<use href="#cc" x="${x}" y="${y}"/>` + C(x + 19, y + 19, 13, RED);
    else if (mark[k]) s += R(x, y, 38, 38, 10, mark[k]);
    else s += `<use href="#cc" x="${x}" y="${y}"/>`;
  }
  return s;
};
T.shelf = () => { // 책장 격자 · 숲 초록
  let s = R(0, 0, TW, TH, 0, GRN); setSeed(31);
  const light = [YEL, ORA, CREAM, RED, CREAM2, NACC];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = -34 + c * 102, y = -46 + r * 122, w = 90, h = 108;
    s += R(x, y, w, h, 8, GRN_P);
    if ((r + c) % 5 === 3) { s += R(x + 14, y + h - 16, 62, 10, 4, light[(r + c) % 6]) + R(x + 18, y + h - 26, 52, 10, 4, light[(r + c + 2) % 6]); continue; }
    let bx = x + 10; const nB = 3 + Math.floor(rnd() * 2);
    for (let b = 0; b < nB && bx < x + w - 18; b++) { const bw = 12 + Math.floor(rnd() * 8), bh = 52 + rnd() * 36, col = light[Math.floor(rnd() * 6)];
      s += R(bx, y + h - 6 - bh, bw, bh, 3, col) + R(bx + bw * .7, y + h - 6 - bh, bw * .3, bh, 3, SH, .16); bx += bw + 2; }
    if (rnd() > .5 && bx < x + w - 26) s += `<g transform="rotate(14 ${n(bx)} ${n(y + h - 6)})">${R(bx, y + h - 6 - 60, 14, 60, 3, light[(r * 3 + c) % 6])}</g>`;
    s += R(x, y + h - 6, w, 6, 3, SH, .18);
  }
  return s;
};
const TILE_NAMES = { concentric: '빨간 책 동심원', spines: '책등 줄 6색', barcode: '바코드', ribbon: '책갈피 리본', calendar: '달력 칸', shelf: '책장 격자' };
for (const k of Object.keys(T)) fs.writeFileSync(`${OUT}/tiles/tile-${k}.svg`, svg(TW, TH, `S1 무늬 타일 · ${TILE_NAMES[k]} · 3:4 사각 · 판 전체 채움(둥글림은 CSS) · 글자 없음`, T[k]()));

// tile card inside a scene (rounded) — w = card width, height = w*4/3
const tileCard = (k, cx, cy, w, rot, shadowCol, shadowO) => {
  const h = w * 4 / 3, s = w / TW;
  return G(`translate(${n(cx)} ${n(cy)}) rotate(${rot})`,
    (shadowCol ? R(-w / 2 + 6, -h / 2 + 12, w, h, 16, shadowCol, shadowO) : '') +
    clipRect(-w / 2, -h / 2, w, h, 16, G(`translate(${n(-w / 2)} ${n(-h / 2)}) scale(${n(s)})`, T[k](true)), 't'));
};

// ================= S2 problem bleed (640x400 · transparent) =================
// 01: 주인공 왼쪽 (오른쪽 18% = x>525 잘림 가능)
{
  const book = (cx, cy, rot, id) => G(`translate(${cx} ${cy}) rotate(${rot}) translate(-${n(150 * .62)} -${n(210 * .62)})`, redBook(300 * .62, 420 * .62, id));
  const stamp = G('translate(468 92) rotate(-10)', C(0, 0, 46, W) + arcBand(0, 0, 40, 6, 0, 359.9, RED, false) + bar(-24, -9, -8, 9, 6, RED) + bar(-8, -9, -24, 9, 6, RED) +
    arcBand(14, -6, 9, 6, 195, 395, RED) + bar(...polar(14, -6, 9, 395), 4, 19, 6, RED) + bar(4, 19, 23, 19, 6, RED));
  const shelf = G('translate(0 0)', spineRow(548, 680, 330, 150, 210, [NAV, YEL, GRN, RED, INK], 11) + plank(536, 330, 140));
  const body = shelf + shadowE(240, 372, 200, 9, .1) + book(160, 210, -5, 'p1a') + book(318, 206, 4, 'p1b') + stamp;
  fs.writeFileSync(`${OUT}/problem-1-bleed.svg`, svg(640, 400, 'S2 문제 1 넘김판 · 같은 빨간 책 두 권 + ×2 도장(면) · 투명 · 16:10 · 주인공 왼쪽 — 오른쪽 18%(서점 책장 끝)는 잘려도 됨', body));
}
// 02: 주인공 오른쪽 (왼쪽 18% = x<115 잘림 가능)
{
  setSeed(5); let s = '', x = 262; const cols = [GRN, RED, INK, YEL, null, NAV, ORA, CREAM, GRN, RED, YEL, NAV];
  let gap = null;
  cols.forEach((c, i) => { const w = 28 + (i * 7) % 10, h = 150 + ((i * 37) % 50); if (!c) { gap = [x, w + 4, 158]; x += w + 6; return; } s += spine(x, 330, w, h, c, BAND[c], i % 3 === 2 ? 1 : 0); x += w + 2; });
  // 빈자리: 옅은 면 + 둘레 점
  const [gx, gw, gh] = gap; let slot = R(gx, 330 - gh, gw, gh, 6, SH, .07);
  for (let yy = 330 - gh + 6; yy < 326; yy += 12) slot += C(gx + 2, yy, 2.2, GREY2) + C(gx + gw - 2, yy, 2.2, GREY2);
  for (let xx = gx + 8; xx < gx + gw - 4; xx += 12) slot += C(xx, 330 - gh + 2, 2.2, GREY2);
  const trail = dotsQ([gx + gw / 2, 330 - gh - 10], [300, 60], [196, 92], 13, 2.6, GREY2) + dotsQ([150, 96], [90, 110], [-20, 70], 15, 2.6, GREY2, .7);
  const lent = G('translate(176 92) rotate(-16)', R(-21, -29, 52, 70, 7, PAPER) + R(-26, -33, 52, 70, 7, GRN) + R(-26, -33, 8, 70, 4, SH, .18) + C(1, -10, 11, YEL, .85) + R(-14, 14, 30, 6, 3, W) + R(-14, 24, 18, 5, 2.5, W, .7));
  const body = shadowE(450, 352, 210, 8, .08) + s + slot + plank(240, 330, 420, 18) + trail + lent;
  fs.writeFileSync(`${OUT}/problem-2-bleed.svg`, svg(640, 400, 'S2 문제 2 넘김판 · 책장의 빈자리(점 둘레) → 점 자취 → 빌려 간 책 · 투명 · 16:10 · 주인공 오른쪽 — 왼쪽 18%(떠나는 자취)는 잘려도 됨', body));
}
// 03: 주인공 왼쪽
{
  let cells = ''; for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) if (r === 0 || c < 2) cells += R(70 + c * 62, 362 + r * 28, c === 4 ? 32 : 42, 12, 6, CREAM);
  const cal = G('translate(40 8) scale(0.78)', E(210, 448, 170, 10, SH, .1) + R(30, 40, 360, 400, 28, W) + R(30, 40, 360, 110, 28, RED) + R(30, 110, 360, 40, 0, RED) + R(160, 84, 100, 24, 12, W, .9) +
    R(96, 14, 22, 64, 11, INK) + R(302, 14, 22, 64, 11, INK) + cells + G('translate(212 212) scale(1.75)', qmark(0, -18, 1, SH)));
  const memo = G('translate(344 322) rotate(-11)', R(-44, -32, 88, 64, 8, W) + R(-18, -39, 36, 13, 3, YEL, .85) + R(-30, -12, 56, 6, 3, GREY) + R(-30, 1, 46, 6, 3, GREY) + R(-30, 14, 32, 6, 3, GREY));
  let tbl = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) tbl += R(-34 + c * 24, -6 + r * 12, 20, 7, 2, CREAM);
  const table = G('translate(468 236) rotate(6)', R(-46, -32, 92, 68, 8, W) + R(-36, -22, 72, 10, 3, GRN, .85) + tbl);
  const photo = G('translate(600 330) rotate(12)', R(-40, -38, 80, 76, 8, W) + R(-32, -30, 64, 48, 4, GRN) + C(14, -16, 7, YEL) + `<path d="M-32 18l19-20 14 13 10-8 21 15Z" fill="${SH}" fill-opacity=".28"/>`);
  const body = table + photo + cal + memo;
  fs.writeFileSync(`${OUT}/problem-3-bleed.svg`, svg(640, 400, 'S2 문제 3 넘김판 · 탁상 달력 + ?(면) + 흩어진 메모 · 표 · 사진 · 투명 · 16:10 · 주인공 왼쪽 — 오른쪽 18%(사진 조각)는 잘려도 됨', body));
}

// ================= S3 persona bleed (600x400 · transparent · 왼쪽 10% 잘림) =================
{ // 1 수집형 — 빽빽한 2단 책장(왼쪽 화면 밖으로) + 반쯤 빠진 빨간 책 + ?
  const top = spineRow(-30, 290, 190, 110, 150, [GRN, INK, CREAM, INK, CREAM, INK, NAV, CREAM, INK, GRN], 3) + spineRow(346, 424, 190, 110, 150, [NAV, CREAM, GRN], 4);
  const bot = spineRow(-24, 420, 340, 110, 150, [RED, NAV, GRN, ORA, CREAM, YEL, CREAM, YEL, NAV, CREAM, ORA, NAV, GRN, RED], 9);
  // 빠진 자리 위에 빨간 책 (top row: 270~300 근처 덮음)
  const pulled = G('rotate(6 320 190)', R(302, 26, 34, 150, 6, RED) + R(326, 26, 10, 150, 6, SH, .16) + R(302, 50, 34, 8, 0, CREAM2, .9) + R(302, 142, 34, 6, 0, CREAM2, .9) + R(308, 34, 4, 34, 2, W, .22));
  const gapCover = R(294, 56, 50, 134, 6, SH, .08);
  const bubble = C(404, 46, 30, YEL) + C(364, 84, 8, YEL) + C(352, 100, 5, YEL) + qmark(404, 32, .58, SH);
  const floorStack = lying(450, 318, 120, 22, NAV, CREAM) + lying(460, 296, 104, 22, ORA, CREAM2);
  const body = shadowE(240, 372, 260, 7, .08) + top + gapCover + plank(-40, 190, 480) + bot + plank(-40, 340, 480) + pulled + bubble + floorStack;
  fs.writeFileSync(`${OUT}/persona-1-bleed.svg`, svg(600, 400, 'S3 사람 1 넘김판 · 빽빽한 2단 책장(왼쪽 밖으로 이어짐) + 반쯤 빠진 빨간 책 + ? · 투명 · 3:2 · 왼쪽 10% 잘림 가정 · 오른쪽 위는 휴대폰 자리로 비움', body));
}
{ // 2 대여형 — 누운 도서관 책 더미(왼쪽 밖 책상) + 반납일 꼬리표
  const label = (x, y, h) => R(x, y, 28, h, 4, W) + R(x + 6, y + h * .26, 15, 4, 2, GREY2) + R(x + 6, y + h * .58, 10, 4, 2, GREY2);
  const book = (x, y, w, h, c, b) => R(x, y, w, h, 8, c) + R(x, y + h * .7, w, h * .3, 6, SH, .16) + R(x + 18, y + 7, w * .3, 4, 2, W, .25) + R(x + w * .36, y + h * .32, w * .26, h * .22, 3, b, .6) + label(x + w - 44, y + 5, h - 10);
  const desk = R(-40, 322, 520, 22, 11, WOOD) + R(-40, 334, 520, 10, 5, WOOD2) + R(-30, 325, 120, 2, 1, W, .35);
  const pile = book(70, 270, 290, 52, GRN, YEL) + book(92, 220, 256, 50, NAV, CREAM) + G('rotate(-3 220 196)', book(80, 172, 268, 48, ORA, CREAM2)) +
    book(-60, 274, 120, 48, RED, CREAM2) + book(-50, 230, 96, 44, YEL, W);
  const tag = G('translate(466 178) rotate(9)', R(-56, -80, 112, 160, 15, W) + `<path d="M-56 -65a15 15 0 0 1 15-15h82a15 15 0 0 1 15 15v29h-112Z" fill="${RED}"/>` + C(0, -60, 7.5, CREAM) + R(-34, -10, 68, 13, 6.5, SH) + R(-34, 16, 42, 11, 5.5, GREY) + R(-34, 44, 68, 19, 9.5, PDEEP));
  const string = dotsQ([346, 186], [392, 116], [458, 104], 10, 2.2, GREY2);
  const body = shadowE(220, 352, 260, 7, .08) + desk + pile + string + tag;
  fs.writeFileSync(`${OUT}/persona-2-bleed.svg`, svg(600, 400, 'S3 사람 2 넘김판 · 책상 위 누운 도서관 책(청구기호 띠 · 왼쪽 밖으로) + 반납일 꼬리표 · 투명 · 3:2 · 왼쪽 10% 잘림 가정', body));
}
{ // 3 계획형 — 겹친 캡처 카드(왼쪽 밖으로 흩어짐) + 짙은 합계 알약
  const card = (cx, cy, rot, cov, kind, sc = 1) => G(`translate(${cx} ${cy}) rotate(${rot}) scale(${sc})`,
    R(-55, -91, 116, 192, 18, SH, .08) + R(-58, -96, 116, 192, 18, W) + R(-20, -88, 40, 7, 3.5, CREAM) + R(-34, -68, 68, 94, 6, cov) + R(-34, -68, 9, 94, 5, SH, .16) +
    (kind === 0 ? R(-18, -46, 36, 9, 0, CREAM) + R(-18, 6, 36, 6, 0, CREAM) : kind === 1 ? C(4, -26, 16, W, .7) + R(-20, 8, 40, 6, 3, W) : R(-20, -52, 44, 40, 20, YEL, .85) + R(-20, 6, 44, 6, 3, W)) +
    R(-38, 40, 76, 8, 4, SH, .85) + R(-38, 56, 50, 7, 3.5, GREY) + R(-38, 72, 62, 7, 3.5, CREAM));
  const body = card(-10, 150, -20, RED, 1, .86) + card(70, 120, -8, ORA, 0, .9) + card(196, 126, -12, NAV, 0) + card(320, 122, 11, YEL, 1) + card(258, 110, 0, GRN, 2) +
    R(164, 260, 188, 48, 24, SH, .1) + R(164, 256, 188, 48, 24, SH) + R(190, 274, 98, 12, 6, YEL) + C(318, 280, 6, W, .7) + shadowE(220, 340, 210, 6, .07);
  fs.writeFileSync(`${OUT}/persona-3-bleed.svg`, svg(600, 400, 'S3 사람 3 넘김판 · 겹친 휴대폰 캡처 카드(왼쪽 밖으로 흩어짐) + 짙은 합계 알약 · 투명 · 3:2 · 왼쪽 10% 잘림 가정', body));
}

// ================= S4 spine-fade (1600x120) =================
{
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
  const used = new Set();
  setSeed(17); let x = 0, i = 0, s = ''; const seq = [RED, NAV, YEL, GRN, ORA, INK];
  const N = 52; const crisp = 12;
  while (x < 1600) {
    const w = 24 + Math.floor(rnd() * 12), h = 84 + rnd() * 36, c0 = seq[(i * 5 + Math.floor(i / 6)) % 6];
    const step = Math.max(0, i - crisp + 1), t = Math.min(.94, step * (0.94 / (N - crisp)));
    const tq = Math.round(t * 20) / 20; // 0.05 단위 단계
    const a = n(1 - tq), y = 120 - h, rx = 5, band = BAND[c0];
    let g = R(x, y, w, h, rx, c0) + R(x + w * .72, y, w * .28, h, rx, SH, .16);
    if (i % 4 === 2) g += R(x + w * .22, y + h * .3, w * .44, h * .32, 3, band); else g += R(x, y + h * .14, w, 5, 0, band) + R(x, y + h * .8, w, 3, 0, band);
    s += a < 1 ? `<g opacity="${a}">${g}</g>` : g;
    x += w + 3; i++;
  }
  fs.writeFileSync(`${OUT}/spine-fade.svg`, svg(1600, 120, 'S4 흐려지는 책등 줄 · 왼쪽 선명 → 오른쪽으로 책등마다 한 단계씩(불투명도 0.05 단위 · 책등 한 권 = 평면 한 덩어리) 종이색(#f7f3ec)에 가까워짐 · 그라데이션 없음 · 종이 바탕 위 전제 · 바닥 정렬', s));
  
}

// ================= S5 hero night (1200x900) =================
// 크롭 가정: 360폭(0.78) → x 248~952 · 1440폭(2.25) → y 183~717 · 문장/버튼 가림막 → 핵심은 y 200~700
{
  const flt = (cx, cy, rot, w, h, col, k = 0) => G(`translate(${cx} ${cy}) rotate(${rot})`, (col === INK || col === NAV || col === GRN ? R(-w / 2 - 3, -h / 2 - 3, w, h, 6, NACC, .35) : '') + spine(-w / 2, h / 2, w, h, col, BAND[col], k));
  const appCard = G('translate(800 440) rotate(6)',
    R(-145, -250, 290, 500, 34, NACC, .18) + R(-150, -258, 290, 500, 34, W) +
    R(-118, -224, 120, 30, 15, SH) + R(-118, -182, 76, 12, 6, GREY) +
    [RED, YEL, GRN, INK, ORA, NAV].map((c, i) => R(-112 + i * 38, -120 + [14, -6, 8, -14, 18, 2][i], 30, 96 - [14, -6, 8, -14, 18, 2][i], 6, c)).join('') +
    R(-124, -24, 248, 10, 5, WOOD) +
    [GRN, RED, YEL].map((c, i) => R(-114, 14 + i * 64, 40, 46, 7, c) + R(-60, 22 + i * 64, 132, 10, 5, CREAM) + R(-60, 40 + i * 64, 84, 10, 5, CREAM)).join(''));
  const bubble = C(606, 214, 34, YEL) + C(580, 258, 10, YEL) + C(566, 278, 6, YEL) + qmark(606, 196, .7, SH);
  const book = G('translate(452 476) rotate(-6) translate(-150 -210)', E(166, 438, 150, 12, NACC, .1) + redBook(300, 420, 'hb'));
  const body = R(0, 0, 1200, 900, 0, NIGHT) +
    E(600, 720, 420, 40, NACC, .06) +
    // 뒤 타일 (모바일 크롭 가장자리에 걸침)
    tileCard('spines', 258, 318, 190, -10, NACC, .12) + tileCard('barcode', 950, 262, 180, 8) +
    // 데스크톱에서만 보이는 바깥 쪽
    flt(1110, 560, -10, 36, 132, YEL) + flt(120, 420, -22, 34, 120, ORA) + flt(1090, 300, 16, 32, 116, RED, 1) +
    // 책등 책 4권
    flt(330, 600, 24, 40, 150, YEL) + flt(388, 236, -16, 34, 124, GRN, 1) + flt(640, 690, -12, 36, 128, NAV) + flt(962, 470, 20, 32, 118, CREAM) +
    book + bubble + appCard +
    // 앞 타일 (앱 카드 아래 모서리를 살짝 가림)
    tileCard('ribbon', 936, 652, 160, 10, NACC, .12) + tileCard('calendar', 292, 690, 150, -8);
  fs.writeFileSync(`${OUT}/stage-hero-night.svg`, svg(1200, 900, 'S5 히어로 2D 정지 밤판 · 바탕 #0a2b24 · 빨간 책(동심원 · ?) + 책등 책 4 + 무늬 타일 4(+바깥 2) + 앱 카드 · 360 폭 slice 시 x248~952(타일 · 책 잘림) · 1440 폭 slice 시 y183~717 · 핵심 y200~700', body));
}

// ================= S6 closing night (1200x600) =================
// 크롭 가정: 360x300(1.2) → x 240~960 · 1440x420(3.43) → y 125~475
{
  const yb = 420;
  let books = '';
  books += lying(392, yb - 36, 150, 36, ORA, CREAM2) + lying(404, yb - 66, 128, 30, CREAM, GRN);
  books += spine(560, yb, 50, 196, RED, CREAM2) + spine(612, yb, 56, 216, YEL, W) + spine(670, yb, 50, 182, GRN, YEL, 1);
  books += spine(720, yb, 42, 170, NAV, CREAM) + spine(764, yb, 46, 190, CREAM, GRN);
  const shelf = R(340, yb, 560, 20, 10, WOOD) + R(340, yb + 11, 560, 9, 4.5, WOOD2) + R(354, yb + 2, 130, 2, 1, W, .35);
  const phone = G('translate(872 304) rotate(7)',
    R(-62, -112, 128, 236, 22, NACC, .16) + R(-66, -120, 128, 236, 22, SH) + R(-58, -112, 112, 220, 16, W) + R(-20, -107, 36, 8, 4, SH) +
    R(-22, -70, 44, 44, 12, GRN) + [YEL, RED, CREAM].map((c, i) => R(-14 + i * 10, -60 + (i % 2) * 4, 8, 26 - (i % 2) * 4, 2, c)).join('') +
    R(-36, -10, 72, 10, 5, SH) + R(-26, 8, 52, 7, 3.5, GREY) + R(-42, 54, 84, 22, 11, YEL) + R(-26, 86, 52, 6, 3, CREAM));
  const body = R(0, 0, 1200, 600, 0, NIGHT) + E(620, yb + 30, 340, 22, NACC, .07) +
    tileCard('spines', 252, 150, 180, -8, NACC, .12) + tileCard('concentric', 952, 136, 170, 9, NACC, .12) +
    books + shelf + phone;
  fs.writeFileSync(`${OUT}/stage-closing-night.svg`, svg(1200, 600, 'S6 닫는 장 2D 정지 밤판 · 바탕 #0a2b24 · 선반 + 꽂힌 세 권(빨강 · 노랑 · 초록) + 휴대폰(로그인 예시) + 무늬 타일 2(위 구석 · 잘림) · 360 폭 slice 시 x240~960 · 1440 폭 slice 시 y125~475', body));
}
console.log('ok');
