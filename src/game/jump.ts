/**
 * Jumping (dynos, levels 3-4): where the rock has a blank stretch with nothing in reach (`LEVEL.jumps` in config, the
 * route leaves those bands empty), push off with both feet and fly up to a hold beyond it. On level 4 the wall also
 * splits into towers (`TOWERS`): at each crossing you jump sideways across the chasm onto the other tower.
 *
 *   J            get ready (both feet must be on holds); the aim starts above you
 *   arrows       aim at where your hands should arrive
 *   hold Space   charge: the meter swings up and down; let go to jump. You fly power × JUMP.range towards the aim
 *   Esc / J      stop
 * Touch: tap the rock to aim, hold the Jump button, let go to jump.
 * You catch the hold nearest to where your hands arrive if it's within JUMP.catchR and a hand can take it (both
 * hands if it's a shared hold or a ledge); catching costs grip (JUMP.catchCost) and your feet swing free, so get them
 * on fast. Nothing to catch: you fall (the rope catches you at your last clip).
 * Collaborative rooms: the Feet person jumps (they push off); the Hands device does the jump and the catch.
 */
import * as THREE from 'three';
import { isCoarse } from '../core/math';
import { LEVEL, JUMP, SUMMIT, TOWERS, TOWER } from '../config';
import { limbs, body, LIMB_IDS, BF, bodyFrame, rootOf, buildClimbPose, solveBody, contactPos } from '../climber/body';
import type { LimbId } from '../types';
import { game, clipPreview, view, resetHooks, ctrl } from './state';
import { setStance, select, runsClimber } from './rules';
import { startFall } from './fall';
import { holds, handsCan } from '../world/holds';
import { surf, bodyZ } from '../world/terrain';
import { toast, toastAll } from '../ui/hud';
import type { Hold } from '../types';

export const jumpSt = {
  on: false,
  charging: false,
  power: 0,
  chargeT: 0,
  fly: null as null | { t: number; dur: number; from: THREE.Vector3; to: THREE.Vector3; hold: Hold | null; map: Partial<Record<LimbId, Hold>> },
};
/** Collaborative Feet person: send the jump to the Hands device instead of doing it here (net/room.ts sets this). */
export const jumpRelay = { send: null as null | ((x: number, y: number, power: number) => void) };

export const jumpingLevel = () => LEVEL.jumps.length > 0 || TOWERS.length > 0;
/** Level 4 (solo): the tower crossing you're at, on the tower you arrive on (shoulders at sx, sy), if any. */
export function towerAt(sx: number, sy: number) {
  return TOWERS.find(t => sy > t.y - 1.5 && sy < t.y + 0.8 && Math.sign(sx - t.x) === t.from) ?? null;
}
/**
 * Holds worth jumping for from here (shoulders at sx, sy), nearest first: past the blank band just above, or across
 * the chasm to the other tower. For the route checker and the play-test bot.
 */
export function jumpTargets(sx: number, sy: number): Hold[] {
  const band = LEVEL.jumps.find(([a]) => a > sy - 1.2 && a < sy + 1.0), t = band ? null : towerAt(sx, sy);
  if (!band && !t) return [];
  const ok = band ? (h: Hold) => h.y > band[1] && h.y < band[1] + 0.6
    : (h: Hold) => Math.sign(h.x - t!.x) === -t!.from && Math.abs(h.x - t!.x) >= TOWER.clear && h.y > t!.y + 0.3 && h.y < t!.y + 1.4;
  return holds.filter(h => handsCan(h) && h.type !== 'ground' && ok(h) && Math.hypot(h.x - sx, h.y - sy) <= JUMP.range * 0.97)
    .sort((p, q) => Math.hypot(p.x - sx, p.y - sy) - Math.hypot(q.x - sx, q.y - sy));
}
const _c = new THREE.Vector3(), _d = new THREE.Vector3(), _t = new THREE.Vector3(), _o = new THREE.Vector3();

/** Where the jump starts from: between the shoulders. */
function launchPt(out: THREE.Vector3) { return out.copy(BF.lSh).add(BF.rSh).multiplyScalar(0.5); }

export function jumpBlocked(): string {
  if (!jumpingLevel()) return 'Nothing to jump to on this wall';
  if (game.state !== 'climb') return 'Get on the rock first';
  if (jumpSt.fly) return 'Already in the air';
  if (!limbs.lf.hold || !limbs.rf.hold || limbs.lf.anim || limbs.rf.anim) return 'Both feet on holds to push off';
  if (limbs.lf.hold.type === 'ground' && limbs.rf.hold.type === 'ground') return 'Climb onto the rock first';
  return '';
}

export function toggleJump(on = !jumpSt.on) {
  if (!on) { stopJump(); return; }
  // (collaborative: the Feet person pushes off; the Hands person's J does nothing)
  if (ctrl.limbs === 'hands') { toast('Your partner (on the feet) jumps', 'bad'); return; }
  if (!jumpRelay.send && !runsClimber()) return;
  const why = jumpBlocked();
  if (why) { toast(why, 'bad'); return; }
  select(null);
  game.clipMode = false;
  view.watch = null;
  jumpSt.on = true; jumpSt.charging = false; jumpSt.power = 0;
  launchPt(_c);
  // the aim starts above you, or across the chasm at a tower crossing
  const tw = towerAt(_c.x, _c.y);
  if (tw) aimJump(tw.x - tw.from * TOWER.side, _c.y + 0.9); else aimJump(_c.x, Math.min(SUMMIT - 0.2, _c.y + 1.7));
  toast(isCoarse ? 'Tap the rock to aim · hold Jump, let go at the mark' : 'Aim with the arrows · hold Space, let go to jump', 'good');
}
export function stopJump() { jumpSt.on = false; jumpSt.charging = false; clipPreview.live = false; }

export function aimJump(x: number, y: number) {
  launchPt(_c);
  _d.set(x - _c.x, y - _c.y, 0);
  if (_d.length() > JUMP.range) _d.setLength(JUMP.range);
  if (_d.y < 0.2) _d.y = 0.2; // jumps go up (or across and up)
  clipPreview.x = _c.x + _d.x; clipPreview.y = Math.min(SUMMIT + 0.1, _c.y + _d.y);
  clipPreview.point.set(clipPreview.x, clipPreview.y, surf(clipPreview.x, Math.min(clipPreview.y, SUMMIT - 0.01)) + 0.06);
  clipPreview.live = true; clipPreview.ok = true; clipPreview.why = '';
}
export function steerJump(dx: number, dy: number, dt: number) { aimJump(clipPreview.x + dx * JUMP.aimSpeed * dt, clipPreview.y + dy * JUMP.aimSpeed * dt); }
export function startJumpCharge() { if (jumpSt.on && !jumpSt.charging) { jumpSt.charging = true; jumpSt.chargeT = 0; jumpSt.power = 0; } }
export function idealJumpPower() { launchPt(_c); return Math.min(1, Math.hypot(clipPreview.x - _c.x, clipPreview.y - _c.y) / JUMP.range); }

export function releaseJump(power = jumpSt.power) {
  if (!jumpSt.on || !jumpSt.charging) return;
  jumpSt.charging = false;
  const x = clipPreview.x, y = clipPreview.y;
  stopJump();
  if (jumpRelay.send) { jumpRelay.send(x, y, power); return; } // collaborative Feet person: the Hands device jumps
  performJump(x, y, power);
}

/** Hand holds a jump can catch near (x, y): the nearest one a hand can take, within JUMP.catchR. */
function catchHold(x: number, y: number): Hold | null {
  let best: Hold | null = null, bd = JUMP.catchR;
  for (const h of holds) {
    if (!handsCan(h) || h.type === 'ground') continue;
    const d = Math.hypot(h.x - x, h.y - y);
    if (d < bd) { bd = d; best = h; }
  }
  return best;
}
/** How the climber hangs after catching h: hand(s) on it (and a second hand hold right next to it), feet free. */
export function catchStance(h: Hold): { map: Partial<Record<LimbId, Hold>>; P: THREE.Vector3 } | null {
  const both = h.use === 'shared' || h.use === 'match-hands';
  const first: LimbId = h.x < body.P.x ? 'lh' : 'rh', other: LimbId = first === 'lh' ? 'rh' : 'lh';
  const tries: Partial<Record<LimbId, Hold>>[] = [];
  if (both) tries.push({ lh: h, rh: h });
  for (const o of holds) if (o !== h && handsCan(o) && o.type !== 'ground' && Math.hypot(o.x - h.x, o.y - h.y) < 0.55 && (other === 'lh' ? o.x < h.x : o.x > h.x)) tries.push({ [first]: h, [other]: o });
  tries.push({ [first]: h });
  const start = _t.set(h.x, h.y - 0.95, bodyZ(h.x, h.y - 0.95));
  for (const map of tries) {
    const c: Record<string, THREE.Vector3> = {};
    for (const id of Object.keys(map) as LimbId[]) c[id] = contactPos(map[id]!, id);
    const s = solveBody(c as never, start);
    if (s.ok) return { map, P: s.P.clone() };
  }
  return null;
}

/** Push off towards wall x/y with this power (0..1). Used directly, and by the Hands device for its Feet partner. */
export function performJump(x: number, y: number, power: number) {
  if (jumpBlocked()) return false;
  launchPt(_c);
  _d.set(x - _c.x, y - _c.y, 0);
  if (_d.lengthSq() < 1e-6) _d.set(0, 1, 0);
  _d.setLength(Math.max(0, Math.min(1, power)) * JUMP.range);
  const ax = _c.x + _d.x, ay = _c.y + _d.y;
  const h = catchHold(ax, ay), st = h ? catchStance(h) : null;
  const to = st ? st.P : new THREE.Vector3(ax, ay - 0.6, bodyZ(ax, Math.min(ay - 0.6, SUMMIT - 0.5)));
  // everything lets go: you're in the air
  for (const id of LIMB_IDS) { const l = limbs[id]; l.hold = null; l.anim = null; l.holdPos = null; }
  jumpSt.fly = { t: 0, dur: JUMP.flight, from: body.P.clone(), to, hold: st ? h : null, map: st ? st.map : {} };
  game.started = true;
  return true;
}

/** True while in the air (main.ts runs this instead of the climbing physics). */
export const flying = () => !!jumpSt.fly;

export function updateJump(dt: number, t: number) {
  if (jumpSt.charging) {
    jumpSt.chargeT += dt;
    const ph = (jumpSt.chargeT / JUMP.swing) % 1;
    jumpSt.power = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  }
  if (jumpSt.on && game.state !== 'climb') stopJump();
  const f = jumpSt.fly;
  if (!f) return;
  f.t += dt;
  const k = Math.min(1, f.t / f.dur);
  const P = body.P.lerpVectors(f.from, f.to, k);
  P.y += Math.sin(k * Math.PI) * 0.25;
  P.z += Math.sin(k * Math.PI) * 0.2;
  bodyFrame(P, null, BF, true);
  for (const id of LIMB_IDS) {
    const l = limbs[id], root = rootOf(id, BF);
    // arms reach up for the hold, legs trail below
    const tg = l.hand ? _t.copy(root).add(_o.set(l.side * 0.12, 0.55, 0.08)) : _t.copy(root).add(_o.set(l.side * 0.08, -0.75 + Math.sin(t * 10 + l.side) * 0.03, 0.12));
    l.eff.lerp(tg, 1 - Math.exp(-dt * 12));
  }
  buildClimbPose(P, null, true);
  if (k < 1) return;
  jumpSt.fly = null;
  if (!f.hold) { startFall('Missed the jump!'); return; }
  setStance(f.map, f.to);
  for (const id of ['lh', 'rh'] as LimbId[]) if (f.map[id]) limbs[id].grip = Math.max(5, limbs[id].grip - JUMP.catchCost);
  toastAll('Caught it! Get your feet on', 'good');
}

/** For the bot and play-tests: jump to this hold with exactly the right power. */
export function jumpToHold(h: Hold) {
  if (jumpBlocked()) return false;
  launchPt(_c);
  const p = Math.hypot(h.x - _c.x, h.y - _c.y) / JUMP.range;
  if (p > 1) return false;
  return performJump(h.x, h.y, p);
}
export function resetJump() { stopJump(); jumpSt.fly = null; }
resetHooks.push(resetJump);
