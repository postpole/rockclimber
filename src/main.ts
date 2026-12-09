/**
 * Ochre Spire: entry point. Builds the world, then runs the game loop.
 *
 * Loop order each frame: game state update -> pose -> model + rope -> camera -> markers/HUD -> render.
 */
import './style.css';
import * as THREE from 'three';
import { renderer, scene, camera } from './render/stage';
import { buildEnvironment, updateEnvironment } from './world/environment';
import { generateHolds, holds } from './world/holds';
import { buildBolts, buildBelayer, updateRope, bolts } from './world/bolts';
import { surf, clearOfRock } from './world/terrain';
import { limbs, body, pose, LIMB_IDS, buildClimbPose, currentContacts, contactPos } from './climber/body';
import { buildClimberModel, renderPose, harnessPt } from './climber/model';
import { game, preview, kbAim } from './game/state';
import { updateClimb, resetGame, select, tryMove, evaluatePlacement, chalkUp, standOn, findStanceNear, setStance } from './game/rules';
import { updateFall, startFall } from './game/fall';
import { updateTopout } from './game/topout';
import { updatePuffs } from './fx/chalk';
import { initHUD, updateHUD } from './ui/hud';
import { buildMarkers, updateMarkers } from './ui/markers';
import { cam, updateCamera } from './input/camera';
import { setupInput, updatePreview, rockHit, placeAt } from './input/pointer';
import { setupKeyboardAim, updateKeyboardAim } from './input/keyboard';

buildEnvironment();
generateHolds();
buildBolts();
buildBelayer();
buildClimberModel();
buildMarkers();
initHUD();
setupInput();
setupKeyboardAim();
resetGame();
buildClimbPose(body.P, currentContacts());

/** Where the head looks: the limb being moved, the spot being previewed, or the selected limb. */
function lookTarget(): THREE.Vector3 | null {
  if (game.state !== 'climb') return null;
  for (const id of LIMB_IDS) if (limbs[id].anim) return limbs[id].anim!.toPos;
  if (preview.live || preview.flash > 0) return preview.point;
  if (game.selected) return limbs[game.selected].eff;
  return null;
}

const clock = new THREE.Clock();
let elapsed = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;
  const t = elapsed;

  if (game.state === 'climb') { if (game.started) game.time += dt; updateClimb(dt, t); }
  else if (game.state === 'falling') { game.time += dt; updateFall(dt); }
  else if (game.state === 'topout') updateTopout(dt, t);
  else updateClimb(dt, t); // title: climber stands at the base

  renderPose(pose, lookTarget(), game.state === 'falling');
  updateRope(harnessPt.clone());
  updateCamera(dt, t);
  updatePreview();
  updateKeyboardAim(dt);
  updateMarkers(dt, t);
  updatePuffs(dt);
  updateEnvironment(dt, t);
  updateHUD(dt);

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();

// Debug/test hook (used by automated play-tests). Safe to remove for release.
(window as any).__game = {
  camera, game, kbAim, preview, limbs, holds, body, pose, bolts, cam,
  select, tryMove, evaluatePlacement, rockHit, placeAt, chalkUp, startFall, standOn, findStanceNear, setStance, contactPos, surf, clearOfRock,
};
