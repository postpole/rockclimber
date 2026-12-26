/** Player-placed clips (bolt + quickdraw), the belayer, and the rope from the belayer through the clips to the harness. */
import * as THREE from 'three';
import { V, placeSeg } from '../core/math';
import { scene } from '../render/stage';
import { flat } from '../render/materials';
import { surf, lipFrontZ } from './terrain';
import { WIDE, SUMMIT, LEDGES, onShelf } from '../config';
import type { Bolt, Stance } from '../types';

/** Clips the player has placed, in the order they placed them (the rope runs through them in that order). */
export const bolts: Bolt[] = [];

const metal = flat('#b9bcc2', { metalness: 0.6, roughness: 0.35 });
const sling = flat('#2a2d33');
const biner = flat('#d9a520', { metalness: 0.5, roughness: 0.4 });
const hangerGeo = new THREE.BoxGeometry(0.05, 0.07, 0.025);
const slingGeo = new THREE.BoxGeometry(0.025, 0.12, 0.012);
const binerGeo = new THREE.TorusGeometry(0.03, 0.007, 4, 8);

/** Nothing pre-placed: climbers place their own clips. Kept so start-up order stays the same. */
export function buildBolts() {}

const hookRopeMat = flat('#2fd0c0');
const loopGeo = new THREE.TorusGeometry(0.075, 0.013, 4, 10);
/**
 * Put a clip (bolt + quickdraw, rope clipped) into the rock at wall coords x/y. kind 'hook': the rope thrown over a
 * rock feature instead (a loop of rope round it with a carabiner hanging from it).
 */
export function addClip(x: number, y: number, stance: Stance | null, by = -1, kind: 'bolt' | 'hook' = 'bolt'): Bolt {
  const z = surf(x, y);
  if (kind === 'hook') {
    const g = new THREE.Group();
    const loop = new THREE.Mesh(loopGeo, hookRopeMat); loop.position.set(0, 0.02, 0.07); loop.rotation.x = 1.2;
    const b = new THREE.Mesh(binerGeo, biner); b.position.set(0, -0.1, 0.09);
    g.add(loop, b); g.position.set(x, y, z); scene.add(g);
    const bolt: Bolt = { x, y, pos: V(x, y, z), ropePt: V(x, y - 0.12, z + 0.1), draw: g, clipped: true, stance, by, kind };
    bolts.push(bolt);
    return bolt;
  }
  const g = new THREE.Group();
  const hanger = new THREE.Mesh(hangerGeo, metal); hanger.position.z = 0.02;
  const draw = new THREE.Group();
  const s = new THREE.Mesh(slingGeo, sling); s.position.set(0, -0.08, 0.035);
  const b = new THREE.Mesh(binerGeo, biner); b.position.set(0, -0.16, 0.04);
  draw.add(s, b); g.add(hanger, draw);
  g.position.set(x, y, z); scene.add(g);
  const bolt: Bolt = { x, y, pos: V(x, y, z), ropePt: V(x, y - 0.17, z + 0.05), draw: g, clipped: true, stance, by };
  bolts.push(bolt);
  return bolt;
}

/** Remove every clip (new attempt). */
export function clearClips() {
  for (const b of bolts) scene.remove(b.draw);
  bolts.length = 0;
}

/** The clip placed most recently: the rope catches you there. */
export function lastClip() { return bolts.length ? bolts[bolts.length - 1] : null; }

/* ---- belayer ---- */
export const BELAY = V(3.4 + WIDE, 0, surf(3.4 + WIDE, 0) + 3.2); // to the right of the climbing (all lanes on a room wall)
export function buildBelayer() {
  const g = new THREE.Group();
  const jacket = flat('#8c2f39'), skin = flat('#c98e6b'), dark = flat('#24262c');
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.85, 6), dark); legs.position.y = 0.43;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.6, 6), jacket); body.position.y = 1.15;
  const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 0), skin); head.position.y = 1.6;
  const hel = new THREE.Mesh(new THREE.SphereGeometry(0.135, 6, 3, 0, Math.PI * 2, 0, Math.PI / 2), flat('#e6e1d8')); hel.position.y = 1.63;
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 5), jacket); arm.position.set(0.12, 1.05, -0.2); arm.rotation.x = 1.1;
  [legs, body, head, hel, arm].forEach(m => { m.castShadow = true; g.add(m); });
  g.position.copy(BELAY); g.rotation.y = Math.PI + 0.2;
  scene.add(g);
}

/* ---- rope ---- */
const ropeMat = flat('#27c2b0', { roughness: 0.7 });
const ropeSegGeo = new THREE.CylinderGeometry(0.014, 0.014, 1, 5);
const ropeSegs: THREE.Mesh[] = [];
const ropeStart = BELAY.clone().add(V(-0.1, 1.0, -0.35));

/** Rope drawing: pieces about this long (m), and how far in front of the rock every point of it stays (m). */
const ROPE_STEP = 0.2, ROPE_CLEAR = 0.035;

/** Keep a rope point in front of the rock: the face, the ledge shelves and the summit lip (never inside them). */
function keepOut(p: THREE.Vector3) {
  if (p.y > 0.02 && p.y <= SUMMIT) p.z = Math.max(p.z, surf(p.x, p.y) + ROPE_CLEAR);
  if (p.y > SUMMIT - 0.75 && p.y < SUMMIT + 0.15) p.z = Math.max(p.z, lipFrontZ(p.x) + ROPE_CLEAR);
  for (const L of LEDGES) if (Math.abs(p.y - L) < 0.16 && onShelf(p.x)) p.z = Math.max(p.z, surf(p.x, L) + 0.45);
}

// pooled points (no allocations per frame)
const ctrl: THREE.Vector3[] = [], samp: THREE.Vector3[] = [];
let nCtrl = 0, nSamp = 0, nSeg = 0;
const pt = (arr: THREE.Vector3[], i: number) => arr[i] ?? (arr[i] = V());
function ctrlPush(v: THREE.Vector3) { return pt(ctrl, nCtrl++).copy(v); }
/** Draw the polyline ctrl[0..nCtrl) as rope: split into short pieces, every point kept in front of the rock. */
function drawRun() {
  const start = nSamp;
  for (let i = 0; i < nCtrl - 1; i++) {
    const a = ctrl[i], b = ctrl[i + 1], n = Math.max(1, Math.ceil(a.distanceTo(b) / ROPE_STEP));
    for (let k = i === 0 ? 0 : 1; k <= n; k++) keepOut(pt(samp, nSamp++).lerpVectors(a, b, k / n));
  }
  for (let i = start; i < nSamp - 1; i++) {
    let m = ropeSegs[nSeg];
    if (!m) { m = new THREE.Mesh(ropeSegGeo, ropeMat); m.castShadow = true; scene.add(m); ropeSegs.push(m); }
    m.visible = true; placeSeg(m, samp[i], samp[i + 1]); nSeg++;
  }
  nCtrl = 0;
}
const _m = V();

/**
 * The rope: from the belayer through the clips (in the order they went in) to `harness`. In a room the whole team is on
 * the same rope: `team` lists every climber's harness in lane order, joined by sagging spans, and the rope from the last
 * clip runs to `harness` (the climber who clipped last). It never goes into the rock: it's drawn in short pieces and
 * every point is kept in front of the face, the ledges and the lip.
 */
export function updateRope(harness: THREE.Vector3, team?: THREE.Vector3[]) {
  nSamp = 0; nSeg = 0; nCtrl = 0;
  // belayer → (sag) → clips → (slack sag) → harness
  ctrlPush(ropeStart);
  const first = bolts.length ? bolts[0].ropePt : harness;
  _m.addVectors(ropeStart, first).multiplyScalar(0.5); _m.y -= 0.25; _m.z += 0.15; ctrlPush(_m);
  for (const b of bolts) ctrlPush(b.ropePt);
  const last = bolts.length ? bolts[bolts.length - 1].ropePt : _m;
  if (bolts.length) { _m.addVectors(last, harness).multiplyScalar(0.5); _m.y -= Math.min(0.35, last.distanceTo(harness) * 0.08); _m.z += 0.08; ctrlPush(_m); }
  ctrlPush(harness);
  drawRun();
  // the team rope between neighbouring climbers: a sagging span
  if (team) for (let i = 0; i < team.length - 1; i++) {
    const a = team[i], b = team[i + 1], sag = Math.min(0.9, 0.25 + a.distanceTo(b) * 0.12) * 0.85;
    ctrlPush(a);
    _m.lerpVectors(a, b, 1 / 3); _m.y -= sag; _m.z += 0.12; ctrlPush(_m);
    _m.lerpVectors(a, b, 2 / 3); _m.y -= sag; _m.z += 0.12; ctrlPush(_m);
    ctrlPush(b);
    drawRun();
  }
  for (let i = nSeg; i < ropeSegs.length; i++) ropeSegs[i].visible = false;
}
