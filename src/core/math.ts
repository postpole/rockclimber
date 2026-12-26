import * as THREE from 'three';

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/** Small seeded PRNG: the same seed always builds the same rock and holds. */
export function mulberry32(a: number) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic 0..1 hash of a position (shared vertices get the same value). */
export function hash3(x: number, y: number, z: number, s: number) {
  x = Math.round(x * 1000) / 1000; y = Math.round(y * 1000) / 1000; z = Math.round(z * 1000) / 1000;
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453;
  return n - Math.floor(n);
}

export const X_AXIS = V(1, 0, 0);
export const Y_AXIS = V(0, 1, 0);
export const Z_AXIS = V(0, 0, 1);
export const mobileControls = matchMedia('(hover: none) and (pointer: coarse)');
export const isCoarse = typeof matchMedia !== 'undefined' && matchMedia('(pointer:coarse)').matches;

const _d = V();
/** Stretch a unit-height, Y-aligned mesh so it spans from a to b. */
export function placeSeg(mesh: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3) {
  const d = _d.subVectors(b, a), len = d.length();
  mesh.position.addVectors(a, b).multiplyScalar(0.5);
  if (len > 1e-5) mesh.quaternion.setFromUnitVectors(Y_AXIS, d.multiplyScalar(1 / len));
  mesh.scale.set(1, Math.max(len, 1e-4), 1);
}
