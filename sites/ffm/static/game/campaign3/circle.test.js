// Act 6 (levels 26-30): quadrants, exact values round the circle, reference angles, locating an angle.
import test from 'node:test';
import assert from 'node:assert/strict';
import { generateProblem3, levelKinds3, bossRoundKinds3 } from './levels.js';
import { generateGameProblem3 } from './problem.js';
import { parseVal } from '../campaign2/exact.js';

const num = key => { const v = parseVal(key); return (v.q.n / v.q.d) * Math.sqrt(v.r); };
const SEEDS = Array.from({ length: 500 }, (_, i) => i + 1);
const rad = d => (d * Math.PI) / 180;
const norm = a => ((a % 360) + 360) % 360;

test('act 6 kinds per level, and a boss that ends on the drawn questions', () => {
  assert.deepEqual(levelKinds3(26), ['quadrant']);
  assert.deepEqual(levelKinds3(27), ['circle']);
  assert.deepEqual(levelKinds3(28), ['reference']);
  assert.deepEqual(levelKinds3(29), ['locate']);
  assert.deepEqual(bossRoundKinds3(30).map(k => k.kinds), [['quadrant', 'circle', 'compare'], ['reference'], ['locate']]);
});

test('quadrant: never an axis, and the answer is the quadrant of the angle', () => {
  for (const seed of SEEDS) {
    const p = generateProblem3(26, seed);
    assert.notEqual(p.target % 90, 0);
    const n = norm(p.target);
    assert.equal(p.answer, String(Math.floor(n / 90) + 1));
    assert.deepEqual([...p.options].sort(), ['1', '2', '3', '4']);
  }
});

test('circle: the exact value, with the right sign for the quadrant', () => {
  for (const seed of SEEDS) {
    const p = generateGameProblem3(27, seed);
    const fn = p.question.split(' ')[0] === 'sin' ? Math.sin : Math.cos;
    assert.ok(Math.abs(num(p.answer) - fn(rad(p.target))) < 1e-9, `${p.question} ${p.answer}`);
  }
});

test('reference: the acute angle to the x axis, drawn, and the question does not give the answer away', () => {
  for (const seed of SEEDS) {
    const p = generateGameProblem3(28, seed, { radians: false });
    const given = Number(/(\d+)°/.exec(p.question)[1]);
    const n = norm(given);
    const ref = Math.min(n % 180, 180 - (n % 180));
    assert.equal(Number(p.answer), ref);
    assert.equal(p.inputMode, 'swipe');
    assert.notEqual(p.label, `${ref}°`);
  }
});

test('locate: the drawn angle has the stated sin or cos and lies in the stated quadrant', () => {
  for (const seed of SEEDS) {
    const p = generateGameProblem3(29, seed);
    const m = /^(sin|cos) is (\S+) in quadrant (\d)$/.exec(p.question);
    assert.ok(m, p.question);
    const fn = m[1] === 'sin' ? Math.sin : Math.cos;
    assert.ok(Math.abs(fn(rad(p.target)) - num(m[2])) < 1e-9, p.question);
    assert.equal(Math.floor(norm(p.target) / 90) + 1, Number(m[3]));
    assert.equal(p.inputMode, 'swipe');
  }
});
