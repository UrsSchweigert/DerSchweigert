import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lcg } from '../levels.js';
import {
  norm360, toMathAngle, angularError, sweptAngle, clientToPad, strokeToRay, judgeCut,
  scaleTolerance, TOLERANCE_FLOOR,
} from './angle-geometry.js';

const V = { x: 100, y: 100 };

// A straight stroke from the vertex at a maths angle, in canvas space (y down), with seeded jitter.
function stroke(angle, { length = 100, samples = 12, jitter = 0, seed = 1, from = V } = {}) {
  const rng = lcg(seed);
  const noise = () => (jitter ? (rng.nextInt(0, 2000) / 1000 - 1) * jitter : 0);
  const rad = (angle * Math.PI) / 180;
  return Array.from({ length: samples }, (_, i) => {
    const t = (i / (samples - 1)) * length;
    return { x: from.x + Math.cos(rad) * t + noise(), y: from.y - Math.sin(rad) * t + noise() };
  });
}

test('angles wrap: 359° and 1° are 2° apart', () => {
  assert.equal(angularError(359, 1), 2);
  assert.equal(angularError(1, 359), 2);
  assert.equal(angularError(0, 180), 180);
  assert.equal(norm360(-90), 270);
  assert.equal(norm360(720 + 5), 5);
});

test('lines have period 180, rays period 360', () => {
  assert.equal(angularError(10, 190, 180), 0);
  assert.equal(angularError(10, 190, 360), 180);
  assert.equal(angularError(5, 175, 180), 10);
});

test('y is flipped exactly once: up on screen is 90° and left is 180°', () => {
  assert.equal(toMathAngle(1, 0), 0);
  assert.equal(toMathAngle(0, -1), 90);
  assert.equal(toMathAngle(-1, 0), 180);
  assert.equal(toMathAngle(0, 1), 270);
  assert.ok(Math.abs(toMathAngle(1, -1) - 45) < 1e-9);
});

test('swept angle is counter-clockwise from the base and reaches reflex angles', () => {
  assert.equal(sweptAngle(0, 90), 90);
  assert.equal(sweptAngle(90, 0), 270);
  assert.equal(sweptAngle(300, 20), 80);
  assert.equal(sweptAngle(45, 45), 0);
});

test('every compass angle comes back from a clean stroke within half a degree', () => {
  for (let a = 0; a < 360; a += 5) {
    const r = strokeToRay(stroke(a), { vertex: V });
    assert.ok(r.ok, `${a}`);
    assert.ok(angularError(r.angle, a) < 0.5, `${a} -> ${r.angle}`);
  }
});

test('a stroke is oriented from its first sample to its last', () => {
  const out = strokeToRay(stroke(30), { vertex: V });
  const back = strokeToRay([...stroke(30)].reverse(), { vertex: { x: 100 + Math.cos(Math.PI / 6) * 100, y: 100 - 50 } });
  assert.ok(angularError(out.angle, 30) < 0.5);
  assert.ok(angularError(back.angle, 210) < 0.5);
});

test('jitter of ±3 px over a 150 px stroke is judged like the clean stroke', () => {
  let flips = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const target = 15 * (seed % 24);
    const clean = judgeCut({ target, stroke: strokeToRay(stroke(target, { length: 150 })), tol: 12 });
    const noisy = judgeCut({ target, stroke: strokeToRay(stroke(target, { length: 150, jitter: 3, seed }), { minStraightness: 0.8 }), tol: 12 });
    assert.ok(clean.hit && clean.clean);
    assert.ok(noisy.hit, `seed ${seed}: error ${noisy.error}`);
    if (noisy.clean !== clean.clean) flips++;
  }
  assert.ok(flips < 30, `too many clean/not-clean flips: ${flips}`);
});

test('short, curved and far-from-vertex strokes are rejected with a reason', () => {
  assert.deepEqual(strokeToRay([]), { ok: false, reason: 'short' });
  assert.deepEqual(strokeToRay(stroke(40, { length: 20 }), { vertex: V }), { ok: false, reason: 'short' });
  const arc = Array.from({ length: 20 }, (_, i) => ({ x: 100 + 80 * Math.sin(i / 6), y: 100 - 80 * (1 - Math.cos(i / 6)) }));
  assert.equal(strokeToRay(arc, { vertex: V }).reason, 'curved');
  assert.equal(strokeToRay(stroke(40, { from: { x: 300, y: 300 } }), { vertex: V }).reason, 'far-from-vertex');
  assert.ok(strokeToRay(stroke(40, { from: { x: 300, y: 300 } })).ok, 'no vertex given: start is not checked');
});

test('judgeCut measures from the base arm, including reflex targets', () => {
  const r = strokeToRay(stroke(250), { vertex: V });
  const cut = judgeCut({ target: 200, base: 50, stroke: r, tol: 10 });
  assert.ok(cut.hit && cut.clean);
  assert.ok(Math.abs(cut.measured - 200) < 0.5);
  const miss = judgeCut({ target: 90, base: 0, stroke: strokeToRay(stroke(120)), tol: 20 });
  assert.equal(miss.hit, false);
  assert.ok(Math.abs(miss.error - 30) < 0.5);
});

test('clean means within a third of the tolerance, a hit within all of it', () => {
  const at = deg => strokeToRay(stroke(deg));
  assert.deepEqual(['hit', 'clean'].map(k => judgeCut({ target: 90, stroke: at(95), tol: 15 })[k]), [true, true]);
  assert.deepEqual(['hit', 'clean'].map(k => judgeCut({ target: 90, stroke: at(100), tol: 15 })[k]), [true, false]);
  assert.deepEqual(['hit', 'clean'].map(k => judgeCut({ target: 90, stroke: at(110), tol: 15 })[k]), [false, false]);
});

test('line mode ignores which way the child swiped', () => {
  const forward = judgeCut({ target: 30, stroke: strokeToRay(stroke(30)), tol: 10, mode: 'line' });
  const reverse = judgeCut({ target: 30, stroke: strokeToRay(stroke(210)), tol: 10, mode: 'line' });
  assert.ok(forward.hit && reverse.hit);
  assert.equal(judgeCut({ target: 30, stroke: strokeToRay(stroke(210)), tol: 10, mode: 'ray' }).hit, false);
});

test('judgeCut refuses a rejected stroke and a non-positive tolerance', () => {
  assert.throws(() => judgeCut({ target: 10, stroke: { ok: false, reason: 'short' }, tol: 5 }), TypeError);
  assert.throws(() => judgeCut({ target: 10, stroke: strokeToRay(stroke(10)), tol: 0 }), RangeError);
});

test('the pad scales X and Y separately, so a stretched pad never skews an angle', () => {
  const rect = { left: 10, top: 20, width: 200, height: 100 };
  assert.deepEqual(clientToPad(110, 70, rect, 100), { x: 50, y: 50 });
  assert.deepEqual(clientToPad(10, 20, rect, 100), { x: 0, y: 0 });
  assert.throws(() => clientToPad(0, 0, { left: 0, top: 0, width: 0, height: 10 }), RangeError);
});

test('difficulty scales the tolerance and the jitter floor holds', () => {
  assert.equal(scaleTolerance(20, 'easy'), 30);
  assert.equal(scaleTolerance(20, 'medium'), 20);
  assert.equal(scaleTolerance(20, 'hard'), 12);
  assert.equal(scaleTolerance(8, 'hard'), TOLERANCE_FLOOR);
  assert.equal(scaleTolerance(12), 12);
  assert.throws(() => scaleTolerance(10, 'insane'), RangeError);
});
