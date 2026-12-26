/**
 * Levels for the player: which are unlocked (finish a level to open the next, remembered in this browser), the level
 * picker and current level in the HUD, and the "Next level" button on the summit card. Changing
 * level reloads the page on it (config.ts reads the level once). Inside a room the room's level is fixed.
 */
import { LEVEL, LEVEL_NO, LEVEL_DEFS } from '../config';
import { $ } from '../ui/hud';

const UNLOCK_KEY = 'rockclimber.unlocked';
const inRoom = () => /[?&](room|create)=/.test(location.search);

/** The highest level this browser has opened (1 = only the first). */
export function unlockedUpTo(): number {
  try { const v = parseInt(localStorage.getItem(UNLOCK_KEY) || '1', 10); return Math.max(1, Math.min(LEVEL_DEFS.length, v || 1)); } catch { return 1; }
}
/** Reached the top: open the next level. */
export function unlockNext() {
  if (LEVEL_NO >= LEVEL_DEFS.length || unlockedUpTo() > LEVEL_NO) return;
  try { localStorage.setItem(UNLOCK_KEY, String(LEVEL_NO + 1)); } catch { /* private mode */ }
}
/** Reload the page on level n (your own wall: no room, the default route). */
export function goToLevel(n: number) {
  const q = new URLSearchParams(location.search);
  for (const k of ['room', 'create', 'lanes', 'seed', 'level']) q.delete(k);
  if (n > 1) q.set('level', String(n));
  try { localStorage.setItem('rockclimber.level', String(n)); } catch { /* private mode */ }
  location.assign(location.pathname + (q.toString() ? '?' + q : ''));
}

export const isLevelPickerOpen = () => ($('levelMenu') as HTMLDialogElement).open;
export const showLevelButton = () => { $('btnLevels').hidden = false; };

function renderLevelPicker() {
  const box = $('levelPick'), up = unlockedUpTo(), room = inRoom();
  box.innerHTML = LEVEL_DEFS.map(d => {
    const locked = d.n > up && d.n !== LEVEL_NO, cur = d.n === LEVEL_NO;
    return `<button class="lvl${cur ? ' cur' : ''}${locked ? ' locked' : ''}" data-n="${d.n}" data-rock="${d.rock}"
      aria-label="Level ${d.n}, ${d.name}, ${d.summit} m${locked ? ', locked' : ''}" ${cur ? 'aria-current="true"' : ''} ${locked || (room && !cur) ? 'disabled' : ''}>
      <b>${d.n}${locked ? ' <span aria-hidden="true">🔒</span>' : ''}</b><span>${d.name}</span><i>${d.summit} m</i></button>`;
  }).join('');
  $('levelNote').textContent = room ? 'Leave the room to change levels.'
    : up < LEVEL_DEFS.length ? `Finish level ${up} to unlock level ${up + 1}.` : 'All levels unlocked.';
}

export function setupLevels() {
  $('titleGoal').textContent = `Level ${LEVEL.n} · ${LEVEL.name}: climb ${Math.floor(LEVEL.summit)} m to the summit`;
  $('currentLevel').textContent = `Level ${LEVEL.n}`;
  $('btnLevels').setAttribute('aria-label', `Levels, currently level ${LEVEL.n}: ${LEVEL.name}`);
  $('btnStart').addEventListener('click', showLevelButton);
  const menu = $('levelMenu') as HTMLDialogElement;
  $('btnLevels').addEventListener('click', () => {
    renderLevelPicker();
    menu.showModal();
  });
  $('btnCloseLevels').addEventListener('click', () => menu.close());
  $('levelPick').addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest('button.lvl') as HTMLButtonElement | null;
    if (!b || b.disabled) return;
    const n = +b.dataset.n!;
    if (n === LEVEL_NO) return;
    goToLevel(n);
  });
  $('btnNextLevel').addEventListener('click', () => goToLevel(LEVEL_NO + 1));
}
/** Summit card: offer the next level (on your own wall, not in a room). */
export function showNextLevel() {
  const b = $('btnNextLevel');
  const show = LEVEL_NO < LEVEL_DEFS.length && !inRoom();
  b.style.display = show ? '' : 'none';
  if (show) b.textContent = `Next: Level ${LEVEL_NO + 1} · ${LEVEL_DEFS[LEVEL_NO].name} →`;
}
