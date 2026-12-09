/** Chalk puff particles when chalking up. */
import * as THREE from 'three';
import { V } from '../core/math';
import { scene } from '../render/stage';

const puffs: { m: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>; v: THREE.Vector3; t: number }[] = [];
const puffGeo = new THREE.TetrahedronGeometry(0.035, 0);
const puffMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 });

export function chalkPuff(at: THREE.Vector3) {
  for (let i = 0; i < 14; i++) {
    const m = new THREE.Mesh(puffGeo, puffMat.clone());
    m.position.copy(at);
    puffs.push({ m, v: V((Math.random() - 0.5) * 0.8, Math.random() * 0.6, Math.random() * 0.5 + 0.1), t: 0 });
    scene.add(m);
  }
}

export function updatePuffs(dt: number) {
  for (let k = puffs.length - 1; k >= 0; k--) {
    const p = puffs[k]; p.t += dt;
    p.m.position.addScaledVector(p.v, dt); p.v.multiplyScalar(0.94);
    p.m.material.opacity = Math.max(0, 0.9 - p.t * 1.1);
    p.m.scale.setScalar(1 + p.t * 3); p.m.rotation.x += dt * 4;
    if (p.t > 0.85) { scene.remove(p.m); p.m.material.dispose(); puffs.splice(k, 1); }
  }
}
