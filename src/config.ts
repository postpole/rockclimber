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
