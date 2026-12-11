# Rockclimber: guide for Claude Code

Low-poly rock climbing game for desktop + mobile browsers. three.js 0.160, TypeScript, Vite. Hosting: one AWS Lightsail server serves the website (Caddy, files pulled every minute from the `site` branch that the GitHub deploy publishes each build to) and the WebSocket room server (`server/`); GitHub Pages keeps a backup copy. Hosting guide: `server/README.md`.

## Commands
- `npm run dev`: dev server (http://localhost:5173, also on LAN for phone testing)
- `npm run build`: `tsc --noEmit` + `vite build` → `dist/`. Run this before committing; it must pass.
- `npm run typecheck`: types only

## Coordinate system
Metres. `x` across the wall, `y` up, `z` out of the wall towards the camera. The climber faces `-z`. The face ends at `SUMMIT` (24.6), where the summit plateau starts flush with it (`lipFrontZ(x)` = the face's top line, rounded edge `SUMMIT_EDGE`; no overhanging lip, so the top is reachable everywhere, including the wide room wall). Ledges at `LEDGES` (8, 16); each is two shelves with an open gap in the middle (`LEDGE`, `onShelf()` in config).

## Architecture (src/)
- `main.ts`: builds everything, then runs the loop: state update → pose → `renderPose` + rope → camera → preview/markers → HUD → render.
- `config.ts`: all tuning numbers (route, climber proportions, grip fatigue). Put new tunables here.
- `world/terrain.ts`: the rock shape. `surfRaw()` sculpts it from noise. It's sampled into the height field `HZ`, and `surf(x, y)` returns the **exact** z of the rendered triangles.
- `world/environment.ts`: builds the face mesh from `HZ` plus all scenery. `env` holds refs (face, lip, ground) used for raycasting.
- `world/holds.ts`: hold shapes and meshes, `grip`/`step` contact points, chalk marks. Every shape has one `use` (`USE_OF`): jug/edge/chip = either, bar/rail/horn = shared (any two limbs), crimp/sloper/pocket/pinch = hand; ledge = shared, ground = match-feet, top = match-hands. Anything a foot can use, a hand can too, and a hold's shape must show what it takes (hand-only holds have no flat top to stand on). No smearing on bare rock.
- `world/route.ts`: seeded route generation from `ROUTE` (config): spine → categories by height → rest clusters → distractors. `?seed=` and `?level=easy|normal|hard` in the URL pick the route.
- `game/routecheck.ts`: validation. Plays the route with the reference greedy bot (`bestMove`, also `__game.botMove`) and adds helper holds where it gets stuck or would pump out, repeating from the ground until a pass needs no new helper. The bot backs off (steps down/sideways) out of dead ends.
- `world/bolts.ts`: player-placed clips (`addClip`, `lastClip`; no pre-placed bolts), belayer, rope rendering. Each clip stores the stance it was placed from.
- `climber/body.ts`: limbs, `solveBody()` (where the pelvis can be given contacts; `ok=false` = out of reach), `contactPos()`, 2-bone IK, `pose` (joint positions).
- `climber/model.ts`: the 3D character. `ClimberModel` is one climber; `renderPose(pose, lookTarget, falling)` places the player's own (`localClimber`), and `createClimberModel(color)` makes one for another player in a room. Replace this file to swap in a rigged glTF character; keep the signatures.
- `game/state.ts`: `game` (mode, stats, selection) and `preview` (placement marker).
- `game/rules.ts`: `evaluatePlacement()` (is the picked spot valid, and why not; hold categories via `useRule()`), `tryMove()`, `climbPhysics()` (weight distribution, balance, grip fatigue: a hand on a hold drains, at least `GRIP.holdMin`, and recovers off the rock at `GRIP.freeRegen`; in a genuinely comfortable position (`comfortable()`, `GRIP.comfort`: big hold, elbow naturally bent, about shoulder height, feet low on two holds, balanced) it regenerates slightly for the first few seconds on that hold, then goes numb and drains (per-hand timer `onHold`; the route checker ignores this bonus); slips, checkpoints), `toggleClipMode()`/`evaluateClip()`/`placeClip()` (B: place a clip anywhere in reach, rope-loading cooldown, `CLIP` in config), `updateClimb()`.
- `game/fall.ts`: verlet ragdoll, rope catch at the last clip, respawn in the stance that clip was placed from (else last ledge, else ground).
- `game/mantle.ts`: automatic pull-up onto a ledge once both hands hold it (mode `'mantle'`), ends standing on the ledge (checkpoint).
- `game/save.ts`: the start screen shows only on a first visit (`seenIntro`, set when Start is pressed); after that a reload skips it and `restoreProgress()` puts you back where you left off (stance, clips on the solo wall, stats, checkpoint, clip wait), saved to localStorage about once a second while climbing, per wall. Reaching the top clears the save. Play-tests in a fresh browser context still see the start screen.
- `game/topout.ts`: summit mantle, then the celebration (congratulations card, confetti from `fx/confetti.ts`, camera orbit driven by `game.celebrateT`). In a room the card shows the room standings instead (`standings()` in net/room.ts: finishers in the order they reached the top on this device, the rest by % of the climb and ledges passed; rendered live by `renderRoomWin()` in ui/roompanel.ts).
- `input/pointer.ts`: touch (tap/drag/pinch), `rockHit` raycast, keyboard shortcuts. On a computer the game is keyboard-only: the canvas ignores the mouse (it only works the HTML buttons/menus). `input/keyboard.ts`: limb steering (arrows), clip marker, walking, looking around, +/- zoom.
- `input/camera.ts`: follow camera, always on your own climber (in a room too; on the wide wall centred exactly on you); the shadow camera follows the focus.
- `ui/hud.ts` (DOM overlay), `ui/markers.ts` (rings + placement marker), `fx/chalk.ts`. Phones: the ⛶ button (`body.focus`) hides every panel except the grip bars (and asks the browser for full screen); ⛶ in the corner brings them back.
- `net/room.ts`: rooms, through the room server (`server/room-server.mjs`, URL `ROOM.server` from `VITE_ROOM_SERVER` / the `ROOM_SERVER_URL` repo variable; dev: `npm run room-server`, ws://<host>:8080; no server → no Create Room button). A room plays on the wide wall (`?lanes=4`, `LANES`/`laneX`/`WIDE` in config), one lane per climber; `lanes` only counts next to `?room=`/`?create=`, and leaving/losing a room reloads onto the normal rock. Creating a room asks for the mode (panel, with ⓘ help); creating from the solo wall reloads with `?create=1` (name + mode in sessionStorage). Two modes (`room.mode`): **competitive** (up to 4, one climber each, own rope and clips, first to the top wins) and **collab** (up to 8 people, 4 climbers; each climber has a Hands and a Feet person, `room.roles` from the server). In collab the Hands person runs the climber and adds its stance to their snapshots (`hs` hold ids, `bp`, `gr`, `mv`); the Feet person's climber is a mirror (`ctrl.mirror`: no physics, local model hidden, camera on the partner's model) and their foot moves go to the Hands person as direct messages (`to`/`from`: move → validated with `evaluatePlacement` → `tryMove`; refused; clips). While the Feet person steers a foot, its position is sent ~20x a second (`aim`, `ROOM.collabHz`); the Hands person's physics applies it (`remoteAim`) so the leg follows their pointer on the shared climber for everyone. `ctrl` in state + `mayMove()`/`runsClimber()` in rules gate who moves which limbs, walks, clips and chalks; a climber waits until both roles are taken. Each climber has its own rope. Other players are drawn with `createClimberModel(color)` plus a name tag. `ui/roompanel.ts`: the Create Room button and panel (mode choice), the collab spot picker `#spotPanel` (step 1 choose a climber, only as many as the people need: `climbersNeeded()`; step 2 Hands or Feet; Confirm → `lockSpot()`, final, remembered per room in sessionStorage and re-taken after a reload; afterwards it only shows everyone's selections, plus "Switch to Hands/Feet": `switchLimbs()` switches at once if the other half is free, else asks the partner (`swapAsk` → `#swapAsk` pop-up → server `swap`, which trades the two roles at once; the climb carries on, no reset)), the `#mySpotBadge` on the main screen (your climber and limbs, tap for the selections), the climbers list (watch with click/1–4), the room summit card.
- Solo (1 lane) must generate exactly the same wall and holds as before for every seed: lane code paths keep the solo case identical.

Game modes: `'title' | 'climb' | 'mantle' | 'falling' | 'topout'`. Standing on the ground or a ledge with no limb selected, ← → walk (`walk()` in `rules.ts`).

## Rules to keep (things that break easily)
1. **Limbs must never go inside the rock.** Use `surf()` (exact), never `surfRaw()`, for anything touching the face. Keep `clearOfRock()` on contacts, effectors and elbows/knees.
2. The face triangulation in `environment.ts` and the interpolation in `terrain.surf()` must match: same grid and same alternating diagonal `(i + j) % 2`. Change both or neither.
3. The player chooses where each limb goes; there are no highlighted "valid holds". Validity comes only from `evaluatePlacement()`, shown with the white/red marker.
4. Generation is seeded (`mulberry32`). The same seed gives the same route. Don't use `Math.random()` for world generation (it's fine for slips and particles).
5. No allocations in per-frame code: reuse module-level temp vectors (`_a`, `_t`, …).
6. Keep the low-poly art style: flat shading, per-face colours via `faceColors()`, the orange rock palette in `render/materials.ts`. The climber wears dark clothing.
7. It must work on touch phones: test with the dev server's Network URL. Hit targets ≥ 44 px.

## Testing
`window.__game` exposes state and actions for automated play-tests (e.g. Playwright): `evaluatePlacement`, `tryMove`, `findStanceNear`, `startFall`, `holds`, `limbs`, `body`, `surf`, … A bot that plays `__game.botMove()` once the body has settled (`body.P` within ~5 mm of `body.target`, no limb animating), placing clips with `placeClip()` as it goes, should still reach `game.state === 'topout'` with zero falls. Grip never recovers while holding on (`GRIP.holdMin`), so the bot has to shake out like a player: when a hand drops below ~50 and the other is above ~60, `letGo()` it until it's back near 95, then put it back on the hold it came off, and chalk below ~35. The route checker models the same shake-outs (`shakeOut()` in routecheck.ts). Check that after changing holds, reach or physics, on several seeds and levels (`?seed=3`, `?level=hard&seed=5`, …). `__game.routeCheck` shows the validation result and how many helper holds it added.

## Likely next steps
- Multiple routes/levels as data (seed + difficulty + features) and a level select
- Save progress and best times (localStorage)
- Sound: grunts, chalk, clipping, falls, ambience
- Rigged glTF climber with animations (Blender), replacing `climber/model.ts`
- Rapier (WASM) physics for ragdoll/rope
- Settings: graphics quality for low-end phones (shadow map size, pixel ratio)
