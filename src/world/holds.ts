/**
 * Holds are natural rock features (jugs, edges, crimps, slopers, pockets, pinches),
 * plus invisible "flat" holds for ledges, the ground and the summit lip.
 * Each hold knows exactly where a hand (grip) and a foot (step) go on it.
 */
import * as THREE from 'three';
import { V, mulberry32, hash3 } from '../core/math';
import { SUMMIT, LEDGES } from '../config';
import { scene } from '../render/stage';
import { jitterGeo, faceColors, vcMat, flat, faceRockColor, RC } from '../render/materials';
import { CRACKS, crackX, surf, surfNormal, lipFrontZ } from './terrain';
import type { Hold, HoldType } from '../types';

/** How hard each hold is to hold (higher = drains grip faster) and how well it takes a foot (0..1). */
export const HOLD_TYPES: Record<HoldType, { hand: number; foot: number }> = {
  jug: { hand: 0.55, foot: 0.95 },
  edge: { hand: 1.0, foot: 0.75 },
  crimp: { hand: 1.7, foot: 0.55 },
  sloper: { hand: 1.25, foot: 0.45 },
  pocket: { hand: 1.15, foot: 0.45 },
  pinch: { hand: 1.05, foot: 0.6 },
  ledge: { hand: 0.3, foot: 1.0 },
  ground: { hand: 9, foot: 1.0 },
  top: { hand: 0.3, foot: 1.0 },
  smear: { hand: 9, foot: 0.35 },
};
export const FLAT_TYPES = new Set<HoldType>(['ledge', 'ground', 'top']);

export const holds: Hold[] = [];
export const holdMeshes: THREE.Mesh[] = [];
export const ledgeMeshes: THREE.Mesh[] = [];

const holdMat = vcMat();
const pocketMat = flat('#4a2010', { roughness: 1 });
const _hb = new THREE.Matrix4();

export function addHold(x: number, y: number, type: HoldType, zOverride?: number): Hold {
  const z = zOverride ?? surf(x, y);
  const id = holds.length;
  if (FLAT_TYPES.has(type)) {
    const h: Hold = {
      id, type, x, y, z, pos: V(x, y, z), n: V(0, 0, 1), up: V(0, 1, 0), side: V(1, 0, 0),
      grip: V(x, y + 0.045, z), step: V(x, y + 0.02, z),
    };
    holds.push(h);
    return h;
  }
  const n = surfNormal(x, y), up = V(0, 1, 0).addScaledVector(n, -n.y).normalize(), side = V().crossVectors(up, n).normalize();
  const r = mulberry32(5000 + id * 7), k = 0.85 + r() * 0.35;
  let g: THREE.BufferGeometry, off: number, grip: number[], step: number[], chalk: number[];
  if (type === 'sloper') {
    const ry = 0.12 * k, rz = 0.072 * k;
    g = new THREE.IcosahedronGeometry(0.16 * k, 1); g.scale(1.35, 0.75, 0.45);
    off = 0.01; grip = [0, ry * 0.75 + 0.047, rz * 0.55]; step = [0, ry * 0.9 + 0.02, rz * 0.4]; chalk = [0, ry * 0.95, 0];
  } else if (type === 'pocket') {
    g = new THREE.CylinderGeometry(0.075 * k, 0.05 * k, 0.06, 8); g.rotateX(Math.PI / 2);
    off = -0.02; grip = [0, 0, 0.065]; step = [0, -0.01, 0.06]; chalk = [0, 0.07 * k, 0.012];
  } else {
    const dims: Record<string, number[]> = { jug: [0.27 * k, 0.12 * k, 0.2 * k], edge: [0.24 * k, 0.06, 0.11], crimp: [0.16 * k, 0.035, 0.065], pinch: [0.075, 0.22 * k, 0.11] };
    const [w, hh, d] = dims[type];
    g = new THREE.DodecahedronGeometry(0.5, 0); g.scale(w, hh, d);
    g.rotateY(r() * 0.6 - 0.3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 0 && p.getZ(i) > 0) p.setZ(i, p.getZ(i) * 0.3); // flake: underside slopes back into the wall
    jitterGeo(g, Math.min(0.025, hh * 0.4), 300 + id);
    off = d * 0.15;
    if (type === 'pinch') { grip = [0, 0, d / 2 + 0.045]; step = [0, hh / 2 + 0.02, 0]; }
    else { grip = [0, hh / 2 + 0.047, d * 0.12]; step = [0, hh / 2 + 0.02, d * 0.2]; }
    chalk = [0, hh / 2 + 0.004, d * 0.05];
  }
  if (type !== 'pocket') {
    g = faceColors(g, (cen, c, _i, nn) => {
      faceRockColor(cen.x * 3 + x, cen.y * 3 + y, cen.z, nn.x, nn.y, nn.z, c, false);
      if (nn.y > 0.45) c.lerp(RC.dust, 0.4);
      if (nn.y < -0.4) c.lerp(RC.deep, 0.15);
    });
  } else g.scale(0.8 + r() * 0.5, 0.6 + r() * 0.4, 1);

  const m = new THREE.Mesh(g, type === 'pocket' ? pocketMat : holdMat);
  _hb.makeBasis(side, up, n); m.quaternion.setFromRotationMatrix(_hb);
  const pos = V(x, y, z), base = pos.clone().addScaledVector(n, off);
  m.position.copy(base);
  m.castShadow = type !== 'pocket'; m.receiveShadow = true;
  const toWorld = (a: number[]) => base.clone().addScaledVector(side, a[0]).addScaledVector(up, a[1]).addScaledVector(n, a[2]);
  const h: Hold = { id, type, x, y, z, pos, n, up, side, grip: toWorld(grip), step: toWorld(step), chalkAt: toWorld(chalk), mesh: m };
  m.userData.hold = h;
  scene.add(m); holdMeshes.push(m);
  holds.push(h);
  return h;
}

/** Build the route. Seeded, so the same rock every time. */
export function generateHolds() {
  const r = mulberry32(777);
  const near = (x: number, y: number, dmin: number) => holds.some(h => Math.hypot(h.x - x, h.y - y) < dmin);
  // edges along the cracks
  for (const c of CRACKS) for (let y = c.y0 + 0.2; y < c.y1; y += 0.45 + r() * 0.25) {
    if (LEDGES.some(L => Math.abs(y - L) < 0.3)) continue;
    const x = crackX(c, y) + (r() < 0.5 ? -1 : 1) * (0.11 + r() * 0.05);
    if (Math.abs(x) > 2.8 || near(x, y, 0.22)) continue;
    addHold(x, y, r() < 0.4 ? 'jug' : 'edge');
  }
  // scattered features, harder higher up, bigger holds on the steep section
  for (let y = 0.35; y < SUMMIT - 0.35; y += 0.29 + r() * 0.12) {
    if (LEDGES.some(L => Math.abs(y - L) < 0.28)) continue;
    const d = y / SUMMIT, steep = y > 10.2 && y < 14.8;
    for (let x = -2.45; x <= 2.46; x += 0.55) {
      if (r() > 0.56) continue;
      const hx = x + (r() - 0.5) * 0.36, hy = y + (r() - 0.5) * 0.14;
      if (near(hx, hy, 0.24)) continue;
      const t = r();
      const P: [HoldType, number][] = [['jug', 0.3 - 0.14 * d + (steep ? 0.2 : 0)], ['edge', 0.22], ['crimp', 0.08 + 0.14 * d], ['sloper', 0.14], ['pocket', 0.06], ['pinch', 1]];
      let acc = 0, type: HoldType = 'pinch';
      for (const [kk, p] of P) { acc += p; if (t < acc) { type = kk; break; } }
      addHold(hx, hy, type);
    }
  }
  // ledges (checkpoints): rough shelves of rock you can stand on
  for (const L of LEDGES) {
    for (let x = -2.8; x <= 2.81; x += 0.62) {
      let g: THREE.BufferGeometry = new THREE.BoxGeometry(0.78, 0.2, 0.5, 2, 1, 2);
      jitterGeo(g, 0.06, 90 + x * 10 + L);
      g = faceColors(g, (cen, c, _i, nn) => { faceRockColor(cen.x * 2 + x, cen.y + L, cen.z, nn.x, nn.y, nn.z, c, false); if (nn.y > 0.5) c.lerp(RC.dust, 0.3); });
      const m = new THREE.Mesh(g, vcMat());
      let zb = -99;
      for (const dx of [-0.39, 0, 0.39]) for (const dy of [-0.1, 0, 0.1]) zb = Math.max(zb, surf(x + dx, L + dy));
      m.position.set(x, L - 0.02, zb + 0.1);
      m.rotation.set(0, 0, (hash3(x, L, 0, 4) - 0.5) * 0.06);
      m.castShadow = true; m.receiveShadow = true;
      m.userData.ledgeY = L + 0.08;
      scene.add(m); ledgeMeshes.push(m);
    }
    for (let x = -2.7; x <= 2.71; x += 0.25) {
      let zb = -99;
      for (const dx of [-0.15, 0, 0.15]) for (const dy of [0, 0.15, 0.3]) zb = Math.max(zb, surf(x + dx, L + dy));
      addHold(x, L + 0.08, 'ledge', zb + 0.17);
    }
  }
  for (let x = -3; x <= 3.01; x += 0.25) addHold(x, 0.02, 'ground', surf(x, 0) + 0.32);
  for (let x = -2.7; x <= 2.71; x += 0.3) addHold(x, SUMMIT + 0.1, 'top', lipFrontZ(x) - 0.12);
}

/** A temporary "hold" for a foot smeared on bare rock. */
export function makeSmear(p: THREE.Vector3): Hold {
  const x = p.x, y = p.y, z = surf(x, y);
  return { type: 'smear', id: -1, x, y, z, pos: V(x, y, z), n: surfNormal(x, y), up: V(0, 1, 0), side: V(1, 0, 0), grip: V(x, y, z), step: V(x, y + 0.02, z) };
}

export function nearestHold(type: HoldType, x: number, y?: number | null) {
  let best: Hold | null = null, bd = 1e9;
  for (const h of holds) if (h.type === type && (y == null || Math.abs(h.y - y) < 0.3)) {
    const d = Math.abs(h.x - x);
    if (d < bd) { bd = d; best = h; }
  }
  return best;
}

export function nearestOf(type: HoldType, p: THREE.Vector3, maxD: number) {
  let best: Hold | null = null, bd = maxD;
  for (const h of holds) if (h.type === type) { const d = h.pos.distanceTo(p); if (d < bd) { bd = d; best = h; } }
  return best;
}

/* ---- chalk marks left on holds you've grabbed ---- */
const chalkMat = new THREE.MeshStandardMaterial({ color: '#f4efe6', transparent: true, opacity: 0.6, roughness: 1, flatShading: true });
const chalkGeo = new THREE.DodecahedronGeometry(0.05, 0);
const chalkMarks: THREE.Mesh[] = [];
export function addChalkMark(h: Hold) {
  if (!h.mesh || !h.chalkAt) return;
  h.chalked = true;
  const m = new THREE.Mesh(chalkGeo, chalkMat);
  m.scale.set(1.3, 0.22, 0.9); m.position.copy(h.chalkAt); m.quaternion.copy(h.mesh.quaternion);
  scene.add(m); chalkMarks.push(m);
}
export function clearChalkMarks() {
  for (const m of chalkMarks) scene.remove(m);
  chalkMarks.length = 0;
  for (const h of holds) h.chalked = false;
}
