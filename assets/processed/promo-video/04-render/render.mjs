// Bookself 소개 영상 렌더러
//   정지 화면 확인:  node promo-video/04-render/render.mjs --stills 2.4,4,7.2,...
//   전체 영상:       node promo-video/04-render/render.mjs            (오디오가 있으면 함께 합친다)
// 원리: 03-composition/index.html 의 모든 CSS 애니메이션을 멈추고 currentTime 을 프레임 시각으로 맞춰 한 장씩 찍어
//       ffmpeg 로 바로 보낸다 (중간 이미지 파일 없음 · 매번 같은 결과).
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
// 랜딩 사본 (2026-11-19): playwright 는 랜딩 app, ffmpeg-static 은 서비스 폴더 원본 렌더 도구의 것을 읽기 전용으로 씀
const { chromium } = require(resolve(ROOT, "..", "..", "..", "app", "node_modules", "playwright"));
const ffmpeg = require(resolve(ROOT, "..", "..", "..", "..", "book", "promo-video", "04-render", "node_modules", "ffmpeg-static"));

const FPS = 30, DURATION = 60, W = 1080, H = 1920;
const args = process.argv.slice(2);
const stillsArg = args.includes("--stills") ? args[args.indexOf("--stills") + 1] : null;
const OUT = join(ROOT, "05-output");
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(join(ROOT, "03-composition", "index.html")).href);
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
  document.getAnimations().forEach((a) => a.pause());
});
const seek = (t) => page.evaluate((ms) => document.getAnimations().forEach((a) => (a.currentTime = ms)), t * 1000);
const shot = (type) => page.screenshot({ type, quality: type === "jpeg" ? 93 : undefined, clip: { x: 0, y: 0, width: W, height: H } });

if (stillsArg) {
  const dir = join(OUT, "stills"); mkdirSync(dir, { recursive: true });
  for (const t of stillsArg.split(",").map(Number)) {
    await seek(t);
    await page.screenshot({ path: join(dir, `t${t.toFixed(1).padStart(4, "0")}.png`), clip: { x: 0, y: 0, width: W, height: H } });
  }
  console.log("stills →", dir);
} else {
  const audio = join(ROOT, "02-assets", "audio", "soundtrack.wav");
  const out = join(OUT, "bookself-intro-60s.mp4");
  const ff = spawn(ffmpeg, [
    "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    ...(existsSync(audio) ? ["-i", audio] : []),
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-r", String(FPS), "-movflags", "+faststart",
    ...(existsSync(audio) ? ["-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest"] : []),
    out,
  ], { stdio: ["pipe", "ignore", "inherit"] });
  const total = FPS * DURATION;
  const t0 = Date.now();
  for (let f = 0; f < total; f++) {
    await seek(f / FPS);
    const buf = await shot("jpeg");
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % 150 === 0) console.log(`frame ${f}/${total} · ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  // 포스터 (엔드 카드 직전 · 브랜드가 가장 잘 보이는 순간)
  await seek(57.5); await page.screenshot({ path: join(OUT, "poster.png"), clip: { x: 0, y: 0, width: W, height: H } });
  console.log("video →", out);
}
await browser.close();
