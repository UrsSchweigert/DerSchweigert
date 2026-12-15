// Act 5 (levels 21-25): ratios, exact values, finding a side, an angle from its ratio.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generateProblem3, levelKinds3 } from './levels.js';
import { generateGameProblem3 } from './problem.js';
import { parseVal } from '../campaign2/exact.js';

const num = key => { const v = parseVal(key); return (v.q.n / v.q.d) * Math.sqrt(v.r); };
const SEEDS = Array.from({ length: 400 }, (_, i) => i + 1);

test('act 5 asks ratios, exact values and sides, then reviews them with drawn inverses', () => {
  assert.deepEqual(levelKinds3(21), ['ratio']);
  assert.deepEqual(levelKinds3(23), ['special']);
  assert.deepEqual(levelKinds3(24), ['solve']);
  assert.deepEqual(levelKinds3(25).sort(), ['inverse', 'ratio', 'solve', 'special']);
});

test('ratio: the key is the reduced fraction of the sides the picture marks', () => {
  for (const level of [21, 22]) {
    for (const seed of SEEDS) {
      const p = generateProblem3(level, seed);
      const [adj, opp] = p.shape.legs;
      const hyp = Math.hypot(adj, opp);
      assert.ok(Number.isInteger(hyp), 'a whole-number triple');
      const fn = p.text.slice(0, 3);
      const want = { SIN: opp / hyp, COS: adj / hyp, TAN: opp / adj }[fn];
      assert.ok(Math.abs(num(p.answer) - want) < 1e-9, `${p.text} ${p.answer}`);
      if (level === 21) assert.notEqual(fn, 'TAN');
    }
  }
});

test('special: sin, cos and tan of 30, 45 and 60 are exact', () => {
  const fns = { SIN: Math.sin, COS: Math.cos, TAN: Math.tan };
  for (const seed of SEEDS) {
    const p = generateGameProblem3(23, seed);
    const [fn, angle] = p.question.split(' ');
    assert.ok(Math.abs(num(p.answer) - fns[fn](Number(angle.replace('°', '')) * Math.PI / 180)) < 1e-9, p.question);
  }
});

test('solve: the answer follows from the angle and the given side', () => {
  for (const seed of SEEDS) {
    const p = generateGameProblem3(24, seed);
    const m = /^(OPP|ADJ|HYP) AT (\d+)° (OPP|ADJ|HYP) (\d+)$/.exec(p.question);
    assert.ok(m, p.question);
    const [, want, a, have, g] = m;
    const t = Number(a) * Math.PI / 180;
    const ratio = { OPP: Math.sin(t), ADJ: Math.cos(t), HYP: 1 }; // each side as a part of the hypotenuse
    const result = Number(g) * ratio[want] / ratio[have];
    assert.ok(Math.abs(result - Number(p.answer)) < 1e-9, `${p.question} = ${p.answer}`);
    assert.equal(p.inputMode, 'multiple-choice');
  }
});

test('inverse: a drawn angle whose ratio matches the question, within the level tolerance', () => {
  let seen = 0;
  for (const seed of SEEDS) {
    const p = generateGameProblem3(25, seed, {});
    if (p.kind !== 'inverse') continue;
    seen++;
    const [fn, , value] = p.question.split(' ');
    const want = value.includes('√') ? num(value) : value.includes('/') ? value.split('/').reduce((a, b) => a / b) : Number(value);
    const t = p.target * Math.PI / 180;
    const got = { SIN: Math.sin(t), COS: Math.cos(t), TAN: Math.tan(t) }[fn];
    assert.ok(Math.abs(got - want) < 0.02, p.question);
    assert.equal(p.inputMode, 'swipe');
  }
  assert.ok(seen > 50);
});
