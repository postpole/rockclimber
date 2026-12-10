/** Follow camera (and the slow orbit on the title screen). Shadows follow the camera focus. */
import { V } from '../core/math';
import { CELEBRATE, LANES } from '../config';
import { camera, sun, SUN_DIR } from '../render/stage';
import { surf, groundH } from '../world/terrain';
import { body } from '../climber/body';
import { game, team } from '../game/state';
import { routeStart } from '../world/route';
import { watchedPelvis } from '../net/room';
import { fall } from '../game/fall';

/** yaw/look/zoom are player-controlled offsets; focus/pos are smoothed. */
export const cam = { yaw: 0, look: 0, zoom: 1, focus: V(0, 1.5, 0.4), pos: V(0, 2, 7) };
export function recenterCamera() { cam.yaw = 0; cam.look = 0; cam.zoom = 1; }

const baseDist = () => (camera.aspect < 0.75 ? 7.6 : 5.6);
const _f = V(), _want = V();

export function updateCamera(dt: number, t: number) {
  if (game.state === 'topout' && game.celebrateT >= 0) {
    // summit: circle the climber, a full turn every CELEBRATE.orbitTime seconds
    const a = (game.celebrateT / CELEBRATE.orbitTime) * Math.PI * 2;
    cam.focus.lerp(_f.set(body.P.x, body.P.y + 0.5, body.P.z), 1 - Math.exp(-dt * 3));
    _want.set(cam.focus.x + Math.sin(a) * CELEBRATE.dist, body.P.y + CELEBRATE.height, cam.focus.z + Math.cos(a) * CELEBRATE.dist);
    cam.pos.lerp(_want, 1 - Math.exp(-dt * 3));
  } else if (game.state === 'title') {
    // title: a slow orbit of the wall (in a room, of your own lane)
    const dist = 19, yaw = Math.sin(t * 0.12) * 0.55, fx = team.on ? routeStart.x : 0;
    cam.focus.lerp(_f.set(fx, 7 + Math.sin(t * 0.15) * 3, 0), 1 - Math.exp(-dt * 2));
    cam.pos.lerp(_want.set(cam.focus.x + Math.sin(yaw) * dist, cam.focus.y + 1, cam.focus.z + Math.cos(yaw) * dist), 1 - Math.exp(-dt * 2));
  } else {
    // whoever you're watching in the room's player list, else yourself
    const src = watchedPelvis() ?? (game.state === 'falling' && fall.rag ? fall.rag.p.pelvis : body.P);
    // always your own climber (in a room too, wherever the others are); on the wide room wall exactly centred on you,
    // solo slightly pulled towards the middle of the wall
    _f.set(src.x * (LANES > 1 ? 1 : 0.85), src.y + 0.75 + cam.look, Math.max(src.z, surf(src.x, src.y + cam.look) + 0.2));
    _f.y = Math.max(_f.y, 1.2);
    const dist = baseDist() * cam.zoom, h = -0.35 + cam.zoom * 0.25;
    cam.focus.lerp(_f, 1 - Math.exp(-dt * (game.state === 'falling' ? 5 : 4)));
    _want.set(cam.focus.x + Math.sin(cam.yaw) * dist, cam.focus.y + h, cam.focus.z + Math.cos(cam.yaw) * dist);
    _want.y = Math.max(_want.y, groundH(_want.x, _want.z) + 0.6);
    cam.pos.lerp(_want, 1 - Math.exp(-dt * 5));
  }
  camera.position.copy(cam.pos);
  camera.lookAt(cam.focus);

  const sf = game.state === 'title' ? _f.set(team.on ? routeStart.x : 0, 8, 0) : cam.focus;
  sun.target.position.copy(sf);
  sun.position.copy(sf).addScaledVector(SUN_DIR, 30);
  const ext = game.state === 'title' ? 14 : 4.5;
  const sc = sun.shadow.camera;
  if (sc.right !== ext) { sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.updateProjectionMatrix(); }
}
