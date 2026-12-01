// three.js 공용 — 무광 책 · 표지 텍스처 · 렌더러 (token-exception: E9 · 색은 E3 책등 팔레트)
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* token-exception: E3 · E9 — three.js 코드 안 색 (CSS 변수를 읽을 수 없는 자리) */
export const SPINE = ["#e5484d", "#f5b83d", "#f28c38", "#2a2d31", "#2e5e4e", "#2e3866"];
export const PAGE = "#fbf6ec";
export const WOOD = "#d9b98c";
export const WOOD_DARK = "#c9a57a";
const INK = "#1f2a26";

export type Disposable = { dispose(): void };

export function createRenderer(canvas: HTMLCanvasElement, mobile: boolean) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  r.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.NeutralToneMapping;
  r.setClearColor(0x000000, 0);
  return r;
}

/** 빛 — 밤 장(2판 E9′): 주광 2.6 · 뒤쪽 테두리 빛 #a9c6ba 0.9 하나 더 (어두운 바탕에서 윤곽이 묻히지 않게) */
export function addLights(scene: THREE.Scene, night = true) {
  const key = new THREE.DirectionalLight(0xfff1dc, night ? 2.6 : 2.2);
  key.position.set(4, 6, 8);
  const fill = new THREE.DirectionalLight(0xdfe9ff, 0.6);
  fill.position.set(-6, 2, -4);
  scene.add(key, fill, new THREE.HemisphereLight(0xfff8ee, night ? 0x2e5e4e : 0x8a7a66, night ? 1.0 : 1.2));
  if (night) {
    const rim = new THREE.DirectionalLight(0xa9c6ba, 0.9);
    rim.position.set(-3, 4, -9);
    scene.add(rim);
  }
}

function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, track: Disposable[]) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  track.push(t);
  return t;
}

const rr = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
};

/** 표지 — 서비스 · 영상 2D 일러스트 문법 (외곽선 없음 · 2~3톤 · 제목 막대) */
function cover(color: string, rings: boolean, track: Disposable[]) {
  return canvasTex(512, 720, (g) => {
    g.fillStyle = color;
    g.fillRect(0, 0, 512, 720);
    if (rings) {
      g.save();
      g.translate(310, 270);
      g.rotate((-18 * Math.PI) / 180);
      g.strokeStyle = "#ffffff";
      g.lineWidth = 7;
      for (let i = 0; i < 7; i++) {
        g.globalAlpha = 0.78 - i * 0.09;
        g.beginPath();
        g.ellipse(0, 0, 50 + i * 46, 38 + i * 35, 0, 0, Math.PI * 2);
        g.stroke();
      }
      g.globalAlpha = 1;
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(6, -2, 12, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    g.fillStyle = "#ffffff";
    g.globalAlpha = 0.95;
    rr(g, 70, 530, 240, 28, 14);
    g.globalAlpha = 0.65;
    rr(g, 70, 578, 150, 18, 9);
    g.globalAlpha = 1;
    g.fillStyle = "rgba(0,0,0,0.13)";
    g.fillRect(0, 0, 36, 720);
  }, track);
}

function spineTex(color: string, track: Disposable[]) {
  return canvasTex(128, 512, (g) => {
    g.fillStyle = color;
    g.fillRect(0, 0, 128, 512);
    g.fillStyle = "rgba(255,255,255,0.8)";
    g.fillRect(0, 60, 128, 16);
    g.fillRect(0, 430, 128, 12);
    g.fillStyle = "rgba(255,255,255,0.18)";
    g.fillRect(16, 0, 10, 512);
  }, track);
}

function pagesTex(vertical: boolean, track: Disposable[]) {
  return canvasTex(256, 256, (g) => {
    g.fillStyle = PAGE;
    g.fillRect(0, 0, 256, 256);
    g.fillStyle = "#e8dcc8";
    for (let i = 0; i < 256; i += 6) {
      g.globalAlpha = 0.45;
      if (vertical) g.fillRect(i, 0, 1.5, 256);
      else g.fillRect(0, i, 256, 1.5);
    }
  }, track);
}

/** 책 — 면 순서 +x 종이 · -x 책등 · +y/-y 종이 · +z 앞표지 · -z 뒤표지 */
export function makeBook(color: string, w: number, h: number, d: number, track: Disposable[], rings = false) {
  const geo = new RoundedBoxGeometry(w, h, d, 3, Math.min(0.06, d * 0.22));
  const pv = pagesTex(true, track);
  const ph = pagesTex(false, track);
  const m = (o: THREE.MeshStandardMaterialParameters) => {
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0, ...o });
    track.push(mat);
    return mat;
  };
  track.push(geo);
  return new THREE.Mesh(geo, [m({ map: pv }), m({ map: spineTex(color, track) }), m({ map: ph }), m({ map: ph }), m({ map: cover(color, rings, track) }), m({ color })]);
}

/** 앱 화면 카드 — 캡처 텍스처 + 「예시 화면」을 귀퉁이에 구워 넣음 (W2 L2 · L19) */
/** cropRatio: 폭 ÷ 높이 — 주면 화면 위쪽만 잘라 씀 (3판 히어로 세로 카드) */
export async function makeScreenCard(url: string, w: number, track: Disposable[], frame = INK, label = true, cropRatio?: number) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const ratio = img.height / img.width;
  // 「예시 화면」 띠 — 카드 폭에 비례(폭의 13%) · 글자는 띠 높이의 45% (W9 UX v2 2-N4)
  const srcH = cropRatio ? Math.min(img.height, Math.round(img.width / cropRatio)) : img.height;
  const band = label ? Math.round(img.width * 0.13) : 0; // 3판: 히어로는 띠 없음(상자 아래 캡션)
  const tex = canvasTex(img.width, srcH + band, (g) => {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, img.width, srcH + band);
    g.drawImage(img, 0, 0, img.width, srcH, 0, 0, img.width, srcH);
    if (!label) return;
    const bw = band * 2.9;
    const bh = band * 0.7;
    g.fillStyle = "#efe8dc";
    rr(g, img.width - bw - band * 0.15, srcH + (band - bh) / 2, bw, bh, bh / 2);
    g.fillStyle = INK;
    g.font = '700 ' + Math.round(bh * 0.5) + 'px "Pretendard Variable", Pretendard, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("예시 화면", img.width - bw / 2 - band * 0.15, srcH + band / 2 + 2);
  }, track);
  const h = w * ((srcH + band) / img.width);
  const geo = new RoundedBoxGeometry(w + 0.12, h + 0.12, 0.08, 3, 0.05);
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
  const body = new THREE.MeshStandardMaterial({ color: frame, roughness: 0.7 });
  track.push(geo, face, body);
  void ratio;
  return new THREE.Mesh(geo, [body, body, body, body, face, body]);
}

export const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/** 3D 무늬 타일 — 2D 무늬 타일(S1 SVG)을 표지로 구운 둥근 카드 · 두께 0.08 · 무광 (2판 E9′ · ref:grail-27) */
export async function makeTile(name: string, w: number, track: Disposable[]) {
  const img = new Image();
  img.src = `/assets/illust/tiles/tile-${name}.svg`;
  await img.decode();
  const tex = canvasTex(600, 800, (g) => g.drawImage(img, 0, 0, 600, 800), track);
  const h = (w * 4) / 3;
  const geo = new RoundedBoxGeometry(w, h, 0.08, 4, Math.min(0.2, w * 0.12));
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  const body = new THREE.MeshStandardMaterial({ color: PAGE, roughness: 0.85 });
  track.push(geo, face, body);
  return new THREE.Mesh(geo, [body, body, body, body, face, body]);
}
