/**
 * Holds are natural rock features. Each shape has one "use" (which limbs it takes), so the rock can be read:
 *   Anything with a flat top a foot can stand on, a hand can grab too: chunky jugs, edges and flat chips: one hand or
 *   one foot (either) · long bars, low rails and big horns: any two limbs (shared).
 *   Hand-only holds have no top to stand on, and look it: crimps are thin flakes whose top slopes down, slopers are
 *   rounded bulges sloping down, pinches are upright fins, pockets are finger holes.
 * Plus invisible "flat" holds for ledges (shared), the ground (match-feet) and the summit lip (match-hands).
 * Each hold knows exactly where a hand (grip) and a foot (step) go on it. The route itself is built in world/route.ts.
 */
import * as THREE from 'three';
import { V, mulberry32 } from '../core/math';
import { scene } from '../render/stage';
import { jitterGeo, faceColors, vcMat, flat, faceRockColor, RC } from '../render/materials';
import { surf, surfNormal } from './terrain';
import type { Hold, HoldType, HoldUse } from '../types';

/** How hard each hold is to hold (higher = drains grip faster) and how well it takes a foot (0..1). */
export const HOLD_TYPES: Record<HoldType, { hand: number; foot: number }> = {
  jug: { hand: 0.55, foot: 0.95 },
  edge: { hand: 1.0, foot: 0.75 },
  bar: { hand: 0.5, foot: 0.9 },
  crimp: { hand: 1.7, foot: 0.55 },
  sloper: { hand: 1.25, foot: 0.45 },
  pocket: { hand: 1.15, foot: 0.45 },
  pinch: { hand: 1.05, foot: 0.6 },
  chip: { hand: 1.5, foot: 0.75 },
  rail: { hand: 0.8, foot: 1.0 },
  horn: { hand: 0.75, foot: 0.9 },
  ledge: { hand: 0.3, foot: 1.0 },
  ground: { hand: 9, foot: 1.0 },
  top: { hand: 0.3, foot: 1.0 },
};
/** The one use of each shape. */
export const USE_OF: Record<HoldType, HoldUse> = {
  jug: 'either', edge: 'either', chip: 'either', bar: 'shared', rail: 'shared', horn: 'shared',
  crimp: 'hand', sloper: 'hand', pocket: 'hand', pinch: 'hand', ledge: 'shared', ground: 'match-feet', top: 'match-hands',
};
export const FLAT_TYPES = new Set<HoldType>(['ledge', 'ground', 'top']);
/** Hands can hold everything except the ground; feet can't use hand-only holds or the summit lip. */
export const handsCan = (h: Hold) => h.use !== 'match-feet';
export const feetCan = (h: Hold) => h.use !== 'hand' && h.use !== 'match-hands';

export const holds: Hold[] = [];
export const holdMeshes: THREE.Mesh[] = [];
export const ledgeMeshes: THREE.Mesh[] = [];

const holdMat = vcMat();
const pocketMat = flat('#4a2010', { roughness: 1 });
const _hb = new THREE.Matrix4();
/** How far hand-only crimps and slopers tip their top down towards you (radians), so they don't look like a step. */
const SLOPE_DOWN = 0.75;

export function addHold(x: number, y: number, type: HoldType, zOverride?: number): Hold {
  const z = zOverride ?? surf(x, y);
  const id = holds.length, use = USE_OF[type];
  if (FLAT_TYPES.has(type)) {
    const h: Hold = {
      id, type, use, halfLen: 0, x, y, z, pos: V(x, y, z), n: V(0, 0, 1), up: V(0, 1, 0), side: V(1, 0, 0),
      grip: V(x, y + 0.045, z), step: V(x, y + 0.02, z),
    };
    holds.push(h);
    return h;
  }
  const n = surfNormal(x, y), up = V(0, 1, 0).addScaledVector(n, -n.y).normalize(), side = V().crossVectors(up, n).normalize();
  const r = mulberry32(5000 + id * 7), k = 0.85 + r() * 0.35;
  let g: THREE.BufferGeometry, off: number, grip: number[], step: number[], chalk: number[], halfLen = 0;
  if (type === 'sloper') {
    // hands only: a rounded bulge whose top rolls down towards you (nothing flat for a foot)
    const ry = 0.12 * k, rz = 0.072 * k;
    g = new THREE.IcosahedronGeometry(0.16 * k, 1); g.scale(1.35, 0.75, 0.55); g.rotateX(SLOPE_DOWN);
    off = 0.01; grip = [0, ry * 0.7 + 0.047, rz * 0.75]; step = [0, ry * 0.9 + 0.02, rz * 0.4]; chalk = [0, ry * 0.85, rz * 0.4];
  } else if (type === 'pocket') {
    g = new THREE.CylinderGeometry(0.075 * k, 0.05 * k, 0.06, 8); g.rotateX(Math.PI / 2);
    off = -0.02; grip = [0, 0, 0.065]; step = [0, -0.01, 0.06]; chalk = [0, 0.07 * k, 0.012];
  } else if (type === 'bar') {
    // shared: a long horizontal bar of rock, room for two limbs (both hands, both feet, or a hand and a foot)
    const L = 0.42 + r() * 0.08, rad = 0.05;
    g = new THREE.CylinderGeometry(rad, rad * 1.1, L, 6, 2); g.rotateZ(Math.PI / 2); g.scale(1, 1, 1.25);
    jitterGeo(g, 0.012, 300 + id);
    halfLen = L / 2 - 0.06; off = rad * 0.7;
    grip = [0, rad + 0.047, rad * 0.3]; step = [0, rad + 0.02, rad * 0.4]; chalk = [0, rad, 0];
  } else if (type === 'chip' || type === 'rail') {
    // flat, wide and thin. Chips are small plates (one hand or foot), rails are long strips (two limbs).
    const w = type === 'rail' ? 0.5 + r() * 0.08 : 0.2 * k, d = type === 'rail' ? 0.13 : 0.12;
    g = new THREE.CylinderGeometry(0.5, 0.56, 1, type === 'rail' ? 8 : 6, 1); g.scale(w, 0.032, d * 1.4);
    jitterGeo(g, 0.008, 300 + id);
    if (type === 'rail') halfLen = w / 2 - 0.08;
    off = d * 0.25; grip = [0, 0.016 + 0.047, d * 0.2]; step = [0, 0.016 + 0.02, d * 0.25]; chalk = [0, 0.016, 0];
  } else if (type === 'crimp' || type === 'pinch') {
    // hands only: a crimp is a thin, sharp flake tipped down towards you (fingertips hook its lip, a foot would
    // slide off); a pinch is a narrow upright fin with a sharp top (squeeze it from the sides, nothing to stand on)
    const [w, hh, d] = type === 'crimp' ? [0.18 * k, 0.05, 0.1] : [0.07, 0.24 * k, 0.1];
    g = new THREE.OctahedronGeometry(0.5, 0); g.scale(w, hh, d);
    if (type === 'crimp') g.rotateX(SLOPE_DOWN);
    g.rotateY(r() * 0.5 - 0.25);
    off = d * 0.2;
    if (type === 'pinch') { grip = [0, 0, d / 2 + 0.045]; step = [0, hh / 2 + 0.02, 0]; chalk = [0, hh / 2, d * 0.05]; }
    else {
      const c = Math.cos(SLOPE_DOWN), s = Math.sin(SLOPE_DOWN); // the top ridge, after tipping down
      grip = [0, (hh / 2) * c + 0.047, (hh / 2) * s + d * 0.15]; step = [0, hh / 2 + 0.02, d * 0.2]; chalk = [0, (hh / 2) * c, (hh / 2) * s];
    }
  } else if (type === 'horn') {
    // shared crux: a big horn sticking up and out, room for a hand and a foot
    g = new THREE.ConeGeometry(0.1 * k, 0.24 * k, 5, 1); g.rotateX(-0.55); g.translate(0, 0.04, 0.05);
    jitterGeo(g, 0.015, 300 + id);
    off = 0.04; grip = [0, 0.15 * k + 0.04, 0.08]; step = [0, 0.15 * k + 0.02, 0.06]; chalk = [0, 0.15 * k, 0.06];
  } else {
    // either: chunky jugs and edges
    const dims: Record<string, number[]> = { jug: [0.27 * k, 0.12 * k, 0.2 * k], edge: [0.24 * k, 0.06, 0.11] };
    const [w, hh, d] = dims[type];
    g = new THREE.DodecahedronGeometry(0.5, 0); g.scale(w, hh, d);
    g.rotateY(r() * 0.6 - 0.3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < 0 && p.getZ(i) > 0) p.setZ(i, p.getZ(i) * 0.3); // flake: underside slopes back into the wall
    jitterGeo(g, Math.min(0.025, hh * 0.4), 300 + id);
    off = d * 0.15;
    grip = [0, hh / 2 + 0.047, d * 0.12]; step = [0, hh / 2 + 0.02, d * 0.2];
    chalk = [0, hh / 2 + 0.004, d * 0.05];
  }
  if (type !== 'pocket') {
    g = faceColors(g, (cen, c, _i, nn) => {
      faceRockColor(cen.x * 3 + x, cen.y * 3 + y, cen.z, nn.x, nn.y, nn.z, c, false);
      // pale dusty tops mean "you can stand here"; hand-only holds never get them and stay darker, rounder or sharper
      if (use === 'hand') c.lerp(RC.deep, 0.7);
      else if (nn.y > 0.45) c.lerp(RC.dust, 0.4);
      if (nn.y < -0.4) c.lerp(RC.deep, 0.15);
    });
  } else g.scale(0.8 + r() * 0.5, 0.6 + r() * 0.4, 1);

  const m = new THREE.Mesh(g, type === 'pocket' ? pocketMat : holdMat);
  _hb.makeBasis(side, up, n); m.quaternion.setFromRotationMatrix(_hb);
  const pos = V(x, y, z), base = pos.clone().addScaledVector(n, off);
  m.position.copy(base);
  m.castShadow = type !== 'pocket'; m.receiveShadow = true;
  const toWorld = (a: number[]) => base.clone().addScaledVector(side, a[0]).addScaledVector(up, a[1]).addScaledVector(n, a[2]);
  const h: Hold = { id, type, use, halfLen, x, y, z, pos, n, up, side, grip: toWorld(grip), step: toWorld(step), chalkAt: toWorld(chalk), mesh: m };
  m.userData.hold = h;
  scene.add(m); holdMeshes.push(m);
  holds.push(h);
  return h;
}

/** Undo the most recent addHold() (route validation tries helper spots). */
export function removeLastHold() {
  const h = holds.pop();
  if (h?.mesh) { scene.remove(h.mesh); holdMeshes.pop(); h.mesh.geometry.dispose(); }
}

/** Distance from p to a hold (to the closest point along its length for bars and rails). */
const _hp = new THREE.Vector3();
export function holdDist(h: Hold, p: THREE.Vector3) {
  if (!h.halfLen) return h.pos.distanceTo(p);
  const t = Math.max(-h.halfLen, Math.min(h.halfLen, _hp.subVectors(p, h.pos).dot(h.side)));
  return _hp.copy(h.pos).addScaledVector(h.side, t).distanceTo(p);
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
