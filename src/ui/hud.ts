/** HTML overlay: height, timer, grip bars, chalk, progress, hints, toasts, win screen. */
import { clamp, isCoarse } from '../core/math';
import { SUMMIT, LEDGES } from '../config';
import { limbs, body } from '../climber/body';
import { game, preview } from '../game/state';
import { fall } from '../game/fall';
import { attached, stableWith } from '../game/rules';
import { isDragging } from '../input/pointer';
import type { LimbId } from '../types';

export const $ = (id: string) => document.getElementById(id) as HTMLElement;

let toastTimer = 0;
export function toast(msg: string, kind: '' | 'good' | 'bad' = '') {
  const el = $('toast');
  el.textContent = msg;
  el.className = 'show ' + kind;
  toastTimer = 1.6;
}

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
  $('mk1').style.bottom = (LEDGES[0] / SUMMIT) * 100 + '%';
  $('mk2').style.bottom = (LEDGES[1] / SUMMIT) * 100 + '%';
}

let hudT = 0;
export function updateHUD(dt: number) {
  if (toastTimer > 0) { toastTimer -= dt; if (toastTimer <= 0) $('toast').classList.remove('show'); }
  hudT += dt; if (hudT < 0.05) return; hudT = 0; // 20 Hz is plenty for DOM updates

  const h = game.state === 'falling' && fall.rag ? Math.max(0, fall.rag.p.pelvis.y - 0.88) : Math.max(0, body.P.y - 0.88);
  $('height').innerHTML = h.toFixed(1) + '<span>m</span>';
  $('timer').textContent = fmtTime(game.time);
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
  ($('btnChalk') as HTMLButtonElement).disabled = game.chalk <= 0 || game.state !== 'climb';
  for (const b of document.querySelectorAll<HTMLButtonElement>('#limbPad button')) b.classList.toggle('busy', !!limbs[b.dataset.l as LimbId].anim);
  $('vignette').style.opacity = String(game.state === 'climb' ? clamp((30 - Math.min(limbs.lh.grip, limbs.rh.grip)) / 30, 0, 1) : 0);

  let txt = '', warn = false;
  if (game.state === 'climb') {
    const sel = game.selected;
    if (sel) {
      txt = `${limbs[sel].name}: ${isCoarse ? 'tap' : 'click'} the rock where you want to place it`;
      if (preview.live || preview.flash > 0) { warn = !preview.ok; txt = preview.ok ? (isDragging() ? 'Release to place' : 'Click to place') : '✕ ' + preview.why; }
      if (limbs[sel].hold && !stableWith(attached().filter(o => o !== sel))) { warn = true; txt = `⚠ Letting go with the ${limbs[sel].name.toLowerCase()} will make you fall`; }
    } else txt = game.moves === 0 ? 'Tap a hand on your climber, then tap the rock where it should go' : 'Select a hand or foot to move it';
  } else if (game.state === 'falling') txt = fall.rag && fall.rag.bolt ? 'The rope caught you at the last bolt…' : 'Falling…';
  else if (game.state === 'topout') txt = 'Mantling onto the summit!';
  const hint = $('hint');
  hint.textContent = txt;
  hint.classList.toggle('warn', warn);
  hint.style.opacity = txt ? '1' : '0';
}
