/**
 * Sculpte le buste (fonction de distance signée, unités ≈ centimètres) et
 * l'exporte en coupes horizontales : pour chaque lamelle, un rayon par angle.
 *
 *   node scripts/bake-bust.mjs   →   public/bust.bin
 *
 * Le buste est symétrique : seule la moitié θ ∈ [0, π] est enregistrée.
 * Format : Uint16 [tranches, échantillons] puis rayons × RADIUS_SCALE.
 */
import { writeFileSync } from "node:fs";

const SLICES = 140;
const SAMPLES = 121;
const Y0 = -21.5;
const Y1 = 23.05;
const AXIS_Z = -1.5;
const FRONT_DENSITY = 0.5;
const RADIUS_SCALE = 2000;

const { hypot, min, max, abs, sin, cos, PI } = Math;
const clamp = (v, a, b) => min(b, max(a, v));
const smin = (a, b, k) => {
  const h = max(k - abs(a - b), 0) / k;
  return min(a, b) - h * h * k * 0.25;
};
const smax = (a, b, k) => -smin(-a, -b, k);
const cut = (d, tool, k) => smax(d, -tool, k);

const ellipsoid = (x, y, z, cx, cy, cz, rx, ry, rz) => {
  const px = x - cx, py = y - cy, pz = z - cz;
  const k0 = hypot(px / rx, py / ry, pz / rz);
  const k1 = hypot(px / (rx * rx), py / (ry * ry), pz / (rz * rz));
  return k1 < 1e-9 ? -min(rx, ry, rz) : (k0 * (k0 - 1)) / k1;
};
const capsule = (x, y, z, ax, ay, az, bx, by, bz, ra, rb = ra) => {
  const px = x - ax, py = y - ay, pz = z - az;
  const dx = bx - ax, dy = by - ay, dz = bz - az;
  const h = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1);
  return hypot(px - dx * h, py - dy * h, pz - dz * h) - (ra + (rb - ra) * h);
};

export function bust(xs, y, z) {
  const x = abs(xs);

  // Crâne et masse du visage
  let d = ellipsoid(x, y, z, 0, 14.9, -1.9, 7.25, 8.0, 9.2);
  d = smin(d, ellipsoid(x, y, z, 0, 15.6, 2.4, 6.0, 5.4, 6.5), 2.5);
  d = smin(d, ellipsoid(x, y, z, 0, 8.9, 2.1, 5.7, 7.6, 6.2), 2.4);
  d = smin(d, ellipsoid(x, y, z, 0, 3.9, 2.4, 4.0, 3.4, 5.3), 1.8);
  // Mâchoire, menton, pommettes
  d = smin(d, capsule(x, y, z, 4.9, 6.6, -0.9, 4.5, 3.9, 0.4, 0.95), 1.6);
  d = smin(d, capsule(x, y, z, 4.5, 3.9, 0.4, 1.5, 1.1, 6.6, 0.95), 1.3);
  d = smin(d, ellipsoid(x, y, z, 0, 1.45, 7.2, 1.75, 1.45, 1.75), 1.1);
  d = smin(d, capsule(x, y, z, 5.9, 10.0, 1.0, 4.1, 9.4, 5.6, 0.75, 1.0), 1.5);

  // Tempes et joues creusées
  d = cut(d, ellipsoid(x, y, z, 8.9, 14.0, 4.6, 2.5, 3.0, 3.2), 1.6);
  d = cut(d, ellipsoid(x, y, z, 6.7, 6.0, 5.4, 1.9, 2.6, 2.8), 1.8);

  // Orbites, arcades, paupières closes
  d = cut(d, ellipsoid(x, y, z, 2.95, 11.5, 9.9, 2.35, 1.55, 3.5), 0.8);
  d = smin(d, capsule(x, y, z, 0.9, 13.0, 8.0, 3.2, 13.5, 7.3, 0.62, 0.55), 1.2);
  d = smin(d, capsule(x, y, z, 3.2, 13.5, 7.3, 5.1, 12.8, 5.4, 0.55, 0.45), 1.2);
  let lid = ellipsoid(x, y, z, 3.05, 11.35, 5.75, 1.65, 1.3, 1.75);
  lid = cut(lid, capsule(x, y, z, 1.6, 10.8, 7.9, 4.6, 10.9, 6.6, 0.24), 0.15);
  d = smin(d, lid, 0.25);

  // Nez
  d = smin(d, capsule(x, y, z, 0, 12.9, 8.0, 0, 9.3, 10.2, 0.62, 0.74), 1.0);
  d = smin(d, ellipsoid(x, y, z, 0, 8.8, 10.4, 0.9, 0.85, 1.1), 0.7);
  d = smin(d, ellipsoid(x, y, z, 1.0, 8.4, 9.1, 0.66, 0.72, 1.15), 0.8);
  d = cut(d, ellipsoid(x, y, z, 0.55, 7.6, 9.7, 0.34, 0.34, 0.75), 0.2);

  // Bouche
  d = smin(d, ellipsoid(x, y, z, 0, 5.4, 6.5, 3.0, 2.3, 2.6), 1.6);
  d = smin(d, capsule(x, y, z, 0.45, 5.72, 9.25, 2.35, 5.05, 7.9, 0.52, 0.16), 0.35);
  d = smin(d, capsule(x, y, z, 0, 4.42, 9.1, 1.9, 4.8, 8.0, 0.7, 0.2), 0.3);
  d = cut(d, capsule(x, y, z, 0, 5.1, 10.05, 2.6, 4.98, 8.3, 0.24), 0.18);
  d = cut(d, ellipsoid(x, y, z, 0, 6.9, 10.0, 0.4, 0.9, 0.7), 0.4);
  d = cut(d, capsule(x, y, z, 0, 3.0, 9.7, 1.6, 3.15, 8.8, 0.6), 0.8);

  // Oreilles
  const ez = z - (y - 10.5) * -0.2;
  let ear = ellipsoid(x, y, ez, 6.95, 10.4, -1.6, 1.0, 3.0 - (y < 10.4 ? 0.4 : 0), 1.75);
  ear = cut(ear, ellipsoid(x, y, ez, 8.0, 10.9, -1.2, 0.62, 1.8, 1.0), 0.3);
  d = smin(d, ear, 0.45);

  // Cou, col roulé, épaules
  d = smin(d, capsule(x, y, z, 0, 5, -3.0, 0, -9, -4.2, 4.5, 5.2), 1.4);
  d = smin(d, capsule(x, y, z, 1.0, -7, 0.4, 4.3, 3.2, -3.4, 0.8), 1.8);
  const roll = hypot(max(hypot(x, (z + 3.9) * 0.97) - 4.9, 0), max(abs(y + 5.8) - 1.5, 0)) - 1.1;
  let body = capsule(x, y, z, 0, -8.2, -4.6, 14.2, -12.4, -5.0, 3.4, 3.0);
  body = smin(body, ellipsoid(x, y, z, 16.2, -17.6, -4.6, 5.0, 7.0, 5.0), 3.0);
  body = smin(body, ellipsoid(x, y, z, 0, -20.5, -4.2, 15.4, 11.8, 7.6), 4.0);
  body = smin(body, ellipsoid(x, y, z, 5.8, -18.8, 0.2, 6.6, 6.2, 4.4), 3.0);
  d = min(d, smin(roll, body, 1.3));
  return d;
}

const out = new Uint16Array(2 + SLICES * SAMPLES);
out[0] = SLICES;
out[1] = SAMPLES;
for (let s = 0; s < SLICES; s++) {
  const y = Y0 + ((s + 0.5) / SLICES) * (Y1 - Y0);
  for (let i = 0; i < SAMPLES; i++) {
    const u = (i / (SAMPLES - 1)) * PI;
    const t = u - FRONT_DENSITY * sin(u);
    const dx = sin(t), dz = cos(t);
    let r = 30;
    for (let n = 0; n < 400 && r > 0; n++) {
      const d = bust(dx * r, y, AXIS_Z + dz * r);
      if (d < 0.0015) break;
      r -= max(d * 0.45, 0.001);
    }
    out[2 + s * SAMPLES + i] = Math.round(clamp(r, 0, 32) * RADIUS_SCALE);
  }
}
writeFileSync(new URL("../public/bust.bin", import.meta.url), Buffer.from(out.buffer));
console.log(`bust.bin : ${SLICES} lamelles × ${SAMPLES} points, ${(out.byteLength / 1024).toFixed(1)} Ko`);
