// Drawing an angle needs the pad to stay put, so an Angles level holds the phone upright.
//
// Two layers, because neither works everywhere: the Screen Orientation API locks the screen
// where the browser allows it (installed apps and fullscreen; most browsers refuse a lock in an
// ordinary tab), and the `draw-mode` class on <html> lets CSS ask a player who is holding the
// phone sideways to turn it back (see styles.css, #rotate-hint).

/**
 * @param {{doc?:Document, orientation?:ScreenOrientation|null}} [env] injectable for tests
 * @returns {{sync:(wanted:boolean)=>void}} call sync(true) while a drawing level runs, sync(false) otherwise
 */
export function createOrientationLock({ doc = globalThis.document, orientation = globalThis.screen?.orientation } = {}) {
  let locked = false;
  return {
    sync(wanted) {
      doc?.documentElement?.classList?.toggle('draw-mode', Boolean(wanted));
      if (wanted && !locked) {
        locked = true;
        // A refusal (desktop, an ordinary tab) is expected: the rotate hint covers it.
        Promise.resolve().then(() => orientation?.lock?.('portrait')).catch(() => {});
      } else if (!wanted && locked) {
        locked = false;
        try { orientation?.unlock?.(); } catch { /* nothing was locked */ }
      }
    },
  };
}
