/**
 * HUD for throwing the rope (T) and jumping (J), levels 2-4: their buttons (shown only on walls that have them), the
 * power meter with its target tick, and the hint while aiming. On touch: tap the button to start aiming, tap the rock
 * to aim, then hold the button and let go to throw / jump. With a keyboard: hold Space, let go.
 */
import { isCoarse } from '../core/math';
import { game } from '../game/state';
import { throwSt, toggleThrow, startCharge, releaseThrow, idealPower, throwingLevel, stopThrow } from '../game/throw';
import { jumpSt, toggleJump, startJumpCharge, releaseJump, idealJumpPower, jumpingLevel, stopJump } from '../game/jump';

const $ = (id: string) => document.getElementById(id)!;

function holdButton(id: string, on: () => boolean, start: () => void, charge: () => void, release: () => void, charging: () => boolean) {
  const b = $(id);
  b.addEventListener('pointerdown', e => { e.preventDefault(); if (!on()) start(); else charge(); });
  const up = () => { if (charging()) release(); };
  b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
  b.addEventListener('contextmenu', e => e.preventDefault());
}

export function setupMoves() {
  ($('btnThrow') as HTMLElement).style.display = throwingLevel() ? '' : 'none';
  ($('btnJump') as HTMLElement).style.display = jumpingLevel() ? '' : 'none';
  ($('moveRow') as HTMLElement).style.display = throwingLevel() || jumpingLevel() ? '' : 'none';
  holdButton('btnThrow', () => throwSt.on, () => { stopJump(); toggleThrow(true); }, startCharge, () => releaseThrow(), () => throwSt.charging);
  holdButton('btnJump', () => jumpSt.on, () => { stopThrow(); toggleJump(true); }, startJumpCharge, () => releaseJump(), () => jumpSt.charging);
}

export function updateMoves() {
  const th = throwSt.on, ju = jumpSt.on, show = game.state === 'climb' && (th || ju);
  const meter = $('power');
  meter.classList.toggle('hidden', !show);
  $('btnThrow').classList.toggle('active', th);
  $('btnJump').classList.toggle('active', ju);
  $('throwTxt').textContent = throwSt.wait > 0 ? `Rope ${Math.ceil(throwSt.wait)} s` : th ? (isCoarse ? 'Hold · throw' : 'Throwing') : 'Throw rope';
  $('jumpTxt').textContent = ju ? (isCoarse ? 'Hold · jump' : 'Jumping') : 'Jump';
  if (!show) return;
  const p = th ? throwSt.power : jumpSt.power, ideal = th ? idealPower() : idealJumpPower();
  ($('powerFill') as HTMLElement).style.width = (p * 100).toFixed(1) + '%';
  ($('powerTick') as HTMLElement).style.left = (ideal * 100).toFixed(1) + '%';
  $('powerLbl').textContent = th ? 'THROW' : 'JUMP';
  // the hint (overrides the HUD's normal one while aiming)
  const charging = th ? throwSt.charging : jumpSt.charging;
  const hint = $('hint');
  hint.classList.remove('warn');
  hint.textContent = charging ? 'Let go when the bar reaches the mark'
    : isCoarse ? `Tap the rock to aim · hold ${th ? 'Throw' : 'Jump'}, let go at the mark`
    : `Arrows aim · hold Space, let go at the mark · Esc stops`;
  hint.style.opacity = '1';
}
