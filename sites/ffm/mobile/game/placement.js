// placement.js — App-only "find my starting level" check.
//
// A parent (behind the parental gate) hands the phone to the child, who answers a few
// questions for the campaign being played. The questions climb a ladder of rungs: each rung is
// a level whose kind of question stands for the stretch of levels it opens. A rung is passed
// with two right answers, failed with two wrong ones, and a split decision asks a third. The
// check stops at the first failed rung, so a beginner meets two or three easy questions and a
// strong player works up the ladder.
//
// The module is DOM-free and deterministic for a given seed. Campaign I and II ask what their own
// levels ask: the caller injects `questionFor`, backed by the real generators and, for Campaign I,
// the bundled level configs, so a rung is as hard as its level (two-digit sums, missing numbers,
// the lot). Without the hook Campaign I falls back to the simpler questions generated here, and
// Campaign III's are always generated here (its real levels are drawn on a pad).
//
// A right answer that takes longer than SLOW_MS counts as wrong: the levels run on a clock, and a
// player who needs half a minute per sum will struggle there. The suggested start is the last rung
// passed, never a guess above it.

/** Levels that stand for a rung, per campaign. A rung's level is where a player who passes it
 *  but fails the next one would be comfortably placed. */
export const RUNGS = Object.freeze({
  1: Object.freeze([1, 5, 10, 15, 20, 30, 40, 50]),
  2: Object.freeze([1, 6, 11, 16, 21, 26, 31, 36]),
  3: Object.freeze([1, 6, 11, 16, 21, 23, 26, 28]),
});

export const TOTAL_LEVELS = Object.freeze({ 1: 60, 2: 40, 3: 30 });

/** Right answers that pass a rung, and wrong ones that fail it. */
export const PASS_AT = 2;
export const FAIL_AT = 2;
export const OPTION_COUNT = 4;

/** A right answer slower than this (ms) does not count: the levels run against a timer. */
export const SLOW_MS = 25000;

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const randInt = (rng, lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));
const pick = (rng, list) => list[Math.floor(rng() * list.length)];

function shuffled(rng, list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Four distinct options with the answer among them, in a random order. Keys are strings. */
function withOptions(rng, answer, wrongPool, format = String) {
  const wrong = [];
  for (const candidate of wrongPool) {
    const key = format(candidate);
    if (key !== format(answer) && !wrong.includes(key)) wrong.push(key);
    if (wrong.length === OPTION_COUNT - 1) break;
  }
  for (let step = 1; wrong.length < OPTION_COUNT - 1; step++) {
    for (const candidate of [answer + step, answer - step]) {
      const key = format(candidate);
      if (candidate >= 0 && key !== format(answer) && !wrong.includes(key) && wrong.length < OPTION_COUNT - 1) wrong.push(key);
    }
  }
  const keys = shuffled(rng, [format(answer), ...wrong]);
  return { options: keys.map((key) => ({ key })), answer: format(answer) };
}

const near = (answer) => [answer - 1, answer + 1, answer - 2, answer + 2, answer + 10, answer - 10].filter((n) => n >= 0);

// --- Campaign I: the arithmetic ladder, mirroring app/level_data.json -------------------------

function sum(rng, maxOperand, maxResult) {
  const a = randInt(rng, 1, maxOperand);
  const b = randInt(rng, 1, Math.min(maxOperand, maxResult - a));
  return { prompt: `${a} + ${b} = ?`, ...withOptions(rng, a + b, [a + b + 1, a + b - 1, a, b, a + b + 2]) };
}

function difference(rng, maxOperand, maxResult) {
  const a = randInt(rng, Math.ceil(maxOperand * 0.6), maxOperand);
  const b = randInt(rng, Math.ceil(a * 0.25), a - 1);
  return { prompt: `${a} − ${b} = ?`, ...withOptions(rng, a - b, [a - b + 1, a - b - 1, a + b, b, a - b + 2]) };
}

function missingAddend(rng, maxResult) {
  const total = randInt(rng, 8, maxResult);
  const known = randInt(rng, 2, total - 2);
  return { prompt: `${known} + ? = ${total}`, ...withOptions(rng, total - known, [total - known + 1, total - known - 1, total + known, total, known]) };
}

function product(rng, maxResult, minResult = 6) {
  const a = randInt(rng, 3, 9);
  const high = Math.max(2, Math.min(9, Math.floor(maxResult / a)));
  const b = randInt(rng, Math.min(high, Math.ceil(minResult / a)), high);
  return { prompt: `${a} × ${b} = ?`, ...withOptions(rng, a * b, [a * b + a, a * b - a, a * b + b, a * b - b, a + b]) };
}

function quotient(rng, maxDividend) {
  const b = randInt(rng, 2, 9);
  const answer = randInt(rng, 2, Math.max(2, Math.min(9, Math.floor(maxDividend / b))));
  return { prompt: `${b * answer} ÷ ${b} = ?`, ...withOptions(rng, answer, [answer + 1, answer - 1, b, b * answer - b, answer + 2]) };
}

function missingFactor(rng, maxResult) {
  const a = randInt(rng, 2, 9);
  const answer = randInt(rng, 2, Math.max(2, Math.min(9, Math.floor(maxResult / a))));
  return { prompt: `${a} × ? = ${a * answer}`, ...withOptions(rng, answer, [answer + 1, answer - 1, a * answer, a, answer + 2]) };
}

const ARITHMETIC = {
  1: (rng) => sum(rng, 3, 6),
  5: (rng) => sum(rng, 11, 22),
  10: (rng) => (rng() < 0.5 ? difference(rng, 16, 32) : sum(rng, 16, 32)),
  15: (rng) => pick(rng, [() => difference(rng, 19, 38), () => missingAddend(rng, 38), () => sum(rng, 19, 38)])(),
  20: (rng) => (rng() < 0.7 ? product(rng, 42, 12) : difference(rng, 21, 42)),
  30: (rng) => (rng() < 0.6 ? quotient(rng, 48) : product(rng, 48, 18)),
  40: (rng) => pick(rng, [() => product(rng, 52, 24), () => quotient(rng, 52), () => missingFactor(rng, 52), () => missingAddend(rng, 52)])(),
  50: (rng) => pick(rng, [() => product(rng, 56, 28), () => quotient(rng, 56), () => missingFactor(rng, 56), () => difference(rng, 28, 56)])(),
};

// --- Campaign III: the angles ladder ----------------------------------------------------------

const degrees = (n) => `${n}°`;

function angleName(rng) {
  const [value, name] = pick(rng, [[randInt(rng, 20, 80), 'acute'], [90, 'right'], [randInt(rng, 100, 170), 'obtuse'], [180, 'straight']]);
  const names = ['acute', 'right', 'obtuse', 'straight', 'reflex'];
  return { promptKey: 'placement.q.angleName', vars: { value: degrees(value) }, options: shuffled(rng, names).slice(0, 5).map((key) => ({ key, labelKey: `placement.a.${key}` })), answer: name };
}

function halfRight(rng) {
  const [what, answer] = pick(rng, [['half', 45], ['oneAndHalf', 135], ['two', 180], ['third', 30]]);
  const wrong = shuffled(rng, [30, 45, 60, 90, 135, 180, 270].filter((n) => n !== answer)).slice(0, 3);
  const keys = shuffled(rng, [answer, ...wrong]).map(degrees);
  return { promptKey: `placement.q.fraction.${what}`, options: keys.map((key) => ({ key })), answer: degrees(answer) };
}

function reflexName(rng) {
  const value = randInt(rng, 190, 350);
  const names = ['obtuse', 'straight', 'reflex', 'right'];
  return { promptKey: 'placement.q.angleName', vars: { value: degrees(value) }, options: shuffled(rng, names).map((key) => ({ key, labelKey: `placement.a.${key}` })), answer: 'reflex' };
}

function thirdAngle(rng) {
  const a = randInt(rng, 30, 80);
  const b = randInt(rng, 30, 100 - 10);
  const answer = 180 - a - b;
  return { prompt: `${degrees(a)} + ${degrees(b)} + ? = 180°`, ...withOptions(rng, answer, [answer + 10, answer - 10, 180 - a, 90 - a, answer + 20], degrees) };
}

function pythagoreanRatio(rng) {
  const [a, b, c] = pick(rng, [[3, 4, 5], [5, 12, 13], [8, 15, 17]]);
  const [opp, adj] = rng() < 0.5 ? [a, b] : [b, a];
  const fn = rng() < 0.5 ? 'sin' : 'cos';
  const answer = `${fn === 'sin' ? opp : adj}/${c}`;
  const pool = [`${opp}/${adj}`, `${adj}/${c}`, `${opp}/${c}`, `${adj}/${opp}`, `${c}/${opp}`].filter((k) => k !== answer);
  const keys = shuffled(rng, [answer, ...shuffled(rng, [...new Set(pool)]).slice(0, 3)]);
  return { promptKey: 'placement.q.ratio', vars: { fn, opp, adj, c }, options: keys.map((key) => ({ key })), answer };
}

function exactValue(rng) {
  const rows = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['tan 45°', '1'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['sin 45°', '√2/2'], ['cos 45°', '√2/2'], ['tan 30°', '√3/3']];
  const [prompt, answer] = pick(rng, rows);
  const keys = shuffled(rng, [answer, ...shuffled(rng, ['1/2', '1', '√3/2', '√2/2', '√3/3', '0'].filter((k) => k !== answer)).slice(0, 3)]);
  return { prompt: `${prompt} = ?`, options: keys.map((key) => ({ key })), answer };
}

function quadrant(rng) {
  const value = randInt(rng, 100, 350);
  const answer = value < 180 ? 'II' : value < 270 ? 'III' : 'IV';
  return { promptKey: 'placement.q.quadrant', vars: { value: degrees(value) }, options: ['I', 'II', 'III', 'IV'].map((key) => ({ key })), answer };
}

function referenceAngle(rng) {
  const value = pick(rng, [120, 135, 150, 210, 225, 240, 300, 315]);
  const answer = value < 180 ? 180 - value : value < 270 ? value - 180 : 360 - value;
  return { promptKey: 'placement.q.reference', vars: { value: degrees(value) }, ...withOptions(rng, answer, [value - 90, 90 - answer, 180 - answer, answer + 15, answer + 30], degrees) };
}

const ANGLES = {
  1: (rng) => angleName(rng),
  6: (rng) => halfRight(rng),
  11: (rng) => reflexName(rng),
  16: (rng) => thirdAngle(rng),
  21: (rng) => pythagoreanRatio(rng),
  23: (rng) => exactValue(rng),
  26: (rng) => quadrant(rng),
  28: (rng) => referenceAngle(rng),
};

/** A question for one rung: { prompt | promptKey+vars, promptHtml?, options: [{key, html?, labelKey?}], answer }. */
export function makeQuestion({ campaign, level, seed, questionFor }) {
  const rng = mulberry32(seed);
  if (campaign === 3) return ANGLES[level](rng);
  const injected = questionFor?.({ campaign, level, seed });
  if (injected) return injected;
  if (campaign === 1) return ARITHMETIC[level](rng);
  throw new Error(`No question source for campaign ${campaign}`);
}

/**
 * Where to start, given the rung levels and how many rungs were passed: the last rung passed,
 * where the player is comfortable, or the first rung when none was. The parent can still raise it.
 */
export function placementLevel(rungs, passed) {
  if (passed <= 0) return rungs[0];
  return rungs[Math.min(passed, rungs.length) - 1];
}

/**
 * A placement check for one campaign. `answer(key)` returns the verdict and moves on;
 * `question()` is the one to show now; `done` turns true when the ladder is settled.
 */
export function createPlacementSession({ campaign, seed = Date.now(), questionFor = null } = {}) {
  const rungs = RUNGS[campaign];
  if (!rungs) throw new RangeError(`No placement for campaign ${campaign}`);
  let rung = 0;
  let right = 0;
  let wrong = 0;
  let asked = 0;
  let current = null;
  let finished = false;
  const log = [];

  const make = () => {
    current = {
      ...makeQuestion({ campaign, level: rungs[rung], seed: seed + asked * 7919 + rung * 104729, questionFor }),
      rung, level: rungs[rung], index: asked + 1,
    };
    return current;
  };
  make();

  const settle = () => {
    if (right >= PASS_AT) {
      rung += 1;
      right = 0;
      wrong = 0;
      if (rung >= rungs.length) { finished = true; return; }
    } else if (wrong >= FAIL_AT) {
      finished = true;
    }
  };

  return {
    campaign,
    get done() { return finished; },
    get asked() { return asked; },
    question() { return finished ? null : current; },
    /** Record an answer ('' for "I don't know") and how long it took (ms). Returns whether it counted. */
    answer(key, elapsedMs = 0) {
      if (finished || !current) return false;
      const correct = key === current.answer && !(elapsedMs > SLOW_MS);
      log.push({ level: current.level, correct });
      asked += 1;
      if (correct) right += 1; else wrong += 1;
      settle();
      if (!finished) make();
      return correct;
    },
    /** Rungs passed so far. */
    get passed() { return rung; },
    result() {
      if (!finished) return null;
      const level = Math.min(placementLevel(rungs, rung), TOTAL_LEVELS[campaign]);
      return { campaign, level, passedRungs: rung, asked, total: TOTAL_LEVELS[campaign], log: [...log] };
    },
  };
}
