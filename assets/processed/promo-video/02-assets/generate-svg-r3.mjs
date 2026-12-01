// 소개 영상 r3 — 2D 일러스트 생성기 (설계: _workspace/drafts/ux-plan-landing-b-r3-20261130.md 3-2 VS-01 ~ VS-06)
// 그림 언어: generate-svg.mjs 와 같음 — 2D 플랫 · 외곽선 없음 · 2 ~ 3톤 · 둥근 모서리 · 책등 팔레트
// 실행: node 02-assets/generate-svg-r3.mjs  → 02-assets/svg-r3/*.svg (매번 같은 결과 · 결정적 난수)
//
// 좌표 약속 (01-plan/timeline.json meta.phone 과 같은 값):
//   휴대폰 화면 480 × 1040 · 틀 두께 19 · 틀 518 × 1078 · 틀 위치(1080×1920 화면) x 257 ~ 775 · y 232 ~ 1310
//   캡처(750 × 1624, 2x) → 화면 480 폭 = 0.64 배
//
// 만드는 것 (VS = 설계 3-2 번호)
//   VS-01 hand-phone-back.svg        손바닥 · 손목 · 소매 (휴대폰 뒤 겹)
//   VS-02 hand-phone-thumb.svg       엄지 펼침 (휴대폰 앞 겹)
//         hand-phone-thumb-press.svg 엄지 누름
//   VS-03 book-back-red.svg          빨간 책(마음의 지도) 뒷표지 · 바코드
//   VS-04 scan-frame-overlay.svg     스캐너 캡처 위 꺾쇠 겹침 (캡처 실측 좌표)
//   VS-05 slip-memo.svg · slip-sheet.svg · slip-photo.svg   흩어진 기록 조각 (랜딩 문제 3 조각과 같은 언어)
//   VS-06 shelf-gap.svg              빈자리가 생긴 짧은 책장 (랜딩 문제 2 와 같은 구성)
//   + 보조: phone-frame.svg · icon-fold/*.svg(책장 → 앱 아이콘 접힘 조각 6) · sparkle.svg · stamp-x2.svg
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "svg-r3");
mkdirSync(join(OUT, "icon-fold"), { recursive: true });
const save = (name, w, h, body, note) => {
  writeFileSync(join(OUT, name), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none">\n<!-- ${note.replace(/--/g, "")} -->\n${body}\n</svg>\n`);
  files.push(name);
};
const files = [];

// ── 팔레트 (generate-svg.mjs · 랜딩 E3 책등 · 서비스 brand.css 와 같은 값) ──
const C = {
  green: "#2E5E4E", greenDark: "#244A3E", greenLight: "#3E7C6A",
  red: "#E5484D", redDark: "#C93B40", redPale: "#FFE1E1",
  yellow: "#F5B83D", yellowDark: "#DDA02C",
  charcoal: "#2A2D31", charcoalDark: "#1E2124",
  orange: "#F28C38", orangeDark: "#D9761A",
  navy: "#2E3866", cream: "#E8DCC8", creamDark: "#D6C6AC",
  paper: "#F7F3EC", paperDeep: "#EFE8DC", ink: "#1F2A26", lineGray: "#B9AE9C",
  wood: "#D9B98C", woodDark: "#C9A57A",
  skin: "#F2C4A0", skinShade: "#E9B48E", skinLight: "#F7D3B4", skinLine: "#E0A882",
  frame: "#1A1C20", frameRim: "#2A2D31", // 랜딩 --bl-device-frame = SEED palette gray-1000 (light)
  scanOk: "#7DDCB3", // SEED palette green-400 — 어두운 스캔 판 위에서 보이는 초록
  white: "#FFFFFF",
};

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const f1 = (n) => Math.round(n * 10) / 10;

// 책등 한 권 (generate-svg.mjs 의 spine 과 같은 생김새 · 어두운 면은 잉크 16%)
function spine(x, bottom, w, h, color, band, kind = "bands") {
  const y = bottom - h, r = f1(Math.min(8, w * 0.18));
  let s = `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${color}"/>`;
  s += `<rect x="${f1(x + w * 0.72)}" y="${f1(y)}" width="${f1(w * 0.28)}" height="${f1(h)}" rx="${r}" fill="${C.ink}" fill-opacity=".16"/>`;
  if (kind === "bands") {
    s += `<rect x="${f1(x)}" y="${f1(y + h * 0.15)}" width="${f1(w)}" height="${f1(Math.max(8, h * 0.05))}" fill="${band}" fill-opacity=".9"/>`;
    s += `<rect x="${f1(x)}" y="${f1(y + h * 0.79)}" width="${f1(w)}" height="${f1(Math.max(6, h * 0.035))}" fill="${band}" fill-opacity=".9"/>`;
  } else {
    s += `<rect x="${f1(x + w * 0.24)}" y="${f1(y + h * 0.28)}" width="${f1(w * 0.46)}" height="${f1(h * 0.32)}" rx="${f1(w * 0.12)}" fill="${band}" fill-opacity=".6"/>`;
  }
  s += `<rect x="${f1(x + w * 0.16)}" y="${f1(y + 16)}" width="${f1(Math.max(6, w * 0.12))}" height="${f1(h * 0.2)}" rx="${f1(Math.max(3, w * 0.06))}" fill="${C.white}" fill-opacity=".22"/>`;
  return s;
}

// EAN-13 막대 (표시용 가상 ISBN)
function ean13Bits(d12) {
  const digits = d12.split("").map(Number);
  const sum = digits.reduce((a, d, i) => a + d * (i % 2 ? 3 : 1), 0);
  const all = [...digits, (10 - (sum % 10)) % 10];
  const L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"];
  const G = L.map((s) => s.split("").map((c) => (c === "0" ? "1" : "0")).reverse().join(""));
  const R = L.map((s) => s.split("").map((c) => (c === "0" ? "1" : "0")).join(""));
  const P = ["LLLLLL", "LLGLGG", "LLGGLG", "LLGGGL", "LGLLGG", "LGGLLG", "LGGGLL", "LGLGLG", "LGLGGL", "LGGLGL"];
  let bits = "101";
  for (let i = 1; i <= 6; i++) bits += P[all[0]][i - 1] === "L" ? L[all[i]] : G[all[i]];
  bits += "01010";
  for (let i = 7; i <= 12; i++) bits += R[all[i]];
  return { bits: bits + "101", digits: all.join("") };
}
// 막대를 한 path 로 (이웃한 1 비트는 한 막대로 합침)
function barPath(bits, x0, y0, m, hShort, hLong) {
  let d = "";
  for (let i = 0; i < bits.length; ) {
    if (bits[i] !== "1") { i++; continue; }
    let j = i; while (bits[j] === "1") j++;
    const guard = i < 3 || (i >= 45 && i < 50) || i >= 92;
    d += `M${f1(x0 + i * m)} ${y0}h${f1((j - i) * m)}v${guard ? hLong : hShort}h${f1(-(j - i) * m)}Z`;
    i = j;
  }
  return d;
}

// ───────────────────────── VS-01 손바닥 (휴대폰 뒤) ─────────────────────────
// 700 × 1200 · 1080×1920 화면에 놓는 자리: x 180 · y 720 (그 자리에서 휴대폰 틀 = 이 그림 x 77 ~ 595 · y −488 ~ 590)
// 오른손이 뒤에서 받침 — 손가락 끝 셋 반이 틀 왼쪽 가장자리 밖으로 · 손바닥 둔덕이 틀 오른쪽 · 아래로 조금 · 손목 · 소매는 화면 아래로 나감
// 비율: 휴대폰 폭 518 ≈ 실제 7 cm → 손가락 굵기 ≈ 1.6 cm ≈ 96 · 엄지 굵기 ≈ 104
{
  let b = "";
  // 소매 (아래로 · 조금 오른쪽 · 그림 안에서 끝남 — 잘린 모서리 없음) · 손목은 「예시 화면」 글자(1080 화면 x 456 ~ 576) 오른쪽으로 비켜 감
  b += `<path d="M414 770 C 426 900 440 1060 448 1200 L 700 1200 C 694 1060 678 900 650 752 Z" fill="${C.green}"/>`;
  b += `<path d="M414 770 C 418 820 422 860 426 900 C 516 904 600 884 668 852 C 662 818 656 784 650 752 Z" fill="${C.greenDark}" fill-opacity=".55"/>`;
  b += `<path d="M402 742 C 490 768 580 760 650 724 L 662 790 C 580 826 488 834 412 812 Z" fill="${C.greenLight}"/>`;
  // 손목
  b += `<path d="M430 620 C 436 680 434 730 424 766 C 500 782 576 772 640 742 C 630 700 626 660 632 616 Z" fill="${C.skinShade}"/>`;
  // 손바닥 (거의 휴대폰 뒤 · 오른쪽 둔덕과 오른쪽 아래 끝만 보임)
  b += `<rect x="236" y="214" width="414" height="380" rx="150" fill="${C.skin}"/>`; // 바닥 594 ≈ 틀 아래 끝 590
  b += `<path d="M380 560 C 420 640 520 680 640 640 L 640 520 Z" fill="${C.skin}"/>`;
  b += `<path d="M612 300 C 652 360 664 450 654 540 C 646 610 618 660 570 690 C 606 630 624 560 624 480 C 624 410 620 350 612 300 Z" fill="${C.skinShade}"/>`;
  b += `<rect x="616" y="340" width="18" height="110" rx="9" fill="${C.white}" fill-opacity=".26"/>`;
  // 손가락 넷 (왼쪽 가장자리를 감싸고 끝만 틀 밖으로 · 검지가 가장 위 · 새끼는 반만)
  const fingers = [[18, 196, 96], [8, 300, 96], [20, 404, 92], [44, 504, 80]];
  for (const [x, y, h] of fingers) {
    b += `<rect x="${x}" y="${y}" width="${300 - x}" height="${h}" rx="${h / 2}" fill="${C.skin}"/>`;
    b += `<rect x="${x + 6}" y="${f1(y + h * 0.6)}" width="${294 - x}" height="${f1(h * 0.4)}" rx="${f1(h * 0.2)}" fill="${C.skinShade}"/>`;
    b += `<rect x="${x + 16}" y="${y + 16}" width="26" height="16" rx="8" fill="${C.white}" fill-opacity=".35"/>`;
  }
  save("hand-phone-back.svg", 700, 1200, b,
    "VS-01 손바닥(휴대폰 뒤 겹) 700×1200 · 놓는 자리 x180 y720 · 그 자리에서 휴대폰 틀 = 이 좌표 x77~595 y-488~590 · 외곽선 없음 · 피부 3톤 · 소매 3톤");
}

// ───────────────────────── VS-02 엄지 (휴대폰 앞) ─────────────────────────
// 320 × 420 · 엄지 볼(누르는 점) = (88, 106) — 쉬는 자세: 이 점을 1080 화면 (640, 1010)에 → 그림 왼쪽 위 = (552, 904)
// 뿌리 둔덕 (230, 330) r 66 은 틀 오른쪽 가장자리 · 뒤 손바닥 둔덕 위에 겹쳐 이어짐 (그림 안에서 둥글게 끝남)
// W9 2차 V-A: 엄지 축을 수평에서 38°(아래 · 오른쪽)로 눕혀 — 손끝이 버튼 오른쪽 끝을 짚을 때 몸통이 버튼 글자 · 아래 설명을 지나지 않게
// 380 × 330 · 엄지 볼(누르는 점) = (97, 91) · 뿌리 둔덕 (300, 250) r 62 — 그림 안 정지 기울기(화면 요소 회전 아님)
function thumb(press) {
  const bx = 300, by = 250, rot = -52;
  let b = "";
  if (press) b += `<ellipse cx="97" cy="96" rx="48" ry="24" transform="rotate(${rot + 90} 97 96)" fill="${C.ink}" fill-opacity=".16"/>`;
  b += `<circle cx="${bx}" cy="${by}" r="62" fill="${C.skin}"/>`;
  b += `<path d="M${bx + 40} ${by - 47} A62 62 0 0 1 ${bx + 10} ${by + 61} A54 54 0 0 0 ${bx + 40} ${by - 47} Z" fill="${C.skinShade}"/>`;
  b += `<g transform="rotate(${rot} ${bx} ${by})">`;
  b += `<rect x="${bx - 52}" y="${by - 300}" width="104" height="300" rx="52" fill="${C.skin}"/>`;
  b += `<rect x="${bx + 18}" y="${by - 286}" width="32" height="272" rx="16" fill="${C.skinShade}"/>`;
  if (press) b += `<rect x="${bx - 58}" y="${by - 272}" width="116" height="60" rx="30" fill="${C.skin}"/>`;
  b += `<rect x="${bx - 30}" y="${by - (press ? 284 : 288)}" width="58" height="${press ? 50 : 66}" rx="24" fill="${C.skinLight}"/>`;
  b += `<rect x="${bx - 22}" y="${by - (press ? 276 : 280)}" width="20" height="14" rx="7" fill="${C.white}" fill-opacity=".45"/>`;
  b += `<rect x="${bx - 34}" y="${by - 154}" width="60" height="7" rx="3.5" fill="${C.skinLine}"/>`;
  b += `</g>`;
  return b;
}
save("hand-phone-thumb.svg", 380, 330, thumb(false), "VS-02 엄지 펼침(휴대폰 앞 겹) 380×330 · 누르는 점 (97,91) · 축 = 수평에서 38° 아래 · 오른쪽(W9 2차) · 그림 안 정지 기울기");
save("hand-phone-thumb-press.svg", 380, 330, thumb(true), "VS-02 엄지 누름 380×330 · 누르는 점 (97,91) 그대로 · 손톱이 짧아지고 볼이 퍼지고 손끝 아래 그림자");

// W9 2차 V-A: 오른손 검지 — 아래 · 오른쪽에서 들어와 칸 오른쪽 끝을 짚음 (S7 「메모 찾기」) · 1000 × 900 · 누르는 점 (60, 60) · 소매는 그림 오른쪽 아래 밖으로
{
  let g = "";
  g += `<rect x="400" y="-118" width="760" height="292" rx="60" fill="${C.green}"/><rect x="400" y="-118" width="54" height="292" rx="22" fill="${C.greenLight}"/>`;
  g += `<rect x="176" y="-74" width="270" height="226" rx="96" fill="${C.skin}"/>`;
  [[52, 44], [96, 42], [136, 38]].forEach(([y, h], k) => (g += `<rect x="${196 + k * 8}" y="${y}" width="${150 - k * 12}" height="${h}" rx="${h / 2}" fill="${k % 2 ? C.skin : C.skinShade}"/>`));
  g += `<rect x="0" y="-38" width="250" height="76" rx="38" fill="${C.skin}"/>`;
  g += `<rect x="6" y="10" width="240" height="28" rx="14" fill="${C.skinShade}"/>`;
  g += `<rect x="8" y="-34" width="54" height="34" rx="15" fill="${C.skinLight}"/><rect x="16" y="-30" width="20" height="11" rx="5" fill="${C.white}" fill-opacity=".45"/>`;
  g += `<rect x="96" y="-36" width="44" height="7" rx="3.5" fill="${C.skinLine}" transform="rotate(90 118 -32)"/>`;
  save("hand-point-upleft.svg", 1000, 900, `<g transform="translate(60 60) rotate(38)">${g}</g>`, "W9 2차 오른손 검지 1000×900 · 누르는 점 (60,60) · 축 = 수평에서 38° 아래 · 오른쪽 · 그림 안 정지 기울기 · 소매는 오른쪽 아래 밖");
}

// ───────────────────────── VS-03 빨간 책 뒷표지 ─────────────────────────
{
  const { bits, digits } = ean13Bits("979119876543");
  let rings = "";
  for (let i = 0; i < 6; i++) rings += `<ellipse cx="300" cy="120" rx="${40 + i * 26}" ry="${30 + i * 20}" transform="rotate(-18 300 120)" stroke="${C.white}" stroke-opacity="${f1(0.22 - i * 0.03) || 0.04}" stroke-width="3"/>`;
  let b = "";
  b += `<ellipse cx="214" cy="590" rx="180" ry="10" fill="${C.ink}" fill-opacity=".12"/>`;
  b += `<rect x="6" y="6" width="392" height="572" rx="16" fill="${C.paper}"/>`; // 책 속 종이 (오른쪽 아래로 살짝)
  b += `<rect x="0" y="0" width="390" height="570" rx="16" fill="${C.red}"/>`;
  b += `<rect x="362" y="0" width="28" height="570" rx="12" fill="${C.redDark}"/>`; // 뒷면에서 보는 책등 쪽
  b += `<clipPath id="bk"><rect width="362" height="570" rx="14"/></clipPath><g clip-path="url(#bk)">${rings}</g>`;
  // 소개 글 줄
  b += `<rect x="40" y="58" width="180" height="16" rx="8" fill="${C.white}"/>`;
  [[96, 270], [118, 250], [140, 262], [162, 214], [196, 256], [218, 180]].forEach(([y, w]) => (b += `<rect x="40" y="${y}" width="${w}" height="10" rx="5" fill="${C.redPale}" fill-opacity=".75"/>`));
  b += `<rect x="40" y="252" width="120" height="10" rx="5" fill="${C.redPale}" fill-opacity=".5"/>`;
  b += `<circle cx="58" cy="330" r="18" fill="${C.redPale}" fill-opacity=".55"/>`; // 출판사 표지(로고 자리)
  b += `<rect x="40" y="18" width="10" height="120" rx="5" fill="${C.white}" fill-opacity=".14"/>`;
  // 바코드 판
  const m = 2.8, bw = 95 * m, px = 50, py = 404;
  b += `<rect x="${px}" y="${py}" width="${f1(bw + 44)}" height="140" rx="12" fill="${C.white}"/>`;
  b += `<path d="${barPath(bits, px + 22, py + 16, m, 88, 98)}" fill="${C.charcoalDark}"/>`;
  // 숫자 대신 짧은 막대 (글자 요소 없음 — 어떤 글꼴에서도 같은 모양)
  for (let k = 0; k < 12; k++) b += `<rect x="${f1(px + 30 + k * 21.6)}" y="${py + 118}" width="14" height="6" rx="3" fill="${C.charcoalDark}"/>`;
  b += `<rect x="304" y="404" width="56" height="18" rx="9" fill="${C.redPale}" fill-opacity=".6"/>`;
  save("book-back-red.svg", 420, 600, b, `VS-03 빨간 책(마음의 지도) 뒷표지 420×600 · 표지 언어(등고선)는 red-book-cover.svg 와 같음 · 바코드 판 x${px}~${f1(px + bw + 44)} y${py}~${py + 140} · 표시용 가상 ISBN ${digits} · 글자 요소 없음`);
}

// ───────────────────────── VS-04 스캔 꺾쇠 겹침 ─────────────────────────
// register--default@mobile.png(750×1624) 실측: 꺾쇠 바깥 x 106 ~ 645 · y 136 ~ 495 · 선 6 · 팔 70 · 스캔 판 y 112 ~ 746
// × 0.64 → 화면 480 × 1040 좌표
{
  const s = 0.64, x0 = f1(106 * s), x1 = f1(646 * s), y0 = f1(136 * s), y1 = f1(496 * s);
  const arm = f1(70 * s), r = f1(22 * s), sw = f1(6 * s), h = sw / 2;
  const corners = (ox0, oy0, ox1, oy1) =>
    `M${ox0} ${oy0 + arm}V${oy0 + r}a${r} ${r} 0 0 1 ${r} ${-r}H${ox0 + arm}` +
    `M${ox1 - arm} ${oy0}H${ox1 - r}a${r} ${r} 0 0 1 ${r} ${r}V${oy0 + arm}` +
    `M${ox1} ${oy1 - arm}V${oy1 - r}a${r} ${r} 0 0 1 ${-r} ${r}H${ox1 - arm}` +
    `M${ox0 + arm} ${oy1}H${ox0 + r}a${r} ${r} 0 0 1 ${-r} ${-r}V${oy1 - arm}`;
  const d = corners(f1(x0 + h), f1(y0 + h), f1(x1 - h), f1(y1 - h));
  let b = `<path d="${d}" stroke="${C.scanOk}" stroke-width="${f1(sw * 1.25)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  save("scan-frame-overlay.svg", 480, 1040, b,
    `VS-04 스캔 꺾쇠(인식 초록 · SEED green-400) 480×1040 = 휴대폰 화면 좌표 · 캡처 흰 꺾쇠와 같은 자리(x${x0}~${x1} y${y0}~${y1}) · 인식 전엔 투명, 20.94/28.75 에 켬 · 스캔 판(책 뒷면 clip) = x0~480 y${f1(112 * s)}~${f1(746 * s)} r${f1(40 * s)}`);
  // 스캔 선 따로 (위아래로 움직임)
  save("scan-line.svg", 480, 24, `<rect x="${f1(x0 + 10)}" y="9" width="${f1(x1 - x0 - 20)}" height="6" rx="3" fill="${C.scanOk}"/><rect x="${f1(x0 + 10)}" y="3" width="${f1(x1 - x0 - 20)}" height="18" rx="9" fill="${C.scanOk}" fill-opacity=".22"/>`,
    "VS-04 부속 스캔 선 480×24 · 꺾쇠 안쪽 폭 · 2톤(선 + 옅은 빛)");
}

// ───────────────────────── VS-05 흩어진 기록 조각 3 ─────────────────────────
// 랜딩 anim/problem-3.svg 의 card-1(메모) · card-2(표) · card-3(사진)과 같은 언어를 세로 300×380 으로 · 정지 기울기 ±3° 안
{
  const shadow = `<ellipse cx="150" cy="364" rx="112" ry="8" fill="${C.ink}" fill-opacity=".1"/>`;
  // 메모장
  let m = shadow + `<g transform="rotate(-3 150 190)">`;
  m += `<rect x="38" y="44" width="224" height="300" rx="16" fill="${C.white}"/>`;
  m += `<rect x="38" y="300" width="224" height="44" rx="16" fill="${C.paperDeep}"/><rect x="38" y="300" width="224" height="20" fill="${C.white}"/>`;
  m += `<rect x="110" y="28" width="80" height="34" rx="6" fill="${C.yellow}" fill-opacity=".85"/>`;
  [[96, 160], [126, 136], [156, 150], [186, 104], [216, 140], [246, 86]].forEach(([y, w]) => (m += `<rect x="64" y="${y}" width="${w}" height="12" rx="6" fill="${C.lineGray}"/>`));
  m += `<rect x="62" y="184" width="112" height="16" rx="4" fill="${C.yellow}" fill-opacity=".45"/>`;
  m += `</g>`;
  save("slip-memo.svg", 300, 380, m, "VS-05 메모장 조각 300×380 · 노랑 테이프 · 회색 줄 · 한 줄 노랑 띠 · −3°");
  // 표
  let t = shadow + `<g transform="rotate(2 150 190)">`;
  t += `<rect x="34" y="56" width="232" height="280" rx="16" fill="${C.white}"/>`;
  t += `<rect x="54" y="78" width="192" height="34" rx="8" fill="${C.green}" fill-opacity=".9"/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) {
    const hi = r === 2 && c === 1;
    t += `<rect x="${54 + c * 66}" y="${128 + r * 40}" width="60" height="30" rx="6" fill="${hi ? C.yellow : C.cream}" fill-opacity="${hi ? 0.75 : 1}"/>`;
  }
  t += `</g>`;
  save("slip-sheet.svg", 300, 380, t, "VS-05 표 조각 300×380 · 초록 머리 줄 + 칸 3×5 · 한 칸 노랑 · +2°");
  // 사진 (책 쪽을 찍어 둔 사진)
  let p = shadow + `<g transform="rotate(3 150 190)">`;
  p += `<rect x="44" y="40" width="212" height="300" rx="14" fill="${C.white}"/>`;
  p += `<rect x="62" y="58" width="176" height="200" rx="8" fill="${C.green}"/>`;
  p += `<path d="M78 92 Q114 80 148 92 V236 Q114 224 78 236 Z" fill="${C.paper}"/><path d="M152 92 Q186 80 222 92 V236 Q186 224 152 236 Z" fill="${C.cream}"/>`;
  [[110, 52], [126, 58], [142, 46], [158, 56], [174, 40]].forEach(([y, w]) => (p += `<rect x="88" y="${y}" width="${w}" height="6" rx="3" fill="${C.lineGray}"/>`));
  p += `<rect x="86" y="155" width="60" height="10" rx="3" fill="${C.yellow}" fill-opacity=".6"/>`;
  [[110, 50], [126, 44], [142, 54], [158, 38]].forEach(([y, w]) => (p += `<rect x="162" y="${y}" width="${w}" height="6" rx="3" fill="${C.lineGray}"/>`));
  p += `<circle cx="214" cy="76" r="9" fill="${C.yellow}"/>`;
  p += `<rect x="62" y="276" width="96" height="10" rx="5" fill="${C.cream}"/><rect x="62" y="296" width="60" height="10" rx="5" fill="${C.cream}"/>`;
  p += `</g>`;
  save("slip-photo.svg", 300, 380, p, "VS-05 사진 조각 300×380 · 흰 테두리 안 초록 사진 = 펼친 책 두 쪽 · 노랑 밑줄 한 줄 · +3°");
}

// ───────────────────────── VS-06 빈자리 책장 ─────────────────────────
// 랜딩 problem-2-lent.svg 의 책장(x 42 ~ 358)을 2.6배 언어로 다시 · 빈자리(점선) = x 440 ~ 522 · 바닥 y 448
{
  seed = 23;
  const W = 900, H = 520, base = 448;
  let b = `<ellipse cx="450" cy="500" rx="400" ry="12" fill="${C.ink}" fill-opacity=".08"/>`;
  b += `<rect x="40" y="60" width="820" height="${base - 60 + 8}" rx="32" fill="${C.paperDeep}"/>`;
  const books = [
    [74, 74, 300, C.green, C.yellow, "bands"], [152, 66, 340, C.red, C.paper, "bands"], [222, 86, 280, C.charcoal, C.yellow, "plate"],
    [312, 72, 320, C.yellow, C.white, "bands"], [388, 46, 258, C.cream, C.green, "bands"],
    // 빈자리 440 ~ 522
    [530, 92, 330, C.navy, C.cream, "bands"], [626, 66, 284, C.orange, C.paper, "bands"], [696, 76, 344, C.cream, C.green, "bands"], [776, 70, 296, C.green, C.yellow, "plate"],
  ];
  for (const [x, w, h, c, band, kind] of books) b += spine(x, base, w, h, c, band, kind);
  b += `<rect x="441.5" y="${base - 301.5}" width="79" height="298" rx="10" stroke="#8C8273" stroke-width="5" stroke-dasharray="14 12" stroke-linecap="round"/>`;
  b += `<rect x="20" y="${base}" width="860" height="40" rx="20" fill="${C.wood}"/><rect x="20" y="${base + 22}" width="860" height="18" rx="9" fill="${C.woodDark}"/><rect x="50" y="${base + 6}" width="200" height="6" rx="3" fill="${C.white}" fill-opacity=".35"/>`;
  save("shelf-gap.svg", W, H, b,
    "VS-06 빈자리 책장 900×520 · 랜딩 문제 02 와 같은 구성 · 빈자리 점선 x441~521 y147~448 (빨간 책등 80×300 을 x441 y148 에 겹쳐 두었다 뺀다) · 날아가는 자취 = M481 140 C 520 40 700 110 780 60 S 900 -20 980 10 (S2b offset-path · 1080 무대에선 +이 그림 위치)");
}

// ───────────────────────── 보조: 휴대폰 틀 (랜딩 PhoneMockup 과 같은 모양) ─────────────────────────
// 화면 480×1040 + 사방 19(폭 4%) = 518×1078 · 바깥 r32 · 안 r22 · 아일랜드 · 상태 줄 · 버튼 없음 · 그림자는 CSS(SEED s3 비율)
{
  const b = `<path fill-rule="evenodd" d="M32 0H486A32 32 0 0 1 518 32V1046A32 32 0 0 1 486 1078H32A32 32 0 0 1 0 1046V32A32 32 0 0 1 32 0Z M41 19H477A22 22 0 0 1 499 41V1037A22 22 0 0 1 477 1059H41A22 22 0 0 1 19 1037V41A22 22 0 0 1 41 19Z" fill="${C.frame}"/>` +
    `<path fill-rule="evenodd" d="M40 17H478A24 24 0 0 1 502 41V1037A24 24 0 0 1 478 1061H40A24 24 0 0 1 16 1037V41A24 24 0 0 1 40 17Z M41 19H477A22 22 0 0 1 499 41V1037A22 22 0 0 1 477 1059H41A22 22 0 0 1 19 1037V41A22 22 0 0 1 41 19Z" fill="${C.frameRim}"/>`;
  save("phone-frame.svg", 518, 1078, b, "보조 휴대폰 틀 518×1078 · 화면 구멍 x19~499 y19~1059 r22 · 틀 색 = 랜딩 --bl-device-frame(SEED gray-1000 #1A1C20) + 안쪽 테 2톤 · 특정 기기 흉내 없음");
}

// ───────────────────────── 보조: 책장 → 앱 아이콘 접힘 조각 (app-icon.svg 와 같은 128 격자) ─────────────────────────
// 여섯 장 모두 viewBox 0 0 128 128 · 같은 상자에 겹치면 app-icon.svg 와 똑같은 그림 — S3 에서 한 장씩 움직임
{
  const fold = (name, body, note) => {
    writeFileSync(join(OUT, "icon-fold", name), `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128" fill="none">\n<!-- ${note.replace(/--/g, "")} -->\n${body}\n</svg>\n`);
    files.push("icon-fold/" + name);
  };
  fold("plate.svg", `<rect width="128" height="128" rx="28" fill="#F4F6F5"/>`, "아이콘 판 — 접힐 때 뒤에서 생김");
  fold("book-1.svg", `<rect x="28" y="44" width="14" height="52" rx="2" fill="#E2412F"/>`, "책 1 빨강 (13.75 꽂힘)");
  fold("book-2.svg", `<rect x="45" y="30" width="16" height="66" rx="2" fill="#F2B705"/><rect x="49" y="40" width="8" height="2.5" rx="1" fill="#FFFFFF" opacity=".6"/>`, "책 2 노랑 (14.06)");
  fold("book-3.svg", `<rect x="64" y="50" width="13" height="46" rx="2" fill="#1E1E1E"/>`, "책 3 차콜 (14.375)");
  fold("book-4.svg", `<rect x="80" y="38" width="15" height="58" rx="2" fill="#F08A24"/><rect x="84" y="48" width="7" height="2.5" rx="1" fill="#FFFFFF" opacity=".6"/>`, "책 4 주황 (14.69)");
  fold("plank.svg", `<rect x="22" y="96" width="84" height="6" rx="2" fill="#2E5E4E"/>`, "선반 — 아이콘 초록 (접힌 뒤)");
  fold("plank-wood.svg", `<rect x="22" y="96" width="84" height="6" rx="2" fill="${C.wood}"/><rect x="22" y="99.5" width="84" height="2.5" rx="1.2" fill="${C.woodDark}"/>`, "선반 — 나무색 (초록 바탕 위에서 보이게 · 접히며 plank.svg 로 크로스페이드)");
}

// ───────────────────────── 보조: 반짝임 · ×2 도장 ─────────────────────────
save("sparkle.svg", 64, 64, `<path d="M32 2C34 22 42 30 62 32C42 34 34 42 32 62C30 42 22 34 2 32C22 30 30 22 32 2Z" fill="${C.yellow}"/><path d="M32 18C33 28 36 31 46 32C36 33 33 36 32 46C31 36 28 33 18 32C28 31 31 28 32 18Z" fill="${C.white}" fill-opacity=".7"/>`,
  "보조 반짝임 별 64×64 · 노랑 + 흰 속 2톤 · 한 번만 나타났다 사라짐(반복 없음)");
save("stamp-x2.svg", 240, 240,
  `<circle cx="120" cy="120" r="110" fill="${C.white}"/><g transform="translate(120 120) rotate(-3) scale(2.5)"><circle r="38" stroke="${C.red}" stroke-width="5"/><circle r="31" stroke="${C.red}" stroke-width="1.5" stroke-opacity=".6"/><path d="M-21 -7l14 14M-7 -7l-14 14" stroke="${C.red}" stroke-width="5.5" stroke-linecap="round"/><path d="M2 -9.5c0-5.2 4-8.5 8.8-8.5s8.6 3.2 8.6 7.8c0 4.8-3.6 7.2-8 11.2L2.4 16.5h17.4" stroke="${C.red}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  "보조 ×2 도장 240×240 · 랜딩 stickers/st-2-x2.svg 와 같은 모양(2.5배) · 글자 요소 없음 · −3°");

// ───────────────────────── 2부 추가: 왼손 ─────────────────────────
// 왼손 + 빨간 책(앞표지) 520×720 — S5 휴대폰 왼쪽 아래에 든 책 · 엄지가 표지 왼쪽 가장자리 앞 · 소매는 그림 왼쪽 아래로
{
  let b = `<ellipse cx="330" cy="470" rx="150" ry="9" fill="${C.ink}" fill-opacity=".1"/>`;
  b += `<path d="M0 1500 L0 560 C 60 536 130 538 176 560 L 262 1500 Z" fill="${C.green}"/>`; // W9: 소매가 화면 밖까지
  b += `<path d="M0 548 C 64 526 136 528 184 552 L 190 590 C 130 568 60 568 0 590 Z" fill="${C.greenLight}"/>`;
  b += `<rect x="104" y="330" width="196" height="236" rx="84" fill="${C.skin}"/>`;
  b += `<rect x="104" y="470" width="80" height="96" rx="40" fill="${C.skinShade}"/>`;
  // 책 (red-book-cover.svg 와 같은 언어 · 300×420)
  let rings = "";
  for (let i = 0; i < 7; i++) rings += `<ellipse cx="370" cy="210" rx="${40 + i * 22}" ry="${30 + i * 17}" transform="rotate(-18 370 210)" stroke="${C.white}" stroke-opacity="${f1(0.75 - i * 0.08)}" stroke-width="3"/>`;
  b += `<rect x="194" y="40" width="300" height="420" rx="14" fill="${C.paper}"/>`;
  b += `<rect x="180" y="40" width="300" height="420" rx="14" fill="${C.red}"/><rect x="180" y="40" width="22" height="420" rx="10" fill="${C.redDark}"/>`;
  b += `<clipPath id="lb"><rect x="202" y="40" width="278" height="420" rx="12"/></clipPath><g clip-path="url(#lb)">${rings}</g>`;
  b += `<circle cx="376" cy="208" r="6" fill="${C.white}"/><rect x="224" y="358" width="150" height="18" rx="9" fill="${C.white}"/><rect x="224" y="386" width="92" height="10" rx="5" fill="${C.white}" fill-opacity=".7"/>`;
  // 엄지 (앞)
  b += `<g transform="rotate(-38 160 470)"><rect x="124" y="300" width="74" height="190" rx="37" fill="${C.skin}"/><rect x="170" y="310" width="24" height="170" rx="12" fill="${C.skinShade}"/><rect x="136" y="306" width="42" height="48" rx="18" fill="${C.skinLight}"/></g>`;
  save("hand-left-red-book.svg", 520, 1500, b, "2부 왼손 + 빨간 책 앞표지 520×1500(W9: 소매 연장) · S5 휴대폰 왼쪽 아래(휴대폰 뒤 겹) · 표지 언어 = red-book-cover.svg");
}
// 왼손 검지 (가리키기) 720×300 — 누르는 점 (692,124) · 화면 왼쪽 밖에서 들어와 휴대폰 위쪽을 누름 (S7 「메모 찾기」)
{
  let b = "";
  b += `<rect x="-40" y="64" width="250" height="210" rx="44" fill="${C.green}"/><rect x="176" y="60" width="44" height="218" rx="18" fill="${C.greenLight}"/>`;
  b += `<rect x="206" y="78" width="250" height="196" rx="86" fill="${C.skin}"/>`;
  [[166, 44], [208, 42], [246, 38]].forEach(([y, h], k) => (b += `<rect x="${300 - k * 6}" y="${y}" width="${170 - k * 14}" height="${h}" rx="${h / 2}" fill="${k % 2 ? C.skin : C.skinShade}"/>`));
  b += `<rect x="400" y="92" width="306" height="64" rx="32" fill="${C.skin}"/>`;
  b += `<rect x="404" y="132" width="296" height="24" rx="12" fill="${C.skinShade}"/>`;
  b += `<rect x="640" y="96" width="50" height="30" rx="14" fill="${C.skinLight}"/><rect x="648" y="100" width="18" height="10" rx="5" fill="${C.white}" fill-opacity=".45"/>`;
  b += `<rect x="330" y="58" width="150" height="56" rx="28" fill="${C.skin}"/><rect x="336" y="94" width="140" height="20" rx="10" fill="${C.skinShade}"/>`;
  save("hand-point-left.svg", 720, 300, b, "2부 왼손 검지 720×300 · 누르는 점 (692,124) · 소매 왼쪽 · 회전 없이 가로로 들어옴");
}

console.log(`svg-r3 · ${files.length} files →`, OUT);
console.log(files.join("\n"));
