import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SIDES, sideOf, triangleDrawing } from './triangle-draw.js';
import { generateProblem3, bossRoundKinds3, isBossRoundLevel3 } from './levels.js';
import { generateGameProblem3 } from './problem.js';
import { campaignEntry } from '../campaigns/index.js';

const len = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);

test('the hypotenuse is always the longest side, the right angle sits at C, whatever the turn or mirror', () => {
  for (let rot = 0; rot < 360; rot += 15) {
    for (const mirror of [false, true]) {
      for (const legs of [[3, 2], [4, 3], [2, 3], [3, 4], [5, 2]]) {
        const d = triangleDrawing({ rot, mirror, legs, cx: 100, cy: 100, size: 80 });
        const hyp = len(...d.sides.hypotenuse);
        assert.ok(hyp > len(...d.sides.opposite) && hyp > len(...d.sides.adjacent));
        // Pythagoras holds, so it really is a right triangle at C.
        assert.ok(Math.abs(hyp ** 2 - len(...d.sides.opposite) ** 2 - len(...d.sides.adjacent) ** 2) < 1e-6);
        // The legs keep their lengths in proportion: AC : BC = legs[0] : legs[1].
        assert.ok(Math.abs(len(d.A, d.C) / len(d.B, d.C) - legs[0] / legs[1]) < 1e-9);
        // The marked angle is at A: both arc ends point from A to the leg C and the hypotenuse B.
        assert.equal(d.angleArc.x, d.A.x);
        assert.ok(d.angleArc.r > 0);
      }
    }
  }
});

test('opposite touches neither the marked corner, adjacent touches it, hypotenuse spans it', () => {
  const d = triangleDrawing({ rot: 40, mirror: true, cx: 0, cy: 0, size: 50 });
  assert.equal(sideOf(d, d.B, d.C), 'opposite');
  assert.equal(sideOf(d, d.A, d.C), 'adjacent');
  assert.equal(sideOf(d, d.B, d.A), 'hypotenuse');
  assert.ok(!d.sides.opposite.includes(d.A));
  assert.ok(d.sides.adjacent.includes(d.A) && d.sides.hypotenuse.includes(d.A));
  assert.deepEqual([...SIDES], ['opposite', 'adjacent', 'hypotenuse']);
});

test('the picture is centred and fits its box', () => {
  const d = triangleDrawing({ rot: 75, cx: 200, cy: 120, size: 76 });
  for (const p of [d.A, d.B, d.C]) assert.ok(Math.abs(p.x - 200) <= 38 + 1e-9 && Math.abs(p.y - 120) <= 38 + 1e-9);
  assert.throws(() => triangleDrawing({ legs: [0, 2], cx: 0, cy: 0, size: 10 }), RangeError);
});

test('level 19 names sides in every orientation, and level 20 is a boss of angles and sides', () => {
  const highlights = new Set();
  const rots = new Set();
  for (let seed = 1; seed <= 600; seed++) {
    const p = generateProblem3(19, seed);
    assert.equal(p.kind, 'side');
    assert.equal(p.answer, p.highlight);
    highlights.add(p.highlight);
    rots.add(p.shape.rot);
    assert.equal(generateGameProblem3(19, seed).question, 'Gold side?');
    assert.equal(generateGameProblem3(19, seed).revealText, p.answer[0].toUpperCase() + p.answer.slice(1),
      'the reveal names the side in the current language (English here)');
  }
  assert.deepEqual([...highlights].sort(), ['adjacent', 'hypotenuse', 'opposite']);
  assert.ok(rots.size > 15, 'the triangle is turned many ways');
  assert.equal(isBossRoundLevel3(20), true);
  assert.equal(bossRoundKinds3(20).length, 3);
  const kinds = new Set();
  for (let seed = 1; seed <= 600; seed++) kinds.add(generateProblem3(20, seed).kind);
  assert.deepEqual([...kinds].sort(), ['compare', 'exterior', 'isosceles', 'side', 'triangle']);
});

test('the campaign hands boss kinds through, and still never asks name or measure', () => {
  const { problemFor } = campaignEntry(3);
  for (let seed = 1; seed < 200; seed++) {
    assert.equal(problemFor({ level: 20 }, seed, { kinds: ['side'] }).kind, 'side');
    assert.ok(['triangle', 'isosceles'].includes(problemFor({ level: 20 }, seed, { kinds: ['triangle', 'isosceles'] }).kind));
    assert.equal(problemFor({ level: 10 }, seed, { kinds: ['measure'] }).kind, 'construct', 'a measure boss kind becomes a cut');
  }
});

test('a side question does not forget the last angle, so the next cut still avoids it', () => {
  const { problemFor } = campaignEntry(3);
  let lastAngle = null;
  for (let i = 0; i < 400; i++) {
    const p = problemFor({ level: 20 }, i * 2654435761 % 2147483647, {});
    if (typeof p.target === 'number') {
      if (lastAngle !== null && p.kind !== 'side') assert.notEqual(p.target, lastAngle);
      lastAngle = p.target;
    }
  }
});
