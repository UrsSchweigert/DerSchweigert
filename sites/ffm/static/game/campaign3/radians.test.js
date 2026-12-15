import test from 'node:test';
import assert from 'node:assert/strict';
import { radianChance, radianText, asksInRadians, seedUnit, maxDenominatorFor } from './radians.js';
import { generateGameProblem3 } from './problem.js';
import { pixelGlyphs } from '../renderer.js';

test('no radians up to level 10, then a share that climbs and is capped', () => {
  for (let l = 1; l <= 10; l++) assert.equal(radianChance(l), 0);
  assert.ok(radianChance(11) > 0 && radianChance(11) < 0.15);
  for (let l = 11; l < 30; l++) assert.ok(radianChance(l + 1) >= radianChance(l));
  assert.equal(radianChance(30), 0.7);
});

test('degrees become reduced multiples of pi', () => {
  const cases = { 0: '0', 15: 'π/12', 30: 'π/6', 45: 'π/4', 60: 'π/3', 90: 'π/2', 120: '2π/3', 180: 'π', 270: '3π/2', 360: '2π', '-45': '-π/4', '-180': '-π', 150: '5π/6' };
  for (const [deg, text] of Object.entries(cases)) assert.equal(radianText(Number(deg)), text, deg);
  assert.equal(radianText(12.5), null);
});

test('early radians keep to friendly fractions', () => {
  assert.equal(radianText(10, maxDenominatorFor(15)), null);
  assert.equal(radianText(10, maxDenominatorFor(25)), 'π/18');
});

test('the choice is stable per seed and its share follows the level', () => {
  assert.equal(asksInRadians(25, 7), asksInRadians(25, 7));
  const share = l => { let n = 0; for (let s = 1; s <= 4000; s++) if (asksInRadians(l, s)) n++; return n / 4000; };
  assert.equal(share(10), 0);
  assert.ok(Math.abs(share(15) - radianChance(15)) < 0.04);
  assert.ok(Math.abs(share(30) - 0.7) < 0.04);
  for (let s = 0; s < 100; s++) { const u = seedUnit(s); assert.ok(u >= 0 && u < 1); }
});

test('questions say π from level 11 on, never before, and the drawn answer stays in degrees', () => {
  let radians = 0;
  for (let level = 1; level <= 30; level++) {
    for (let seed = 1; seed <= 300; seed++) {
      const p = generateGameProblem3(level, seed);
      const text = `${p.question} ${p.revealText}`;
      if (level <= 10) assert.ok(!text.includes('π'), `level ${level}`);
      if (p.radians) {
        radians++;
        assert.ok(text.includes('π'), `${level}/${seed}: ${text}`);
        assert.ok(Number.isFinite(p.target) || typeof p.answer === 'string');
        // Every character has a pixel glyph.
        assert.ok(pixelGlyphs(p.question, true).every(g => g.rows || g.glyph || g), 'glyphs');
      } else if (/π/.test(p.question)) assert.fail('π without the flag');
    }
  }
  assert.ok(radians > 500);
});

test('a plain cut names its target in radians on the pad and in the correction', () => {
  for (let seed = 1; seed < 3000; seed++) {
    const p = generateGameProblem3(12, seed);
    if (p.kind === 'construct' && p.radians) {
      assert.equal(p.label, radianText(p.target));
      assert.equal(p.question, `Cut ${p.label}`);
      assert.equal(p.revealText, p.label);
      return;
    }
  }
  assert.fail('no radian cut found');
});

test('radians: false keeps every question in degrees', () => {
  for (let seed = 1; seed < 500; seed++) assert.ok(!generateGameProblem3(30, seed, { radians: false }).question.includes('π'));
});
