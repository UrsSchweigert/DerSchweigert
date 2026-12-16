import test from 'node:test';
import assert from 'node:assert/strict';
import { createConceptTracker, CONCEPT_KINDS } from './concept-tracker.js';
import { t } from '../i18n.js';

test('the second miss in a row of one kind asks for an explanation', () => {
  const tracker = createConceptTracker();
  assert.equal(tracker.record('complement', false), null);
  assert.equal(tracker.record('complement', false), 'complement');
});

test('a hit in between, or another kind in between, does not break the right streak', () => {
  const tracker = createConceptTracker();
  tracker.record('complement', false);
  tracker.record('complement', true);
  assert.equal(tracker.record('complement', false), null, 'a hit restarts the count');
  tracker.record('supplement', false);
  assert.equal(tracker.record('complement', false), 'complement', 'other kinds in between do not matter');
});

test('each kind is explained once per level, and a new level starts again', () => {
  const tracker = createConceptTracker();
  tracker.record('triangle', false);
  assert.equal(tracker.record('triangle', false), 'triangle');
  tracker.record('triangle', false);
  assert.equal(tracker.record('triangle', false), null, 'not again in the same level');
  tracker.reset();
  tracker.record('triangle', false);
  assert.equal(tracker.record('triangle', false), 'triangle');
});

test('unknown kinds are ignored', () => {
  const tracker = createConceptTracker();
  tracker.record('add', false);
  assert.equal(tracker.record('add', false), null);
});

test('every kind has a title and an explanation in both languages', () => {
  for (const kind of CONCEPT_KINDS) {
    for (const part of ['t', 'b']) {
      const key = `c3.hint.${kind}.${part}`;
      assert.notEqual(t(key), key, `${key} is missing`);
    }
  }
});

test('a clockwise cut is asked as a negative angle, in degrees and in radians', async () => {
  const { generateGameProblem3 } = await import('./problem.js');
  const deg = generateGameProblem3(15, 3, { kinds: ['clockwise'], radians: false });
  assert.match(deg.question, /^Cut −\d+°$/);
  assert.match(deg.label, /^−\d+°$/);
  assert.equal(deg.target, -deg.given);
  for (let seed = 1; seed < 400; seed++) {
    const p = generateGameProblem3(15, seed, { kinds: ['clockwise'] });
    if (p.radians && p.kind === 'clockwise') { assert.match(p.question, /^Cut −/); return; }
  }
  assert.fail('no radian clockwise question found');
});

test('main.js names the right answer on a missed cut and wires the explanation', async () => {
  const { readFile } = await import('node:fs/promises');
  const main = await readFile(new URL('../main.js', import.meta.url), 'utf8');
  const pad = await readFile(new URL('./angle-pad.js', import.meta.url), 'utf8');
  assert.match(main, /answerText: t\('angle\.pad\.answer'/);
  assert.match(pad, /kind === 'miss' \? problem\.answerText/);
  assert.match(main, /conceptTracker\.record\(problem\.kind, false\)/);
  assert.match(main, /conceptTracker\.record\(activeFiend\.problem\.kind, true\)/);
  assert.match(main, /conceptTracker\.reset\(\)/);
});
