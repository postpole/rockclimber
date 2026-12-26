/**
 * Picking up where you left off. The start screen (how to play) shows only the first time; after that a reload goes
 * straight into the game, back where you were: your stance on the rock, your clips, time, moves, falls, chalk, grip,
 * last ledge checkpoint and the clip wait. Saved in this browser (localStorage) about once a second while climbing,
 * per wall (seed + level + lanes). Reaching the top clears it, so the next visit starts a fresh climb.
 * On the room wall the clips come from the room server, so only your own stance and stats are restored.
 */
import { ROUTE, ROUTE_LEVEL, LANES, LEVEL_NO } from '../config';
import { holds } from '../world/holds';
import { bolts, addClip } from '../world/bolts';
import { limbs, body } from '../climber/body';
import { game } from './state';
import { myStance, setStance } from './rules';
import type { Hold, LimbId, Stance } from '../types';

const MOBILE_INTRO_KEY = 'rockclimber.seenMobileControls';
const INTRO_KEY = 'rockclimber.seenIntro';
const SAVE_KEY = 'rockclimber.progress.v1' + (LEVEL_NO > 1 ? '.L' + LEVEL_NO : ''); // one save per level
const wallKey = () => `${ROUTE.seed}|${ROUTE_LEVEL}|${LANES}|${holds.length}`;

const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string | null) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* private mode: nothing kept */ } };

/** Has this browser seen the start screen (and pressed Start) before? */
export const seenIntro = () => get(INTRO_KEY) === '1';
export const seenMobileIntro = () => get(MOBILE_INTRO_KEY) === '1';
export const markIntroSeen = (mobile: boolean) => {
  set(INTRO_KEY, '1');
  if (mobile) set(MOBILE_INTRO_KEY, '1');
};

type SavedStance = { h: Partial<Record<LimbId, number>>; P: [number, number, number] };
interface Saved {
  wall: string;
  stance: SavedStance;
  clips: { x: number; y: number; by: number; st: SavedStance | null }[];
  moves: number; falls: number; time: number; best: number; chalk: number;
  checkpoint: number | null; checkpointX: number; wait: number; grip: [number, number];
}

const packStance = (s: Stance): SavedStance => {
  const h: SavedStance['h'] = {};
  for (const id of Object.keys(s.holds) as LimbId[]) h[id] = s.holds[id]!.id;
  return { h, P: [s.P.x, s.P.y, s.P.z] };
};
function unpackStance(s: SavedStance): Stance | null {
  const map: Partial<Record<LimbId, Hold>> = {};
  for (const id of Object.keys(s.h) as LimbId[]) { const h = holds[s.h[id]!]; if (!h) return null; map[id] = h; }
  return { holds: map, P: body.P.clone().set(s.P[0], s.P[1], s.P[2]) };
}

let saveT = 0;
/** Call every frame: saves now and then while you're on the rock (not mid-fall, mantle or celebration). */
export function updateSave(dt: number) {
  if (game.state === 'topout') { if (get(SAVE_KEY)) set(SAVE_KEY, null); return; } // finished: next time starts fresh
  if ((saveT += dt) < 1) return;
  saveT = 0;
  saveNow();
}
export function saveNow() {
  if (game.state !== 'climb') return;
  const st = myStance();
  if (!st) return;
  const s: Saved = {
    wall: wallKey(), stance: packStance(st),
    clips: LANES > 1 ? [] : bolts.map(b => ({ x: b.x, y: b.y, by: b.by, st: b.stance ? packStance(b.stance) : null })),
    moves: game.moves, falls: game.falls, time: game.time, best: game.best, chalk: game.chalk,
    checkpoint: game.checkpoint, checkpointX: game.checkpointX, wait: game.clipCooldown,
    grip: [limbs.lh.grip, limbs.rh.grip],
  };
  set(SAVE_KEY, JSON.stringify(s));
}

/** Put you back where you left off on this wall, if there's a save. Returns whether it did. */
export function restoreProgress(): boolean {
  let s: Saved;
  try { s = JSON.parse(get(SAVE_KEY) || 'null'); } catch { return false; }
  if (!s || s.wall !== wallKey()) return false;
  const st = unpackStance(s.stance);
  if (!st) return false;
  if (LANES === 1) for (const c of s.clips) addClip(c.x, c.y, c.st ? unpackStance(c.st) : null, c.by);
  setStance(st.holds, st.P);
  limbs.lh.grip = s.grip[0]; limbs.rh.grip = s.grip[1];
  Object.assign(game, { moves: s.moves, falls: s.falls, time: s.time, best: s.best, chalk: s.chalk, checkpoint: s.checkpoint, checkpointX: s.checkpointX, clipCooldown: s.wait, started: s.moves > 0 });
  return true;
}
