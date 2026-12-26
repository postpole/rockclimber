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
export const remoteAim = { limb: null as LimbId | null, p: new THREE.Vector3(), target: new THREE.Vector3(), until: 0 };

/**
 * Collaborative rooms share one climber, run on the Hands person's device. What's drawn over it is shared too, so both
 * screens show the same thing:
 *   partnerSel     the limb your partner has selected (its ring is lit on your screen too)
 *   partnerMarker  your partner's placement marker (where their steered limb would go, white/red)
 *   myVerdict      Feet person: the Hands device's white/red verdict for the foot you're steering (you never decide it)
 *   clipShared     Feet person: the clip marker while your partner places a clip
 *   moveOrigin     Hands device: the move being made right now came from your partner (their messages go to them)
 *   teamMsg        send a message to your partner too (set by net/room.ts; climber events everyone should see)
 */
export const partnerSel = { limb: null as LimbId | null };
/** Feet person: the shared climber's pose as drawn on your screen (null otherwise); your steering is limited by its reach. */
export const sharedView = { pose: null as Record<string, THREE.Vector3> | null };
export const partnerMarker = { live: false, ok: false, point: new THREE.Vector3(), target: new THREE.Vector3(), glide: false, why: '' };
export const myVerdict = { limb: null as LimbId | null, ok: false, why: '', at: 0 };
export const clipShared = { live: false, ok: false, point: new THREE.Vector3(), throwing: false };
export const moveOrigin = { partner: false };
/** Collaborative rooms: restarting the shared climber needs the partner's OK; returns true if it asked instead. */
/**
 * Collaborative: walking along the ground or a ledge belongs to the Feet person. `walkCmd.d` is the direction their
 * ← → ask for (-1, 0, 1), sent to the Hands device, which walks the climber (`remoteWalk`, expires if updates stop).
 */
export const walkCmd = { d: 0 };
export const remoteWalk = { d: 0, until: 0 };
/** Things to clear on a new attempt (resetGame() in rules.ts runs them): throws in the air, jumps, … */
export const resetHooks: (() => void)[] = [];
export const restartGate = { ask: null as null | (() => boolean) };
export const teamMsg = { send: null as null | ((text: string, kind: '' | 'good' | 'bad') => void) };

/** Collaborative Feet person: where foot moves go (net/room.ts sends them to the Hands person who runs the climber). */
export const moveListeners: ((id: 'lf' | 'rf', x: number, y: number) => void)[] = [];

/** Whose climb the camera shows: null = yours, else a room player's id (picked in the room's player list). */
export const view = { watch: null as string | null };

/** The clip marker while placing a clip: cyan when the spot works, red when it doesn't. */
export const clipPreview = { live: false, ok: false, point: V(), why: '', x: 0, y: 0, kb: false };

/** The placement marker: white when the picked spot works, red when it doesn't. */
export const preview = { live: false, ok: false, point: V(), flash: 0, why: '', pending: false };

export function resetStats() {
  Object.assign(game, { moves: 0, falls: 0, time: 0, started: false, best: 0, chalk: GRIP.chalkUses, checkpoint: null, pumpWarned: false, numbWarned: false, balanceT: 0, clipCooldown: 0, clipMode: false, checkpointX: 0, celebrateT: -1 });
}

/**
 * The lifted limb, steered by the arrow keys or the mouse/finger (src says which). lx/ly is where it is (wall coords,
 * kept within reach), x/y the marker on it (the same point once each frame is done), vx/vy its velocity (keys), and p
 * the limb point in 3D.
 */
export const kbAim = { active: false, src: 'keys' as 'keys' | 'pointer', limb: null as LimbId | null, x: 0, y: 0, vx: 0, vy: 0, lx: 0, ly: 0, p: V() };
