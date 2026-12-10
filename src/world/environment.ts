/** Sky, ground, the spire (face, body, summit lip) and scenery. */
import * as THREE from 'three';
import { V, clamp, hash3, mulberry32, Y_AXIS } from '../core/math';
import { SUMMIT, WIDE } from '../config';
import { scene, camera, HORIZON } from '../render/stage';
import { jitterGeo, faceColors, vcMat, flat, faceRockColor, rockColor } from '../render/materials';
import { GX0, GS, GY0, GNX, GNY, GW, HZ, surf, groundH, lipFrontZ, SUMMIT_EDGE, summitBackZ } from './terrain';

export const env = {
  sky: null as THREE.Mesh | null,
  face: null as THREE.Mesh | null,
  lip: null as THREE.Mesh | null,
  ground: null as THREE.Mesh | null,
  clouds: [] as THREE.Group[],
  flag: null as THREE.Mesh | null,
};

export function buildEnvironment() {
  const R = mulberry32(1234);

  /* sky dome */
  {
    const g = new THREE.SphereGeometry(700, 24, 14), p = g.attributes.position, cols: number[] = [];
    const top = new THREE.Color('#4a95dc'), mid = new THREE.Color('#a6d3f0');
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) / 700;
      const c = y > 0.18 ? mid.clone().lerp(top, clamp((y - 0.18) / 0.6, 0, 1)) : HORIZON.clone().lerp(mid, clamp(y / 0.18, 0, 1));
      cols.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    env.sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false }));
    env.sky.renderOrder = -10;
    scene.add(env.sky);
  }

  /* ground */
  {
    let g: THREE.BufferGeometry = new THREE.PlaneGeometry(600, 600, 90, 90);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), z = p.getZ(i);
      if (Math.hypot(x, z) > 10) { x += (hash3(x, 0, z, 4) - 0.5) * 4; z += (hash3(x, 0, z, 5) - 0.5) * 4; }
      p.setXYZ(i, x, groundH(x, z), z);
    }
    const GREENS = ['#7fa04a', '#6f9443', '#8bab52', '#5f8a3c', '#93b05a'];
    g = faceColors(g, (cen, c) => {
      const h = hash3(cen.x, 0, cen.z, 9);
      const nearBase = Math.abs(cen.x) < 10 + WIDE && cen.z > -6 && cen.z < 9;
      if (nearBase) c.set(['#c99b62', '#bf8f57', '#d2a76d', '#b88550'][Math.floor(h * 4)]);
      else { c.set(GREENS[Math.floor(h * GREENS.length)]); if (cen.y > 5) c.offsetHSL(0.02, -0.1, 0.06); }
    });
    env.ground = new THREE.Mesh(g, vcMat());
    env.ground.receiveShadow = true;
    scene.add(env.ground);
  }

  /* the climbing face: the exact triangulated height field from terrain.ts */
  {
    const pos: number[] = [], col: number[] = [], c = new THREE.Color();
    const vx = (i: number, j: number) => [GX0 + i * GS, GY0 + j * GS, HZ[j * GW + i]];
    const tri = (A: number[], B: number[], D: number[]) => {
      pos.push(...A, ...B, ...D);
      const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], wx = D[0] - A[0], wy = D[1] - A[1], wz = D[2] - A[2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, l = Math.hypot(nx, ny, nz) || 1;
      faceRockColor((A[0] + B[0] + D[0]) / 3, (A[1] + B[1] + D[1]) / 3, (A[2] + B[2] + D[2]) / 3, nx / l, ny / l, nz / l, c);
      for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b);
    };
    for (let j = 0; j < GNY; j++) for (let i = 0; i < GNX; i++) {
      const a = vx(i, j), b = vx(i + 1, j), d = vx(i, j + 1), e = vx(i + 1, j + 1);
      // must match the diagonal choice in terrain.surf()
      if ((i + j) % 2 === 0) { tri(a, b, e); tri(a, e, d); } else { tri(a, b, d); tri(b, e, d); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    env.face = new THREE.Mesh(g, vcMat({ side: THREE.DoubleSide }));
    env.face.receiveShadow = true;
    scene.add(env.face);

    // the body of the spire behind the face
    let pg: THREE.BufferGeometry = new THREE.CylinderGeometry(10.4, 10.9, SUMMIT + 2, 16, 10);
    pg.translate(0, (SUMMIT + 2) / 2 - 2, 0);
    jitterGeo(pg, 0.6, 21, (_x, y) => y > SUMMIT - 0.05);
    if (WIDE) widen(pg, 1.5);
    pg.translate(0, 0, -11.6);
    pg = faceColors(pg, (cen, c) => rockColor(cen, c, 2));
    const pillar = new THREE.Mesh(pg, vcMat());
    pillar.receiveShadow = true;
    scene.add(pillar);

    // summit plateau: starts exactly on the face's top edge (same grid columns, so no gap and no overhang), rolls
    // over in a rounded edge (SUMMIT_EDGE) and runs back flat over the spire body
    const cols = GNX + 1, rows: [number, number][] = [...SUMMIT_EDGE, [0.12, 1.2], [0.1, -1]]; // -1 = the back
    const P: number[] = [];
    for (let i = 0; i < cols; i++) {
      const x = GX0 + i * GS, zf = HZ[GNY * GW + i], zb = Math.min(summitBackZ(x), zf - 1.5);
      for (const [dy, back] of rows) {
        const bump = back > 1 ? (hash3(x, 0, 7, 11) - 0.5) * 0.06 : 0; // a little unevenness on the plateau
        P.push(x, SUMMIT + dy + bump, back < 0 ? zb : zf - back);
      }
    }
    const idx: number[] = [], R = rows.length;
    for (let i = 0; i < cols - 1; i++) for (let k = 0; k < R - 1; k++) {
      const a = i * R + k, b = (i + 1) * R + k;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    let lg: THREE.BufferGeometry = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    lg.setIndex(idx);
    lg = faceColors(lg, (cen, c) => { rockColor(cen, c, 5); if (cen.y > SUMMIT + 0.05) c.offsetHSL(0, -0.05, 0.05); });
    env.lip = new THREE.Mesh(lg, vcMat());
    env.lip.receiveShadow = true; env.lip.castShadow = true;
    scene.add(env.lip);
  }

  /* distant rock spires */
  const addSpire = (x: number, z: number, r: number, h: number, seed: number) => {
    let g: THREE.BufferGeometry = new THREE.CylinderGeometry(r * 0.75, r, h, 9, 5);
    g.translate(0, h / 2 - 1, 0);
    jitterGeo(g, r * 0.25, seed);
    g = faceColors(g, (cen, c) => { rockColor(cen, c, seed); c.offsetHSL(0, -0.08, 0.02); });
    const m = new THREE.Mesh(g, vcMat());
    m.position.set(x, groundH(x, z), z); m.rotation.y = R() * 6;
    scene.add(m);
  };
  addSpire(-34, -26, 7, 22, 41); addSpire(-48, -40, 5, 30, 42); addSpire(38, -32, 8, 26, 43);
  addSpire(55, -60, 6, 34, 44); addSpire(-70, -80, 9, 20, 45); addSpire(20, -75, 6, 18, 46);

  /* mountains on the horizon */
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * (0.05 + 0.9 * (i / 15)) + (R() - 0.5) * 0.15;
    const d = 220 + R() * 120;
    let g: THREE.BufferGeometry = new THREE.ConeGeometry(40 + R() * 40, 45 + R() * 70, 6 + Math.floor(R() * 3), 3);
    jitterGeo(g, 8, 60 + i);
    const base = ['#a58fb2', '#8e9cc2', '#b29a9c', '#9aa6c4'][i % 4];
    g = faceColors(g, (cen, c) => { c.set(base); c.offsetHSL(0, 0, (hash3(cen.x, cen.y, cen.z, i) - 0.5) * 0.08); if (cen.y > 25) c.offsetHSL(0, -0.1, 0.12); });
    const m = new THREE.Mesh(g, vcMat());
    m.position.set(Math.cos(a) * d, 10, -Math.sin(a) * d * 0.9 - 20);
    scene.add(m);
  }

  /* instanced pine trees */
  {
    const N = 170;
    const coneG = new THREE.ConeGeometry(1, 1, 6); coneG.translate(0, 0.5, 0);
    const trunkG = new THREE.CylinderGeometry(0.12, 0.18, 1, 5); trunkG.translate(0, 0.5, 0);
    const foliage = new THREE.InstancedMesh(coneG, flat('#ffffff'), N * 2);
    const trunks = new THREE.InstancedMesh(trunkG, flat('#6b4a2e'), N);
    foliage.castShadow = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(), pos = V(), col = new THREE.Color();
    const G = ['#3f7a3a', '#4b8a3f', '#356b34', '#58934a', '#2f5f33'];
    let n = 0, tries = 0;
    while (n < N && tries < 5000) {
      tries++;
      const a = R() * Math.PI * 2, d = 11 + Math.pow(R(), 0.7) * 110;
      const x = Math.cos(a) * d, z = Math.sin(a) * d;
      if (Math.abs(x) < 11 + WIDE && z > -3 && z < 22) continue;   // keep the view to the wall clear
      if (Math.hypot(Math.max(0, Math.abs(x) - WIDE), z + 11.2) < 14) continue; // not inside the spire
      const sc = 1.4 + R() * 2.2, y = groundH(x, z) - 0.1;
      q.setFromAxisAngle(Y_AXIS, R() * 6);
      m.compose(pos.set(x, y, z), q, s.set(sc, sc * 0.9, sc)); trunks.setMatrixAt(n, m);
      m.compose(pos.set(x, y + sc * 0.6, z), q, s.set(sc * 1.05, sc * 1.9, sc * 1.05)); foliage.setMatrixAt(n * 2, m);
      m.compose(pos.set(x, y + sc * 1.55, z), q, s.set(sc * 0.72, sc * 1.4, sc * 0.72)); foliage.setMatrixAt(n * 2 + 1, m);
      col.set(G[Math.floor(R() * G.length)]); foliage.setColorAt(n * 2, col); col.offsetHSL(0, 0, 0.05); foliage.setColorAt(n * 2 + 1, col);
      n++;
    }
    foliage.count = n * 2; trunks.count = n;
    scene.add(foliage, trunks);
  }

  /* boulders and bushes around the base */
  for (let i = 0; i < 22; i++) {
    const side = R() < 0.5 ? -1 : 1;
    const x = side * (3.6 + WIDE + R() * 9), z = surf(x, 0) + 0.5 + R() * 6;
    const r = 0.3 + R() * 1.1;
    let g: THREE.BufferGeometry = new THREE.DodecahedronGeometry(r, 0);
    jitterGeo(g, r * 0.35, 80 + i);
    g = faceColors(g, (cen, c) => rockColor(cen, c, 7 + i));
    const b = new THREE.Mesh(g, vcMat());
    b.position.set(x, r * 0.35, z); b.scale.y = 0.7; b.rotation.set(R(), R() * 6, R());
    b.castShadow = true; b.receiveShadow = true;
    scene.add(b);
  }
  for (let i = 0; i < 26; i++) {
    const side = R() < 0.5 ? -1 : 1;
    const x = side * (2 + WIDE + R() * 12), z = surf(x, 0) + 1 + R() * 9;
    if (Math.abs(x) < 3.5 + WIDE && z < 5) continue;
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.35 + R() * 0.4, 0), flat(['#5b8c3e', '#6f9a45', '#4c7a37'][i % 3]));
    b.position.set(x, 0.2, z); b.scale.y = 0.7; b.castShadow = true;
    scene.add(b);
  }

  /* clouds */
  const cloudMat = flat('#ffffff', { roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25 });
  for (let i = 0; i < 9; i++) {
    const grp = new THREE.Group();
    const k = 3 + Math.floor(R() * 3);
    for (let j = 0; j < k; j++) {
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + R() * 4, 0), cloudMat);
      m.position.set(j * 4.5 - k * 2.2, (R() - 0.5) * 2, (R() - 0.5) * 3); m.scale.y = 0.55;
      grp.add(m);
    }
    grp.position.set((R() - 0.5) * 260, 45 + R() * 35, -60 - R() * 140);
    env.clouds.push(grp); scene.add(grp);
  }

  /* summit flag */
  {
    const fz = lipFrontZ(0.9) - 2.4;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 5), flat('#e8e2d8'));
    pole.position.set(0.9, SUMMIT + 0.1 + 1.1, fz); pole.castShadow = true;
    const fg = new THREE.BufferGeometry().setFromPoints([V(0, 0, 0), V(0.9, -0.25, 0), V(0, -0.55, 0)]);
    fg.computeVertexNormals();
    env.flag = new THREE.Mesh(fg, flat('#2ec4b6', { side: THREE.DoubleSide }));
    env.flag.position.set(0.93, SUMMIT + 2.15, fz);
    scene.add(pole, env.flag);
  }
}

/** Stretch a round piece sideways by WIDE on each side (for the wide room wall). */
function widen(g: THREE.BufferGeometry, ramp: number) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setX(i, x + Math.sign(x) * WIDE * Math.min(1, Math.abs(x) / ramp)); }
  g.computeVertexNormals();
}

export function updateEnvironment(dt: number, t: number) {
  for (const c of env.clouds) { c.position.x += dt * 1.2; if (c.position.x > 180) c.position.x = -180; }
  if (env.flag) env.flag.rotation.y = Math.sin(t * 3) * 0.25;
  if (env.sky) env.sky.position.copy(camera.position);
}
