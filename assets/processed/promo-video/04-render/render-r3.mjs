// Bookself 소개 영상 r3 렌더러 — 01-plan/timeline.json 기준 (render.mjs v2 는 그대로 둠)
//
//   정지 화면:  node 04-render/render-r3.mjs --stills            (timeline.meta.stills 16장 → 05-output/stills-r3/ + _sheet.png)
//               node 04-render/render-r3.mjs --stills 2.5,15.2    (원하는 시각)
//   전체 영상:  node 04-render/render-r3.mjs                     → 05-output/bookself-intro-60s-r3.mp4 + poster-r3.png
//   선택:       --guides     릴스 안전 영역 가이드를 켜고 찍음 (확인용 · 최종 영상에는 쓰지 않음)
//               --captures   02-assets/captures-r3/<이름>@mobile.png 를 회색 자리 대신 불러 봄 (2부)
//               --jpeg       프레임을 JPEG(q95)로 넘김 — 빠른 확인용 (기본은 PNG 무손실)
//               --out <파일>  출력 이름 바꿈
//               --variant landing  랜딩판 → bookself-intro-60s-r3-landing.mp4 (S8 카카오 버튼 뺌 · 포스터는 찍지 않음)
//   포스터: poster-r3.png(meta.poster · 릴스 표지 끝 카드) · poster-r3-landing.png(meta.posterLanding · 버튼 없는 S3 장면 · W9 #13)
//
// 원리: index-r3.html 의 모든 애니메이션(CSS · WAAPI)을 멈추고 currentTime = 영상 절대 시각(ms)으로 맞춰 한 장씩 찍어
//       ffmpeg 로 바로 보낸다(중간 파일 없음 · 매번 같은 결과). timeline 은 페이지에 window.TIMELINE 으로 미리 넣는다(file:// 에서 fetch 불가).
// 화질: 1080×1920 · 30fps · DPR 1 · x264 CRF 17 · preset slow · tune animation · RGB → BT.709 행렬로 변환(초록 · 노랑 색 틀어짐 방지) + 색 태그
// 소리: 02-assets/audio/soundtrack-r3.wav 를 2패스 loudnorm(linear · make-audio-r3 가 재 둔 값)으로 −14 LUFS · TP −1.5 → AAC 256k
import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
// 랜딩 사본: playwright 는 랜딩 app, ffmpeg-static 은 서비스 폴더 원본 렌더 도구의 것을 읽기 전용으로 씀 (render.mjs 와 같음)
const { chromium } = require(resolve(ROOT, "..", "..", "..", "app", "node_modules", "playwright"));
const ffmpeg = require(resolve(ROOT, "..", "..", "..", "..", "book", "promo-video", "04-render", "node_modules", "ffmpeg-static"));

const TL = JSON.parse(readFileSync(join(ROOT, "01-plan", "timeline.json"), "utf8"));
const { fps: FPS, duration: DURATION, width: W, height: H } = TL.meta;
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => (flag(n) && args[args.indexOf(n) + 1] && !args[args.indexOf(n) + 1].startsWith("--") ? args[args.indexOf(n) + 1] : null);
const STILLS_DIR = "stills-r3";
const STILLS = flag("--stills") ? (opt("--stills") ? opt("--stills").split(",").map(Number) : TL.meta.stills) : null;
const GUIDES = flag("--guides"), CAPS = flag("--captures"), JPEG = flag("--jpeg");
const VARIANT = opt("--variant") || "reels"; // reels(끝 카드 카카오 버튼 있음) · landing(버튼 뺌 · W9 2차)
if (!["reels", "landing"].includes(VARIANT)) throw new Error("--variant 는 reels | landing");
const OUT = join(ROOT, "05-output");
mkdirSync(OUT, { recursive: true });

const query = [GUIDES && "guides=1", CAPS && "captures=1", VARIANT === "landing" && "variant=landing"].filter(Boolean).join("&");
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on("pageerror", (e) => { console.error("page error:", e.message); process.exitCode = 1; });
await page.addInitScript((tl) => { window.TIMELINE = tl; }, TL);
await page.goto(pathToFileURL(join(ROOT, "03-composition", "index-r3.html")).href + (query ? "?" + query : ""));
await page.evaluate(async () => {
  await window.__ready;
  document.getAnimations().forEach((a) => a.pause());
});
const count = await page.evaluate(() => document.getAnimations().length);
const seek = (t) => page.evaluate(([ms, g]) => {
  document.getAnimations().forEach((a) => (a.currentTime = ms));
  if (g && window.__seekHud) window.__seekHud(ms / 1000);
}, [t * 1000, GUIDES]);
const clip = { x: 0, y: 0, width: W, height: H };
console.log(`index-r3.html · animations ${count} · ${GUIDES ? "guides on" : "guides off"}${CAPS ? " · captures" : ""}`);

if (STILLS) {
  const dir = join(OUT, "stills-r3"); mkdirSync(dir, { recursive: true });
  const files = [];
  for (const t of STILLS) {
    await seek(t);
    const f = join(dir, `t${t.toFixed(1).padStart(4, "0")}.png`);
    await page.screenshot({ path: f, clip });
    files.push(f);
  }
  // 한눈에 보는 시트 (4 × 4 · 270×480)
  if (files.length > 1) {
    const cols = 4, rows = Math.ceil(files.length / cols);
    const inputs = files.flatMap((f) => ["-i", f]);
    const pad = Array.from({ length: cols * rows - files.length }, () => ["-f", "lavfi", "-i", `color=c=black:s=${W}x${H}`]).flat();
    const n = cols * rows;
    const filter = Array.from({ length: n }, (_, i) => `[${i}:v]scale=270:480[s${i}]`).join(";") + ";" + Array.from({ length: n }, (_, i) => `[s${i}]`).join("") + `xstack=inputs=${n}:layout=` +
      Array.from({ length: n }, (_, i) => `${(i % cols) * 270}_${Math.floor(i / cols) * 480}`).join("|") + "[out]";
    const r = spawnSync(ffmpeg, ["-y", "-hide_banner", "-loglevel", "error", ...inputs, ...pad, "-filter_complex", filter, "-map", "[out]", "-frames:v", "1", join(dir, "_sheet.png")], { encoding: "utf8" });
    if (r.status !== 0) console.error(r.stderr);
  }
  console.log(`stills ${files.length} →`, dir);
} else {
  const audio = join(ROOT, "02-assets", "audio", "soundtrack-r3.wav");
  const loud = join(ROOT, "02-assets", "audio", "soundtrack-r3.loudness.json");
  const out = opt("--out") ? resolve(opt("--out")) : join(ROOT, VARIANT === "landing" ? TL.meta.output.replace(/\.mp4$/, "-landing.mp4") : TL.meta.output);
  const m = TL.meta.master;
  let af = `loudnorm=I=${m.lufs}:TP=${m.truePeak}:LRA=${m.lra}`;
  if (existsSync(loud)) {
    const L = JSON.parse(readFileSync(loud, "utf8")).loudnorm;
    af += `:measured_I=${L.input_i}:measured_TP=${L.input_tp}:measured_LRA=${L.input_lra}:measured_thresh=${L.input_thresh}:offset=${L.target_offset}:linear=true`;
  }
  const hasAudio = existsSync(audio);
  if (!hasAudio) console.warn("soundtrack-r3.wav 없음 — 소리 없이 렌더 (node 04-render/make-audio-r3.mjs 먼저)");
  const ff = spawn(ffmpeg, [
    "-y", "-hide_banner", "-loglevel", "warning",
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", JPEG ? "mjpeg" : "png", "-i", "-",
    ...(hasAudio ? ["-i", audio] : []),
    "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    "-c:v", "libx264", "-preset", "slow", "-tune", "animation", "-crf", "17", "-r", String(FPS),
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
    "-movflags", "+faststart",
    ...(hasAudio ? ["-af", af, "-ar", String(m.sampleRate), "-c:a", "aac", "-b:a", "256k"] : []),
    "-t", String(DURATION),
    out,
  ], { stdio: ["pipe", "ignore", "inherit"] });
  const total = FPS * DURATION, t0 = Date.now();
  for (let f = 0; f < total; f++) {
    await seek(f / FPS);
    const buf = await page.screenshot(JPEG ? { type: "jpeg", quality: 95, clip } : { type: "png", clip });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % 150 === 0) console.log(`frame ${f}/${total} · ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  if (VARIANT === "reels") { // 포스터는 릴스판에서만 찍음 (랜딩판은 포스터를 건드리지 않음)
    await seek(TL.meta.poster);
    await page.screenshot({ path: join(OUT, "poster-r3.png"), clip }); // 릴스 표지 (끝 카드)
    await seek(TL.meta.posterLanding);
    await page.screenshot({ path: join(OUT, "poster-r3-landing.png"), clip }); // 랜딩 포스터 — 버튼 없는 장면 (W9 #13)
  }
  const probe = spawnSync(ffmpeg, ["-hide_banner", "-i", out], { encoding: "utf8" }).stderr.match(/Duration: [^,]+/);
  console.log("video →", out, probe ? probe[0] : "");
}
await browser.close();
