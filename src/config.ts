/** Route and climber tuning. Units are metres. */

/** Height of the summit lip. */
export const SUMMIT = 24.6;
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
  const lv = (q?.get('level') || 'normal') as keyof typeof ROUTE_PRESETS;
  const seed = parseInt(q?.get('seed') || '', 10);
  return { seed: Number.isFinite(seed) ? seed : 777, ...(ROUTE_PRESETS[lv] || ROUTE_PRESETS.normal) };
}
export const ROUTE: RouteConfig = routeFromUrl();
/** The route preset name from the URL (rooms share it with seed so everyone climbs the same wall). */
export const ROUTE_LEVEL: string = (() => {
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
/** Distance from x to the nearest lane centre. */
export function laneOffset(x: number) { let d = 1e9; for (let i = 0; i < LANES; i++) d = Math.min(d, Math.abs(x - laneX(i))); return d; }

/** Rooms: climb together, roped up (peer-to-peer, see net/room.ts). */
export const ROOM = {
  lanes: 4,          // a room's rock has this many lanes, one player each
  maxPlayers: 4,
  sendHz: 12,        // pose updates per second
  collabHz: 30,      // collaborative: the runner's pose, the overlay and the Feet person's foot aim, per second
  collabSmooth: 30,  // collaborative: how quickly the shared climber catches up (predicted ahead between updates)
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
export const LEDGES = [8, 16];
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
  drain: 13.5,       // grip lost per second at full load on a 1.0 hold (hands tire 1.5x faster than the original 9)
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
  chalkUses: 3,      // chalk uses per checkpoint
};

/** Placing your own clips (B): where they can go, and the rope-loading time between clips. */
export const CLIP = {
  reach: 0.95,     // a clip can go within this distance (m) of a shoulder (arm + quickdraw)
  minGap: 0.6,     // ... and at least this far from your other clips (m)
  minY: 1.2,       // no clips lower than this (m)
  cooldown: 120,   // seconds after a clip before you can place the next one (2 minutes)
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
