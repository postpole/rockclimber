/** Player-placed clips (bolt + quickdraw), the belayer, and the rope from the belayer through the clips to the harness. */
import * as THREE from 'three';
import { V, placeSeg } from '../core/math';
import { scene } from '../render/stage';
import { flat } from '../render/materials';
import { surf } from './terrain';
import { WIDE } from '../config';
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

/** Put a clip (bolt + quickdraw, rope clipped) into the rock at wall coords x/y. */
export function addClip(x: number, y: number, stance: Stance | null, by = -1): Bolt {
  const z = surf(x, y);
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

/**
 * The rope: from the belayer through the clips (in the order they went in) to `harness`. In a room the whole team is on
 * the same rope: `team` lists every climber's harness in lane order, joined by sagging spans, and the rope from the last
 * clip runs to `harness` (the climber who clipped last).
 */
export function updateRope(harness: THREE.Vector3, team?: THREE.Vector3[]) {
  const pts = [ropeStart];
  for (const b of bolts) pts.push(b.ropePt);
  const last = pts[pts.length - 1];
  // a little slack sag in the last span
  const mid = V().addVectors(last, harness).multiplyScalar(0.5);
  mid.y -= Math.min(0.35, last.distanceTo(harness) * 0.08); mid.z += 0.08;
  pts.push(mid, harness);
  // the first span sags from the belayer
  const full = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    if (i === 1) { const m = V().addVectors(pts[0], pts[1]).multiplyScalar(0.5); m.y -= 0.25; m.z += 0.15; full.push(m); }
    full.push(pts[i]);
  }
  const spans: [THREE.Vector3, THREE.Vector3][] = [];
  for (let i = 0; i < full.length - 1; i++) spans.push([full[i], full[i + 1]]);
  // the team rope between neighbouring climbers: a sagging span split in three
  if (team) for (let i = 0; i < team.length - 1; i++) {
    const a = team[i], b = team[i + 1], sag = Math.min(0.9, 0.25 + a.distanceTo(b) * 0.12);
    const p1 = V().lerpVectors(a, b, 1 / 3), p2 = V().lerpVectors(a, b, 2 / 3);
    p1.y -= sag * 0.85; p2.y -= sag * 0.85; p1.z += 0.12; p2.z += 0.12;
    spans.push([a, p1], [p1, p2], [p2, b]);
  }
  while (ropeSegs.length < spans.length) { const m = new THREE.Mesh(ropeSegGeo, ropeMat); m.castShadow = true; scene.add(m); ropeSegs.push(m); }
  for (let i = 0; i < ropeSegs.length; i++) {
    const m = ropeSegs[i];
    if (i < spans.length) { m.visible = true; placeSeg(m, spans[i][0], spans[i][1]); } else m.visible = false;
  }
}
