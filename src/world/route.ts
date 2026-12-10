/**
 * Route generation (seeded: the same ROUTE settings always build the same wall).
 *
 *  A. Spine: a guaranteed sequence of hand holds walking up the wall (spineStep apart, alternating sides of a line
 *     that drifts with smooth noise and is pulled back towards the bolts), each with a foot hold 0.9–1.3 m below.
 *  B. Categories along the spine by height: low = jugs/edges/bars and generous feet; mid = hand-only crimps and pockets,
 *     fewer feet; steep = match-hands bars (rests that still cost grip) over sparse feet; high = crimps, slopers,
 *     foot-only chips and rare shared "crux" horns. The ledges themselves are the two-hand slots for the mantle.
 *  C. Distractors: Poisson-disc fill (≥ 0.22 m apart), denser higher up, mixing in wrong categories and dead ends.
 *  D. Rhythm: every restSpacing metres a rest cluster (bar + rail); pump stretches in between.
 *  E. Validation (game/routecheck.ts) then plays the route with a greedy bot and adds helper holds where it gets stuck.
 */
import * as THREE from 'three';
import { mulberry32, hash3, clamp, lerp } from '../core/math';
import { SUMMIT, LEDGES, ROUTE, type RouteConfig } from '../config';
import { scene } from '../render/stage';
import { jitterGeo, faceColors, vcMat, faceRockColor, RC } from '../render/materials';
import { CRACKS, crackX, surf, lipFrontZ } from './terrain';
import { holds, addHold, ledgeMeshes } from './holds';
import { bolts } from './bolts';
import type { Hold, HoldType } from '../types';

/** The spine holds (for debugging/tests: window.__game.spine). */
export const spine: Hold[] = [];
/** Where the climber starts on the ground: under the first spine hold. */
export const routeStart = { x: 0 };

type Zone = 'low' | 'mid' | 'steep' | 'high';
const zoneOf = (y: number): Zone => (y < 5 ? 'low' : y > 10.2 && y < 14.8 ? 'steep' : y > 17 ? 'high' : 'mid');
/** Holds can't sit in the band around a ledge shelf. */
const inLedgeBand = (y: number) => LEDGES.some(L => y > L - 0.28 && y < L + 0.34);

function pick(r: () => number, table: [HoldType, number][]): HoldType {
  let sum = 0; for (const [, w] of table) sum += Math.max(0, w);
  let t = r() * sum;
  for (const [k, w] of table) { t -= Math.max(0, w); if (t <= 0) return k; }
  return table[table.length - 1][0];
}

/** Is there a wall hold within dmin of (x, y)? Ledge/ground/top rows don't count. */
export function crowded(x: number, y: number, dmin: number) {
  for (const h of holds) if (h.mesh && Math.hypot(h.x - x, h.y - y) < dmin + h.halfLen * 0.8) return true;
  return false;
}

/** Add a wall hold near (x, y), nudging it a little if the exact spot is crowded. */
export function placeHold(x: number, y: number, type: HoldType, dmin = 0.22): Hold | null {
  const long = type === 'bar' || type === 'rail' ? 0.22 : 0;
  for (const [dx, dy] of [[0, 0], [0.09, 0], [-0.09, 0], [0, 0.07], [0, -0.07], [0.18, 0], [-0.18, 0], [0.12, 0.08], [-0.12, -0.08]]) {
    const hx = x + dx, hy = y + dy;
    if (Math.abs(hx) > 2.7 - long || hy < 0.3 || hy > SUMMIT - 0.3 || inLedgeBand(hy)) continue;
    if (crowded(hx, hy, dmin + long)) continue;
    return addHold(hx, hy, type);
  }
  return null;
}

function buildFlatHolds() {
  // ledges (checkpoints): rough shelves of rock you can stand on, and grab from below to mantle onto
  for (const L of LEDGES) {
    for (let x = -2.8; x <= 2.81; x += 0.62) {
      let g: THREE.BufferGeometry = new THREE.BoxGeometry(0.78, 0.2, 0.5, 2, 1, 2);
      jitterGeo(g, 0.06, 90 + x * 10 + L);
      g = faceColors(g, (cen, c, _i, nn) => { faceRockColor(cen.x * 2 + x, cen.y + L, cen.z, nn.x, nn.y, nn.z, c, false); if (nn.y > 0.5) c.lerp(RC.dust, 0.3); });
      const m = new THREE.Mesh(g, vcMat());
      let zb = -99;
      for (const dx of [-0.39, 0, 0.39]) for (const dy of [-0.1, 0, 0.1]) zb = Math.max(zb, surf(x + dx, L + dy));
      m.position.set(x, L - 0.02, zb + 0.1);
      m.rotation.set(0, 0, (hash3(x, L, 0, 4) - 0.5) * 0.06);
      m.castShadow = true; m.receiveShadow = true;
      m.userData.ledgeY = L + 0.08;
      scene.add(m); ledgeMeshes.push(m);
    }
    for (let x = -2.7; x <= 2.71; x += 0.25) {
      let zb = -99;
      for (const dx of [-0.15, 0, 0.15]) for (const dy of [0, 0.15, 0.3]) zb = Math.max(zb, surf(x + dx, L + dy));
      addHold(x, L + 0.08, 'ledge', zb + 0.17);
    }
  }
  for (let x = -3; x <= 3.01; x += 0.25) addHold(x, 0.02, 'ground', surf(x, 0) + 0.32);
  for (let x = -2.7; x <= 2.71; x += 0.3) addHold(x, SUMMIT + 0.1, 'top', lipFrontZ(x) - 0.12);
}

/** Step B: what a spine hand hold is, by height and difficulty. */
function spineHandType(y: number, r: () => number, c: RouteConfig): HoldType {
  const D = c.difficulty, z = zoneOf(y);
  if ((z === 'high' || z === 'mid') && r() < c.cruxFreq) return 'horn';
  if (z === 'low') return pick(r, [['jug', 0.45 - 0.2 * D], ['edge', 0.35], ['bar', 0.2], ['crimp', 0.15 * D]]);
  if (z === 'steep') return pick(r, [['bar', 0.45], ['jug', 0.35 - 0.15 * D], ['edge', 0.2 + 0.1 * D], ['pocket', 0.1 * D]]);
  if (z === 'mid') return pick(r, [['edge', 0.3], ['crimp', 0.2 + 0.2 * D], ['pocket', 0.15], ['pinch', 0.1], ['jug', 0.25 - 0.15 * D]]);
  return pick(r, [['crimp', 0.3 + 0.2 * D], ['sloper', 0.25], ['edge', 0.25 - 0.1 * D], ['pinch', 0.1], ['jug', 0.1 - 0.08 * D]]);
}
function spineFootType(y: number, r: () => number, c: RouteConfig): HoldType {
  const D = c.difficulty, z = zoneOf(y + 1);
  if (z === 'low') return pick(r, [['chip', 0.45], ['edge', 0.35], ['jug', 0.2]]);
  if (z === 'high') return pick(r, [['chip', 0.8], ['edge', 0.2 - 0.1 * D]]);
  return pick(r, [['chip', 0.65 + 0.2 * D], ['edge', 0.35 - 0.2 * D]]);
}
/** How likely a spine move gets no foot hold of its own. */
function footSkip(y: number, c: RouteConfig) {
  const z = zoneOf(y);
  return z === 'low' ? c.footSparsity * 0.3 : z === 'steep' ? Math.min(0.85, c.footSparsity + 0.2) : c.footSparsity;
}

/** The x of the next bolt above y (the line the spine is pulled back to, so bolts can be clipped). */
function boltLineX(y: number) {
  let best = 0, bd = 1e9;
  for (const b of bolts) if (b.y > y - 0.5 && b.y - y < bd) { bd = b.y - y; best = b.x; }
  return best;
}

export function generateRoute(c: RouteConfig = ROUTE) {
  const r = mulberry32(c.seed);
  spine.length = 0;
  buildFlatHolds();

  // A + B + D: the spine, its categories, and rest clusters
  const ph1 = r() * 10, ph2 = r() * 10;
  let y = 1.55 + r() * 0.15, side = r() < 0.5 ? -1 : 1, nextRest = c.restSpacing, skipped = 0, step = 0;
  while (y < SUMMIT - 0.5) {
    // the ledge is the hold here: next spine hold is reachable when standing on the ledge
    const L = LEDGES.find(L => y > L - 0.32 && y < L + 0.95);
    if (L != null) { y = L + 1.0 + r() * 0.25; nextRest = Math.max(nextRest, y + c.restSpacing * 0.6); continue; }
    // the line drifts with smooth noise and is pulled back to the bolts every few moves
    const drift = Math.sin(y * 0.55 + ph1) * 0.9 + Math.sin(y * 1.3 + ph2) * 0.35;
    const lineX = step % 3 === 2 ? lerp(drift, boltLineX(y), 0.7) : lerp(drift, boltLineX(y), 0.35);
    const x = clamp(lineX, -2.1, 2.1);
    const rest = y >= nextRest;
    const hand = placeHold(x + side * (0.12 + r() * 0.12), y, rest ? 'bar' : spineHandType(y, r, c), 0.2);
    if (hand) { if (!spine.length) routeStart.x = clamp(x, -2.4, 2.4); spine.push(hand); }
    const fy = y - (0.9 + r() * 0.4);
    if (rest) {
      nextRest = y + c.restSpacing;
      const rail = fy > 0.35 ? placeHold(x, fy, 'rail', 0.2) : null;
      if (rail) spine.push(rail);
      skipped = 0;
    } else if (fy > 0.35 && (skipped >= 1 || r() >= footSkip(y, c))) {
      const f = placeHold(x + side * (0.08 + r() * 0.2), fy, spineFootType(fy, r, c), 0.2);
      if (f) spine.push(f);
      skipped = 0;
    } else skipped++;
    y += lerp(c.spineStep[0], c.spineStep[1], r());
    side = -side; step++;
  }

  // C: distractors. Cracks hide good edges, the rest is a Poisson-disc fill that gets denser (and meaner) higher up.
  for (const cr of CRACKS) for (let cy = cr.y0 + 0.2; cy < cr.y1; cy += 0.5 + r() * 0.35) {
    if (r() < 0.45) continue;
    placeHold(crackX(cr, cy) + (r() < 0.5 ? -1 : 1) * (0.11 + r() * 0.05), cy, r() < 0.35 ? 'jug' : 'edge');
  }
  const tries = Math.round(900 * c.distractorDensity);
  for (let i = 0; i < tries; i++) {
    const dy = 0.35 + r() * (SUMMIT - 0.7), dx = (r() - 0.5) * 5.3, d = dy / SUMMIT;
    if (r() > 0.22 + 0.3 * d * (0.6 + c.difficulty * 0.8)) continue;
    const z = zoneOf(dy);
    const type = pick(r, [
      ['jug', z === 'low' ? 0.3 : z === 'steep' ? 0.2 : 0.1 - 0.05 * c.difficulty],
      ['edge', 0.22], ['crimp', 0.12 + 0.15 * d], ['sloper', 0.1 + 0.05 * d], ['pocket', 0.07], ['pinch', 0.08],
      ['chip', 0.18], ['bar', z === 'steep' ? 0.08 : 0.03], ['horn', c.cruxFreq * 0.3],
    ]);
    if (crowded(dx, dy, 0.22)) continue;
    placeHold(dx, dy, type);
  }
}
