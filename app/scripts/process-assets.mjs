// 원본 가공 (자르기 · 변환 · 압축 — 생성 아님) → assets/processed/landing/ → app/public/assets/
// 원본은 고치지 않는다: 서비스 캡처(book/design/04-build/captures) · 새로 찍은 캡처(assets/processed/captures) · 영상 산출물(book/promo-video/05-output)
//
// r3 (2026-12-01 · W4 승인 L1 · L6):
// - 원본은 **서비스 11-30 캡처가 먼저**다. assets/processed/captures/ 는 서비스 세트에 없는 화면(빌린 책 탭)만 채운다.
//   (옛 판 3장은 assets/processed/captures/_old-20261118/ 로 옮김 — 하위 폴더라 여기서 읽지 않는다)
// - SCREENS 는 { out, from } — 출력 이름과 원본 이름이 다를 수 있다 (books--book-manage ← books--grid--book-manage-sheet · W1 C06)
// - 기본 실행은 screens · crops 만 만든다. 영상 · 포스터 · og · 그림 · 브랜드 복사는 `--all` 일 때만
//   (서비스 promo-video 원본이 랜딩 v2 영상 · 포스터를 덮지 않게)
// - 시안 A 크롭(hero-card · closing-login)은 B 에서 안 써 다시 만들지 않는다 (W1 C14 — public 에 있는 11-18 판 그대로)
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const BOOK = "<SERVICE_ROOT>";
const SRC_CAP = `${BOOK}/design/04-build/captures`;
const SRC_NEW = `${root}/assets/processed/captures`;
const OUT = `${root}/assets/processed/landing`;
const PUB = `${root}/app/public/assets`;
const ALL = process.argv.includes("--all");
fs.mkdirSync(`${OUT}/screens`, { recursive: true });
fs.mkdirSync(`${OUT}/crops`, { recursive: true });
fs.mkdirSync(`${OUT}/media`, { recursive: true });

// W9 r3 1차 반영 (2026-12-01) — 표지를 채워 다시 찍은 판이 있으면 그것 먼저 (서비스 원본 캡처와 다름 · 모의 데이터라 예시 화면 원칙 안)
//   찍은 방법: captures-r3/_capture-r3.mjs covers · 표지 그림 assets/2d-claude/landing-b/covers · 기록 _workspace/reviews/ux-review-landing-b-r3-20261201.md 「W9 1차 반영」
const SRC_FILLED = `${SRC_NEW}/covers-filled`;
// 3x 캡처(영상용 · 같은 방식) — 확대해 보이는 크롭(zoom-oneliner)은 여기서 자른다
const SRC_3X = `${root}/assets/processed/promo-video/02-assets/captures-r3`;
// 표지 채운 판 → 서비스 캡처 → 랜딩이 직접 찍은 것
const src = (name) => {
  const f = `${SRC_FILLED}/${name}@mobile.png`;
  if (fs.existsSync(f)) return f;
  const a = `${SRC_CAP}/${name}@mobile.png`;
  return fs.existsSync(a) ? a : `${SRC_NEW}/${name}@mobile.png`;
};

// ③ 고정 무대 14 장면 (W2 r3 1-4-1 · 750×1624 → 2x 750 · 1x 375). 웹캠 창(register--webcam)은 따로 만든 판 그대로.
const SCREENS = [
  { out: "register--default" }, // 0
  { out: "register--first-success" }, // 1
  { out: "register--bulk-select--bulk-status-sheet" }, // 2
  { out: "search--results" }, // 3
  { out: "register--already-registered" }, // 4 (새)
  { out: "search--results-not-owned--book-manage-sheet" }, // 5
  { out: "books--book-manage", from: "books--grid--book-manage-sheet" }, // 6 (새 이름 · …default--book-manage-sheet 는 표지 빈칸)
  { out: "books--default" }, // 7
  { out: "books--borrowed-tab" }, // 8 (서비스 세트에 없음 → assets/processed/captures 직접 캡처)
  { out: "books--default--return-dialog" }, // 9
  { out: "books--default--return-record-step-filled" }, // 10 (새)
  { out: "books--wish-tab" }, // 11
  { out: "history--default" }, // 12
  { out: "history--memos" }, // 13 (새)
];

// 크롭 (2x 원본 px 기준 · W2 r3 1-4-4 · 1-4-5 · 1-7-1 · 결과 _workspace/drafts/r3-sources-20261201.md)
// pad: "white" = 흰 바탕 채움 · "copy" = 마지막 줄 복제(회색 카드 면이 이어짐)
const CROPS = [
  { name: "value-money", from: "search--results", left: 0, top: 0, width: 750, height: 760, padTo: 893, pad: "white" }, // 둘째 책 행(표지 그림자 739) 아래 · 셋째 표지(772) 위
  { name: "value-time", from: "register--bulk-done", left: 0, top: 235, width: 750, height: 893 }, // 반짝임(336) 위 ~ 「목록에서 보기」(1136) 위
  { name: "value-record", from: "history--memos", left: 0, top: 0, width: 750, height: 804, padTo: 893, pad: "copy" }, // 둘째 메모 「1장」 아래 구분선(804) 바로 위까지
  // W9 r3 보통 1 — 표지 빼고 오른쪽 글 묶음만(제목 · 지은이 · 배지 · 한 줄 평). 3x 원본 px(2x 158 ~ 588 · 290 ~ 504 = 430 × 214)
  // 글 실측 3x: 제목 453 · 한 줄 평 696 ~ 736 · 아이콘 258 · 글 321 ~ 867 → 위아래 18 · 좌우 21 / 15 여백. 2x 파일 = 원본 645 그대로(줄이지 않음)
  { name: "zoom-oneliner", from3x: "register--already-registered", left: 237, top: 435, width: 645, height: 321 },
  { name: "flow-return-record", from: "books--default--return-record-step-filled", left: 0, top: 113, width: 750, height: 893 }, // 「반납을 마쳤어요」(166) ~ 한 줄 평 칸(986) + 20 · 도움말(1007 ~ 1030) · 「남기기」 밖 (W6 r3 — top 140 은 아래 여백 3px)
];

async function webp(input, out, width, extract) {
  let img = sharp(input);
  if (extract) img = img.extract(extract);
  await img.resize({ width }).webp({ quality: 82 }).toFile(out);
}

for (const s of SCREENS) {
  const input = src(s.from ?? s.out);
  if (!fs.existsSync(input)) {
    console.warn("없음:", input);
    continue;
  }
  await webp(input, `${OUT}/screens/${s.out}@2x.webp`, 750);
  await webp(input, `${OUT}/screens/${s.out}@1x.webp`, 375);
  console.log("screen", s.out, "←", path.relative(BOOK, input).startsWith("..") ? path.relative(root, input) : `book/${path.relative(BOOK, input)}`);
}

for (const c of CROPS) {
  const input = c.from3x ? `${SRC_3X}/${c.from3x}@3x.png` : src(c.from);
  const meta = await sharp(input).metadata();
  const extract = { left: c.left, top: c.top, width: c.width, height: Math.min(c.height, meta.height - c.top) };
  let img = sharp(input).extract(extract);
  if (c.padTo) {
    const bottom = c.padTo - extract.height;
    img = c.pad === "copy" ? img.extend({ bottom, extendWith: "copy" }) : img.extend({ bottom, background: "#ffffff" });
  }
  const buf = await img.png().toBuffer();
  await sharp(buf).resize({ width: c.width }).webp({ quality: 82 }).toFile(`${OUT}/crops/${c.name}@2x.webp`);
  await sharp(buf).resize({ width: Math.round(c.width / 2) }).webp({ quality: 82 }).toFile(`${OUT}/crops/${c.name}@1x.webp`);
}

const copyDir = (a, b) => {
  fs.mkdirSync(b, { recursive: true });
  for (const f of fs.readdirSync(a)) {
    const p = `${a}/${f}`;
    if (fs.statSync(p).isDirectory()) copyDir(p, `${b}/${f}`);
    else fs.copyFileSync(p, `${b}/${f}`);
  }
};
// public 으로 복사 — 이번에 만든 화면 · 크롭만
for (const s of SCREENS) for (const d of ["1x", "2x"]) {
  const f = `${s.out}@${d}.webp`;
  if (fs.existsSync(`${OUT}/screens/${f}`)) fs.copyFileSync(`${OUT}/screens/${f}`, `${PUB}/screens/${f}`);
}
for (const c of CROPS) for (const d of ["1x", "2x"]) fs.copyFileSync(`${OUT}/crops/${c.name}@${d}.webp`, `${PUB}/crops/${c.name}@${d}.webp`);

// 공유 미리보기 1200×630 — 포스터 가운데를 종이색 바탕에 얹음
// W9 r3 가벼움 7 (2026-12-01): 세로 포스터의 장식 원 두 개가 포스터 가장자리(x 423 · 777)에서 세로로 잘려 보였다
//   → 포스터 안 장식 원(납작한 두 색 + 가장자리 섞임)을 바탕색으로 지우고, 같은 두 색 원을 1200 판 안에서 끝나게 새로 그린다.
//   글 · 아이콘 · 버튼은 포스터 그대로(원 위에 걸친 그림자만 남음). 따로 실행: `node scripts/process-assets.mjs --og`
async function makeOg() {
  const BG = [247, 243, 236], CIRCLES = [[228, 231, 223], [247, 233, 208]]; // 포스터 실측 — 바탕 · 세이지 원 · 크림 원
  const { data, info } = await sharp(`${BOOK}/promo-video/05-output/poster.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  // 원 위 픽셀 p ≈ a·(B + t·(C − B)) — a = 그림자 어둡기(1 = 그림자 없음) · t = 원 가장자리 섞임. p = a·B + b·(C − B) 를 최소제곱으로 풀어
  // 남는 값이 작고 b/a 가 원 쪽이면 → a·B(같은 그림자가 바탕 위에 진 색)로 바꾼다. 글 · 아이콘 · 노랑 버튼은 남는 값이 커서 그대로.
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  // 원 자리 찾기 — 원 색과 같은 픽셀의 위아래 끝 = 지름 · 잘리지 않은 쪽 끝에서 중심 x
  const W = info.width;
  // (같은 색 픽셀이 30개 넘는 줄만 — 글 가장자리 등 우연히 같은 색 점은 뺌)
  const fits = CIRCLES.map((C) => {
    const rows = new Map();
    for (let i = 0, k = 0; i < data.length; i += 3, k++)
      if (Math.abs(data[i] - C[0]) + Math.abs(data[i + 1] - C[1]) + Math.abs(data[i + 2] - C[2]) <= 3) {
        const x = k % W, y = (k / W) | 0, r = rows.get(y) ?? { n: 0, x0: 1e9, x1: -1 };
        r.n++, (r.x0 = Math.min(r.x0, x)), (r.x1 = Math.max(r.x1, x)), rows.set(y, r);
      }
    const ys = [...rows].filter(([, r]) => r.n > 30).map(([y]) => y);
    const y0 = Math.min(...ys), y1 = Math.max(...ys), R = (y1 - y0) / 2;
    const x0 = Math.min(...ys.map((y) => rows.get(y).x0)), x1 = Math.max(...ys.map((y) => rows.get(y).x1));
    return { cy: (y0 + y1) / 2, cx: x0 <= 0 ? x1 - R : x0 + R, R };
  });
  // 원 안에 진 그림자(색이 섞인 그림자 포함)는 곱셈이라 p ∘ B / C 로 바탕 위 그림자로 옮긴다 — 흰 아이콘 · 노랑 버튼 · 검은 글은 비율이 범위 밖이라 그대로
  for (let i = 0, k = 0; i < data.length; i += 3, k++) {
    const x = k % W, y = (k / W) | 0;
    CIRCLES.forEach((C, j) => {
      const f = fits[j];
      if (Math.hypot(x - f.cx, y - f.cy) > f.R - 2) return;
      const q = [0, 1, 2].map((c) => data[i + c] / C[c]);
      if (q.every((v) => v > 0.6 && v < 1.02)) data.set(q.map((v, c) => Math.round(Math.min(1, v) * BG[c])), i);
    });
  }
  for (let i = 0; i < data.length; i += 3) {
    const p = [data[i], data[i + 1], data[i + 2]];
    for (const C of CIRCLES) {
      const d = [C[0] - BG[0], C[1] - BG[1], C[2] - BG[2]];
      const bb = dot(BG, BG), bd = dot(BG, d), dd = dot(d, d), pb = dot(p, BG), pd = dot(p, d);
      const det = bb * dd - bd * bd;
      const a = (pb * dd - pd * bd) / det, b = (pd * bb - pb * bd) / det;
      const r = Math.hypot(p[0] - a * BG[0] - b * d[0], p[1] - a * BG[1] - b * d[1], p[2] - a * BG[2] - b * d[2]);
      if (a > 0.5 && a < 1.02 && b / a > 0.02 && b / a < 1.08 && r < 2.5) {
        data.set(BG.map((v) => Math.round(v * Math.min(1, a))), i);
        break;
      }
    }
  }
  const poster = await sharp(data, { raw: info }).resize({ height: 630 }).png().toBuffer();
  const pmeta = await sharp(poster).metadata();
  const hex = (c) => `rgb(${c.join(",")})`;
  // 원 = 포스터와 같은 자리 느낌(세이지 왼쪽 위 · 크림 오른쪽 아래) · 포스터 칸(x 423 ~ 777) 밖 · 판 안에서 끝남
  const circles = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><circle cx="230" cy="230" r="150" fill="${hex(CIRCLES[0])}"/><circle cx="975" cy="410" r="140" fill="${hex(CIRCLES[1])}"/></svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: hex(BG) } })
    .composite([{ input: circles, left: 0, top: 0 }, { input: poster, left: Math.round((1200 - pmeta.width) / 2), top: 0 }])
    .png()
    .toFile(`${OUT}/media/og.png`);
}
if (process.argv.includes("--og") && !ALL) {
  await makeOg();
  fs.copyFileSync(`${OUT}/media/og.png`, `${PUB}/media/og.png`);
  console.log("og", `${PUB}/media/og.png`);
}

if (ALL) {
  // 영상 포스터 WebP · 영상은 원본 복사 (경량본은 ffmpeg가 없어 만들지 못함 — 「소스 필요」)
  const VID = `${BOOK}/promo-video/05-output`;
  // 포스터 = 영상 첫 장면(S1 빨간 책을 든 손) — 엔드 카드(poster.png)는 노란 시작 버튼 그림이 있어 떠 있는 버튼과 둘로 보임 (P1)
  await sharp(`${VID}/stills/t02.4.png`).resize({ width: 720 }).webp({ quality: 80 }).toFile(`${OUT}/media/poster.webp`);
  fs.copyFileSync(`${VID}/bookself-intro-60s.mp4`, `${OUT}/media/bookself-intro-60s.mp4`);

  await makeOg();
  copyDir(`${OUT}/media`, `${PUB}/media`);
  const svgSrc = `${root}/assets/2d-claude/landing`;
  if (fs.existsSync(svgSrc)) copyDir(svgSrc, `${PUB}/illust`);
  fs.mkdirSync(`${PUB}/brand`, { recursive: true });
  fs.copyFileSync(`${BOOK}/promo-video/02-assets/svg/app-icon.svg`, `${PUB}/brand/app-icon.svg`);
  fs.copyFileSync(`${BOOK}/public/assets/2d-claude/icons/kakao-symbol.svg`, `${PUB}/brand/kakao-symbol.svg`);
}
console.log("done", ALL ? "(--all)" : "(screens · crops)");
