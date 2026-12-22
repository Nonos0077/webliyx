import * as THREE from "three";
import { STRATA_COUNT } from "./store";

/** Doit rester synchronisé avec scripts/bake-bust.mjs */
const Y0 = -21.5;
const Y1 = 23.05;
const FRONT_DENSITY = 0.5;
const RADIUS_SCALE = 2000;

/** Limites hautes des strates, du sommet du crâne aux épaules. */
const STRATA_FLOOR = [14.2, 10.3, 6.9, -0.4, -8.2, -Infinity];
export const STRATA_CENTER = [18.6, 12.2, 8.6, 3.2, -4.3, -14.9];
export const BUST_HEIGHT = Y1 - Y0;

export interface BustUniforms {
  [name: string]: THREE.IUniform;
  uStrata: THREE.IUniform<THREE.Vector4[]>;
  uRag: THREE.IUniform<number[]>;
  uDim: THREE.IUniform<number[]>;
  uTwist: THREE.IUniform<number>;
  uScramble: THREE.IUniform<number>;
  uTime: THREE.IUniform<number>;
  uScan: THREE.IUniform<number>;
  uScanOn: THREE.IUniform<number>;
  uPointerY: THREE.IUniform<number>;
  uPointerAmt: THREE.IUniform<number>;
  uInside: THREE.IUniform<THREE.Color>;
}

function buildGeometry(data: Uint16Array, step: number) {
  const slices = data[0];
  const samples = data[1];
  const half = (samples - 1) / step;
  const n = half * 2;
  const pitch = (Y1 - Y0) / slices;
  const thick = pitch * 0.8;
  const bevel = pitch * 0.17;

  const sinT = new Float32Array(n);
  const cosT = new Float32Array(n);
  const src = new Uint16Array(n);
  for (let i = 0; i < n; i++) {
    const mirrored = i > half;
    const k = mirrored ? n - i : i;
    const u = (k / half) * Math.PI;
    const t = u - FRONT_DENSITY * Math.sin(u);
    sinT[i] = Math.sin(t) * (mirrored ? -1 : 1);
    cosT[i] = Math.cos(t);
    src[i] = k * step;
  }
  const radius = (s: number, i: number) =>
    data[2 + Math.min(slices - 1, Math.max(0, s)) * samples + src[i]] / RADIUS_SCALE;

  const RINGS = 4;
  const vertsPerSlice = n * RINGS + 2 * (n + 1);
  const total = vertsPerSlice * slices;
  const position = new Float32Array(total * 3);
  const normal = new Float32Array(total * 3);
  /** x : hauteur de la lamelle, y : strate, z : hasard, w : position radiale sur la coupe (-1 = tranche) */
  const plate = new Float32Array(total * 4);
  const index = new Uint32Array(slices * (n * (RINGS - 1) * 6 + n * 2 * 3));

  let v = 0;
  let q = 0;
  const put = (
    x: number, y: number, z: number,
    nx: number, ny: number, nz: number,
    cy: number, st: number, rnd: number, cap: number,
  ) => {
    const l = Math.hypot(nx, ny, nz) || 1;
    position.set([x, y, z], v * 3);
    normal.set([nx / l, ny / l, nz / l], v * 3);
    plate.set([cy, st, rnd, cap], v * 4);
    return v++;
  };

  const px = new Float32Array(n);
  const pz = new Float32Array(n);
  for (let s = 0; s < slices; s++) {
    const cy = Y0 + (s + 0.5) * pitch;
    const st = STRATA_FLOOR.findIndex((floor) => cy >= floor);
    const rnd = Math.abs(Math.sin(s * 127.1 + 3.7) * 43758.5453) % 1;
    for (let i = 0; i < n; i++) {
      const r = radius(s, i);
      px[i] = sinT[i] * r;
      pz[i] = cosT[i] * r;
    }
    const base = v;
    const rings = [
      { y: -thick / 2, inset: bevel, tilt: -1.1 },
      { y: -thick / 2 + bevel, inset: 0, tilt: -0.12 },
      { y: thick / 2 - bevel, inset: 0, tilt: 0.12 },
      { y: thick / 2, inset: bevel, tilt: 1.1 },
    ];
    for (const ring of rings) {
      for (let i = 0; i < n; i++) {
        const a = (i + n - 1) % n;
        const b = (i + 1) % n;
        const tx = px[b] - px[a];
        const tz = pz[b] - pz[a];
        const tl = Math.hypot(tx, tz) || 1;
        const nx = -tz / tl;
        const nz = tx / tl;
        // Un peu de la pente réelle dans la normale : le visage se lit malgré les marches.
        const slope = (radius(s - 1, i) - radius(s + 1, i)) / (2 * pitch);
        const ny = THREE.MathUtils.clamp(slope, -2.2, 2.2) * 0.55 + ring.tilt;
        put(px[i] - nx * ring.inset, cy + ring.y, pz[i] - nz * ring.inset, nx, ny, nz, cy, st, rnd, -1);
      }
    }
    for (let ring = 0; ring < RINGS - 1; ring++) {
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        const a = base + ring * n + i;
        const b = base + ring * n + j;
        index.set([a, b, a + n, b, b + n, a + n], q);
        q += 6;
      }
    }
    for (const side of [-1, 1]) {
      const y = cy + (side * thick) / 2;
      const center = put(0, y, 0, 0, side, 0, cy, st, rnd, 0);
      const first = v;
      const from = base + (side < 0 ? 0 : (RINGS - 1) * n);
      for (let i = 0; i < n; i++) {
        put(position[(from + i) * 3], y, position[(from + i) * 3 + 2], 0, side, 0, cy, st, rnd, 1);
      }
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n;
        index.set(side > 0 ? [center, first + i, first + j] : [center, first + j, first + i], q);
        q += 3;
      }
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  geometry.setAttribute("aPlate", new THREE.BufferAttribute(plate, 4));
  geometry.setIndex(new THREE.BufferAttribute(index, 1));
  return geometry;
}

const VERTEX_HEAD = /* glsl */ `
attribute vec4 aPlate;
uniform vec4 uStrata[${STRATA_COUNT}];
uniform float uRag[${STRATA_COUNT}];
uniform float uTwist, uScramble, uTime, uPointerY, uPointerAmt;
varying vec4 vPlate;

float plateAngle(int s) {
  float d = (aPlate.x - uPointerY) / 3.2;
  return uStrata[s].w
    + uTwist * sin(aPlate.x * 0.13 - uTime * 0.7)
    + uPointerAmt * exp(-d * d)
    + uRag[s] * (aPlate.z - 0.5) * 0.6
    + uScramble * (aPlate.z - 0.5) * 7.0;
}
vec3 plateShift(int s) {
  float a = aPlate.z * 6.2831853;
  vec2 dir = vec2(cos(a), sin(a));
  return uStrata[s].xyz
    + vec3(dir.x, 0.0, dir.y) * (uRag[s] * 1.7 + uScramble * (10.0 + 26.0 * aPlate.z))
    + vec3(0.0, uScramble * (aPlate.x * 0.5 + (aPlate.z - 0.5) * 16.0), 0.0);
}
vec3 plateTurn(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}
`;

const VERTEX_NORMAL = /* glsl */ `
int plateS = int(aPlate.y + 0.5);
float plateA = plateAngle(plateS);
vec3 objectNormal = plateTurn(normal, plateA);
`;

const VERTEX_POSITION = /* glsl */ `
vPlate = aPlate;
vec3 transformed = plateTurn(position, plateA) + plateShift(plateS);
`;

function patch(shader: THREE.WebGLProgramParametersWithUniforms, uniforms: BustUniforms) {
  Object.assign(shader.uniforms, uniforms);
  shader.vertexShader = shader.vertexShader
    .replace("#include <common>", `#include <common>\n${VERTEX_HEAD}`)
    .replace("#include <beginnormal_vertex>", VERTEX_NORMAL);
}

export function createBust(data: Uint16Array, detail: "high" | "low") {
  const uniforms: BustUniforms = {
    uStrata: { value: Array.from({ length: STRATA_COUNT }, () => new THREE.Vector4()) },
    uRag: { value: new Array(STRATA_COUNT).fill(0) },
    uDim: { value: new Array(STRATA_COUNT).fill(0) },
    uTwist: { value: 0 },
    uScramble: { value: 1 },
    uTime: { value: 0 },
    uScan: { value: 40 },
    uScanOn: { value: 0 },
    uPointerY: { value: 100 },
    uPointerAmt: { value: 0 },
    uInside: { value: new THREE.Color("#ff4a1c") },
  };

  const material = new THREE.MeshPhysicalMaterial({
    color: "#f6f0ee",
    roughness: 0.46,
    clearcoat: 0.55,
    clearcoatRoughness: 0.3,
    envMapIntensity: 0.8,
  });
  material.onBeforeCompile = (shader) => {
    patch(shader, uniforms);
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", VERTEX_POSITION);
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `#include <common>
        varying vec4 vPlate;
        uniform float uDim[${STRATA_COUNT}];
        uniform float uScan, uScanOn;
        uniform vec3 uInside;`,
      )
      .replace(
        "#include <color_fragment>",
        /* glsl */ `#include <color_fragment>
        float cap = step(-0.001, vPlate.w);
        // Cernes de croissance sur les faces de coupe
        float ringPos = vPlate.w * 15.0 + sin(vPlate.x * 1.7) * 0.4;
        float ringAA = fwidth(ringPos) + 0.0001;
        float ringLine = 1.0 - smoothstep(0.07, 0.07 + ringAA * 1.4, abs(fract(ringPos) - 0.5));
        ringLine *= 1.0 - smoothstep(0.3, 0.9, ringAA);
        vec3 insideColor = mix(uInside, uInside * 0.42, ringLine);
        diffuseColor.rgb = mix(diffuseColor.rgb, insideColor, cap);
        float dim = uDim[int(vPlate.y + 0.5)];
        diffuseColor.rgb *= 1.0 - dim * 0.8;`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        /* glsl */ `#include <emissivemap_fragment>
        totalEmissiveRadiance += uInside * cap * 0.28 * (1.0 - dim * 0.85);
        float scanD = (vPlate.x - uScan);
        float scanGlow = exp(-scanD * scanD * 0.9) * 2.6 + exp(-abs(scanD) * 0.32) * 0.34;
        totalEmissiveRadiance += uInside * scanGlow * uScanOn;`,
      );
  };

  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (shader) => {
    patch(shader, uniforms);
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `int plateS = int(aPlate.y + 0.5);\nfloat plateA = plateAngle(plateS);\n${VERTEX_POSITION}`,
    );
  };

  const mesh = new THREE.Mesh(buildGeometry(data, detail === "high" ? 1 : 2), material);
  mesh.customDepthMaterial = depth;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  return {
    mesh,
    uniforms,
    dispose() {
      mesh.geometry.dispose();
      material.dispose();
      depth.dispose();
    },
  };
}
