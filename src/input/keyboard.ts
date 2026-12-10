/**
 * Keyboard limb control. Select a limb (Q/E hands, A/D feet), then move that hand/foot with the arrow keys.
 * Keys combine: Up+Left moves diagonally, Shift moves slowly for precise placement.
 * Enter or Space grabs/stands on what the limb is over; Esc puts it back. With no limb selected, ← → walk when standing on
 * the ground or a ledge (↑ ↓ look), and otherwise the arrows look around.
 *
 * The limb lifts off the rock and follows the keys smoothly (it speeds up and glides to a stop); the body leans
 * with it and it stops at the edge of reach. It never snaps to holds: it stays exactly where you steer it, and only
 * the marker colour (white/red) tells you whether the spot is valid, as with the mouse. updateClimb() draws the limb at kbAim.p.
 */
import * as THREE from 'three';
import { clamp } from '../core/math';
import { SUMMIT, KEYAIM } from '../config';
import { camera } from '../render/stage';
import { surf, clearOfRock } from '../world/terrain';
import { limbs, body, BF, rootOf, solveBody, currentContacts } from '../climber/body';
import { game, kbAim, preview } from '../game/state';
import { evaluatePlacement, standingOn, walk, stopWalk } from '../game/rules';
import { cam } from './camera';
import { rockHit, showPreview, placeAt } from './pointer';
import type { LimbId } from '../types';

const held = { up: false, down: false, left: false, right: false, fine: false };
const ARROWS: Record<string, 'up' | 'down' | 'left' | 'right'> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

const _p = new THREE.Vector3(), _q = new THREE.Vector3();
const _s = { x: 0, y: 0 };
/** Screen position of the rock spot under the limb (wall coords kbAim.x/y). */
function aimScreen() {
  _p.set(kbAim.x, kbAim.y, surf(kbAim.x, Math.min(kbAim.y, SUMMIT)) + 0.02).project(camera);
  _s.x = ((_p.x + 1) / 2) * innerWidth; _s.y = ((1 - _p.y) / 2) * innerHeight;
  return _s;
}

/** Where the lifted hand/foot sits for wall coords x/y: just off the rock surface. */
function aimPoint(id: LimbId, x: number, y: number, out: THREE.Vector3) {
  const l = limbs[id];
  out.set(x, y, surf(x, Math.min(y, SUMMIT)) + (l.hand ? KEYAIM.handLift : KEYAIM.footLift));
  return clearOfRock(out, l.hand ? 0.05 : 0.056);
}

/** Can the body reach the limb at x/y (other limbs staying put)? Moving back towards the shoulder/hip is always allowed. */
function canGo(id: LimbId, x: number, y: number) {
  const c = currentContacts(id);
  c[id] = aimPoint(id, x, y, _q);
  if (solveBody(c, body.P).ok) return true;
  const r = rootOf(id, BF);
  return Math.hypot(x - r.x, y - r.y) < Math.hypot(kbAim.x - r.x, kbAim.y - r.y);
}

function releaseFocusedButton() {
  const a = document.activeElement as HTMLElement | null;
  if (a && a.tagName === 'BUTTON') a.blur(); // so Space/Enter don't also press a HUD button
}

export function setupKeyboardAim() {
  addEventListener('keydown', e => {
    held.fine = e.shiftKey;
    const dir = ARROWS[e.key];
    if (dir) { held[dir] = true; e.preventDefault(); releaseFocusedButton(); return; }
    if ((e.key === 'Enter' || e.key === ' ') && game.state === 'climb') {
      e.preventDefault(); releaseFocusedButton();
      if (e.repeat || !kbAim.active || !game.selected) return;
      const s = aimScreen();
      placeAt(game.selected, s.x, s.y);
    }
  });
  addEventListener('keyup', e => {
    held.fine = e.shiftKey;
    const dir = ARROWS[e.key];
    if (dir) held[dir] = false;
  });
  addEventListener('blur', () => { held.up = held.down = held.left = held.right = held.fine = false; });
}

/** Call once per frame, after updatePreview(). Moves the selected limb and updates the placement marker. */
export function updateKeyboardAim(dt: number) {
  const dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dy = (held.up ? 1 : 0) - (held.down ? 1 : 0);
  const moving = dx !== 0 || dy !== 0;
  const id = game.selected;

  if (game.state !== 'climb' || !id || limbs[id].anim) {
    kbAim.active = false; kbAim.limb = null;
    // No limb selected. Standing on the ground or a ledge: ← → walk. Otherwise arrows look around (same limits as dragging).
    const walking = game.state === 'climb' && !id && dx !== 0 && !!standingOn();
    if (walking) walk(dx, dt); else stopWalk();
    if (moving && game.state !== 'title') {
      const sp = held.fine ? 0.35 : 1;
      if (!walking) cam.yaw = clamp(cam.yaw - dx * KEYAIM.lookSpeed * sp * dt, -1.1, 1.1);
      cam.look = clamp(cam.look + dy * KEYAIM.lookSpeed * 3 * sp * dt, -6, 9);
    }
    return;
  }
  stopWalk();

  const l = limbs[id];
  if (kbAim.limb !== id) kbAim.active = false; // selection changed
  if (moving && !kbAim.active) {
    kbAim.active = true; kbAim.limb = id;
    kbAim.x = l.eff.x; kbAim.y = l.eff.y; kbAim.vx = kbAim.vy = 0;
    aimPoint(id, kbAim.x, kbAim.y, kbAim.p);
  }
  if (!kbAim.active) return;

  // Smooth velocity towards the direction of the held keys (diagonals normalised).
  const len = Math.hypot(dx, dy) || 1, sp = held.fine ? KEYAIM.fineSpeed : KEYAIM.speed;
  const k = 1 - Math.exp(-dt * (moving ? KEYAIM.accel : KEYAIM.decel));
  kbAim.vx += ((dx / len) * sp - kbAim.vx) * k;
  kbAim.vy += ((dy / len) * sp - kbAim.vy) * k;

  // Move the limb, but only as far as the body can reach: slide along the edge of reach, or stop.
  if (kbAim.vx !== 0 || kbAim.vy !== 0) {
    const nx = clamp(kbAim.x + kbAim.vx * dt, -10, 10), ny = clamp(kbAim.y + kbAim.vy * dt, -0.2, SUMMIT + 0.35);
    if (canGo(id, nx, ny)) { kbAim.x = nx; kbAim.y = ny; }
    else if (canGo(id, nx, kbAim.y)) { kbAim.x = nx; kbAim.vy = 0; }
    else if (canGo(id, kbAim.x, ny)) { kbAim.y = ny; kbAim.vx = 0; }
    else { kbAim.vx = kbAim.vy = 0; }
  }

  const s = aimScreen();
  const hit = rockHit(s.x, s.y);
  preview.live = false;
  if (hit) {
    const ev = evaluatePlacement(id, hit);
    showPreview(hit, ev);
    preview.live = true;
  }
  aimPoint(id, kbAim.x, kbAim.y, kbAim.p);
}
