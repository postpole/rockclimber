/** Low-poly helpers: deterministic vertex jitter, per-face colours, the rock "texture". */
import * as THREE from 'three';
import { V, hash3 } from '../core/math';
import { vnoise, fbm } from '../core/noise';
import { CRACKS, crackX } from '../world/terrain';
import { LEVEL } from '../config';

export function jitterGeo(geo: THREE.BufferGeometry, amt: number, seed: number, keep?: (x: number, y: number, z: number) => boolean) {
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (keep && keep(x, y, z)) continue;
    p.setXYZ(i, x + (hash3(x, y, z, seed) - 0.5) * amt, y + (hash3(x, y, z, seed + 7) - 0.5) * amt, z + (hash3(x, y, z, seed + 13) - 0.5) * amt);
  }
  return geo;
}

export type FaceColorFn = (centroid: THREE.Vector3, out: THREE.Color, index: number, normal: THREE.Vector3) => void;
const _ea = V(), _eb = V();
/** The normal of the face currently being coloured (default for rockColor). */
export const faceN = V(0, 0, 1);

/** Give every triangle one flat colour (the low-poly look). Returns a non-indexed geometry. */
export function faceColors(geo: THREE.BufferGeometry, fn: FaceColorFn) {
  if (geo.index) geo = geo.toNonIndexed();
  const p = geo.attributes.position, n = p.count, col = new Float32Array(n * 3), c = new THREE.Color(), cen = V();
  for (let i = 0; i < n; i += 3) {
    cen.set((p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3);
    _ea.set(p.getX(i + 1) - p.getX(i), p.getY(i + 1) - p.getY(i), p.getZ(i + 1) - p.getZ(i));
    _eb.set(p.getX(i + 2) - p.getX(i), p.getY(i + 2) - p.getY(i), p.getZ(i + 2) - p.getZ(i));
    faceN.crossVectors(_ea, _eb).normalize();
    fn(cen, c, i / 3, faceN);
    for (let k = 0; k < 3; k++) { col[(i + k) * 3] = c.r; col[(i + k) * 3 + 1] = c.g; col[(i + k) * 3 + 2] = c.b; }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}

export const vcMat = (opts: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.93, metalness: 0, ...opts });
export const flat = (color: THREE.ColorRepresentation, opts: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.9, metalness: 0, ...opts });

/** Rock palette. */
/** Rock palette: the level's rock (level 1: the orange sandstone). */
const P = LEVEL.palette;
export const RC = {
  light: new THREE.Color(P.light), mid: new THREE.Color(P.mid), dark: new THREE.Color(P.dark), deep: new THREE.Color(P.deep),
  dust: new THREE.Color(P.dust), streak: new THREE.Color(P.streak), crack: new THREE.Color(P.crack),
  lichen: new THREE.Color(P.lichen), speck: new THREE.Color(P.speck),
};

/** Rock "texture": mottled tones, water streaks, lichen, sun-bleached tops, dark undercuts and cracks. */
export function faceRockColor(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: THREE.Color, cracks = true) {
  const m = fbm(x * 0.3, y * 0.3, 71, 3);
  c.copy(RC.mid).lerp(m > 0 ? RC.light : RC.dark, Math.min(1, Math.abs(m) * 1.7));
  const fine = fbm(x * 2.6, y * 2.6, 13, 2);
  c.lerp(fine > 0 ? RC.light : RC.dark, Math.min(0.16, Math.abs(fine) * 0.35));
  const st = vnoise(x * 2.4, y * 0.11, 91);
  if (st > 0.35) c.lerp(RC.streak, Math.min(0.5, (st - 0.35) * 1.5));
  if (ny > 0.2) c.lerp(RC.dust, Math.min(0.55, (ny - 0.2) * 0.9));
  if (ny < -0.12) c.lerp(RC.deep, Math.min(0.6, (-ny - 0.12) * 1.1));
  const li = fbm(x * 1.1, y * 1.1, 55, 2);
  if (li > 0.28) c.lerp(RC.lichen, Math.min(0.42, (li - 0.28) * 1.8));
  const h = hash3(x, y, z, 17);
  if (h < (LEVEL.rock === 'granite' ? 0.06 : 0.01)) c.lerp(RC.speck, LEVEL.rock === 'granite' ? 0.5 : 0.4); // granite: pink feldspar specks
  c.offsetHSL(0, 0, (h - 0.5) * 0.025);
  if (cracks) for (const k of CRACKS) {
    if (y < k.y0 - 0.2 || y > k.y1 + 0.2) continue;
    const dx = Math.abs(x - crackX(k, y));
    if (dx < 0.17) c.lerp(RC.crack, 0.75 * (1 - dx / 0.17));
  }
  if (y < 0.8) c.lerp(RC.deep, 0.25 * (1 - Math.max(0, y) / 0.8));
  // levels 2-4: stretches too smooth to clip look polished (paler, plainer); blank jump bands are streaked dark
  if (cracks && LEVEL.smooth.length && LEVEL.smooth.some(([a, b]) => y > a && y < b)) c.lerp(RC.dust, 0.22);
  if (cracks && LEVEL.jumps.length && LEVEL.jumps.some(([a, b]) => y > a + 0.1 && y < b - 0.1)) c.lerp(RC.streak, 0.35);
  return c;
}

/** Rock colour for scenery pieces (uses the normal of the face being coloured). */
export function rockColor(cen: THREE.Vector3, c: THREE.Color, seed = 0, n: THREE.Vector3 = faceN) {
  faceRockColor(cen.x + seed * 7.31, cen.y + seed * 1.7, cen.z, n.x, n.y, n.z, c, false);
}
