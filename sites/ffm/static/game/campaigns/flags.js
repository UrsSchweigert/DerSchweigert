// Release flags for campaigns that are built but not shipped. Every merge to main reaches
// ffm-dev and a production release ships whatever main holds, so a half-built campaign
// must stay unreachable for players until its flag is flipped on purpose. Same pattern as
// WARDENS_ENABLED (boss-data.js): a constant for the release, a query for review.
//
//   ANGLES_ENABLED  Campaign III, Angles      (?angles=1 opens it for development)
//   TRIG_ENABLED    Campaign IV, Trigonometry (?trig=1 opens it for development)
//
// Flip a constant and delete its query check when that campaign ships.
export const ANGLES_ENABLED = false;
export const TRIG_ENABLED = false;

// The apps (Capacitor shells) offer Campaign III before the web does, so a TestFlight / internal-testing
// build can try it and the store purchase. The web stays behind ANGLES_ENABLED. This is a release switch
// too: any app build cut from main while it is true shows Angles to everyone who installs it. Set it to
// false to build an app without Angles.
export const ANGLES_IN_APP = true;
const inApp = () => ANGLES_IN_APP && globalThis.document?.documentElement?.dataset?.platform === 'app';

const queryFlag = (search, name) =>
  new URLSearchParams(search ?? globalThis.location?.search ?? '').get(name) === '1';

/** Whether Campaign III (Angles) may be offered. `force` is for the preview harness and tests. */
export function anglesEnabled({ search, force = false } = {}) {
  return force || ANGLES_ENABLED || inApp() || queryFlag(search, 'angles');
}

/** Whether Campaign IV (Trigonometry) may be offered. */
export function trigEnabled({ search, force = false } = {}) {
  return force || TRIG_ENABLED || queryFlag(search, 'trig');
}
