# Ochre Spire

A low-poly rock climbing game for desktop and mobile browsers, built with [three.js](https://threejs.org), TypeScript and Vite.

Climb a 24 m orange rock spire by placing each hand and foot yourself. Reach, balance, weight on hands vs. feet, grip fatigue, slipping smears, and rope-caught falls are all simulated.

## Run it

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install
npm run dev
```

Open the URL it prints (http://localhost:5173). `--host` is on, so you can also open the "Network" URL on your phone (same Wi-Fi) to test touch controls.

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm run typecheck` | TypeScript check only |

## Controls

- **Select a limb**: tap/click a hand or foot (or the L/R buttons, or keys 1–4)
- **Place it**: tap/click the rock where it should go, or drag the limb there. The marker turns red if there's nothing to grip or it's out of reach
- **Look around**: drag empty space · **Zoom**: scroll or pinch
- **C** chalk up · **R** recenter camera · **Esc** deselect · **H** help

## Deploy

`dist/` is a static site that works from any folder or sub-path. Deploy it anywhere: GitHub Pages, Netlify, Vercel, itch.io.

**GitHub Pages:** this repo includes `.github/workflows/deploy.yml`. Push to `main`, then in the GitHub repo go to **Settings → Pages → Source: GitHub Actions**. Every push to `main` then builds and publishes the game.

## Project structure

```
index.html            HUD, menus and overlays (markup)
src/
  main.ts             entry point + game loop
  config.ts           tuning: route heights, climber proportions, grip fatigue
  types.ts            shared types (Hold, Limb, Bolt, ...)
  style.css           HUD / menu styling
  core/               math helpers, seeded RNG, noise
  render/             renderer, scene, lights; low-poly materials and rock colouring
  world/              terrain (rock shape), environment (scenery), holds, bolts + rope + belayer
  climber/            body.ts (reach solver, IK, pose), model.ts (3D character)
  game/               state, rules (placement + climbing physics), fall (ragdoll + rope), topout
  input/              camera, pointer/touch/keyboard
  ui/                 HUD, in-world markers
  fx/                 chalk particles
```

See `CLAUDE.md` for architecture details and the rules to keep when changing things.
