# Ochre Spire: guide for Claude Code

Low-poly rock climbing game for desktop + mobile browsers. three.js 0.160, TypeScript, Vite. No backend.

## Commands
- `npm run dev`: dev server (http://localhost:5173, also on LAN for phone testing)
- `npm run build`: `tsc --noEmit` + `vite build` → `dist/`. Run this before committing; it must pass.
- `npm run typecheck`: types only

## Coordinate system
Metres. `x` across the wall, `y` up, `z` out of the wall towards the camera. The climber faces `-z`. The summit lip is at `SUMMIT` (24.6). Ledges at `LEDGES` (8, 16).

## Architecture (src/)
- `main.ts`: builds everything, then runs the loop: state update → pose → `renderPose` + rope → camera → preview/markers → HUD → render.
- `config.ts`: all tuning numbers (route, climber proportions, grip fatigue). Put new tunables here.
- `world/terrain.ts`: the rock shape. `surfRaw()` sculpts it from noise. It's sampled into the height field `HZ`, and `surf(x, y)` returns the **exact** z of the rendered triangles.
- `world/environment.ts`: builds the face mesh from `HZ` plus all scenery. `env` holds refs (face, lip, ground) used for raycasting.
- `world/holds.ts`: hold generation (seeded), hold meshes, `grip`/`step` contact points, chalk marks, smears.
- `world/bolts.ts`: bolts/quickdraws, belayer, rope rendering.
- `climber/body.ts`: limbs, `solveBody()` (where the pelvis can be given contacts; `ok=false` = out of reach), `contactPos()`, 2-bone IK, `pose` (joint positions).
- `climber/model.ts`: the 3D character. `renderPose(pose, lookTarget, falling)` places all parts. Replace this file to swap in a rigged glTF character; keep the signature.
- `game/state.ts`: `game` (mode, stats, selection) and `preview` (placement marker).
- `game/rules.ts`: `evaluatePlacement()` (is the picked spot valid, and why not), `tryMove()`, `climbPhysics()` (weight distribution, balance, grip fatigue, slips, bolt clipping, checkpoints), `updateClimb()`.
- `game/fall.ts`: verlet ragdoll, rope catch at the highest clipped bolt, respawn.
- `game/topout.ts`: mantle and the win screen.
- `input/pointer.ts`: picking (`rockHit` raycast), tap/drag/pinch/keyboard, live preview.
- `input/camera.ts`: follow camera; the shadow camera follows the focus.
- `ui/hud.ts` (DOM overlay), `ui/markers.ts` (rings + placement marker), `fx/chalk.ts`.

Game modes: `'title' | 'climb' | 'falling' | 'topout'`.

## Rules to keep (things that break easily)
1. **Limbs must never go inside the rock.** Use `surf()` (exact), never `surfRaw()`, for anything touching the face. Keep `clearOfRock()` on contacts, effectors and elbows/knees.
2. The face triangulation in `environment.ts` and the interpolation in `terrain.surf()` must match: same grid and same alternating diagonal `(i + j) % 2`. Change both or neither.
3. The player chooses where each limb goes; there are no highlighted "valid holds". Validity comes only from `evaluatePlacement()`, shown with the white/red marker.
4. Generation is seeded (`mulberry32`). The same seed gives the same route. Don't use `Math.random()` for world generation (it's fine for slips and particles).
5. No allocations in per-frame code: reuse module-level temp vectors (`_a`, `_t`, …).
6. Keep the low-poly art style: flat shading, per-face colours via `faceColors()`, the orange rock palette in `render/materials.ts`. The climber wears dark clothing.
7. It must work on touch phones: test with the dev server's Network URL. Hit targets ≥ 44 px.

## Testing
`window.__game` exposes state and actions for automated play-tests (e.g. Playwright): `evaluatePlacement`, `tryMove`, `findStanceNear`, `startFall`, `holds`, `limbs`, `body`, `surf`, … A bot that greedily picks valid holds should still reach `game.state === 'topout'` with zero falls. Check that after changing holds, reach or physics.

## Likely next steps
- Multiple routes/levels as data (seed + difficulty + features) and a level select
- Save progress and best times (localStorage)
- Sound: grunts, chalk, clipping, falls, ambience
- Rigged glTF climber with animations (Blender), replacing `climber/model.ts`
- Rapier (WASM) physics for ragdoll/rope
- Settings: graphics quality for low-end phones (shadow map size, pixel ratio)
