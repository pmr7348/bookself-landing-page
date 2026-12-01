// 랜딩 캡처용 모의 표지 4장 — 서비스 모의 데이터에서 coverUrl: null 인 책 (W9 r3 보통 2 · 2026-12-01)
// 서비스 표지(book/design/assets/2d-claude/src/covers/make-covers.mjs)와 같은 그림 언어 · 같은 틀:
//   400×580 · 외곽선 없는 납작한 면 · 왼쪽 제본 그림자(bind) + 1.5px 밝은 줄 · 제목 · 지은이 글자
// 바탕(주)색 = 서비스 db.ts 가 이 책들에 해시로 배정한 FALLBACK_COLORS 값 그대로 → coverColor 가 바뀌지 않는다
// 서비스 폴더는 고치지 않는다. 캡처 때만 페이지 안에서 coverUrl 을 이 그림으로 채운다(_capture-r3.mjs covers).
// 사용: node _make-covers.mjs   → *.svg · *.png(400×580 · 서비스 render-covers.mjs 와 같은 방식) · _sheet.png
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire("<SERVICE_ROOT>/package.json");
const { chromium } = require("playwright");

const OUT = path.dirname(fileURLToPath(import.meta.url));
const SERIF = "'Noto Serif KR','Nanum Myeongjo','Batang','AppleMyungjo',serif";
const SANS = "'Pretendard','Malgun Gothic','Apple SD Gothic Neo',sans-serif";
const W = 400, H = 580;
const wrap = (body, defs = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>${defs}<linearGradient id="bind" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".6" stop-color="#000" stop-opacity=".04"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs>
${body}
<rect x="0" y="0" width="16" height="${H}" fill="url(#bind)"/>
<rect x="16" y="0" width="1.5" height="${H}" fill="#fff" fill-opacity=".12"/>
</svg>`;
const t = (x, y, s, txt, o = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.serif ? SERIF : SANS}" font-size="${s}" font-weight="${o.w || 400}" fill="${o.c || "#111"}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}>${txt}</text>`;

// 도시의 새벽 (박지훈 · 골목출판) — 바탕 #F5B83D
const skyline = (base, rows, fill, win) => {
  let x = 0, out = "";
  for (const [w, h] of rows) {
    out += `<rect x="${x}" y="${base - h}" width="${w}" height="${h + 2}" fill="${fill}"/>`;
    if (win) for (let yy = base - h + 16; yy < base - 14; yy += 22) for (let xx = x + 8; xx < x + w - 10; xx += 16) if ((xx * 7 + yy * 3) % 5 < 2) out += `<rect x="${xx}" y="${yy}" width="7" height="9" rx="1.5" fill="${win}"/>`;
    x += w;
  }
  return out;
};
const dawn = wrap(`
<rect width="${W}" height="${H}" fill="#F5B83D"/>
<rect y="250" width="${W}" height="330" fill="#F7C963"/>
<circle cx="250" cy="372" r="74" fill="#FCE3A6"/>
${skyline(430, [[46, 120], [38, 170], [54, 96], [42, 150], [60, 118], [36, 182], [50, 104], [52, 140], [42, 90]], "#3A4A80", null)}
${skyline(470, [[58, 96], [44, 140], [66, 112], [40, 74], [56, 128], [48, 92], [52, 118], [36, 84]], "#2E3866", "#F5B83D")}
<rect y="468" width="${W}" height="112" fill="#2E3866"/>
${t(36, 96, 50, "도시의 새벽", { w: 800, c: "#2E3866", ls: -1 })}
${t(38, 132, 16, "박지훈 소설", { c: "#5A4A1E" })}
${t(364, 548, 12, "골목출판", { c: "#F7C963", a: "end", ls: 2 })}`);

// 접어 둔 페이지의 지도 (한유진 · 나루) — 바탕 #2A2D31
const folded = wrap(`
<rect width="${W}" height="${H}" fill="#2A2D31"/>
<path d="M60 176 L132 160 L204 176 L276 160 L340 176 L340 456 L276 440 L204 456 L132 440 L60 456 Z" fill="#F4F1EA"/>
<path d="M132 160 L132 440 L204 456 L204 176 Z" fill="#E7E1D4"/>
<path d="M276 160 L276 440 L340 456 L340 176 Z" fill="#E7E1D4"/>
<path d="M300 176 L340 176 L340 216 Z" fill="#C9C1B0"/>
<path d="M300 176 L340 216 L300 216 Z" fill="#F4F1EA"/>
<g fill="#2E5E4E" fill-opacity=".22"><circle cx="110" cy="236" r="26"/><circle cx="246" cy="374" r="34"/></g>
<path d="M92 404 C 120 360, 150 380, 168 330 S 230 250, 262 286 S 300 330, 312 250" fill="none" stroke="#E5484D" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12"/>
<circle cx="92" cy="404" r="8" fill="#E5484D"/>
<path d="M312 226 c -13 0 -22 10 -22 22 c 0 16 22 34 22 34 s 22 -18 22 -34 c 0 -12 -9 -22 -22 -22 Z" fill="#F5B83D"/>
<circle cx="312" cy="248" r="7" fill="#2A2D31"/>
${t(36, 96, 38, "접어 둔 페이지의", { w: 800, c: "#FFFFFF", ls: -1 })}
${t(36, 142, 38, "지도", { w: 800, c: "#FFFFFF", ls: -1 })}
${t(38, 520, 15, "한유진 지음", { c: "#C9C7C2" })}
${t(38, 550, 12, "나루", { c: "#8E8B85", ls: 2 })}`);

// 밑줄 긋는 오후 (정서윤 · 여백) — 바탕 #2E3866
const lines = [[60, 250, 260], [60, 282, 230], [60, 314, 280], [60, 346, 210], [60, 378, 250], [60, 410, 190]];
const underline = wrap(`
<rect width="${W}" height="${H}" fill="#2E3866"/>
<rect x="44" y="214" width="312" height="236" rx="10" fill="#F3E6C4"/>
<g fill="#2E3866" fill-opacity=".22">${lines.map(([x, y, w]) => `<rect x="${x}" y="${y - 8}" width="${w}" height="8" rx="4"/>`).join("")}</g>
<rect x="56" y="318" width="268" height="12" rx="6" fill="#F5B83D"/>
<rect x="60" y="306" width="280" height="8" rx="4" fill="#2E3866" fill-opacity=".55"/>
<rect x="268" y="398" width="96" height="16" rx="8" fill="#E5484D" transform="rotate(-24 316 406)"/>
<path d="M262 414 l -16 10 l 6 -18 z" fill="#F6DCBE" transform="rotate(-24 316 406)"/>
<circle cx="328" cy="150" r="30" fill="#F5B83D" fill-opacity=".9"/>
${t(36, 108, 44, "밑줄 긋는 오후", { serif: 1, w: 700, c: "#F3E6C4" })}
${t(38, 146, 15, "정서윤 에세이", { c: "#B9BEDA" })}
${t(38, 540, 12, "여백", { c: "#8D94BE", ls: 2 })}`);

// 읽다가 멈춘 문장들 (임도윤 · 나지막) — 바탕 #F28C38 · 영상 캡처 history--memo-search-results 에 보이는 책
const paused = wrap(`
<rect width="${W}" height="${H}" fill="#F28C38"/>
<path d="M200 252 C 160 236, 100 232, 52 240 L 52 452 C 100 444, 160 448, 200 466 Z" fill="#FFF4E0"/>
<path d="M200 252 C 240 236, 300 232, 348 240 L 348 452 C 300 444, 240 448, 200 466 Z" fill="#F6E6CC"/>
<g fill="#2A2D31" fill-opacity=".2">${[284, 312, 340, 368].map((y) => `<rect x="76" y="${y}" width="${y === 368 ? 54 : 100}" height="7" rx="3.5"/>`).join("")}</g>
<g fill="#2A2D31" fill-opacity=".45">${[0, 1, 2].map((i) => `<circle cx="${142 + i * 14}" cy="371.5" r="3.5"/>`).join("")}</g>
<path d="M286 230 h 26 v 104 l -13 -12 l -13 12 Z" fill="#2E5E4E"/>
${t(36, 96, 40, "읽다가 멈춘", { w: 800, c: "#2A2D31", ls: -1 })}
${t(36, 146, 40, "문장들", { w: 800, c: "#2A2D31", ls: -1 })}
${t(38, 520, 15, "임도윤 지음", { c: "#4A2E14" })}
${t(38, 550, 12, "나지막", { c: "#7A4A1E", ls: 2 })}`);

const covers = { "city-dawn": dawn, "folded-map": folded, "underline-afternoon": underline, "paused-sentences": paused };
for (const [id, svg] of Object.entries(covers)) fs.writeFileSync(`${OUT}/${id}.svg`, svg);

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
for (const id of Object.keys(covers)) {
  await p.setContent(`<body style="margin:0">${covers[id]}</body>`);
  await p.evaluate(() => document.fonts.ready);
  await p.locator("svg").screenshot({ path: `${OUT}/${id}.png` });
}
// 확인용 시트 — 서비스 표지 몇 장과 나란히
const SVC = "<SERVICE_ROOT>/public/mock/covers";
const cells = [...Object.keys(covers).map((id) => [id, `${OUT}/${id}.png`]), ...["mind-map", "night-library", "money-flow", "tiny-habits"].map((id) => [`(서비스) ${id}`, `${SVC}/${id}.png`])]
  .map(([n, f]) => `<div style="text-align:center;font:12px sans-serif"><img src="data:image/png;base64,${fs.readFileSync(f).toString("base64")}" style="width:150px;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,.2)"><div>${n}</div></div>`).join("");
const s = await b.newPage({ viewport: { width: 1200, height: 300 } });
await s.setContent(`<body style="margin:16px;display:grid;grid-template-columns:repeat(7,1fr);gap:16px;background:#f2f2f2">${cells}</body>`);
await s.screenshot({ path: `${OUT}/_sheet.png`, fullPage: true });
await b.close();
console.log("covers", Object.keys(covers).join(" · "));
