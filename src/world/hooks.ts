/**
 * Rock features a thrown rope can hook onto (levels 2-4). Some stretches of those walls are too smooth to place a clip
 * (`LEVEL.smooth` in config): no crack, no spot for a bolt. Above and inside them sit natural features the rope can
 * catch on, shaped and coloured as part of the rock (nothing highlights them; you learn to spot them, like holds):
 *   horn   a knob or spike sticking up out of the rock: a loop drops over it
 *   slot   a narrow notch: the rope wedges into it (holds firmly, small target)
 *   chock  a block jammed in a short crack: the rope goes behind it
 *   knob   a rounded bulge that looks like a horn from below: the rope slides off it (a trap)
 * Seeded per level (the same wall always has the same features). They aren't holds: you can't grab or stand on them.
 */
import * as THREE from 'three';
import { mulberry32 } from '../core/math';
import { LEVEL, LANES, laneX, SUMMIT } from '../config';
import { scene } from '../render/stage';
import { jitterGeo, faceColors, vcMat, faceRockColor, RC } from '../render/materials';
import { surf, surfNormal } from './terrain';

export type HookKind = 'horn' | 'slot' | 'chock' | 'knob';
export interface HookFeature {
  kind: HookKind;
  x: number; y: number;
  /** Where the rope sits once hooked (on the rock surface). */
  pos: THREE.Vector3;
  /** How close (m) the throw has to land for the rope to catch (0 = never catches). */
  r: number;
  mesh: THREE.Object3D;
}
export const hooks: HookFeature[] = [];

/** Is (x, y) in a stretch too smooth to clip? */
export function inSmooth(y: number) { return LEVEL.smooth.some(([a, b]) => y >= a && y <= b); }

const mat = vcMat();
function shaped(g: THREE.BufferGeometry, x: number, y: number, seed: number, dark = 0) {
  jitterGeo(g, 0.012, seed);
  return faceColors(g, (cen, c, _i, nn) => {
    faceRockColor(cen.x * 3 + x, cen.y * 3 + y, cen.z, nn.x, nn.y, nn.z, c, false);
    if (dark) c.lerp(RC.crack, dark);
    else if (nn.y > 0.4) c.lerp(RC.dust, 0.2);
  });
}

function addFeature(kind: HookKind, x: number, y: number, seed: number) {
  const z = surf(x, y), n = surfNormal(x, y);
  const g = new THREE.Group();
  if (kind === 'horn' || kind === 'knob') {
    // a horn has a pointed top the loop can drop over; a knob looks much the same from below but is round on top
    const geo = kind === 'horn' ? new THREE.ConeGeometry(0.075, 0.2, 5, 1) : new THREE.SphereGeometry(0.09, 6, 4);
    if (kind === 'knob') geo.scale(1, 1.15, 0.8);
    geo.rotateX(-0.35);
    const m = new THREE.Mesh(shaped(geo, x, y, seed), mat); m.position.set(0, 0.06, 0.05);
    g.add(m);
  } else if (kind === 'slot') {
    // a narrow vertical notch: dark inside, sharp lips either side
    const back = new THREE.Mesh(shaped(new THREE.BoxGeometry(0.05, 0.22, 0.02), x, y, seed, 0.85), mat); back.position.z = 0.0;
    const lipGeo = () => new THREE.BoxGeometry(0.05, 0.24, 0.07);
    const l = new THREE.Mesh(shaped(lipGeo(), x - 0.1, y, seed + 1), mat), rr = new THREE.Mesh(shaped(lipGeo(), x + 0.1, y, seed + 2), mat);
    l.position.set(-0.05, 0, 0.03); rr.position.set(0.05, 0, 0.03); l.rotation.z = 0.08; rr.rotation.z = -0.08;
    g.add(back, l, rr);
  } else {
    // chockstone: a short dark crack with a block wedged in it
    const crack = new THREE.Mesh(shaped(new THREE.BoxGeometry(0.06, 0.5, 0.015), x, y, seed, 0.9), mat);
    const block = new THREE.Mesh(shaped(new THREE.DodecahedronGeometry(0.07, 0), x, y + 0.05, seed + 3), mat);
    block.position.set(0, 0.05, 0.04); block.scale.set(1, 0.9, 0.75);
    g.add(crack, block);
  }
  g.position.set(x, y, z);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  g.traverse(o => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g);
  const r = kind === 'horn' ? 0.16 : kind === 'chock' ? 0.13 : kind === 'slot' ? 0.1 : 0;
  hooks.push({ kind, x, y, pos: new THREE.Vector3(x, y + (kind === 'horn' ? 0.1 : 0.04), z + 0.06), r, mesh: g });
}

/**
 * In every smooth stretch, in every lane: real features about every 1.1-1.7 m from just inside the stretch to a little
 * above it, each a bit off to one side of the lane, plus a few knobs (traps) in between.
 */
export function buildHooks() {
  if (!LEVEL.smooth.length) return;
  const r = mulberry32(8800 + LEVEL.n * 37);
  const lanes = LANES === 1 ? [0] : Array.from({ length: LANES }, (_, i) => laneX(i));
  for (const [a, b] of LEVEL.smooth) for (const cx of lanes) {
    let y = a + 0.7 + r() * 0.4;
    while (y < Math.min(b + 1.0, SUMMIT - 0.6)) {
      const kind: HookKind = r() < 0.45 ? 'horn' : r() < 0.55 ? 'chock' : 'slot';
      addFeature(kind, cx + (r() - 0.5) * 1.5, y, 900 + hooks.length);
      if (r() < 0.6) addFeature('knob', cx + (r() - 0.5) * 1.9, y + 0.4 + r() * 0.5, 900 + hooks.length);
      y += 1.1 + r() * 0.6;
    }
  }
}
