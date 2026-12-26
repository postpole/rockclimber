import { $ } from './hud';
import type { LimbId } from '../types';

const TOUR_KEY = 'rockclimber.seenFullscreenTour';
const steps = [
  { id: 'zones', title: 'Four areas, four limbs', text: 'Start a drag in one of the four areas to move that limb. The top half controls your hands and the bottom half your feet. Release when the limb reaches a hold.' },
  { id: 'release', title: 'Double-tap to let go', text: 'Double-tap the upper left to release your left hand, or the upper right to release your right hand. You need enough support from your other limbs.' },
  { id: 'tools', title: 'Tools stay within reach', text: 'Chalk up from the bottom bar. Tap Clip bolt, then tap the rock to place it. You can also tap a hand’s area once and use Let go.' },
  { id: 'stats', title: 'Track your climb', text: 'The line on the left tracks your progress to the summit. The arrow on the right opens height and time. Tap it again to hide them.' },
  { id: 'levels', title: 'Levels and full screen', text: 'Your current level is at the top left. Tap it to see all levels. Use the button at the top right to exit full screen.' },
];

export const isFocusMode = () => document.body.classList.contains('focus');
export const isFocusTourOpen = () => ($('focusTour') as HTMLDialogElement).open;

/** The starting point owns the gesture, even when the drag crosses into another area. */
export function focusLimbAt(x: number, y: number): LimbId {
  const left = x < innerWidth / 2;
  if (y < innerHeight / 2) return left ? 'lh' : 'rh';
  return left ? 'lf' : 'rf';
}

export function setupFullscreen() {
  const tour = $('focusTour') as HTMLDialogElement;
  const next = $('focusTourNext');
  const statsButton = $('btnFocusStats');
  const root = document.documentElement;
  let step = 0;
  let seen = false;
  let nativeFullscreen = false;
  try { seen = localStorage.getItem(TOUR_KEY) === '1'; } catch { /* private mode */ }

  function setStats(open: boolean) {
    document.body.classList.toggle('focus-stats', open);
    statsButton.setAttribute('aria-expanded', String(open));
    statsButton.setAttribute('aria-label', open ? 'Hide height and time' : 'Show height and time');
  }

  function showStep() {
    const { id, title, text } = steps[step];
    document.body.dataset.focusStep = tour.dataset.step = id;
    $('focusTourCount').textContent = `Step ${step + 1} of ${steps.length}`;
    $('focusTourTitle').textContent = title;
    $('focusTourText').textContent = text;
    next.textContent = step === steps.length - 1 ? 'Done' : 'Next';
    setStats(id === 'stats');
    $('focusTourTitle').focus();
  }

  function leaveFocus() {
    if (tour.open) tour.close();
    setStats(false);
    document.body.classList.remove('focus');
  }

  $('btnFocus').addEventListener('click', async () => {
    document.body.classList.add('focus');
    setStats(false);
    try { await root.requestFullscreen?.(); } catch { /* The layout also works when native full screen is unavailable. */ }
    if (!isFocusMode() || seen || tour.open) return;
    step = 0;
    tour.showModal();
    showStep();
  });
  $('btnUnfocus').addEventListener('click', () => {
    leaveFocus();
    if (document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
    $('btnFocus').focus();
  });
  document.addEventListener('fullscreenchange', () => {
    if (document.fullscreenElement === root) nativeFullscreen = true;
    else if (nativeFullscreen) {
      nativeFullscreen = false;
      leaveFocus();
    }
  });
  statsButton.addEventListener('click', () => setStats(statsButton.getAttribute('aria-expanded') !== 'true'));
  next.addEventListener('click', () => {
    if (step < steps.length - 1) {
      step += 1;
      showStep();
      return;
    }
    seen = true;
    try { localStorage.setItem(TOUR_KEY, '1'); } catch { /* private mode */ }
    tour.close();
  });
  tour.addEventListener('close', () => {
    delete document.body.dataset.focusStep;
    delete tour.dataset.step;
    setStats(false);
  });
}
