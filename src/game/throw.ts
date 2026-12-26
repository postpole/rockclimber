/**
 * Throw-to-hook (levels 2-4): where the rock is too smooth to clip (`LEVEL.smooth`), throw a loop of rope up onto a
 * rock feature (world/hooks.ts). If it catches, it works like a clip: a fall is caught there.
 *
 *   T            start (one hand comes off the rock to throw; the others hold you, and that hand drains)
 *   arrows       aim (a spot on the wall within THROW.range of your shoulder)
 *   hold Space   build power: the meter swings up and down; let go to throw. The rope flies power × THROW.range
 *                towards the aim; it catches if it lands close enough to a feature that holds a rope
 *   Esc / T      stop
 * Touch: tap the rock to aim, hold the Throw button, let go to throw.
 * A miss (or a knob, which the rope slides off) drops the rope back: THROW.wait seconds before the next throw.
 * Collaborative rooms: the Hands person throws. The aim shows on the clip marker, so both screens see it.
 */
import * as THREE from 'three';
import { isCoarse } from '../core/math';
import { LEVEL, THROW, SUMMIT } from '../config';
import { limbs, BF } from '../climber/body';
import type { LimbId, Stance } from '../types';
import { game, clipPreview, view, resetHooks } from './state';
import { attached, stableWith, release, select, runsClimber, myStance } from './rules';
import { hooks, inSmooth, type HookFeature } from '../world/hooks';
import { addClip } from '../world/bolts';
import { surf } from '../world/terrain';
import { scene } from '../render/stage';
import { toast, toastAll } from '../ui/hud';

export const throwSt = {
  on: false,
  hand: null as LimbId | null,
  charging: false,
  /** 0..1, swinging while charging */
  power: 0,
  chargeT: 0,
  /** Seconds until the next throw (after a miss). */
  wait: 0,
  fly: null as null | { t: number; from: THREE.Vector3; to: THREE.Vector3; hit: HookFeature | null; back: boolean },
  /** Where you were before the throwing hand came off: a fall caught by the hooked rope puts you back here. */
  stance: null as Stance | null,
};

const _sh = new THREE.Vector3(), _d = new THREE.Vector3();
const loop = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 4, 10), new THREE.MeshStandardMaterial({ color: '#2fd0c0', flatShading: true }));
loop.visible = false;

let built = false;
function ensureMesh() { if (!built) { scene.add(loop); built = true; } }

/** Does this level have throwing at all? */
export const throwingLevel = () => LEVEL.smooth.length > 0;

/** The shoulder the throw comes from (the throwing hand's). */
function shoulder(out: THREE.Vector3) { return out.copy(throwSt.hand === 'lh' ? BF.lSh : BF.rSh); }

/** Why you can't start a throw right now ('' = you can). */
export function throwBlocked(): string {
  if (!throwingLevel()) return 'Nothing to throw at on this wall';
  if (game.state !== 'climb') return 'Get on the rock first';
  if (throwSt.wait > 0) return `Coiling the rope… ${Math.ceil(throwSt.wait)} s`;
  if (throwSt.fly) return 'The rope is in the air';
  return '';
}

export function toggleThrow(on = !throwSt.on) {
  if (!on) { stopThrow(); return; }
  if (!runsClimber()) return;
  const why = throwBlocked();
  if (why) { toast(why, 'bad'); return; }
  // one hand comes off to throw: a free hand if you have one, else whichever the others can hold you without
  const att = attached();
  let hand: LimbId | null = !limbs.rh.hold ? 'rh' : !limbs.lh.hold ? 'lh' : null;
  if (!hand) for (const id of ['rh', 'lh'] as LimbId[]) if (stableWith(att.filter(o => o !== id))) { hand = id; break; }
  if (!hand) { toast('Get your feet set first: you need a hand free to throw', 'bad'); return; }
  if (limbs[hand].anim) { toast('Wait for that hand to finish moving', 'bad'); return; }
  throwSt.stance = myStance(); // (before the hand comes off: a fall caught here puts you back with both hands on)
  if (limbs[hand].hold) release(hand);
  select(null);
  game.clipMode = false;
  view.watch = null;
  throwSt.on = true; throwSt.hand = hand; throwSt.charging = false; throwSt.power = 0;
  // the aim starts a couple of metres above the throwing shoulder
  shoulder(_sh);
  clipPreview.x = _sh.x; clipPreview.y = Math.min(SUMMIT - 0.3, _sh.y + 1.8); clipPreview.kb = true;
  aimAt(clipPreview.x, clipPreview.y);
  toast(isCoarse ? 'Tap the rock to aim · hold Throw, let go at the mark' : 'Aim with the arrows · hold Space, let go to throw', 'good');
}
export function stopThrow() {
  throwSt.on = false; throwSt.charging = false; clipPreview.live = false;
}

/** Put the aim at wall x/y (kept within reach of a throw). */
export function aimAt(x: number, y: number) {
  shoulder(_sh);
  _d.set(x - _sh.x, y - _sh.y, 0);
  if (_d.length() > THROW.range) _d.setLength(THROW.range);
  if (_d.y < -0.5) _d.y = -0.5;
  clipPreview.x = _sh.x + _d.x; clipPreview.y = Math.min(SUMMIT - 0.1, _sh.y + _d.y);
  clipPreview.point.set(clipPreview.x, clipPreview.y, surf(clipPreview.x, clipPreview.y) + 0.06);
  clipPreview.live = true; clipPreview.ok = true; clipPreview.why = '';
}
/** Keyboard: move the aim. */
export function steerThrow(dx: number, dy: number, dt: number) {
  aimAt(clipPreview.x + dx * THROW.aimSpeed * dt, clipPreview.y + dy * THROW.aimSpeed * dt);
}

export function startCharge() {
  if (!throwSt.on || throwSt.charging || throwSt.fly) return;
  throwSt.charging = true; throwSt.chargeT = 0; throwSt.power = 0;
}
/** The power that lands exactly on the aim (the meter's target tick). */
export function idealPower() {
  shoulder(_sh);
  return Math.min(1, Math.hypot(clipPreview.x - _sh.x, clipPreview.y - _sh.y) / THROW.range);
}
export function releaseThrow(power = throwSt.power) {
  if (!throwSt.on || !throwSt.charging) return;
  throwSt.charging = false;
  shoulder(_sh);
  _d.set(clipPreview.x - _sh.x, clipPreview.y - _sh.y, 0);
  if (_d.lengthSq() < 1e-6) _d.set(0, 1, 0);
  _d.setLength(power * THROW.range);
  const lx = _sh.x + _d.x, ly = _sh.y + _d.y;
  // the nearest feature that holds a rope, within its catch distance of where the rope lands
  let hit: HookFeature | null = null, best = 1e9;
  for (const h of hooks) {
    const d = Math.hypot(h.x - lx, h.pos.y - ly);
    if (h.r > 0 && d <= h.r && d < best) { best = d; hit = h; }
  }
  throwSt.fly = { t: 0, from: _sh.clone(), to: new THREE.Vector3(lx, ly, surf(lx, Math.min(ly, SUMMIT - 0.01)) + 0.08), hit, back: false };
  if (hit) throwSt.fly.to.copy(hit.pos);
  ensureMesh();
  loop.visible = true;
  stopThrow();
  game.started = true;
}

/** For the bot and play-tests: aim at a feature and throw with exactly the right power. */
export function throwAtFeature(h: HookFeature) {
  if (!throwSt.on) toggleThrow(true);
  if (!throwSt.on) return false;
  aimAt(h.x, h.pos.y);
  startCharge();
  releaseThrow(idealPower());
  return true;
}

/** Can a throw from here reach this feature? */
export function inThrowReach(h: HookFeature) {
  const sh = BF.rSh.y > BF.lSh.y ? BF.rSh : BF.lSh;
  return Math.hypot(h.x - sh.x, h.pos.y - sh.y) <= THROW.range * 0.98 && h.pos.y > sh.y - 0.3;
}

export function updateThrow(dt: number) {
  if (throwSt.wait > 0) throwSt.wait = Math.max(0, throwSt.wait - dt);
  if (throwSt.on && game.state !== 'climb') stopThrow();
  if (throwSt.charging) {
    // the meter swings 0 → 1 → 0 every THROW.swing seconds
    throwSt.chargeT += dt;
    const ph = (throwSt.chargeT / THROW.swing) % 1;
    throwSt.power = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  }
  const f = throwSt.fly;
  if (!f) return;
  f.t += dt;
  const dur = f.back ? 0.45 : 0.5, k = Math.min(1, f.t / dur);
  if (!f.back) {
    loop.position.lerpVectors(f.from, f.to, k);
    loop.position.y += Math.sin(k * Math.PI) * 0.6; // an arc
    loop.position.z += Math.sin(k * Math.PI) * 0.3;
  } else {
    loop.position.lerpVectors(f.to, f.from, k);
    loop.position.y -= Math.sin(k * Math.PI) * 0.25;
  }
  loop.rotation.x += dt * 9; loop.rotation.y += dt * 5;
  if (k < 1) return;
  if (!f.back) {
    if (f.hit && game.state === 'climb') {
      addClip(f.hit.x, f.hit.pos.y, throwSt.stance ?? myStance(), -1, 'hook');
      loop.visible = false; throwSt.fly = null;
      toastAll(f.hit.kind === 'slot' ? 'Rope wedged in the slot ✓' : f.hit.kind === 'chock' ? 'Rope behind the chockstone ✓' : 'Rope hooked over the horn ✓', 'good');
      return;
    }
    // missed, or a knob: the rope slides off and drops back
    const knob = hooks.some(h => h.kind === 'knob' && Math.hypot(h.x - f.to.x, h.pos.y - f.to.y) < 0.15);
    toast(knob ? 'The rope slid off that rounded knob' : 'Missed: nothing there to catch the rope', 'bad');
    throwSt.wait = THROW.wait;
    f.back = true; f.t = 0;
    return;
  }
  loop.visible = false; throwSt.fly = null;
}

/** New attempt: nothing in the air, no wait. */
export function resetThrow() { stopThrow(); throwSt.fly = null; throwSt.wait = 0; loop.visible = false; }
export { inSmooth };
resetHooks.push(resetThrow);
