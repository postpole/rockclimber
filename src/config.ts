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

/** Rest ledges (also checkpoints). */
export const LEDGES = [8, 16];
/** Each ledge is two shelves with an open gap in the middle you can climb through. */
export const LEDGE = { halfSpan: 2.4, gapHalf: 0.7 };
/** Is there ledge shelf at x? */
export const onShelf = (x: number) => Math.abs(x) <= LEDGE.halfSpan && Math.abs(x) >= LEDGE.gapHalf;

/** Climber proportions: upper arm, forearm, thigh, shin, half shoulder width, half hip width, spine. */
export const CL = { UA: 0.3, FA: 0.3, TH: 0.45, SH: 0.44, SHW: 0.19, HIPW: 0.1, SPINE: 0.47 };
export const ARM = CL.UA + CL.FA;
export const LEG = CL.TH + CL.SH;

/** Grip fatigue tuning. */
export const GRIP = {
  drain: 9,          // grip lost per second at full load on a 1.0 hold
  restRegen: 5,      // regen per second for a hand on a hold doing no work (fades out as the hold gets harder)
  restBelow: 2.5,    // a hand only recovers on a hold while its drain is below this (per second): easy holds, good feet
  freeRegen: 12,     // regen per second for a free (shaking-out) hand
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
