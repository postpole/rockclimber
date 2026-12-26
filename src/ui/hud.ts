/** HTML overlay: height, timer, grip bars, chalk, progress, hints, toasts, win screen. */
import { clamp, isCoarse } from '../core/math';
import { SUMMIT, LEDGES } from '../config';
import { limbs, body } from '../climber/body';
import { game, preview, clipPreview, ctrl, teamMsg } from '../game/state';
import { fall } from '../game/fall';
import { attached, stableWith, standingOn } from '../game/rules';
import { CLIP } from '../config';
import { isDragging } from '../input/pointer';
import { isFocusMode } from './fullscreen';
import type { LimbId } from '../types';

export const $ = (id: string) => document.getElementById(id) as HTMLElement;

let toastTimer = 0;
/** A wait in seconds as m:ss (e.g. 105 -> "1:45"). */
export function fmtWait(s: number) {
  const t = Math.ceil(s);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

/**
 * Pop-up messages. They queue instead of replacing each other, so two arriving together (e.g. your partner's
 * "Clipped ✓" and "Off balance!") both show, one after the other. The same message again just stays up longer.
 */
type ToastKind = '' | 'good' | 'bad';
const toastQueue: { msg: string; kind: ToastKind }[] = [];
function showToast(msg: string, kind: ToastKind, secs: number) {
  const el = $('toast');
  el.textContent = msg;
  el.className = 'show ' + kind;
  toastTimer = secs;
}
export function toast(msg: string, kind: ToastKind = '') {
  const el = $('toast');
  if (toastTimer <= 0 || el.textContent === msg) { showToast(msg, kind, 1.6); return; }
  if (toastQueue.some(t => t.msg === msg)) return;
  toastQueue.push({ msg, kind });
  if (toastQueue.length > 3) toastQueue.shift();
  if (toastTimer > 0.9) toastTimer = 0.9; // the current one makes room sooner
}
/** A climber event both collaborative partners should see (falls, clips, checkpoints, balance): you and your partner. */
export function toastAll(msg: string, kind: ToastKind = '') { toast(msg, kind); teamMsg.send?.(msg, kind); }

/** Stopwatch format with tenths, e.g. 1:23.4 */
export function fmtClock(s: number) { const m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1); }
export function fmtTime(s: number) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
export const gripColor = (g: number) => (g > 55 ? '#5be39a' : g > 25 ? '#ffc44d' : '#ff5a4f');

export function setFade(opacity: number) { $('fade').style.opacity = String(opacity); }

export function syncLimbButtons(selected: LimbId | null) {
  for (const b of document.querySelectorAll<HTMLButtonElement>('#limbPad button')) b.classList.toggle('sel', b.dataset.l === selected);
}

export function showWin(time: number, moves: number, falls: number) {
  $('wTime').textContent = fmtTime(time);
  $('wMoves').textContent = String(moves);
  $('wFalls').textContent = String(falls);
  $('win').classList.remove('hidden');
}

export function initHUD() {
  // a mark on the height bar for every ledge (level 4 has three)
  for (const L of LEDGES) {
    const m = document.createElement('div'); m.className = 'mark'; m.style.bottom = (L / SUMMIT) * 100 + '%';
    $('progTrack').insertBefore(m, $('progDot'));
  }
}

let hudT = 0;
export function updateHUD(dt: number) {
  if (toastTimer > 0) {
    toastTimer -= dt;
    if (toastTimer <= 0) { const next = toastQueue.shift(); if (next) showToast(next.msg, next.kind, toastQueue.length ? 1.1 : 1.6); else $('toast').classList.remove('show'); }
  }
  hudT += dt; if (hudT < 0.05) return; hudT = 0; // 20 Hz is plenty for DOM updates

  const h = game.state === 'falling' && fall.rag ? Math.max(0, fall.rag.p.pelvis.y - 0.88) : Math.max(0, body.P.y - 0.88);
  $('height').innerHTML = h.toFixed(1) + '<span>m</span>';
  $('timer').textContent = fmtClock(game.time);
  $('movesTxt').textContent = game.moves + ' moves';
  $('fallsTxt').textContent = game.falls + (game.falls === 1 ? ' fall' : ' falls');
  $('progDot').style.bottom = clamp(h / (SUMMIT - 0.2), 0, 1) * 100 + '%';
  $('progFill').style.height = clamp(game.best / (SUMMIT - 0.2), 0, 1) * 100 + '%';
  for (const [id, el] of [['lh', 'gL'], ['rh', 'gR']] as [LimbId, string][]) {
    const g = limbs[id].grip;
    $(el).style.width = g + '%';
    $(el).style.background = gripColor(g);
  }
  $('chalkN').textContent = String(game.chalk);
  $('hud').style.opacity = game.celebrateT >= 0 ? '0' : '1'; // clear view for the summit celebration
  ($('btnChalk') as HTMLButtonElement).disabled = game.chalk <= 0 || game.state !== 'climb';
  const sl = game.selected ? limbs[game.selected] : null;
  ($('btnLetGo') as HTMLButtonElement).disabled = game.state !== 'climb' || !sl || !sl.hand || !sl.hold || !!sl.anim;
  // Clip button doubles as the rope-loading bar.
  const clip = $('btnClip') as HTMLButtonElement, loading = game.clipCooldown > 0;
  clip.disabled = game.state !== 'climb' || loading;
  clip.classList.toggle('loading', loading);
  clip.classList.toggle('active', game.clipMode);
  clip.style.setProperty('--fill', (loading ? (1 - game.clipCooldown / CLIP.cooldown) * 100 : 100) + '%');
  $('clipTxt').textContent = loading ? `Rope ${fmtWait(game.clipCooldown)}` : game.clipMode ? 'Cancel' : 'Clip bolt';
  for (const b of document.querySelectorAll<HTMLButtonElement>('#limbPad button')) b.classList.toggle('busy', !!limbs[b.dataset.l as LimbId].anim);
  $('vignette').style.opacity = String(game.state === 'climb' ? clamp((30 - Math.min(limbs.lh.grip, limbs.rh.grip)) / 30, 0, 1) : 0);

  let txt = '', warn = false;
  const focus = isFocusMode();
  if (game.state === 'climb') {
    const sel = game.selected;
    if (game.clipMode) {
      if (clipPreview.live && !clipPreview.ok) { warn = true; txt = '✕ ' + clipPreview.why; }
      else txt = isCoarse ? (clipPreview.live ? 'Tap to clip here · Esc to cancel' : 'Tap the rock to place your clip') : 'Arrows move the clip · Enter places it · Esc cancels';
    } else if (sel) {
      txt = focus ? limbs[sel].name : isCoarse ? `${limbs[sel].name}: drag anywhere and release to place` : `${limbs[sel].name}: arrows move it · Enter grabs · Esc puts it back`;
      if (preview.live && preview.pending) txt = 'Checking that spot with your partner…';
      else if (preview.live || preview.flash > 0) { warn = !preview.ok; txt = preview.ok ? (isDragging() ? 'Release to place' : focus ? limbs[sel].name : isCoarse ? 'Tap here to place' : (limbs[sel].hand ? 'Enter to grab here · Esc to put it back' : 'Enter to place it here · Esc to put it back')) : '✕ ' + preview.why; }
      if (!isDragging() && limbs[sel].hold && !stableWith(attached().filter(o => o !== sel))) { warn = true; txt = `⚠ Letting go with the ${limbs[sel].name.toLowerCase()} will make you fall`; }
    } else if (focus) txt = '';
    else if (!isCoarse && standingOn() && ctrl.limbs === 'feet') txt = `← → walk along the ${standingOn()!.type} · A or D picks a foot`;
    else if (!isCoarse && standingOn() && game.moves > 0 && ctrl.limbs === 'all') txt = `← → walk along the ${standingOn()!.type}, or select a hand or foot to climb`;
    // collaborative: only the limbs you control
    else if (ctrl.limbs === 'feet') txt = isCoarse ? 'Tap a foot circle, then drag anywhere' : 'Press A or D to pick a foot, then the arrows to move it · Enter places it';
    else if (ctrl.limbs === 'hands') txt = isCoarse ? 'Tap a hand circle, then drag anywhere' : 'Press Q or E to pick a hand, then the arrows to move it · Enter grabs';
    else if (isCoarse) txt = 'Tap a hand or foot circle, then drag anywhere';
    else txt = game.moves === 0 ? 'Press Q or E to pick a hand, then the arrows to move it' : 'Q / E hands · A / D feet · arrows move · Enter grabs';
  } else if (game.state === 'falling') txt = fall.rag && fall.rag.bolt ? 'The rope caught you at your last clip…' : 'Falling…';
  else if (game.state === 'mantle') txt = 'Pulling up onto the ledge…';
  else if (game.state === 'topout') txt = game.celebrateT >= 0 ? '' : 'Mantling onto the summit!';
  const hint = $('hint');
  hint.textContent = txt;
  hint.classList.toggle('warn', warn);
  hint.style.opacity = txt ? '1' : '0';
}
