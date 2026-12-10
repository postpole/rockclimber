/**
 * Route generation (seeded: the same ROUTE settings always build the same wall).
 *
 *  A. Spine: a guaranteed sequence of hand holds walking up the wall (spineStep apart, alternating sides of a line
 *     that drifts with smooth noise, is pulled back to the centre, and threads each ledge's gap), each with a foot
 *     hold 0.9–1.3 m below.
 *  B. Categories along the spine by height: low = jugs/edges/bars and generous feet; mid = hand-only crimps and pockets,
 *     fewer feet; steep = bars (rests that still cost grip) over sparse feet; high = crimps, slopers,
 *     small chips and rare shared "crux" horns. The ledge shelves are the two-hand slots for the mantle.
 *  C. Distractors: Poisson-disc fill (≥ 0.22 m apart), denser higher up, mixing in wrong categories and dead ends.
 *  D. Rhythm: every restSpacing metres a rest cluster (bar + rail); pump stretches in between.
 *  E. Validation (game/routecheck.ts) then plays the route with a greedy bot and adds helper holds where it gets stuck.
 */
import * as THREE from 'three';
import { mulberry32, hash3, clamp, lerp } from '../core/math';
import { SUMMIT, LEDGES, LEDGE, ROUTE, LANES, WIDE, WALL_HALF, laneX, laneOffset, onShelf, type RouteConfig } from '../config';
import { scene } from '../render/stage';
import { jitterGeo, faceColors, vcMat, faceRockColor, RC } from '../render/materials';
import { CRACKS, crackX, surf, lipFrontZ } from './terrain';
import { holds, addHold, ledgeMeshes } from './holds';
import type { Hold, HoldType } from '../types';

/** The spine holds (for debugging/tests: window.__game.spine). */
export const spine: Hold[] = [];
/** Where the climber starts on the ground: under the first spine hold of their lane. */
export const routeStart = { x: 0 };
/** Each lane's start x (solo: one lane). A room player's routeStart is their lane's. */
export const laneStarts: number[] = [];

type Zone = 'low' | 'mid' | 'steep' | 'high';
const zoneOf = (y: number): Zone => (y < 5 ? 'low' : y > 10.2 && y < 14.8 ? 'steep' : y > 17 ? 'high' : 'mid');
/** Holds can't sit in the band around a ledge shelf (the gap in the middle is open rock). */
const inLedgeBand = (x: number, y: number) =>
  laneOffset(x) > LEDGE.gapHalf - 0.12 && Math.abs(x) < LEDGE.halfSpan + 0.25 && LEDGES.some(L => y > L - 0.28 && y < L + 0.34);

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
    if (Math.abs(hx) > WALL_HALF - long || hy < 0.3 || hy > SUMMIT - 0.3 || inLedgeBand(hx + Math.sign(hx) * long, hy)) continue;
    if (crowded(hx, hy, dmin + long)) continue;
    return addHold(hx, hy, type);
  }
  return null;
}

function buildFlatHolds() {
  // ledges (checkpoints): two rough shelves each, with a gap in the middle you can climb through.
  // Stand on them, or grab one from below to mantle onto it.
  // shelf stretches: between the lane gaps (solo: one each side of the middle gap)
  const stretches: [number, number][] = [];
  for (let i = 0; i <= LANES; i++) {
    const a = i === 0 ? -LEDGE.halfSpan : laneX(i - 1) + LEDGE.gapHalf, b = i === LANES ? LEDGE.halfSpan : laneX(i) - LEDGE.gapHalf;
    if (b - a > 0.5) stretches.push([a, b]);
  }
  const blockXs: number[] = [];
  for (const [a, b] of stretches) {
    const shelf = b - a, nBlocks = Math.max(1, Math.ceil((shelf - 0.78) / 0.62) + 1);
    for (let i = 0; i < nBlocks; i++) blockXs.push(a + 0.39 + (nBlocks > 1 ? (i * (shelf - 0.78)) / (nBlocks - 1) : (shelf - 0.78) / 2));
  }
  if (LANES === 1) blockXs.sort((p, q) => Math.abs(p) - Math.abs(q) || p - q); // solo: same order as always (-c, c pairs)
  for (const L of LEDGES) {
    for (const x of blockXs) {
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
    for (let x = -LEDGE.halfSpan + 0.05; x <= LEDGE.halfSpan - 0.04; x += 0.25) {
      if (!onShelf(x)) continue;
      let zb = -99;
      for (const dx of [-0.15, 0, 0.15]) for (const dy of [0, 0.15, 0.3]) zb = Math.max(zb, surf(x + dx, L + dy));
      addHold(x, L + 0.08, 'ledge', zb + 0.17);
    }
  }
  for (let x = -3 - WIDE; x <= 3.01 + WIDE; x += 0.25) addHold(x, 0.02, 'ground', surf(x, 0) + 0.32);
  buildGapLadders();
  // the summit edge: just over the rounded top of the face (lipFrontZ = the face's top line)
  for (let x = -2.7 - WIDE; x <= 2.71 + WIDE; x += 0.3) addHold(x, SUMMIT + 0.1, 'top', lipFrontZ(x) - 0.08);
}

/**
 * A clear way through the middle of every ledge (each lane's gap on a room wall): big pale jugs and edges a hand or a
 * foot can use, alternating sides about 35 cm apart from a metre below the ledge to a metre above it, plus a jug above
 * each shelf's inner end. So you can always climb up through the gap, or step across onto the ledge and stand there
 * (a checkpoint). Placed before the route, which fits around them.
 */
const LADDER: [number, number, HoldType][] = [ // [dx from the gap's middle, dy from the ledge, type]
  [-0.2, -1.1, 'edge'], [0.2, -0.75, 'jug'], [-0.2, -0.4, 'edge'], [0.22, -0.05, 'jug'],
  [-0.22, 0.3, 'jug'], [0.2, 0.65, 'edge'], [-0.2, 1.0, 'jug'],
];
function buildGapLadders() {
  for (const L of LEDGES) for (let i = 0; i < LANES; i++) {
    const cx = laneX(i);
    for (const [dx, dy, type] of LADDER) placeHold(cx + dx, L + dy, type, 0.2);
    for (const sx of [-1, 1]) placeHold(cx + sx * (LEDGE.gapHalf + 0.25), L + 1.15, 'jug', 0.2); // above the shelf's inner end
  }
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


/** Steps A, B, D for one lane centred at cx (spread scales how far the line drifts). Returns the lane's start x. */
function buildSpine(r: () => number, c: RouteConfig, cx: number, spread: number) {
  let start = cx, started = false;
  const ph1 = r() * 10, ph2 = r() * 10;
  let y = 1.55 + r() * 0.15, side = r() < 0.5 ? -1 : 1, nextRest = c.restSpacing, skipped = 0, step = 0;
  while (y < SUMMIT - 0.5) {
    // the line drifts with smooth noise, is pulled back to the centre every few moves,
    // and threads the gap in the middle of each ledge
    const drift = Math.sin(y * 0.55 + ph1) * 0.9 + Math.sin(y * 1.3 + ph2) * 0.35;
    let x = cx + clamp(step % 3 === 2 ? drift * 0.3 : drift * 0.65, -2.1, 2.1) * spread;
    const nearL = LEDGES.find(L => Math.abs(y - L) < 1.3);
    const inGap = nearL != null && Math.abs(y - nearL) < 0.7;
    if (nearL != null) x = lerp(x, cx, inGap ? 1 : 0.6);
    const rest = y >= nextRest && !inGap;
    const hand = placeHold(x + side * (inGap ? 0.1 : 0.12 + r() * 0.12), y, rest ? 'bar' : spineHandType(y, r, c), 0.2);
    if (hand) { if (!started) { start = clamp(x, cx - 2.4, cx + 2.4); started = true; } spine.push(hand); }
    const fy = y - (0.9 + r() * 0.4);
    if (rest) {
      nextRest = y + c.restSpacing;
      const rail = fy > 0.35 ? placeHold(x, fy, 'rail', 0.2) : null;
      if (rail) spine.push(rail);
      skipped = 0;
    } else if (fy > 0.35 && (skipped >= 1 || r() >= footSkip(y, c))) {
      const f = placeHold(x + side * (inGap ? 0.08 : 0.08 + r() * 0.2), fy, spineFootType(fy, r, c), 0.2);
      if (f) spine.push(f);
      skipped = 0;
    } else skipped++;
    y += lerp(c.spineStep[0], c.spineStep[1], r());
    side = -side; step++;
  }
  return start;
}

export function generateRoute(c: RouteConfig = ROUTE) {
  const r = mulberry32(c.seed);
  spine.length = 0;
  buildFlatHolds();

  // A + B + D: the spine, its categories, and rest clusters (one per lane on a wide room wall)
  laneStarts.length = 0;
  if (LANES === 1) laneStarts.push(buildSpine(r, c, 0, 1));
  else for (let i = 0; i < LANES; i++) laneStarts.push(buildSpine(mulberry32(c.seed * 31 + i * 977), c, laneX(i), 0.42));
  routeStart.x = laneStarts[0];

  // C: distractors. Cracks hide good edges, the rest is a Poisson-disc fill that gets denser (and meaner) higher up.
  for (const cr of CRACKS) for (let cy = cr.y0 + 0.2; cy < cr.y1; cy += 0.5 + r() * 0.35) {
    if (r() < 0.45) continue;
    placeHold(crackX(cr, cy) + (r() < 0.5 ? -1 : 1) * (0.11 + r() * 0.05), cy, r() < 0.35 ? 'jug' : 'edge');
  }
  const tries = Math.round(900 * c.distractorDensity * (WALL_HALF / 2.7));
  for (let i = 0; i < tries; i++) {
    const dy = 0.35 + r() * (SUMMIT - 0.7), dx = (r() - 0.5) * 2 * (WALL_HALF - 0.05), d = dy / SUMMIT;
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
