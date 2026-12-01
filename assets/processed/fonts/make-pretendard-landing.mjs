// Pretendard 랜딩 글자 묶음 — 랜딩에 실제로 쓰는 글자만 담은 가변 글꼴 하나 (첫 화면 2초 · 2026-11-19)
// 원본: app/node_modules/pretendard (OFL) · 글자: app/src 의 데이터 · 화면 코드에서 주석을 뺀 글자 + 영문 · 숫자 · 문장 부호 전부
// 실행: node assets/processed/fonts/make-pretendard-landing.mjs   (문구를 바꾸면 다시 실행)
// 묶음에 없는 글자는 tokens-ext.css 의 다음 글꼴(Pretendard 조각 글꼴)이 이어받는다.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../app");
const require = createRequire(path.join(appDir, "package.json"));
const subsetFont = require("subset-font");

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(path.join(appDir, "src")).filter((f) => /\.(ts|tsx)$/.test(f));
const stripComments = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
let text = files.map((f) => stripComments(fs.readFileSync(f, "utf8"))).join("");
text = text.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
text += fs.readFileSync(path.join(appDir, "index.html"), "utf8");
// 영문 · 숫자 · 문장 부호 전부 + 자주 쓰는 기호
for (let c = 0x20; c < 0x7f; c++) text += String.fromCharCode(c);
text += "·…“”‘’→←↑↓✓×~–—「」『』《》○●◆□■☆★%₩ ";

const chars = [...new Set([...text].filter((c) => c.codePointAt(0) >= 0x20))].join("");
const src = fs.readFileSync(path.join(appDir, "node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2"));
const out = await subsetFont(src, chars, { targetFormat: "woff2", variationAxes: { wght: { min: 400, max: 800 } } });
const dest = path.join(appDir, "public/assets/fonts/pretendard-landing.woff2");
fs.writeFileSync(dest, out);
const hangul = [...chars].filter((c) => /[가-힣]/.test(c)).length;
console.log(`글자 ${[...chars].length}자 (한글 ${hangul}) → ${(out.length / 1024).toFixed(1)}KB · ${path.relative(appDir, dest)}`);
