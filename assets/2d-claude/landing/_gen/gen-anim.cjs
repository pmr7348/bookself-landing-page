// Bookself landing — 움직일 수 있게 부분을 묶은 2D 판 6장 (inline + CSS 용)
// 규칙: 외곽선 · 그라데이션 · 필터 · text · width/height 없음 · viewBox 0 0 480 360 · 바탕 투명 · 기존 SVG 색만
// 움직일 묶음 = <g class="..."> (transform 속성 없음) 안에 위치용 <g transform>.
// id 접두어: p1- p2- p3- (문제) · h1- h2- h3- (사람)
const fs = require('fs'), path = require('path');
const ROOT = '<PROJECT_ROOT>';
const SRC = ROOT + '/app/public/assets/illust';
const OUT = ROOT + '/assets/2d-claude/landing/anim';
fs.mkdirSync(OUT, { recursive: true });

const RED = '#e5484d', YEL = '#f5b83d', ORA = '#f28c38', INK = '#2a2d31', GRN = '#2e5e4e', NAV = '#2e3866';
const PAPER = '#f7f3ec', PDEEP = '#efe8dc', CREAM2 = '#fbf6ec', CREAM = '#e8dcc8', W = '#ffffff';
const SH = '#1f2a26', GREY2 = '#8c8273', GREY = '#b9ae9c', WOOD = '#d9b98c', WOOD2 = '#c9a57a';

const n = v => +(+v).toFixed(1);
const op = o => (o === undefined || o === 1) ? '' : ` fill-opacity="${o}"`;
const R = (x, y, w, h, rx, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${f}"${op(o)}/>`;
const C = (cx, cy, r, f, o) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${f}"${op(o)}/>`;
const E = (cx, cy, rx, ry, f, o) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${op(o)}/>`;
const P = (d, f, o) => `<path d="${d}" fill="${f}"${op(o)}/>`;
const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
// 움직일 묶음: 바깥 class g(transform 없음) + 안쪽 위치 g
const A = (cls, t, inner) => `<g class="${cls}">${t ? G(t, inner) : inner}</g>`;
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
// 같은 fill 의 rect 가 2개 이상 이어지면 <g fill> 로 묶고 rect 의 fill 을 뺀다 (모양 · 순서 그대로)
function groupFills(body) {
  const re = /<rect ([^>]*?) (fill="#[0-9a-f]{6}"(?: fill-opacity="[\d.]+")?)\/>/y;
  let out = '', i = 0, run = [], key = '';
  const flush = () => { if (!run.length) return; out += run.length > 1 ? `<g ${key}>${run.map(a => `<rect ${a}/>`).join('')}</g>` : `<rect ${run[0]} ${key}/>`; run = []; key = ''; };
  while (i < body.length) {
    if (body.startsWith('<clipPath', i)) { flush(); const e = body.indexOf('</clipPath>', i) + 11; out += body.slice(i, e); i = e; continue; }
    re.lastIndex = i; const m = body.startsWith('<rect ', i) ? re.exec(body) : null;
    if (m && !m[1].includes('transform')) { if (key && key !== m[2]) flush(); key = m[2]; run.push(m[1]); i = re.lastIndex; continue; }
    flush(); out += body[i++];
  }
  flush(); return out;
}
const svg = (comment, body, opt) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" fill="none">\n<!-- ${comment} -->\n${opt ? groupFills(optimize(body)) : body}\n</svg>\n`;
const write = (name, s) => { fs.writeFileSync(path.join(OUT, name), s); console.log(name, s.length, 'B'); };
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/^[\s\S]*?-->\s*/, '').replace(/\s*<\/svg>\s*$/, '');
const cut = (s, a, b) => { const i = s.indexOf(a); const j = b ? s.indexOf(b, i + 1) : s.length; if (i < 0 || j < 0) throw new Error('marker ' + a); return s.slice(i, j); };

// ---------- 공통 그림 조각 (기존 책장 언어) ----------
// 선 책등: x, 바닥 y, 폭, 높이, 색, 띠 색, 모양(0 띠2개 · 1 가운데 라벨)
function spine(x, by, w, h, f, band, kind = 0) {
  const y = by - h, rx = Math.min(w * 0.18, 6);
  let s = R(x, y, w, h, rx, f) + R(x + w * 0.72, y, w * 0.28, h, rx, SH, .16);
  if (kind === 0) s += R(x, y + h * 0.14, w, Math.max(3, h * 0.05), 0, band, .9) + R(x, y + h * 0.8, w, Math.max(2, h * 0.035), 0, band, .9);
  else s += R(x + w * 0.2, y + h * 0.3, w * 0.42, h * 0.3, 3, band, .6);
  s += R(x + w * 0.15, y + 5, Math.max(2, w * 0.11), h * 0.2, 1.5, W, .22);
  return s;
}
// 한 줄의 선 책등을 층별로 모아 같은 색 rect 가 이어지게 (겹침 없음 → 순서 무관)
function spineRow(list, lite) {
  const layers = [[], [], [], []];
  list.forEach(a => { const parts = spine(...a).match(/<rect[^>]*\/>/g); layers[0].push(parts[0]); layers[1].push(parts[1]); parts.slice(2, lite && parts.length === 5 ? -2 : -1).forEach(p => layers[2].push(p)); if (!lite) layers[3].push(parts[parts.length - 1]); });
  const key = r => (r.match(/fill="[^"]+"(?: fill-opacity="[^"]+")?/) || [''])[0];
  return layers.map((l, i) => i ? l.sort((a, b) => key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0).join('') : l.join('')).join('');
}
// 누운 책(책등이 보임): x, y, 폭, 높이, 색
function flat(x, y, w, h, f, opt = {}) {
  let s = R(x, y, w, h, Math.min(7, h * 0.18), f) + R(x, y + h * 0.7, w, h * 0.3, Math.min(5, h * 0.14), SH, .16);
  s += R(x + 12, y + 5, w * 0.3, 3.5, 1.75, W, .25);
  if (opt.band) s += R(x + w * 0.42, y + h * 0.3, w * 0.24, h * 0.24, 3, opt.band, .6);
  return s;
}
const plank = (x, y, w, h = 12) => R(x, y, w, h, h / 2, WOOD) + R(x, y + h * 0.55, w, h * 0.45, h * 0.22, WOOD2) + R(x + 12, y + 2, w * 0.22, 2, 1, W, .35);
// 물음표 배지 (기존 persona-1 언어: 노란 원 + 짙은 ?)
const qBadge = (r) => C(0, 0, r, YEL) + `<path d="M${n(-r * .245)} ${n(-r * .32)}c0-${n(r * .175)} ${n(r * .12)}-${n(r * .263)} ${n(r * .26)}-${n(r * .263)}s${n(r * .26)} ${n(r * .095)} ${n(r * .26)} ${n(r * .245)}c0 ${n(r * .196)}-${n(r * .23)} ${n(r * .21)}-${n(r * .23)} ${n(r * .403)}" stroke="${SH}" stroke-width="${n(r * .22)}" stroke-linecap="round" stroke-linejoin="round"/>` + C(0, n(r * .36), n(r * .136), SH);

// =====================================================================
// A-1 problem-1 : book-a · book-b · stamp
{
  const b = read('problem-1-double.svg').replace(/id="rc(\d)"/g, 'id="p1-rc$1"').replace(/url\(#rc(\d)\)/g, 'url(#p1-rc$1)');
  const ga = cut(b, '<g transform="translate(158', '<g transform="translate(318');
  const gb = cut(b, '<g transform="translate(318', '<g transform="translate(392');
  const gs = cut(b, '<g transform="translate(392');
  const body = A('book-a', '', ga) + A('book-b', '', gb) + A('stamp', '', gs);
  write('problem-1.svg', svg('문제 1 · 같은 빨간 책 두 권 + ×2 도장 · 움직임 묶음: book-a(158,186) · book-b(318,182) · stamp(392,94)', body));
}

// A-2 problem-2 : shelf · gap · trail(.dot) · book
{
  const b = read('problem-2-lent.svg');
  const shelfA = b.slice(0, b.indexOf('<rect x="198.5"'));
  const gap = cut(b, '<rect x="198.5"', '<rect x="42" y="286"');
  const plankS = cut(b, '<rect x="42" y="286"', '<path d="M213');
  const book = cut(b, '<g transform="translate(427');
  // 점 자취: M213 128 C219 88 273 110 313 88 S363 54 391 66 (dasharray 0.1 11 · 굵기 4) → 원
  const segs = [[[213, 128], [219, 88], [273, 110], [313, 88]], [[313, 88], [353, 66], [363, 54], [391, 66]]];
  const bz = (p, t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]); };
  const pts = []; segs.forEach(sg => { for (let i = (pts.length ? 1 : 0); i <= 400; i++) pts.push(bz(sg, i / 400)); });
  let acc = 0, next = 0, dots = [];
  for (let i = 0; i < pts.length; i++) {
    if (i) acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc >= next) { dots.push(pts[i]); next += 11.1; }
  }
  const trail = dots.map((p, i) => `<circle class="dot" style="--i:${i}" cx="${n(p[0])}" cy="${n(p[1])}" r="2" fill="${GREY2}"/>`).join('');
  const body = A('shelf', '', shelfA + plankS) + A('gap', '', gap) + `<g class="trail">${trail}</g>` + A('book', '', book);
  write('problem-2.svg', svg(`문제 2 · 책장 빈자리 → 점 자취(${dots.length}점) → 빌려 간 책 · 묶음: shelf(200,190) · gap(213,211) · trail(.dot ×${dots.length}, 213,128→391,66) · book(427,56)`, body));
  console.log('  problem-2 dots', dots.length);
}

// A-3 problem-3 : cal · q · card-1..3
{
  const b = read('problem-3-calendar.svg');
  const calG = cut(b, '<g transform="translate(114 0) scale(0.6)">', '<g transform="translate(150 310)');
  const qStart = calG.indexOf('<path d="M175 206'), qEnd = calG.indexOf('</g>', calG.lastIndexOf('<circle cx="213"'));
  const qPart = calG.slice(qStart, qEnd);
  const calOnly = calG.slice(0, qStart) + calG.slice(qEnd);
  const q = G('translate(114 0) scale(0.6)', qPart);
  const c1 = cut(b, '<g transform="translate(150 310)', '<g transform="translate(244 318)');
  const c2 = cut(b, '<g transform="translate(244 318)', '<g transform="translate(334 306)');
  const c3 = cut(b, '<g transform="translate(334 306)');
  const body = A('cal', '', calOnly) + A('q', '', q) + A('card-1', '', c1) + A('card-2', '', c2) + A('card-3', '', c3);
  write('problem-3.svg', svg('문제 3 · 탁상 달력 + ? + 흩어진 메모 · 표 · 사진 · 묶음: cal(240,138) · q(241,141) · card-1(150,310) · card-2(244,318) · card-3(334,306)', body));
}

// =====================================================================
// 빨간 책 표지 (문제 1과 같은 책 — 동심 타원 + 흰 제목 막대) · 중심 원점 · w×h
function redCover(w, h, id) {
  const x = -w / 2, y = -h / 2, s = w / 300;
  let rings = '';
  for (let i = 0; i < 6; i++) rings += `<ellipse cx="${n(x + 190 * s)}" cy="${n(y + 170 * s)}" rx="${n((40 + 22 * i) * s)}" ry="${n((31 + 17 * i) * s)}" transform="rotate(-18 ${n(x + 190 * s)} ${n(y + 170 * s)})" stroke="${W}" stroke-opacity="${(0.75 - 0.08 * i).toFixed(2)}" stroke-width="${n(Math.max(1, 3 * s))}"/>`;
  return R(x + 3, y + 3, w, h, 6, PAPER) + R(x, y, w, h, 6, RED) + R(x, y, w * 0.075, h, 4, SH, .14) +
    `<clipPath id="${id}">${R(x + w * 0.075, y, w * 0.925, h, 5, W)}</clipPath><g clip-path="url(#${id})">${rings}</g>` +
    C(x + 196 * s, y + 168 * s, Math.max(2, 6 * s), W) + R(x + 44 * s, y + 318 * s, 150 * s, Math.max(4, 18 * s), 3, W) + R(x + 44 * s, y + 346 * s, 92 * s, Math.max(3, 10 * s), 2, W, .7);
}

// B-1 persona-1 지민 : shelf(서점 서가 · 평대) · held(손 + 빨간 책) · thought(생각 구름 + 집 책장) · q
{
  // --- shelf: 뒤 서가 (2단) + 앞 평대 (책 더미)
  let sh = E(352, 330, 124, 6, SH, .08);
  sh += R(244, 22, 222, 206, 14, PDEEP);
  // 위칸
  const pal = [[GRN, YEL, 0], [INK, YEL, 1], [CREAM, GRN, 0], [NAV, CREAM, 0], [ORA, CREAM2, 1], [YEL, W, 0], [INK, YEL, 0], [GRN, YEL, 1], [CREAM, GRN, 0], [RED, CREAM2, 0]];
  const row1 = [], row2 = [];
  let x = 254; const ws = [20, 18, 22, 19, 21, 17, 20, 22, 18, 20], hs = [74, 68, 78, 70, 64, 76, 72, 66, 74, 70];
  for (let i = 0; i < 10 && x < 452; i++) { row1.push([x, 112, ws[i], hs[i], pal[i][0], pal[i][1], pal[i][2]]); x += ws[i] + 1.5; }
  sh += spineRow(row1);
  sh += plank(250, 112, 212, 11);
  // 아래칸 (뒤로 평대가 가림)
  x = 254; const ws2 = [21, 19, 18, 22, 20, 19, 21, 18, 20, 22], hs2 = [70, 76, 66, 74, 68, 72, 64, 76, 70, 66];
  const pal2 = [[NAV, CREAM, 0], [ORA, CREAM2, 0], [GRN, YEL, 1], [INK, YEL, 0], [CREAM, GRN, 1], [RED, CREAM2, 0], [GRN, YEL, 0], [YEL, W, 1], [NAV, CREAM, 0], [INK, YEL, 1]];
  for (let i = 0; i < 10 && x < 452; i++) { row2.push([x, 206, ws2[i], hs2[i], pal2[i][0], pal2[i][1], pal2[i][2]]); x += ws2[i] + 1.5; }
  sh += spineRow(row2, true);
  sh += plank(250, 206, 212, 11);
  // 평대 (앞 탁자)
  sh += R(214, 266, 258, 58, 10, CREAM) + R(214, 300, 258, 24, 8, SH, .06);
  sh += R(232, 318, 14, 16, 4, WOOD2) + R(440, 318, 14, 16, 4, WOOD2);
  sh += R(206, 254, 274, 16, 8, WOOD) + R(206, 262, 274, 8, 4, WOOD2) + R(220, 256, 60, 2, 1, W, .35);
  // 평대 위 책 더미 (누운 책 · 종이 단면)
  const pile = (px, items) => { let s = '', y = 254; items.forEach(([w, h, f, dx]) => { y -= h; s += R(px + dx, y, w, h, 3, f) + R(px + dx + w - 7, y + 2, 5, h - 4, 2, CREAM2) + R(px + dx, y + h - 3, w, 3, 1.5, SH, .14); }); return [s, y]; };
  let [p1, t1] = pile(222, [[70, 12, GRN, 0], [66, 11, NAV, 3], [70, 12, YEL, -2], [64, 10, INK, 4]]);
  let [p2, t2] = pile(306, [[74, 12, ORA, 0], [70, 12, CREAM, 2], [72, 11, GRN, -1]]);
  let [p3, t3] = pile(394, [[68, 12, NAV, 0], [66, 11, RED, 2], [70, 12, INK, -2], [64, 11, YEL, 3], [68, 12, CREAM, 0]]);
  sh += p1 + p2 + p3;
  // 가운데 더미 위 세워 둔 표지 (받침 + 표지)
  sh += G('translate(343 ' + n(t2) + ') rotate(-4)', R(-22, -64, 44, 62, 5, NAV) + R(-22, -64, 4, 62, 2, SH, .18) + C(2, -42, 9, YEL, .85) + R(-12, -22, 26, 4, 2, W) + R(-12, -14, 16, 3, 1.5, W, .7)) + R(330, t2 - 4, 30, 4, 2, WOOD2);
  // 추천 카드 (글자 없음 · 막대)
  sh += G('translate(250 ' + n(t1 - 20) + ') rotate(6)', R(-22, -16, 44, 32, 5, W) + R(-22, -16, 44, 8, 4, GRN) + R(-14, -2, 28, 4, 2, GREY) + R(-14, 6, 18, 4, 2, GREY));
  // --- held: 손 + 빨간 책
  let hd = '';
  hd += R(-104, 22, 56, 38, 12, NAV) + R(-104, 48, 56, 12, 6, SH, .16) + R(-56, 24, 10, 34, 5, CREAM); // 소매 + 소맷부리
  hd += E(-56, 30, 20, 26, WOOD) + E(-60, 40, 16, 14, WOOD2); // 손바닥(책등 뒤)
  hd += redCover(96, 132, 'h1-rc');
  // 책등을 감싸 표지 앞으로 나온 손가락 4개 (위에서 아래로 짧아짐)
  [[2, 30], [15, 32], [28, 29], [41, 24]].forEach(([y, w]) => { hd += R(-54, y, w, 12, 6, WOOD) + R(-54, y + 8, w, 4, 2, WOOD2) + R(-54 + w - 8, y + 2, 5, 6, 2.5, CREAM2, .6); });
  const held = A('held', 'translate(136 200) rotate(-7)', hd);
  // --- thought: 생각 구름 + 집 책장 (같은 빨간 책)
  let th = '';
  const cloud = [[0, 0, 62], [-62, 10, 40], [62, 10, 42], [-34, -30, 40], [30, -32, 44], [-90, 18, 26], [92, 20, 26]];
  th += cloud.map(([cx, cy, r]) => C(cx + 2, cy + 4, r, SH, .05)).join('');
  th += cloud.map(([cx, cy, r]) => C(cx, cy, r, W)).join('') + R(-104, 0, 214, 44, 22, W);
  // 집 책장 (작은 판 · 한 칸)
  th += R(-70, -40, 140, 74, 10, PDEEP);
  let hx = -62; const home = [[16, 50, GRN, YEL, 0], [14, 46, INK, YEL, 1], [17, 54, CREAM, GRN, 0], [15, 48, NAV, CREAM, 0], [16, 56, RED, CREAM2, 0], [14, 44, ORA, CREAM2, 1], [16, 52, YEL, W, 0], [15, 48, GRN, YEL, 1]];
  let redX = 0; const hrow = [];
  home.forEach(([w, h, f, b2, k], i) => { if (f === RED) redX = hx + w / 2; hrow.push([hx, 24, w, h, f, b2, k]); hx += w + 1.2; });
  th += spineRow(hrow, true);
  th += plank(-68, 24, 136, 8);
  // 빨간 책 강조 점 (같은 책이라는 표시)
  th += C(redX, -40, 4, RED);
  // 구름으로 이어지는 생각 방울 (아래 = 책 쪽)
  th += C(-44, 74, 9, W) + C(-58, 96, 6, W);
  const thought = A('thought', 'translate(124 74)', th);
  const q = A('q', 'translate(226 34)', qBadge(22));
  const body = A('shelf', '', sh) + held + thought + q;
  write('persona-1.svg', svg('사람 1 지민 · 서점 서가 · 평대 앞에서 빨간 책을 든 손 + 생각 구름 속 집 책장의 같은 빨간 책 + ? · 묶음: shelf(352,176) · held(124,204) · thought(124,80) · q(226,34)', body, true));
}

// B-2 persona-2 현우 : stack(도서관 책 더미) · own(섞인 내 책) · tag(반납일 꼬리표) · mark(꼬리표 위 동그라미 · tag 안)
{
  // 도서관 누운 책: 청구기호 띠(오른쪽 끝 흰 라벨 + 회색 막대) · 분류 색띠 · 바코드 라벨
  const bars = (x, y, h) => { let s = '', bx = x; [2, 1, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2].forEach((w, i) => { if (i % 2 === 0) s += R(bx, y, w, h, 0, INK); bx += w + 1; }); return s; };
  function libBook(x, y, w, h, f, opt = {}) {
    let s = flat(x, y, w, h, f, { band: opt.band });
    const lx = x + w - 34, lw = 26;
    s += R(lx, y + 4, lw, h - 8, 4, W) + R(lx, y + 4, lw, 6, 3, opt.code || YEL) + R(lx + 5, y + 14, 15, 3.5, 1.75, GREY2) + R(lx + 5, y + 21, 10, 3.5, 1.75, GREY2);
    if (h > 34) s += R(lx + 5, y + 28, 13, 3, 1.5, GREY);
    if (opt.barcode) { const bx = x + opt.barcode; s += R(bx, y + 8, 40, h - 16, 3, W) + bars(bx + 5, y + 11, h - 26) + R(bx + 5, y + h - 13, 30, 2.5, 1.25, GREY); }
    return s;
  }
  let st = E(250, 282, 130, 7, SH, .1);
  st += libBook(140, 232, 236, 46, GRN, { band: YEL, barcode: 40, code: YEL });
  st += libBook(154, 190, 214, 42, NAV, { band: CREAM, code: ORA });
  st += G('rotate(-2.5 262 168)', libBook(146, 150, 228, 40, ORA, { band: CREAM2, barcode: 26, code: GRN }));
  st += G('rotate(2 258 128)', libBook(166, 112, 196, 38, INK, { band: YEL, code: RED }));
  st += G('rotate(-4 250 92)', libBook(160, 76, 206, 36, RED, { band: CREAM2, barcode: 30, code: YEL }));
  // own: 띠 없는 내 책 — 더미 맨 위에 비스듬히 + 옆에 기대 선 한 권
  let ow = '';
  ow += G('translate(296 60) rotate(9)', flat(-62, -14, 124, 28, CREAM, { band: GRN }) + R(-50, -5, 30, 4, 2, GRN, .9));
  ow += G('translate(124 202) rotate(-10)', spine(-14, 76, 28, 152, YEL, W, 0));
  const own = A('own', '', ow);
  // tag: 반납일 꼬리표 (끈 · 구멍 · 빨간 머리 · 달력 칸) + mark
  let tg = '';
  // 끈: 더미의 맨 위 도서관 책 라벨 → 꼬리표 구멍
  let card = R(-46 + 3, -66 + 4, 92, 132, 12, SH, .08) + R(-46, -66, 92, 132, 12, W);
  card += `<path d="M-46 -54a12 12 0 0 1 12-12h68a12 12 0 0 1 12 12v18h-92Z" fill="${RED}"/>` + C(0, -54, 6, CREAM) + R(-18, -44, 36, 4, 2, W, .7);
  // 달력 칸 4×4
  let cells = ''; const cx0 = -36, cy0 = -24, cw = 16, ch = 13, gp = 4.5;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { if (r === 3 && c > 1) continue; cells += R(cx0 + c * (cw + gp), cy0 + r * (ch + gp), cw, ch, 3, (r === 1 && c === 2) ? YEL : CREAM, (r === 1 && c === 2) ? .9 : 1); }
  card += cells + R(-36, 48, 72, 8, 4, PDEEP);
  // mark: 반납일 칸 위 빨간 동그라미 + 작은 체크
  const mcx = cx0 + 2 * (cw + gp) + cw / 2, mcy = cy0 + 1 * (ch + gp) + ch / 2;
  const mk = `<ellipse cx="${n(mcx)}" cy="${n(mcy)}" rx="14" ry="12" transform="rotate(-12 ${n(mcx)} ${n(mcy)})" stroke="${RED}" stroke-width="3.5"/>` +
    `<path d="M${n(mcx + 10)} ${n(mcy - 18)}l4 4 8-9" stroke="${RED}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  card += `<g class="mark">${mk}</g>`;
  tg += G('translate(424 138) rotate(6)', card);
  tg += `<path d="M352 100C370 72 402 62 428.5 84" stroke="${GREY2}" stroke-width="3" stroke-linecap="round"/>` + C(428.5, 84, 3, GREY2);
  const tag = A('tag', '', tg);
  const body = A('stack', '', st) + own + tag;
  write('persona-2.svg', svg('사람 2 현우 · 청구기호 띠 · 바코드 라벨 붙은 도서관 책 더미 + 띠 없는 내 책 두 권(위 · 옆) + 반납일 꼬리표(달력 칸 동그라미) · 묶음: stack(258,178) · own(위 296,60 · 옆 124,202) · tag(424,138) · mark(꼬리표 안 · 약 437,139)', body, true));
}

// B-3 persona-3 수아 : album(사진첩 격자) · shot-1..3(캡처 카드) · sum(합계 띠)
{
  // album: 휴대폰 + 3열 사진첩
  let al = R(-74 + 4, -128 + 6, 148, 256, 22, SH, .08);
  al += R(-74, -128, 148, 256, 22, INK) + R(-68, -122, 136, 244, 17, W);
  al += R(-22, -116, 44, 8, 4, INK); // 카메라 노치
  al += R(-58, -100, 56, 7, 3.5, SH, .85) + R(30, -100, 26, 7, 3.5, CREAM); // 사진첩 제목 막대 · 선택 막대
  const tw = 38, gp = 3, gx0 = -59, gy0 = -88;
  const thumbs = ['photo', 'cover:' + NAV, 'shot', 'cover:' + YEL, 'photo2', 'cover:' + RED, 'shot', 'photo', 'cover:' + GRN, 'cover:' + ORA, 'shot', 'photo2', 'photo', 'cover:' + CREAM, 'shot'];
  thumbs.forEach((t, i) => {
    const c = i % 3, r = Math.floor(i / 3), x = gx0 + c * (tw + gp), y = gy0 + r * (tw + gp);
    if (t === 'photo') al += R(x, y, tw, tw, 3, GRN) + C(x + 28, y + 11, 5, YEL) + P(`M${n(x)} ${n(y + tw - 3)}v-9l12-11 9 8 7-6 10 9v9a3 3 0 0 1-3 3h-32a3 3 0 0 1-3-3Z`, SH, .28);
    else if (t === 'photo2') al += R(x, y, tw, tw, 3, NAV) + C(x + 13, y + 12, 6, CREAM, .9) + R(x, y + 26, tw, 14, 3, ORA, .85);
    else if (t === 'shot') al += R(x, y, tw, tw, 3, PDEEP) + R(x + 5, y + 6, 30, 4, 2, GREY) + R(x + 5, y + 14, 22, 4, 2, GREY) + R(x + 5, y + 22, 26, 4, 2, CREAM) + R(x + 5, y + 30, 16, 4, 2, CREAM);
    else { const f = t.split(':')[1]; al += R(x, y, tw, tw, 3, PDEEP) + R(x + 11, y + 4, 18, 25, 2, f) + R(x + 11, y + 4, 3, 25, 1.5, SH, .16) + R(x + 9, y + 32, 22, 3.5, 1.75, SH, .7); }
  });
  // 선택된 칸 표시 (튀어나간 캡처 자리 — 빈 칸 점)
  const album = A('album', 'translate(112 140) rotate(-4)', al);
  // shot 카드: 휴대폰 캡처 (상태바 · 표지 · 제목 막대 · 가격 막대)
  function shot(f, deco, priceW) {
    let s = R(-46 + 3, -66 + 5, 92, 132, 12, SH, .08) + R(-46, -66, 92, 132, 12, W);
    s += R(-18, -61, 36, 5, 2.5, CREAM);
    s += R(-26, -50, 52, 70, 5, f) + R(-26, -50, 7, 70, 4, SH, .16);
    if (deco === 'sun') s += C(4, -24, 11, W, .7) + R(-14, 4, 30, 4, 2, W);
    else if (deco === 'band') s += R(-19, -36, 45, 7, 0, CREAM) + R(-19, 6, 45, 4, 0, CREAM);
    else s += R(-14, -38, 34, 30, 15, YEL, .85) + R(-14, 4, 34, 4, 2, W);
    s += R(-34, 28, 60, 6, 3, SH, .85) + R(-34, 40, 40, 5, 2.5, GREY);
    s += R(-34, 50, priceW, 9, 4.5, RED) + R(10, 51, 24, 7, 3.5, PDEEP); // 가격 막대 · 담기 칸
    return s;
  }
  const s1 = A('shot-1', 'translate(250 104) rotate(-9)', shot(NAV, 'band', 30));
  const s2 = A('shot-2', 'translate(338 88) rotate(3)', shot(YEL, 'sun', 36));
  const s3 = A('shot-3', 'translate(422 116) rotate(11)', shot(GRN, 'dot', 26));
  // sum: 합계 영수증 띠 (톱니 아래 · 줄 3 + 점선 + 합계 굵은 줄)
  let sm = '';
  const rw = 200, rh = 104, rx0 = -100, ry0 = -52;
  let teeth = `M${rx0} ${ry0 + 8}a8 8 0 0 1 8-8h${rw - 16}a8 8 0 0 1 8 8V${ry0 + rh}`;
  for (let i = 0; i < 10; i++) teeth += `l-10 -7l-10 7`;
  teeth += 'Z';
  sm += `<path d="${teeth}" fill="${SH}" fill-opacity=".08" transform="translate(3 5)"/>` + P(teeth, W);
  [[54, 26], [42, 30], [62, 22]].forEach(([w, pw], i) => { const y = ry0 + 14 + i * 15; sm += R(rx0 + 16, y, w, 6, 3, GREY) + R(rx0 + rw - 16 - pw, y, pw, 6, 3, GREY2); });
  for (let i = 0; i < 14; i++) sm += R(rx0 + 16 + i * 12.4, ry0 + 60, 7, 2.5, 1.25, CREAM);
  sm += R(rx0 + 16, ry0 + 70, 46, 12, 6, SH) + R(rx0 + rw - 16 - 70, ry0 + 69, 70, 14, 7, GRN);
  const sum = A('sum', 'translate(340 266) rotate(-2)', sm);
  const body = album + s1 + s2 + s3 + sum;
  write('persona-3.svg', svg('사람 3 수아 · 휴대폰 사진첩 격자(표지 캡처 섞임) + 튀어나온 캡처 카드 3장(표지 · 가격 막대) + 합계 영수증 띠(글자 없음) · 묶음: album(112,140) · shot-1(250,104) · shot-2(338,88) · shot-3(422,116) · sum(340,266)', body, true));
}
