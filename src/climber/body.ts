/**
 * Climber body mechanics: limbs, reach, where the pelvis sits, and 2-bone IK for arms and legs.
 * Everything visual lives in model.ts; this file is pure positions.
 */
import * as THREE from 'three';
import { V, clamp } from '../core/math';
import { CL, ARM, LEG } from '../config';
import { surf, bodyZ, clearOfRock } from '../world/terrain';
import { FLAT_TYPES } from '../world/holds';
import type { Contacts, Hold, Limb, LimbId } from '../types';

export const LIMB_IDS: LimbId[] = ['lh', 'rh', 'lf', 'rf'];
const mkLimb = (id: LimbId, hand: boolean, side: -1 | 1, name: string): Limb =>
  ({ id, hand, side, L: hand ? ARM : LEG, name, hold: null, holdPos: null, eff: V(), anim: null, grip: 100 });
export const limbs: Record<LimbId, Limb> = {
  lh: mkLimb('lh', true, -1, 'Left hand'),
  rh: mkLimb('rh', true, 1, 'Right hand'),
  lf: mkLimb('lf', false, -1, 'Left foot'),
  rf: mkLimb('rf', false, 1, 'Right foot'),
};

/** P = pelvis position; target = where the solver wants it; sway = off-balance wobble amplitude. */
export const body = { P: V(0, 0.9, 0.4), target: V(), sway: 0 };

export interface Frame { chest: THREE.Vector3; up: THREE.Vector3; side: THREE.Vector3; lSh: THREE.Vector3; rSh: THREE.Vector3; lHip: THREE.Vector3; rHip: THREE.Vector3 }
export function makeFrame(): Frame { return { chest: V(), up: V(), side: V(), lSh: V(), rSh: V(), lHip: V(), rHip: V() }; }
const SF = makeFrame();
export const BF = makeFrame();

/** Shoulders and hips for a pelvis position. The chest leans towards the hands and stays clear of the rock. */
export function bodyFrame(P: THREE.Vector3, contacts: Contacts | null, out: Frame, free = false) {
  let hx = 0, n = 0;
  if (contacts) for (const k of ['lh', 'rh'] as LimbId[]) if (contacts[k]) { hx += contacts[k]!.x; n++; }
  const lx = n ? clamp((hx / n - P.x) * 0.25, -0.12, 0.12) : 0;
  const cy = P.y + CL.SPINE;
  const cz = free ? P.z - 0.02
    : Math.max(P.z - 0.03, Math.max(surf(P.x + lx, cy), surf(P.x + lx - 0.18, cy), surf(P.x + lx + 0.18, cy), surf(P.x + lx, cy + 0.25)) + 0.27);
  out.chest.set(P.x + lx, cy, cz);
  out.up.subVectors(out.chest, P).normalize();
  out.side.set(1, 0, 0).addScaledVector(out.up, -out.up.x).normalize();
  out.lSh.copy(out.chest).addScaledVector(out.side, -CL.SHW).addScaledVector(out.up, -0.03);
  out.rSh.copy(out.chest).addScaledVector(out.side, CL.SHW).addScaledVector(out.up, -0.03);
  out.lHip.copy(P).addScaledVector(out.side, -CL.HIPW).addScaledVector(out.up, -0.03);
  out.rHip.copy(P).addScaledVector(out.side, CL.HIPW).addScaledVector(out.up, -0.03);
  return out;
}
export const rootOf = (id: LimbId, F: Frame) => (id === 'lh' ? F.lSh : id === 'rh' ? F.rSh : id === 'lf' ? F.lHip : F.rHip);

/** Comfortable pelvis height: arms nearly straight, legs slightly bent. */
function desiredPelvis(c: Contacts) {
  const H = (['lh', 'rh'] as LimbId[]).filter(k => c[k]).map(k => c[k]!);
  const Fe = (['lf', 'rf'] as LimbId[]).filter(k => c[k]).map(k => c[k]!);
  const all = H.concat(Fe);
  if (!all.length) return null;
  const avg = (a: THREE.Vector3[]) => a.reduce((s, v) => s + v.y, 0) / a.length;
  const x = all.reduce((s, v) => s + v.x, 0) / all.length;
  let y: number;
  if (H.length && Fe.length) y = 0.35 * (avg(H) - 0.98) + 0.65 * (avg(Fe) + 0.8);
  else if (H.length) y = avg(H) - 1.05;
  else y = avg(Fe) + 0.82;
  return { x, y };
}

/**
 * Position-based solve: where can the pelvis be so every attached limb is within reach?
 * ok = false means the set of contacts is impossible (a hold is out of reach).
 */
export function solveBody(contacts: Contacts, start: THREE.Vector3) {
  const P = start.clone();
  const des = desiredPelvis(contacts);
  if (!des) return { P, ok: false };
  for (let it = 0; it < 36; it++) {
    P.x += (des.x - P.x) * 0.2; P.y += (des.y - P.y) * 0.2;
    P.z = bodyZ(P.x, P.y);
    for (const id of LIMB_IDS) {
      const c = contacts[id]; if (!c) continue;
      bodyFrame(P, contacts, SF);
      const J = rootOf(id, SF);
      const dx = c.x - J.x, dy = c.y - J.y, dz = c.z - J.z, d = Math.hypot(dx, dy, dz), m = limbs[id].L * 0.97;
      if (d > m) { const k = (d - m) / d; P.x += dx * k; P.y += dy * k; }
    }
    for (const id of ['lf', 'rf'] as LimbId[]) if (contacts[id] && contacts[id]!.y > P.y + 0.3) P.y = contacts[id]!.y - 0.3; // high-step limit
    if (P.y < 0.62) P.y = 0.62;
    P.z = bodyZ(P.x, P.y);
  }
  bodyFrame(P, contacts, SF);
  let ok = true;
  for (const id of LIMB_IDS) { const c = contacts[id]; if (c && c.distanceTo(rootOf(id, SF)) > limbs[id].L * 0.97 + 0.04) ok = false; }
  for (const id of ['lf', 'rf'] as LimbId[]) if (contacts[id] && contacts[id]!.y > P.y + 0.34) ok = false;
  return { P, ok };
}

/** Where a hand/foot actually goes on a hold: on top of it, never inside the rock. */
export function contactPos(h: Hold, id: LimbId) {
  const l = limbs[id];
  const p = (l.hand ? h.grip : h.step).clone();
  // left limb on the left of the hold, right on the right; long bars/rails leave room for both
  if (h.mesh) p.addScaledVector(h.side, l.side * (h.halfLen ? Math.min(h.halfLen, 0.1) : l.hand ? 0.03 : 0.025));
  if (!FLAT_TYPES.has(h.type)) clearOfRock(p, l.hand ? 0.05 : 0.056);
  return p;
}

/** Contact points of all limbs (moving limbs count at their destination). */
export function currentContacts(exclude?: LimbId): Contacts {
  const c: Contacts = {};
  for (const id of LIMB_IDS) {
    const l = limbs[id];
    c[id] = id === exclude ? null : l.anim ? l.anim.toPos : l.hold ? l.holdPos : null;
  }
  return c;
}

/* ---- pose: joint positions the model is drawn from (also the ragdoll's particles) ---- */
export const POSE_KEYS = ['head', 'chest', 'pelvis', 'lSh', 'rSh', 'lEl', 'rEl', 'lHa', 'rHa', 'lHip', 'rHip', 'lKn', 'rKn', 'lFt', 'rFt'] as const;
export type PoseKey = typeof POSE_KEYS[number];
export type Pose = Record<PoseKey, THREE.Vector3>;
export const pose = {} as Pose;
for (const k of POSE_KEYS) pose[k] = V();

const _d = V(), _pp = V(), _pole = V(), _o = V();
/** Analytic 2-bone IK: joint (elbow/knee) bends towards `pole`. */
export function ik(root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, outJoint: THREE.Vector3, outEnd: THREE.Vector3) {
  const d = _d.subVectors(target, root);
  let len = d.length();
  if (len < 1e-5) { d.set(0, -1, 0); len = 1e-5; }
  d.multiplyScalar(1 / len);
  len = Math.min(len, l1 + l2 - 1e-3);
  len = Math.max(len, Math.abs(l1 - l2) + 0.02);
  outEnd.copy(root).addScaledVector(d, len);
  const a = (l1 * l1 + len * len - l2 * l2) / (2 * len), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const pp = _pp.copy(pole).addScaledVector(d, -pole.dot(d));
  if (pp.lengthSq() < 1e-6) pp.set(0, 0, 1);
  pp.normalize();
  outJoint.copy(root).addScaledVector(d, a).addScaledVector(pp, h);
}

export function buildClimbPose(P: THREE.Vector3, contacts: Contacts | null, free = false) {
  const F = bodyFrame(P, contacts, BF, free);
  pose.pelvis.copy(P); pose.chest.copy(F.chest);
  pose.head.copy(F.chest).addScaledVector(F.up, 0.25);
  pose.lSh.copy(F.lSh); pose.rSh.copy(F.rSh); pose.lHip.copy(F.lHip); pose.rHip.copy(F.rHip);
  const s = F.side;
  // elbows: out, down and away from the wall. knees: out and away from the wall.
  _pole.copy(s).multiplyScalar(-0.7).add(_o.set(0, -0.6, 0.5)); ik(F.lSh, limbs.lh.eff, CL.UA, CL.FA, _pole, pose.lEl, pose.lHa);
  _pole.copy(s).multiplyScalar(0.7).add(_o.set(0, -0.6, 0.5)); ik(F.rSh, limbs.rh.eff, CL.UA, CL.FA, _pole, pose.rEl, pose.rHa);
  _pole.copy(s).multiplyScalar(-0.9).add(_o.set(0, 0.1, 0.8)); ik(F.lHip, limbs.lf.eff, CL.TH, CL.SH, _pole, pose.lKn, pose.lFt);
  _pole.copy(s).multiplyScalar(0.9).add(_o.set(0, 0.1, 0.8)); ik(F.rHip, limbs.rf.eff, CL.TH, CL.SH, _pole, pose.rKn, pose.rFt);
  if (!free) for (const j of [pose.lEl, pose.rEl, pose.lKn, pose.rKn]) clearOfRock(j, 0.07);
}
