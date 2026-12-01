// Bookself 소개 영상 사운드트랙 합성기 — 배경음악 + 효과음을 코드로 직접 만든다 (외부 음원 없음 · 저작권 걱정 없음)
// 실행: node promo-video/04-render/make-audio.mjs  → promo-video/02-assets/audio/soundtrack.wav (48kHz · 16bit · 스테레오 · 60초)
// 효과음 시각은 01-plan/storyboard.md 와 03-composition/index.html 의 애니메이션 시각에 맞춘다.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SR = 48000, LEN = 60, N = SR * LEN;
const L = new Float32Array(N), R = new Float32Array(N);
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "02-assets", "audio");
mkdirSync(OUT, { recursive: true });

let seed = 3; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const TAU = Math.PI * 2;
function add(t, i, v, pan = 0) { // pan -1..1
  const n = Math.floor(t * SR) + i; if (n < 0 || n >= N) return;
  L[n] += v * (1 - Math.max(0, pan)); R[n] += v * (1 + Math.min(0, pan));
}

// ── 악기 ──
function piano(t, midi, dur, vel, pan = 0) {
  const f = mtof(midi), len = Math.floor((dur + 1.2) * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.006) * Math.exp(-s / 0.85) * (s > dur ? Math.exp(-(s - dur) / 0.25) : 1);
    const v = Math.sin(TAU * f * s) + 0.38 * Math.sin(TAU * 2 * f * s + 0.3) * Math.exp(-s / 0.4)
      + 0.16 * Math.sin(TAU * 3 * f * s) * Math.exp(-s / 0.25) + 0.08 * Math.sin(TAU * 4.01 * f * s) * Math.exp(-s / 0.15);
    add(t, i, v * env * vel, pan);
  }
}
function pad(t, midis, dur, vel) {
  const len = Math.floor((dur + 1.0) * SR);
  for (const m of midis) {
    const f = mtof(m);
    for (let i = 0; i < len; i++) {
      const s = i / SR, env = Math.min(1, s / 0.7) * (s > dur ? Math.max(0, 1 - (s - dur) / 1.0) : 1);
      let v = 0; for (let h = 1; h <= 4; h++) v += Math.sin(TAU * f * h * s * (1 + 0.0015 * (h % 2 ? 1 : -1))) / (h * h);
      const lfo = 0.85 + 0.15 * Math.sin(TAU * 0.25 * s);
      add(t, i, v * env * vel * lfo, (m % 3 - 1) * 0.4);
    }
  }
}
function bass(t, midi, dur, vel) {
  const f = mtof(midi), len = Math.floor((dur + 0.3) * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.01) * Math.exp(-s / 0.6) * (s > dur ? Math.exp(-(s - dur) / 0.08) : 1);
    add(t, i, (Math.sin(TAU * f * s) + 0.25 * Math.sin(TAU * 2 * f * s)) * env * vel);
  }
}
function kick(t, vel) {
  let ph = 0; const len = Math.floor(0.35 * SR);
  for (let i = 0; i < len; i++) { const s = i / SR; ph += TAU * (45 + 75 * Math.exp(-s / 0.035)) / SR; add(t, i, Math.sin(ph) * Math.exp(-s / 0.16) * vel); }
}
function noiseHit(t, dur, vel, hp = 0.6, pan = 0) {
  let prev = 0; const len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) { const s = i / SR, x = rnd(), y = x - hp * prev; prev = x; add(t, i, y * Math.exp(-s / (dur / 4)) * vel, pan); }
}
function pluck(t, midi, vel, pan = 0) {
  const f = mtof(midi), len = Math.floor(0.9 * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.003) * Math.exp(-s / 0.32);
    add(t, i, (Math.sin(TAU * f * s) + 0.3 * Math.sin(TAU * 3 * f * s) * Math.exp(-s / 0.08)) * env * vel, pan);
  }
}
// ── 효과음 ──
function swoosh(t, dur, vel, up = true) { // 필터가 움직이는 바람 소리
  let lp = 0; const len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) {
    const u = i / len, cut = up ? 0.02 + 0.25 * u : 0.27 - 0.25 * u;
    lp += cut * (rnd() - lp);
    add(t, i, lp * Math.sin(Math.PI * u) ** 1.5 * vel * 3, (u - 0.5) * 0.8);
  }
}
function pop(t, vel, f0 = 900, f1 = 320) {
  let ph = 0; const len = Math.floor(0.12 * SR);
  for (let i = 0; i < len; i++) { const s = i / SR; ph += TAU * (f1 + (f0 - f1) * Math.exp(-s / 0.02)) / SR; add(t, i, Math.sin(ph) * Math.exp(-s / 0.035) * vel); }
}
function tok(t, f, vel, pan = 0) {
  const len = Math.floor(0.12 * SR);
  for (let i = 0; i < len; i++) { const s = i / SR; add(t, i, (Math.sin(TAU * f * s) + 0.5 * Math.sin(TAU * 2.7 * f * s)) * Math.exp(-s / 0.025) * vel, pan); }
}
function bell(t, midi, vel, decay = 1.4, pan = 0) {
  const f = mtof(midi), len = Math.floor(decay * 3 * SR);
  for (let i = 0; i < len; i++) {
    const s = i / SR, env = Math.min(1, s / 0.002);
    const v = Math.sin(TAU * f * s) * Math.exp(-s / decay) + 0.45 * Math.sin(TAU * 2.76 * f * s) * Math.exp(-s / (decay * 0.4))
      + 0.2 * Math.sin(TAU * 5.4 * f * s) * Math.exp(-s / (decay * 0.15));
    add(t, i, v * env * vel, pan);
  }
}
function beep(t, vel) { // 스캐너 비프 (짧은 두 음)
  for (const [dt, f] of [[0, 1760], [0.09, 2349]]) {
    const len = Math.floor(0.08 * SR);
    for (let i = 0; i < len; i++) { const s = i / SR, env = Math.min(1, s / 0.004) * Math.min(1, (0.08 - s) / 0.01); add(t + dt, i, (Math.sin(TAU * f * s) + 0.2 * Math.sin(TAU * 3 * f * s)) * env * vel); }
  }
}
const sparkle = (t, vel) => [84, 88, 91, 96].forEach((m, k) => bell(t + k * 0.06, m, vel * (1 - k * 0.12), 0.9, k % 2 ? 0.5 : -0.5));
const chime = (t, vel) => [72, 76, 79, 84, 88].forEach((m, k) => bell(t + k * 0.075, m, vel, 1.6, (k - 2) * 0.25));
const riser = (t, dur, vel) => swoosh(t, dur, vel, true);

// ── 배경음악 · 90 BPM · C–Am–F–G ──
const BEAT = 60 / 90, BAR = BEAT * 4;
const CHORDS = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 59]];
const ROOTS = [36, 33, 29, 31];
const MELODY = [ // [박 위치, 음] 두 마디 모티프 (C 장조 펜타토닉)
  [0, 76], [1, 79], [1.5, 81], [2.5, 79], [3, 76], [4.5, 74], [5, 76], [6, 72],
];
for (let bar = 0; bar * BAR < LEN; bar++) {
  const t = bar * BAR, c = CHORDS[bar % 4], root = ROOTS[bar % 4];
  const fadeEnd = t > 56 ? Math.max(0, 1 - (t - 56) / 4) : 1;
  const intro = t < 5;            // 훅: 패드 + 피아노만 작게
  const full = t >= 15 && t < 56; // 브랜드 등장 뒤 풀 밴드
  pad(t, c.map((m) => m + 12), BAR, (intro ? 0.018 : 0.022) * fadeEnd);
  piano(t, c[0], BEAT * 1.5, 0.05 * fadeEnd, -0.2);
  c.slice(1).forEach((m, k) => piano(t + 0.012 * k, m + 12, BEAT * 1.5, 0.035 * fadeEnd, 0.15 * k));
  if (!intro) c.slice(1).forEach((m) => piano(t + BEAT * 2.5, m + 12, BEAT, 0.024 * fadeEnd, 0.25));
  if (!intro && t < 57) { bass(t, root, BEAT * 1.6, 0.11); bass(t + BEAT * 2, root, BEAT * 1.4, 0.09); }
  if (t >= 5 && t < 57) for (let b = 0; b < 8; b++) noiseHit(t + b * BEAT / 2 + BEAT / 4 * (b % 2), 0.05, b % 2 ? 0.018 : 0.011, 0.9, 0.3);
  if (full) {
    kick(t, 0.32); kick(t + BEAT * 2, 0.28); kick(t + BEAT * 2.75, 0.14);
    noiseHit(t + BEAT, 0.16, 0.05, 0.5); noiseHit(t + BEAT * 3, 0.16, 0.05, 0.5);
    if (bar % 2 === 0) MELODY.forEach(([b, m]) => t + b * BEAT < 55 && pluck(t + b * BEAT, m, 0.055, 0.3));
  }
}
// 마지막 화음 (엔드 카드)
pad(56.0, [60, 64, 67, 71, 74], 2.6, 0.026);
[48, 55, 64, 67, 71, 74].forEach((m, k) => piano(56.0 + k * 0.03, m, 3.0, 0.05, (k - 3) * 0.15));

// ── 효과음 (영상 시각) ──
swoosh(0.55, 0.8, 0.09); tok(1.3, 420, 0.12);                          // 책 빼기
pop(3.2, 0.28); pop(3.37, 0.1, 1300, 600); pop(3.52, 0.08, 1500, 700);  // 물음표
swoosh(5.25, 0.5, 0.07); swoosh(5.55, 0.5, 0.07, false);                 // 같은 책 두 권 미끄러짐
kick(6.6, 0.45); noiseHit(6.6, 0.25, 0.12, 0.2);                        // ×2 도장 쾅
pop(7.0, 0.12, 700, 400);
swoosh(8.7, 1.6, 0.11);                                                  // 반납한 책 날아감
pop(10.0, 0.14, 650, 300);
pop(11.7, 0.14);
for (let k = 0; k < 11; k++) tok(12.0 + k * (1.9 / 11), 1800, 0.05, 0.3); // 달력 넘김
riser(14.2, 0.85, 0.08); swoosh(15.0, 0.7, 0.1, false);                  // 전환 와이프
[15.93, 16.18, 16.43, 16.68, 16.98].forEach((t, k) => tok(t, [330, 392, 440, 523, 587][k], 0.22, (k - 2) * 0.3)); // 책 꽂힘
sparkle(17.5, 0.08);                                                     // 앱 아이콘
swoosh(20.0, 0.7, 0.09); swoosh(20.9, 0.7, 0.06);                        // 휴대폰 · 책 뒷면
beep(23.55, 0.16);                                                       // 스캔 인식
chime(24.55, 0.07); for (let k = 0; k < 14; k++) noiseHit(24.6 + k * 0.05, 0.04, 0.03, 0.95, (k % 3 - 1) * 0.6); // 첫 책 성공 · 폭죽
swoosh(29.0, 0.7, 0.09);
swoosh(31.85, 0.5, 0.05); pop(32.5, 0.18, 800, 500);                     // 동그라미 · 칩
swoosh(35.0, 0.6, 0.07); pop(35.3, 0.14); swoosh(35.95, 0.35, 0.06);     // ×2 지우기
swoosh(38.0, 0.7, 0.09);
[38.9, 39.5, 40.1, 40.7].forEach((t, k) => pluck(t, [72, 76, 79, 84][k], 0.16, (k - 1.5) * 0.3)); // 칩 4개
swoosh(46.2, 0.7, 0.09);
{ // 카운트 0→13 (감속 곡선을 따라 틱)
  let last = 0;
  for (let i = 0; i <= 400; i++) { const u = i / 400, e = 1 - (1 - u) ** 3, n = Math.floor(13 * e); if (n > last) { tok(46.5 + 2.0 * u, 1400 + n * 40, 0.06); last = n; } }
}
sparkle(48.6, 0.08);
chime(53.3, 0.05); swoosh(55.0, 0.6, 0.06); sparkle(57.6, 0.07);

// ── 마스터: 끝 페이드 · 정규화 (-1 dBFS) ──
for (let n = Math.floor(58.6 * SR); n < N; n++) { const g = Math.max(0, 1 - (n / SR - 58.6) / 1.4); L[n] *= g; R[n] *= g; }
let peak = 0; for (let n = 0; n < N; n++) peak = Math.max(peak, Math.abs(L[n]), Math.abs(R[n]));
const gain = 0.89 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write("RIFF", 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write("WAVE", 8); buf.write("fmt ", 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write("data", 36); buf.writeUInt32LE(N * 4, 40);
for (let n = 0; n < N; n++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[n] * gain)) * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[n] * gain)) * 32767), 46 + n * 4);
}
writeFileSync(join(OUT, "soundtrack.wav"), buf);
console.log("soundtrack.wav · peak gain", gain.toFixed(2));
