// 명조(함렛 · OFL) 서브셋 — 큰 문장에 쓰는 글자만 잘라 WOFF2로 (W4 v2 E12 · asset-inventory 3장)
// 문장 원본은 src/data/landing.ts (단일 원본). 문장을 고치면 이 스크립트를 다시 돌린다: node scripts/subset-font.mjs
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transformSync } from "esbuild";
import subsetFont from "subset-font";

const here = dirname(fileURLToPath(import.meta.url));
const app = resolve(here, "..");
const root = resolve(app, "..");

const src = readFileSync(resolve(app, "src/data/landing.ts"), "utf8");
const js = transformSync(src, { loader: "ts", format: "esm" }).code;
const tmp = resolve(root, "assets/processed/fonts/_landing.mjs");
mkdirSync(dirname(tmp), { recursive: true });
writeFileSync(tmp, js);
const d = await import(pathToFileURL(tmp).href + "?t=" + Date.now());

const lines = [
  ...d.HERO.title,
  ...d.PROBLEM.title,
  ...d.PROBLEM.closing,
  ...d.PERSONA.title,
  ...d.SOLUTION.title,
  ...d.SOLUTION.difference.lines,
  ...d.VALUE.title,
  ...d.CLOSING.title,
  ...(d.DISPLAY_EXTRA ?? []),
  "차례", // 시안 B 히어로 r2 — 차례 쪽 명조 제목 (B_TOC.label · W2 r2 7-3-2 · 2026-11-19)
];
const text = [...new Set((lines.join("") + "Bookself0123456789,.?!·…").replace(/[\s ⁠]/g, ""))].sort().join("");

const pkg = resolve(app, "node_modules/@fontsource/hahmlet/files");
const out = resolve(root, "assets/processed/fonts");
const pub = resolve(app, "public/assets/fonts");
mkdirSync(pub, { recursive: true });
for (const w of [400, 700]) {
  const ko = readFileSync(`${pkg}/hahmlet-korean-${w}-normal.woff2`);
  const la = readFileSync(`${pkg}/hahmlet-latin-${w}-normal.woff2`);
  const hangul = text.replace(/[\x00-\x7f]/g, "");
  const ascii = text.replace(/[^\x00-\x7f]/g, "");
  for (const [name, buf, t] of [[`ko-${w}`, ko, hangul + "·…"], [`la-${w}`, la, ascii]]) {
    const sub = await subsetFont(buf, t, { targetFormat: "woff2" });
    const file = `hahmlet-display-${name}.woff2`;
    writeFileSync(resolve(out, file), sub);
    copyFileSync(resolve(out, file), resolve(pub, file));
    console.log(file, sub.length, "bytes");
  }
}
copyFileSync(resolve(app, "node_modules/@fontsource/hahmlet/LICENSE"), resolve(pub, "HAHMLET-OFL.txt"));
console.log("glyphs", text.length, text);
