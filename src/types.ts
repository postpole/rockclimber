import type * as THREE from 'three';

export type LimbId = 'lh' | 'rh' | 'lf' | 'rf';
export type HoldType = 'jug' | 'edge' | 'crimp' | 'sloper' | 'pocket' | 'pinch' | 'bar' | 'chip' | 'rail' | 'horn' | 'ledge' | 'ground' | 'top';
/**
 * Which limbs a hold takes. Each shape has exactly one use, so players can read it from the rock. Every hold a foot
 * can stand on, a hand can grab too. hand = one hand only, either = one hand or one foot, shared = any two limbs;
 * match-feet = both feet (only the ground), match-hands = both hands (only the summit lip).
 */
export type HoldUse = 'hand' | 'either' | 'match-hands' | 'match-feet' | 'shared';
export type GameMode = 'title' | 'climb' | 'mantle' | 'falling' | 'topout';

export interface Hold {
  id: number;
  type: HoldType;
  use: HoldUse;
  /** Half the length of long holds (bars, rails) along the wall; 0 for compact holds. */
  halfLen: number;
  x: number;
  y: number;
  z: number;
  /** Point on the rock surface the hold sits on. */
  pos: THREE.Vector3;
  /** Surface frame at the hold. */
  n: THREE.Vector3;
  up: THREE.Vector3;
  side: THREE.Vector3;
  /** Where a hand's centre goes when gripping. */
  grip: THREE.Vector3;
  /** Where a foot's toe goes when standing on it. */
  step: THREE.Vector3;
  chalkAt?: THREE.Vector3;
  chalked?: boolean;
  mesh?: THREE.Mesh;
}

export interface LimbMove {
  from: THREE.Vector3;
  hold: Hold;
  toPos: THREE.Vector3;
  t: number;
  dur: number;
}

export interface Limb {
  id: LimbId;
  hand: boolean;
  side: -1 | 1;
  /** Reach (m). */
  L: number;
  name: string;
  hold: Hold | null;
  holdPos: THREE.Vector3 | null;
  /** Current effector (hand/foot) position. */
  eff: THREE.Vector3;
  anim: LimbMove | null;
  /** Grip strength 0..100 (hands only). */
  grip: number;
}

export type Contacts = Partial<Record<LimbId, THREE.Vector3 | null>>;

export interface Bolt {
  x: number;
  y: number;
  pos: THREE.Vector3;
  ropePt: THREE.Vector3;
  draw: THREE.Object3D;
  clipped: boolean;
  /**
   * Where you were when this clip went in (yours or a teammate's): a fall caught by it puts you back here.
   * null if you weren't on the rock then (e.g. falling).
   */
  stance: Stance | null;
  /** Room slot of the player who placed it (the rope runs from the last clip to them); -1 solo. */
  by: number;
  /** A bolt you clipped, or a rock feature you hooked by throwing the rope (levels 2-4). */
  kind?: 'bolt' | 'hook';
}
export interface Stance { holds: Partial<Record<LimbId, Hold>>; P: THREE.Vector3 }

export interface RockHit {
  point: THREE.Vector3;
  hold: Hold | null;
  ground?: boolean;
}

export interface Placement {
  ok: boolean;
  why?: string;
  hold?: Hold;
  at?: THREE.Vector3;
}
