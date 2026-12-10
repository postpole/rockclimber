/**
 * Mouse, touch and keyboard shortcuts (arrow-key aiming and the limb steering itself live in keyboard.ts).
 * Click/tap a limb to select it. The selected limb never jumps away from the body, and the placement marker always
 * sits on it, never off on its own:
 *   mouse: the limb follows the cursor as far as it can reach; click grabs / stands on what the marker shows.
 *          Right-click or Esc puts it back.
 *   touch: drag the limb (it follows your finger as far as it reaches) and let go to place it, or tap a spot: the limb
 *          moves towards it and takes it if it's within reach. Tap the limb again (while it's on its hold) to deselect.
 * Drag empty space to look around, scroll or pinch to zoom.
 */
import * as THREE from 'three';
import { clamp, isCoarse } from '../core/math';
import { SUMMIT } from '../config';
import { camera, canvas } from '../render/stage';
import { env } from '../world/environment';
import { holdMeshes, ledgeMeshes, nearestOf } from '../world/holds';
import { surfNormal } from '../world/terrain';
import { limbs, LIMB_IDS } from '../climber/body';

/** Keys that select a limb: Q left hand, E right hand, A left foot, D right foot. */
const LIMB_KEYS: Record<string, LimbId> = { q: 'lh', e: 'rh', a: 'lf', d: 'rf' };
import { game, preview, kbAim, clipPreview } from '../game/state';
import { select, evaluatePlacement, tryMove, chalkUp, resetGame, letGo, toggleClipMode, placeClip, evaluateClip } from '../game/rules';
import { FLAT_TYPES } from '../world/holds';
import { stopConfetti } from '../fx/confetti';
import { cam, recenterCamera } from './camera';
import { steerLimbTo, placeLifted, isLifted, typing } from './keyboard';
import { $, toast } from '../ui/hud';
import type { LimbId, Placement, RockHit } from '../types';

let hover: { x: number; y: number } | null = null;
let down: { x: number; y: number; lx: number; ly: number; t: number; limb: LimbId | null; moved: boolean; dragging: boolean } | null = null;
let pinch: { d: number; zoom: number } | null = null;
const pointers = new Map<number, { x: number; y: number }>();

export const isDragging = () => !!(down && down.dragging);

/* ---- picking ---- */
const _sv = new THREE.Vector3();
function toScreen(v: THREE.Vector3) { _sv.copy(v).project(camera); return { x: ((_sv.x + 1) / 2) * innerWidth, y: ((1 - _sv.y) / 2) * innerHeight, z: _sv.z }; }

export function pickLimb(x: number, y: number, maxD = isCoarse ? 46 : 32, skip: LimbId | null = null) {
  let best: LimbId | null = null, bd = maxD;
  for (const id of LIMB_IDS) {
    if (limbs[id].anim || id === skip) continue;
    const s = toScreen(limbs[id].eff);
    if (s.z > 1) continue;
    const d = Math.hypot(s.x - x, s.y - y);
    if (d < bd) { bd = d; best = id; }
  }
  return best ? { id: best, d: bd } : null;
}

/** Clips go into the rock face, not the ground, a ledge or the summit lip. */
const clipOnRock = (hit: RockHit) => !hit.ground && !(hit.hold && FLAT_TYPES.has(hit.hold.type)) && hit.point.y < SUMMIT;

/** Show the clip marker at a rock hit. */
function showClipPreview(hit: RockHit) {
  const ev = evaluateClip(hit.point.x, hit.point.y, clipOnRock(hit));
  clipPreview.x = hit.point.x; clipPreview.y = hit.point.y;
  clipPreview.ok = ev.ok; clipPreview.why = ev.why; clipPreview.live = true;
  clipPreview.point.copy(hit.point).addScaledVector(surfNormal(hit.point.x, hit.point.y, _n), 0.03);
}

/** Place a clip where the player clicked/tapped. */
function clipAt(x: number, y: number) {
  const hit = rockHit(x, y);
  if (!hit) { toast('Point at the rock', 'bad'); return; }
  showClipPreview(hit);
  placeClip(hit.point.x, hit.point.y, clipOnRock(hit));
}

const raycaster = new THREE.Raycaster(), _ndc = new THREE.Vector2();
let pickables: THREE.Object3D[] | null = null;
/** What is under the pointer: a hold, bare rock, a ledge, the summit lip or the ground. */
export function rockHit(x: number, y: number): RockHit | null {
  pickables = pickables || [env.face, env.lip, env.ground, ...ledgeMeshes, ...holdMeshes];
  _ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
  raycaster.setFromCamera(_ndc, camera);
  const it = raycaster.intersectObjects(pickables, false)[0];
  if (!it) return null;
  const o = it.object, p = it.point.clone();
  if (o.userData.hold) return { point: p, hold: o.userData.hold };
  if (o.userData.ledgeY != null) return { point: p, hold: nearestOf('ledge', p, 0.45) };
  if (o === env.lip) return { point: p, hold: p.y > SUMMIT - 0.25 ? nearestOf('top', p, 0.5) : null };
  if (o === env.ground) return { point: p, hold: nearestOf('ground', p, 0.6), ground: true };
  return { point: p, hold: null };
}

const _n = new THREE.Vector3();
export function showPreview(hit: RockHit, ev: Placement, flash = 0) {
  preview.ok = ev.ok; preview.why = ev.why || '';
  // Always exactly where the player points: never jump to the hold, so the marker doesn't give holds away.
  preview.point.copy(hit.point).addScaledVector(surfNormal(hit.point.x, hit.point.y, _n), 0.03);
  if (flash) preview.flash = flash;
}

export function placeAt(id: LimbId, x: number, y: number) {
  const hit = rockHit(x, y), ev = evaluatePlacement(id, hit);
  if (ev.ok) { preview.flash = 0; tryMove(id, ev.hold!); return; }
  if (hit) showPreview(hit, ev, 1.1);
  toast(ev.why!, 'bad');
}

function handleTap(x: number, y: number, mouse: boolean) {
  if (game.state !== 'climb') return;
  if (game.clipMode) { clipAt(x, y); return; }
  const sel = game.selected;
  if (!sel) { const lh = pickLimb(x, y); if (lh) select(lh.id); return; }
  // another limb: select that one instead (the selected one is skipped, it's usually right under the pointer)
  const other = pickLimb(x, y, undefined, sel);
  if (other && other.d < 28) { select(other.id); return; }
  // tapping the selected limb while it's still on its hold: deselect
  const me = pickLimb(x, y);
  if (!isLifted(sel) && me && me.id === sel && me.d < 22) { select(null); return; }
  const hit = rockHit(x, y);
  if (!hit) return;
  // the limb moves towards the spot, as far as it reaches; the marker on it shows whether it can grab there
  const reached = steerLimbTo(sel, hit.point.x, hit.point.y);
  // mouse: the limb was already following the cursor, so take exactly what the marker shows.
  // touch: only take the spot that was tapped; if it's out of reach the limb just stretches towards it.
  if (mouse || reached) placeLifted(sel);
  else toast('Out of reach: the hand/foot stops at the edge of its reach', 'bad');
}

/** Live preview under the mouse (or under your finger while dragging a limb). Call once per frame. */
export function updatePreview() {
  preview.live = false;
  if (game.clipMode) { // placing a clip: the cyan clip marker follows the mouse (unless the arrow keys are steering it)
    if (hover && !clipPreview.kb) { const hit = rockHit(hover.x, hover.y); if (hit) showClipPreview(hit); else clipPreview.live = false; }
    return;
  }
  if (kbAim.active && kbAim.src === 'keys') return; // the arrow keys are steering (see keyboard.ts)
  const sel = game.selected;
  if (sel && isLifted(sel)) preview.live = true;      // keep the marker on a lifted limb
  // the selected limb follows the mouse (or the finger dragging it), as far as it can reach
  if (hover && game.state === 'climb' && sel && !limbs[sel].anim && !(down && !down.dragging)) {
    const hit = rockHit(hover.x, hover.y);
    if (hit) steerLimbTo(sel, hit.point.x, hit.point.y);
  }
}

function startClimb() { $('win').classList.add('hidden'); stopConfetti(); resetGame(); game.state = 'climb'; }

export function setupInput() {
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom: cam.zoom }; down = null; return;
    }
    const lh = game.state === 'climb' && !game.clipMode ? pickLimb(e.clientX, e.clientY) : null;
    down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, t: performance.now(), limb: lh ? lh.id : null, moved: false, dragging: false };
  });
  canvas.addEventListener('pointerleave', () => { if (!pointers.size) hover = null; });
  canvas.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) { if (e.pointerType === 'mouse') { hover = { x: e.clientX, y: e.clientY }; kbAim.src = 'pointer'; clipPreview.kb = false; } return; }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      cam.zoom = clamp((pinch.zoom * pinch.d) / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), 0.45, 2.6);
      return;
    }
    if (!down) return;
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10) down.moved = true;
    if (down.limb && down.moved && !down.dragging) { down.dragging = true; if (game.selected !== down.limb) select(down.limb); }
    if (down.dragging) { hover = { x: e.clientX, y: e.clientY }; kbAim.src = 'pointer'; }
    if (!down.limb && down.moved && game.state !== 'title') { // look around
      cam.yaw = clamp(cam.yaw - dx * 0.005, -1.1, 1.1);
      cam.look = clamp(cam.look + dy * 0.012, -6, 9);
    }
    down.lx = e.clientX; down.ly = e.clientY;
  });
  const endPointer = (e: PointerEvent) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!down) return;
    if (down.dragging && down.limb) {
      // let go of a dragged limb: it takes what the marker on it shows (it followed the finger as far as it reaches)
      const hit = rockHit(e.clientX, e.clientY);
      if (hit) steerLimbTo(down.limb, hit.point.x, hit.point.y);
      placeLifted(down.limb);
    } else if (!down.moved && performance.now() - down.t < 600) handleTap(e.clientX, e.clientY, e.pointerType === 'mouse');
    down = null;
    if (e.pointerType !== 'mouse') hover = null;
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); down = null; pinch = null; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); cam.zoom = clamp(cam.zoom * (1 + e.deltaY * 0.001), 0.45, 2.6); }, { passive: false });
  canvas.addEventListener('contextmenu', e => { e.preventDefault(); if (game.state === 'climb' && game.selected && !game.clipMode) select(null); }); // right-click: put the limb back

  // HUD buttons
  for (const b of document.querySelectorAll<HTMLButtonElement>('#limbPad button')) b.addEventListener('click', () => {
    const id = b.dataset.l as LimbId;
    if (game.state !== 'climb' || limbs[id].anim) return;
    select(game.selected === id ? null : id);
  });
  $('btnChalk').addEventListener('click', chalkUp);
  $('btnLetGo').addEventListener('click', () => { if (game.selected) letGo(game.selected); });
  $('btnClip').addEventListener('click', () => toggleClipMode());
  $('btnCam').addEventListener('click', recenterCamera);
  $('btnHelp').addEventListener('click', () => { $('title').classList.remove('hidden'); $('btnStart').textContent = game.state === 'title' ? 'Start climbing' : 'Resume'; });
  $('btnRestart').addEventListener('click', () => { if (game.state === 'title') return; startClimb(); toast('New attempt', 'good'); });
  $('btnStart').addEventListener('click', () => {
    $('title').classList.add('hidden');
    if (game.state === 'title') { startClimb(); cam.pos.set(0, 3, 9); }
  });
  $('btnAgain').addEventListener('click', () => { startClimb(); });

  // keyboard
  addEventListener('keydown', e => {
    if (typing(e)) return;
    const limbKey = LIMB_KEYS[e.key.toLowerCase()];
    if (limbKey) { const id = limbKey; if (game.state === 'climb' && !limbs[id].anim) { if (game.clipMode) toggleClipMode(false); select(game.selected === id ? null : id); } }
    else if (e.key === 'Escape') { if (game.clipMode) toggleClipMode(false); else select(null); }
    else if (e.key === 'c' || e.key === 'C') chalkUp();
    else if ((e.key === 'x' || e.key === 'X') && game.selected) letGo(game.selected);
    else if ((e.key === 'b' || e.key === 'B') && !e.repeat) toggleClipMode();
    else if (e.key === 'r' || e.key === 'R') recenterCamera();
    else if (e.key === 'h' || e.key === 'H') $('btnHelp').click();
  });
}
