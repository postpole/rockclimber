import type * as THREE from 'three';

export type LimbId = 'lh' | 'rh' | 'lf' | 'rf';
export type HoldType = 'jug' | 'edge' | 'crimp' | 'sloper' | 'pocket' | 'pinch' | 'ledge' | 'ground' | 'top' | 'smear';
export type GameMode = 'title' | 'climb' | 'falling' | 'topout';

export interface Hold {
  id: number;
  type: HoldType;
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
}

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
