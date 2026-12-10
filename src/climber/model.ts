/**
 * The climber's 3D model: low-poly but anatomical, wearing real climbing kit
 * (helmet, harness with leg loops, belay loop, quickdraws, chalk bag, climbing shoes).
 *
 * renderPose() takes the joint positions from body.ts (or the ragdoll) and places every part.
 * To swap in a rigged glTF character later, replace this file and keep renderPose's signature.
 *
 * ClimberModel is one climber; the player's own is `localClimber` (renderPose/climber/harnessPt below), and room
 * players get their own instances (createClimberModel) with a coloured helmet and shirt.
 */
import * as THREE from 'three';
import { V, clamp, placeSeg, X_AXIS, Y_AXIS, Z_AXIS } from '../core/math';
import { scene } from '../render/stage';
import { flat } from '../render/materials';
import { limbs } from './body';
import type { Pose } from './body';

const M = {
  shirt: flat('#343c47'), shirtDark: flat('#1a1d23'), pants: flat('#25282e'), pantsSeam: flat('#3a3f48'),
  skin: flat('#c68a64'), skinDark: flat('#a26c4c'), hair: flat('#2a1a12'), eye: flat('#140e0c'),
  shoe: flat('#30353c'), sole: flat('#121212'), strap: flat('#e0903a'),
  helmet: flat('#2b2f36', { roughness: 0.4 }), helmetTrim: flat('#ff8a3d', { roughness: 0.5 }),
  harness: flat('#3b4954'), buckle: flat('#c9ccd2', { metalness: 0.6, roughness: 0.35 }), webbing: flat('#e07a2e'),
  bag: flat('#424850'), bagBand: flat('#e07a2e'), chalk: flat('#efe9df'),
  sling: flat('#8a9a34'), biner: flat('#b8bcc4', { metalness: 0.6, roughness: 0.35 }),
};

type RigFrame = 'pelvis' | 'head';
type Mats = typeof M;

export class ClimberModel {
  readonly group = new THREE.Group();
  /** Front of the harness, where the rope is tied in. Updated by render(). */
  readonly harnessPt = V();
  readonly C: Record<string, THREE.Mesh> = {};
  readonly rigged: { m: THREE.Mesh; frame: RigFrame; off: THREE.Vector3; q: THREE.Quaternion }[] = [];
  readonly headDir = V(0, 0.35, -1).normalize();
  constructor(readonly mats: Mats = M) {}
  part(geo: THREE.BufferGeometry, mat: THREE.Material) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; this.group.add(m); return m; }
  rig(frame: RigFrame, geo: THREE.BufferGeometry, mat: THREE.Material, off: [number, number, number], rot: [number, number, number] = [0, 0, 0]) {
    const m = this.part(geo, mat);
    this.rigged.push({ m, frame, off: V(...off), q: new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)) });
  }
  build() { buildParts(this); scene.add(this.group); return this; }
  render(p: Pose, lookTarget: THREE.Vector3 | null, falling: boolean, gripL: boolean, gripR: boolean) { renderModel(this, p, lookTarget, falling, gripL, gripR); }
  dispose() {
    scene.remove(this.group);
    // geometries are per instance; materials are shared except the colour ones made in createClimberModel
    for (const c of this.group.children) (c as THREE.Mesh).geometry.dispose();
  }
}

/** The player's own climber. */
export const localClimber = new ClimberModel();
export const climber = localClimber.group;
export const harnessPt = localClimber.harnessPt;

/** Another player's climber: same kit, their colour on the helmet and shirt. */
export function createClimberModel(color: string) {
  const c = new THREE.Color(color);
  const shirt = c.clone().lerp(new THREE.Color('#1a1d23'), 0.55);
  const mats = { ...M, shirt: flat('#' + shirt.getHexString()), helmet: flat(color, { roughness: 0.4 }), helmetTrim: flat('#f4efe6', { roughness: 0.5 }) };
  return new ClimberModel(mats).build();
}

const cyl = (rt: number, rb: number, sg = 8) => new THREE.CylinderGeometry(rt, rb, 1, sg);
const scaled = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.scale(x, y, z); return g; };
/** Climbing shoe: pointed, downturned toe (toe is local -z, towards the rock). */
function taperShoe(g: THREE.BufferGeometry, len: number) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const z = p.getZ(i);
    if (z < -len * 0.15) {
      const k = clamp((-z - len * 0.15) / (len * 0.35), 0, 1);
      p.setX(i, p.getX(i) * (1 - 0.35 * k));
      if (p.getY(i) > 0) p.setY(i, p.getY(i) * (1 - 0.55 * k));
    }
  }
  g.computeVertexNormals();
  return g;
}

function buildParts(o: ClimberModel) {
  const C = o.C, M = o.mats, part = o.part.bind(o), rig = o.rig.bind(o);
  for (const k of ['l', 'r']) {
    C[k + 'Delt'] = part(new THREE.IcosahedronGeometry(0.064, 1), M.shirt);
    C[k + 'UA'] = part(cyl(0.057, 0.045), M.shirt);
    C[k + 'El'] = part(new THREE.IcosahedronGeometry(0.046, 0), M.shirt);
    C[k + 'FA'] = part(cyl(0.046, 0.042), M.shirt);
    C[k + 'Cuff'] = part(cyl(0.05, 0.05), M.shirtDark);
    C[k + 'Arm'] = part(cyl(0.04, 0.031), M.skin);
    C[k + 'Palm'] = part(new THREE.BoxGeometry(0.07, 0.075, 0.032), M.skin);
    C[k + 'Fing'] = part(new THREE.BoxGeometry(0.066, 0.055, 0.024), M.skin);
    C[k + 'Thumb'] = part(new THREE.BoxGeometry(0.022, 0.045, 0.022), M.skin);
    C[k + 'TH'] = part(cyl(0.084, 0.063), M.pants);
    C[k + 'Kn'] = part(new THREE.IcosahedronGeometry(0.063, 0), M.pantsSeam);
    C[k + 'SH'] = part(cyl(0.063, 0.046), M.pants);
    C[k + 'Loop'] = part(new THREE.TorusGeometry(0.09, 0.014, 4, 10), M.harness);
    C[k + 'Shoe'] = part(taperShoe(new THREE.BoxGeometry(0.09, 0.075, 0.23, 1, 1, 4), 0.23), M.shoe);
    C[k + 'Sole'] = part(taperShoe(new THREE.BoxGeometry(0.095, 0.018, 0.236, 1, 1, 4), 0.236), M.sole);
    C[k + 'Strap'] = part(new THREE.BoxGeometry(0.098, 0.02, 0.045), M.strap);
    C[k + 'Heel'] = part(new THREE.BoxGeometry(0.082, 0.035, 0.02), M.sole);
    C[k + 'Sock'] = part(cyl(0.046, 0.05, 7), M.pantsSeam);
  }
  C.rib = part(scaled(new THREE.CylinderGeometry(0.178, 0.136, 1, 8), 1.1, 1, 0.68), M.shirt);
  C.belly = part(scaled(new THREE.CylinderGeometry(0.134, 0.142, 1, 8), 1.05, 1, 0.72), M.shirt);
  C.spine = part(new THREE.BoxGeometry(0.035, 1, 0.012), M.shirtDark);
  C.neck = part(cyl(0.042, 0.05, 6), M.skin);

  // pelvis: shorts, harness, chalk bag, quickdraws on the gear loops
  rig('pelvis', scaled(new THREE.CylinderGeometry(0.143, 0.152, 0.17, 8), 1.08, 1, 0.78), M.pants, [0, -0.01, 0]);
  rig('pelvis', (() => { const g = new THREE.TorusGeometry(0.152, 0.02, 4, 14); g.rotateX(Math.PI / 2); return scaled(g, 1.08, 1, 0.8); })(), M.harness, [0, 0.07, 0]);
  rig('pelvis', new THREE.BoxGeometry(0.055, 0.036, 0.016), M.buckle, [0, 0.07, -0.128]);
  rig('pelvis', new THREE.TorusGeometry(0.034, 0.009, 4, 8), M.webbing, [0, 0.0, -0.13]);
  rig('pelvis', new THREE.CylinderGeometry(0.058, 0.05, 0.11, 7), M.bag, [0, 0.03, 0.15]);
  rig('pelvis', new THREE.CylinderGeometry(0.061, 0.061, 0.022, 7), M.bagBand, [0, 0.085, 0.15]);
  rig('pelvis', new THREE.CylinderGeometry(0.05, 0.05, 0.006, 7), M.chalk, [0, 0.097, 0.15]);
  for (const sx of [-1, 1]) for (const dz of [-0.04, 0.03]) {
    rig('pelvis', new THREE.BoxGeometry(0.018, 0.09, 0.008), M.sling, [sx * 0.158, 0, dz], [0, 0, sx * 0.15]);
    rig('pelvis', new THREE.TorusGeometry(0.022, 0.005, 4, 8), M.biner, [sx * 0.165, -0.06, dz], [0, Math.PI / 2, 0]);
  }

  // head (the face looks along local -z)
  rig('head', scaled(new THREE.IcosahedronGeometry(0.1, 1), 0.9, 1.06, 1), M.skin, [0, 0, 0]);
  rig('head', scaled(new THREE.IcosahedronGeometry(0.097, 1), 0.95, 0.75, 0.95), M.hair, [0, -0.005, 0.03]);
  for (const sx of [-1, 1]) {
    rig('head', new THREE.BoxGeometry(0.016, 0.04, 0.03), M.skinDark, [sx * 0.09, -0.008, 0.005]);       // ears
    rig('head', new THREE.BoxGeometry(0.02, 0.01, 0.006), M.eye, [sx * 0.034, 0.018, -0.094]);           // eyes
    rig('head', new THREE.BoxGeometry(0.008, 0.085, 0.008), M.harness, [sx * 0.087, -0.045, -0.005]);   // chin straps
  }
  rig('head', (() => { const g = new THREE.ConeGeometry(0.019, 0.042, 4); g.rotateX(-Math.PI / 2); return g; })(), M.skinDark, [0, -0.008, -0.106]);
  rig('head', scaled(new THREE.SphereGeometry(0.127, 10, 4, 0, Math.PI * 2, 0, Math.PI / 2), 0.95, 0.95, 1.08), M.helmet, [0, 0.02, 0.006]);
  rig('head', (() => { const g = new THREE.TorusGeometry(0.121, 0.011, 3, 16); g.rotateX(Math.PI / 2); return scaled(g, 0.95, 1, 1.08); })(), M.helmetTrim, [0, 0.022, 0.006]);

}

export function buildClimberModel() { localClimber.build(); }

/* ---- per-frame placement ---- */
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _hq = new THREE.Quaternion(), _pq = new THREE.Quaternion(), _fq = new THREE.Quaternion(), _cq = new THREE.Quaternion();
const _up = V(), _side = V(), _fwd = V(), _neck = V(), _x = V(), _y = V(), _z = V(), _a = V(), _b = V(), _c = V();

function basisQ(x: THREE.Vector3, y: THREE.Vector3, z: THREE.Vector3, out: THREE.Quaternion) { _m4.makeBasis(x, y, z); return out.setFromRotationMatrix(_m4); }
/** Stretch a flattened piece between a and b, keeping its wide axis along sideHint. */
function placeOriented(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, sideHint: THREE.Vector3) {
  _y.subVectors(b, a); const len = _y.length() || 1e-4; _y.multiplyScalar(1 / len);
  _x.copy(sideHint).addScaledVector(_y, -sideHint.dot(_y)).normalize(); _z.crossVectors(_x, _y);
  basisQ(_x, _y, _z, mesh.quaternion);
  mesh.position.addVectors(a, b).multiplyScalar(0.5); mesh.scale.set(1, len, 1);
}
function applyRig(o: ClimberModel, frame: RigFrame, pos: THREE.Vector3, q: THREE.Quaternion) {
  for (const r of o.rigged) if (r.frame === frame) { r.m.position.copy(r.off).applyQuaternion(q).add(pos); r.m.quaternion.copy(q).multiply(r.q); }
}
const local = (q: THREE.Quaternion, origin: THREE.Vector3, lx: number, ly: number, lz: number, out: THREE.Vector3) => out.set(lx, ly, lz).applyQuaternion(q).add(origin);

/**
 * Place the model from joint positions.
 * @param lookTarget point the head turns towards (the hold you're going for), or null
 * @param falling    look away from the wall, as when you come off
 */
export function renderPose(p: Pose, lookTarget: THREE.Vector3 | null, falling: boolean) {
  localClimber.render(p, lookTarget, falling, !!limbs.lh.hold && !limbs.lh.anim, !!limbs.rh.hold && !limbs.rh.anim);
}

function renderModel(o: ClimberModel, p: Pose, lookTarget: THREE.Vector3 | null, falling: boolean, gripL: boolean, gripR: boolean) {
  const C = o.C, headDir = o.headDir, harnessPt = o.harnessPt;
  const t = performance.now() / 1000;
  _up.subVectors(p.chest, p.pelvis).normalize();
  _side.subVectors(p.rSh, p.lSh); _side.addScaledVector(_up, -_side.dot(_up));
  if (_side.lengthSq() < 1e-6) _side.set(1, 0, 0);
  _side.normalize();
  _fwd.crossVectors(_side, _up).normalize(); // +fwd = the climber's back
  basisQ(_side, _up, _fwd, _q);

  // torso (breathing chest)
  _neck.copy(p.chest).addScaledVector(_up, 0.05);
  placeOriented(C.rib, _a.copy(p.pelvis).addScaledVector(_up, 0.21), _neck, _side);
  const br = 1 + Math.sin(t * 2.4) * 0.02; C.rib.scale.x = br; C.rib.scale.z = br;
  placeOriented(C.belly, _a.copy(p.pelvis).addScaledVector(_up, 0.04), _b.copy(p.pelvis).addScaledVector(_up, 0.28), _side);
  placeOriented(C.spine, _a.copy(p.pelvis).addScaledVector(_up, 0.2).addScaledVector(_fwd, 0.094), _b.copy(_neck).addScaledVector(_up, -0.03).addScaledVector(_fwd, 0.114), _side);
  applyRig(o, 'pelvis', p.pelvis, _q);
  harnessPt.copy(p.pelvis).addScaledVector(_up, -0.01).addScaledVector(_fwd, -0.13);

  // head turns to look at the hold you're going for
  const d = lookTarget ? _a.subVectors(lookTarget, p.head).normalize() : _a.set(0, 0.35, -1).normalize();
  if (falling) d.copy(_fwd).negate().addScaledVector(_up, 0.3).normalize();
  d.lerp(_b.set(0, 0.3, -1).normalize(), 0.3);
  if (d.z > -0.25) d.z = -0.25;
  headDir.lerp(d.normalize(), 0.12).normalize();
  _z.copy(headDir).negate(); _y.copy(_up).addScaledVector(_z, -_up.dot(_z)).normalize(); _x.crossVectors(_y, _z);
  basisQ(_x, _y, _z, _hq);
  applyRig(o, 'head', p.head, _hq);
  placeSeg(C.neck, _neck, local(_hq, p.head, 0, -0.07, 0.01, _c));

  // arms and hands
  const arms: [string, THREE.Vector3, THREE.Vector3, THREE.Vector3, number, boolean][] = [
    ['l', p.lSh, p.lEl, p.lHa, -1, gripL],
    ['r', p.rSh, p.rEl, p.rHa, 1, gripR],
  ];
  for (const [k, sh, el, ha, sg, gripping] of arms) {
    C[k + 'Delt'].position.copy(sh).addScaledVector(_up, 0.012);
    placeSeg(C[k + 'UA'], sh, el);
    C[k + 'El'].position.copy(el);
    const fy = _y.subVectors(ha, el).normalize();
    const wrist = _a.copy(ha).addScaledVector(fy, -0.045), mid = _b.lerpVectors(el, wrist, 0.5);
    placeSeg(C[k + 'FA'], el, mid); placeSeg(C[k + 'Arm'], mid, wrist);
    C[k + 'Cuff'].position.copy(mid); C[k + 'Cuff'].quaternion.setFromUnitVectors(Y_AXIS, fy); C[k + 'Cuff'].scale.set(1, 0.03, 1);
    _z.set(0, 0, 1).addScaledVector(fy, -fy.z);
    if (_z.lengthSq() < 1e-4) _z.copy(_up);
    _z.normalize(); _x.crossVectors(fy, _z);
    basisQ(_x, fy, _z, _pq);
    const curl = gripping ? 1.25 : 0.45; // fingers wrap over the hold when gripping
    C[k + 'Palm'].position.copy(local(_pq, ha, 0, -0.008, 0, _c)); C[k + 'Palm'].quaternion.copy(_pq);
    _cq.setFromAxisAngle(X_AXIS, -curl);
    C[k + 'Fing'].position.copy(local(_pq, ha, 0, 0.03 + Math.cos(curl) * 0.026, -Math.sin(curl) * 0.026, _c));
    C[k + 'Fing'].quaternion.copy(_pq).multiply(_cq);
    _cq.setFromAxisAngle(Z_AXIS, sg * 0.55);
    C[k + 'Thumb'].position.copy(local(_pq, ha, -sg * 0.042, -0.004, -0.012, _c));
    C[k + 'Thumb'].quaternion.copy(_pq).multiply(_cq);
  }

  // legs, harness leg loops and climbing shoes
  const legs: [string, THREE.Vector3, THREE.Vector3, THREE.Vector3][] = [['l', p.lHip, p.lKn, p.lFt], ['r', p.rHip, p.rKn, p.rFt]];
  for (const [k, hip, kn, ft] of legs) {
    placeSeg(C[k + 'TH'], hip, kn);
    _y.subVectors(kn, hip).normalize();
    C[k + 'Loop'].position.copy(hip).addScaledVector(_y, 0.07); C[k + 'Loop'].quaternion.setFromUnitVectors(Z_AXIS, _y);
    C[k + 'Kn'].position.copy(kn);
    _y.subVectors(kn, ft).normalize().lerp(Y_AXIS, 0.6).normalize();
    _z.set(0, 0, 1).addScaledVector(_y, -_y.z).normalize(); _x.crossVectors(_y, _z);
    basisQ(_x, _y, _z, _fq);
    const shoeParts: [string, number, number, number][] = [['Shoe', 0, 0.02, 0.07], ['Sole', 0, -0.011, 0.07], ['Strap', 0, 0.052, 0.085], ['Heel', 0, 0.005, 0.183]];
    for (const [n, lx, ly, lz] of shoeParts) { C[k + n].position.copy(local(_fq, ft, lx, ly, lz, _c)); C[k + n].quaternion.copy(_fq); }
    const ankle = local(_fq, ft, 0, 0.065, 0.135, _a);
    placeSeg(C[k + 'SH'], kn, ankle);
    C[k + 'Sock'].position.copy(ankle); C[k + 'Sock'].quaternion.setFromUnitVectors(Y_AXIS, _b.subVectors(kn, ankle).normalize()); C[k + 'Sock'].scale.set(1, 0.05, 1);
  }
}
