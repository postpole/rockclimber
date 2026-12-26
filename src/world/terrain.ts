/**
 * The shape of the climbing face.
 *
 * surfRaw() sculpts the rock from noise (bedding bulges, flutings, cracks).
 * It is sampled once into a triangulated height field (HZ). surf() then returns the
 * EXACT height of the rendered triangles, so hands, feet and holds sit on the rock
 * and never sink into it.
 *
 * Coordinates: x = across the wall, y = up, z = out of the wall towards the camera.
 */
import * as THREE from 'three';
import { mulberry32, hash3, smooth } from '../core/math';
import { vnoise, fbm } from '../core/noise';
import { SUMMIT, WIDE, LANES, laneX, LEVEL, TOWERS, TOWER } from '../config';

// bedding layers: rounded bulges separated by horizontal creases (like real limestone/sandstone walls)
const BANDS: { y: number; tilt: number; amp: number }[] = [];
{
  const r = mulberry32(4242);
  let y = -0.6;
  while (y < SUMMIT + 3) { BANDS.push({ y, tilt: (r() - 0.5) * 0.14, amp: 0.1 + r() * 0.24 }); y += 1.0 + r() * 1.7; }
}
function bandProfile(x: number, y: number) {
  for (let k = 0; k < BANDS.length - 1; k++) {
    const b = BANDS[k], n = BANDS[k + 1], yy = y - x * b.tilt;
    if (yy >= b.y && yy < n.y) {
      const t = (yy - b.y) / (n.y - b.y);
      return 1.35 * b.amp * (0.55 + 0.45 * vnoise(x * 0.45, k * 3.1, 5)) * Math.pow(Math.sin(Math.PI * t), 0.6);
    }
  }
  return 0;
}

export interface Crack { x0: number; y0: number; y1: number; ph: number }
const BASE_CRACKS: Crack[] = [
  { x0: -1.6, y0: 1.4, y1: 9.5, ph: 0.3 },
  { x0: 1.3, y0: 3.8, y1: 14, ph: 1.7 },
  { x0: -0.4, y0: 15.6, y1: 23.6, ph: 2.9 },
  { x0: 2.3, y0: 17, y1: 24, ph: 4.1 },
  { x0: -2.5, y0: 10, y1: 19, ph: 5.2 },
];
/**
 * The other levels' cracks, made from a level seed: granite has many long ones, limestone a few, basalt the joints
 * between its columns run straight up.
 */
function levelCracks(): Crack[] {
  if (LEVEL.rock === 'sandstone') return BASE_CRACKS;
  const r = mulberry32(5150 + LEVEL.n * 101), out: Crack[] = [];
  const n = LEVEL.rock === 'granite' ? 8 : LEVEL.rock === 'limestone' ? 4 : 6;
  for (let i = 0; i < n; i++) {
    const len = LEVEL.rock === 'granite' ? 7 + r() * 9 : 4 + r() * 6, y0 = 1 + r() * (SUMMIT - len - 1.5);
    out.push({ x0: -2.6 + (5.2 * (i + 0.2 + r() * 0.6)) / n, y0, y1: y0 + len, ph: r() * 6 });
  }
  return out;
}
const LEVEL_CRACKS = levelCracks();
/** Solo: the cracks above. A wide (room) wall gets the middle three in every lane, shifted a little per lane. */
export const CRACKS: Crack[] = LANES === 1 ? LEVEL_CRACKS
  : Array.from({ length: LANES }, (_, i) => LEVEL_CRACKS.slice(0, 3).map(c => ({ ...c, x0: c.x0 * 0.55 + laneX(i), ph: c.ph + i * 1.3 }))).flat();
export function crackX(c: Crack, y: number) {
  if (LEVEL.rock === 'basalt') return c.x0 + 0.04 * Math.sin(y * 0.9 + c.ph); // column joints run nearly straight
  return c.x0 + 0.35 * Math.sin(y * 0.55 + c.ph) + 0.15 * Math.sin(y * 1.7 + c.ph * 2);
}
function crackDepth(x: number, y: number) {
  let d = 0;
  for (const c of CRACKS) {
    if (y < c.y0 - 0.5 || y > c.y1 + 0.5) continue;
    const fade = smooth(c.y0 - 0.5, c.y0, y) * (1 - smooth(c.y1, c.y1 + 0.5, y)), dx = x - crackX(c, y);
    d += 0.13 * fade * Math.exp(-dx * dx / 0.02);
  }
  return d;
}

/** The spire curves back at the sides, with buttresses framing the climbing zone. A wide wall has a flat middle 2·WIDE across. */
function zBase(x: number) {
  const r = 11, ax = Math.max(0, Math.abs(x) - WIDE), xx = Math.min(ax, r - 0.01);
  return -10 + Math.sqrt(r * r - xx * xx) - 1 + 1.1 * smooth(4.6, 7.5, ax) * (1 - smooth(8.5, 10.5, ax));
}
/** Big features by height: slab at the bottom, overhang around 13 m, bulge at 20 m. */
function bulge(y: number) {
  return 0.95 * Math.exp(-Math.pow((y - 13) / 2.2, 2)) + 0.4 * Math.exp(-Math.pow((y - 20.5) / 1.5, 2)) + Math.max(0, 3.5 - y) * 0.1;
}
/**
 * The other rocks. All share the spire's curve (zBase) and stay within the same depth range, so the climber, ledges
 * and summit work the same way; what changes is the shape:
 *  granite    sharp blocky masses with facets and steps, long deep cracks, a steep corner band and a headwall
 *  limestone  two big roofs that lean out over you, hanging tufa ribs, pocketed patches, smooth scoops
 *  basalt     tall faceted columns standing forward at different depths, horizontal joints, a steep band, and (solo)
 *             deep chasms splitting the wall into separate towers at the tower crossings
 */
const S = SUMMIT;
const bump = (y: number, at: number, w: number) => Math.exp(-Math.pow((y - at) / w, 2));
function terrace(v: number, steps: number) { const t = v * steps, f = t - Math.floor(t); return (Math.floor(t) + smooth(0.62, 0.95, f)) / steps; }
function granite(x: number, y: number) {
  const blocks = 0.5 * terrace(fbm(x * 0.2, y * 0.17, 61, 3) + 0.5, 4);       // big blocky masses with stepped faces
  const ridge = 0.16 * (1 - Math.abs(vnoise(x * 0.55, y * 0.3, 67) * 2 - 1)); // sharp aretes and flakes
  return zBase(x) + 0.75 * bump(y, 13.8, 1.8) + 0.55 * bump(y, 24.2, 1.3) + Math.max(0, 3 - y) * 0.08 + blocks + ridge
    + 0.03 * fbm(x * 2.2, y * 2.2, 69, 2) - 1.5 * crackDepth(x, y);
}
function limestone(x: number, y: number) {
  const roofs = 1.0 * bump(y, LEVEL.ledges[0] + 3, 2.3) + 0.85 * bump(y, LEVEL.ledges[1] + 3.3, 2.2) + 0.25 * bump(y, S - 3, 1.6);
  const tufa = 0.24 * Math.max(0, vnoise(x * 1.5, y * 0.09, 73) - 0.35) * 2.2;    // hanging ribs
  const scoop = 0.32 * fbm(x * 0.24, y * 0.24, 79, 3);
  const pockets = 0.045 * Math.max(0, vnoise(x * 4.2, y * 4.2, 83) - 0.6) * 4;   // little holes
  return zBase(x) + roofs + Math.max(0, 3 - y) * 0.06 + scoop + tufa - pockets + 0.02 * fbm(x * 2, y * 2, 85, 2) - crackDepth(x, y);
}
function basalt(x: number, y: number) {
  const w = 1.2, cx = (x + 50) / w, ci = Math.floor(cx), f = cx - ci;
  const facet = 0.14 * (1 - Math.abs(f - 0.5) * 2);                              // each column's faceted front
  // columns stand forward at different depths, changing every 4.5 m up a column with a short sloping step between
  const yy = (y + hash3(ci, 0, 0, 7) * 3) / 4.5, bi = Math.floor(yy), bt = smooth(0.8, 1, yy - bi);
  const stand = 0.26 * (hash3(ci, bi, 0, 11) * (1 - bt) + hash3(ci, bi + 1, 0, 11) * bt);
  const joint = 0.05 * Math.pow(Math.abs(Math.sin(y * 1.1 + ci * 1.7)), 12);      // horizontal joints
  return zBase(x) + 0.42 * bump(y, 16.5, 1.7) + Math.max(0, 3 - y) * 0.07 + facet + stand - joint
    + 0.2 * fbm(x * 0.22, y * 0.22, 89, 2) + 0.02 * fbm(x * 2, y * 2, 91, 2) - crackDepth(x, y) - chasm(x, y);
}
/** Level 4 (solo): the deep gap between two towers at each tower crossing, with steep walls and a rough floor. */
function chasm(x: number, y: number) {
  let d = 0;
  for (const t of TOWERS) {
    const y0 = t.y - TOWER.below, y1 = t.y + TOWER.above;
    if (y < y0 - 0.3 || y > y1 + 0.3) continue;
    const ax = Math.abs(x - t.x);
    if (ax > TOWER.gapHalf + 0.1) continue;
    const sx = 1 - smooth(TOWER.gapHalf - 0.25, TOWER.gapHalf + 0.05, ax), sy = smooth(y0 - 0.2, y0 + 0.5, y) * (1 - smooth(y1 - 0.5, y1 + 0.2, y));
    d = Math.max(d, (1.5 + 0.25 * vnoise(x * 2, y * 0.8, 97)) * sx * sy);
  }
  return d;
}
export function surfRaw(x: number, y: number) {
  if (LEVEL.rock === 'granite') return granite(x, y);
  if (LEVEL.rock === 'limestone') return limestone(x, y);
  if (LEVEL.rock === 'basalt') return basalt(x, y);
  return zBase(x) + bulge(y) + bandProfile(x, y)
    + 0.42 * fbm(x * 0.26, y * 0.26, 11, 3)   // big rounded masses and scoops
    + 0.12 * vnoise(x * 1.3, y * 0.2, 23)      // vertical flutings
    + 0.025 * fbm(x * 1.8, y * 1.8, 31, 2)     // roughness
    - crackDepth(x, y);
}

/* ---- the height field the face mesh is built from ---- */
export const GS = 0.3, GX0 = -10.8 - WIDE, GY0 = -1.5, GNX = 72 + Math.round((2 * WIDE) / GS);
export const GNY = Math.round((SUMMIT - GY0) / GS), GW = GNX + 1;
export const HZ = new Float32Array(GW * (GNY + 1));
for (let j = 0; j <= GNY; j++) for (let i = 0; i <= GNX; i++) {
  const x = GX0 + i * GS, y = GY0 + j * GS;
  HZ[j * GW + i] = surfRaw(x, y) + (j === GNY ? 0 : (hash3(x, y, 0, 3) - 0.5) * 0.035);
}

/** Exact z of the rendered rock surface at (x, y). Triangulation matches environment.ts. */
export function surf(x: number, y: number) {
  const fx = (x - GX0) / GS, fy = (y - GY0) / GS;
  if (fx < 0 || fy < 0 || fx >= GNX || fy >= GNY) return surfRaw(x, y);
  const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j, o = j * GW + i;
  const h00 = HZ[o], h10 = HZ[o + 1], h01 = HZ[o + GW], h11 = HZ[o + GW + 1];
  if ((i + j) % 2 === 0) return u >= v ? h00 + (h10 - h00) * u + (h11 - h10) * v : h00 + (h11 - h01) * u + (h01 - h00) * v;
  return u + v <= 1 ? h00 + (h10 - h00) * u + (h01 - h00) * v : h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
}

export function surfNormal(x: number, y: number, out = new THREE.Vector3()) {
  const e = 0.15;
  return out.set(-(surf(x + e, y) - surf(x - e, y)) / (2 * e), -(surf(x, y + e) - surf(x, y - e)) / (2 * e), 1).normalize();
}

/** How far out the pelvis must sit so the torso never sinks into bulges. */
export function bodyZ(x: number, y: number) {
  return Math.max(surf(x, y), surf(x - 0.17, y), surf(x + 0.17, y), surf(x, y - 0.35), surf(x, y + 0.3), surf(x, y + 0.55)) + 0.27;
}

/** Push p out so a sphere of radius r at p doesn't intersect the rock. */
export function clearOfRock(p: THREE.Vector3, r: number) {
  if (p.y < 0.01 || p.y > SUMMIT) return p;
  const s = Math.max(surf(p.x, p.y), surf(p.x - r, p.y), surf(p.x + r, p.y), surf(p.x, p.y - r), surf(p.x, p.y + r));
  if (p.z < s + r) p.z = s + r;
  return p;
}

/** Wall steepness: > 0 means the rock leans out over you (overhang), < 0 is slab. */
export function overhang(x: number, y: number) { return (surf(x, y + 0.3) - surf(x, y - 0.3)) / 0.6; }

/* ---- the ground around the base ---- */
function noise2(x: number, z: number) {
  return Math.sin(x * 1.3 + Math.sin(z * 0.7)) * 0.5 + Math.sin(z * 1.1 + x * 0.4 + 2.1) * 0.35 + Math.sin((x + z) * 2.7) * 0.15;
}
export function groundH(x: number, z: number) {
  const d = Math.hypot(x, (z + 6) * 0.85);
  return smooth(16, 70, d) * (7 * noise2(x * 0.025, z * 0.025) + 2.2 * noise2(x * 0.09, z * 0.09) + 3)
    + smooth(8, 18, d) * 0.25 * noise2(x * 0.4, z * 0.4);
}

/* ---- summit: the plateau starts exactly at the top of the face (no overhanging lip) ---- */
/**
 * The summit edge at x: the face's own top line (the exact z of the rendered face at SUMMIT). The plateau in
 * environment.ts starts flush with it and rolls over in a smooth rounded edge, so the top never sticks out past the
 * face and climbers just reach up over the edge.
 */
export function lipFrontZ(x: number) { return surf(x, SUMMIT - 1e-4); }
/** Rounded summit edge: (height above SUMMIT, distance back from the edge) from the face top to the flat plateau. */
export const SUMMIT_EDGE: [number, number][] = [[0, 0], [0.045, 0.03], [0.08, 0.09], [0.1, 0.2]];
/** Back of the plateau at x (over the spire body behind the face). */
export function summitBackZ(x: number) { const ax = Math.max(0, Math.abs(x) - WIDE); return -11.6 - Math.sqrt(Math.max(0, 10.9 * 10.9 - ax * ax)); }
