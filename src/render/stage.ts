/** Renderer, scene, camera and lights. */
import * as THREE from 'three';
import { V } from '../core/math';

export const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
document.getElementById('app')!.appendChild(renderer.domElement);
export const canvas = renderer.domElement;

export const HORIZON = new THREE.Color('#f6d2ae');
export const scene = new THREE.Scene();
scene.background = HORIZON.clone();
scene.fog = new THREE.Fog(HORIZON, 60, 360);

export const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.05, 1200);

scene.add(new THREE.HemisphereLight('#d4ebff', '#8a5636', 0.95));
export const sun = new THREE.DirectionalLight('#fff0d6', 2.3);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 70 });
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
export const SUN_DIR = V(-0.45, 0.72, 0.55).normalize();

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
