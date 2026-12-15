// Which finger is drawing on the pad, and whether that stroke is still alive. Pure, so the rules can
// be tested without a DOM.
//
// A phone sometimes never reports that a finger lifted (a system gesture or an interruption swallows the
// pointerup, or the finger leaves the screen edge). The pad then waits for a stroke that has already
// ended: the drawn line stays, nothing is scored, and new touches are ignored until the game is paused.
// check() tells the pad when that has happened so it can recover on its own.

/** A finger held still this long with the pointer still captured is not a lost touch, but a stroke nobody finishes: drop it. */
export const IDLE_DROP_MS = 6000;

export function createStrokeSession({ idleMs = IDLE_DROP_MS } = {}) {
  let id = null;
  let last = 0;
  return {
    get pointerId() { return id; },
    get open() { return id !== null; },
    begin(pointerId, now) { id = pointerId; last = now; },
    /** Returns true when the move belongs to the open stroke. */
    move(pointerId, now) {
      if (id === null || pointerId !== id) return false;
      last = now;
      return true;
    },
    /** Returns true when this pointer was the open stroke (and closes it). */
    end(pointerId) {
      if (id === null || pointerId !== id) return false;
      id = null;
      return true;
    },
    clear() { id = null; },
    /**
     * The state of the open stroke. `held` is whether the browser still has the pointer captured by the pad
     * (false once the finger is gone, whether or not an up/cancel event arrived; undefined when it cannot say).
     *   'none'  no stroke is open
     *   'live'  keep waiting
     *   'lost'  the finger is gone but the stroke was never ended: score what was drawn
     *   'idle'  held still far too long: discard it
     */
    check(now, held) {
      if (id === null) return 'none';
      if (held === false) return 'lost';
      if (now - last >= idleMs) return 'idle';
      return 'live';
    },
  };
}
