/**
 * Step E of route generation: play the route with a fast greedy bot (no animation, real reach and placement rules)
 * and, wherever it gets stuck or would pump out, add a helper hold (an "either" edge, or a jug for a rest).
 * Deterministic, so the same seed still gives the same route. Keeps the CLAUDE.md promise that a greedy bot
 * reaches the top with zero falls.
 */
import { clamp } from '../core/math';
import { GRIP, SUMMIT } from '../config';
import { holds, FLAT_TYPES, HOLD_TYPES, removeLastHold } from '../world/holds';
import { placeHold, routeStart } from '../world/route';
import { bolts } from '../world/bolts';
import { limbs, body, LIMB_IDS, contactPos, currentContacts, solveBody, bodyFrame, BF } from '../climber/body';
import { evaluatePlacement, standOn } from './rules';
import type { Hold, LimbId } from '../types';

export interface RouteCheck { ok: boolean; moves: number; helpers: number; ms: number; helperYs: number[]; stuckAt?: number; stance?: string }

const Q: Record<string, number> = { ledge: 0.3, top: 1, bar: 0.3, jug: 0.3, horn: 0.25, rail: 0.2, edge: 0.15, chip: 0.1, pinch: 0.1, pocket: 0.05, sloper: -0.05, crimp: -0.1 };
const MOVE_TIME = 1.1; // seconds a human takes per move, for the grip estimate

function held(id: LimbId) { return limbs[id].hold; }
function setLimb(id: LimbId, h: Hold | null) {
  const l = limbs[id]; l.anim = null; l.hold = h; l.holdPos = h ? contactPos(h, id) : null;
  if (l.holdPos) l.eff.copy(l.holdPos);
}
function settle() { body.P.copy(solveBody(currentContacts(), body.P).P); bodyFrame(body.P, currentContacts(), BF); }

/** Rough grip change over one move, mirroring climbPhysics(): feet below the hips carry weight. */
function gripStep(grip: Record<'lh' | 'rh', number>) {
  const P = body.P;
  let f = 0;
  for (const id of ['lf', 'rf'] as LimbId[]) { const h = held(id); if (h) f += clamp((P.y - h.y - 0.1) / 0.5, 0, 1) * HOLD_TYPES[h.type].foot * 0.45; }
  f = Math.min(f, 0.9);
  const hands = (['lh', 'rh'] as const).filter(id => held(id));
  if (!hands.length) f = 1;
  for (const id of ['lh', 'rh'] as const) {
    const h = held(id);
    if (!h) { grip[id] = Math.min(100, grip[id] + GRIP.freeRegen * MOVE_TIME); continue; }
    const share = (1 - f) / hands.length;
    let q = HOLD_TYPES[h.type].hand; if (h.type === 'sloper' && h.y < P.y + 0.75) q *= 1.6;
    const d = GRIP.drain * share * q;
    grip[id] = Math.min(100, grip[id] + (GRIP.restRegen * clamp(1 - d / GRIP.restBelow, 0, 1) - d) * MOVE_TIME);
  }
}

function nextBoltX(y: number) { let b = null as null | { x: number; y: number }; for (const k of bolts) if (k.y > y - 0.3 && (!b || k.y < b.y)) b = k; return b && b.y - y < 2.5 ? b.x : body.P.x; }

/** A move the bot will make: upward (0.12–1.3 m above where that limb is), valid, and the other limbs still hold on. */
function canTake(id: LimbId, h: Hold) {
  const l = limbs[id], cy = l.hold ? l.hold.y : l.hand ? body.P.y : 0;
  if (h.y < cy + 0.12 || h.y > cy + 1.3 || h.type === 'ground') return false;
  const rest = LIMB_IDS.filter(o => o !== id && limbs[o].hold);
  if (!rest.some(o => limbs[o].hand || FLAT_TYPES.has(limbs[o].hold!.type))) return false;
  return evaluatePlacement(id, { point: h.pos, hold: h }).ok;
}

/** The reference bot's next move (also used by automated play-tests via window.__game.botMove). */
export function bestMove(): { id: LimbId; h: Hold } | null {
  const P = body.P, tx = nextBoltX(P.y);
  let best: { id: LimbId; h: Hold; sc: number } | null = null;
  for (const id of LIMB_IDS) {
    const l = limbs[id], cur = l.hold, cy = cur ? cur.y : l.hand ? P.y : 0;
    for (const h of holds) {
      if (h.y < cy + 0.12 || h.y > cy + 1.3) continue; // cheap pre-filter before the full check
      if (!canTake(id, h)) continue;
      const lag = l.hand ? P.y + 0.9 - cy : P.y - 0.5 - cy;
      const sc = (h.y - cy) * 0.6 + lag * 0.8 + (Q[h.type] ?? 0) - Math.abs(h.x - P.x - l.side * 0.2) * 0.5 - Math.abs(h.x - tx) * 0.15;
      if (!best || sc > best.sc) best = { id, h, sc };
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
  return false;
}

/** What the bot was holding when it gave up (for debugging a seed). */
function stance() { return LIMB_IDS.map(id => `${id}:${held(id) ? held(id)!.type + '@' + held(id)!.x.toFixed(2) + ',' + held(id)!.y.toFixed(2) : '-'}`).join(' '); }

export function validateRoute(maxHelpers = 60): RouteCheck {
  const t0 = performance.now();
  helperYs.length = 0;
  standOn('ground', undefined, routeStart.x);
  settle();
  const grip = { lh: 100, rh: 100 };
  let moves = 0, helpers = 0, chalk = GRIP.chalkUses;
  while (moves < 700) {
    if (held('lh')?.type === 'top' || held('rh')?.type === 'top') return { ok: true, moves, helpers, ms: performance.now() - t0, helperYs };
    // both hands on a ledge: the game mantles you onto it
    const a = held('lh'), b = held('rh');
    if (a && b && a.type === 'ledge' && b.type === 'ledge' && !(held('lf')?.type === 'ledge')) {
      standOn('ledge', a.y, (a.x + b.x) / 2); settle(); chalk = GRIP.chalkUses; continue;
    }
    const mv = bestMove();
    if (!mv) {
      if (helpers >= maxHelpers || !addHelper(helpers, false)) return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
      helpers++; continue;
    }
    setLimb(mv.id, mv.h); settle(); moves++;
    gripStep(grip);
    if (Math.min(grip.lh, grip.rh) < 40 && chalk > 0) { chalk--; grip.lh = Math.min(100, grip.lh + GRIP.chalkBoost); grip.rh = Math.min(100, grip.rh + GRIP.chalkBoost); }
    if (Math.min(grip.lh, grip.rh) <= 5) {
      // would pump out here: give this stretch a rest jug and assume the climber shakes out on it
      if (helpers >= maxHelpers) return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
      addHelper(helpers, true); helpers++; grip.lh = grip.rh = 60;
    }
  }
  return { ok: false, moves, helpers, ms: performance.now() - t0, helperYs, stuckAt: body.P.y, stance: stance() };
}

