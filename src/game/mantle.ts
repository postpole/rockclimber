/**
 * Mantling onto a ledge: once both hands hold the same ledge from below, the climber pulls up automatically,
 * presses over the shelf, steps a foot up, then the other, and stands up. Ends standing on the ledge (checkpoint).
 *
 * Phases (k = 0..1):  0–0.4 pull up (hips to just below the shelf, out in front of it)
 *                     0.4–0.65 press out, left foot up onto the shelf (via a point above its front edge)
 *                     0.65–1 stand up onto the ledge, right foot follows, hands come off
 */
import * as THREE from 'three';
import { V, clamp, lerp, ease, smooth } from '../core/math';
import { GRIP, MANTLE, WALK } from '../config';
import { clearOfRock } from '../world/terrain';
import { nearestHold } from '../world/holds';
import { limbs, body, LIMB_IDS, BF, bodyFrame, rootOf, buildClimbPose, solveBody, contactPos, pose } from '../climber/body';
import { game } from './state';
import { select, setStance } from './rules';
import { toast, toastAll } from '../ui/hud';
import type { Hold, LimbId } from '../types';

const M = {
  t: 0, y: 0, front: 0,
  start: V(), low: V(), press: V(), end: V(),
  lf: null as Hold | null, rf: null as Hold | null,
  lfAt: V(), rfAt: V(), lfOver: V(), rfOver: V(),
};
const _P = V(), _tg = V(), _o = V();

export function startMantle(ledgeY: number) {
  game.state = 'mantle'; M.t = 0; M.y = ledgeY;
  select(null);
  const hx = (limbs.lh.hold!.x + limbs.rh.hold!.x) / 2;
  M.lf = nearestHold('ledge', hx - WALK.stance, ledgeY)!; M.rf = nearestHold('ledge', hx + WALK.stance, ledgeY)!;
  M.lfAt.copy(contactPos(M.lf, 'lf')); M.rfAt.copy(contactPos(M.rf, 'rf'));
  // the shelf's front edge is about 0.18 m in front of its hold points
  M.front = Math.max(limbs.lh.hold!.z, limbs.rh.hold!.z) + 0.18;
  M.lfOver.copy(M.lfAt).add(_o.set(0, 0.18, 0.32)); M.rfOver.copy(M.rfAt).add(_o.set(0, 0.18, 0.32));
  const x = (M.lf.x + M.rf.x) / 2, zOut = Math.max(body.P.z, M.front + 0.25);
  M.start.copy(body.P);
  M.low.set(lerp(body.P.x, x, 0.5), ledgeY - 0.1, zOut);
  M.press.set(x, ledgeY + 0.15, M.front + 0.22);
  M.end.copy(solveBody({ lh: null, rh: null, lf: M.lfAt, rf: M.rfAt }, V(x, ledgeY + 0.85, M.lf.z + 0.4)).P);
  toastAll('Mantling onto the ledge', 'good');
}

/** Foot hanging below the hip, kept in front of the shelf. */
function dangle(id: LimbId, out: THREE.Vector3) {
  const l = limbs[id];
  out.copy(rootOf(id, BF)).add(_o.set(l.side * 0.08, -0.8, 0.12));
  if (out.y < M.y + 0.1) out.z = Math.max(out.z, M.front + 0.12);
  return out;
}
/** Foot path: hang, then up over the shelf's front edge, then onto its hold. */
function footTarget(id: LimbId, k: number, k0: number, out: THREE.Vector3) {
  const over = id === 'lf' ? M.lfOver : M.rfOver, at = id === 'lf' ? M.lfAt : M.rfAt;
  if (k < k0) return dangle(id, out);
  if (k < k0 + 0.12) return out.copy(over);
  return out.copy(at);
}

export function updateMantle(dt: number, t: number) {
  M.t += dt;
  if (game.clipCooldown > 0) game.clipCooldown = Math.max(0, game.clipCooldown - dt);
  const k = clamp(M.t / MANTLE.dur, 0, 1);
  const P = _P;
  if (k < 0.4) P.lerpVectors(M.start, M.low, ease(k / 0.4));
  else if (k < 0.65) P.lerpVectors(M.low, M.press, ease((k - 0.4) / 0.25));
  else P.lerpVectors(M.press, M.end, ease((k - 0.65) / 0.35));
  body.P.copy(P);
  bodyFrame(P, null, BF, true);

  for (const id of LIMB_IDS) {
    const l = limbs[id];
    let tg: THREE.Vector3, rate = 12;
    if (l.hand) {
      // hands stay on the shelf until standing, then come off to the sides
      tg = k < 0.8 ? l.holdPos! : _tg.copy(rootOf(id, BF)).add(_o.set(l.side * 0.12, -0.5, 0.2));
      rate = k < 0.8 ? 30 : 6;
    } else tg = footTarget(id, k, id === 'lf' ? 0.4 : 0.66, _tg);
    l.eff.lerp(tg, 1 - Math.exp(-dt * rate));
    if (!l.hand && l.eff.y < M.y + 0.05) l.eff.z = Math.max(l.eff.z, M.front + 0.08 * smooth(0, 1, 1 - k)); // never through the shelf
  }
  buildClimbPose(P, null, true);
  for (const j of [pose.lEl, pose.rEl, pose.lKn, pose.rKn]) clearOfRock(j, 0.07);

  if (M.t >= MANTLE.dur + 0.15) finish(t);
}

function finish(_t: number) {
  const grips = [limbs.lh.grip, limbs.rh.grip];
  setStance({ lf: M.lf!, rf: M.rf! }, M.end);
  limbs.lh.grip = grips[0]; limbs.rh.grip = grips[1]; // a mantle isn't a free rest
  game.state = 'climb';
  if (game.checkpoint !== M.y) {
    game.checkpoint = M.y; game.checkpointX = (M.lf!.x + M.rf!.x) / 2; game.chalk = GRIP.chalkUses;
    toastAll('Checkpoint! Rest on the ledge', 'good');
  }
}
