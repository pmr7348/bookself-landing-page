// Bookself 소개 영상 r3 — 사운드트랙 합성기 (외부 음원 없음 · 모두 코드 합성)
// 실행: node 04-render/make-audio-r3.mjs  → 02-assets/audio/soundtrack-r3.wav (48 kHz · 24bit · 스테레오 · 정확히 60.000초)
//                                         + 02-assets/audio/soundtrack-r3.loudness.json (측정값 · render-r3 의 2패스 loudnorm 이 읽음)
// 시각 · 화음 · 효과음은 모두 01-plan/timeline.json 하나에서 읽는다 (구성 HTML 과 같은 파일 · 설계 V-P10).
//
// make-audio.mjs(v2)에서 바꾼 것
//   · 96 BPM · 장면 경계에서 화음이 바뀌는 새 곡 구조 (timeline.music)
//   · 악기: FM 일렉 피아노(따뜻한 종소리 끝) · 두 겹 디튠 패드 · 둥근 베이스 · 부드러운 킥 · 브러시 · 셰이커 · 첼레스타 멜로디 · 16분 아르페지오
//   · 공간: 프리버브형 리버브(콤 8 + 올패스 4, 좌우 다른 길이) — 조용한 서재의 작은 방
//   · 효과음: 책 꽂힘 · 페이지 넘김 · 종이 · 펜 · 타자 · 탭 · 스캔 · 도장 등 새 소리 + 등장 시각은 timeline.sfx
//   · 효과음이 울릴 때 음악을 살짝 눌러 줌(사이드체인 ≈ −2.5 dB) — 효과음이 음악보다 3 ~ 6 dB 위
//   · 마스터: 룩어헤드 리미터(천장 −2 dBFS) → ffmpeg ebur128 로 재며 이득을 맞춰 −14 LUFS · 끝 58.6 ~ 60.0 페이드
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const ffmpeg = require(resolve(ROOT, "..", "..", "..", "..", "book", "promo-video", "04-render", "node_modules", "ffmpeg-static"));
const TL = JSON.parse(readFileSync(join(ROOT, "01-plan", "timeline.json"), "utf8"));
const OUTDIR = join(ROOT, "02-assets", "audio");
mkdirSync(OUTDIR, { recursive: true });
const WAV = join(OUTDIR, "soundtrack-r3.wav");

const SR = TL.meta.master.sampleRate, LEN = TL.meta.duration, N = SR * LEN;
const BEAT = TL.meta.beat, BAR = TL.meta.bar;
const TAU = Math.PI * 2;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const db = (x) => 10 ** (x / 20);
let seed = 96; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

// ── 버스 ── music · drums · sfx (각 L/R) + 리버브 보냄
const bus = () => ({ L: new Float32Array(N), R: new Float32Array(N) });
const MUSIC = bus(), DRUMS = bus(), SFX = bus(), SEND = bus();
function writer(target, t, pan = 0, send = 0) {
  const a = (Math.max(-1, Math.min(1, pan)) + 1) * Math.PI / 4, gl = Math.cos(a) * Math.SQRT2, gr = Math.sin(a) * Math.SQRT2;
  const n0 = Math.round(t * SR);
  return (i, v) => {
    const n = n0 + i; if (n < 0 || n >= N) return;
    target.L[n] += v * gl; target.R[n] += v * gr;
    if (send) { SEND.L[n] += v * gl * send; SEND.R[n] += v * gr * send; }
  };
}
// 한 극 필터 (계수 = 차단 주파수)
const lpCoef = (fc) => 1 - Math.exp(-TAU * fc / SR);

// ───────────────────────── 악기 ─────────────────────────
// FM 일렉 피아노 — 반송파 1:1 변조(지수 감소) + 짧은 금속성 「틴」(14배) · 따뜻하게 낮은 변조 지수
function ep(t, midi, dur, vel, pan = 0, send = 0.22) {
  const f = mtof(midi), len = Math.floor((dur + 1.6) * SR), out = writer(MUSIC, t, pan, send);
  const tine = f * 14 < SR / 2.5;
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    const env = Math.min(1, s / 0.004) * Math.exp(-s / (1.1 + 0.25 * (72 - midi) / 24)) * (s > dur ? Math.exp(-(s - dur) / 0.22) : 1);
    const I = 0.25 + 1.1 * Math.exp(-s / 0.18);
    let v = Math.sin(TAU * f * s + I * Math.sin(TAU * f * s)) + 0.18 * Math.sin(TAU * 2 * f * s) * Math.exp(-s / 0.5);
    if (tine) v += 0.12 * Math.sin(TAU * 14 * f * s) * Math.exp(-s / 0.025);
    out(i, v * env * vel);
  }
}
// 그랜드 피아노 한 음 (인트로)
function piano(t, midi, dur, vel, pan = 0) {
  const f = mtof(midi), len = Math.floor((dur + 2) * SR), out = writer(MUSIC, t, pan, 0.3);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.005) * (0.6 * Math.exp(-s / 0.4) + 0.4 * Math.exp(-s / 2.6)) * (s > dur ? Math.exp(-(s - dur) / 0.4) : 1);
    const v = Math.sin(TAU * f * s) + 0.42 * Math.sin(TAU * 2.003 * f * s) * Math.exp(-s / 0.7) + 0.2 * Math.sin(TAU * 3.01 * f * s) * Math.exp(-s / 0.35)
      + 0.08 * Math.sin(TAU * 4.02 * f * s) * Math.exp(-s / 0.2);
    out(i, v * env * vel);
  }
}
const PAD_TRIM = 0.75; // 2부: 약 500 Hz 지속음이 두드러져 −2.5 dB
// 패드 — 부드러운 톱니(배음 1~7, 1/h) 두 겹 ±6 cent · 한 극 저역 통과 · 느린 어택
function pad(t, midis, dur, vel, att = 0.9, rel = 1.2) {
  const len = Math.floor((dur + rel) * SR);
  midis.forEach((m, k) => {
    const out = writer(MUSIC, t, (k / Math.max(1, midis.length - 1) - 0.5) * 0.7, 0.35);
    const f = mtof(m), c = lpCoef(1400);
    let y = 0;
    for (let i = 0; i < len; i++) {
      const s = i / SR;
      const env = Math.min(1, s / att) * (s > dur ? Math.max(0, 1 - (s - dur) / rel) : 1);
      let v = 0;
      for (let h = 1; h <= 7; h++) v += (Math.sin(TAU * f * h * s * 1.0035) + Math.sin(TAU * f * h * s * 0.9965 + h)) / h;
      y += c * (v - y);
      out(i, y * env * vel * 0.5 * PAD_TRIM);
    }
  });
}
// 베이스 — 사인 + 2배음 · 손가락 뜯는 어택
function bass(t, midi, dur, vel) {
  const f = mtof(midi), len = Math.floor((dur + 0.25) * SR), out = writer(MUSIC, t, 0, 0.04);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.008) * (0.55 + 0.45 * Math.exp(-s / 0.25)) * (s > dur ? Math.exp(-(s - dur) / 0.06) : 1);
    out(i, (Math.sin(TAU * f * s) + 0.3 * Math.sin(TAU * 2 * f * s) * Math.exp(-s / 0.3) + 0.08 * Math.sin(TAU * 3 * f * s) * Math.exp(-s / 0.08)) * env * vel);
  }
}
// 첼레스타 · 플럭 (멜로디 · 아르페지오)
function celesta(t, midi, vel, pan = 0, decay = 0.9, target = MUSIC) {
  const f = mtof(midi), len = Math.floor(decay * 3 * SR), out = writer(target, t, pan, 0.3);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.002) * Math.exp(-s / decay);
    out(i, (Math.sin(TAU * f * s) + 0.35 * Math.sin(TAU * 4 * f * s) * Math.exp(-s / 0.12) + 0.15 * Math.sin(TAU * 2 * f * s)) * env * vel);
  }
}
// ── 드럼 (DRUMS 버스 — 37.5 ~ 45 에서 −6 dB) ──
function kick(t, vel, target = DRUMS) {
  let ph = 0; const len = Math.floor(0.4 * SR), out = writer(target, t, 0, 0.02);
  for (let i = 0; i < len; i++) {
    const s = i / SR; ph += TAU * (48 + 62 * Math.exp(-s / 0.03)) / SR;
    out(i, (Math.sin(ph) * Math.min(1, s / 0.0015) * Math.exp(-s / 0.17) + 0.06 * rnd() * Math.exp(-s / 0.003)) * vel);
  }
}
function brush(t, vel) { // 브러시 스네어 — 대역 노이즈 「슥」
  const len = Math.floor(0.26 * SR), out = writer(DRUMS, t, 0.1, 0.18), c1 = lpCoef(5200), c2 = lpCoef(900);
  let a = 0, b = 0;
  for (let i = 0; i < len; i++) {
    const s = i / SR, x = rnd(); a += c1 * (x - a); b += c2 * (x - b);
    out(i, (a - b) * Math.min(1, s / 0.012) * Math.exp(-s / 0.09) * vel * 2.2);
  }
}
function shaker(t, vel, pan = 0.35) {
  const len = Math.floor(0.07 * SR), out = writer(DRUMS, t, pan, 0.05), c = lpCoef(3000);
  let lo = 0;
  for (let i = 0; i < len; i++) { const s = i / SR, x = rnd(); lo += c * (x - lo); out(i, (x - lo) * Math.min(1, s / 0.006) * Math.exp(-s / 0.022) * vel); }
}

// ───────────────────────── 효과음 (SFX 버스) ─────────────────────────
function noise(t, dur, vel, { hp = 0.6, pan = 0, send = 0, decay = dur / 4, target = SFX } = {}) {
  let prev = 0; const len = Math.floor(dur * SR), out = writer(target, t, pan, send);
  for (let i = 0; i < len; i++) { const s = i / SR, x = rnd(), y = x - hp * prev; prev = x; out(i, y * Math.exp(-s / decay) * vel); }
}
function swoosh(t, dur, vel, dir = "up", pan0 = -0.4, pan1 = 0.4) { // 움직이는 대역 통과 바람
  const len = Math.floor(dur * SR); let lo = 0, lo2 = 0;
  const n0 = Math.round(t * SR), send = 0.12;
  for (let i = 0; i < len; i++) {
    const u = i / len, fc = dir === "up" ? 400 + 3600 * u * u : 4000 - 3600 * u;
    const x = rnd(); lo += lpCoef(fc) * (x - lo); lo2 += lpCoef(fc * 0.25) * (x - lo2);
    const v = (lo - lo2) * Math.sin(Math.PI * u) ** 1.6 * vel * 2.6, p = pan0 + (pan1 - pan0) * u; // 소리가 좌 → 우로 지나감
    const a = (p + 1) * Math.PI / 4, l = v * Math.cos(a) * Math.SQRT2, r = v * Math.sin(a) * Math.SQRT2, n = n0 + i;
    if (n >= 0 && n < N) { SFX.L[n] += l; SFX.R[n] += r; SEND.L[n] += l * send; SEND.R[n] += r * send; }
  }
}
function tok(t, f, vel, pan = 0) { // 나무 톡
  const len = Math.floor(0.14 * SR), out = writer(SFX, t, pan, 0.15);
  for (let i = 0; i < len; i++) {
    const s = i / SR;
    out(i, (Math.sin(TAU * f * s) + 0.45 * Math.sin(TAU * 2.71 * f * s) * Math.exp(-s / 0.012) + 0.12 * rnd() * Math.exp(-s / 0.002)) * Math.min(1, s / 0.0008) * Math.exp(-s / 0.03) * vel);
  }
}
function pop(t, vel, f0 = 900, f1 = 320) {
  let ph = 0; const len = Math.floor(0.14 * SR), out = writer(SFX, t, 0, 0.12);
  for (let i = 0; i < len; i++) { const s = i / SR; ph += TAU * (f1 + (f0 - f1) * Math.exp(-s / 0.018)) / SR; out(i, Math.sin(ph) * Math.min(1, s / 0.002) * Math.exp(-s / 0.04) * vel); }
}
function bell(t, midi, vel, decay = 1.3, pan = 0) {
  const f = mtof(midi), len = Math.floor(decay * 3 * SR), out = writer(SFX, t, pan, 0.35);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.002);
    out(i, (Math.sin(TAU * f * s) * Math.exp(-s / decay) + 0.4 * Math.sin(TAU * 2.76 * f * s) * Math.exp(-s / (decay * 0.35)) + 0.16 * Math.sin(TAU * 5.4 * f * s) * Math.exp(-s / (decay * 0.12))) * env * vel);
  }
}
function beep(t, vel) { // 스캐너 「삑」 두 음 — 짧고 깨끗하게 (모서리 5ms 둥글게)
  for (const [dt, f] of [[0, 1760], [0.085, 2349.3]]) {
    const len = Math.floor(0.075 * SR), out = writer(SFX, t + dt, 0, 0.1);
    for (let i = 0; i < len; i++) { const s = i / SR, env = Math.min(1, s / 0.005, (0.075 - s) / 0.012); out(i, (Math.sin(TAU * f * s) + 0.15 * Math.sin(TAU * 3 * f * s)) * env * vel); }
  }
}
const sparkle = (t, vel) => [84, 88, 91, 96].forEach((m, k) => bell(t + k * 0.06, m, vel * (1 - k * 0.12), 0.8, k % 2 ? 0.45 : -0.45));
const chime = (t, vel) => [72, 76, 79, 84, 88].forEach((m, k) => bell(t + k * 0.07, m, vel, 1.5, (k - 2) * 0.22));
function riser(t, dur, vel) { // 노이즈 + 올라가는 사인
  swoosh(t, dur, vel * 0.8, "up", -0.2, 0.2);
  let ph = 0; const len = Math.floor(dur * SR), out = writer(SFX, t, 0, 0.3);
  for (let i = 0; i < len; i++) { const u = i / len; ph += TAU * (220 * 2 ** (2 * u)) / SR; out(i, Math.sin(ph) * u * u * vel * 0.35); }
}
function paper(t, vel, pan = 0) { // 종이 펄럭 — 고역 노이즈를 25 ~ 40 Hz 로 떨게
  const dur = 0.14, len = Math.floor(dur * SR), out = writer(SFX, t, pan, 0.12), c1 = lpCoef(7000), c2 = lpCoef(1800);
  let a = 0, b = 0; const fm = 28 + 10 * Math.abs(rnd());
  for (let i = 0; i < len; i++) {
    const s = i / SR, x = rnd(); a += c1 * (x - a); b += c2 * (x - b);
    out(i, (a - b) * (0.55 + 0.45 * Math.sin(TAU * fm * s)) * Math.sin(Math.PI * s / dur) * vel * 2.4);
  }
}
function pageTurn(t, vel) { // 페이지 넘김 — 대역이 올라가는 「스르륵」 + 끝의 「팔락」
  const dur = 0.42, len = Math.floor(dur * SR), out = writer(SFX, t, 0, 0.15);
  let a = 0, b = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len, s = i / SR, x = rnd(); const fc = 900 + 4200 * u;
    a += lpCoef(fc) * (x - a); b += lpCoef(fc * 0.3) * (x - b);
    const am = 0.6 + 0.4 * Math.sin(TAU * (18 + 30 * u) * s);
    out(i, (a - b) * am * Math.sin(Math.PI * u) ** 1.2 * vel * 2.2);
  }
  // 팔락 (낮은 숨)
  const out2 = writer(SFX, t + dur * 0.82, 0.25, 0.1); let lo = 0;
  for (let i = 0; i < Math.floor(0.07 * SR); i++) { const s = i / SR, x = rnd(); lo += lpCoef(1400) * (x - lo); out2(i, lo * Math.exp(-s / 0.02) * vel * 2.2); }
}
function bookOut(t, dur, vel) { // 책장에서 책을 빼는 마찰 「스윽」 + 끝의 가벼운 톡
  const len = Math.floor(dur * SR), out = writer(SFX, t, 0.1, 0.1); let a = 0, b = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len, x = rnd(); a += lpCoef(2600) * (x - a); b += lpCoef(500) * (x - b);
    const grain = 0.7 + 0.3 * Math.sign(Math.sin(TAU * 60 * i / SR));
    out(i, (a - b) * grain * Math.sin(Math.PI * u) * vel * 2.4);
  }
  tok(t + dur, 260, vel * 0.9, 0.1);
}
function bookIn(t, midi, vel, low = false) { // 책 꽂힘 — 낮은 쿵 + 음정 있는 나무 톡 + 종이 스침
  kick(t, vel * (low ? 0.32 : 0.2), SFX);
  tok(t + 0.004, low ? 330 : mtof(midi), vel * 0.9, 0);
  if (!low) celesta(t + 0.004, midi, vel * 0.18, 0, 0.5, SFX);
  noise(t, 0.06, vel * 0.12, { hp: 0.9, decay: 0.015 });
}
function stamp(t, vel) { // 도장 — 쿵 + 고무 「텁」 + 종이 압
  kick(t, vel * 0.9, SFX);
  let lo = 0; const len = Math.floor(0.2 * SR), out = writer(SFX, t, 0, 0.2);
  for (let i = 0; i < len; i++) { const s = i / SR, x = rnd(); lo += lpCoef(700) * (x - lo); out(i, lo * Math.exp(-s / 0.05) * vel * 2.2); }
  noise(t, 0.05, vel * 0.18, { hp: 0.8, decay: 0.01 });
}
function pen(t, dur, vel) { // 마커로 동그라미 — 마찰 노이즈 · 불규칙 떨림
  const len = Math.floor(dur * SR), out = writer(SFX, t, -0.15, 0.08); let a = 0, b = 0, g = 0.6;
  for (let i = 0; i < len; i++) {
    const u = i / len, x = rnd(); a += lpCoef(6500) * (x - a); b += lpCoef(2500) * (x - b);
    if (i % 480 === 0) g = 0.55 + 0.45 * Math.abs(rnd());
    out(i, (a - b) * g * Math.min(1, u / 0.08, (1 - u) / 0.15) * vel * 2.6);
  }
}
function erase(t, dur, vel) { swoosh(t, dur, vel * 0.8, "down", 0.3, -0.3); pen(t + 0.02, dur * 0.9, vel * 0.7); }
function tap(t, vel) { // 유리 화면 탭 — 낮은 톡 + 아주 짧은 딸깍
  const len = Math.floor(0.06 * SR), out = writer(SFX, t, 0.2, 0.05);
  for (let i = 0; i < len; i++) { const s = i / SR; out(i, (Math.sin(TAU * 220 * s) * Math.min(1, s / 0.001) * Math.exp(-s / 0.02) + 0.25 * rnd() * Math.exp(-s / 0.0025)) * vel); }
}
function key(t, vel, pan = 0) { // 휴대폰 키 — 딸깍 (고역 노이즈 0.02 + 아주 작은 톡)
  noise(t, 0.022, vel * 0.11, { hp: 0.75, pan, decay: 0.005 });
  tok(t, 1850 + 120 * rnd(), vel * 0.05, pan);
}
function scan(t, dur, vel) { // 스캔 — 낮은 대역이 위아래로 두 번 쓸기 + 아주 작은 전기 웅
  const len = Math.floor(dur * SR), out = writer(SFX, t, 0, 0.1); let a = 0, b = 0;
  for (let i = 0; i < len; i++) {
    const u = i / len, s = i / SR, x = rnd();
    const fc = 500 + 1500 * (0.5 - 0.5 * Math.cos(TAU * 2 * u)); // 위아래 2회 (스캔 선과 같은 주기)
    a += lpCoef(fc) * (x - a); b += lpCoef(fc * 0.35) * (x - b);
    out(i, ((a - b) * 2.2 + 0.05 * Math.sin(TAU * 120 * s)) * Math.min(1, u / 0.08, (1 - u) / 0.1) * vel);
  }
}
function scroll(t, dur, vel) { noise(t, dur, vel, { hp: 0.85, decay: dur * 2 }); }

// 효과음 표 — timeline.sfx 의 sound 이름 → 소리 (기본 세기 · 각 큐의 gain(dB)가 더해짐)
const SFXT = {
  swoosh: (c, g) => swoosh(c.t, c.dur ?? 0.5, 0.155 * g, c.dir ?? "up"),
  bookOut: (c, g) => bookOut(c.t, c.dur ?? 0.5, 0.09 * g),
  tok: (c, g) => tok(c.t, c.freq ?? 420, 0.28 * (c.vel ?? 1) * g, c.pan ?? 0),
  pop: (c, g) => pop(c.t, 0.24 * g, c.f0, c.f1),
  pageTurn: (c, g) => pageTurn(c.t, 0.3 * g),
  stamp: (c, g) => stamp(c.t, 0.32 * g),
  paper: (c, g) => paper(c.t, 0.075 * g, c.pan ?? 0),
  riser: (c, g) => riser(c.t, c.dur ?? 0.6, 0.09 * g),
  bookIn: (c, g) => bookIn(c.t, c.midi ?? 72, 0.26 * g, !!c.low),
  kick: (c, g) => kick(c.t, (c.vel ?? 0.45) * 0.55 * g, SFX),
  sparkle: (c, g) => sparkle(c.t, 0.075 * g),
  scan: (c, g) => scan(c.t, c.dur ?? 1.3, 0.13 * g),
  beep: (c, g) => beep(c.t, 0.15 * g),
  chime: (c, g) => chime(c.t, 0.065 * g),
  noiseHit: (c, g) => noise(c.t, c.dur ?? 0.05, (c.vel ?? 0.05) * g, { hp: c.hp ?? 0.6, pan: c.pan ?? 0 }),
  pen: (c, g) => pen(c.t, c.dur ?? 0.45, 0.1 * g),
  bell: (c, g) => bell(c.t, c.midi ?? 84, 0.11 * g, 1.3, c.pan ?? 0),
  erase: (c, g) => erase(c.t, c.dur ?? 0.35, 0.1 * g),
  pluck: (c, g) => celesta(c.t, c.midi ?? 84, 0.16 * g, c.pan ?? 0, 0.5, SFX),
  tap: (c, g) => tap(c.t, 0.16 * g),
  key: (c, g) => key(c.t, (c.vel ?? 1) * 1.6 * g, c.pan ?? 0),
  scroll: (c, g) => scroll(c.t, c.dur ?? 1.2, 0.012 * g),
};

// ───────────────────────── 곡 (timeline.music) ─────────────────────────
const chords = TL.music.chords;
const chordAt = (t) => chords.filter((c) => c.t <= t + 1e-6).at(-1);
const sec = Object.fromEntries(TL.music.sections.map((s) => [s.id, s]));
const inSec = (id, t) => t >= sec[id].t0 - 1e-6 && t < sec[id].t1 - 1e-6;

// 인트로 — 패드 Cmaj7 + 피아노 C 한 음 (−6 dB)
pad(0, chords[0].notes.map((m) => m + 12), sec.intro.t1, 0.016, 0.25, 1.0);
piano(0.0, 60, 2.4, 0.07, -0.1);
piano(0.0, 72, 2.4, 0.025, 0.15);

// 화음 구간별 (패드 · 일렉 피아노 · 베이스)
for (let k = 0; k < chords.length; k++) {
  const c = chords[k], t0 = c.t, t1 = k + 1 < chords.length ? chords[k + 1].t : LEN;
  if (t0 < sec.problem.t0) continue; // 인트로는 위에서
  const dur = t1 - t0, outro = t0 >= sec.outro.t0;
  const main = t0 >= sec.main.t0 && t0 < sec.outro.t0;
  pad(t0, c.notes.map((m) => m + 12), outro ? LEN - t0 : dur, outro ? 0.02 : main ? 0.017 : 0.015, outro ? 0.4 : 0.6);
  const upper = c.notes.slice(1);
  if (outro) {
    upper.forEach((m, j) => ep(t0 + j * 0.018, m + 12, 4.5, 0.05, (j - 1.5) * 0.25));
    bass(t0, c.notes[0] - 12, 5.5, 0.12);
    piano(t0 + 0.05, c.notes.at(-1) + 24, 4, 0.03, 0.2);
    continue;
  }
  // 일렉 피아노 리듬: 문제 구간 = 첫 박 + 3박 (반 박자 느낌) / 본편 = 1박 · 2.5박 · 3.5박
  const hits = main || t0 >= sec.arp.t0 ? [0, 1.5, 2.5] : [0, 2];
  for (let bt = 0; bt * BEAT < dur - 1e-6; bt += 4) for (const h of hits) {
    const t = t0 + (bt + h) * BEAT; if (t >= t1 - 1e-6) continue;
    const v = h === 0 ? 0.05 : 0.032;
    upper.forEach((m, j) => ep(t + j * 0.012, m + 12, h === 0 ? BEAT * 1.6 : BEAT * 0.7, v, (j - 1) * 0.3));
  }
  // 베이스
  const root = c.notes[0] - 12;
  if (t0 >= sec.problem.t0 && t0 < sec.main.t0) bass(t0, root, dur - 0.05, 0.07); // 길게
  else for (let bt = 0; bt * BEAT < dur - 1e-6; bt += 4) {
    const tb = t0 + bt * BEAT;
    bass(tb + 0.01, root, BEAT * 1.4, 0.095); bass(tb + 1.5 * BEAT, root + 7, BEAT * 0.45, 0.06); bass(tb + 2 * BEAT + 0.01, root, BEAT * 1.4, 0.085);
    bass(tb + 3.5 * BEAT, root + (c.name.startsWith("F") || c.name.startsWith("Am") ? 2 : 4), BEAT * 0.45, 0.06);
  }
}

// 리듬 — 문제 구간 셰이커만 · 본편 킥 · 브러시 · 셰이커 · 아르페지오 구간도 이어짐
for (let k = 0; k < TL.meta.totalBeats * 4; k++) { // 16분음표 격자
  const t = k * BEAT / 4, pos = k % 16;
  if (t >= sec.outro.t0) break;
  if (inSec("problem", t) || (t >= sec.build.t0 && t < sec.main.t0)) {
    if (k % 2 === 0 && t < sec.build.t0) shaker(t, pos % 4 === 2 ? 0.045 : 0.025);
    continue;
  }
  if (t < sec.main.t0) continue;
  if (pos === 0 || pos === 8) kick(t, 0.2);
  if (pos === 11) kick(t, 0.09);
  if (pos === 4 || pos === 12) brush(t, 0.055);
  shaker(t, pos % 4 === 2 ? 0.05 : pos % 2 ? 0.018 : 0.028, (pos % 2 ? 0.45 : 0.3));
}
// 메모 — 첼레스타 두 마디 모티프 (본편 20.0 부터 · 2마디마다 · 반납 · 타자 구간은 쉼)
const MOTIF = {
  "C|G": [[0, 76], [1, 79], [1.5, 81], [2.5, 79], [3, 76], [4, 74], [5.5, 71], [6, 74], [7, 79]],
  "Am|F": [[0, 72], [1, 76], [1.5, 81], [2.5, 79], [3, 76], [4, 77], [5.5, 76], [6, 72], [7, 74]],
};
for (let t = 20.0; t < sec.arp.t0 - 1e-6; t += BAR * 2) {
  if (t >= 37.5 && t < 45) continue;
  const motif = chordAt(t).name.startsWith("C") ? MOTIF["C|G"] : MOTIF["Am|F"];
  motif.forEach(([bt, m]) => celesta(t + bt * BEAT, m, 0.045, 0.3));
}
// 아르페지오 16분 (45 ~ 52.5) — 화음 음을 두 옥타브로 오르내리며 점점 크게
for (let k = 0; t16(k) < sec.arp.t1 - 1e-6; k++) {
  const t = t16(k), c = chordAt(t), u = (t - sec.arp.t0) / (sec.arp.t1 - sec.arp.t0);
  const tones = [...c.notes.slice(1).map((m) => m + 12), ...c.notes.slice(1).map((m) => m + 24)];
  const order = [0, 1, 2, 3, 4, 5, 4, 2, 1, 2, 3, 5, 4, 3, 2, 1];
  celesta(t, tones[order[k % 16] % tones.length], 0.02 + 0.045 * u, (k % 2 ? 0.35 : -0.35), 0.35);
}
function t16(k) { return sec.arp.t0 + k * BEAT / 4; }

// ───────────────────────── 효과음 (timeline.sfx) ─────────────────────────
const unknown = new Set();
for (const c of TL.sfx) {
  const f = SFXT[c.sound]; if (!f) { unknown.add(c.sound); continue; }
  f(c, db(c.gain ?? 0));
}
if (unknown.size) throw new Error("timeline.sfx 에 모르는 소리: " + [...unknown].join(", "));

// ───────────────────────── 믹스 ─────────────────────────
// 드럼 −6 dB 구간 (0.25s 부드럽게)
const duck = TL.music.sections.find((s) => s.id === "duck");
for (let n = 0; n < N; n++) {
  const t = n / SR, edge = 0.25;
  const w = t < duck.t0 - edge || t > duck.t1 + edge ? 0 : t < duck.t0 ? (t - duck.t0 + edge) / edge : t > duck.t1 ? 1 - (t - duck.t1) / edge : 1;
  const g = 1 - (1 - db(-6)) * w;
  MUSIC.L[n] += DRUMS.L[n] * g; MUSIC.R[n] += DRUMS.R[n] * g;
}
// 사이드체인 — 효과음 엔벨로프로 음악을 최대 −2.5 dB
{
  let env = 0; const att = lpCoef(1 / 0.005), rel = lpCoef(1 / 0.18);
  for (let n = 0; n < N; n++) {
    const x = Math.max(Math.abs(SFX.L[n]), Math.abs(SFX.R[n]));
    env += (x > env ? att : rel) * (x - env);
    const g = 1 - (1 - db(-2.5)) * Math.min(1, env / 0.08);
    MUSIC.L[n] *= g; MUSIC.R[n] *= g;
  }
}
// 리버브 (프리버브형 · 48 kHz 로 늘인 길이)
function reverb(inp, offset) {
  const out = new Float32Array(N), sc = SR / 44100;
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617].map((d) => ({ buf: new Float32Array(Math.round((d + offset) * sc)), i: 0, f: 0 }));
  const aps = [556, 441, 341, 225].map((d) => ({ buf: new Float32Array(Math.round((d + offset) * sc)), i: 0 }));
  const fb = 0.8, damp = 0.32;
  for (let n = 0; n < N; n++) {
    const x = inp[n] * 0.015; let y = 0;
    for (const c of combs) { const o = c.buf[c.i]; c.f = o * (1 - damp) + c.f * damp; c.buf[c.i] = x + c.f * fb; c.i = (c.i + 1) % c.buf.length; y += o; }
    for (const a of aps) { const o = a.buf[a.i]; a.buf[a.i] = y + o * 0.5; a.i = (a.i + 1) % a.buf.length; y = o - y; }
    out[n] = y;
  }
  return out;
}
const RVL = reverb(SEND.L, 0), RVR = reverb(SEND.R, 23);
const MUSIC_GAIN = db(-7), SFX_GAIN = db(1.5); // 효과음이 음악보다 위에 오게
const MIX = { L: new Float32Array(N), R: new Float32Array(N) };
for (let n = 0; n < N; n++) {
  MIX.L[n] = MUSIC.L[n] * MUSIC_GAIN + SFX.L[n] * SFX_GAIN + RVL[n] * 2.2;
  MIX.R[n] = MUSIC.R[n] * MUSIC_GAIN + SFX.R[n] * SFX_GAIN + RVR[n] * 2.2;
}

if (process.env.DEBUG_MIX) {
  const stat = (name, A, B) => { let p = 0, pn = 0, ss = 0; for (let n = 0; n < N; n++) { const v = Math.max(Math.abs(A[n]), Math.abs(B[n])); if (v > p) { p = v; pn = n; } ss += A[n] * A[n] + B[n] * B[n]; } console.log(name.padEnd(6), "peak", (20 * Math.log10(p)).toFixed(1), "dB @", (pn / SR).toFixed(3), "s · rms", (10 * Math.log10(ss / (2 * N))).toFixed(1)); };
  stat("music", MUSIC.L, MUSIC.R); stat("sfx", SFX.L, SFX.R); stat("rev", RVL, RVR); stat("mix", MIX.L, MIX.R);
  // 효과음 큐별 피크
  const rows = TL.sfx.map((c) => { let p = 0; for (let n = Math.round(c.t * SR); n < Math.min(N, Math.round((c.t + 0.3) * SR)); n++) p = Math.max(p, Math.abs(SFX.L[n]), Math.abs(SFX.R[n])); return [c.t, c.sound, +(20 * Math.log10(p)).toFixed(1)]; }).sort((a, b) => b[2] - a[2]);
  console.log(rows.slice(0, 12).map((r) => r.join(" ")).join(" | "));
  process.exit(0);
}
// 마스터 앞 저역 통과 14 kHz (2차 버터워스 두 번 = 4차) — 따뜻한 톤 · 나이퀴스트 근처 노이즈가 만드는 샘플 사이 넘침 제거
function lowpass(A, fc) {
  const w = TAU * fc / SR, cw = Math.cos(w), al = Math.sin(w) / (2 * Math.SQRT1_2);
  const b0 = (1 - cw) / 2 / (1 + al), b1 = (1 - cw) / (1 + al), a1 = -2 * cw / (1 + al), a2 = (1 - al) / (1 + al);
  for (let pass = 0; pass < 2; pass++) {
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let n = 0; n < N; n++) { const x = A[n], y = b0 * x + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; A[n] = y; }
  }
}
lowpass(MIX.L, 14000); lowpass(MIX.R, 14000);

// ───────────────────────── 마스터: 이득 → 리미터 → 페이드 → 측정 반복 ─────────────────────────
const CEIL = db(-2.0), LA = Math.round(0.004 * SR);
const fadeFrom = TL.meta.master.fadeFrom;
function master(gain) {
  const L = new Float32Array(N), R = new Float32Array(N), req = new Float32Array(N);
  // 글루 컴프레서 (스테레오 묶음 · 문턱 −10 dBFS · 2:1 · 8ms / 220ms) — 피크와 평균의 차를 부드럽게 줄임
  const thr = db(-10), ratio = 2, ca = lpCoef(1 / 0.008), cr = lpCoef(1 / 0.22); let e = 0;
  for (let n = 0; n < N; n++) {
    let l = MIX.L[n] * gain, r = MIX.R[n] * gain; const x = Math.max(Math.abs(l), Math.abs(r));
    e += (x > e ? ca : cr) * (x - e);
    const gc = e > thr ? (thr * (e / thr) ** (1 / ratio)) / e : 1;
    L[n] = l * gc; R[n] = r * gc;
  }
  // 리미터 검출 = 4배 보간 피크(Catmull-Rom) — 샘플 사이 넘침(트루 피크)까지 봄
  const tp = (A, n) => {
    const y0 = A[Math.max(0, n - 1)], y1 = A[n], y2 = A[Math.min(N - 1, n + 1)], y3 = A[Math.min(N - 1, n + 2)];
    let m = Math.abs(y1);
    for (const u of [0.25, 0.5, 0.75]) {
      const v = 0.5 * (2 * y1 + (-y0 + y2) * u + (2 * y0 - 5 * y1 + 4 * y2 - y3) * u * u + (-y0 + 3 * y1 - 3 * y2 + y3) * u * u * u);
      m = Math.max(m, Math.abs(v));
    }
    return m;
  };
  for (let n = 0; n < N; n++) { const p = Math.max(tp(L, n), tp(R, n)); req[n] = p > CEIL ? CEIL / p : 1; }
  // 오른쪽 이웃 구간의 넘침도 이 샘플이 책임지도록 한 칸 앞까지 묶음
  for (let n = N - 1; n > 0; n--) req[n] = Math.min(req[n], req[n - 1]);
  // 게인 곡선: ±LA 안의 최솟값 → 길이 LA 상자 평균(피크 자리에서 항상 ≤ 필요 이득) → 올라갈 때만 90ms 로 천천히. 자르기 없음
  const W = 2 * LA + 1, gmin = new Float32Array(N), dq = new Int32Array(N); let h = 0, tl = 0;
  for (let k = 0; k < N + LA; k++) {
    if (k < N) { while (tl > h && req[dq[tl - 1]] >= req[k]) tl--; dq[tl++] = k; }
    const n = k - LA; if (n < 0) continue;
    while (dq[h] < n - LA) h++;
    gmin[n] = req[dq[h]];
  }
  const half = LA >> 1, pre = new Float64Array(N + 1), avg = new Float32Array(N);
  for (let n = 0; n < N; n++) pre[n + 1] = pre[n] + gmin[n];
  for (let n = 0; n < N; n++) {
    const lo = n - half, hi = n + half; // 바깥은 이득 1 로 채움
    const inLo = Math.max(0, lo), inHi = Math.min(N - 1, hi);
    avg[n] = (pre[inHi + 1] - pre[inLo] + (inLo - lo) + (hi - inHi)) / (2 * half + 1);
  }
  let env = 1, reduced = 0; const rls = lpCoef(1 / 0.09);
  for (let n = 0; n < N; n++) {
    env = Math.min(avg[n], env + (1 - env) * rls);
    if (env < 0.999) reduced++;
    const t = n / SR, fade = t < fadeFrom ? 1 : 0.5 + 0.5 * Math.cos(Math.PI * Math.min(1, (t - fadeFrom) / (LEN - fadeFrom)));
    L[n] *= env * fade; R[n] *= env * fade;
  }
  return { L, R, reducedPct: (reduced / N) * 100 };
}
function writeWav(L, R) { // 24bit PCM
  const bytes = N * 6, buf = Buffer.alloc(44 + bytes);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + bytes, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
  buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 6, 28); buf.writeUInt16LE(6, 32); buf.writeUInt16LE(24, 34); buf.write("data", 36); buf.writeUInt32LE(bytes, 40);
  let o = 44;
  for (let n = 0; n < N; n++) for (const v of [L[n], R[n]]) { buf.writeIntLE(Math.round(Math.max(-1, Math.min(1, v)) * 8388607), o, 3); o += 3; }
  writeFileSync(WAV, buf);
}
function measure(file) {
  const r = spawnSync(ffmpeg, ["-hide_banner", "-nostats", "-i", file, "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" });
  const s = r.stderr.slice(r.stderr.lastIndexOf("Summary:"));
  const num = (re) => Number((s.match(re) || [])[1]);
  return { I: num(/I:\s+(-?[\d.]+) LUFS/), LRA: num(/LRA:\s+([\d.]+) LU/), TP: num(/True peak:\s+Peak:\s+(-?[\d.]+|-inf) dBFS/) };
}

const TARGET = TL.meta.master.lufs;
let gain = 1, m, res;
// 첫 이득: 피크를 −6 dBFS 로
{ let p = 0; for (let n = 0; n < N; n++) p = Math.max(p, Math.abs(MIX.L[n]), Math.abs(MIX.R[n])); gain = db(-6) / p; }
for (let it = 0; it < 10; it++) {
  res = master(gain); writeWav(res.L, res.R); m = measure(WAV);
  console.log(`pass ${it + 1}: gain ${(20 * Math.log10(gain)).toFixed(2)} dB → I ${m.I} LUFS · TP ${m.TP} dBTP · LRA ${m.LRA} · limiter active ${res.reducedPct.toFixed(2)}%`);
  if (Math.abs(m.I - TARGET) < 0.15) break;
  gain *= db((TARGET - m.I) * (it < 2 ? 1 : 1.4)); // 컴프 · 리미터 때문에 뒤 패스는 조금 더 밀어 줌
}

// 2패스 loudnorm 측정값 (render-r3 가 linear=true 로 씀 — 이미 −14 근처라 거의 그대로 통과)
const ln = spawnSync(ffmpeg, ["-hide_banner", "-nostats", "-i", WAV, "-af", `loudnorm=I=${TARGET}:TP=${TL.meta.master.truePeak}:LRA=${TL.meta.master.lra}:print_format=json`, "-f", "null", "-"], { encoding: "utf8" });
const lnJson = JSON.parse(ln.stderr.slice(ln.stderr.lastIndexOf("{"), ln.stderr.lastIndexOf("}") + 1));

// 수치 기록 — 길이 · 샘플 피크 · 효과음 대 음악 차
let peak = 0, clip = 0;
for (let n = 0; n < N; n++) { const p = Math.max(Math.abs(res.L[n]), Math.abs(res.R[n])); peak = Math.max(peak, p); if (p >= 0.9999) clip++; }
const rmsDb = (A, B, t0, t1) => { let s = 0, c = 0; for (let n = Math.max(0, Math.round(t0 * SR)); n < Math.min(N, Math.round(t1 * SR)); n++) { s += A[n] * A[n] + B[n] * B[n]; c += 2; } return 10 * Math.log10(s / Math.max(1, c) + 1e-12); };
const win = (c) => Math.min(0.6, Math.max(0.12, c.dur ?? 0.12)); // 길게 부푸는 소리는 그 길이만큼 잼
const diffs = TL.sfx.filter((c) => c.t < 58).map((c) => rmsDb(SFX.L, SFX.R, c.t, c.t + win(c)) + 20 * Math.log10(SFX_GAIN / MUSIC_GAIN) - rmsDb(MUSIC.L, MUSIC.R, c.t - 0.4, c.t + 0.4)).sort((a, b) => a - b);
const bySound = {};
TL.sfx.filter((c) => c.t < 58).forEach((c) => { const d = rmsDb(SFX.L, SFX.R, c.t, c.t + win(c)) + 20 * Math.log10(SFX_GAIN / MUSIC_GAIN) - rmsDb(MUSIC.L, MUSIC.R, c.t - 0.4, c.t + 0.4); (bySound[c.sound] ??= []).push(d); });
const bySoundMedian = Object.fromEntries(Object.entries(bySound).map(([k, v]) => [k, +v.sort((x, y) => x - y)[Math.floor(v.length / 2)].toFixed(1)]));
const report = {
  file: "02-assets/audio/soundtrack-r3.wav", made: new Date().toISOString(),
  format: { sampleRate: SR, channels: 2, bits: 24, samples: N, seconds: N / SR },
  ebur128: m, samplePeakDbfs: +(20 * Math.log10(peak)).toFixed(2), clippedSamples: clip,
  limiterActivePct: +res.reducedPct.toFixed(2), masterGainDb: +(20 * Math.log10(gain)).toFixed(2),
  sfxOverMusicDb: { median: +diffs[Math.floor(diffs.length / 2)].toFixed(1), p25: +diffs[Math.floor(diffs.length / 4)].toFixed(1), p75: +diffs[Math.floor(diffs.length * 0.75)].toFixed(1), note: "큐 시각부터 max(0.12, 길이 ≤ 0.6)s 효과음 RMS − 앞뒤 0.4s 음악 RMS", bySound: bySoundMedian },
  loudnorm: lnJson,
};
writeFileSync(join(OUTDIR, "soundtrack-r3.loudness.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ seconds: report.format.seconds, ...m, samplePeakDbfs: report.samplePeakDbfs, clip, sfxOverMusicDb: report.sfxOverMusicDb }, null, 0));
