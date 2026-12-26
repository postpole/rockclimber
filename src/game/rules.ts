/**
 * Climbing rules and physics: picking limbs, where a limb may go, moving it, weight on hands vs feet,
 * balance, grip fatigue, slips, bolts and checkpoints.
 */
import * as THREE from 'three';
import { V, clamp, lerp, ease, isCoarse } from '../core/math';
import { GRIP, KEYAIM, CLIP, WALK, SUMMIT, LEDGES, ARM, onShelf } from '../config';
import { overhang, bodyZ, clearOfRock, surf } from '../world/terrain';
import { holds, FLAT_TYPES, HOLD_TYPES, nearestHold, addChalkMark, clearChalkMarks, handsCan, feetCan, holdDist } from '../world/holds';
import { bolts, addClip, clearClips } from '../world/bolts';
import { limbs, body, LIMB_IDS, BF, bodyFrame, rootOf, solveBody, contactPos, currentContacts, buildClimbPose } from '../climber/body';
import { climber } from '../climber/model';
import { game, preview, resetStats, kbAim, clipPreview, view, ctrl, moveListeners, remoteAim, moveOrigin, teamMsg, resetHooks } from './state';
import { startFall, fall } from './fall';
import { topOut } from './topout';
import { startMantle } from './mantle';
import { routeStart } from '../world/route';
import { chalkPuff } from '../fx/chalk';
import { toast, toastAll, syncLimbButtons, fmtWait } from '../ui/hud';
import { cam } from '../input/camera';
import type { Hold, LimbId, Placement, RockHit, Stance } from '../types';
import { inSmooth } from '../world/hooks';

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

/** Stand with both feet on the ground or a ledge (around x), hands free. */
export function standOn(type: 'ground' | 'ledge', y?: number, x = 0) {
  const lf = nearestHold(type, x - WALK.stance, y)!, rf = nearestHold(type, x + WALK.stance, y)!;
  const s = solveBody({ lh: null, rh: null, lf: contactPos(lf, 'lf'), rf: contactPos(rf, 'rf') }, V((lf.x + rf.x) / 2, lf.y + 0.85, lf.z + 0.4));
  setStance({ lf, rf }, s.P);
}

/* ---- walking along the ground / a ledge ---- */
/** The flat surface both feet are on (ground or a ledge), or null. */
export function standingOn(): { type: 'ground' | 'ledge'; y: number } | null {
  const a = limbs.lf, b = limbs.rf;
  const ha = a.anim ? a.anim.hold : a.hold, hb = b.anim ? b.anim.hold : b.hold;
  if (!ha || !hb || ha.type !== hb.type || (ha.type !== 'ground' && ha.type !== 'ledge') || Math.abs(ha.y - hb.y) > 0.01) return null;
  return { type: ha.type, y: ha.y };
}

const walkSt = { on: false, x: 0 };
export function stopWalk() { walkSt.on = false; }
/** Walk left (dir < 0) or right (dir > 0). Feet step between the flat holds; any hands on holds let go first. */
export function walk(dir: number, dt: number) {
  if (game.state !== 'climb' || !runsClimber(true)) return;
  const s = standingOn();
  if (!s) { walkSt.on = false; return; }
  if (!walkSt.on) {
    walkSt.on = true;
    walkSt.x = ((limbs.lf.anim ? limbs.lf.anim.hold : limbs.lf.hold)!.x + (limbs.rf.anim ? limbs.rf.anim.hold : limbs.rf.hold)!.x) / 2;
    for (const id of ['lh', 'rh'] as LimbId[]) if (limbs[id].hold && !limbs[id].anim) release(id);
    select(null);
  }
  const fl = (limbs.lf.anim ? limbs.lf.anim.hold : limbs.lf.hold)!, fr = (limbs.rf.anim ? limbs.rf.anim.hold : limbs.rf.hold)!;
  const mid = (fl.x + fr.x) / 2;
  // walk only along the stretch you're on: a ledge is two shelves with a gap between them
  const row = holds.filter(h => h.type === s.type && Math.abs(h.y - s.y) < 0.01).map(h => h.x).sort((a, b) => a - b);
  let i0 = 0; for (let i = 1; i < row.length; i++) if (Math.abs(row[i] - mid) < Math.abs(row[i0] - mid)) i0 = i;
  let a = i0, b = i0;
  while (a > 0 && row[a] - row[a - 1] <= 0.35) a--;
  while (b < row.length - 1 && row[b + 1] - row[b] <= 0.35) b++;
  const minX = row[a], maxX = row[b];
  // the walk target leads the feet by at most a step, so they keep up and never cross
  walkSt.x = clamp(walkSt.x + dir * WALK.speed * dt, Math.max(minX + WALK.stance, mid - 0.25), Math.min(maxX - WALK.stance, mid + 0.25));
  game.started = true;
  if (limbs.lf.anim || limbs.rf.anim) return; // one step at a time
  // step the trailing foot first; a foot never steps level with or past the other one
  const order: LimbId[] = dir > 0 ? ['lf', 'rf'] : ['rf', 'lf'];
  for (const id of order) {
    const l = limbs[id], target = nearestHold(s.type, walkSt.x + l.side * WALK.stance, s.y);
    const other = id === 'lf' ? fr : fl;
    if (target && target !== l.hold && (id === 'lf' ? target.x < other.x - 0.15 : target.x > other.x + 0.15)) {
      l.anim = { from: l.eff.clone(), hold: target, toPos: contactPos(target, id), t: 0, dur: WALK.stepTime };
      l.hold = null; l.holdPos = null;
      return;
    }
  }
}

/** Find a sensible four-point stance with the pelvis near height ty (used after a rope-caught fall). */
export function findStanceNear(ty: number, cx: number) {
  const rank: Record<string, number> = { bar: 0, jug: 0, horn: 0, ledge: 0, rail: 1, edge: 1, pinch: 1, pocket: 2, sloper: 2, chip: 3, crimp: 3 };
  const H = holds.filter(h => handsCan(h) && h.type !== 'top')
    .filter(h => h.y > ty + 0.75 && h.y < ty + 1.18 && Math.abs(h.x - cx) < 1.0)
    .sort((a, b) => ((rank[a.type] ?? 2) - (rank[b.type] ?? 2)) * 0.3 + Math.abs(a.x - cx) - Math.abs(b.x - cx));
  const Fh = holds.filter(h => feetCan(h) && h.y > ty - 0.88 && h.y < ty - 0.38 && Math.abs(h.x - cx) < 0.9)
    .sort((a, b) => Math.abs(a.x - cx) - Math.abs(b.x - cx));
  const start = V(cx, ty, bodyZ(cx, ty));
  for (const lh of H.slice(0, 6)) for (const rh of H.slice(0, 6)) {
    if (rh.x < lh.x || (rh === lh && rh.use !== 'match-hands' && rh.use !== 'shared') || rh.x - lh.x > 0.85) continue;
    for (const lf of Fh.slice(0, 5)) for (const rf of Fh.slice(0, 5)) {
      if (rf.x < lf.x - 0.05 || (rf === lf && rf.use !== 'match-feet' && rf.use !== 'shared')) continue;
      if ((lh === lf || lh === rf || rh === lf || rh === rf) && lh.use !== 'shared') continue;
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
  for (const f of resetHooks) f();
  clearClips();
  clearChalkMarks();
  resetStats();
  fall.rag = null;
  standOn('ground', undefined, routeStart.x);
  select(null);
  climber.visible = !ctrl.mirror; // a collaborative Feet person sees their partner's climber instead
  cam.yaw = 0; cam.look = 0;
}

/* ---- selection & placement ---- */
/** Collaborative rooms: may you move this limb right now? (You may be the Hands or the Feet, or waiting for a partner.) */
export function mayMove(id: LimbId | null, quiet = false) {
  if (!id) return true;
  const why = !ctrl.ready ? ctrl.waitMsg
    : ctrl.limbs === 'hands' && !limbs[id].hand ? 'Your partner moves the feet'
    : ctrl.limbs === 'feet' && limbs[id].hand ? 'Your partner moves the hands' : '';
  if (why && !quiet) toast(why, 'bad');
  return !why;
}
/** Things only the person running the climber does (walking, clips, chalk): not the Feet person of a collaborative climber. */
export function runsClimber(quiet = false) {
  if (!ctrl.ready && !quiet) toast(ctrl.waitMsg, 'bad');
  else if (ctrl.mirror && !quiet) toast('Your partner (on the hands) does that', 'bad');
  return ctrl.ready && !ctrl.mirror;
}

export function select(id: LimbId | null) {
  if (id && !mayMove(id)) return;
  if (id) view.watch = null; // moving a limb: the camera comes back to you
  game.selected = id;
  preview.live = false;
  syncLimbButtons(id);
}

function occupiedBy(h: Hold) {
  const r: LimbId[] = [];
  for (const id of LIMB_IDS) { const l = limbs[id]; if (l.hold === h || (l.anim && l.anim.hold === h)) r.push(id); }
  return r;
}
/**
 * Can this limb use this hold, given its category (Hold.use) and who's already on it?
 * Returns null when allowed, else the reason (shown on the red marker).
 */
/** Why a foot can't use a hand-only hold (each shape shows it: no flat top to stand on). */
const FOOT_NO: Partial<Record<Hold['type'], string>> = {
  top: 'Get your hands over the lip first',
  crimp: 'Too thin and sloping for a foot',
  sloper: 'Too round for a foot: it would slide off',
  pinch: 'Nothing to stand on: that fin is for pinching',
  pocket: 'Too small for a foot: fingers only',
};
export function useRule(id: LimbId, h: Hold): string | null {
  const l = limbs[id], u = h.use;
  if (l.hand && !handsCan(h)) return "Hands can't hold the ground";
  if (!l.hand && !feetCan(h)) return FOOT_NO[h.type] ?? 'Nothing there to stand on';
  if (l.hold === h) return 'Already there';
  const occ = occupiedBy(h).filter(o => o !== id);
  if (!occ.length) return null;
  if (u === 'shared') return occ.length >= 2 ? 'No room for another limb' : null;
  if (u === 'match-hands') return null;      // the summit lip: both hands
  if (u === 'match-feet') return null;       // the ground: both feet
  if (u === 'either') return occ.some(o => limbs[o].hand !== l.hand) ? 'Hand and foot can\'t share that hold' : 'One limb at a time on that hold';
  return 'Only one hand fits on that hold';
}

/** Can this limb go to the spot the player picked? */
export function evaluatePlacement(id: LimbId, hit: RockHit | null): Placement {
  const l = limbs[id];
  if (!hit) return { ok: false, why: 'Pick a spot on the rock' };
  let h = hit.hold;
  if (!h && !hit.ground) {
    let bd = l.hand ? 0.14 : 0.16;
    for (const c of holds) { if (!c.mesh) continue; const d = holdDist(c, hit.point); if (d < bd) { bd = d; h = c; } }
  }
  // Hands and feet both need a real hold (or a ledge / the ground for feet): no standing on bare rock.
  if (!h) {
    if (l.hand) return { ok: false, why: hit.ground ? "Hands can't hold the ground" : 'Nothing to grip there' };
    return { ok: false, why: hit.ground ? 'Too far from the wall' : 'No foothold there' };
  }
  const rule = useRule(id, h);
  if (rule) return { ok: false, why: rule };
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
  if (ctrl.mirror) { // the Feet person: the Hands person runs the climber, so send them the move
    if (id === 'lf' || id === 'rf') for (const f of moveListeners) f(id, h.pos.x, h.pos.y);
    select(null);
    return;
  }
  const remaining = attached().filter(o => o !== id);
  if (!stableWith(remaining)) {
    const lowest = Math.max(...attached().map(o => limbs[o].hold!.y), 0);
    if (lowest < 1.0) {
      // collaborative: the Feet person tried it, so they get the message; the Hands person learns why nothing happened
      if (moveOrigin.partner) { teamMsg.send?.('Grab a hold with a hand first', 'bad'); toast('Your partner needs a hand on first', 'bad'); }
      else toast('Grab a hold with a hand first', 'bad');
      return;
    }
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
  // both hands on the same ledge from below: pull up onto it automatically
  if (l.hand && h.type === 'ledge') {
    const o = limbs[id === 'lh' ? 'rh' : 'lh'], st = standingOn();
    if (o.hold && o.hold.type === 'ledge' && Math.abs(o.hold.y - h.y) < 0.01 && !(st && st.type === 'ledge' && Math.abs(st.y - h.y) < 0.01)) { startMantle(h.y); return; }
  }
  if (!l.hand && h.type === 'ledge') {
    const other = limbs[id === 'lf' ? 'rf' : 'lf'];
    if (other.hold && other.hold.type === 'ledge' && game.checkpoint !== h.y) {
      game.checkpoint = h.y; game.checkpointX = (h.x + other.hold.x) / 2; game.chalk = GRIP.chalkUses;
      toastAll('Checkpoint! Rest on the ledge', 'good');
    }
  }
}

export function release(id: LimbId, msg?: string) {
  const l = limbs[id];
  l.hold = null; l.holdPos = null; l.anim = null;
  if (msg) toast(msg, 'bad');
}

/** Take a hand off its hold to shake out (a free hand recovers fast). Refused if it would make you fall. */
export function letGo(id: LimbId) {
  const l = limbs[id];
  if (game.state !== 'climb' || !l.hand || l.anim || !mayMove(id) || !l.hold) return;
  if (!stableWith(attached().filter(o => o !== id))) { toast("Can't let go: you'd fall", 'bad'); return; }
  release(id);
  select(null);
  toast(`Shaking out the ${l.name.toLowerCase()}`, 'good');
}

/* ---- clips: placed by the player wherever they choose, with a rope-loading cooldown between clips ---- */
/** Start or stop placing a clip (B / the Clip button). */
export function toggleClipMode(on = !game.clipMode) {
  if (game.state !== 'climb') { game.clipMode = false; return; }
  if (on && !runsClimber()) return;
  if (on && game.clipCooldown > 0) { toast(`Next clip in ${fmtWait(game.clipCooldown)}`, 'bad'); return; }
  game.clipMode = on;
  if (on) view.watch = null;
  clipPreview.live = false;
  if (on) {
    select(null);
    // the clip marker starts just above the chest (keyboard users steer it from there)
    clipPreview.x = BF.chest.x; clipPreview.y = BF.chest.y + 0.3; clipPreview.kb = true;
  }
}

const _cp = V();
/** Can a clip go into the rock at wall coords x/y? onRock = false when the pointer is on the ground, a ledge or the lip. */
export function evaluateClip(x: number, y: number, onRock = true): { ok: boolean; why: string } {
  if (!onRock) return { ok: false, why: 'Clip into the rock face' };
  if (y < CLIP.minY) return { ok: false, why: 'Too low: clip higher up' };
  if (y > SUMMIT - 0.2) return { ok: false, why: 'Clip into the face below the lip' };
  if (inSmooth(y)) return { ok: false, why: 'Too smooth to clip here: throw the rope onto a rock feature (T)' };
  if (LEDGES.some(L => onShelf(x) && Math.abs(y - L) < 0.3)) return { ok: false, why: 'Clip into the wall, not the ledge' };
  _cp.set(x, y, surf(x, y));
  if (Math.min(_cp.distanceTo(BF.lSh), _cp.distanceTo(BF.rSh)) > CLIP.reach) return { ok: false, why: 'Out of reach' };
  if (bolts.some(b => Math.hypot(b.x - x, b.y - y) < CLIP.minGap)) return { ok: false, why: 'Too close to another clip' };
  return { ok: true, why: '' };
}

/** Where you are on the rock right now (to come back to after a fall), or null if you're not on it. */
export function myStance(): Stance | null {
  if (game.state !== 'climb') return null;
  const held: Partial<Record<LimbId, Hold>> = {};
  for (const id of LIMB_IDS) { const l = limbs[id], h = l.anim ? l.anim.hold : l.hold; if (h) held[id] = h; }
  return Object.keys(held).length ? { holds: held, P: body.P.clone() } : null;
}
/** Place a clip at wall coords x/y. Remembers your stance there: a fall caught by this clip puts you back in it. */
export function placeClip(x: number, y: number, onRock = true) {
  if (game.state !== 'climb') return false;
  if (game.clipCooldown > 0) { toast(`Next clip in ${fmtWait(game.clipCooldown)}`, 'bad'); return false; }
  const ev = evaluateClip(x, y, onRock);
  if (!ev.ok) { toast(ev.why, 'bad'); return false; }
  addClip(x, y, myStance(), -1);
  game.clipCooldown = CLIP.cooldown;
  game.clipMode = false; clipPreview.live = false;
  game.started = true;
  toastAll('Clipped ✓', 'good');
  return true;
}

export function chalkUp() {
  if (game.state !== 'climb' || game.chalk <= 0 || !runsClimber()) return;
  game.chalk--;
  for (const id of ['lh', 'rh'] as LimbId[]) { limbs[id].grip = Math.min(100, limbs[id].grip + GRIP.chalkBoost); chalkPuff(limbs[id].eff); }
  game.pumpWarned = false;
  toast('Chalked up', 'good');
}

/* ---- climbing physics ---- */
/** How long each hand has been on its current hold (the comfort/numbness timer), and which hold that is. */
const onHold = { lh: { hold: null as Hold | null, t: 0 }, rh: { hold: null as Hold | null, t: 0 } };
const _sh = V();
/**
 * Is this hand resting the way a person naturally would? A big hold, the elbow naturally bent (not stretched, not
 * cramped), around shoulder height and not far out to the side, the feet carrying the weight on two holds below the
 * hips, balanced, and the other three limbs on. (GRIP.comfort)
 */
function comfortable(id: 'lh' | 'rh', d: number, balanced: boolean) {
  const C = GRIP.comfort, l = limbs[id], h = l.hold!;
  if (!C.holds.includes(h.type) || d > C.maxDrain || !balanced) return false;
  if (LIMB_IDS.some(o => !limbs[o].hold || limbs[o].anim)) return false; // three other limbs on, nothing moving
  if (!['lf', 'rf'].every(f => limbs[f as LimbId].hold!.y < body.P.y - 0.3)) return false; // both feet below the hips
  const sh = _sh.copy(rootOf(id, BF)), hp = l.holdPos!;
  const dist = hp.distanceTo(sh) / ARM, up = hp.y - sh.y, out = (hp.x - sh.x) * l.side;
  return dist >= C.reach[0] && dist <= C.reach[1] && up >= C.up[0] && up <= C.up[1] && out <= C.side;
}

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
  if (off > 0.35) { game.balanceT += dt; if (game.balanceT > 1.2) { toastAll('Off balance! Shift your weight', 'bad'); game.balanceT = -3; } }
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
      // Holding on costs grip: hard positions fast, easy ones slowly (at least GRIP.holdMin). A hand recovers off the
      // rock (shaking out, or standing with hands free); in a truly comfortable position it regenerates slightly for a
      // few seconds, then held there longer it goes numb and drains, slowly more (GRIP.comfort).
      const timer = onHold[id as 'lh' | 'rh'];
      if (timer.hold !== h) { timer.hold = h; timer.t = 0; }
      timer.t += dt;
      const raw = GRIP.drain * share * q, C = GRIP.comfort;
      let rate = -Math.max(GRIP.holdMin, raw);
      if (comfortable(id as 'lh' | 'rh', raw, imb <= 1.0001)) {
        const t = timer.t;
        if (t < C.fresh) rate = C.regen;
        else if (t < C.fade) rate = C.regen * (1 - (t - C.fresh) / (C.fade - C.fresh));
        else {
          rate = -lerp(GRIP.holdMin, C.numbMax, clamp((t - C.fade) / (C.numbFull - C.fade), 0, 1));
          if (!game.numbWarned) { game.numbWarned = true; toast(isCoarse ? 'Your hand is going numb: move it, or tap Let go to shake out' : 'Your hand is going numb: move it, or shake out (X)', 'bad'); }
        }
      }
      l.grip += rate * dt;
      if (l.grip <= 0) { l.grip = 0; release(id, (id === 'lh' ? 'Left' : 'Right') + ' hand pumped out!'); return; }
    } else { l.grip += GRIP.freeRegen * dt; onHold[id as 'lh' | 'rh'].hold = null; } // off the rock: the timer starts again next hold
    l.grip = Math.min(100, l.grip);
  }
  const minGrip = Math.min(limbs.lh.grip, limbs.rh.grip);
  if (minGrip < 25 && !game.pumpWarned) { game.pumpWarned = true; toast(isCoarse ? 'Forearms pumping! Tap Let go to shake out a hand, or chalk up' : 'Forearms pumping! Shake out a hand (X) or chalk up (C)', 'bad'); }
  if (minGrip > 50) game.pumpWarned = false;

}

const _tg = V(), _off = V();
export function updateClimb(dt: number, t: number) {
  if (game.clipCooldown > 0) game.clipCooldown = Math.max(0, game.clipCooldown - dt);
  for (const id of LIMB_IDS) {
    const l = limbs[id];
    if (l.anim) { l.anim.t += dt / l.anim.dur; if (l.anim.t >= 1) attach(id, l.anim.hold); if (game.state !== 'climb') return; }
  }
  if (!ctrl.mirror) climbPhysics(dt); // the Feet person's climber copies the Hands person's (no physics of its own)
  // on the start screen too: the climber is placed and posed there (e.g. moved to your lane when you join a room),
  // so what you and the others see matches where you really are
  if (game.state !== 'climb' && game.state !== 'title') return;

  const c = currentContacts();
  // A limb being moved with the arrow keys: the body leans to follow it (its hold still counts for physics until placed).
  const aim = kbAim.active && kbAim.limb && !limbs[kbAim.limb].anim ? kbAim.limb : null;
  if (aim) c[aim] = kbAim.p;
  // collaborative: the foot your Feet partner is steering follows their pointer too (and the body leans with it)
  const raim = !ctrl.mirror && remoteAim.limb && remoteAim.limb !== aim && performance.now() < remoteAim.until && !limbs[remoteAim.limb].anim ? remoteAim.limb : null;
  if (raim) c[raim] = remoteAim.p;
  body.target.copy(solveBody(c, body.P).P);
  body.P.lerp(body.target, 1 - Math.exp(-dt * 7));
  body.P.z = bodyZ(body.P.x, body.P.y);
  const P = body.P.clone();
  P.x += Math.sin(t * 2.2) * body.sway;
  P.y += Math.sin(t * 1.6) * 0.006; // breathing
  bodyFrame(P, c, BF);

  for (const id of LIMB_IDS) {
    const l = limbs[id];
    if (id === aim || id === raim) {
      l.eff.lerp(id === aim ? kbAim.p : remoteAim.p, 1 - Math.exp(-dt * KEYAIM.follow));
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
