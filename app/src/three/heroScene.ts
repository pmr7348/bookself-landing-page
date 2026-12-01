// token-exception: E3 · E9 — three.js 코드 안 색 (kit.ts)
// 프롤로그 3D (3판) — 무대 상자(4:3) 안에 물체 3개: 책 한 줄(한 칸 빔) · 빨간 책 · 반듯한 앱 화면 카드 (W2 v3 B · C-1 · V1 · ref:calm-01)
// 들어올 때 한 번(E7 long-3): 빈 선반에 책이 왼쪽부터 한 권씩 내려와 꽂히고, 마지막에 빨간 책이 표지를 보이며 내려와 돌면서 빈 칸에 꽂힘 · 반복 없음 (각성 님 2026-11-18).
// 모든 물체는 상자 안(화면 비율에 맞춰 묶음 전체를 줄임) · 2D 정지 그림 stage-hero-v3.svg 와 같은 구도. 필요할 때만 그린다.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SPINE, WOOD, WOOD_DARK, addLights, createRenderer, makeBook, makeScreenCard, smooth, type Disposable } from "./kit";

const CREAM = "#f3e9d8";

export function createHeroScene(canvas: HTMLCanvasElement, opts: { mobile: boolean; introMs: number }) {
  const track: Disposable[] = [];
  const renderer = createRenderer(canvas, opts.mobile);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 100);
  camera.position.set(0, 0.5, 9.5); // 물체가 무대 상자를 채우게 (W8 3판)
  camera.lookAt(0, 0.1, 0);
  addLights(scene, true);

  const group = new THREE.Group();
  scene.add(group);

  // 바닥 판 (얇은 선반) — 묶음을 한 바닥선에
  const FLOOR = -1.45;
  const plankGeo = new RoundedBoxGeometry(6.7, 0.16, 1.7, 3, 0.06);
  const woodMat = new THREE.MeshStandardMaterial({ color: WOOD, roughness: 0.8 });
  const lipMat = new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.85 });
  track.push(plankGeo, woodMat, lipMat);
  const plank = new THREE.Mesh(plankGeo, [lipMat, lipMat, woodMat, lipMat, lipMat, lipMat]);
  plank.position.set(0.15, FLOOR - 0.08, 0);
  group.add(plank);

  // ① 책 한 줄 — 7칸 중 가운데(3번) 빔 · 책등이 정면
  const SLOT = 0.46;
  const X0 = -3.0;
  const ROW = [
    { c: SPINE[5], h: 2.35 },
    { c: SPINE[1], h: 2.55 },
    { c: CREAM, h: 2.2 },
    null, // 빈 칸 — 빨간 책 자리
    { c: SPINE[2], h: 2.45 },
    { c: SPINE[4], h: 2.65 },
    { c: SPINE[1], h: 2.3 },
  ];
  // 책이 왼쪽부터 한 권씩 위에서 내려와 꽂힘 (V1 · 각성 님 2026-11-18 「책들이 하나씩 쌓이는 모션」)
  const books: { m: THREE.Mesh; rest: number }[] = [];
  ROW.forEach((b, i) => {
    if (!b) return;
    const m = makeBook(b.c, 1.4, b.h, 0.42, track);
    m.rotation.set(0, Math.PI / 2, 0);
    m.position.set(X0 + i * SLOT, FLOOR + b.h / 2, 0);
    group.add(m);
    books.push({ m, rest: FLOOR + b.h / 2 });
  });
  const GAP_X = X0 + 3 * SLOT;

  // ② 빨간 책 — 표지를 보이며 빈 칸 위에서 내려와 돌면서 꽂힘
  const RED_H = 2.6;
  const red = makeBook(SPINE[0], 1.4, RED_H, 0.44, track, true);
  group.add(red);

  // ③ 반듯한 앱 화면 카드 — 오른쪽 · 바닥선에 섬 · 회전 작게
  let card: THREE.Mesh | null = null;
  const CARD_W = 2.05; // 세로 앱 카드 — 실제 서재 화면 위쪽 (W9 UX v3 #12 · #17)

  let intro = 0;
  let raf = 0;
  let visible = true;

  function layout() {
    // 0 ~ 0.62: 책 6권이 차례로 내려와 꽂힘(권마다 0.07 늦게 · 각 0.28) · 0.55 ~ 1: 빨간 책이 표지를 보이며 내려와 돌면서 빈 칸에
    books.forEach(({ m, rest }, i) => {
      const t = smooth((intro - i * 0.07) / 0.28);
      m.position.y = rest + (1 - t) * 3.2;
      m.rotation.z = (1 - t) * (i % 2 ? 0.12 : -0.12);
      m.visible = t > 0;
    });
    const fall = smooth((intro - 0.55) / 0.3);
    const turn = smooth((intro - 0.7) / 0.3);
    red.visible = intro > 0.55;
    red.position.set(GAP_X, FLOOR + RED_H / 2 + (1 - fall) * 2.6 + 0.02, (1 - turn) * 0.9);
    red.rotation.set(0, 0.25 + (Math.PI / 2 - 0.25) * turn, (1 - turn) * 0.04);
    if (card) {
      card.position.y = FLOOR + (card.userData.h as number) / 2; // 처음부터 제자리 — 정지 그림과 같은 시작 프레임
    }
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
    camera.updateProjectionMatrix();
    // 묶음(가로 약 6.8 · 세로 약 4.6 — 꽂히기 전 빨간 책 포함)이 상자 안 86% 에 들어오게 줄임
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    const halfW = halfH * camera.aspect;
    const s = Math.min(1.2, (halfW * 2 * 0.9) / 6.8, (halfH * 2 * 0.88) / 5.2);
    group.scale.setScalar(s);
    group.position.set(-0.15 * s, -0.1, 0);
    request();
  }

  return {
    async load() {
      card = await makeScreenCard("/assets/screens/books--default@2x.webp", CARD_W, track, undefined, false, 0.62);
      const g = card.geometry as THREE.BufferGeometry;
      g.computeBoundingBox();
      const bb = g.boundingBox!;
      card.userData.h = bb.max.y - bb.min.y;
      card.position.set(GAP_X + 3 * SLOT + 1.75, 0, 0.2);
      card.rotation.set(0, -0.1, 0);
      group.add(card);
      resize();
    },
    /** 들어오는 연출 한 번 — 끝나면 그리기를 멈춘다 */
    playIntro(onFirstFrame: () => void) {
      const start = performance.now();
      let first = true;
      const step = (now: number) => {
        intro = Math.min(1, (now - start) / opts.introMs);
        draw();
        if (first) {
          first = false;
          onFirstFrame();
        }
        if (intro < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    setProgress() {
      // 3판: 빠질 때 움직임은 CSS(V2)가 맡음 — 느린 기기 측정 때 한 프레임 그리기만
      request();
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
