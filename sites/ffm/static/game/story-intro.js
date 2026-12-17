// story-intro.js — decides which story diorama (see ../story/) plays, and when.
// Five rules:
//
//   * the very first time the app is opened, the intro (prologue) plays once;
//   * starting the first level of an act plays that act's opening scene, at
//     most once per scene per run;
//   * on the very first run the act I opening is skipped when the prologue has
//     just played, so a new player is not shown two scenes before level 1;
//   * the first time Campaign I's last level is finished on this install, the
//     finish (outro) plays before the victory screen;
//   * a level never starts underneath a scene: a start asked for while one is
//     on screen waits for it, because the level would otherwise take over the
//     menu music under the scene.
//
// The "seen" flags are device-wide (localStorage, like the locale choice):
// they describe this install, not a player's progress, so they survive
// profile switches and are shared by every player on the device.

// The story scenes (prologue, act openings, finish) are switched off while the story is reworked. The scenes, the
// index and this controller stay in place: flip this to true to bring them all back. A switched-off controller marks
// nothing as seen, so a player who meets the reworked story still gets it as a first-time scene.
export const STORY_SCENES_ENABLED = false;

export const OPEN_SHOWN_KEY = 'arithmoslayer:story-intro-open-shown';
export const FINISH_SHOWN_KEY = 'arithmoslayer:story-finish-shown';
export const INTRO_SCENE = 'intro';
export const FINISH_SCENE = 'finish';
export const FIRST_LEVEL = 1;
// A scene that cannot finish — a stalled decode, or the app backgrounded
// mid-scene, where the scene clock stops — must never wedge a level start.
// The longest scene is about 70 seconds of reading.
export const SCENE_WAIT_MAX_MS = 120000;

/** Resolves when `promise` settles, or after `limitMs`, whichever comes first. */
function settle(promise, limitMs = SCENE_WAIT_MAX_MS) {
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      console.warn('A story scene did not finish; carrying on without it');
      resolve();
    }, limitMs);
    const done = () => {
      clearTimeout(timer);
      resolve();
    };
    promise.then(done, done);
  });
}

function defaultStorage() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    // Blocked storage (sandboxed frame, storage disabled) reads as "not seen".
    return null;
  }
}

function hasSeen(storage, key) {
  try {
    return storage?.getItem?.(key) === '1';
  } catch {
    return false;
  }
}

function markSeen(storage, key) {
  try {
    storage?.setItem?.(key, '1');
  } catch {
    // A failed write only means the scene may show again next time.
  }
}

/**
 * @param {object} options
 * @param {(sceneId: string) => Promise<string|null>} options.play - plays a
 *   story scene and resolves when it is over; may resolve to null.
 * @param {(level: number) => Promise<string|null>} [options.sceneForLevel] -
 *   resolves the scene id that opens the act a level belongs to, or null.
 * @param {() => void} [options.beforeScene] - runs immediately before a scene
 *   starts; the game uses it to put the title playlist under the diorama. A
 *   failure here must never cost the player the scene.
 * @param {object|null} [options.storage] - localStorage-compatible store;
 *   defaults to the page's localStorage.
 * @param {string} [options.scene] - the prologue scene id.
 * @param {string} [options.finishScene] - the outro scene id.
 * @param {boolean} [options.enabled] - false switches every scene off: nothing plays and nothing is marked seen.
 * @returns {object} story controller
 */
export function createStoryIntro({
  play, storage, scene = INTRO_SCENE, finishScene = FINISH_SCENE, sceneForLevel, beforeScene, enabled = true,
} = {}) {
  if (typeof play !== 'function') throw new TypeError('createStoryIntro needs a play() function');
  const store = storage === undefined ? defaultStorage() : storage;
  const playedThisRun = new Set();
  // Only one scene may be on screen: the player mounts a full-screen overlay.
  let inFlight = null;

  async function showScene(sceneId) {
    try {
      beforeScene?.();
    } catch (error) {
      console.error('Unable to start the music for the story scene', error);
    }
    try {
      return await play(sceneId);
    } catch (error) {
      // A broken or missing scene must never block the game.
      console.error(`Unable to play story scene ${sceneId}`, error);
      return null;
    }
  }

  async function playOnce(sceneId) {
    if (playedThisRun.has(sceneId) || inFlight) return null;
    playedThisRun.add(sceneId);
    inFlight = showScene(sceneId);
    try {
      return await inFlight;
    } finally {
      inFlight = null;
    }
  }

  return {
    isEnabled: () => enabled,
    hasShownAtOpen: () => hasSeen(store, OPEN_SHOWN_KEY),
    hasShownFinish: () => hasSeen(store, FINISH_SHOWN_KEY),
    hasPlayedThisRun: (sceneId = scene) => playedThisRun.has(sceneId),

    /** Call once at boot: plays the prologue on the first open of an install. */
    async playOnOpen() {
      if (!enabled) return null;
      if (hasSeen(store, OPEN_SHOWN_KEY)) return null;
      // Marked before playing, so an interrupted intro cannot loop forever.
      markSeen(store, OPEN_SHOWN_KEY);
      return playOnce(scene);
    },

    /** Call when a level is about to start: opens the act that level begins,
     * and resolves only once no scene is on screen any more. */
    async playBeforeLevel(levelNumber) {
      if (!enabled) return null;
      if (typeof sceneForLevel !== 'function') return null;
      const level = Number(levelNumber);
      // A level must never start under a scene that is still on screen: the
      // level would take over the menu music the scene runs on, and the act
      // opening would be dropped by the one-scene-at-a-time rule. On a slow
      // first launch the prologue is still loading when the player taps Play,
      // which is exactly when this matters.
      if (inFlight) await settle(inFlight);
      // The prologue has just played in this run, so the first act opening
      // would be a second scene before the player has done anything.
      if (level === FIRST_LEVEL && playedThisRun.has(scene)) return null;
      const sceneId = await sceneForLevel(level);
      if (!sceneId) return null;
      return playOnce(sceneId);
    },

    /**
     * Call when Campaign I's last level is finished ("Finish game"), before
     * the victory screen: plays the outro the first time this install gets
     * there. Resolves once the outro is over, or after SCENE_WAIT_MAX_MS, so
     * a stuck scene can never hold back the victory screen and its score.
     */
    async playFinish() {
      if (!enabled) return null;
      if (hasSeen(store, FINISH_SHOWN_KEY)) return null;
      if (inFlight) await settle(inFlight);
      // Marked before playing, like the prologue: a broken outro shows once.
      markSeen(store, FINISH_SHOWN_KEY);
      let result = null;
      const scenePlay = playOnce(finishScene).then((value) => { result = value; });
      await settle(scenePlay);
      return result;
    },

    /** Call when the player asks for the prologue again, e.g. from the title
     * screen: it plays even though it already ran in this install. */
    async replay() {
      if (!enabled || inFlight) return null;
      // Counted as played so the act I opening still does not stack on it.
      playedThisRun.add(scene);
      inFlight = showScene(scene);
      try {
        return await inFlight;
      } finally {
        inFlight = null;
      }
    },
  };
}
