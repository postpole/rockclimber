/** Route and climber tuning. Units are metres. */

/**
 * Levels: four walls, each its own rock (shape, colour), height, holds and difficulty. Level 1 is the original
 * sandstone wall, unchanged. The level comes from ?level=1..4 in the URL (the old ?level=easy|normal|hard still give
 * the level 1 wall with that preset), else the level last played in this browser. Picking another level reloads the
 * page on it (like rooms do), so everything below is fixed for the page's lifetime.
 */
export type RockKind = 'sandstone' | 'granite' | 'limestone' | 'basalt';
export interface LevelDef {
  n: 1 | 2 | 3 | 4;
  name: string;
  rock: RockKind;
  summit: number;
  ledges: number[];
  /** Route generation (see RouteConfig below). */
  route: Omit<RouteConfig, 'seed'>;
  /** Hold zones by height: low below `low`, steep inside `steep`, high above `high`, else mid. */
  zones: { low: number; steep: [number, number][]; high: number };
  /** Multiplier on how often each hold type is picked (missing = 1). */
  holdBias: Partial<Record<string, number>>;
  /** Stretches (y ranges, m) too smooth to place a clip: throw the rope onto a rock feature instead (T). */
  smooth: [number, number][];
  /** Blank bands (y ranges, m) with nothing to hold: jump across them (J). Each lane, the whole lane width. */
  jumps: [number, number][];
  /**
   * Tower crossings (level 4): at each, a chasm splits the wall into two towers (see TOWER) and the route changes
   * tower with a sideways jump at height `y`. `x`: the chasm's middle; `from`: the side the route arrives on (-1 left,
   * 1 right). Solo wall only: a room's lanes are too narrow for a chasm, so there each becomes a jump band.
   */
  towers: { y: number; x: number; from: -1 | 1 }[];
  /** Grip drain multiplier, chalk uses per checkpoint, seconds between clips. */
  grip: number; chalk: number; clipWait: number;
  /** Rock palette (see render/materials.ts RC). */
  palette: Record<'light' | 'mid' | 'dark' | 'deep' | 'dust' | 'streak' | 'crack' | 'lichen' | 'speck', string>;
}
export const LEVEL_DEFS: LevelDef[] = [
  {
    n: 1, name: 'Sandstone Slab', rock: 'sandstone', summit: 24.6, ledges: [8, 16],
    route: { difficulty: 0.5, spineStep: [0.35, 0.58], footSparsity: 0.35, cruxFreq: 0.06, distractorDensity: 1.0, restSpacing: 2.6 },
    zones: { low: 5, steep: [[10.2, 14.8]], high: 17 }, holdBias: {}, grip: 1, chalk: 3, clipWait: 120, smooth: [], jumps: [], towers: [],
    palette: { light: '#ec9a5e', mid: '#d06a30', dark: '#a8481e', deep: '#6f2d12', dust: '#f2b887', streak: '#7a4a33', crack: '#2e1408', lichen: '#bdb487', speck: '#ecdcc0' },
  },
  {
    n: 2, name: 'Granite Cracks', rock: 'granite', summit: 30, ledges: [10.5, 20.5],
    route: { difficulty: 0.68, spineStep: [0.38, 0.62], footSparsity: 0.4, cruxFreq: 0.08, distractorDensity: 1.2, restSpacing: 3.0 },
    zones: { low: 4.5, steep: [[12, 15.5], [23, 25.5]], high: 21 },
    holdBias: { jug: 0.55, edge: 1.4, crimp: 1.35, rail: 1.4, pocket: 0.5, sloper: 0.7, chip: 1.1 },
    grip: 1.1, chalk: 3, clipWait: 150,
    smooth: [[5.5, 9.3], [15.8, 19.6], [24.5, 28.5]], jumps: [], towers: [],
    palette: { light: '#cdc2ba', mid: '#a0948d', dark: '#756b67', deep: '#423c3a', dust: '#e2d9d1', streak: '#5e5755', crack: '#1d1a19', lichen: '#a9ae8b', speck: '#e3aa9c' },
  },
  {
    n: 3, name: 'Limestone Roofs', rock: 'limestone', summit: 34, ledges: [10, 19.5, 28],
    route: { difficulty: 0.8, spineStep: [0.4, 0.64], footSparsity: 0.45, cruxFreq: 0.1, distractorDensity: 1.4, restSpacing: 3.4 },
    zones: { low: 4, steep: [[10.7, 15.3], [20.5, 25.1]], high: 29 },
    holdBias: { jug: 0.45, edge: 0.8, pocket: 1.8, sloper: 1.2, pinch: 1.5, crimp: 1.05 },
    grip: 1.1, chalk: 3, clipWait: 180,
    smooth: [[5, 9.6], [16, 19], [29, 33]], jumps: [[6.8, 8.9], [29.6, 31.7]], towers: [],
    palette: { light: '#efe6d3', mid: '#d6c8ad', dark: '#ab9b80', deep: '#655b4a', dust: '#f8f2e5', streak: '#57524b', crack: '#2b2720', lichen: '#c1bf98', speck: '#fffaf0' },
  },
  {
    n: 4, name: 'Basalt Towers', rock: 'basalt', summit: 40, ledges: [10.5, 20.5, 30.5],
    route: { difficulty: 0.88, spineStep: [0.4, 0.63], footSparsity: 0.48, cruxFreq: 0.1, distractorDensity: 1.6, restSpacing: 3.4 },
    zones: { low: 3.5, steep: [[14.6, 18.4]], high: 32 },
    holdBias: { jug: 0.45, edge: 0.95, crimp: 1.45, sloper: 1.15, pocket: 0.6, pinch: 1.1 },
    grip: 1.15, chalk: 3, clipWait: 180,
    smooth: [[4.5, 9.6], [11.2, 14.2], [18.4, 19.9], [38.3, 39.5]], jumps: [[6.5, 8.6], [11.6, 13.7]],
    towers: [{ y: 26.3, x: -0.1, from: -1 }, { y: 35.6, x: 0.15, from: 1 }],
    palette: { light: '#7a7e83', mid: '#585c62', dark: '#3d4045', deep: '#212327', dust: '#9a9da1', streak: '#2d3034', crack: '#0f1011', lichen: '#7f8c6b', speck: '#b0b4b8' },
  },
];
const LEVEL_KEY = 'rockclimber.level';
/** The level number (1-4) this page plays. */
export const LEVEL_NO: 1 | 2 | 3 | 4 = (() => {
  if (typeof location === 'undefined') return 1;
  const q = new URLSearchParams(location.search), v = q.get('level');
  if (v) return (/^[1-4]$/.test(v) ? +v : 1) as 1 | 2 | 3 | 4; // easy/normal/hard: the level 1 wall
  if (q.has('room') || q.has('create') || q.has('seed')) return 1; // a link names its wall exactly: no level = level 1
  try { const m = localStorage.getItem(LEVEL_KEY); if (m && /^[1-4]$/.test(m)) return +m as 1 | 2 | 3 | 4; } catch { /* no storage */ }
  return 1;
})();
export const LEVEL: LevelDef = LEVEL_DEFS[LEVEL_NO - 1];
// remember the level you play on your own (a room's level doesn't change it)
try { if (typeof location !== 'undefined' && !/[?&](room|create)=/.test(location.search)) localStorage.setItem(LEVEL_KEY, String(LEVEL_NO)); } catch { /* private mode */ }

/** Height of the summit lip. */
export const SUMMIT = LEVEL.summit;
/**
 * Route generation (seeded: the same settings always give the same route). See world/route.ts.
 * Pick a preset with ?level=easy|normal|hard and a seed with ?seed=123 in the URL.
 */
export interface RouteConfig {
  seed: number;
  /** 0..1: harder hold mix, bigger moves, fewer feet. */
  difficulty: number;
  /** Vertical distance between consecutive spine hand holds (m). */
  spineStep: [number, number];
  /** 0..1: chance a spine hand move gets no foot hold of its own. */
  footSparsity: number;
  /** Chance a high spine hold is a shared "crux" horn. */
  cruxFreq: number;
  /** Multiplier on the number of distractor holds. */
  distractorDensity: number;
  /** Height between rest clusters (bar + rail), in m. */
  restSpacing: number;
}
export const ROUTE_PRESETS: Record<'easy' | 'normal' | 'hard', Omit<RouteConfig, 'seed'>> = {
  easy: { difficulty: 0.25, spineStep: [0.32, 0.5], footSparsity: 0.15, cruxFreq: 0.03, distractorDensity: 0.75, restSpacing: 2.0 },
  normal: { difficulty: 0.5, spineStep: [0.35, 0.58], footSparsity: 0.35, cruxFreq: 0.06, distractorDensity: 1.0, restSpacing: 2.6 },
  hard: { difficulty: 0.85, spineStep: [0.42, 0.65], footSparsity: 0.55, cruxFreq: 0.12, distractorDensity: 1.35, restSpacing: 3.4 },
};
function routeFromUrl(): RouteConfig {
  const q = typeof location !== 'undefined' ? new URLSearchParams(location.search) : null;
  const lv = q?.get('level') || '';
  const seed = parseInt(q?.get('seed') || '', 10);
  // level 1 also takes the old presets (?level=easy|normal|hard); the other levels have their own
  const preset = LEVEL_NO === 1 && lv in ROUTE_PRESETS ? ROUTE_PRESETS[lv as keyof typeof ROUTE_PRESETS] : LEVEL.route;
  return { seed: Number.isFinite(seed) ? seed : 777, ...preset };
}
export const ROUTE: RouteConfig = routeFromUrl();
/** The route preset name from the URL (rooms share it with seed so everyone climbs the same wall). */
/** 'easy' | 'normal' | 'hard' on level 1 (normal = the default), else the level number ('2', '3', '4'). */
export const ROUTE_LEVEL: string = (() => {
  if (LEVEL_NO > 1) return String(LEVEL_NO);
  const lv = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('level') : null;
  return lv && lv in ROUTE_PRESETS ? lv : 'normal';
})();

/**
 * Lanes: a room climbs a wider rock with one lane per player side by side (?lanes=4 in the URL; solo is 1 lane).
 * Each lane has its own route; the rock is WIDE metres wider on each side than the solo wall.
 * Only in a room: ?lanes counts only next to ?room=CODE (joining) or ?create=1 (creating). Playing alone is always
 * the normal-size rock, even from an old room link.
 */
export const LANES: number = (() => {
  if (typeof location === 'undefined') return 1;
  const q = new URLSearchParams(location.search);
  if (!q.has('room') && !q.has('create')) return 1;
  const n = parseInt(q.get('lanes') || '', 10);
  return Number.isFinite(n) ? Math.max(1, Math.min(4, n)) : 1;
})();
export const LANE_W = 2.7;                                        // distance between lane centres (m)
export const laneX = (i: number) => (i - (LANES - 1) / 2) * LANE_W;
export const WIDE = Math.round(((LANES - 1) * LANE_W) / 2 / 0.3) * 0.3; // extra half-width (a whole number of terrain cells)
/** Holds can go up to this far from the middle. */
export const WALL_HALF = 2.7 + WIDE;
/**
 * Tower crossings (level 4, solo wall). Around each crossing at height y the chasm runs from y - below to y + above,
 * |x - chasm middle| < gapHalf, and holds stay `clear` away from its middle. The side you arrive on has holds up to
 * y + 0.3 (the launch); the other tower's start at y - 0.6 (footholds for after the catch). Each blank stretch is over
 * 2.1 m tall and the two towers' holds are over 2 m apart, so nothing reaches across: you jump (J). In the last 1.3 m
 * below the launch the arrival tower's holds stay within topHalf of the chasm's middle (in jump range of the catch).
 */
export const TOWER = { below: 2.8, above: 2.5, gapHalf: 0.75, clear: 1.05, side: 1.5, launchTop: 0.3, catchLow: 0.6, topHalf: 1.85 };
export const TOWERS = LANES === 1 ? LEVEL.towers : [];
// a room wall: each tower crossing becomes a band to jump up across instead (as on level 3)
if (LANES > 1) for (const t of LEVEL.towers) LEVEL.jumps.push([t.y - 1.05, t.y + 1.05]);
/** No holds here: a tower crossing's chasm, or the blank part of either tower (solo level 4). */
export function towerBlank(x: number, y: number) {
  for (const t of TOWERS) {
    if (y <= t.y - TOWER.below || y >= t.y + TOWER.above) continue;
    const d = x - t.x;
    if (Math.abs(d) < TOWER.clear) return true;
    if (Math.sign(d) === t.from ? y > t.y + TOWER.launchTop : y < t.y - TOWER.catchLow) return true;
    // the arrival tower narrows to its inner part near the launch, so wherever you get to there the jump is in range
    if (Math.sign(d) === t.from && y > t.y - 1.3 && Math.abs(d) > TOWER.topHalf) return true;
  }
  return false;
}
/** Distance from x to the nearest lane centre. */
export function laneOffset(x: number) { let d = 1e9; for (let i = 0; i < LANES; i++) d = Math.min(d, Math.abs(x - laneX(i))); return d; }

/** Rooms: climb together, roped up (peer-to-peer, see net/room.ts). */
export const ROOM = {
  lanes: 4,          // a room's rock has this many lanes, one player each
  maxPlayers: 4,
  sendHz: 12,        // pose updates per second
  collabHz: 30,      // collaborative: the runner's pose, the overlay and the Feet person's foot aim, per second
  smooth: 14,        // how quickly other climbers catch up with their latest pose
  codeLength: 5,
  /**
   * The room server (server/room-server.mjs). Built from VITE_ROOM_SERVER (the ROOM_SERVER_URL variable in the GitHub
   * deploy, e.g. wss://rooms.example.com). The dev server falls back to a room server on this machine
   * (npm run room-server). With none, the Create Room button is hidden.
   */
  server: (import.meta.env.VITE_ROOM_SERVER as string | undefined) || (import.meta.env.DEV && typeof location !== 'undefined' ? `ws://${location.hostname}:8080` : ''),
  colors: ['#ff8a3d', '#4fd8ff', '#b86bff', '#5be39a', '#ffd23f', '#ff5aa5', '#7aa2ff', '#f4efe6'],
};

/** Rest ledges (also checkpoints). */
export const LEDGES = LEVEL.ledges;
/** Each ledge is shelves with an open gap in the middle of every lane you can climb through. */
export const LEDGE = { halfSpan: 2.4 + WIDE, gapHalf: 0.7 };
/** Is there ledge shelf at x? */
export const onShelf = (x: number) => Math.abs(x) <= LEDGE.halfSpan && laneOffset(x) >= LEDGE.gapHalf;

/** Climber proportions: upper arm, forearm, thigh, shin, half shoulder width, half hip width, spine. */
export const CL = { UA: 0.3, FA: 0.3, TH: 0.45, SH: 0.44, SHW: 0.19, HIPW: 0.1, SPINE: 0.47 };
export const ARM = CL.UA + CL.FA;
export const LEG = CL.TH + CL.SH;

/** Grip fatigue tuning. */
export const GRIP = {
  drain: 13.5 * LEVEL.grip, // grip lost per second at full load on a 1.0 hold (level 1: 13.5; harder levels drain faster)
  holdMin: 0.5,      // a hand on a hold always loses at least this much per second: holding on never recovers
  freeRegen: 10,     // regen per second for a hand off the rock (shaking out with X, or standing with hands free)
  /**
   * A hand in a genuinely comfortable position (big hold, elbow naturally bent, around shoulder height, body on both
   * feet carrying the weight, balanced, three other limbs on) regenerates slightly for a few seconds; held there longer
   * it goes numb and drains, slowly more. The timer restarts when the hand moves to another hold or shakes out.
   */
  comfort: {
    holds: ['jug', 'bar', 'ledge', 'horn', 'rail'] as string[], // holds a person can relax on
    reach: [0.4, 0.85],   // shoulder-to-hand distance as a fraction of the full arm: not cramped, not stretched
    up: [-0.05, 0.45],    // hand height above the shoulder (m): about shoulder height up to a bit above
    side: 0.35,           // at most this far out to the side of the shoulder (m)
    maxDrain: 2.0,        // only while the arm is doing little work (its usual drain would be below this, per second)
    regen: 0.8,           // gained per second while comfortable and fresh
    fresh: 5,             // seconds of that slight regeneration on the hold…
    fade: 8,              // …fading to nothing by here…
    numbFull: 20,         // …then going numb: draining from holdMin up to numbMax by this many seconds
    numbMax: 1.2,         // per second
  },
  chalkBoost: 35,    // grip restored by chalking up
  chalkUses: LEVEL.chalk, // chalk uses per checkpoint (level 1: 3)
};

/** Placing your own clips (B): where they can go, and the rope-loading time between clips. */
export const CLIP = {
  reach: 0.95,     // a clip can go within this distance (m) of a shoulder (arm + quickdraw)
  minGap: 0.6,     // ... and at least this far from your other clips (m)
  minY: 1.2,       // no clips lower than this (m)
  cooldown: LEVEL.clipWait, // seconds after a clip before you can place the next one (level 1: 2 minutes)
};

/** Throwing the rope onto a rock feature (T, levels 2-4: see game/throw.ts). */
export const THROW = {
  range: 3.2,      // the furthest a throw goes (m from the throwing shoulder) at full power
  swing: 1.4,      // seconds for the power meter to go 0 → 1 → 0
  wait: 5,         // seconds to coil the rope again after a miss
  aimSpeed: 1.8,   // m/s the aim moves with the arrow keys
};
/** Jumping across a blank stretch (J, levels 3-4: see game/jump.ts). */
export const JUMP = {
  range: 3.3,      // the furthest a jump carries your hands (m from between the shoulders) at full power
  swing: 1.2,      // seconds for the power meter to go 0 → 1 → 0
  catchR: 0.24,    // a hand catches a hold this close to where it arrives
  catchCost: 25,   // grip each catching hand loses
  flight: 0.5,     // seconds in the air
  aimSpeed: 1.6,   // m/s the aim moves with the arrow keys
};

/** Walking along the ground or a ledge with ← →. */
export const WALK = {
  speed: 0.9,      // m/s
  stepTime: 0.22,  // seconds per foot step
  stance: 0.14,    // half the distance between the feet (m)
};

/** The automatic pull-up onto a ledge once both hands hold it. */
export const MANTLE = { dur: 2.0 };

/** Summit celebration: the camera circles the climber. */
export const CELEBRATE = {
  orbitTime: 14,   // seconds per full turn
  dist: 4.2,       // camera distance from the climber (m)
  height: 1.0,     // camera height above the climber's hips (m)
};

/** How long (s) the fall plays before respawning. */
export const FALL_TIME = 2.5;

/** Keyboard limb control: arrow keys move the selected hand/foot. Speeds in m/s, rates in 1/s. */
export const KEYAIM = {
  speed: 1.3,        // limb speed with arrows held
  fineSpeed: 0.35,   // with Shift held (precise aiming)
  accel: 14,         // how fast the limb gets up to speed
  decel: 10,         // how fast it glides to a stop when keys are released
  handLift: 0.08,    // how far a moving hand floats off the rock (m)
  footLift: 0.08,    // same for a foot
  follow: 20,        // how tightly the drawn hand/foot follows the keys
  lookSpeed: 1.2,    // camera look-around speed when no limb is selected (rad/s yaw)
};
