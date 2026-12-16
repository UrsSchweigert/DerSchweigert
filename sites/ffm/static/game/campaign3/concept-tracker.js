// Campaign III teaching moment: when a child misses the same kind of question twice in a row within a level,
// the game pauses and explains the idea (an overlay with a short text). Pure: main.js owns the overlay.

/** Every question kind with an explanation (i18n keys c3.hint.<kind>.t and .b). */
export const CONCEPT_KINDS = Object.freeze([
  'construct', 'measure', 'name', 'complement', 'supplement', 'clockwise', 'triangle', 'isosceles', 'exterior',
  'reference', 'quadrant', 'circle', 'special', 'inverse', 'locate', 'side', 'ratio', 'solve', 'compare',
]);

/**
 * Tracks the answers of one level. record() returns the kind to explain when this answer is the second miss in a
 * row of that kind, and only once per kind per level (a child who has read it does not need it again and again).
 */
export function createConceptTracker() {
  let streak = new Map();
  let explained = new Set();
  return {
    reset() { streak = new Map(); explained = new Set(); },
    record(kind, correct) {
      if (!CONCEPT_KINDS.includes(kind)) return null;
      if (correct) { streak.set(kind, 0); return null; }
      const misses = (streak.get(kind) ?? 0) + 1;
      streak.set(kind, misses);
      if (misses < 2 || explained.has(kind)) return null;
      explained.add(kind);
      streak.set(kind, 0);
      return kind;
    },
  };
}
