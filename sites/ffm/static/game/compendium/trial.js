// The free preview: someone who has bought nothing may look things up in the compendium for a short while at a time. The
// clock is only a nudge, not protection (the entries ship in the bundle), so it is plain and forgiving: it
// starts when the book opens, stops when it closes, and opening it again starts a fresh short spell.

export const TRIAL_MS = 60_000;

/**
 * @param {{ms?: number, onExpire: () => void, setTimer?: Function, clearTimer?: Function}} options
 *   `setTimer` / `clearTimer` default to setTimeout / clearTimeout and exist so tests can drive the clock.
 */
export function createTrial({ ms = TRIAL_MS, onExpire, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let handle = null;
  let expired = false;
  return Object.freeze({
    /** Starts a fresh short spell. */
    start() {
      this.stop();
      expired = false;
      handle = setTimer(() => { handle = null; expired = true; onExpire(); }, ms);
    },
    /** Stops the clock without expiring (the book was closed). */
    stop() {
      if (handle !== null) clearTimer(handle);
      handle = null;
    },
    isRunning: () => handle !== null,
    isExpired: () => expired,
  });
}
