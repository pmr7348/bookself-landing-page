// 영상용 2D 일러스트 생성기 — 앱 일러스트와 같은 언어(외곽선 없음 · 2~3톤 · 둥근 모서리)
// 실행: node promo-video/02-assets/generate-svg.mjs  → promo-video/02-assets/svg/*.svg
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "svg");
mkdirSync(OUT, { recursive: true });

// 앱 팔레트 (책등 색 · 진한 면 · 띠)
const SPINES = [
  ["#2E5E4E", "#244A3E", "#F5B83D"], // 초록
  ["#E5484D", "#C93B40", "#FFE1E1"], // 빨강
  ["#F5B83D", "#DDA02C", "#FFFFFF"], // 노랑
  ["#2B2F33", "#1E2124", "#F5B83D"], // 차콜
  ["#F08A24", "#D9761A", "#FFE9D2"], // 주황
  ["#3E7C6A", "#2F6556", "#E8DCC8"], // 연초록
  ["#E8DCC8", "#D6C6AC", "#2E5E4E"], // 크림
  ["#1F3B57", "#172D43", "#F5B83D"], // 남색
  ["#B85C8A", "#9C4B74", "#FFFFFF"], // 자두
];

// 결정적 난수 (매번 같은 그림)
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];

function spine(x, baseY, w, h, [c, dark, band], tilt = 0) {
  const y = baseY - h;
  const bands = rnd() < 0.7
    ? `<rect x="${x}" y="${y + h * 0.14}" width="${w}" height="${Math.max(6, h * 0.05)}" fill="${band}" opacity=".9"/>
       <rect x="${x}" y="${y + h * 0.78}" width="${w}" height="${Math.max(5, h * 0.035)}" fill="${band}" opacity=".9"/>`
    : `<rect x="${x + w * 0.25}" y="${y + h * 0.3}" width="${w * 0.5}" height="${h * 0.32}" rx="${w * 0.12}" fill="${band}" opacity=".55"/>`;
  const g = `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(8, w * 0.18)}" fill="${c}"/>
    <rect x="${x + w * 0.72}" y="${y}" width="${w * 0.28}" height="${h}" rx="${Math.min(6, w * 0.12)}" fill="${dark}"/>
    ${bands}
    <rect x="${x + w * 0.18}" y="${y + 10}" width="${Math.max(4, w * 0.12)}" height="${h * 0.22}" rx="3" fill="#FFFFFF" opacity=".22"/>`;
  return tilt ? `<g transform="rotate(${tilt} ${x + w / 2} ${baseY})">${g}</g>` : g;
}

function plank(y, w) {
  return `
    <rect x="0" y="${y}" width="${w}" height="34" rx="10" fill="#D9B892"/>
    <rect x="0" y="${y + 20}" width="${w}" height="14" rx="6" fill="#C9A27A"/>
    <rect x="24" y="${y + 6}" width="${w * 0.28}" height="6" rx="3" fill="#FFFFFF" opacity=".35"/>`;
}

// 1) 서점 책장 — 3단 · 가운데 단 가운데에 빨간 책 자리(빈칸)를 비운다
{
  const W = 1080, H = 1320, shelves = [380, 820, 1260];
  let body = `<rect width="${W}" height="${H}" fill="#EFE4D2"/>`;
  // 뒤판 나뭇결 세로줄
  for (let x = 60; x < W; x += 180) body += `<rect x="${x}" y="0" width="4" height="${H}" fill="#E4D6BF"/>`;
  shelves.forEach((by, si) => {
    let x = 18;
    while (x < W - 30) {
      // 가운데 단의 빈칸 (빨간 책이 빠져나올 자리) 460~560
      if (si === 1 && x > 420 && x < 560) { x = 566; continue; }
      const w = 44 + Math.floor(rnd() * 34);
      const h = 230 + Math.floor(rnd() * 110);
      const tilt = rnd() < 0.08 ? -6 : 0;
      if (x + w > W - 18) break;
      body += spine(x, by, w, h, pick(SPINES), tilt);
      x += w + 4 + Math.floor(rnd() * 3);
      if (rnd() < 0.06) x += 40; // 군데군데 빈 공간
    }
    body += plank(by, W);
  });
  // 빈칸 안쪽 그림자
  body += `<rect x="470" y="${820 - 300}" width="86" height="300" rx="8" fill="#3B2F22" opacity=".14"/>`;
  writeFileSync(join(OUT, "bookstore-shelf.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<!-- 서점 책장 3단 · 가운데 단 x 470~556 이 S1 에서 빨간 책이 빠지는 자리 -->
${body}</svg>`);
}

// 2) 빨간 책 — 책등(선반에 꽂힌 모습)
writeFileSync(join(OUT, "red-book-spine.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="300" viewBox="0 0 80 300">
  <rect width="80" height="300" rx="9" fill="#E5484D"/>
  <rect x="56" width="24" height="300" rx="8" fill="#C93B40"/>
  <rect y="42" width="80" height="14" fill="#FFE1E1"/>
  <rect y="238" width="80" height="10" fill="#FFE1E1"/>
  <rect x="22" y="80" width="12" height="130" rx="6" fill="#FFFFFF" opacity=".85"/>
  <rect x="14" y="12" width="9" height="60" rx="4" fill="#FFFFFF" opacity=".25"/>
</svg>`);

// 3) 빨간 책 — 앞표지 (앱 목업 「마음의 지도」 표지와 같은 언어 · 등고선 무늬)
{
  let rings = "";
  for (let i = 0; i < 7; i++) {
    const rx = 40 + i * 22, ry = 30 + i * 17;
    rings += `<ellipse cx="190" cy="170" rx="${rx}" ry="${ry}" transform="rotate(-18 190 170)" fill="none" stroke="#FFFFFF" stroke-opacity="${0.75 - i * 0.08}" stroke-width="3"/>`;
  }
  writeFileSync(join(OUT, "red-book-cover.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="440" viewBox="0 0 320 440">
  <ellipse cx="166" cy="430" rx="140" ry="9" fill="#1F2A26" opacity=".12"/>
  <rect x="14" y="0" width="300" height="420" rx="14" fill="#F7F3EC"/>
  <rect x="0" y="0" width="300" height="420" rx="14" fill="#E5484D"/>
  <rect x="0" y="0" width="22" height="420" rx="10" fill="#C93B40"/>
  <clipPath id="c"><rect x="22" y="0" width="278" height="420" rx="12"/></clipPath>
  <g clip-path="url(#c)">${rings}</g>
  <circle cx="196" cy="168" r="6" fill="#FFFFFF"/>
  <rect x="44" y="318" width="150" height="18" rx="9" fill="#FFFFFF"/>
  <rect x="44" y="346" width="92" height="10" rx="5" fill="#FFFFFF" opacity=".7"/>
  <rect x="40" y="18" width="10" height="120" rx="5" fill="#FFFFFF" opacity=".18"/>
</svg>`);
}

// 4) 책 뒷면 — 바코드 (S4 스캔용 · 가상의 ISBN)
{
  // EAN-13 패턴 생성 (표시용 · 실제 책 아님)
  const L = ["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"];
  const G = L.map((s) => s.split("").map((c) => (c === "0" ? "1" : "0")).reverse().join(""));
  const R = L.map((s) => s.split("").map((c) => (c === "0" ? "1" : "0")).join(""));
  const P = ["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
  const digits = "9791198765435";
  let bits = "101";
  for (let i = 1; i <= 6; i++) bits += P[+digits[0]][i - 1] === "L" ? L[+digits[i]] : G[+digits[i]];
  bits += "01010";
  for (let i = 7; i <= 12; i++) bits += R[+digits[i]];
  bits += "101";
  const m = 2.6, bx = 50, by = 300;
  let bars = "";
  for (let i = 0; i < bits.length; i++) {
    if (bits[i] !== "1") continue;
    const guard = i < 3 || (i >= 45 && i < 50) || i >= 92;
    bars += `<rect x="${(bx + i * m).toFixed(1)}" y="${by}" width="${m}" height="${guard ? 118 : 106}" fill="#1E2124"/>`;
  }
  writeFileSync(join(OUT, "book-back-barcode.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="480" viewBox="0 0 360 480">
  <!-- 책 뒷면 · 바코드는 표시용 가상 ISBN 979-11-98765-43-5 -->
  <rect width="360" height="480" rx="16" fill="#F7F3EC"/>
  <rect x="338" width="22" height="480" rx="10" fill="#E8DCC8"/>
  <rect x="40" y="48" width="230" height="14" rx="7" fill="#C9BBA4"/>
  <rect x="40" y="76" width="260" height="10" rx="5" fill="#DCCFBA"/>
  <rect x="40" y="96" width="240" height="10" rx="5" fill="#DCCFBA"/>
  <rect x="40" y="116" width="200" height="10" rx="5" fill="#DCCFBA"/>
  <rect x="40" y="148" width="250" height="10" rx="5" fill="#DCCFBA"/>
  <rect x="40" y="168" width="170" height="10" rx="5" fill="#DCCFBA"/>
  <rect x="36" y="284" width="276" height="160" rx="10" fill="#FFFFFF"/>
  ${bars}
  <text x="174" y="438" text-anchor="middle" font-family="Pretendard Variable, sans-serif" font-size="17" letter-spacing="3" fill="#1E2124">9 791198 765435</text>
</svg>`);
}

// 5) 선반 위에 쌓이는 책등 줄 (S7 · 하나씩 등장할 그룹 id spine-N)
{
  let body = "", x = 20;
  seed = 42;
  for (let i = 0; i < 13; i++) {
    const w = 46 + Math.floor(rnd() * 22), h = 150 + Math.floor(rnd() * 70);
    body += `<g class="sp" id="spine-${i}">${spine(x, 230, w, h, SPINES[i % SPINES.length], i === 12 ? -8 : 0)}</g>`;
    x += w + 5;
  }
  writeFileSync(join(OUT, "spine-row.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="${x + 20}" height="270" viewBox="0 0 ${x + 20} 270">${body}${plank(230, x + 20)}</svg>`);
}

console.log("svg written to", OUT);
