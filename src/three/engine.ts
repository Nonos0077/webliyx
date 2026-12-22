import * as THREE from "three";
import { BUST_HEIGHT, STRATA_CENTER, createBust } from "./bust";
import { STRATA_COUNT, stage } from "./store";

/** Pose cible du buste. Positions et tailles en fraction de la hauteur / largeur de l'écran. */
interface Pose {
  x: number;
  y: number;
  size: number;
  ry: number;
  rx: number;
  twist: number;
  scramble: number;
  /** Écartement vertical des strates (cm). */
  gap: number;
  /** Dislocation selon les notes : 0 ignore les notes, 1 les applique. */
  misalign: number;
  /** Atténuation des strates hors focus. */
  dim: number;
  scan: number;
  scanOn: number;
  key: number;
  fill: number;
  rim: number;
}

interface Context {
  p: number;
  aspect: number;
  /** Défilement dans la section, en hauteurs d'écran. */
  scrolled: number;
  narrow: boolean;
  time: number;
}

const BASE: Pose = {
  x: 0, y: 0, size: 0.8, ry: 0, rx: 0, twist: 0, scramble: 0, gap: 0, misalign: 0,
  dim: 0, scan: 32, scanOn: 0, key: 3.1, fill: 1, rim: 1.2,
};

const lerp = THREE.MathUtils.lerp;
const ease = (t: number) => t * t * (3 - 2 * t);

const SCENES: Record<string, (c: Context) => Partial<Pose>> = {
  // Sur grand écran, la tête se loge entre « Qui » et « vend ? ».
  hero: ({ p, narrow, aspect }) => ({
    x: narrow ? 0 : -0.08,
    y: narrow ? -0.1 : -0.27,
    size: narrow ? 0.72 : Math.min(1.18, aspect * 0.74),
    ry: -0.42 + p * 0.5,
    twist: 0.035 + p * 0.5,
  }),
  scan: ({ p, narrow }) => ({
    x: narrow ? 0.12 : 0.22,
    y: narrow ? -0.44 : -0.16,
    size: narrow ? 0.95 : 1.3,
    ry: lerp(-1.0, -0.45, ease(p)),
    rx: 0.04,
    twist: 0.02,
    scan: lerp(27, -20, p),
    scanOn: 1,
    key: 0.75, fill: 0.16, rim: 5,
  }),
  strates: ({ p, narrow }) => ({
    x: narrow ? 0 : -0.23,
    y: narrow ? 0.08 : -0.05,
    size: narrow ? 0.36 : 0.56,
    ry: lerp(-0.2, 0.75, p),
    rx: 0.24,
    gap: 4.6,
    dim: 1,
    key: 2.6, fill: 0.35, rim: 3.4,
  }),
  score: ({ narrow }) => ({
    y: narrow ? 0.12 : 0.1,
    size: narrow ? 0.46 : 0.66,
    ry: -0.45,
    rx: 0.12,
    misalign: 1,
    gap: 0.5,
    key: 2.9, fill: 1.1, rim: 0.8,
  }),
  final: ({ narrow }) => ({
    x: narrow ? 0.08 : 0.23,
    y: narrow ? -0.4 : -0.42,
    size: narrow ? 0.9 : 1.75,
    ry: -1.25,
    twist: 0.03,
  }),
  form: ({ narrow, scrolled }) => ({
    x: narrow ? 0 : 0.27,
    y: narrow ? 0.26 + scrolled : -0.05,
    size: narrow ? 0.28 : 0.82,
    ry: -0.5,
    rx: 0.1,
    misalign: 1,
    dim: 0,
    key: 2.9, fill: 1.1, rim: 0.8,
  }),
  scanning: ({ time, narrow }) => ({
    x: narrow ? 0 : 0.2,
    y: narrow ? -0.12 : -0.05,
    size: narrow ? 0.6 : 0.95,
    ry: -0.5 + time * 0.25,
    rx: 0.08,
    misalign: 0.35,
    scan: Math.cos(time * 2.6) * 23,
    scanOn: 1,
    key: 0.7, fill: 0.15, rim: 5,
  }),
  report: ({ narrow }) => ({
    x: narrow ? 0.06 : 0.25,
    y: narrow ? -0.03 : -0.04,
    size: narrow ? 0.42 : 0.84,
    ry: -0.5,
    rx: 0.13,
    misalign: 1,
    gap: 0.5,
    dim: stage.focus >= 0 ? 0.7 : 0,
  }),
};

const BOUNCE: Record<string, string> = {
  red: "#ff5a2c",
  ink: "#4a1512",
  paper: "#efe6e6",
  mint: "#4fd8a0",
  amber: "#ffc02e",
};

const SHIFT_DIR = [0.4, 2.7, 5.2, 1.5, 3.6, 0.9].map((a) => [Math.cos(a), Math.sin(a)]);

/** Boîte à lumière maison : de grands panneaux doux qui sculptent la porcelaine. */
function softboxEnvironment(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0.16, 0.15, 0.15);
  const panel = (w: number, h: number, intensity: number, pos: [number, number, number]) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(intensity, intensity * 0.97, intensity * 0.94),
        side: THREE.DoubleSide,
      }),
    );
    mesh.position.set(...pos);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(7, 9, 5, [-9, 5, 5]);
  panel(2, 12, 7, [9, 2, -3]);
  panel(10, 5, 2.4, [0, 10, 0]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return target;
}

export async function startEngine(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const response = await fetch("/bust.bin", { signal });
  if (!response.ok) throw new Error(`bust.bin : ${response.status}`);
  const data = new Uint16Array(await response.arrayBuffer());
  signal.throwIfAborted();

  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  const renderer = new THREE.WebGLRenderer({
    canvas, alpha: true, antialias: true, powerPreference: "high-performance",
  });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  let ratio = Math.min(window.devicePixelRatio, small ? 1.75 : 2);

  const scene = new THREE.Scene();
  const env = softboxEnvironment(renderer);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(24, 1, 10, 400);
  camera.position.z = 130;
  const viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(12));

  const bust = createBust(data, small ? "low" : "high");
  const { uniforms } = bust;
  const group = new THREE.Group();
  group.add(bust.mesh);
  scene.add(group);

  const key = new THREE.DirectionalLight("#fff6ee", 3);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -42, right: 42, top: 42, bottom: -42, near: 10, far: 220 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.05;
  key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight("#ff5a2c", 1);
  const fill = new THREE.HemisphereLight("#ffffff", "#ff5a2c", 1);
  scene.add(key, key.target, rim, rim.target, fill);

  const pose: Pose = { ...BASE, ...SCENES.hero({ p: 0, aspect: 1.6, scrolled: 0, narrow: small, time: 0 }), scramble: 1, twist: 1.2 };
  const strata = Array.from({ length: STRATA_COUNT }, () => ({ mis: 0, dim: 0 }));
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, active: 0, speed: 0, amt: 0 };
  const bounce = new THREE.Color(BOUNCE.red);
  const bounceTarget = new THREE.Color();
  const probe = new THREE.Vector3();
  const probeColor = new THREE.Color("#ff4a1c");

  const resize = () => {
    renderer.setPixelRatio(ratio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };
  resize();

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = 1 - (e.clientY / window.innerHeight) * 2;
    pointer.speed += nx - pointer.x;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = 1;
  };
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onPointer, { passive: true });

  let frame = 0;
  let last = performance.now();
  let time = 0;
  let scanTime = 0;
  let slowFrames = 0;
  let stopped = false;

  const tick = (now: number) => {
    if (stopped) return;
    frame = requestAnimationFrame(tick);
    const rawDt = (now - last) / 1000;
    const dt = Math.min(rawDt, 0.05);
    last = now;
    const still = reduced.matches;
    if (!still) time += dt;

    // Quelle section est à l'écran ?
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const narrow = vw < 900;
    let name = "";
    let p = 0;
    let scrolled = 0;
    let covered = false;
    for (const el of document.querySelectorAll<HTMLElement>("[data-scene]")) {
      const r = el.getBoundingClientRect();
      if (el.dataset.scene === "none") {
        if (r.top <= 0 && r.bottom >= vh) covered = true;
        continue;
      }
      if (r.top < vh * 0.6 && r.bottom > vh * 0.25) {
        name = el.dataset.scene ?? "";
        scrolled = -r.top / vh;
        const travel = r.height - vh;
        p = travel > vh * 0.2 ? -r.top / travel : -r.top / r.height;
        p = Math.min(1, Math.max(0, p));
      }
    }
    if (covered || document.hidden) return;

    // Baisse la définition si la machine peine
    if (rawDt < 0.2) slowFrames = rawDt > 0.028 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
    if (slowFrames > 45 && ratio > 1) {
      ratio = Math.max(1, ratio - 0.35);
      slowFrames = 0;
      resize();
    }

    if (stage.scanning) {
      name = "scanning";
      if (!still) scanTime += dt;
    } else scanTime = 0;

    const target: Pose = name
      ? { ...BASE, ...SCENES[name]?.({ p, narrow, aspect: camera.aspect, scrolled, time: scanTime }) }
      : { ...pose, scanOn: 0 };
    const k = still ? 1 : 1 - Math.exp(-dt * 4.2);
    const kSlow = still ? 1 : 1 - Math.exp(-dt * 2.6);
    for (const key of Object.keys(pose) as (keyof Pose)[]) {
      pose[key] = lerp(pose[key], target[key], key === "scramble" || key === "twist" ? kSlow : k);
    }

    // Pointeur : le buste suit du regard, les lamelles proches s'écartent
    if (still) pointer.active = 0;
    pointer.sx = lerp(pointer.sx, pointer.x * pointer.active, k * 0.8);
    pointer.sy = lerp(pointer.sy, pointer.y * pointer.active, k * 0.8);
    pointer.speed *= Math.exp(-dt * 3);
    pointer.amt = lerp(pointer.amt, THREE.MathUtils.clamp(pointer.speed, -1, 1) * 0.55 * pointer.active, k);

    const unit = (pose.size * viewH) / BUST_HEIGHT;
    group.scale.setScalar(unit);
    group.position.set(pose.x * viewH * camera.aspect, pose.y * viewH, 0);
    group.rotation.set(pose.rx - pointer.sy * 0.07, pose.ry + pointer.sx * 0.3, 0);
    group.updateMatrixWorld();

    uniforms.uTime.value = time;
    uniforms.uTwist.value = pose.twist;
    uniforms.uScramble.value = Math.max(0, pose.scramble - 0.002);
    uniforms.uScan.value = pose.scan;
    uniforms.uScanOn.value = pose.scanOn;
    uniforms.uPointerY.value = (pointer.sy * 0.5 * viewH - group.position.y) / unit;
    uniforms.uPointerAmt.value = pointer.amt;

    for (let i = 0; i < STRATA_COUNT; i++) {
      const s = strata[i];
      const wanted = Math.pow(1 - THREE.MathUtils.clamp(stage.scores[i] ?? 100, 0, 100) / 100, 1.8);
      s.mis = lerp(s.mis, wanted, k);
      s.dim = lerp(s.dim, stage.focus >= 0 && stage.focus !== i ? 1 : 0, k);
      const m = s.mis * pose.misalign;
      const lift = stage.focus === i ? pose.dim * 2.2 : 0;
      const [cx, cz] = SHIFT_DIR[i];
      uniforms.uStrata.value[i].set(
        cx * m * 16,
        (2.5 - i) * pose.gap,
        cz * m * 8 + lift,
        (i % 2 ? -1 : 1) * m * 1.5,
      );
      uniforms.uRag.value[i] = m;
      uniforms.uDim.value[i] = s.dim * pose.dim;
    }

    // Lumière : la couleur du fond rebondit sur la porcelaine
    bounceTarget.set(BOUNCE[document.documentElement.dataset.ground ?? "red"] ?? BOUNCE.red);
    bounce.lerp(bounceTarget, k);
    fill.groundColor.copy(bounce);
    fill.intensity = pose.fill * 1.5;
    scene.environmentIntensity = 0.12 + pose.fill * 0.42;
    rim.color.copy(bounce).lerp(probeColor, pose.scanOn * 0.8);
    rim.intensity = pose.rim;
    key.intensity = pose.key;
    key.target.position.copy(group.position);
    key.position.copy(group.position).add(probe.set(-62, 58, 62));
    rim.target.position.copy(group.position);
    rim.position.copy(group.position).add(probe.set(70, 10, -50));

    // Étiquettes HTML accrochées aux strates
    for (const el of document.querySelectorAll<HTMLElement>("[data-stratum-label]")) {
      const i = Number(el.dataset.stratumLabel);
      probe.set(0, STRATA_CENTER[i] + (2.5 - i) * pose.gap, 0);
      group.localToWorld(probe).project(camera);
      const top = el.parentElement?.getBoundingClientRect().top ?? 0;
      el.style.transform = `translateY(${((1 - probe.y) * 0.5 * vh - top).toFixed(1)}px)`;
    }

    renderer.render(scene, camera);
  };
  await renderer.compileAsync(scene, camera);
  frame = requestAnimationFrame(tick);

  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointer);
    bust.dispose();
    env.dispose();
    renderer.dispose();
  };
}
