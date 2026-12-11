import * as THREE from 'three';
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
  /** Told the player once this climb that a hand held too long goes numb. */
  numbWarned: false,
  balanceT: 0,
  /** Seconds until the next bolt can be clipped (rope loading after a clip). */
  clipCooldown: 0,
  /** Placing a clip (B): the cyan clip marker follows the pointer / arrow keys. */
  clipMode: false,
  /** x of the last ledge checkpoint stood on. */
  checkpointX: 0,
  /** Seconds since the summit celebration started, or -1. Drives the camera orbit. */
  celebrateT: -1,
};

/** In a room (set by net/room.ts): mySlot = your lane. Everyone has their own rope and clips. */
export const team = { on: false, mySlot: 0 };

/**
 * Who controls what (collaborative rooms, set by net/room.ts). limbs: which limbs you move ('hands' = Q/E, 'feet' =
 * A/D). mirror: someone else runs your climber (you're its Feet person: your climber copies your partner's, and your
 * foot moves are sent to them). ready: false while your climber is waiting for a partner (waitMsg says why).
 */
export const ctrl = { limbs: 'all' as 'all' | 'hands' | 'feet', mirror: false, ready: true, waitMsg: '' };
/**
 * Collaborative Hands person: the foot your Feet partner is steering right now (sent ~20x a second), so it follows their
 * pointer on the climber you run, like your own hands do. Expires if their updates stop.
 */
export const remoteAim = { limb: null as LimbId | null, p: new THREE.Vector3(), until: 0 };

/** Collaborative Feet person: where foot moves go (net/room.ts sends them to the Hands person who runs the climber). */
export const moveListeners: ((id: 'lf' | 'rf', holdId: number) => void)[] = [];

/** Whose climb the camera shows: null = yours, else a room player's id (picked in the room's player list). */
export const view = { watch: null as string | null };

/** The clip marker while placing a clip: cyan when the spot works, red when it doesn't. */
export const clipPreview = { live: false, ok: false, point: V(), why: '', x: 0, y: 0, kb: false };

/** The placement marker: white when the picked spot works, red when it doesn't. */
export const preview = { live: false, ok: false, point: V(), flash: 0, why: '' };

export function resetStats() {
  Object.assign(game, { moves: 0, falls: 0, time: 0, started: false, best: 0, chalk: GRIP.chalkUses, checkpoint: null, pumpWarned: false, numbWarned: false, balanceT: 0, clipCooldown: 0, clipMode: false, checkpointX: 0, celebrateT: -1 });
}

/**
 * The lifted limb, steered by the arrow keys or the mouse/finger (src says which). lx/ly is where it is (wall coords,
 * kept within reach), x/y the marker on it (the same point once each frame is done), vx/vy its velocity (keys), and p
 * the limb point in 3D.
 */
export const kbAim = { active: false, src: 'keys' as 'keys' | 'pointer', limb: null as LimbId | null, x: 0, y: 0, vx: 0, vy: 0, lx: 0, ly: 0, p: V() };
