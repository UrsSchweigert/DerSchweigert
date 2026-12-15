// Campaign III, Angles: 30 levels in six acts of five. Acts 1-2 are implemented here; the
// rest of the ladder is declared (so the act table and tolerances are fixed) and refused
// until its generators exist. Pure: no DOM, no rendering, nothing reaches a player until
// the campaign is registered behind ANGLES_ENABLED (campaigns/flags.js).
//
// A question describes an angle to read or to cut:
//   kind 'name'      the angle is drawn; pick its class (acute, right, obtuse, straight)
//   kind 'measure'   the angle is drawn; pick its size
//   kind 'construct' a size is asked; swipe the second arm from the base arm
// `answer` is a string key; `options` are the tap fallback (for 'construct': four drawn rays).
// Option sizes keep a gap of more than twice the level's tolerance from the answer, so a
// correct swipe can never also match a wrong option.
import { lcg } from '../levels.js';
import { SIDES as SIDE_NAMES } from './triangle-draw.js';

export const TOTAL_LEVELS_3 = 30;
export const IMPLEMENTED_LEVELS_3 = 20;

/** Question kinds the drawing pad can answer: a cut to a size, a partner angle, a clockwise cut. */
/** Kinds answered by tapping a word: naming a side of a right triangle. */
export const TAP_KINDS_3 = Object.freeze(['side']);

export const PAD_KINDS_3 = Object.freeze(['construct', 'complement', 'supplement', 'clockwise', 'triangle', 'isosceles', 'exterior']);
export const OPTION_COUNT_3 = 4;
export const BOSS_ROUND_LEVELS_3 = Object.freeze([10, 20, 30]);
export const BOSS_ROUND_HITS_3 = 3;
/** Option sizes also stay at least this far apart, whatever the tolerance. */
export const MIN_OPTION_GAP = 15;

export const ACTS_3 = Object.freeze([
  { act: 1, from: 1, name: 'Benchmarks', skill: 'benchmarks' },
  { act: 2, from: 6, name: 'Estimation', skill: 'estimation' },
  { act: 3, from: 11, name: 'Reflex and full turn', skill: 'reflex' },
  { act: 4, from: 16, name: 'Partners', skill: 'partners' },
  { act: 5, from: 21, name: 'Triangles', skill: 'triangles' },
  { act: 6, from: 26, name: 'Rails and synthesis', skill: 'rails' },
]);

// Medium-difficulty tolerance (degrees) per level; difficulty scales it (angle-geometry.js).
const LEVEL_TOLERANCE = {
  1: 20, 2: 20, 3: 20, 4: 20, 5: 20,
  6: 15, 7: 14, 8: 14, 9: 13, 10: 12,
  11: 12, 12: 12, 13: 12, 14: 12, 15: 12,
  16: 10, 17: 10, 18: 10, 19: 10, 20: 10,
  21: 10, 22: 10, 23: 10, 24: 10, 25: 10,
  26: 8, 27: 8, 28: 8, 29: 8, 30: 8,
};

// Question-kind weights per implemented level.
const MIX = {
  1: { name: 6, construct: 4 }, 2: { name: 4, construct: 6 }, 3: { name: 3, construct: 7 },
  4: { name: 2, construct: 8 }, 5: { name: 3, construct: 7 },
  6: { construct: 6, measure: 4 }, 7: { construct: 5, measure: 5 }, 8: { construct: 5, measure: 5 },
  9: { construct: 6, measure: 4 }, 10: { construct: 5, measure: 5 },
  // Act 3: reflex cuts, then partners (what completes a right angle / a straight line), then a review
  // that adds clockwise cuts.
  11: { construct: 1 }, 12: { construct: 1 }, 13: { complement: 1 }, 14: { supplement: 1 },
  15: { construct: 3, complement: 2, supplement: 2, clockwise: 2 },
  // Act 4: angles of a triangle. The child draws the angle that is asked for.
  16: { triangle: 1 }, 17: { isosceles: 1 }, 18: { exterior: 1 },
  // 19 names the sides of a right triangle (tap a word); 20 is the act boss.
  19: { side: 1 }, 20: { triangle: 1, isosceles: 1, exterior: 1, side: 2 },
};

export const ANGLE_CLASSES = Object.freeze(['acute', 'right', 'obtuse', 'straight', 'reflex']);
const BENCHMARKS = Object.freeze([45, 90, 135, 180]);

export function assertLevel3(level) {
  if (!Number.isInteger(level) || level < 1 || level > TOTAL_LEVELS_3) {
    throw new RangeError(`Level must be between 1 and ${TOTAL_LEVELS_3}`);
  }
}

export function actForLevel3(level) {
  assertLevel3(level);
  return ACTS_3.filter(a => level >= a.from).pop();
}

/** The level's medium-difficulty tolerance in degrees. */
export function toleranceForLevel3(level) {
  assertLevel3(level);
  return LEVEL_TOLERANCE[level];
}

export const isBossRoundLevel3 = level => BOSS_ROUND_LEVELS_3.includes(level);

/** The three question types of a boss round, easiest first (the last fiend cycles through them). */
export function bossRoundKinds3(level) {
  if (!isBossRoundLevel3(level)) throw new RangeError(`Level ${level} has no boss round`);
  if (level === 10) return [{}, { kinds: ['measure'] }, { kinds: ['construct'] }];
  // Level 20: an angle sum, then a side to name, then the hardest angle (the exterior one).
  if (level === 20) return [{ kinds: ['triangle', 'isosceles'] }, { kinds: ['side'] }, { kinds: ['exterior'] }];
  throw new RangeError(`Level ${level} is not implemented yet`);
}

export const levelKinds3 = level => { assertImplemented(level); return Object.keys(MIX[level]); };

function assertImplemented(level) {
  assertLevel3(level);
  if (level > IMPLEMENTED_LEVELS_3) throw new RangeError(`Level ${level} is not implemented yet`);
}

export function angleClass(degrees) {
  if (degrees === 180) return 'straight';
  if (degrees > 180) return 'reflex';
  if (degrees === 90) return 'right';
  return degrees < 90 ? 'acute' : 'obtuse';
}

const circularGap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

function shuffle(values, rng) {
  for (let i = values.length - 1; i > 0; i--) {
    const j = rng.nextInt(0, i);
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

function pickKind(mix, kinds, rng) {
  const entries = Object.entries(mix).filter(([kind]) => !kinds || kinds.includes(kind));
  const pool = entries.length ? entries : Object.entries(mix);
  const total = pool.reduce((sum, [, w]) => sum + w, 0);
  let draw = (rng.nextInt(0, 9999) / 10000) * total;
  for (const [kind, w] of pool) { if ((draw -= w) < 0) return kind; }
  return pool[pool.length - 1][0];
}

/**
 * Sizes for the tap fallback: `answer` plus distractors from `candidates`, each farther from
 * the answer than twice the tolerance (and than MIN_OPTION_GAP), and from each other by
 * MIN_OPTION_GAP. Throws if the level's candidate set cannot fill the options.
 */
export function pickAngleOptions(answer, candidates, tol, rng, count = OPTION_COUNT_3) {
  const gap = Math.max(MIN_OPTION_GAP, 2 * tol);
  const chosen = [];
  for (const c of shuffle([...candidates], rng)) {
    if (chosen.length === count - 1) break;
    if (c === answer || circularGap(c, answer) <= gap) continue;
    if (chosen.some(o => circularGap(o, c) < MIN_OPTION_GAP)) continue;
    chosen.push(c);
  }
  if (chosen.length < count - 1) throw new RangeError(`Not enough angle options for ${answer}° at ±${tol}°`);
  return chosen;
}

const range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
const TENS = range(10, 180, 10);

/**
 * The angles a drawn cut may ask, signed: a negative angle turns clockwise, and 0 and 360 are the
 * same ray (the pad accepts either). Levels 1-5 climb from right angles to every 45 degrees in
 * both directions; levels 6-10 use multiples of 10, reaching 50 degrees further each level.
 */
export function cutPool3(level) {
  assertImplemented(level);
  if (level === 1) return [0, 90, 180, 270, 360];
  if (level === 2) return [0, 45, 90, 135, 180, 270, 360];
  if (level === 3) return [0, 45, 90, 135, 180, 225, 270, 315, 360];
  if (level === 4) return [0, 45, 90, 135, 180, 225, 270, 315, 360, -90, -180, -270];
  if (level === 5) return range(-360, 360, 45);
  if (level === 11) return range(190, 270, 10);
  if (level >= 12 && level <= 15) return range(190, 350, 10);
  const reach = 50 * (level - 5);
  return range(-reach, reach, 10).filter(v => v !== 0);
}

/** The base arm: fixed at 0° early, then any multiple of 15° from level 8 so "up" is not learned as 90°. */
const baseFor = (level, rng) => (level >= 8 ? 15 * rng.nextInt(0, 23) : 0);

// Never the angle just asked. Equal rays count as equal: 0 and 360, or -90 and 270, look the same on the pad.
const sameRay = (a, b) => ((a % 360) + 360) % 360 === ((b % 360) + 360) % 360;
const pickTarget = (pool, avoid, rng) => {
  const choices = pool.filter(v => avoid === undefined || avoid === null || !sameRay(v, avoid));
  return choices[rng.nextInt(0, choices.length - 1)];
};

function drawName(level, rng, avoid) {
  const target = pickTarget(BENCHMARKS, avoid, rng);
  const answer = angleClass(target);
  const others = ANGLE_CLASSES.filter(c => c !== answer);
  const distractors = shuffle(others, rng).slice(0, OPTION_COUNT_3 - 1);
  return { kind: 'name', inputMode: 'multiple-choice', base: 0, target, answer, distractors };
}

/**
 * A partner or clockwise question. A fixed "wall" arm and the base arm are drawn; the child draws the
 * ray. complement: the wall and the ray make a right angle, the base arm sits `given` degrees from the
 * wall, so the ray is 90 - given from the base arm. supplement: the same with a straight line. clockwise:
 * a plain cut of `given` degrees the other way. `given` is the number the question names.
 */
function drawPartner(kind, level, rng, avoid) {
  const whole = kind === 'complement' ? 90 : 180;
  const sizes = kind === 'clockwise' ? range(10, 180, 10) : range(10, whole - 10, 10);
  const targetOf = g => (kind === 'clockwise' ? -g : whole - g);
  const choices = sizes.filter(g => avoid === undefined || avoid === null || !sameRay(targetOf(g), avoid));
  const given = choices[rng.nextInt(0, choices.length - 1)];
  const target = targetOf(given);
  const base = baseFor(level, rng);
  const tol = toleranceForLevel3(level);
  const decoys = pickAngleOptions(target, range(-345, 345, 15), tol, rng);
  return {
    kind, inputMode: 'swipe', base, target, given, label: `${given}°`, answer: String(target), distractors: decoys.map(String),
    // The wall arm: `given` degrees clockwise from the base arm (a clockwise cut has none).
    ...(kind === 'clockwise' ? {} : { wall: (((base - given) % 360) + 360) % 360 }),
  };
}

/**
 * Triangle questions: the numbers are named in the bubble and shown on the pad, and the child draws
 * the angle that is asked for. triangle: the third angle of a triangle (180 less the two given).
 * isosceles: a base angle, from the apex angle. exterior: the angle outside, the sum of the two far
 * inner angles. Every size is a multiple of 10 so the answer is a clean cut.
 */
function drawTriangle(kind, level, rng, avoid) {
  const options = [];
  if (kind === 'isosceles') {
    for (const apex of range(20, 140, 20)) options.push({ target: (180 - apex) / 2, given: [apex], text: `BASE ANGLE FOR APEX ${apex}°` });
  } else {
    for (const a of range(20, 100, 10)) {
      for (const b of range(20, 100, 10)) {
        if (b < a) continue;
        const target = kind === 'triangle' ? 180 - a - b : a + b;
        if (target < 20 || target > 170) continue;
        options.push({ target, given: [a, b], text: `${kind === 'triangle' ? 'THIRD OF' : 'OUTSIDE OF'} ${a}° AND ${b}°` });
      }
    }
  }
  const choices = options.filter(o => avoid === undefined || avoid === null || !sameRay(o.target, avoid));
  const pick = choices[rng.nextInt(0, choices.length - 1)];
  const tol = toleranceForLevel3(level);
  const decoys = pickAngleOptions(pick.target, range(-345, 345, 15), tol, rng);
  return {
    kind, inputMode: 'swipe', base: baseFor(level, rng), target: pick.target, given: pick.given,
    label: pick.given.map(g => `${g}°`).join(' '), text: pick.text,
    answer: String(pick.target), distractors: decoys.map(String),
  };
}

/**
 * Name the highlighted side of a right triangle, relative to the marked angle. The triangle is
 * turned and mirrored so no side is always "the bottom". Answers are words, tapped.
 */
const TRIANGLE_LEGS = Object.freeze([[3, 2], [4, 3], [2, 3], [3, 4], [5, 2]]);
function drawSide(level, rng) {
  const highlight = SIDE_NAMES[rng.nextInt(0, SIDE_NAMES.length - 1)];
  const shape = {
    rot: 15 * rng.nextInt(0, 23), mirror: rng.nextInt(0, 1) === 1,
    legs: TRIANGLE_LEGS[rng.nextInt(0, TRIANGLE_LEGS.length - 1)],
  };
  return {
    kind: 'side', inputMode: 'multiple-choice', displayMode: 'triangle', shape, highlight, base: 0,
    answer: highlight, distractors: SIDE_NAMES.filter(s => s !== highlight),
  };
}

function drawSized(kind, level, rng, avoid) {
  const act1 = level <= 5;
  const pool = kind === 'construct' ? cutPool3(level) : act1 ? BENCHMARKS : TENS;
  const target = pickTarget(pool, avoid, rng);
  const tol = toleranceForLevel3(level);
  const sizes = pickAngleOptions(target, kind === 'construct' ? [...pool, ...range(-345, 345, 15)] : act1 ? [...BENCHMARKS, 0] : TENS, tol, rng);
  return {
    kind, inputMode: kind === 'construct' ? 'swipe' : 'multiple-choice',
    base: baseFor(level, rng), target, answer: String(target), distractors: sizes.map(String),
  };
}

/**
 * One Campaign 3 question.
 *
 * @param {number} level - 1-based Campaign 3 level (acts 1-3, and levels 16-18, so far).
 * @param {number} seed
 * @param {{kinds?: string[], avoidTarget?: number}} [options] - kinds restricts the question type (boss rounds);
 *   avoidTarget is an angle that must not come up (the one asked last)
 */
export function generateProblem3(level, seed, options = {}) {
  assertImplemented(level);
  const rng = lcg(seed);
  const kind = pickKind(MIX[level], options.kinds, rng);
  const body = kind === 'name' ? drawName(level, rng, options.avoidTarget)
    : kind === 'side' ? drawSide(level, rng)
    : kind === 'complement' || kind === 'supplement' || kind === 'clockwise' ? drawPartner(kind, level, rng, options.avoidTarget)
      : kind === 'triangle' || kind === 'isosceles' || kind === 'exterior' ? drawTriangle(kind, level, rng, options.avoidTarget)
      : drawSized(kind, level, rng, options.avoidTarget);
  const { distractors, ...rest } = body;
  return {
    level, displayMode: 'angle', direction: 'ccw', tol: toleranceForLevel3(level), bonus: 0,
    ...rest, options: shuffle([body.answer, ...distractors], rng),
  };
}
