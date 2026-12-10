/** In-world markers: selection rings on hands/feet, the white/red placement marker and the cyan clip marker. */
import * as THREE from 'three';
import { isCoarse } from '../core/math';
import { scene, camera } from '../render/stage';
import { limbs, LIMB_IDS } from '../climber/body';
import { game, preview, clipPreview } from '../game/state';
import { gripColor } from './hud';
import type { LimbId } from '../types';

const ringGeo = new THREE.RingGeometry(0.085, 0.115, 16);
const rings = {} as Record<LimbId, THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>>;
const ghost = new THREE.Group();
/** The clip marker: a cyan ring with a bolt dot (red when the spot won't take a clip). */
const clipMat = new THREE.MeshBasicMaterial({ color: '#4fd8ff', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });
const clipGhost = new THREE.Group();
const ghostMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });

export function buildMarkers() {
  for (const id of LIMB_IDS) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthTest: false, toneMapped: false }));
    m.renderOrder = 20; scene.add(m); rings[id] = m;
  }
  const a = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.11, 18), ghostMat), b = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), ghostMat);
  a.renderOrder = b.renderOrder = 21;
  ghost.add(a, b); ghost.visible = false; scene.add(ghost);
  const cr = new THREE.Mesh(new THREE.RingGeometry(0.11, 0.15, 24), clipMat), cd = new THREE.Mesh(new THREE.RingGeometry(0.0, 0.03, 12), clipMat);
  const cb = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.1), clipMat); cb.position.y = -0.07;
  cr.renderOrder = cd.renderOrder = cb.renderOrder = 22;
  clipGhost.add(cr, cd, cb); clipGhost.visible = false; scene.add(clipGhost);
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
  // placing a clip: cyan where it can go, red where it can't
  clipGhost.visible = show && game.clipMode && clipPreview.live;
  if (clipGhost.visible) {
    clipGhost.position.copy(clipPreview.point); clipGhost.lookAt(camera.position);
    clipMat.color.set(clipPreview.ok ? '#4fd8ff' : '#ff3b30');
    clipGhost.scale.setScalar(1 + Math.sin(t * 7) * 0.08);
  }
  if (preview.flash > 0) preview.flash -= dt;
  ghost.visible = show && (preview.live || preview.flash > 0);
  if (ghost.visible) {
    ghost.position.copy(preview.point); ghost.lookAt(camera.position);
    ghostMat.color.set(preview.ok ? '#ffffff' : '#ff3b30');
    ghost.scale.setScalar((preview.ok ? 1 : 1.15) + Math.sin(t * 9) * 0.08);
  }
}
