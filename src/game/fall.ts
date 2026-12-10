/** Falling: the climber becomes a verlet ragdoll, the rope catches at the last clipped bolt, then respawn. */
import * as THREE from 'three';
import { V, lerp } from '../core/math';
import { LEDGES, FALL_TIME } from '../config';
import { surf } from '../world/terrain';
import { bolts, setClipped, highestClippedBolt } from '../world/bolts';
import { limbs, body, LIMB_IDS, pose, POSE_KEYS } from '../climber/body';
import type { PoseKey } from '../climber/body';
import { game } from './state';
import { select, findStanceNear, standOn } from './rules';
import { routeStart } from '../world/route';
import { toast, setFade } from '../ui/hud';
import type { Bolt } from '../types';

interface Ragdoll {
  p: Record<PoseKey, THREE.Vector3>;
  q: Record<PoseKey, THREE.Vector3>;
  links: [PoseKey, PoseKey, number][];
  bolt: Bolt | null;
  len: number;
  maxLen: number;
}

export const fall = { rag: null as Ragdoll | null, t: 0 };

const RAG_LINKS: [PoseKey, PoseKey][] = [
  ['head', 'chest'], ['chest', 'pelvis'], ['lSh', 'rSh'], ['lSh', 'chest'], ['rSh', 'chest'], ['lSh', 'pelvis'], ['rSh', 'pelvis'],
  ['lHip', 'rHip'], ['lHip', 'pelvis'], ['rHip', 'pelvis'], ['lHip', 'chest'], ['rHip', 'chest'],
  ['lSh', 'lEl'], ['lEl', 'lHa'], ['rSh', 'rEl'], ['rEl', 'rHa'], ['lHip', 'lKn'], ['lKn', 'lFt'], ['rHip', 'rKn'], ['rKn', 'rFt'],
  ['head', 'lSh'], ['head', 'rSh'], ['lSh', 'rHip'], ['rSh', 'lHip'],
];

export function startFall(reason?: string) {
  game.state = 'falling'; game.falls++; fall.t = 0;
  select(null);
  toast(reason || 'Falling!', 'bad');
  const p = {} as Ragdoll['p'], q = {} as Ragdoll['q'];
  for (const k of POSE_KEYS) {
    p[k] = pose[k].clone();
    q[k] = pose[k].clone().add(V((Math.random() - 0.5) * 0.006, 0.004, -0.014)); // small push away from the wall
  }
  const bolt = highestClippedBolt();
  const len = bolt ? p.pelvis.distanceTo(bolt.ropePt) + 0.6 : 0; // rope out + slack
  fall.rag = { p, q, links: RAG_LINKS.map(([a, b]) => [a, b, p[a].distanceTo(p[b])] as [PoseKey, PoseKey, number]), bolt, len, maxLen: len + 0.45 };
  for (const id of LIMB_IDS) { limbs[id].hold = null; limbs[id].anim = null; limbs[id].holdPos = null; }
}

const _d = V();
function stepRagdoll(rag: Ragdoll, dt: number) {
  const g = 9.8 * dt * dt;
  for (const k of POSE_KEYS) {
    const p = rag.p[k], q = rag.q[k];
    const vx = (p.x - q.x) * 0.995, vy = (p.y - q.y) * 0.995, vz = (p.z - q.z) * 0.995;
    q.copy(p); p.x += vx; p.y += vy - g; p.z += vz;
  }
  for (let it = 0; it < 10; it++) {
    for (const [a, b, r] of rag.links) {
      const pa = rag.p[a], pb = rag.p[b];
      const d = _d.subVectors(pb, pa), len = d.length() || 1e-6, k = ((len - r) / len) * 0.5;
      pa.addScaledVector(d, k); pb.addScaledVector(d, -k);
    }
    if (rag.bolt) {
      const pel = rag.p.pelvis, d = _d.subVectors(pel, rag.bolt.ropePt), len = d.length();
      if (len > rag.len) { pel.copy(rag.bolt.ropePt).addScaledVector(d, rag.len / len); rag.len = Math.min(rag.maxLen, rag.len + 0.0015); } // dynamic rope stretch
    }
    for (const k of POSE_KEYS) {
      const p = rag.p[k], q = rag.q[k];
      if (p.y < 0.05) { p.y = 0.05; q.x = lerp(q.x, p.x, 0.6); q.z = lerp(q.z, p.z, 0.6); }
      for (const L of LEDGES) { // land on ledges
        const top = L + 0.1;
        if (p.y < top && q.y >= top - 0.02 && Math.abs(p.x) < 3.1 && p.z < surf(p.x, L) + 0.42) { p.y = top; q.x = lerp(q.x, p.x, 0.6); q.z = lerp(q.z, p.z, 0.6); }
      }
      const zmin = surf(p.x, p.y) + 0.07;
      if (p.z < zmin) { p.z = zmin; q.x = lerp(q.x, p.x, 0.3); q.y = lerp(q.y, p.y, 0.15); }
    }
  }
}

export function updateFall(dt: number) {
  const rag = fall.rag;
  if (!rag) return;
  fall.t += dt;
  const steps = Math.max(1, Math.round(dt / (1 / 120)));
  for (let i = 0; i < steps; i++) stepRagdoll(rag, dt / steps);
  for (const k of POSE_KEYS) pose[k].copy(rag.p[k]);
  if (fall.t > FALL_TIME - 0.5 && fall.t - dt <= FALL_TIME - 0.5) setFade(0.85);
  if (fall.t > FALL_TIME) respawn();
}

/** Hang just below the bolt that caught you, else the last ledge, else the ground. */
function respawn() {
  let ok = false;
  const b = fall.rag && fall.rag.bolt;
  if (b) ok = findStanceNear(b.y - 0.45, b.x);
  if (!ok && game.checkpoint != null) { standOn('ledge', game.checkpoint); ok = true; }
  if (!ok) standOn('ground', undefined, routeStart.x);
  const limitY = b && ok ? b.y + 0.01 : body.P.y + 0.15;
  for (const bb of bolts) if (bb.clipped && bb.y > limitY) setClipped(bb, false);
  fall.rag = null;
  game.state = 'climb';
  game.pumpWarned = false;
  setTimeout(() => setFade(0), 60);
  toast('Back on the rock', 'good');
}
