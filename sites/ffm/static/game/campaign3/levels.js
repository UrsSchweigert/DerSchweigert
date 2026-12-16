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
import { t } from '../i18n.js';
import { radianText } from './radians.js';
import { SIDES as SIDE_NAMES } from './triangle-draw.js';
import { val, surd, valKey, vMul } from '../campaign2/exact.js';

export const TOTAL_LEVELS_3 = 30;
export const IMPLEMENTED_LEVELS_3 = 30;

/** Question kinds the drawing pad can answer: a cut to a size, a partner angle, a clockwise cut. */
/** Kinds answered by tapping a word: naming a side of a right triangle. */
export const TAP_KINDS_3 = Object.freeze(['side', 'ratio', 'special', 'solve', 'quadrant', 'circle', 'compare']);

export const PAD_KINDS_3 = Object.freeze(['construct', 'complement', 'supplement', 'clockwise', 'triangle', 'isosceles', 'exterior', 'inverse', 'reference', 'locate']);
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
  1: { name: 6, construct: 4 },
  // Level 2 is the first with partners (a 30-60-90 wall to complete), so it no longer plays like level 1.
  2: { name: 3, construct: 4, complement: 1, supplement: 2 }, 3: { name: 3, construct: 7 },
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
  19: { side: 1 }, 20: { triangle: 1, isosceles: 1, exterior: 1, side: 1, compare: 1 },
  // Act 5: ratios. Sin and cos of a 3-4-5 triangle, then tan and the other triples, the exact values of
  // 30/45/60, finding a side, and finding an angle from its ratio (drawn). 25 reviews them all.
  21: { ratio: 1 }, 22: { ratio: 1 }, 23: { special: 1 }, 24: { solve: 1 },
  25: { ratio: 1, special: 1, solve: 1, inverse: 2, compare: 1 },
  // Act 6: the turning blade. Quadrants, exact sin and cos all the way round, reference angles, then
  // finding the angle that has a given sin or cos in a given quadrant. 30 is the boss.
  26: { quadrant: 1 }, 27: { circle: 1 }, 28: { reference: 1 }, 29: { locate: 1 },
  30: { quadrant: 1, circle: 2, reference: 2, locate: 2, compare: 1 },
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
  if (level === 20) return [{ kinds: ['triangle', 'isosceles'] }, { kinds: ['side', 'compare'] }, { kinds: ['exterior'] }];
  // Level 30: where the blade points, its exact value, then the two drawn questions.
  if (level === 30) return [{ kinds: ['quadrant', 'circle', 'compare'] }, { kinds: ['reference'] }, { kinds: ['locate'] }];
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
 * same ray (the pad accepts either). Levels 1-2 stay on right angles (2 draws more and names less), 3 brings in every 45 (all positive),
 * 4 the first clockwise cuts, and 5 every 45 degrees in both directions; levels 6-10 use multiples of 10, reaching 50 degrees further each level.
 */
export function cutPool3(level) {
  assertImplemented(level);
  if (level <= 2) return [0, 90, 180, 270, 360];
  if (level === 3) return [0, 45, 90, 135, 180, 225, 270, 315, 360];
  if (level === 4) return [0, 45, 90, 135, 180, 225, 270, 315, 360, -90, -180, -270];
  if (level === 5) return range(-360, 360, 45);
  if (level === 11) return range(190, 270, 10);
  if (level >= 12 && level <= 15) return range(190, 350, 10);
  const reach = 50 * (level - 5);
  return range(-reach, reach, 10).filter(v => v !== 0);
}

/** The base arm: levels 1-2 keep it at 0° (a turn from "3 o'clock"); from level 3 it is any multiple of 15°, so "up" is not learned as 90°. */
const baseFor = (level, rng) => (level >= 3 ? 15 * rng.nextInt(0, 23) : 0);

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
  return { kind: 'name', inputMode: 'multiple-choice', base: baseFor(level, rng), target, answer, distractors };
}

/**
 * A partner or clockwise question. A fixed "wall" arm and the base arm are drawn; the child draws the
 * ray. complement: the wall and the ray make a right angle, the base arm sits `given` degrees from the
 * wall, so the ray is 90 - given from the base arm. supplement: the same with a straight line. clockwise:
 * a plain cut of `given` degrees the other way. `given` is the number the question names.
 */
function drawPartner(kind, level, rng, avoid) {
  const whole = kind === 'complement' ? 90 : 180;
  // Level 2 meets partners with friendly sizes only; later levels use any multiple of 10.
  const sizes = level === 2 ? (kind === 'complement' ? [30, 45, 60] : [45, 90, 135])
    : kind === 'clockwise' ? range(10, 180, 10) : range(10, whole - 10, 10);
  const targetOf = g => (kind === 'clockwise' ? -g : whole - g);
  const choices = sizes.filter(g => avoid === undefined || avoid === null || !sameRay(targetOf(g), avoid));
  const given = choices[rng.nextInt(0, choices.length - 1)];
  const target = targetOf(given);
  const base = baseFor(level, rng);
  const tol = toleranceForLevel3(level);
  const decoys = pickAngleOptions(target, range(-345, 345, 15), tol, rng);
  return {
    kind, inputMode: 'swipe', base, target, given, label: `${kind === 'clockwise' ? '−' : ''}${given}°`, answer: String(target), distractors: decoys.map(String),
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
    for (const apex of range(20, 140, 20)) options.push({ target: (180 - apex) / 2, given: [apex], text: t('c3.q.baseApex', { a: apex }) });
  } else {
    for (const a of range(20, 100, 10)) {
      for (const b of range(20, 100, 10)) {
        if (b < a) continue;
        const target = kind === 'triangle' ? 180 - a - b : a + b;
        if (target < 20 || target > 170) continue;
        options.push({ target, given: [a, b], text: t(kind === 'triangle' ? 'c3.q.third' : 'c3.q.outside', { a, b }) });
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

const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const ratioKey = (n, d) => valKey(val(n / gcd(n, d), d / gcd(n, d)));
const TRIPLES = Object.freeze([[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
const FN_NAME = { sin: 'sin', cos: 'cos', tan: 'tan' };

/**
 * sin, cos or tan of a right triangle with a whole-number triple. Level 21 names the sides in the
 * question (a 3-4-5 triangle, sin and cos); from 22 the three lengths are listed and the picture
 * shows which leg is which, so the child reads "opposite" from the drawing. The marked angle is at A:
 * the opposite leg is BC, the adjacent leg is AC.
 */
function drawRatio(level, rng) {
  const triple = level === 21 ? TRIPLES[0] : TRIPLES[rng.nextInt(0, TRIPLES.length - 1)];
  const fns = level === 21 ? ['sin', 'cos'] : ['sin', 'cos', 'tan'];
  const fn = fns[rng.nextInt(0, fns.length - 1)];
  const [a, b, h] = triple;
  const flip = rng.nextInt(0, 1) === 1;
  const [opp, adj] = flip ? [b, a] : [a, b];
  const [n, d] = fn === 'sin' ? [opp, h] : fn === 'cos' ? [adj, h] : [opp, adj];
  const answer = ratioKey(n, d);
  const sides = [opp, adj, h];
  const all = [];
  for (const x of sides) for (const y of sides) if (x !== y) all.push(ratioKey(x, y));
  const distractors = shuffle([...new Set(all)].filter(k => k !== answer), rng).slice(0, OPTION_COUNT_3 - 1);
  const text = level === 21
    ? t('c3.q.ratioSides', { fn: FN_NAME[fn], want: t(fn === 'cos' ? 'c3.s.adj' : 'c3.s.opp'), x: fn === 'cos' ? adj : opp, have: t('c3.s.hyp'), h })
    : t('c3.q.ratioOf', { fn: FN_NAME[fn], sides: sides.join(' ') });
  return {
    kind: 'ratio', inputMode: 'multiple-choice', displayMode: 'triangle', shape: { rot: 15 * rng.nextInt(0, 23), mirror: rng.nextInt(0, 1) === 1, legs: [adj, opp] },
    highlight: null, base: 0, text, answer, distractors,
  };
}

// Exact sin, cos and tan of the angles every trigonometry course learns by heart.
const SPECIAL = {
  sin: { 30: val(1, 2), 45: surd(1, 2, 2), 60: surd(1, 2, 3) },
  cos: { 30: surd(1, 2, 3), 45: surd(1, 2, 2), 60: val(1, 2) },
  tan: { 30: surd(1, 3, 3), 45: val(1), 60: surd(1, 1, 3) },
};
const SPECIAL_KEYS = [...new Set(Object.values(SPECIAL).flatMap(row => Object.values(row).map(valKey)))];

function drawSpecial(level, rng, avoid) {
  const fn = ['sin', 'cos', 'tan'][rng.nextInt(0, 2)];
  const angles = [30, 45, 60].filter(a => avoid === undefined || avoid === null || a !== avoid);
  const angle = angles[rng.nextInt(0, angles.length - 1)];
  const answer = valKey(SPECIAL[fn][angle]);
  const distractors = shuffle(SPECIAL_KEYS.filter(k => k !== answer), rng).slice(0, OPTION_COUNT_3 - 1);
  return { kind: 'special', inputMode: 'multiple-choice', base: 0, target: angle, fn, answer, distractors };
}

// Finding a side with whole-number answers: 30-60 and 45 triangles whose hypotenuse or leg is even.
function drawSolve(level, rng) {
  const k = rng.nextInt(2, 9);
  const forms = [
    { text: h => t('c3.q.solve', { want: t('c3.s.opp'), a: 30, have: t('c3.s.hyp'), h }), angle: 30, h: 2 * k, x: k },
    { text: h => t('c3.q.solve', { want: t('c3.s.adj'), a: 60, have: t('c3.s.hyp'), h }), angle: 60, h: 2 * k, x: k },
    { text: h => t('c3.q.solve', { want: t('c3.s.hyp'), a: 30, have: t('c3.s.opp'), h }), angle: 30, h: k, x: 2 * k },
    { text: h => t('c3.q.solve', { want: t('c3.s.hyp'), a: 60, have: t('c3.s.adj'), h }), angle: 60, h: k, x: 2 * k },
    { text: h => t('c3.q.solve', { want: t('c3.s.opp'), a: 45, have: t('c3.s.adj'), h }), angle: 45, h: k + 2, x: k + 2 },
  ];
  const f = forms[rng.nextInt(0, forms.length - 1)];
  const answer = String(f.x);
  const pool = [f.x * 2, f.x + 2, Math.max(1, f.x - 2), f.h, f.x + 1, Math.round(f.x * 1.5), f.x * 3];
  const distractors = shuffle([...new Set(pool.map(String))].filter(v => v !== answer && Number(v) > 0), rng).slice(0, OPTION_COUNT_3 - 1);
  return { kind: 'solve', inputMode: 'multiple-choice', base: 0, target: f.angle, text: f.text(f.h), answer, distractors };
}

// An angle from its ratio, drawn. Exact values, plus the angles of the 3-4-5 and 5-12-13 triangles
// (to the nearest degree, well inside the level's tolerance).
const INVERSE = [
  { fn: 'sin', text: '1/2', label: '1/2', target: 30 }, { fn: 'cos', text: '1/2', label: '1/2', target: 60 },
  { fn: 'tan', text: '1', label: '1', target: 45 }, { fn: 'sin', text: '√2/2', label: '√2/2', target: 45 },
  { fn: 'sin', text: '√3/2', label: '√3/2', target: 60 }, { fn: 'cos', text: '√3/2', label: '√3/2', target: 30 },
  { fn: 'sin', text: '3/5', label: '3/5', target: 37 }, { fn: 'cos', text: '3/5', label: '3/5', target: 53 },
  { fn: 'tan', text: '3/4', label: '3/4', target: 37 }, { fn: 'tan', text: '4/3', label: '4/3', target: 53 },
];
function drawInverse(level, rng, avoid) {
  const choices = INVERSE.filter(o => avoid === undefined || avoid === null || !sameRay(o.target, avoid));
  const pick = choices[rng.nextInt(0, choices.length - 1)];
  const decoys = pickAngleOptions(pick.target, range(-345, 345, 15), toleranceForLevel3(level), rng);
  return {
    kind: 'inverse', inputMode: 'swipe', base: baseFor(level, rng), target: pick.target, text: t('c3.q.isValue', { fn: pick.fn, v: pick.text }), label: pick.label,
    answer: String(pick.target), distractors: decoys.map(String),
  };
}

// Act 6. A quadrant is 1-4, counter-clockwise from the top right; angles on an axis belong to none.
const quadrantOf = a => { const n = ((a % 360) + 360) % 360; return n < 90 ? 1 : n < 180 ? 2 : n < 270 ? 3 : 4; };
const OFF_AXIS = range(-350, 350, 10).filter(a => a % 90 !== 0);

function drawQuadrant(level, rng, avoid) {
  const pool = OFF_AXIS.filter(a => avoid === undefined || avoid === null || !sameRay(a, avoid));
  const target = pool[rng.nextInt(0, pool.length - 1)];
  const answer = String(quadrantOf(target));
  return { kind: 'quadrant', inputMode: 'multiple-choice', base: 0, target, answer, distractors: ['1', '2', '3', '4'].filter(q => q !== answer) };
}

// sin is positive above the x axis (quadrants 1-2), cos to the right of the y axis (1 and 4).
const REF = [30, 45, 60];
const signOf = (fn, q) => ((fn === 'sin' ? q <= 2 : q === 1 || q === 4) ? 1 : -1);
const angleIn = (q, r) => (q === 1 ? r : q === 2 ? 180 - r : q === 3 ? 180 + r : 360 - r);
const circleValue = (fn, q, r) => valKey(vMul(SPECIAL[fn][r], val(signOf(fn, q))));
const CIRCLE_KEYS = [...new Set(REF.flatMap(r => ['sin', 'cos'].flatMap(fn => [1, 2, 3, 4].map(q => circleValue(fn, q, r)))))];

function drawCircle(level, rng, avoid) {
  const fn = ['sin', 'cos'][rng.nextInt(0, 1)];
  const combos = [];
  for (const r of REF) for (const q of [1, 2, 3, 4]) if (avoid === undefined || avoid === null || !sameRay(angleIn(q, r), avoid)) combos.push([q, r]);
  const [q, r] = combos[rng.nextInt(0, combos.length - 1)];
  const answer = circleValue(fn, q, r);
  const distractors = shuffle(CIRCLE_KEYS.filter(k => k !== answer), rng).slice(0, OPTION_COUNT_3 - 1);
  return { kind: 'circle', inputMode: 'multiple-choice', base: 0, target: angleIn(q, r), fn, answer, distractors };
}

// The reference angle: the acute angle a turn makes with the x axis. Drawn, so the child has to see it.
function drawReference(level, rng, avoid) {
  const options = range(100, 350, 10).filter(a => a % 90 !== 0).map(a => {
    const q = quadrantOf(a);
    return { given: a, target: q === 2 ? 180 - a : q === 3 ? a - 180 : 360 - a };
  }).filter(o => avoid === undefined || avoid === null || !sameRay(o.target, avoid));
  const pick = options[rng.nextInt(0, options.length - 1)];
  const decoys = pickAngleOptions(pick.target, range(-345, 345, 15), toleranceForLevel3(level), rng);
  return {
    kind: 'reference', inputMode: 'swipe', base: 0, target: pick.target, given: pick.given, label: `${pick.given}°`,
    text: t('c3.q.reference', { n: `${pick.given}°` }), answer: String(pick.target), distractors: decoys.map(String),
  };
}

// The angle with a given sin or cos in a given quadrant, drawn from the base arm (a full turn is allowed).
function drawLocate(level, rng, avoid) {
  const all = [];
  for (const fn of ['sin', 'cos']) for (const r of REF) for (const q of [1, 2, 3, 4]) all.push({ fn, r, q, target: angleIn(q, r) });
  const choices = all.filter(o => avoid === undefined || avoid === null || !sameRay(o.target, avoid));
  const pick = choices[rng.nextInt(0, choices.length - 1)];
  const key = circleValue(pick.fn, pick.q, pick.r);
  const decoys = pickAngleOptions(pick.target, range(-345, 345, 15), toleranceForLevel3(level), rng);
  return {
    kind: 'locate', inputMode: 'swipe', base: 0, target: pick.target, label: key,
    text: t('c3.q.locate', { fn: FN_NAME[pick.fn], v: key, q: pick.q }), answer: String(pick.target), distractors: decoys.map(String),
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

/**
 * Which is bigger: an angle in radians or one in degrees? The only question that sets the two units side
 * by side, so the child must convert to compare. The two always differ by at least 15 degrees.
 */
const COMPARE_RADIANS = Object.freeze([15, 30, 45, 60, 90, 120, 135, 150, 180, 225, 270]);
function drawCompare(level, rng) {
  const rad = COMPARE_RADIANS[rng.nextInt(0, COMPARE_RADIANS.length - 1)];
  // Candidates, not a retry loop: the generator's low bits alternate, so a rejected draw could repeat forever.
  const near = [];
  for (let delta = 15; delta <= 60; delta += 5) for (const d of [rad - delta, rad + delta]) if (d >= 10 && d <= 360) near.push(d);
  const deg = near[rng.nextInt(0, near.length - 1)];
  const radText = radianText(rad, 12);
  const degText = `${deg}°`;
  const radBigger = rad > deg;
  return {
    kind: 'compare', inputMode: 'multiple-choice', displayMode: 'text', base: 0, rad, deg,
    answer: radBigger ? radText : degText, distractors: [radBigger ? degText : radText],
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
    : kind === 'compare' ? drawCompare(level, rng)
    : kind === 'quadrant' ? drawQuadrant(level, rng, options.avoidTarget)
    : kind === 'circle' ? drawCircle(level, rng, options.avoidTarget)
    : kind === 'reference' ? drawReference(level, rng, options.avoidTarget)
    : kind === 'locate' ? drawLocate(level, rng, options.avoidTarget)
    : kind === 'ratio' ? drawRatio(level, rng)
    : kind === 'special' ? drawSpecial(level, rng, options.avoidTarget)
    : kind === 'solve' ? drawSolve(level, rng)
    : kind === 'inverse' ? drawInverse(level, rng, options.avoidTarget)
    : kind === 'complement' || kind === 'supplement' || kind === 'clockwise' ? drawPartner(kind, level, rng, options.avoidTarget)
      : kind === 'triangle' || kind === 'isosceles' || kind === 'exterior' ? drawTriangle(kind, level, rng, options.avoidTarget)
      : drawSized(kind, level, rng, options.avoidTarget);
  const { distractors, ...rest } = body;
  return {
    level, displayMode: 'angle', direction: 'ccw', tol: toleranceForLevel3(level), bonus: 0,
    ...rest, options: shuffle([body.answer, ...distractors], rng),
  };
}
