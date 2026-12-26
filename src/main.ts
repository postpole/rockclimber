/**
 * Rockclimber: entry point. Builds the world, then runs the game loop.
 *
 * Loop order each frame: game state update -> pose -> model + rope -> camera -> markers/HUD -> render.
 */
import './style.css';
import * as THREE from 'three';
import { renderer, scene, camera } from './render/stage';
import { buildEnvironment, updateEnvironment } from './world/environment';
import { holds } from './world/holds';
import { generateRoute, spine, laneStarts, routeStart } from './world/route';
import { validateRoute, bestMove, resetBotMemory } from './game/routecheck';
import { ROUTE, LEVEL } from './config';
import { buildBolts, buildBelayer, updateRope, bolts } from './world/bolts';
import { surf, clearOfRock } from './world/terrain';
import { limbs, body, pose, LIMB_IDS, buildClimbPose, currentContacts, contactPos } from './climber/body';
import { buildClimberModel, renderPose } from './climber/model';
import { game, preview, kbAim, ctrl, team } from './game/state';
import { updateClimb, resetGame, select, tryMove, evaluatePlacement, useRule, chalkUp, letGo, toggleClipMode, placeClip, evaluateClip, standingOn, walk, standOn, findStanceNear, setStance } from './game/rules';
import { updateFall, startFall } from './game/fall';
import { updateTopout } from './game/topout';
import { updateMantle } from './game/mantle';
import { updatePuffs } from './fx/chalk';
import { initHUD, updateHUD, toast } from './ui/hud';
import { buildMarkers, updateMarkers, markerState } from './ui/markers';
import { cam, updateCamera } from './input/camera';
import { setupInput, updatePreview, rockHit, placeAt } from './input/pointer';
import { setupKeyboardAim, updateKeyboardAim } from './input/keyboard';
import { initRoom, updateRoom, room, ropeTargets } from './net/room';
import { setupRoomPanel, updateRoomUI } from './ui/roompanel';
import { mobileControls } from './core/math';
import { seenIntro, seenMobileIntro, restoreProgress, saveNow, updateSave } from './game/save';
import { isLevelPickerOpen, setupLevels, showLevelButton } from './game/levels';
import { isFocusTourOpen, setupFullscreen } from './ui/fullscreen';
import { setupMoves, updateMoves } from './ui/moves';
import { buildHooks, hooks } from './world/hooks';
import { updateThrow, throwAtFeature, throwBlocked, inThrowReach, throwSt } from './game/throw';
import { updateJump, flying, jumpToHold, jumpTargets, jumpBlocked, jumpSt, aimJump, startJumpCharge, releaseJump, idealJumpPower } from './game/jump';

buildEnvironment();
buildBolts(); // no pre-placed bolts: players place their own clips
generateRoute();
buildHooks(); // rock features a thrown rope can hook (levels 2-4)
// validate every lane's route (solo: one), then start in the first lane (a room player moves to their own)
const routeChecks = laneStarts.map(x => { routeStart.x = x; return validateRoute(); });
const routeCheck = routeChecks[0];
routeChecks.forEach((rc, i) => { if (!rc.ok) console.warn(`Route check failed (lane ${i})`, ROUTE, rc); });
routeStart.x = laneStarts[0];
resetBotMemory();
buildBelayer();
buildClimberModel();
buildMarkers();
initHUD();
setupInput();
setupFullscreen();
setupKeyboardAim();
setupRoomPanel();
setupLevels();
setupMoves();
initRoom();
resetGame();
// Returning mobile players see the updated controls once before resuming.
if (seenIntro()) {
  if (mobileControls.matches && !seenMobileIntro()) {
    document.getElementById('btnStart')!.textContent = 'Resume';
  } else {
    document.getElementById('title')!.classList.add('hidden');
    showLevelButton();
    game.state = 'climb';
    if (restoreProgress()) setTimeout(() => toast('Welcome back! Carry on from where you left off', 'good'), 300);
  }
}
addEventListener('pagehide', saveNow);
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

  const paused = !team.on && (isFocusTourOpen() || isLevelPickerOpen());
  if (!paused) {
    // While in the air the climbing physics waits.
    updateThrow(dt);
    const air = flying();
    updateJump(dt, t);
    if (game.state === 'climb') { if (game.started) game.time += dt; if (!air) updateClimb(dt, t); }
    else if (game.state === 'mantle') { game.time += dt; updateMantle(dt, t); }
    else if (game.state === 'falling') { game.time += dt; updateFall(dt); }
    else if (game.state === 'topout') updateTopout(dt, t);
    else updateClimb(dt, t); // title: climber stands at the base
  }

  renderPose(pose, lookTarget(), game.state === 'falling');
  updateRoom(dt); // other players (their harnesses are on the team rope)
  { const rt = ropeTargets(); updateRope(rt.leader.clone(), rt.team); }
  updateCamera(dt, t);
  if (!paused) {
    updatePreview();
    updateKeyboardAim(dt);
  }
  updateMarkers(dt, t);
  updatePuffs(dt);
  updateEnvironment(dt, t);
  updateHUD(dt);
  updateMoves();
  updateRoomUI();
  updateSave(dt);

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();

// Debug/test hook (used by automated play-tests). Safe to remove for release.
(window as any).__game = {
  markers: markerState, camera, renderer, scene, room, ctrl, game, kbAim, preview, limbs, spine, route: ROUTE, routeCheck, routeChecks, laneStarts, botMove: bestMove, resetBotMemory, level: LEVEL, hooks, throwAtFeature, throwBlocked, inThrowReach, throwSt, jumpToHold, jumpTargets, jumpBlocked, jumpSt, jump: { aim: aimJump, charge: startJumpCharge, release: releaseJump, ideal: idealJumpPower }, holds, body, pose, bolts, cam,
  select, tryMove, evaluatePlacement, useRule, rockHit, placeAt, chalkUp, letGo, toggleClipMode, placeClip, evaluateClip, standingOn, walk, startFall, standOn, findStanceNear, setStance, contactPos, surf, clearOfRock,
};
