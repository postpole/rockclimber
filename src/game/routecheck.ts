/**
 * Step E of route generation: play the route with a fast greedy bot (no animation, real reach and placement rules)
 * and, wherever it gets stuck or would pump out, add a helper hold (an "either" edge, or a jug for a rest).
 * Deterministic, so the same seed still gives the same route. Keeps the CLAUDE.md promise that a greedy bot
 * reaches the top with zero falls.
 */
import { V, clamp } from '../core/math';
import { GRIP, SUMMIT, LEVEL_NO, JUMP, TOWERS, TOWER } from '../config';
import { catchStance, jumpTargets, jumpingLevel } from './jump';
import { overhang } from '../world/terrain';
import { holds, FLAT_TYPES, HOLD_TYPES, removeLastHold, handsCan, feetCan } from '../world/holds';
import { placeHold, routeStart } from '../world/route';
import { limbs, body, LIMB_IDS, contactPos, currentContacts, solveBody, bodyFrame, BF } from '../climber/body';
import { evaluatePlacement, standOn } from './rules';
import type { Hold, LimbId } from '../types';

export interface RouteCheck { ok: boolean; moves: number; helpers: number; ms: number; helperYs: number[]; stuckAt?: number; stance?: string }

const Q: Record<string, number> = { ledge: 0.3, top: 1, bar: 0.3, jug: 0.3, horn: 0.25, rail: 0.2, edge: 0.15, chip: 0.1, pinch: 0.1, pocket: 0.05, sloper: -0.05, crimp: -0.1 };
// seconds a human takes per move, for the grip estimate (from level 2 on a little slower: people (and the play-test bot)
// fiddle more on small holds; level 1 keeps its original value so its wall stays the same)
const MOVE_TIME = LEVEL_NO > 1 ? 1.3 : 1.1;

function held(id: LimbId) { return limbs[id].hold; }
function setLimb(id: LimbId, h: Hold | null) {
  const l = limbs[id]; l.anim = null; l.hold = h; l.holdPos = h ? contactPos(h, id) : null;
  if (l.holdPos) l.eff.copy(l.holdPos);
}
function settle() { body.P.copy(solveBody(currentContacts(), body.P).P); bodyFrame(body.P, currentContacts(), BF); }

/** How much weight the arms carry right now (0..1), mirroring climbPhysics(): feet below the hips carry weight. */
function armLoad() {
  const P = body.P;
  let f = 0;
  for (const id of ['lf', 'rf'] as LimbId[]) { const h = held(id); if (h) f += clamp((P.y - h.y - 0.1) / 0.5, 0, 1) * HOLD_TYPES[h.type].foot * 0.45; }
  return 1 - Math.min(f * steepFeet(), 0.9);
}
/**
 * Overhangs take weight off the feet, as in climbPhysics(). Modelled from level 2 on (roofs, steep bands); level 1
 * keeps its original model, so its wall (helpers included) stays exactly the same.
 */
function steepFeet() { return LEVEL_NO > 1 ? clamp(1 - Math.max(0, overhang(body.P.x, body.P.y)) * 1.1, 0.25, 1) : 1; }
/** Grip a hand on hold h loses per second carrying `share` of the body (holding on always costs at least holdMin). */
function drainOn(h: Hold, share: number) {
  let q = HOLD_TYPES[h.type].hand; if (h.type === 'sloper' && h.y < body.P.y + 0.75) q *= 1.6;
  return Math.max(GRIP.holdMin, GRIP.drain * share * q);
}
/**
 * Shake out a tired hand like a player would (X): let go with it while the other three limbs hold, until it's nearly
 * full again; the other hand carries the whole arm load meanwhile. Only if that hand can afford it.
 */
function shakeOut(grip: Record<'lh' | 'rh', number>) {
  const weak = grip.lh <= grip.rh ? 'lh' : 'rh', other = weak === 'lh' ? 'rh' : 'lh';
  const ho = held(other);
  if (!held(weak) || !ho || !(held('lf') || held('rf'))) return false;
  const t = (98 - grip[weak]) / GRIP.freeRegen, cost = drainOn(ho, armLoad()) * t;
  if (grip[other] - cost < 30) return false;
  grip[weak] = 98; grip[other] -= cost;
  return true;
}

/** Rough grip change over one move, mirroring climbPhysics(): feet below the hips carry weight. */
function gripStep(grip: Record<'lh' | 'rh', number>) {
  const P = body.P;
  let f = 0;
  for (const id of ['lf', 'rf'] as LimbId[]) { const h = held(id); if (h) f += clamp((P.y - h.y - 0.1) / 0.5, 0, 1) * HOLD_TYPES[h.type].foot * 0.45; }
  f = Math.min(f * steepFeet(), 0.9);
  const hands = (['lh', 'rh'] as const).filter(id => held(id));
  if (!hands.length) f = 1;
  for (const id of ['lh', 'rh'] as const) {
    const h = held(id);
    if (!h) { grip[id] = Math.min(100, grip[id] + GRIP.freeRegen * MOVE_TIME); continue; }
    grip[id] -= drainOn(h, (1 - f) / hands.length) * MOVE_TIME;
  }
}


/**
 * A move the bot will make: valid, the other limbs still hold on, and at least minRise above where that limb is
 * (0.12 for normal upward moves; negative for a step down/sideways to get out of a dead end).
 */
function canTake(id: LimbId, h: Hold, minRise = 0.12) {
  // (a foot that's off the rock, after a jump catch on levels 3-4, hangs below the hips; level 1 never has one)
  const l = limbs[id], cy = l.hold ? l.hold.y : l.hand ? body.P.y : LEVEL_NO > 1 ? body.P.y - 1.2 : 0;
  if (banned && banned.id === id && banned.h === h) return false;
  if (h === l.hold || h.y < cy + minRise || h.y > cy + 1.3 || h.type === 'ground') return false;
  const rest = LIMB_IDS.filter(o => o !== id && limbs[o].hold);
  if (!rest.some(o => limbs[o].hand || FLAT_TYPES.has(limbs[o].hold!.type))) return false;
  // standing with both hands free (ground, ledge): get a hand on the wall before stepping a foot up
  if (!l.hand && !limbs.lh.hold && !limbs.rh.hold) return false;
  // feet stay below the hands (feet up level with your hands is a dead end: nothing left to reach)
  if (!l.hand && !FLAT_TYPES.has(h.type)) {
    const lowHand = Math.min(limbs.lh.hold?.y ?? 99, limbs.rh.hold?.y ?? 99);
    if (h.y > lowHand - 0.25) return false;
  }
  return evaluatePlacement(id, { point: h.pos, hold: h }).ok;
}

/**
 * The reference bot's next move (also used by automated play-tests via window.__game.botMove):
 * the best upward move, or if there's none, a step down/sideways that opens one up (like a climber backing off).
 */
export function bestMove(): { id: LimbId; h: Hold } | null {
  const k = stanceKey();
  visits.set(k, (visits.get(k) ?? 0) + 1);
  return freeFootMove() ?? upMove() ?? escapeMove();
}
/**
 * Levels 3-4: hanging with a foot off the rock (after a jump catch), get it on first: the best foothold it can reach
 * below the hips. (Level 1 never has a free foot mid-climb.)
 */
function freeFootMove(): { id: LimbId; h: Hold } | null {
  if (LEVEL_NO < 2) return null;
  const P = body.P;
  for (const id of ['lf', 'rf'] as LimbId[]) {
    if (held(id) || limbs[id].anim) continue;
    const side = id === 'lf' ? -1 : 1, tx = P.x + side * 0.15, ty = P.y - 0.7;
    const c = holds.filter(h => feetCan(h) && h.type !== 'ground' && h.y < P.y - 0.2 && h.y > P.y - 1.2 && Math.abs(h.x - tx) < 0.65)
      .sort((p, q) => Math.abs(p.y - ty) + Math.abs(p.x - tx) - Math.abs(q.y - ty) - Math.abs(q.x - tx));
    for (const h of c) if (evaluatePlacement(id, { point: h.pos.clone(), hold: h }).ok) return { id, h };
  }
  return null;
}

/** Stances the bot has been in (and how often), so backing off can't loop forever. */
const visits = new Map<string, number>();
const stanceKey = () => LIMB_IDS.map(id => limbs[id].hold?.id ?? -1).join(',');
export function resetBotMemory() { visits.clear(); }

/**
 * Level 4 (solo): below a tower crossing, head for the tower the route arrives on (like a player who sees the chasm
 * coming); past it, stay on the other tower. The x the route wants at height y, or null away from the towers.
 */
function towerAim(y: number) {
  for (const t of TOWERS) {
    if (y > t.y - TOWER.below - 2.4 && y <= t.y + 0.3) return t.x + t.from * TOWER.side;
    if (y > t.y + 0.3 && y < t.y + TOWER.above) return t.x - t.from * TOWER.side;
  }
  return null;
}

function upMove(): { id: LimbId; h: Hold } | null {
  const P = body.P;
  let best: { id: LimbId; h: Hold; sc: number } | null = null;
  for (const id of LIMB_IDS) {
    const l = limbs[id], cur = l.hold, cy = cur ? cur.y : l.hand ? P.y : 0;
    for (const h of holds) {
      if (h.y < cy + 0.12 || h.y > cy + 1.3) continue; // cheap pre-filter before the full check
      if (!canTake(id, h)) continue;
      const lag = l.hand ? P.y + 0.9 - cy : P.y - 0.5 - cy;
      let sc = (h.y - cy) * 0.6 + lag * 0.8 + (Q[h.type] ?? 0) - Math.abs(h.x - P.x - l.side * 0.2) * 0.5;
      const ax = TOWERS.length ? towerAim(h.y) : null;
      if (ax != null) sc -= Math.max(0, Math.abs(h.x - ax) - 0.4) * 0.9;
      if (!best || sc > best.sc) best = { id, h, sc };
    }
  }
  return best;
}

const _saveP = V();
/** No upward move: try each down/sideways move, keep the one after which the best upward move gains the most. */
function escapeMove(): { id: LimbId; h: Hold } | null {
  const saved = LIMB_IDS.map(id => [limbs[id].hold, limbs[id].holdPos] as const);
  _saveP.copy(body.P);
  let best: { id: LimbId; h: Hold; sc: number } | null = null;
  for (const id of LIMB_IDS) {
    const l = limbs[id], cur = l.hold, cy = cur ? cur.y : l.hand ? body.P.y : 0;
    if (!cur) continue;
    for (const h of holds) {
      if (h.y < cy - 0.6 || h.y > cy + 0.12 || Math.abs(h.x - cur.x) > 1.0) continue;
      if (!canTake(id, h, -0.6)) continue;
      l.hold = h; l.holdPos = contactPos(h, id); settle();
      const next = (visits.get(stanceKey()) ?? 0) >= 2 ? null : upMove(); // been here twice already: a loop
      // the follow-up must not just undo this step
      if (next && !(next.id === id && next.h === cur)) {
        const sc = next.h.y - (limbs[next.id].hold?.y ?? body.P.y) - (cy - h.y) * 0.5;
        if (!best || sc > best.sc) best = { id, h, sc };
      }
      l.hold = cur; l.holdPos = saved[LIMB_IDS.indexOf(id)][1];
      body.P.copy(_saveP); bodyFrame(body.P, currentContacts(), BF);
    }
  }
  return best;
}

/**
 * Where a helper goes when the bot is stuck: for the feet if they lag behind, else for a hand above the highest hand.
 * Tries a spread of spots (the exact one may be crowded or in a ledge's no-hold band).
 */
const helperYs: number[] = [];
function addHelper(n: number, rest: boolean): boolean {
  const P = body.P, side = n % 2 ? 1 : -1;
  const hy = Math.max(held('lh')?.y ?? P.y + 0.75, held('rh')?.y ?? P.y + 0.75);
  // the lowest foot is what pins the hips down
  const low = (['lf', 'rf'] as LimbId[]).filter(id => held(id)).sort((p, q) => held(p)!.y - held(q)!.y)[0];
  const fy = low ? held(low)!.y : 0;
  const handYs = rest ? [hy + 0.2, hy + 0.05] : [hy + 0.42, hy + 0.3, hy + 0.55, hy + 0.2];
  const footYs = [fy + 0.45, fy + 0.35, fy + 0.6, fy + 0.25, P.y - 0.55];
  const ys = !rest && P.y - fy > 0.65 && n % 3 !== 2 ? footYs.concat(handYs) : handYs.concat(footYs);
  for (const y of ys) for (const dx of [0.18, -0.18, 0.36, -0.36, 0, 0.54, -0.54]) {
    if (y > SUMMIT - 0.35) continue;
    const h = placeHold(P.x + side * dx, y, rest ? 'jug' : 'edge', 0.15);
    if (!h) continue;
    // keep it only if some limb can use it right now (and still be held on by the others)
    const usable = LIMB_IDS.some(id => canTake(id, h));
    if (usable) { helperYs.push(+h.y.toFixed(1)); return true; }
    removeLastHold();
  }
  // from level 2 on (roofs, steep bands): none of those spots works, so look wider and higher, with a jug
  if (LEVEL_NO > 1) for (let y = hy + 0.1; y <= hy + 0.8; y += 0.1) for (const dx of [0.1, -0.1, 0.3, -0.3, 0.5, -0.5, 0.7, -0.7, 0.9, -0.9]) {
    if (y > SUMMIT - 0.35) continue;
    const h = placeHold(P.x + dx, y, 'jug', 0.15);
    if (!h) continue;
    if (LIMB_IDS.some(id => canTake(id, h))) { helperYs.push(+h.y.toFixed(1)); return true; }
    removeLastHold();
  }
  // …and the same for a foot (a foot stuck low pins the hips, e.g. just under the summit among hand-only holds), packed
  // in a little closer if need be
  if (LEVEL_NO > 1) for (let y = fy + 0.2; y <= P.y - 0.3; y += 0.1) for (const dx of [0.2, -0.2, 0.4, -0.4, 0.6, -0.6, 0.8, -0.8]) {
    const h = placeHold(P.x + dx, y, 'edge', 0.1);
    if (!h) continue;
    if (canTake('lf', h) || canTake('rf', h)) { helperYs.push(+h.y.toFixed(1)); return true; }
    removeLastHold();
  }
  return false;
}

/**
 * Levels 3-4: below a jump band (or, level 4, at a tower crossing) with both feet on, jump to the nearest hold past it
 * a hand can catch (jumpTargets() in jump.ts), and hang from it as the game does (catchStance()), feet free.
 */
function simJump(grip: Record<'lh' | 'rh', number>) {
  if (!jumpingLevel() || !held('lf') || !held('rf')) return false;
  bodyFrame(body.P, currentContacts(), BF);
  const cands = jumpTargets((BF.lSh.x + BF.rSh.x) / 2, (BF.lSh.y + BF.rSh.y) / 2);
  for (const h of cands) {
    const st = catchStance(h);
    if (!st) continue;
    for (const id of LIMB_IDS) setLimb(id, st.map[id] ?? null);
    body.P.copy(st.P); settle();
    for (const id of ['lh', 'rh'] as const) if (st.map[id]) grip[id] = Math.max(5, grip[id] - JUMP.catchCost);
    feetOnAfterCatch();
    return true;
  }
  return false;
}

/** Hanging after a catch: put each foot on the best foothold it can reach below the hips, as a climber would at once. */
export function feetOnAfterCatch() {
  for (const id of ['lf', 'rf'] as LimbId[]) {
    if (held(id)) continue;
    const P = body.P, side = id === 'lf' ? -1 : 1;
    const c = holds.filter(h => feetCan(h) && h.y < P.y - 0.25 && h.y > P.y - 1.15 && Math.abs(h.x - (P.x + side * 0.15)) < 0.6)
      .sort((p, q) => Math.abs(p.y - (P.y - 0.7)) + Math.abs(p.x - (P.x + side * 0.15)) - Math.abs(q.y - (P.y - 0.7)) - Math.abs(q.x - (P.x + side * 0.15)));
    for (const h of c) if (evaluatePlacement(id, { point: h.pos.clone(), hold: h }).ok) { setLimb(id, h); settle(); break; }
  }
}

/**
 * Levels 2-4, the last resort when stuck with no helper that fits: a foot stepped up too high pins the hips (with
 * nothing else in reach), so step the highest foot down to a foothold below it, as a climber would, and carry on.
 */
let banned: { id: LimbId; h: Hold } | null = null; // the hold a foot stepped down from: not again until a hand moves
function unwedge() {
  const feet = (['lf', 'rf'] as LimbId[]).filter(id => held(id)).sort((p, q) => held(q)!.y - held(p)!.y);
  for (const id of feet) {
    const cur = held(id)!;
    const c = holds.filter(h => h !== cur && feetCan(h) && h.type !== 'ground' && h.y < cur.y - 0.2 && h.y > cur.y - 0.9 && Math.abs(h.x - cur.x) < 1)
      .sort((p, q) => q.y - p.y);
    for (const h of c) if (canTake(id, h, -0.9)) { setLimb(id, h); settle(); banned = { id, h: cur }; return true; }
  }
  return false;
}

/** What the bot was holding when it gave up (for debugging a seed). */
function stance() { return LIMB_IDS.map(id => `${id}:${held(id) ? held(id)!.type + '@' + held(id)!.x.toFixed(2) + ',' + held(id)!.y.toFixed(2) : '-'}`).join(' '); }

/**
 * Validate the route: play it from the ground, adding helpers where the bot gets stuck. Helpers change the wall the
 * bot sees earlier on too, so repeat from the ground until a whole pass needs no new helper: that final pass is
 * exactly the climb the reference bot makes on the finished wall.
 */
export function validateRoute(maxHelpers = 60): RouteCheck {
  const t0 = performance.now();
  helperYs.length = 0;
  let total = 0, r: RouteCheck = { ok: false, moves: 0, helpers: 0, ms: 0, helperYs };
  for (let pass = 0; pass < 8; pass++) {
    r = runPass(maxHelpers - total);
    total += r.helpers;
    if (!r.ok || r.helpers === 0) break;
  }
  return { ...r, helpers: total, ms: performance.now() - t0, helperYs };
}

function runPass(maxHelpers: number): RouteCheck {
  const t0 = performance.now();
  standOn('ground', undefined, routeStart.x);
  settle();
  resetBotMemory();
  const grip = { lh: 100, rh: 100 };
  let moves = 0, helpers = 0, chalk = GRIP.chalkUses, unwedges = 0;
  banned = null;
  while (moves < 700) {
    if (held('lh')?.type === 'top' || held('rh')?.type === 'top') return { ok: true, moves, helpers, ms: performance.now() - t0, helperYs };
    // both hands on a ledge: the game mantles you onto it
    const a = held('lh'), b = held('rh');
    if (a && b && a.type === 'ledge' && b.type === 'ledge' && !(held('lf')?.type === 'ledge')) {
      standOn('ledge', a.y, (a.x + b.x) / 2); settle(); chalk = GRIP.chalkUses; continue;
    }
    const mv = bestMove();
    if (!mv || (visits.get(stanceKey()) ?? 0) > 3) {
      resetBotMemory();
      if (simJump(grip)) { moves++; continue; } // levels 3-4: a blank band above, jump across it
      if (helpers >= maxHelpers || !addHelper(helpers, false)) {
        if (LEVEL_NO > 1 && unwedges < 4 && unwedge()) { unwedges++; moves++; continue; }
        return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
      }
      helpers++; continue;
    }
    setLimb(mv.id, mv.h); settle(); moves++;
    if (limbs[mv.id].hand) banned = null;
    gripStep(grip);
    // a tired hand: shake it out where the other three limbs hold (twice covers both hands), else chalk up
    for (let k = 0; k < 2 && Math.min(grip.lh, grip.rh) < 75; k++) if (!shakeOut(grip)) break;
    if (Math.min(grip.lh, grip.rh) < 40 && chalk > 0) { chalk--; grip.lh = Math.min(100, grip.lh + GRIP.chalkBoost); grip.rh = Math.min(100, grip.rh + GRIP.chalkBoost); }
    // (from level 2 on the margin is wider: a rest goes in before the arms are spent, since a player can't climb as
    // exactly as this bot; level 1 keeps its original margin)
    if (Math.min(grip.lh, grip.rh) <= (LEVEL_NO > 1 ? 20 : 5)) {
      // would pump out here: give this stretch a rest jug and assume the climber shakes out on it
      if (helpers >= maxHelpers) return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
      addHelper(helpers, true); helpers++; grip.lh = grip.rh = 60;
    }
  }
  return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
}

