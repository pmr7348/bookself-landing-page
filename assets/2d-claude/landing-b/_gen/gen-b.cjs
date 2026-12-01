// Bookself landing 시안 B — 2D SVG 소스 생성 (B-S01 ~ S08 · S11 · 스티커 ST-1 ~ ST-10) + 시안 A persona-2-v2
// 규칙: 외곽선 · 그라데이션 · 필터 · text 요소 · width/height 없음(viewBox 만) · 2~3톤 · 둥근 모서리 · 기존 색만
// 예외: 외곽선 장 번호(굵은 테두리 숫자 · mask) · 스티커 흰 다이컷 테두리(흰 stroke 실루엣) · 표시용 획(×2 · ? · 체크 · 끈)
// 글자는 넣지 않음 — 글자 자리는 비워 두고 주석에 좌표를 적음 (메인이 HTML 로 얹음)
const fs = require('fs'), path = require('path');
const ROOT = '<PROJECT_ROOT>';
const OUT = ROOT + '/assets/2d-claude/landing-b';
const A_ANIM = ROOT + '/assets/2d-claude/landing/anim';

const RED = '#e5484d', YEL = '#f5b83d', ORA = '#f28c38', INK = '#2a2d31', GRN = '#2e5e4e', NAV = '#2e3866';
const PAPER = '#f7f3ec', PDEEP = '#efe8dc', CREAM2 = '#fbf6ec', CREAM = '#e8dcc8', W = '#ffffff';
const SH = '#1f2a26', GREY2 = '#8c8273', GREY = '#b9ae9c', WOOD = '#d9b98c', WOOD2 = '#c9a57a', MINT = '#a9c6ba';

const n = v => +(+v).toFixed(1);
const op = o => (o === undefined || o === 1) ? '' : ` fill-opacity="${o}"`;
const R = (x, y, w, h, rx, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${n(rx)}"` : ''} fill="${f}"${op(o)}/>`;
const C = (cx, cy, r, f, o) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${f}"${op(o)}/>`;
const E = (cx, cy, rx, ry, f, o) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}"${op(o)}/>`;
const P = (d, f, o, extra = '') => `<path d="${d}" fill="${f}"${op(o)}${extra}/>`;
const S = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` stroke-opacity="${o}"` : ''}/>`;
const G = (t, inner) => `<g transform="${t}">${inner}</g>`;
// 둥근 네모 path (구멍 뚫기용 evenodd 와 함께)
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${n(x + r)} ${n(y)}h${n(w - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(r)}v${n(h - 2 * r)}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(r)}h${n(-(w - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(-r)} ${n(-r)}v${n(-(h - 2 * r))}a${n(r)} ${n(r)} 0 0 1 ${n(r)} ${n(-r)}z`; };
// 네모 고리(테두리 면) — 바깥 r · 두께 t
const ring = (x, y, w, h, r, t, f, o) => P(rr(x, y, w, h, r) + rr(x + t, y + t, w - 2 * t, h - 2 * t, Math.max(0, r - t)), f, o, ' fill-rule="evenodd"');

const svg = (vb, comment, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" fill="none"${extra}>\n<!-- ${comment} -->\n${body}\n</svg>\n`;
const files = [];
const write = (rel, s) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); files.push([rel, s.length]); };

// 간단한 고정 난수 (같은 결과 재생성)
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// 선 책등 (기존 언어) — 색 f, 띠 band, kind 0 띠 2개 · 1 가운데 라벨 · fo 몸 투명도
function spine(x, by, w, h, f, band, kind = 0, fo, bo = .9) {
  const y = by - h, rx = Math.min(w * 0.18, 6);
  let s = R(x, y, w, h, rx, f, fo) + R(x + w * 0.72, y, w * 0.28, h, rx, SH, .16);
  if (kind === 0) s += R(x, y + h * 0.14, w, Math.max(3, h * 0.05), 0, band, bo) + R(x, y + h * 0.8, w, Math.max(2, h * 0.035), 0, band, bo);
  else s += R(x + w * 0.2, y + h * 0.3, w * 0.42, h * 0.3, 3, band, .6);
  s += R(x + w * 0.15, y + 5, Math.max(2, w * 0.11), h * 0.2, 1.5, W, .22);
  return s;
}
// 누운 책 (옆모습) — 몸 f · 띠 band
function lying(x, y, w, h, f, band) {
  return R(x, y, w, h, Math.min(7, h * .22), f) + R(x, y + h * .7, w, h * .3, 5, SH, .16)
    + R(x + 12, y + h * .17, w * .3, 3.5, 1.8, W, .25) + R(x + w * .55, y + h * .3, w * .26, h * .26, 3, band, .6)
    + R(x + w - 10, y + 3, 6, h - 6, 3, CREAM2, .9);
}

// =====================================================================
// B-S01 표지 천 결 무늬 (반복 타일 · 남색 위 저대비)
// =====================================================================
(function cloth() {
  // 12 × 12 타일: 남색 바탕 + 가로 실(밝게) · 세로 실(어둡게) · 매듭 2점 — 이음매 없음
  const b = R(0, 0, 12, 12, 0, NAV)
    + R(0, 1, 12, 1, 0, W, .05) + R(0, 7, 12, 1, 0, W, .04)
    + R(3, 0, 1, 12, 0, SH, .12) + R(9, 0, 1, 12, 0, SH, .09)
    + R(5, 3, 2, 1, .5, W, .06) + R(10, 9, 1.5, 1, .5, W, .05);
  write('cover/cover-cloth.svg', svg('0 0 12 12', 'B-S01 표지 천 결 타일 12×12 · CSS background-repeat · 남색 #2e3866 바탕 포함 · 저대비(흰 4~6% · 그늘 9~12%)', b));
  // 투명 판: 남색 없이 결만 (표지 판 색을 CSS 로 칠할 때 위에 얹음)
  const o = R(0, 1, 12, 1, 0, W, .05) + R(0, 7, 12, 1, 0, W, .04) + R(3, 0, 1, 12, 0, SH, .12) + R(9, 0, 1, 12, 0, SH, .09) + R(5, 3, 2, 1, .5, W, .06) + R(10, 9, 1.5, 1, .5, W, .05);
  write('cover/cover-cloth-overlay.svg', svg('0 0 12 12', 'B-S01 천 결 결만(바탕 투명) 12×12 · 남색 판 위에 반복', o));
})();

// =====================================================================
// B-S02 표지 두께 부품 · 표지 판 전체 · 면지 무늬
// =====================================================================
(function coverParts() {
  // 책등 띠 (세로로 늘림) 8 × 100
  write('cover/cover-spine-band.svg', svg('0 0 8 100', 'B-S02 책등 띠 · preserveAspectRatio none 로 세로로 늘림 · 표지 왼쪽 x2(8)', R(0, 0, 8, 100, 0, NAV) + R(0, 0, 8, 100, 0, SH, .32) + R(6, 0, 2, 100, 0, SH, .2) + R(1.5, 0, 1, 100, 0, W, .08), ' preserveAspectRatio="none"'));
  // 종이 단면 3줄 4 × 100
  write('cover/cover-page-edge.svg', svg('0 0 4 100', 'B-S02 종이 단면 3줄 · preserveAspectRatio none · 표지 오른쪽 x1(4)', R(0, 0, 4, 100, 0, CREAM) + R(0, 0, 1, 100, 0, CREAM2) + R(1.6, 0, .8, 100, 0, CREAM2) + R(3, 0, 1, 100, 0, CREAM2), ' preserveAspectRatio="none"'));
  // 표지 판 전체 300 × 426 (1 : 1.42) — 종이 단면 · 판 · 책등 띠 · 천 결(pattern)
  const pat = `<defs><pattern id="bcb-cloth" width="12" height="12" patternUnits="userSpaceOnUse">${R(0, 1, 12, 1, 0, W, .05) + R(0, 7, 12, 1, 0, W, .04) + R(3, 0, 1, 12, 0, SH, .12) + R(9, 0, 1, 12, 0, SH, .09) + R(5, 3, 2, 1, .5, W, .06)}</pattern></defs>`;
  const board = 'M0 0H292a6 6 0 0 1 6 6V420a6 6 0 0 1-6 6H0Z';
  const b = pat
    + R(284, 4, 16, 418, 4, CREAM) + R(284, 4, 16, 1.5, 0, CREAM2) + R(296.6, 8, 1, 410, 0, CREAM2) + R(298.4, 10, .8, 406, 0, CREAM2) // 종이 단면(오른쪽 · 위아래 살짝 안쪽)
    + P(board, NAV) + P(board, 'url(#bcb-cloth)')
    + R(0, 0, 10, 426, 0, SH, .3) + R(10, 0, 3, 426, 0, SH, .18) + R(13, 0, 1.5, 426, 0, W, .07);
  write('cover/cover-board.svg', svg('0 0 300 426', 'B-S02 표지 판 1:1.42 · 책등 띠(x 0~10) + 홈(10~14) + 남색 판(오른쪽 모서리 r6) + 천 결 + 오른쪽 종이 단면(296~300) · 글자 · 그림은 DOM 으로 얹음(안쪽 패딩 영역 x 30~270 · y 24~402 권장)', b));

  // 면지 무늬 타일 48 × 48 — 책등 팔레트 작은 반복(저대비) · 종이 깊은 색 바탕
  const t = (x, y, w, h, f) => R(x, y, w, h, 1.5, f, .16);
  const e = R(0, 0, 48, 48, 0, PDEEP)
    + t(4, 6, 4, 14, RED) + t(9, 4, 5, 16, NAV) + t(15, 8, 3.5, 12, YEL) + R(3, 20, 16, 1.2, .6, GREY, .35)
    + t(28, 30, 4, 13, GRN) + t(33, 28, 5, 15, ORA) + t(39, 31, 3.5, 12, INK) + R(27, 43, 16, 1.2, .6, GREY, .35)
    + C(36, 12, 1.4, GREY, .3) + C(12, 36, 1.4, GREY, .3);
  write('cover/endpaper-pattern.svg', svg('0 0 48 48', 'B-S02 면지 무늬 타일 48×48 · 바탕 #efe8dc 포함 · 책등 6색 16% + 선반 줄 · 어긋난 반복(half-drop)', e));
})();

// =====================================================================
// B-S03 표지 그림 — 서점 책장(영상 S1)을 남색 위 2~3톤으로 다시 칠함 + 빼낸 빨간 책 + ?
// =====================================================================
(function coverIllust() {
  seed = 11;
  // 톤: 남색 판 위 흰 12 / 20 / 30% · 그늘(#1f2a26) 30% · 종이 띠 · 빨강(주인공) · 종이 ? 원
  const tones = [[W, .12], [W, .2], [W, .3], [SH, .3], [W, .16]];
  let b = R(24, 12, 432, 246, 14, W, .06); // 책장 뒤판
  b += R(24, 12, 4, 246, 2, W, .05) + R(452, 12, 4, 246, 2, W, .05);
  const row = (by, gapAt) => {
    let s = '', x = 38;
    while (x < 440) {
      const w = 15 + Math.round(rnd() * 12), h = 72 + Math.round(rnd() * 26);
      if (x + w > 444) break;
      if (gapAt && x >= gapAt[0] && x < gapAt[1]) { x = gapAt[1]; continue; }
      const [f, o] = tones[Math.floor(rnd() * tones.length)];
      const y = by - h, rx = Math.min(w * .18, 4);
      s += R(x, y, w, h, rx, f, o) + R(x, y + h * .14, w, 3, 0, CREAM2, .14) + R(x, y + h * .8, w, 2.4, 0, CREAM2, .14);
      x += w + 2 + (rnd() < .15 ? 6 : 0);
    }
    return s;
  };
  b += row(124) + R(24, 124, 432, 8, 4, W, .24);
  b += row(242, [236, 268]) + R(24, 242, 432, 8, 4, W, .24);
  // 빈자리 그늘
  b += R(240, 152, 26, 90, 4, SH, .28);
  // 빼낸 빨간 책 (앞으로 기울어 나옴)
  b += G('translate(262 178) rotate(14)',
    E(0, 66, 22, 4, SH, .25) + R(-15, -64, 30, 128, 6, RED) + R(6.6, -64, 8.4, 128, 6, SH, .16)
    + R(-15, -44, 30, 6, 0, CREAM2, .9) + R(-15, 40, 30, 4.5, 0, CREAM2, .9) + R(-10.5, -58, 3.4, 26, 1.7, W, .22));
  // ? 원 (종이) + 남색 물음표
  b += G('translate(318 104)', C(0, 0, 21, CREAM2) + S('M-5.4 -7c0-3.8 2.6-5.8 5.7-5.8s5.7 2.1 5.7 5.4c0 4.3-5.1 4.6-5.1 8.9', NAV, 4.8) + C(0, 7.9, 3, NAV));
  b += C(300, 126, 3.5, CREAM2) + C(292, 136, 2.2, CREAM2);
  write('cover/cover-illust.svg', svg('0 0 480 270', 'B-S03 표지 그림 16:9 · 바탕 투명(남색 표지 #2e3866 위) · 서점 책장 2단(남색 위 흰 12~30% · 그늘) + 빈자리에서 빠져나온 빨간 책 + 종이색 ? 원 · 글자 자리 없음', b));
})();

// =====================================================================
// B-S04 장서표 — 「이 책의 주인」 칸 · 장서인 자리
// =====================================================================
(function bookplate() {
  let b = R(4, 4, 192, 252, 10, CREAM2)
    + ring(14, 14, 172, 232, 6, 3, NAV) + ring(20, 20, 160, 220, 3, 1.2, NAV, .5);
  // 위 장식: 작은 책등 줄 + 선반
  const sp = [[RED, 16, 26], [NAV, 14, 30], [YEL, 12, 24], [GRN, 16, 28], [ORA, 12, 22], [INK, 14, 30]];
  let x = 100 - (sp.reduce((a, s) => a + s[1] + 2, 0) - 2) / 2;
  sp.forEach(([f, w, h]) => { b += R(x, 62 - h, w, h, 2.5, f) + R(x + w * .72, 62 - h, w * .28, h, 2.5, SH, .16); x += w + 2; });
  b += R(54, 62, 92, 3.5, 1.75, WOOD);
  // 이름 쓰는 줄 · 장서인 자리(빈 칸)
  b += R(34, 168, 132, 2, 1, GREY) + R(34, 140, 40, 2, 1, GREY, .5);
  // r2 T5(2026-11-19): 아래 점 3개(넘김 표시처럼 보임) 삭제
  write('bookplate.svg', svg('0 0 200 260', 'B-S04 장서표 200×260 · 종이 카드 + 남색 이중 테 + 위 책등 줄 장식 · 글자 자리: 「이 책의 주인」 x34~166 · y76~104(가운데 정렬 · 비율 x 17~83% · y 29~40%) · 이름 손글씨 줄 위 x34~166 · y140~166 · 장서인(ST-1) 자리 x124~166 · y180~222(빈 칸)', b));
})();

// =====================================================================
// B-S06 외곽선 장 번호 1 ~ 4 (굵은 테두리 숫자 · mask 로 속을 비움)
// =====================================================================
(function outlineNums() {
  const D = {
    1: 'M40 52L66 30V166',
    2: 'M30 60C30 38 46 26 62 26S94 38 94 60C94 86 70 106 30 166H96',
    3: 'M32 44C38 32 50 26 62 26C80 26 92 38 92 54C92 72 78 84 60 84C82 84 96 98 96 120C96 146 80 166 60 166C46 166 34 160 28 146',
    4: 'M78 166V26L26 124H102',
  };
  const BODY = 22, LINE = 1.5;
  for (const k of [1, 2, 3, 4]) for (const [mode, col, o] of [['paper', WOOD, 1], ['night', MINT, .22]]) {
    const id = `bnum${k}${mode[0]}`;
    const b = `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="192">`
      + `<path d="${D[k]}" stroke="${W}" stroke-width="${BODY + LINE * 2}" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="${D[k]}" stroke="#000000" stroke-width="${BODY - LINE * 2 + 3}" stroke-linecap="round" stroke-linejoin="round"/></mask></defs>`
      + `<rect width="128" height="192" fill="${col}"${op(o)} mask="url(#${id})"/>`;
    write(`chapter-num/num-${k}-${mode}.svg`, svg('0 0 128 192', `B-S06 외곽선 장 번호 ${k} · ${mode === 'paper' ? '종이 깊은 판(#efe8dc) 위 #d9b98c ≈ 1.5:1' : '밤 판(#1f4236) 위 #a9c6ba 22% ≈ 1.55:1'} · 높이 192(데스크톱) / 128(모바일)에서 선 약 1.5px · aria-hidden · mask id ${id}`, b));
  }
})();

// =====================================================================
// 위쪽 묶음을 쪼개는 도구 (A anim 파일 재사용)
// =====================================================================
function readBody(file) { return fs.readFileSync(file, 'utf8').replace(/^[\s\S]*?-->\s*/, '').replace(/\s*<\/svg>\s*$/, ''); }
function topGroups(body) {
  const out = []; let i = 0, depth = 0, start = 0;
  const re = /<\/[a-zA-Z]+>|<[a-zA-Z][^>]*\/>|<[a-zA-Z][^>]*>/g; let m;
  while ((m = re.exec(body))) {
    const t = m[0];
    if (t.startsWith('</')) { depth--; if (depth === 0) out.push(body.slice(start, re.lastIndex)); }
    else if (t.endsWith('/>')) { if (depth === 0) out.push(t); }
    else { if (depth === 0) start = m.index; depth++; }
  }
  return out.map(s => ({ cls: (s.match(/^<g class="([^"]+)"/) || [])[1] || null, s }));
}

// =====================================================================
// 시안 A 정정 — persona-2-v2 (반납일 꼬리표 → 「다 읽으셨나요?」 반납 질문 카드)
// =====================================================================
let persona2v2Body;
(function persona2v2() {
  const src = readBody(A_ANIM + '/persona-2.svg');
  const parts = topGroups(src);
  const card = G('translate(420 140) rotate(4)',
    R(-45, -42, 96, 92, 14, SH, .08)                     // 고정 그늘(원본 꼬리표와 같은 방식)
    + P('M-48 22L-64 40L-36 30Z', W)                      // 말꼬리 (책 더미 쪽)
    + R(-48, -46, 96, 92, 14, W)
    + R(-36, -34, 16, 22, 3, NAV) + R(-31, -34, 4, 22, 0, SH, .16) // 책 썸네일
    + R(-14, -32, 48, 7, 3.5, SH, .85) + R(-14, -20, 34, 5, 2.5, GREY)  // 질문 자리(막대)
    + R(-36, 6, 34, 26, 8, PDEEP) + R(-27, 17, 16, 4, 2, GREY)          // 버튼 1 (종이)
    + R(2, 6, 34, 26, 8, GRN)                                             // 버튼 2 (숲 초록)
    + `<g class="mark">${S('M11 19l5 5 10-10', W, 3.5)}</g>`);
  const body = parts.map(p => p.cls === 'tag' ? `<g class="tag">${card}</g>` : p.s).join('');
  persona2v2Body = body;
  const s = svg('0 0 480 360', '사람 2 현우 · 청구기호 띠 · 바코드 라벨 붙은 도서관 책 더미 + 띠 없는 내 책 두 권(위 · 옆) + 「다 읽으셨나요?」 반납 질문 카드(질문 막대 + 버튼 2 · 숲 초록 버튼에 체크 · 날짜 · 달력 없음) · 묶음: stack(258,178) · own(위 296,60 · 옆 124,202) · tag = 질문 카드(420,140) · mark(초록 버튼 안 체크 · 약 438,159)', body);
  fs.writeFileSync(A_ANIM + '/persona-2-v2.svg', s); files.push(['../landing/anim/persona-2-v2.svg', s.length]);
  fs.writeFileSync(ROOT + '/app/src/assets/anim/persona-2.svg', s);
})();

// =====================================================================
// B-S07 페르소나 1:1 — A anim 묶음을 정사각 안에 다시 놓음 (class 묶음 유지)
// =====================================================================
(function personaSquare() {
  const place = (body, map) => topGroups(body).map(p => { const t = p.cls && map[p.cls]; return t ? `<g class="${p.cls}"><g transform="${t}">${p.s.replace(/^<g class="[^"]+">/, '').replace(/<\/g>$/, '')}</g></g>` : p.s; }).join('');
  const cfg = {
    1: { body: readBody(A_ANIM + '/persona-1.svg'), vb: '0 0 360 360', note: '서가 · 든 빨간 책 · 생각 구름 · ?', outer: 'translate(2 40) scale(.8)', map: { shelf: 'translate(-34 0)' } },
    2: { body: persona2v2Body, vb: '0 0 360 360', note: '책 더미 · 내 책 · 반납 질문 카드(v2)', outer: 'translate(-80 22) scale(.92)', map: {} },
    3: { body: readBody(A_ANIM + '/persona-3.svg'), vb: '0 0 360 360', note: '사진첩 휴대폰 · 캡처 카드 · 합계 띠', outer: 'translate(-22 42) scale(.8)', map: {} },
  };
  for (const k of [1, 2, 3]) {
    const c = cfg[k];
    const body = `<g transform="${c.outer}">` + place(c.body, c.map) + '</g>'; const body2 = body.replace(/id="([^"]+)"/g, 'id="sq$1"').replace(/url\(#([^)]+)\)/g, 'url(#sq$1)');
    write(`persona/persona-${k}-sq.svg`, svg(c.vb, `B-S07 페르소나 ${k} 1:1 · 시안 A anim/persona-${k} 묶음을 정사각으로 다시 놓음(class 유지 · 안쪽 g 에 위치 이동) · ${c.note} · 바탕 투명(종이 위) · 글자 자리 없음 · clipPath id 앞에 sq · 바깥 g 로 축소(${c.outer})`, body2));
  }
})();

// =====================================================================
// B-S08 대출 카드 줄 · 영수증 톱니
// =====================================================================
(function lines() {
  write('loan-card-rule.svg', svg('0 0 16 24', 'B-S08 대출 카드 줄 타일 16×24 · background-repeat · 줄 간격 24(x6 · 본문 16/24 와 맞춤) · 바닥 1px #b9ae9c 60%', R(0, 23, 16, 1, 0, GREY, .6)));
  write('loan-card-margin.svg', svg('0 0 8 24', 'B-S08 대출 카드 왼쪽 세로 이중 줄 타일 8×24 · repeat-y · 빨강 40%(도서 카드 여백선)', R(1, 0, 1, 24, 0, RED, .4) + R(4, 0, 1, 24, 0, RED, .4)));
  const tooth = 'M0 0H16V1L9.2 6.6Q8 7.6 6.8 6.6L0 1Z';
  write('receipt-edge-bottom.svg', svg('0 0 16 8', 'B-S08 영수증 아래 톱니 타일 16×8 · mask-image / background repeat-x · 이 모양 = 종이(흰)', P(tooth, W)));
  write('receipt-edge-top.svg', svg('0 0 16 8', 'B-S08 영수증 위 톱니 타일 16×8 · repeat-x · 이 모양 = 종이(흰)', P('M0 8H16V7L9.2 1.4Q8 .4 6.8 1.4L0 7Z', W)));
})();

// =====================================================================
// B-S11 닫는 장 2D 정지 — 선반에 남색 Vol.01 이 꽂힌 완성
// =====================================================================
(function closing() {
  let b = E(600, 440, 330, 16, MINT, .08) + R(300, 386, 600, 16, 6, WOOD);
  // 누운 책 2 (왼쪽)
  b += lying(318, 356, 142, 34, ORA, CREAM2) + lying(330, 326, 120, 30, GRN, YEL);
  // 선 책 (왼 → 오) — 마지막이 Vol.01
  const row = [[46, 196, CREAM, GRN, 0], [50, 222, INK, YEL, 0], [52, 206, RED, CREAM2, 0], [56, 232, YEL, W, 0], [50, 198, GRN, YEL, 1], [44, 214, ORA, CREAM2, 0]];
  let x = 474;
  row.forEach(([w, h, f, band, k]) => { b += spine(x, 392, w, h, f, band, k); x += w + 2; });
  // Vol.01 (표지와 같은 남색 · 천 결 · 종이 띠 · 빈 이름 판 · 빨간 책갈피 끈)
  const vx = x + 4, vw = 62, vh = 250, vy = 392 - vh;
  b += P(`M${vx + 30} ${vy + 4}V${vy - 22}l-5 6l-5-6V${vy + 4}Z`, RED)                          // 책갈피 끈 (위로 빠져나옴)
    + R(vx, vy, vw, vh, 6, NAV) + R(vx + vw * .72, vy, vw * .28, vh, 6, SH, .16)
    + R(vx, vy + 22, vw, 5, 0, CREAM2, .9) + R(vx, vy + vh - 28, vw, 4, 0, CREAM2, .9)
    + R(vx + 9, vy + 78, vw - 22, 70, 5, CREAM2, .92) + R(vx + 16, vy + 96, vw - 36, 6, 3, NAV, .85) + R(vx + 16, vy + 110, (vw - 36) * .6, 4, 2, NAV, .5)
    + R(vx + 7, vy + 8, 6.6, 50, 3.3, W, .22);
  // 선반 앞
  b += R(300, 394, 600, 8, 4, WOOD) + R(300, 400, 600, 24, 10, WOOD2) + R(300, 400, 600, 8, 4, WOOD) + R(316, 389, 144, 3, 1.5, W, .35);
  write('stage-closing-b.svg', svg('0 -40 1200 675', `B-S11 닫는 장 2D 정지 16:9(3D 대체 · 움직임 줄이기) · 바탕 투명(밤 #0a2b24 위) · 나무 선반 x300~900 · 윗면 y386 · 누운 책 2 + 선 책 6 + 마지막에 꽂힌 남색 Vol.01(x${vx}~${vx + vw} · y${vy}~392 · 빨간 책갈피 끈) · Vol.01 이름 판(빈 칸) x${vx + 9}~${vx + vw - 13} · y${vy + 78}~${vy + 148} — 글자 없음(원하면 막대 그대로 둠)`, b));
})();

// =====================================================================
// B-S05 스티커 · 도장 ST-1 ~ ST-10 (흰 다이컷 테두리 · SVG 안 기울기 ±3° 이내)
// =====================================================================
(function stickers() {
  const st = (name, vb, note, body) => write('stickers/' + name, svg(vb, note, body));
  // 실루엣 흰 테두리 (같은 path 를 흰 굵은 stroke 로 먼저)
  const cut = (d, t = 8) => `<path d="${d}" fill="${W}" stroke="${W}" stroke-width="${t}" stroke-linejoin="round"/>`;

  // ST-1 장서인 — 빨간 네모 테(번진 가장자리) · 속 비움
  const seal = (solid) => {
    let g = '';
    if (solid) g += P(rr(9, 9, 46, 46, 5), RED) + ring(14, 14, 36, 36, 3, 1.5, W, .85);
    else g += ring(9, 9, 46, 46, 5, 5, RED) + ring(17, 17, 30, 30, 2.5, 1.5, RED, .85);
    // 번짐 (바깥 작은 점) · 빠진 자국 (테 안 작은 흰 점)
    g += R(22, 54, 12, 2, 1, RED) + R(53, 30, 2, 9, 1, RED); // 먹 번짐(가장자리 살짝 부풂)
    g += R(solid ? 30 : 12, solid ? 50.5 : 40, solid ? 6 : 1.6, solid ? 1.2 : 5, .6, W, .9); // 덜 찍힌 자국 1
    return R(3, 3, 58, 58, 9, W) + G('rotate(-2 32 32)', g);
  };
  st('st-1-seal.svg', '0 0 64 64', 'ST-1 장서인(빈 도장 틀) 64×64 · 흰 다이컷 + 빨간 이중 테 · −2° · 글자 자리: 안쪽 x20~44 · y20~44 (비율 31~69%) · 글자 색 빨강 #e5484d 권장(흰 위 3.9:1 — 장식 · aria-hidden 전제)', seal(false));
  st('st-1-seal-solid.svg', '0 0 64 64', 'ST-1 장서인 채움형(음각) 64×64 · 빨간 면 + 흰 속 테 · −2° · 글자 자리 x18~46 · y18~46 · 글자 색 종이/흰(빨강 위 3.5:1 — 장식 전제)', seal(true));

  // ST-2 ×2 원형 고무도장 (A problem-1 도장 분리 · 기울기 −3°)
  const x2 = (mark) => C(48, 48, 44, W) + G('translate(48 48) rotate(-3)', `<circle r="38" stroke="${RED}" stroke-width="5"/>` + `<circle r="31" stroke="${RED}" stroke-width="1.5" stroke-opacity=".6"/>`
    + (mark ? S('M-21 -7l14 14M-7 -7l-14 14', RED, 5.5) + S('M2 -9.5c0-5.2 4-8.5 8.8-8.5s8.6 3.2 8.6 7.8c0 4.8-3.6 7.2-8 11.2L2.4 16.5h17.4', RED, 5.5) : ''));
  st('st-2-x2.svg', '0 0 96 96', 'ST-2 ×2 도장 96×96 · 흰 원 다이컷 + 빨간 이중 원 + ×2 표시(획 · A problem-1 과 같은 모양) · −3° · 글자 요소 없음', x2(true));
  st('st-2-x2-blank.svg', '0 0 96 96', 'ST-2 ×2 도장 빈 틀 96×96 · 글자 자리: 원 안 x22~74 · y30~66(비율 23~77% · 31~69%) · 빨강 글자 · −3°', x2(false));

  // ST-3 반납 도장 — 먹색 네모 이중 테 · 날짜 칸 없음
  st('st-3-return.svg', '0 0 120 64', 'ST-3 반납 도장(날짜 칸 없음) 120×64 · 흰 다이컷 + 먹색 이중 테 + 빠진 자국 · +2° · 글자 자리 「반납」: x24~96 · y20~44(비율 20~80% · 31~69%) · 먹 #2a2d31 글자',
    R(3, 3, 114, 58, 12, W) + G('rotate(2 60 32)', ring(12, 11, 96, 42, 7, 4, INK) + ring(18, 17, 84, 30, 4, 1.4, INK, .7)
      + R(34, 11.6, 6, 1.6, .8, W) + R(88, 50.6, 5, 1.6, .8, W)));

  // ST-4 숫자 없는 바코드 라벨
  seed = 5; let bars = '', bx = 14;
  while (bx < 104) { const w = [1.5, 2, 3, 1.5, 4][Math.floor(rnd() * 5)]; if (bx + w > 106) break; bars += `M${n(bx)} 30h${w}v34h${-w}z`; bx += w + [1.5, 2, 3][Math.floor(rnd() * 3)]; }
  st('st-4-barcode.svg', '0 0 120 80', 'ST-4 바코드 라벨 120×80 · 흰 라벨(다이컷) + 먹 막대 · 숫자 없음(가짜 ISBN 금지) · −2° · 글자 자리 「ISBN」: x14~60 · y12~24(비율 12~50% · 15~30%) · 먹 글자',
    G('rotate(-2 60 40)', R(4, 4, 112, 72, 10, W) + R(10, 10, 100, 60, 6, CREAM2, .6) + P(bars, INK) + R(10, 68, 100, 2, 1, GREY, .5)));

  // ST-5 예시 화면 도장 틀 (0°)
  st('st-5-sample.svg', '0 0 112 40', 'ST-5 「예시 화면」 도장 틀 112×40 · 흰 다이컷 + 먹 테(2) · 0°(고지) · 글자 자리 x12~100 · y10~30(비율 11~89% · 25~75%) · t3 13 700 먹 #2a2d31',
    R(2, 2, 108, 36, 10, W) + ring(6, 6, 100, 28, 6, 2, INK));

  // ST-6 가상의 인물 이름표 (0°)
  st('st-6-nametag.svg', '0 0 148 112', 'ST-6 「가상의 인물」 이름표 틀 148×112 · 흰 다이컷 + 남색 머리 띠 + 구멍 + 끈 · 0°(고지) · 글자 자리 x18~130 · y56~94(비율 12~88% · 50~84%) · t3 13 700 먹 글자',
    S('M74 36C58 20 62 5 74 5C86 5 90 20 74 36', GREY2, 2.5)
    + R(6, 24, 136, 84, 14, W) + R(10, 28, 128, 76, 10, W) + P('M20 28H128a10 10 0 0 1 10 10V50H10V38a10 10 0 0 1 10-10Z', NAV) + C(74, 38, 5, CREAM) + R(18, 98, 112, 2, 1, CREAM)
    + S('M74 38V33', GREY2, 2.5));

  // ST-7 쪽지 (노랑 포스트잇 · 접힌 모서리)
  const note = (w, h, f, tilt) => {
    const d = `M${12 + 4} 10H${w - 12 - 4}q4 0 4 4V${h - 34}L${w - 38} ${h - 8}H16q-4 0-4-4V14q0-4 4-4Z`;
    return G(`rotate(${tilt} ${w / 2} ${h / 2})`, cut(d) + P(d, YEL) + P(`M${w - 12} ${h - 34}L${w - 38} ${h - 8}V${h - 28}q0-6 6-6Z`, SH, .14) + R(16, 12, w - 32, 4, 2, W, .25));
  };
  st('st-7-note.svg', '0 0 200 120', 'ST-7 쪽지(노랑 포스트잇 · 오른쪽 아래 접힘) 200×120 · 흰 다이컷 · −2° · 글자 자리 x24~160 · y24~84(비율 12~80% · 20~70%) · 먹 글자(노랑 위 9:1)', note(200, 120, YEL, -2));
  st('st-7-note-wide.svg', '0 0 280 100', 'ST-7 쪽지 넓은 판 280×100 · −1.5° · 글자 자리 x24~232 · y22~68(비율 9~83% · 22~68%) · 먹 글자', note(280, 100, YEL, -1.5));

  // ST-8 책갈피 리본 (장 책등 색 4)
  for (const [nm, f] of [['navy', NAV], ['ink', INK], ['green', GRN], ['orange', ORA]]) {
    const d = 'M9 5H23Q25 5 25 7V56L16 48L7 56V7Q7 5 9 5Z';
    st(`st-8-bookmark-${nm}.svg`, '0 0 32 64', `ST-8 책갈피 리본 ${nm} 32×64 · 흰 다이컷 · 0° · 글자 없음 · 아이콘(16)로 쓸 땐 테두리 포함 비율 1:2`, cut(d, 6) + P(d, f) + R(18, 5, 7, 46, 0, SH, .16) + R(10, 9, 2.4, 14, 1.2, W, .25));
  }

  // ST-9 형광 밑줄 (붓 자국 · 늘림)
  const brush = 'M4 7Q2 9 3 12Q2 16 6 18Q60 20 120 19Q180 21 234 18Q238 15 237 11Q238 7 233 6Q170 3 118 5Q60 3 8 5Q5 5 4 7Z';
  st('st-9-highlight.svg', '0 0 240 24', 'ST-9 형광 밑줄(노랑 #f5b83d 45% 붓 자국) 240×24 · preserveAspectRatio none 으로 낱말 폭에 늘림 · 글자 높이 아래 40% 자리 · 다이컷 없음(밑줄)', P(brush, YEL, .45) + P('M14 9Q80 7 150 8Q200 7 226 9', YEL, .25), );
  st('st-9-highlight-orange.svg', '0 0 240 24', 'ST-9 형광 밑줄 주황(#f28c38 40%) 240×24 · preserveAspectRatio none', P(brush, ORA, .4));

  // ST-10 누운 책 더미 (3권)
  const stack = (border) => {
    const books = [[16, 92, 168, 32, GRN, YEL, 0], [26, 62, 146, 30, ORA, CREAM2, -2], [22, 34, 136, 28, INK, YEL, 2]];
    let s = '';
    if (border) s += books.map(([x, y, w, h, , , r]) => G(`rotate(${r} ${x + w / 2} ${y + h / 2})`, R(x - 5, y - 5, w + 10, h + 10, 12, W))).join('');
    s += books.map(([x, y, w, h, f, band, r]) => G(`rotate(${r} ${x + w / 2} ${y + h / 2})`, lying(x, y, w, h, f, band))).join('');
    return s;
  };
  st('st-10-book-stack.svg', '0 0 200 136', 'ST-10 누운 책 3권 더미 200×136 · 흰 다이컷 · 위 두 권 ±2° · 글자 없음 · 장식(aria-hidden)', stack(true));
  st('st-10-book-stack-plain.svg', '0 0 200 136', 'ST-10 누운 책 더미 다이컷 없는 판(밤 책상 위 사물로 놓을 때) 200×136', stack(false));
})();

for (const [f, s] of files) console.log(String(s).padStart(6), 'B ', f);

// =====================================================================
// 구현 쪽 이름 맞춤 (코디네이터 요청) — 원본 폴더에도 같은 이름 사본 + app/public/assets/illust-b/ 복사
// =====================================================================
(function publish() {
  const APP = ROOT + '/app/public/assets/illust-b';
  const alias = {
    'cover-art.svg': 'cover/cover-illust.svg', 'cover-cloth.svg': 'cover/cover-cloth.svg', 'endpaper.svg': 'cover/endpaper-pattern.svg',
    'desk-stack.svg': 'stickers/st-10-book-stack-plain.svg', 'persona-1.svg': 'persona/persona-1-sq.svg', 'persona-2.svg': 'persona/persona-2-sq.svg', 'persona-3.svg': 'persona/persona-3-sq.svg',
    'receipt-edge.svg': 'receipt-edge-bottom.svg',
    'stickers/seal.svg': 'stickers/st-1-seal.svg', 'stickers/x2.svg': 'stickers/st-2-x2.svg', 'stickers/returned.svg': 'stickers/st-3-return.svg', 'stickers/barcode.svg': 'stickers/st-4-barcode.svg',
    'stickers/virtual.svg': 'stickers/st-6-nametag.svg', 'stickers/bookmark.svg': 'stickers/st-8-bookmark-navy.svg', 'stickers/example.svg': 'stickers/st-5-sample.svg',
  };
  const cp = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
  for (const [to, from] of Object.entries(alias)) { if (to !== from) cp(path.join(OUT, from), path.join(OUT, to)); cp(path.join(OUT, from), path.join(APP, to)); }
  // 나머지(stage-closing-b · 표지 부품 · 장서표 · 장 번호 · 대출 카드 · 영수증 위 · 스티커 변형)도 같은 상대 경로로
  for (const [rel] of files) if (!rel.startsWith('..')) cp(path.join(OUT, rel), path.join(APP, rel));
  console.log('published', Object.keys(alias).length, 'aliases +', files.filter(f => !f[0].startsWith('..')).length, 'files →', APP);
})();

// r2 (2026-11-19 · W4 승인): paper-grain(-night) · desk-stack(B-S10′) · stage-closing-b(B-S11′) · bookplate(T5) — r1 판을 다시 만든 뒤 r2 판으로 덮어씀
require('./gen-b-r2.cjs');
