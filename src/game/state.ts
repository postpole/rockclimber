/** Shared, mutable game state. Kept in one place so every system reads the same values. */
import { V } from '../core/math';
import { GRIP } from '../config';
import type { GameMode, LimbId } from '../types';

export const game = {
  state: 'title' as GameMode,
  moves: 0,
  falls: 0,
  time: 0,
  started: false,
  /** Highest height reached this attempt (m). */
  best: 0,
  chalk: GRIP.chalkUses,
  /** Y of the last ledge stood on, or null. */
  checkpoint: null as number | null,
  selected: null as LimbId | null,
  pumpWarned: false,
  balanceT: 0,
};

/** The placement marker: white when the picked spot works, red when it doesn't. */
export const preview = { live: false, ok: false, point: V(), flash: 0, why: '' };

export function resetStats() {
  Object.assign(game, { moves: 0, falls: 0, time: 0, started: false, best: 0, chalk: GRIP.chalkUses, checkpoint: null, pumpWarned: false, balanceT: 0 });
}

/** Arrow-key limb control: the selected limb is lifted and held at p (wall coords x/y, velocity vx/vy). */
export const kbAim = { active: false, limb: null as LimbId | null, x: 0, y: 0, vx: 0, vy: 0, p: V() };
