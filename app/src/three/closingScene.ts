// token-exception: E3 · E9 — three.js 코드 안 색 (kit.ts)
// 3판: 선반 + 책만(무늬 타일 · 앱 화면 제거) · 무대 상자 안 · 무대 40% 보이면 한 번 꽂힘(V16)
// 닫는 장 3D (r2 2026-11-19) — 꽉 찬 선반의 빈자리에 남색 Vol.01 하나가 꽂힘 · 반복 움직임 없음 · 필요할 때만 그린다.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SPINE, WOOD, WOOD_DARK, addLights, createRenderer, makeBook, smooth, type Disposable } from "./kit";

export function createClosingScene(canvas: HTMLCanvasElement, opts: { mobile: boolean; vol01?: boolean }) {
  const track: Disposable[] = [];
  const renderer = createRenderer(canvas, opts.mobile);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0.8, 12);
  camera.lookAt(0, -0.2, 0);
  addLights(scene);

  // stage-closing-b.svg(B-S11′) 와 같은 구도
  const plankGeo = new RoundedBoxGeometry(7.4, 0.26, 1.7, 3, 0.07);
  const woodMat = new THREE.MeshStandardMaterial({ color: WOOD, roughness: 0.75 });
  const lipMat = new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.8 });
  const lipGeo = new RoundedBoxGeometry(7.4, 0.1, 0.12, 2, 0.04);
  track.push(plankGeo, woodMat, lipMat, lipGeo);
  const plank = new THREE.Mesh(plankGeo, woodMat);
  plank.position.y = -1.5;
  const lip = new THREE.Mesh(lipGeo, lipMat);
  lip.position.set(0, -1.66, 0.82);
  scene.add(plank, lip);
  const TOP = -1.37;

  // r2 (W2 r2 5-2 · 2026-11-19): 꽉 찬 선반의 빈자리 한 칸에 남색 Vol.01 이 혼자 꽂힘 — 1장 「빈자리」 그림과 수미상관.
  // 처음부터 꽂힌 책 9권 + 왼쪽 누운 책 2권(선반 약 80%) · 움직이는 것은 Vol.01 하나 · 300ms 멈춤 → long-2(900) 내려와 꽂힘
  const CREAM = "#f3e9d8";
  const stand = (color: string, h: number, d: number, x: number, lean = 0) => {
    const b = makeBook(color, 1.5, h, d, track);
    b.rotation.set(0, Math.PI / 2, lean);
    b.position.set(x, TOP + h / 2, 0);
    scene.add(b);
    return b;
  };
  [SPINE[3], CREAM].forEach((c, i) => {
    const b = makeBook(c, 1.5, 2.0 - i * 0.15, 0.3, track);
    b.rotation.set(Math.PI / 2, 0, Math.PI / 2 + (i ? -0.08 : 0.05));
    b.position.set(-2.75, TOP + 0.15 + i * 0.3, 0.05);
    scene.add(b);
  });
  const GAP = 0.04;
  const row = (books: [string, number, number][], x0: number) => {
    let x = x0;
    books.forEach(([c, h, d], i) => {
      x += d / 2;
      stand(c, h, d, x, i === books.length - 1 && x0 > 0 ? -0.12 : 0);
      x += d / 2 + GAP;
    });
    return x;
  };
  const leftEnd = row(
    [
      [SPINE[0], 2.4, 0.42],
      [CREAM, 2.1, 0.3],
      [SPINE[4], 2.55, 0.4],
      [SPINE[2], 2.2, 0.36],
      [SPINE[1], 2.45, 0.34],
    ],
    -1.62,
  );
  const VOL_D = 0.62;
  const volX = leftEnd + 0.03 + VOL_D / 2;
  row(
    [
      [SPINE[3], 2.3, 0.4],
      [CREAM, 2.0, 0.3],
      [SPINE[0], 2.5, 0.38],
      [SPINE[2], 2.35, 0.42],
    ],
    volX + VOL_D / 2 + 0.03 + GAP,
  );

  // Vol.01 — 가장 큼 · 책등 정면 · 위아래 종이색 띠 2줄 + 가운데 노랑 띠 1줄 (글자 없음)
  const VOL_H = 2.8;
  const vol = makeBook(SPINE[5], 1.6, VOL_H, VOL_D, track);
  const bandGeo = new RoundedBoxGeometry(0.02, 0.09, VOL_D * 0.78, 1, 0.01);
  const paperMat = new THREE.MeshStandardMaterial({ color: CREAM, roughness: 0.8 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: SPINE[1], roughness: 0.7 });
  track.push(bandGeo, paperMat, yellowMat);
  [
    [VOL_H / 2 - 0.28, paperMat],
    [VOL_H / 2 - 0.42, paperMat],
    [-0.1, yellowMat],
    [-VOL_H / 2 + 0.3, paperMat],
  ].forEach(([y, mat]) => {
    const band = new THREE.Mesh(bandGeo, mat as THREE.Material);
    band.position.set(-0.8 - 0.011, y as number, 0);
    vol.add(band);
  });
  vol.rotation.set(0, Math.PI / 2, 0);
  const REST = TOP + VOL_H / 2;
  const FROM = REST + 1.4; // 무대 안에서 시작 (위 끝에서 잘리지 않게)
  vol.position.set(volX, FROM, 0);
  vol.visible = false; // 빈자리부터 보임
  scene.add(vol);

  let progress = 0;
  let anim = 0; // V18′ — 무대 40% 보이면 한 번 · 반복 없음
  let started = false;
  let raf = 0;
  let visible = true;

  function layout() {
    // 0 ~ 0.25 멈춤(빈자리 박자) · 0.25 ~ 1 내려와 꽂힘(감속) + 끝에서 0.04 가라앉았다 제자리
    const t = Math.max(0, (anim - 0.25) / 0.75);
    const e = smooth(Math.min(1, t / 0.88));
    const settle = t > 0.88 ? Math.sin(((t - 0.88) / 0.12) * Math.PI) * 0.04 : 0;
    vol.position.y = FROM + (REST - FROM) * e - settle;
    const m = vol.material as THREE.MeshStandardMaterial[];
    const o = Math.min(1, t / 0.3);
    m.forEach((x) => {
      x.transparent = o < 1;
      x.opacity = o;
    });
    vol.visible = t > 0;
  }
  function draw() {
    raf = 0;
    if (!visible) return;
    layout();
    renderer.render(scene, camera);
  }
  const request = () => {
    if (!raf) raf = requestAnimationFrame(draw);
  };
  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1.2 ? 40 : 26;
    camera.updateProjectionMatrix();
    // 선반 묶음(가로 약 7.6)이 무대 폭 90% — 넓은 화면은 1.4 배까지 (W2 r2 5-2)
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * camera.aspect;
    scene.scale.setScalar(Math.min(1.4, (halfW * 2 * 0.9) / 7.6, (halfH * 2 * 0.92) / 4.6));
    request();
  }
  function play() {
    started = true;
    const t0 = performance.now();
    const step = (now: number) => {
      anim = Math.min(1, (now - t0) / 1200); // 박자 300 + long-2 900
      draw();
      if (anim < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return {
    async load() {
      resize();
      draw();
    },
    setProgress(p: number) {
      progress = p;
      if (!started && progress > 0.4) play();
      else request();
    },
    setVisible(v: boolean) {
      visible = v;
      if (v) request();
    },
    resize,
    dispose() {
      cancelAnimationFrame(raf);
      track.forEach((t) => t.dispose());
      renderer.dispose();
    },
  };
}
