/**
 * Keyboard limb control. Select a limb (Q/E hands, A/D feet), then move that hand/foot with the arrow keys.
 * Keys combine: Up+Left moves diagonally, Shift moves slowly for precise placement.
 * Enter or Space grabs/stands on what the limb is over; Esc puts it back. While placing a clip (B), the arrows move the
 * clip marker and Enter/Space places it. With no limb selected, ← → walk when standing on
 * the ground or a ledge (↑ ↓ look), and otherwise the arrows look around.
 *
 * The lifted limb moves smoothly (it speeds up and glides to a stop), as far as the body can reach: at the edge of its
 * reach it slides along that edge instead of stopping dead, and the body leans with it. It never snaps to holds. The
 * marker stays on the limb; its colour (white/red) tells you whether the limb can grab or stand there.
 * updateClimb() draws the limb at kbAim.p.
 */
import * as THREE from 'three';
import { clamp } from '../core/math';
import { SUMMIT, KEYAIM } from '../config';
import { camera } from '../render/stage';
import { surf, clearOfRock } from '../world/terrain';
import { limbs, body, BF, rootOf, solveBody, currentContacts } from '../climber/body';
import { game, kbAim, preview, clipPreview } from '../game/state';
import { evaluatePlacement, standingOn, walk, stopWalk, evaluateClip, placeClip } from '../game/rules';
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

/** Can the body reach the limb at x/y with the other limbs staying put? */
function reachable(id: LimbId, x: number, y: number) {
  const c = currentContacts(id);
  c[id] = aimPoint(id, x, y, _q);
  return solveBody(c, body.P).ok;
}

/**
 * Move the limb to the point the keys push it to (kbAim.x/y): all the way if it can reach, else the furthest reachable
 * point on the line from its shoulder/hip towards it (a short binary search), which slides it along the edge of its reach.
 */
function followAim(id: LimbId) {
  if (reachable(id, kbAim.x, kbAim.y)) { kbAim.lx = kbAim.x; kbAim.ly = kbAim.y; return; }
  const r = rootOf(id, BF), rx = r.x, ry = r.y;
  if (!reachable(id, rx, ry)) return; // the body is still settling: keep the limb where it is
  let lo = 0, hi = 1;
  for (let i = 0; i < 7; i++) {
    const t = (lo + hi) / 2;
    if (reachable(id, rx + (kbAim.x - rx) * t, ry + (kbAim.y - ry) * t)) lo = t; else hi = t;
  }
  kbAim.lx = rx + (kbAim.x - rx) * lo; kbAim.ly = ry + (kbAim.y - ry) * lo;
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
      if (e.repeat) return;
      if (game.clipMode) { placeClip(clipPreview.x, clipPreview.y); return; }
      if (!kbAim.active || !game.selected) return;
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

const clipV = { x: 0, y: 0 };
/** Placing a clip with the keyboard: arrows move the cyan clip marker smoothly over the rock. */
function updateClipAim(dt: number, dx: number, dy: number, moving: boolean) {
  if (moving) clipPreview.kb = true;
  if (!clipPreview.kb) { clipV.x = clipV.y = 0; return; }
  const len = Math.hypot(dx, dy) || 1, sp = held.fine ? KEYAIM.fineSpeed : KEYAIM.speed;
  const k = 1 - Math.exp(-dt * (moving ? KEYAIM.accel : KEYAIM.decel));
  clipV.x += ((dx / len) * sp - clipV.x) * k; clipV.y += ((dy / len) * sp - clipV.y) * k;
  // stay near the climber: a little beyond clipping reach of the chest
  const cx = BF.chest.x, cy = BF.chest.y + 0.2;
  let x = clipPreview.x + clipV.x * dt, y = clipPreview.y + clipV.y * dt;
  const ox = x - cx, oy = y - cy, d = Math.hypot(ox, oy), max = 1.3;
  if (d > max) { x = cx + (ox / d) * max; y = cy + (oy / d) * max; }
  clipPreview.x = x; clipPreview.y = clamp(y, 0.2, SUMMIT - 0.05);
  const ev = evaluateClip(clipPreview.x, clipPreview.y);
  clipPreview.ok = ev.ok; clipPreview.why = ev.why; clipPreview.live = true;
  clipPreview.point.set(clipPreview.x, clipPreview.y, surf(clipPreview.x, Math.min(clipPreview.y, SUMMIT)) + 0.03);
}

/** Call once per frame, after updatePreview(). Moves the selected limb and updates the placement marker. */
export function updateKeyboardAim(dt: number) {
  const dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dy = (held.up ? 1 : 0) - (held.down ? 1 : 0);
  const moving = dx !== 0 || dy !== 0;
  const id = game.selected;

  if (game.state === 'climb' && game.clipMode) { stopWalk(); updateClipAim(dt, dx, dy, moving); return; }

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
    kbAim.x = kbAim.lx = l.eff.x; kbAim.y = kbAim.ly = l.eff.y; kbAim.vx = kbAim.vy = 0;
    aimPoint(id, kbAim.lx, kbAim.ly, kbAim.p);
  }
  if (!kbAim.active) return;

  // Smooth velocity towards the direction of the held keys (diagonals normalised).
  const len = Math.hypot(dx, dy) || 1, sp = held.fine ? KEYAIM.fineSpeed : KEYAIM.speed;
  const k = 1 - Math.exp(-dt * (moving ? KEYAIM.accel : KEYAIM.decel));
  kbAim.vx += ((dx / len) * sp - kbAim.vx) * k;
  kbAim.vy += ((dy / len) * sp - kbAim.vy) * k;

  // Push the limb by the keys; it goes as far as the body can reach and slides along the edge of its reach.
  // The marker stays on the limb (inside its yellow ring): white where it can grab, red where it can't.
  const ox = kbAim.lx, oy = kbAim.ly;
  kbAim.x = clamp(kbAim.lx + kbAim.vx * dt, -10, 10);
  kbAim.y = clamp(kbAim.ly + kbAim.vy * dt, -0.2, SUMMIT + 0.35);
  followAim(id);
  kbAim.x = kbAim.lx; kbAim.y = kbAim.ly;
  if (dt > 0 && moving) { kbAim.vx = (kbAim.lx - ox) / dt; kbAim.vy = (kbAim.ly - oy) / dt; } // no speed builds up against the edge

  const s = aimScreen();
  const hit = rockHit(s.x, s.y);
  preview.live = false;
  if (hit) {
    const ev = evaluatePlacement(id, hit);
    showPreview(hit, ev);
    preview.live = true;
  }
  aimPoint(id, kbAim.lx, kbAim.ly, kbAim.p);
}
