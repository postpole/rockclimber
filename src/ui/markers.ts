/**
 * In-world markers: selection rings on hands/feet, the white/red placement marker and the cyan clip marker.
 * Collaborative rooms: both partners see the same thing. The Feet person's rings sit on the shared climber as drawn on
 * their screen; each partner's selection lights its ring on both screens; your partner's placement marker shows too
 * (a ring without the centre dot), with the same white/red; the Hands person's clip marker shows for the Feet person.
 */
import * as THREE from 'three';
import { isCoarse, mobileControls } from '../core/math';
import { scene, camera } from '../render/stage';
import { limbs, LIMB_IDS, pose, type PoseKey } from '../climber/body';
import { game, preview, clipPreview, ctrl, partnerSel, partnerMarker, clipShared } from '../game/state';
import { sharedClimberPose } from '../net/room';
import { gripColor } from './hud';
import type { LimbId } from '../types';
import { throwSt } from '../game/throw';
import { jumpSt } from '../game/jump';

const ringGeo = new THREE.RingGeometry(0.085, 0.115, 16);
const rings = {} as Record<LimbId, THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>>;
const ghost = new THREE.Group();
/** The clip marker: a cyan ring with a bolt dot (red when the spot won't take a clip). */
const clipMat = new THREE.MeshBasicMaterial({ color: '#4fd8ff', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });
const clipGhost = new THREE.Group();
const ghostMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, depthTest: false, toneMapped: false });
/** Your collaborative partner's placement marker. */
const partnerGhost = new THREE.Group();
const partnerMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85, depthTest: false, toneMapped: false });
const ENDS: Record<LimbId, PoseKey> = { lh: 'lHa', rh: 'rHa', lf: 'lFt', rf: 'rFt' };

export function buildMarkers() {
  for (const id of LIMB_IDS) {
    const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, depthTest: false, toneMapped: false }));
    m.renderOrder = 20; scene.add(m); rings[id] = m;
  }
  const a = new THREE.Mesh(new THREE.RingGeometry(0.075, 0.11, 18), ghostMat), b = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), ghostMat);
  a.renderOrder = b.renderOrder = 21;
  ghost.add(a, b); ghost.visible = false; scene.add(ghost);
  const pa = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.105, 18), partnerMat);
  pa.renderOrder = 21; partnerGhost.add(pa); partnerGhost.visible = false; scene.add(partnerGhost);
  const cr = new THREE.Mesh(new THREE.RingGeometry(0.11, 0.15, 24), clipMat), cd = new THREE.Mesh(new THREE.RingGeometry(0.0, 0.03, 12), clipMat);
  const cb = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.1), clipMat); cb.position.y = -0.07;
  cr.renderOrder = cd.renderOrder = cb.renderOrder = 22;
  clipGhost.add(cr, cd, cb); clipGhost.visible = false; scene.add(clipGhost);
}

const screenPoint = new THREE.Vector3();
const screenChest = new THREE.Vector3();
const screenPelvis = new THREE.Vector3();
const mobileRingRadius = 24;

function positionMobileRing(ring: THREE.Object3D, id: LimbId) {
  screenPoint.copy(ring.position).project(camera);
  const side = limbs[id].side;
  const centerX = (screenChest.x + screenPelvis.x) / 2;
  const centerY = (screenChest.y + screenPelvis.y) / 2;
  const xGap = 2 * mobileRingRadius / innerWidth;
  const yGap = 2 * mobileRingRadius / innerHeight;
  screenPoint.x = side * Math.max(side * screenPoint.x, side * centerX + xGap);
  screenPoint.y = limbs[id].hand ? Math.max(screenPoint.y, centerY + yGap) : Math.min(screenPoint.y, centerY - yGap);
  ring.position.copy(screenPoint.unproject(camera));
}

/** Pick the same circles that are drawn on either side of the mobile climber. */
export function pickMobileRing(x: number, y: number): LimbId | null {
  let picked: LimbId | null = null;
  let nearest = mobileRingRadius;
  for (const id of LIMB_IDS) {
    const ring = rings[id];
    if (!ring.visible || limbs[id].anim) continue;
    screenPoint.copy(ring.position).project(camera);
    if (Math.abs(screenPoint.z) > 1) continue;
    const distance = Math.hypot((screenPoint.x + 1) * innerWidth / 2 - x, (1 - screenPoint.y) * innerHeight / 2 - y);
    if (distance < nearest) { picked = id; nearest = distance; }
  }
  return picked;
}

export function updateMarkers(dt: number, t: number) {
  const show = game.state === 'climb';
  const sp = sharedClimberPose(); // collaborative Feet person: the rings go on the shared climber as drawn here
  const mobile = show && mobileControls.matches;
  if (mobile) {
    camera.updateMatrixWorld();
    screenChest.copy((sp || pose).chest).project(camera);
    screenPelvis.copy((sp || pose).pelvis).project(camera);
  }
  for (const id of LIMB_IDS) {
    const r = rings[id], l = limbs[id];
    r.visible = show && (sp ? true : !l.anim);
    if (!r.visible) continue;
    r.position.copy(sp ? sp[ENDS[id]] : l.eff);
    if (mobile) positionMobileRing(r, id);
    r.lookAt(camera.position);
    const sel = game.selected === id || partnerSel.limb === id;
    r.material.color.set(sel ? '#ffe066' : l.hand ? gripColor(l.grip) : '#ffffff');
    r.material.opacity = sel ? 1 : 0.8;
    r.scale.setScalar(sel ? 1.25 + Math.sin(t * 8) * 0.12 : isCoarse ? 1.15 : 1);
  }
  // placing a clip: cyan where it can go, red where it can't (the Feet person sees their partner's)
  // (the same marker aims a throw (yellow) or a jump (white))
  const aiming = throwSt.on || jumpSt.on;
  const clip = (game.clipMode || aiming) && clipPreview.live ? clipPreview : ctrl.mirror && clipShared.live ? clipShared : null;
  clipGhost.visible = show && !!clip;
  if (clip) {
    clipGhost.position.copy(clip.point); clipGhost.lookAt(camera.position);
    const throwing = throwSt.on || (clip === clipShared && clipShared.throwing); // (your partner's throw too)
    clipMat.color.set(throwing ? '#ffe066' : jumpSt.on ? '#ffffff' : clip.ok ? '#4fd8ff' : '#ff3b30');
    clipGhost.scale.setScalar(1 + Math.sin(t * 7) * 0.08);
  }
  if (preview.flash > 0) preview.flash -= dt;
  ghost.visible = show && (preview.live || preview.flash > 0);
  if (ghost.visible) {
    ghost.position.copy(preview.point); ghost.lookAt(camera.position);
    // (Feet person, before the Hands device's verdict for this spot arrives: grey for a moment, never a guess)
    ghostMat.color.set(preview.pending ? '#cfcfcf' : preview.ok ? '#ffffff' : '#ff3b30');
    ghost.scale.setScalar((preview.ok || preview.pending ? 1 : 1.15) + Math.sin(t * 9) * 0.08);
  }
  // your collaborative partner's placement marker, with the same white/red they see
  partnerGhost.visible = show && partnerMarker.live;
  if (partnerGhost.visible && partnerMarker.glide) partnerMarker.point.lerp(partnerMarker.target, 1 - Math.exp(-dt * 14));
  if (partnerGhost.visible) {
    partnerGhost.position.copy(partnerMarker.point); partnerGhost.lookAt(camera.position);
    partnerMat.color.set(partnerMarker.ok ? '#ffffff' : '#ff3b30');
    partnerGhost.scale.setScalar((partnerMarker.ok ? 1 : 1.15) + Math.sin(t * 9 + 1.5) * 0.08);
  }
}

/** For play-tests (window.__game.markers()): what's drawn right now: rings, your marker, your partner's, the clip marker. */
export function markerState() {
  const v = (o: THREE.Object3D) => (o.visible ? o.position.toArray().map(n => +n.toFixed(3)) : null);
  const col = (m: THREE.MeshBasicMaterial) => '#' + m.color.getHexString();
  return {
    rings: Object.fromEntries(LIMB_IDS.map(id => [id, { at: v(rings[id]), color: col(rings[id].material) }])),
    mine: { at: v(ghost), color: col(ghostMat) },
    partner: { at: v(partnerGhost), color: col(partnerMat) },
    clip: { at: v(clipGhost), color: col(clipMat) },
  };
}
