/** Route and climber tuning. Units are metres. */

/** Height of the summit lip. */
export const SUMMIT = 24.6;
/** Rest ledges (also checkpoints). */
export const LEDGES = [8, 16];

/** Climber proportions: upper arm, forearm, thigh, shin, half shoulder width, half hip width, spine. */
export const CL = { UA: 0.3, FA: 0.3, TH: 0.45, SH: 0.44, SHW: 0.19, HIPW: 0.1, SPINE: 0.47 };
export const ARM = CL.UA + CL.FA;
export const LEG = CL.TH + CL.SH;

/** Grip fatigue tuning. */
export const GRIP = {
  drain: 9,          // grip lost per second at full load on a 1.0 hold
  restRegen: 4,      // regen per second for a lightly loaded hand
  freeRegen: 12,     // regen per second for a free (shaking-out) hand
  chalkBoost: 35,    // grip restored by chalking up
  chalkUses: 3,      // chalk uses per checkpoint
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
