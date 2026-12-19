// The free preview: someone who has bought nothing may browse the compendium for five minutes at a time. The
// clock is only a nudge, not protection (the entries ship in the bundle), so it is plain and forgiving: it
// starts when the book opens, stops when it closes, and opening it again starts a fresh five minutes.

export const TRIAL_MS = 5 * 60_000;

/**
 * @param {{ms?: number, onExpire: () => void, setTimer?: Function, clearTimer?: Function}} options
 *   `setTimer` / `clearTimer` default to setTimeout / clearTimeout and exist so tests can drive the clock.
 */
export function createTrial({ ms = TRIAL_MS, onExpire, setTimer = setTimeout, clearTimer = clearTimeout }) {
  let handle = null;
  let expired = false;
  return Object.freeze({
    /** Starts a fresh five minutes. */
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
