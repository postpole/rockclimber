/**
 * Climbing rules and physics: picking limbs, where a limb may go, moving it, weight on hands vs feet,
 * balance, grip fatigue, slips, bolts and checkpoints.
 */
import * as THREE from 'three';
import { V, clamp, lerp, ease } from '../core/math';
import { GRIP, KEYAIM } from '../config';
import { overhang, bodyZ, clearOfRock } from '../world/terrain';
import { holds, FLAT_TYPES, HOLD_TYPES, makeSmear, nearestHold, addChalkMark, clearChalkMarks } from '../world/holds';
import { bolts, setClipped } from '../world/bolts';
import { limbs, body, LIMB_IDS, BF, bodyFrame, rootOf, solveBody, contactPos, currentContacts, buildClimbPose } from '../climber/body';
import { climber } from '../climber/model';
import { game, preview, resetStats, kbAim } from './state';
import { startFall, fall } from './fall';
import { topOut } from './topout';
import { chalkPuff } from '../fx/chalk';
import { toast, syncLimbButtons } from '../ui/hud';
import { cam } from '../input/camera';
import type { Hold, LimbId, Placement, RockHit } from '../types';

/* ---- stances (start, checkpoint, respawn) ---- */
export function setStance(map: Partial<Record<LimbId, Hold>>, P: THREE.Vector3) {
  for (const id of LIMB_IDS) {
    const l = limbs[id];
    l.anim = null; l.grip = 100;
    l.hold = map[id] || null;
    l.holdPos = l.hold ? contactPos(l.hold, id) : null;
  }
  body.P.copy(P); body.target.copy(P);
  bodyFrame(body.P, currentContacts(), BF);
  for (const id of LIMB_IDS) {
    const l = limbs[id];
    if (l.holdPos) l.eff.copy(l.holdPos);
    else l.eff.copy(rootOf(id, BF)).add(l.hand ? V(l.side * 0.1, -0.52, 0.15) : V(l.side * 0.05, -0.82, 0.12));
  }
}

/** Stand with both feet on the ground or a ledge, hands free. */
export function standOn(type: 'ground' | 'ledge', y?: number) {
  const lf = nearestHold(type, -0.14, y), rf = nearestHold(type, 0.14, y);
  const s = solveBody({ lh: null, rh: null, lf: contactPos(lf, 'lf'), rf: contactPos(rf, 'rf') }, V(0, lf.y + 0.85, lf.z + 0.4));
  setStance({ lf, rf }, s.P);
}

/** Find a sensible four-point stance with the pelvis near height ty (used after a rope-caught fall). */
export function findStanceNear(ty: number, cx: number) {
  const rank: Record<string, number> = { jug: 0, edge: 1, pinch: 1, pocket: 2, sloper: 2, crimp: 3, ledge: 0 };
  const H = holds.filter(h => !FLAT_TYPES.has(h.type) || h.type === 'ledge')
    .filter(h => h.y > ty + 0.75 && h.y < ty + 1.18 && Math.abs(h.x - cx) < 1.0)
    .sort((a, b) => (rank[a.type] - rank[b.type]) * 0.3 + Math.abs(a.x - cx) - Math.abs(b.x - cx));
  const Fh = holds.filter(h => h.type !== 'top' && h.y > ty - 0.88 && h.y < ty - 0.38 && Math.abs(h.x - cx) < 0.9)
    .sort((a, b) => Math.abs(a.x - cx) - Math.abs(b.x - cx));
  const start = V(cx, ty, bodyZ(cx, ty));
  for (const lh of H.slice(0, 6)) for (const rh of H.slice(0, 6)) {
    if (rh.x < lh.x || (rh === lh && rh.type !== 'jug' && rh.type !== 'ledge') || rh.x - lh.x > 0.85) continue;
    for (const lf of Fh.slice(0, 5)) for (const rf of Fh.slice(0, 5)) {
      if (rf.x < lf.x - 0.05) continue;
      const map = { lh, rh, lf, rf };
      const c = { lh: contactPos(lh, 'lh'), rh: contactPos(rh, 'rh'), lf: contactPos(lf, 'lf'), rf: contactPos(rf, 'rf') };
      const s = solveBody(c, start);
      if (s.ok) { setStance(map, s.P); return true; }
    }
  }
  return false;
}

/** Fresh attempt from the ground. */
export function resetGame() {
  for (const b of bolts) setClipped(b, false);
  clearChalkMarks();
  resetStats();
  fall.rag = null;
  standOn('ground');
  select(null);
  climber.visible = true;
  cam.yaw = 0; cam.look = 0;
}

/* ---- selection & placement ---- */
export function select(id: LimbId | null) {
  game.selected = id;
  preview.live = false;
  syncLimbButtons(id);
}

function occupiedBy(h: Hold) {
  const r: LimbId[] = [];
  for (const id of LIMB_IDS) { const l = limbs[id]; if (l.hold === h || (l.anim && l.anim.hold === h)) r.push(id); }
  return r;
}
/** Matching hands (or feet) is fine on big holds; never a hand and a foot on one hold. */
function holdAllowed(id: LimbId, h: Hold) {
  const l = limbs[id];
  if (l.hand && h.type === 'ground') return false;
  if (!l.hand && h.type === 'top') return false;
  if (l.hold === h) return false;
  const occ = occupiedBy(h).filter(o => o !== id);
  if (!occ.length) return true;
  if (!(h.type === 'jug' || FLAT_TYPES.has(h.type))) return false;
  return occ.every(o => limbs[o].hand === l.hand);
}

/** Can this limb go to the spot the player picked? */
export function evaluatePlacement(id: LimbId, hit: RockHit | null): Placement {
  const l = limbs[id];
  if (!hit) return { ok: false, why: 'Pick a spot on the rock' };
  let h = hit.hold;
  if (!h && !hit.ground) {
    let bd = l.hand ? 0.14 : 0.16;
    for (const c of holds) { if (!c.mesh) continue; const d = c.pos.distanceTo(hit.point); if (d < bd) { bd = d; h = c; } }
  }
  if (!h) {
    if (l.hand) return { ok: false, why: hit.ground ? "Hands can't hold the ground" : 'Nothing to grip there' };
    if (hit.ground) return { ok: false, why: 'Too far from the wall' };
    if (overhang(hit.point.x, hit.point.y) > 0.05) return { ok: false, why: 'Too steep to smear, find a foothold' };
    h = makeSmear(hit.point);
  }
  if (l.hand && h.type === 'ground') return { ok: false, why: "Hands can't hold the ground" };
  if (!l.hand && h.type === 'top') return { ok: false, why: 'Get your hands over the lip first' };
  if (l.hold === h) return { ok: false, why: 'Already there' };
  if (!holdAllowed(id, h)) return { ok: false, why: 'That hold is taken' };
  const c = currentContacts(id); c[id] = contactPos(h, id);
  if (!solveBody(c, body.P).ok) return { ok: false, why: 'Out of reach' };
  return { ok: true, hold: h, at: c[id]! };
}

export function attached() { return LIMB_IDS.filter(id => limbs[id].hold && !limbs[id].anim); }
/** At least one hand on, or standing on something flat. */
export function stableWith(ids: LimbId[]) {
  if (ids.some(id => limbs[id].hand)) return true;
  return ids.some(id => FLAT_TYPES.has(limbs[id].hold!.type));
}

/** Start moving a limb to a hold (call evaluatePlacement first). */
export function tryMove(id: LimbId, h: Hold) {
  const l = limbs[id];
  if (game.state !== 'climb' || l.anim) return;
  const remaining = attached().filter(o => o !== id);
  if (!stableWith(remaining)) {
    const lowest = Math.max(...attached().map(o => limbs[o].hold!.y), 0);
    if (lowest < 1.0) { toast('Grab a hold with a hand first', 'bad'); return; }
  }
  game.started = true;
  l.anim = { from: l.eff.clone(), hold: h, toPos: contactPos(h, id), t: 0, dur: l.hand ? 0.34 : 0.4 };
  l.hold = null; l.holdPos = null;
  game.moves++;
  select(null);
}

function attach(id: LimbId, h: Hold) {
  const l = limbs[id];
  l.anim = null; l.hold = h; l.holdPos = contactPos(h, id);
  if (l.hand && h.mesh && !h.chalked) addChalkMark(h);
  if (l.hand && h.type === 'top') { topOut(); return; }
  if (!l.hand && h.type === 'ledge') {
    const other = limbs[id === 'lf' ? 'rf' : 'lf'];
    if (other.hold && other.hold.type === 'ledge' && game.checkpoint !== h.y) {
      game.checkpoint = h.y; game.chalk = GRIP.chalkUses;
      toast('Checkpoint! Rest on the ledge', 'good');
    }
  }
}

function release(id: LimbId, msg?: string) {
  const l = limbs[id];
  l.hold = null; l.holdPos = null; l.anim = null;
  if (msg) toast(msg, 'bad');
}

export function chalkUp() {
  if (game.state !== 'climb' || game.chalk <= 0) return;
  game.chalk--;
  for (const id of ['lh', 'rh'] as LimbId[]) { limbs[id].grip = Math.min(100, limbs[id].grip + GRIP.chalkBoost); chalkPuff(limbs[id].eff); }
  game.pumpWarned = false;
  toast('Chalked up', 'good');
}

/* ---- climbing physics ---- */
function climbPhysics(dt: number) {
  const att = attached();
  if (!stableWith(att)) { startFall(att.length ? 'No hands on the rock!' : 'Lost all contact!'); return; }
  const hands = att.filter(id => limbs[id].hand), feet = att.filter(id => !limbs[id].hand);
  const P = body.P;
  const oh = overhang(P.x, P.y);

  // how much weight the feet carry: feet below the hips help, overhangs take it back
  let f = 0;
  for (const id of feet) {
    const h = limbs[id].hold!;
    const below = clamp((P.y - h.y - 0.1) / 0.5, 0, 1);
    f += below * HOLD_TYPES[h.type].foot * 0.45;
    if (h.type === 'sloper' && oh > 0.25 && Math.random() < dt * 0.12 * oh) { release(id, 'Foot slipped!'); return; }
    if (h.type === 'smear' && Math.random() < dt * (0.025 + Math.max(0, oh + 0.1) * 0.5)) { release(id, 'Your smear slipped!'); return; }
  }
  f *= clamp(1 - Math.max(0, oh) * 1.1, 0.25, 1);
  f = Math.min(f, 0.9);
  if (!hands.length) f = 1;

  // balance: centre of mass vs. the span of contact points
  let minX = 1e9, maxX = -1e9;
  for (const id of att) { const x = limbs[id].holdPos!.x; minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
  const off = P.x < minX ? minX - P.x : P.x > maxX ? P.x - maxX : 0;
  const imb = 1 + Math.max(0, off - 0.05) * 4;
  body.sway = lerp(body.sway, clamp((off - 0.05) * 0.6, 0, 0.12), dt * 3);
  if (off > 0.35) { game.balanceT += dt; if (game.balanceT > 1.2) { toast('Off balance! Shift your weight', 'bad'); game.balanceT = -3; } }
  else game.balanceT = Math.min(game.balanceT, 0);

  // grip fatigue (forearm pump)
  const load = (1 - f) * imb;
  let wsum = 0; const w: Partial<Record<LimbId, number>> = {};
  for (const id of hands) { w[id] = 1 / (0.25 + Math.abs(limbs[id].holdPos!.x - P.x)); wsum += w[id]!; }
  for (const id of ['lh', 'rh'] as LimbId[]) {
    const l = limbs[id];
    if (l.hold && !l.anim) {
      const h = l.hold;
      const share = load * w[id]! / wsum;
      let q = HOLD_TYPES[h.type].hand;
      if (h.type === 'sloper' && h.y < P.y + 0.75) q *= 1.6; // slopers only work with your weight hanging below them
      l.grip -= GRIP.drain * share * q * dt;
      if (share < 0.12) l.grip += GRIP.restRegen * dt;
      if (l.grip <= 0) { l.grip = 0; release(id, (id === 'lh' ? 'Left' : 'Right') + ' hand pumped out!'); return; }
    } else l.grip += GRIP.freeRegen * dt;
    l.grip = Math.min(100, l.grip);
  }
  const minGrip = Math.min(limbs.lh.grip, limbs.rh.grip);
  if (minGrip < 25 && !game.pumpWarned) { game.pumpWarned = true; toast('Forearms pumping! Rest or chalk up', 'bad'); }
  if (minGrip > 50) game.pumpWarned = false;

  // auto-clip bolts as you pass them
  for (const b of bolts) if (!b.clipped && P.y > b.y + 0.15 && Math.abs(P.x - b.x) < 1.6) { setClipped(b, true); toast('Clipped ✓', 'good'); }
}

const _tg = V(), _off = V();
export function updateClimb(dt: number, t: number) {
  for (const id of LIMB_IDS) {
    const l = limbs[id];
    if (l.anim) { l.anim.t += dt / l.anim.dur; if (l.anim.t >= 1) attach(id, l.anim.hold); if (game.state !== 'climb') return; }
  }
  climbPhysics(dt);
  if (game.state !== 'climb') return;

  const c = currentContacts();
  // A limb being moved with the arrow keys: the body leans to follow it (its hold still counts for physics until placed).
  const aim = kbAim.active && kbAim.limb && !limbs[kbAim.limb].anim ? kbAim.limb : null;
  if (aim) c[aim] = kbAim.p;
  body.target.copy(solveBody(c, body.P).P);
  body.P.lerp(body.target, 1 - Math.exp(-dt * 7));
  body.P.z = bodyZ(body.P.x, body.P.y);
  const P = body.P.clone();
  P.x += Math.sin(t * 2.2) * body.sway;
  P.y += Math.sin(t * 1.6) * 0.006; // breathing
  bodyFrame(P, c, BF);

  for (const id of LIMB_IDS) {
    const l = limbs[id];
    if (id === aim) {
      l.eff.lerp(kbAim.p, 1 - Math.exp(-dt * KEYAIM.follow));
      clearOfRock(l.eff, 0.05);
    } else if (l.anim) {
      const e = ease(Math.min(l.anim.t, 1));
      l.eff.lerpVectors(l.anim.from, l.anim.toPos, e);
      l.eff.z += Math.sin(Math.PI * e) * 0.2; l.eff.y += Math.sin(Math.PI * e) * 0.05; // arc away from the rock
      clearOfRock(l.eff, 0.05);
    } else if (l.hold) {
      l.eff.lerp(l.holdPos!, 1 - Math.exp(-dt * 25));
      if (l.hand && l.grip < 25) l.eff.x += Math.sin(t * 60 + l.side) * 0.004; // shaky, pumped hand
    } else {
      const tgt = _tg.copy(rootOf(id, BF)).add(l.hand ? _off.set(l.side * 0.12, -0.5, 0.2) : _off.set(l.side * 0.05, -0.82, 0.12));
      if (l.hand && l.grip < 95 && attached().length >= 2) tgt.x += Math.sin(t * 18) * 0.05; // shaking out
      tgt.y = Math.max(tgt.y, 0.06);
      clearOfRock(tgt, 0.06);
      l.eff.lerp(tgt, 1 - Math.exp(-dt * 6));
      clearOfRock(l.eff, 0.05);
    }
  }
  buildClimbPose(P, c);
  game.best = Math.max(game.best, Math.max(0, body.P.y - 0.88));
}
