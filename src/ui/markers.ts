/** In-world markers: selection rings on hands/feet and the white/red placement marker. */
import * as THREE from 'three';
import { isCoarse } from '../core/math';
import { scene, camera } from '../render/stage';
import { limbs, LIMB_IDS } from '../climber/body';
import { game, preview } from '../game/state';
import { boltInReach } from '../game/rules';
import { gripColor } from './hud';
import type { LimbId } from '../types';

const ringGeo = new THREE.RingGeometry(0.085, 0.115, 16);
const rings = {} as Record<LimbId, THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>>;
const ghost = new THREE.Group();
const boltMat = new THREE.MeshBasicMaterial({ color: '#5be39a', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });
const boltRing = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.13, 20), boltMat);
const ghostMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });

export function buildMarkers() {
  for (const id of LIMB_IDS) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthTest: false, toneMapped: false }));
    m.renderOrder = 20; scene.add(m); rings[id] = m;
  }
  const a = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.11, 18), ghostMat), b = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), ghostMat);
  a.renderOrder = b.renderOrder = 21;
  ghost.add(a, b); ghost.visible = false; scene.add(ghost);
  boltRing.renderOrder = 20; boltRing.visible = false; scene.add(boltRing);
}

export function updateMarkers(dt: number, t: number) {
  const show = game.state === 'climb';
  for (const id of LIMB_IDS) {
    const r = rings[id], l = limbs[id];
    r.visible = show && !l.anim;
    if (!r.visible) continue;
    r.position.copy(l.eff); r.lookAt(camera.position);
    const sel = game.selected === id;
    r.material.color.set(sel ? '#ffe066' : l.hand ? gripColor(l.grip) : '#ffffff');
    r.material.opacity = sel ? 1 : 0.8;
    r.scale.setScalar(sel ? 1.25 + Math.sin(t * 8) * 0.12 : isCoarse ? 1.15 : 1);
  }
  // bolt in reach: pulsing green when the rope is ready, dim grey while it loads
  const bolt = show ? boltInReach() : null;
  boltRing.visible = !!bolt;
  if (bolt) {
    const ready = game.clipCooldown <= 0;
    boltRing.position.copy(bolt.pos); boltRing.position.z += 0.03; boltRing.lookAt(camera.position);
    boltMat.color.set(ready ? '#5be39a' : '#bfc3c9'); boltMat.opacity = ready ? 0.95 : 0.45;
    boltRing.scale.setScalar(ready ? 1 + Math.sin(t * 6) * 0.12 : 0.85);
  }
  if (preview.flash > 0) preview.flash -= dt;
  ghost.visible = show && (preview.live || preview.flash > 0);
  if (ghost.visible) {
    ghost.position.copy(preview.point); ghost.lookAt(camera.position);
    ghostMat.color.set(preview.ok ? '#ffffff' : '#ff3b30');
    ghost.scale.setScalar((preview.ok ? 1 : 1.15) + Math.sin(t * 9) * 0.08);
  }
}
