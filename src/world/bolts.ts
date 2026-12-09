/** Bolts with quickdraws, the belayer, and the rope from the belayer through clipped bolts to the harness. */
import * as THREE from 'three';
import { V, mulberry32, placeSeg } from '../core/math';
import { SUMMIT, LEDGES } from '../config';
import { scene } from '../render/stage';
import { flat } from '../render/materials';
import { surf } from './terrain';
import type { Bolt } from '../types';

export const bolts: Bolt[] = [];

export function buildBolts() {
  const r = mulberry32(99);
  const metal = flat('#b9bcc2', { metalness: 0.6, roughness: 0.35 });
  const sling = flat('#2a2d33');
  const biner = flat('#d9a520', { metalness: 0.5, roughness: 0.4 });
  for (let y = 2.3; y < SUMMIT - 0.5; y += 2.35) {
    if (LEDGES.some(L => Math.abs(y - L) < 0.4)) y += 0.5;
    const x = (r() - 0.5) * 0.6, z = surf(x, y);
    const g = new THREE.Group();
    const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.025), metal); hanger.position.z = 0.02;
    g.add(hanger);
    const draw = new THREE.Group();
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.12, 0.012), sling); s.position.set(0, -0.08, 0.035);
    const b = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 4, 8), biner); b.position.set(0, -0.16, 0.04);
    draw.add(s, b); draw.visible = false; g.add(draw);
    g.position.set(x, y, z); scene.add(g);
    bolts.push({ x, y, pos: V(x, y, z), ropePt: V(x, y - 0.17, z + 0.05), draw, clipped: false });
  }
}

export function setClipped(b: Bolt, on: boolean) { b.clipped = on; b.draw.visible = on; }
export function highestClippedBolt() { return bolts.filter(b => b.clipped).sort((a, b) => b.y - a.y)[0] || null; }

/* ---- belayer ---- */
export const BELAY = V(3.4, 0, surf(3.4, 0) + 3.2);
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

export function updateRope(harness: THREE.Vector3) {
  const pts = [ropeStart];
  for (const b of bolts.filter(b => b.clipped).sort((a, b) => a.y - b.y)) pts.push(b.ropePt);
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
  while (ropeSegs.length < full.length - 1) { const m = new THREE.Mesh(ropeSegGeo, ropeMat); m.castShadow = true; scene.add(m); ropeSegs.push(m); }
  for (let i = 0; i < ropeSegs.length; i++) {
    const m = ropeSegs[i];
    if (i < full.length - 1) { m.visible = true; placeSeg(m, full[i], full[i + 1]); } else m.visible = false;
  }
}
