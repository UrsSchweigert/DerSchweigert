// practice-badge-medals.js — the small medals of the practice badges.
//
// Each practice badge has a painted brass medal (static/game/practice-medals/<badge id>.webp, see
// art/ui/PROVENANCE.md). The markup is built only from this fixed table: the badge id is looked up,
// never written into the markup, so an unknown or hostile id gets the plain vector star instead
// and cannot inject anything.

const ART = Object.freeze([
  'practice-targeted', 'practice-shapes', 'practice-basics', 'practice-basics-tables-1-10',
  'practice-basics-tables-1-15', 'practice-basics-squares-roots', 'practice-addition',
  'practice-subtraction', 'practice-multiplication', 'practice-division',
]);

const FALLBACK = '<svg class="practice-medal" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">'
  + '<circle cx="12" cy="12" r="10.4" fill="#e2b95b" stroke="#8a6420" stroke-width="1.2"/>'
  + '<circle cx="12" cy="12" r="8" fill="#f1d283" stroke="#c9a04a" stroke-width="0.8"/>'
  + '<path d="m12 6.6 1.6 3.4 3.7.5-2.7 2.5.7 3.7-3.3-1.8-3.3 1.8.7-3.7L6.7 10.5l3.7-.5Z" fill="#3a2a0c"/></svg>';

/**
 * The badges the practice menu always shows, earned or not, in display order. The generic
 * `practice-basics` badge is left out: a Basics run always names its set (basics-math.js), so that
 * id is only a fallback and could never be earned from the menu.
 */
export const PRACTICE_BADGE_ORDER = Object.freeze([
  'practice-addition', 'practice-subtraction', 'practice-multiplication', 'practice-division',
  'practice-basics-tables-1-10', 'practice-basics-tables-1-15', 'practice-basics-squares-roots',
  'practice-targeted', 'practice-shapes',
]);

/** The badge ids that have painted medal art. */
export const MEDAL_ART_IDS = ART;

/** Whether a badge id has its own medal art. */
export function hasMedalMark(id) {
  return ART.includes(id);
}

/**
 * Markup of one small medal (decorative: the badge's name is on the button's label).
 * @param {string} id practice badge id, e.g. `practice-addition`
 * @returns {string} an `<img>` or `<svg>` built only from fixed parts
 */
export function buildBadgeMedal(id) {
  if (!hasMedalMark(id)) return FALLBACK;
  return `<img class="practice-medal" src="game/practice-medals/${id}.webp" alt="" width="36" height="36" decoding="async">`;
}
