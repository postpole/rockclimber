/** Topping out: mantle onto the summit, then celebrate (congratulations card, confetti, camera orbit). */
import * as THREE from 'three';
import { V, clamp, lerp, ease } from '../core/math';
import { SUMMIT, WIDE } from '../config';
import { lipFrontZ } from '../world/terrain';
import { limbs, body, LIMB_IDS, BF, bodyFrame, rootOf, buildClimbPose } from '../climber/body';
import { game } from './state';
import { select } from './rules';
import { toast, showWin } from '../ui/hud';
import { startConfetti } from '../fx/confetti';
import { unlockNext, showNextLevel } from './levels';

const top = { t: 0, start: V(), end: V(), shown: false };
const _tg = V(), _o = V();

export function topOut() {
  game.state = 'topout'; top.t = 0; top.shown = false;
  select(null);
  top.start.copy(body.P);
  const x = clamp(body.P.x, -1.5 - WIDE, 1.5 + WIDE); // (the wide room wall: stay in your lane)
  top.end.set(x, SUMMIT + 0.1 + 0.88, lipFrontZ(x) - 0.9);
  toast('TOP OUT!', 'good');
  unlockNext(); // the next level opens
}

export function updateTopout(dt: number, t: number) {
  top.t += dt;
  const k = ease(clamp(top.t / 1.6, 0, 1));
  const P: THREE.Vector3 = V().lerpVectors(top.start, top.end, k);
  P.y += Math.sin(k * Math.PI) * 0.35;
  P.z = lerp(top.start.z, top.end.z, clamp(k * 1.4 - 0.4, 0, 1));
  body.P.copy(P);
  bodyFrame(P, null, BF, true);
  for (const id of LIMB_IDS) {
    const l = limbs[id], root = rootOf(id, BF);
    let tgt: THREE.Vector3;
    if (l.hand) tgt = k < 0.5 ? (l.holdPos || l.eff) : _tg.copy(root).add(_o.set(l.side * 0.25, 0.5 + Math.sin(t * 8 + l.side) * 0.05, 0.05)); // arms up!
    else tgt = k < 0.6 ? _tg.copy(root).add(_o.set(l.side * 0.05, -0.6, 0.25)) : _tg.set(root.x, SUMMIT + 0.15, root.z - 0.05);
    l.eff.lerp(tgt, 1 - Math.exp(-dt * 8));
  }
  buildClimbPose(P, null, true);
  if (top.t > 2.2 && !top.shown) {
    top.shown = true; game.celebrateT = 0;
    showWin(game.time, game.moves, game.falls);
    showNextLevel();
    startConfetti(document.getElementById('win')!);
  }
  if (game.celebrateT >= 0) game.celebrateT += dt;
}
