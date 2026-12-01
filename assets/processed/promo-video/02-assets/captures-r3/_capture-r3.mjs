// r3 직접 캡처 — 서비스 캡처와 같은 방식: 375×812 · deviceScaleFactor 2(또는 3) · ?state= 쿼리 · routes.json steps(data-testid 클릭)
// 사용: node capture-r3.mjs <outDir> <job>   (job: check | borrowed | x3)
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire("<SERVICE_ROOT>/package.json");
const { chromium } = require("playwright");

const BASE = "http://localhost:5199";
const [, , outDir, job] = process.argv;
fs.mkdirSync(outDir, { recursive: true });

async function settle(page) {
  await page.waitForLoadState("networkidle", { timeout: 6000 }).catch(() => console.log("  (networkidle 6s 넘음 — 계속)"));
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.images];
    await Promise.race([Promise.all(imgs.map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))), new Promise((r) => setTimeout(r, 4000))]);
  });
  await page.waitForTimeout(1200);
}

// W9 r3 보통 2 (2026-12-01) — 표지를 채워 다시 찍기. 서비스 모의 데이터에서 coverUrl: null 인 책 4권(화면에 보이는 것)에
// 랜딩이 만든 모의 표지(assets/2d-claude/landing-b/covers · 서비스 표지와 같은 그림 언어)를 페이지 안에서만 채운다.
// 방법: fetch 를 감싸 msw 가 돌려준 JSON 에서 그 책(id · 제목)의 coverUrl 만 data: 그림으로 바꾼다. 서비스 파일은 고치지 않는다.
const COVER_DIR = "<PROJECT_ROOT>/assets/2d-claude/landing-b/covers";
const FILL = { "97911942108223": ["도시의 새벽", "city-dawn"], "9788901000020": ["접어 둔 페이지의 지도", "folded-map"], "9788901000031": ["밑줄 긋는 오후", "underline-afternoon"], "9788901000034": ["읽다가 멈춘 문장들", "paused-sentences"] };
const coverMap = () => Object.fromEntries(Object.entries(FILL).map(([id, [title, f]]) => [id, { title, url: `data:image/png;base64,${fs.readFileSync(`${COVER_DIR}/${f}.png`).toString("base64")}` }]));
function fillCovers(map) {
  const byTitle = Object.fromEntries(Object.values(map).map((v) => [v.title, v.url]));
  const fix = (v) => {
    if (Array.isArray(v)) return v.forEach(fix);
    if (!v || typeof v !== "object") return;
    if ("coverUrl" in v && !v.coverUrl) {
      const u = map[v.id]?.url ?? map[v.isbn13]?.url ?? map[v.bookId]?.url ?? byTitle[v.title];
      if (u) v.coverUrl = u;
    }
    for (const k in v) fix(v[k]);
  };
  const orig = window.fetch.bind(window);
  window.fetch = async (...a) => {
    const r = await orig(...a);
    if (!(r.headers.get("content-type") || "").includes("json")) return r;
    const j = await r.clone().json().catch(() => undefined);
    if (j === undefined) return r;
    fix(j);
    return new Response(JSON.stringify(j), { status: r.status, statusText: r.statusText, headers: r.headers });
  };
}

async function shot({ url, steps = [], file, dpr = 2, full = false, covers = false }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: dpr, colorScheme: "light", locale: "ko-KR", timezoneId: "Asia/Seoul" });
  if (covers) await ctx.addInitScript(fillCovers, coverMap());
  const page = await ctx.newPage();
  // 모의 데이터 날짜가 「오늘」 기준 — 서비스 캡처 시각(11-30 20:50 KST)에 고정해 2x 세트와 같은 화면으로
  await page.clock.setFixedTime(new Date("2026-11-30T20:50:00+09:00"));
  console.log("go", file); await page.goto(BASE + url, { timeout: 20000 });
  await settle(page);
  for (const s of steps) {
    if (typeof s === "string" || s.click) await page.click(`[data-testid="${typeof s === "string" ? s : s.click}"]`);
    else if (s.fill) await page.fill(`[data-testid="${s.fill}"]`, s.value);
    await settle(page);
  }
  // 화면에 보이는 「표지 없음 자리」 수 (서비스 Cover · 등록 화면 fallback)
  const noCover = await page.evaluate(() => [...document.querySelectorAll(".cover__none, .reg__nocover")].filter((e) => { const r = e.getBoundingClientRect(); return r.height > 0 && r.bottom > 0 && r.top < innerHeight; }).length);
  // 이미지가 모두 실제로 그려졌는지(빈 표지 방지) 기록
  const imgs = await page.evaluate(() => [...document.images].filter((i) => i.getBoundingClientRect().height > 0).map((i) => ({ src: i.src.split("/").pop(), ok: i.complete && i.naturalWidth > 0 })));
  if (full) {
    const extra = await page.evaluate(() => Math.max(0, ...[...document.querySelectorAll("*")].map((e) => (getComputedStyle(e).overflowY.match(/auto|scroll/) ? e.scrollHeight - e.clientHeight : 0))));
    await page.setViewportSize({ width: 375, height: 812 + extra });
    await settle(page);
    console.log("  full extra", extra);
  }
  await page.screenshot({ path: `${outDir}/${file}`, fullPage: full });
  await browser.close();
  console.log(file, "imgs", imgs.length, "broken", imgs.filter((i) => !i.ok).map((i) => i.src.slice(0, 40)).join(",") || "0", "noCover", noCover);
}

const borrowed = { url: "/books?state=default", steps: ["tab-borrowed"] };
if (job === "check") {
  await shot({ url: "/books?state=default", file: "books--default@mobile.png" });
  await shot({ url: "/books?state=wish-tab", file: "books--wish-tab@mobile.png" });
}
if (job === "borrowed") await shot({ ...borrowed, file: "books--borrowed-tab@mobile.png" });
if (job === "x3") {
  const X3 = [
    ["register--already-registered", { url: "/register?state=already-registered" }],
    ["books--default", { url: "/books?state=default" }],
    ["books--borrowed-tab", borrowed],
    ["books--wish-tab", { url: "/books?state=wish-tab" }],
    ["history--memo-search-results", { url: "/history?state=memo-search-results" }],
    ["history--default", { url: "/history?state=default" }],
  ];
  for (const [n, r] of X3) await shot({ ...r, file: `${n}@3x.png`, dpr: 3 });
  await shot({ url: "/history?state=memos", file: "history--memos@full-3x.png", dpr: 3, full: true });
}
if (job === "x3b") {
  await shot({ url: "/history?state=memo-search-results", file: "history--memo-search-results@mobile-check.png" });
  await shot({ url: "/history?state=memo-search-results", file: "history--memo-search-results@3x.png", dpr: 3 });
  await shot({ url: "/history?state=default", file: "history--default@3x.png", dpr: 3 });
  await shot({ url: "/history?state=memos", file: "history--memos@full-3x.png", dpr: 3, full: true });
}

// covers / plain — 2x 18 장(랜딩 장면 원본 + 크롭 원본 + 영상 2x) · 3x 6 · 전체 길이 1. plain 은 채우지 않고 같은 목록(방식 검증용)
if (job === "covers" || job === "plain") {
  const covers = job === "covers";
  const ret = ["tab-borrowed", "book-card-first", "return-button"];
  const filled = [...ret, "return-read-button", "rating-good", { fill: "one-liner-input", value: "다음 권도 사서 읽고 싶다" }];
  const X2 = [
    ["register--default", { url: "/register?state=default" }],
    ["register--first-success", { url: "/register?state=first-success" }],
    ["register--bulk-select--bulk-status-sheet", { url: "/register?state=bulk-select", steps: ["select-all", "bulk-apply-button"] }],
    ["register--bulk-done", { url: "/register?state=bulk-done" }],
    ["search--results", { url: "/search?state=results" }],
    ["register--already-registered", { url: "/register?state=already-registered" }],
    ["search--results-not-owned--book-manage-sheet", { url: "/search?state=results-not-owned", steps: [{ fill: "search-input", value: "고전" }, "search-tab-not-owned", "missing-book-first"] }],
    ["books--grid--book-manage-sheet", { url: "/books?state=grid", steps: ["book-card-first"] }],
    ["books--default", { url: "/books?state=default" }],
    ["books--borrowed-tab", borrowed],
    ["books--default--return-dialog", { url: "/books?state=default", steps: ret }],
    ["books--default--return-record-step", { url: "/books?state=default", steps: [...ret, "return-read-button"] }],
    ["books--default--return-record-step-filled", { url: "/books?state=default", steps: filled }],
    ["books--default--return-toast-after-record", { url: "/books?state=default", steps: [...filled, "return-record-submit"] }],
    ["books--wish-tab", { url: "/books?state=wish-tab" }],
    ["history--default", { url: "/history?state=default" }],
    ["history--memos", { url: "/history?state=memos" }],
    ["history--memo-search-results", { url: "/history?state=memo-search-results" }],
  ];
  for (const [n, r] of X2) await shot({ ...r, file: `${n}@mobile.png`, covers });
  const X3 = [
    ["register--already-registered", { url: "/register?state=already-registered" }],
    ["books--default", { url: "/books?state=default" }],
    ["books--borrowed-tab", borrowed],
    ["books--wish-tab", { url: "/books?state=wish-tab" }],
    ["history--memo-search-results", { url: "/history?state=memo-search-results" }],
    ["history--default", { url: "/history?state=default" }],
  ];
  for (const [n, r] of X3) await shot({ ...r, file: `${n}@3x.png`, dpr: 3, covers });
  await shot({ url: "/history?state=memos", file: "history--memos@full-3x.png", dpr: 3, full: true, covers });
}

if (job === "x3c") {
  await shot({ ...borrowed, file: "books--borrowed-tab@mobile.png" });
  await shot({ url: "/history?state=memo-search-results", file: "history--memo-search-results@mobile-check.png" });
  await shot({ url: "/history?state=memos", file: "history--memos@mobile-check.png" });
  const X3 = [
    ["register--already-registered", { url: "/register?state=already-registered" }],
    ["books--default", { url: "/books?state=default" }],
    ["books--borrowed-tab", borrowed],
    ["books--wish-tab", { url: "/books?state=wish-tab" }],
    ["history--memo-search-results", { url: "/history?state=memo-search-results" }],
    ["history--default", { url: "/history?state=default" }],
  ];
  for (const [n, r] of X3) await shot({ ...r, file: `${n}@3x.png`, dpr: 3 });
  await shot({ url: "/history?state=memos", file: "history--memos@full-3x.png", dpr: 3, full: true });
}
