// Bookself landing v3 — 2D stage stills (hero · closing) · fill only · no stroke/gradient/filter/text · transparent bg (night page behind)
const fs = require('fs'), path = require('path');
const OUT = '<PROJECT_ROOT>/assets/2d-claude/landing';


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

// ================= v3 hero stage (1200x900 · 4:3 · transparent) — 3D 연출 끝 프레임과 같은 구도 =================
// heroScene.ts 최종 상태: 판자(6.7 폭) 위 책 7권 한 줄(4번째 = 빨간 책, 책등 정면) + 오른쪽 세로 앱 카드(폭 2.05). 1단위 = 134px
const HERO = {};
{
  const U = 134, PX0 = 150, ux = x => PX0 + (x + 3.26) * U;  // 3D x → 2D px (책 왼쪽 끝 -3.21 바로 바깥 -3.26 → 150)
  const FL = 623;                                            // 바닥선(판자 윗면)
  const BW = 0.42 * U, SLOT = 0.46 * U;
  const ROW = [[NAV, 2.35, 0], [YEL, 2.55, 0], [CREAM, 2.2, 1], [RED, 2.6, 0], [ORA, 2.45, 0], [GRN, 2.65, 1], [YEL, 2.3, 1]];
  let row = ''; const boxes = [];
  ROW.forEach(([c, h, k], i) => { const x = ux(-3.0 + i * 0.46) - BW / 2, hp = h * U; row += spine(x, FL, BW, hp, c, BAND[c], k); boxes.push([n(x), n(FL - hp), n(BW), n(hp)]); });
  // 판자: 윗면(책 뒤) + 앞 가장자리(책 앞)
  const PX1 = ux(3.5), PW = PX1 - PX0;
  const plankTop = R(PX0, FL - 10, PW, 16, 6, WOOD);
  const plankLip = R(PX0, FL + 2, PW, 22, 9, WOOD2) + R(PX0, FL + 2, PW, 7, 3.5, WOOD) + R(PX0 + 18, FL - 7, PW * .22, 3, 1.5, W, .35);
  // 앱 카드 (서재 화면 위쪽) — 진한 얇은 테두리 · 흰 바탕 · 글자 없음
  const CWd = 2.05 * U, CHt = 2.75 * U, CX = ux(1.51) - CWd / 2, CY = FL - CHt;
  const card = (() => {
    let s = R(CX, CY, CWd, CHt, 30, SH) + R(CX + 3, CY + 3, CWd - 6, CHt - 6, 27, W);
    const ix = CX + 24, iw = CWd - 48; let y = CY + 24;
    s += R(ix, y, 64, 10, 5, GREY); y += 20;                                      // 작은 머리말
    s += R(ix, y, 84, 30, 9, SH) + R(ix + 92, y + 8, 40, 22, 7, GRN); y += 44;      // 「내 서재 13권」 큰 숫자 막대
    const tw = iw / 4;                                                             // 탭 4
    [0, 1, 2, 3].forEach(i => s += R(ix + i * tw + 8, y, tw - 16, 10, 5, i === 0 ? SH : GREY, i === 0 ? 1 : .7));
    y += 18; s += R(ix, y, iw, 2, 1, PDEEP) + R(ix, y - 1, tw, 4, 2, GRN); y += 16; // 탭 밑줄
    s += R(ix, y, 52, 24, 12, GRN) + R(ix + 60, y, 46, 24, 12, PDEEP) + R(ix + 114, y, 60, 24, 12, PDEEP); y += 38; // 칩 줄
    [[RED, 104, 70], [YEL, 88, 56], [NAV, 112, 64]].forEach(([c, a, b]) => {       // 책 목록 행 3
      s += R(ix, y, 36, 50, 6, c) + R(ix, y, 6, 50, 3, SH, .16) + R(ix + 8, y + 32, 20, 5, 2.5, BAND[c], .8) +
        R(ix + 50, y + 8, a, 11, 5.5, SH, .85) + R(ix + 50, y + 28, b, 8, 4, GREY, .9) + R(iw + ix - 20, y + 16, 18, 18, 6, PDEEP);
      y += 64;
    });
    if (y - 14 > CY + CHt - 18) throw new Error("card overflow " + y);
    return s;
  })();
  const body = plankTop + row + plankLip + card;
  const top = Math.min(CY, ...boxes.map(b => b[1]));
  Object.assign(HERO, { floorY: FL, plank: [n(PX0), n(FL - 10), n(PW), 34], unitPx: U, books: boxes, card: [n(CX), n(CY), n(CWd), n(CHt)], groupBox: [n(PX0), n(top), n(PX1), FL + 24] });
  fs.writeFileSync(`${OUT}/stage-hero-v3.svg`, svg(1200, 900, `v3 히어로 무대 2D 정지 = 3D 연출 끝 프레임(heroScene.ts) · 4:3 · 바탕 투명(밤 #0a2b24 위) · 판자 1 + 책 7권 한 줄(4번째 빨강 · 책등 정면) + 세로 앱 카드(서재 화면 위쪽) · 바닥선 y${FL} · 1단위 ${U}px`, body));
}

// ================= v3 closing stage (1200x600 · transparent) =================
const CLOSE = {};
{
  const yb = 400, PX = 300, PW = 600;
  // 선반: 윗면(밝은 나무) + 앞면(짙은 나무)
  const shelf = R(PX, yb - 14, PW, 16, 6, WOOD) + R(PX, yb, PW, 24, 10, WOOD2) + R(PX, yb, PW, 8, 4, WOOD) + R(PX + 16, yb - 11, PW * .24, 3, 1.5, W, .35);
  const back = yb - 10, front = yb;
  // 누운 책 2권 (왼쪽 끝)
  let books = lying(PX + 18, back - 34, 142, 34, ORA, CREAM2) + lying(PX + 30, back - 34 - 30, 120, 30, NAV, CREAM);
  // 선 책 8권 (뒤 5 · 앞 3 = 빨강 · 노랑 · 초록)
  const seq = [[46, 196, CREAM, 0, 0], [52, 222, NAV, 1, 0], [50, 206, RED, 0, 1], [56, 232, YEL, 0, 1], [48, 198, GRN, 1, 1], [44, 214, ORA, 0, 0], [50, 186, INK, 1, 0], [46, 226, YEL, 1, 0]];
  let x = PX + 172; const placed = [];
  seq.forEach(([w, h, c, k, f]) => { placed.push([x, w, h, c, f]); x += w + 3; });
  const backS = placed.filter(p => !p[4]).map(([x, w, h, c]) => spine(x, back, w, h, c, BAND[c], 0)).join('');
  const frontS = placed.filter(p => p[4]).map(([x, w, h, c]) => spine(x - 1, front, w + 2, h, c, BAND[c], c === GRN ? 1 : 0)).join('');
  const shadow = E(PX + PW / 2, yb + 40, PW / 2 + 30, 16, NACC, .08);
  const body = shadow + backS + books + shelf.slice(0) + frontS;
  // 앞줄은 선반 윗면 앞쪽에 서도록 선반 뒤에 그림
  const body2 = shadow + R(PX, yb - 14, PW, 16, 6, WOOD) + backS + books + R(PX, yb - 6, PW, 8, 4, WOOD) + frontS + R(PX, yb, PW, 24, 10, WOOD2) + R(PX, yb, PW, 8, 4, WOOD) + R(PX + 16, yb - 11, PW * .24, 3, 1.5, W, .35);
  Object.assign(CLOSE, { shelf: [PX, yb - 14, PW, 38], books: [PX + 18, x - 3], front: placed.filter(p => p[4]).map(p => [p[0], p[1], p[2]]), tallestTop: back - 232 });
  fs.writeFileSync(`${OUT}/stage-closing-v3.svg`, svg(1200, 600, `v3 닫는 장 무대 2D 정지 · 바탕 투명(밤 #0a2b24 위) · 나무 선반 1 + 선 책 8(앞줄 빨강 · 노랑 · 초록) + 누운 책 2 · 선반 x${PX}~${PX + PW} · 윗면 y${yb - 14}`, body2));
}
console.log(JSON.stringify({ HERO, CLOSE }));
