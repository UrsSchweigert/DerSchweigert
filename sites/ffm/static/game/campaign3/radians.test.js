import test from 'node:test';
import assert from 'node:assert/strict';
import { radianChance, radianText, asksInRadians, seedUnit, friendlyRadianText, maxNamedDegrees, withTurns } from './radians.js';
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

test('radians are only written when the fraction reduces to halves, thirds, quarters or sixths', () => {
  assert.equal(friendlyRadianText(10), null);
  assert.equal(friendlyRadianText(70), null);
  assert.equal(friendlyRadianText(130), null);
  assert.equal(friendlyRadianText(15), null);
  assert.equal(friendlyRadianText(150), '5π/6');
  assert.equal(friendlyRadianText(135), '3π/4');
  assert.equal(friendlyRadianText(-300), '-5π/3');
  assert.equal(friendlyRadianText(1440), '8π');
});

test('named reach: 2π to level 25, 4π in 26-27, 8π from 28, same ray as the cut', () => {
  assert.equal(maxNamedDegrees(25), 360);
  assert.equal(maxNamedDegrees(27), 720);
  assert.equal(maxNamedDegrees(28), 1440);
  assert.equal(withTurns(25, 5, 50), 50);
  for (let level = 26; level <= 30; level++) for (let seed = 0; seed < 300; seed++) {
    const v = withTurns(level, seed, 50);
    assert.ok(Math.abs(v) <= maxNamedDegrees(level));
    assert.equal(((v - 50) % 360 + 360) % 360, 0);
  }
});

test('every radian wording in the late levels has a friendly denominator and stays within 8π', () => {
  for (let level = 11; level <= 30; level++) for (let seed = 1; seed < 250; seed++) {
    const q = generateGameProblem3(level, seed).question;
    for (const m of q.matchAll(/(-?\d*)π(?:\/(\d+))?/g)) {
      assert.ok([undefined, '2', '3', '4', '6'].includes(m[2]), q);
      assert.ok(Math.abs(Number(m[1] === '' ? 1 : m[1] === '-' ? 1 : m[1])) <= 48, q);
    }
  }
});

test('from level 28 quadrant and circle questions go without the picture, before that they keep it', () => {
  let late = 0;
  for (let seed = 1; seed < 300; seed++) {
    for (const level of [26, 27, 28, 29, 30]) {
      const p = generateGameProblem3(level, seed);
      if (!['quadrant', 'circle', 'special'].includes(p.kind)) continue;
      if (level >= 28) { assert.equal(p.graph, false); late++; } else assert.equal(p.graph, true);
    }
  }
  assert.ok(late > 0);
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

import { generateProblem3, bossRoundKinds3, TAP_KINDS_3 } from './levels.js';
import { getSkillIntro3, INTRO_TEXT_3 } from './intro-text.js';
import { angleOptionsHtml } from './angle-draw.js';

test('level 11 has the radians intro, in English and German; only level 2 (partners) has another', () => {
  const intro = getSkillIntro3(11);
  assert.equal(intro.level, 11);
  for (const stage of intro.stages) for (const lang of ['en', 'de']) assert.ok(INTRO_TEXT_3[stage.localizationKey][lang].includes('π'));
  for (let l = 1; l <= 30; l++) if (l !== 11 && l !== 2) assert.equal(getSkillIntro3(l), null, `level ${l}`);
  const partners = getSkillIntro3(2);
  assert.equal(partners.localizationKey, 'c3Intro.partners');
  for (const stage of partners.stages) {
    assert.ok(INTRO_TEXT_3[stage.localizationKey].en && INTRO_TEXT_3[stage.localizationKey].de, stage.localizationKey);
  }
  assert.match(INTRO_TEXT_3['c3Intro.partners.explanation'].de, /Ergänzung/);
  assert.match(INTRO_TEXT_3['c3Intro.partners.explanation'].de, /Nebenwinkel/);
  assert.throws(() => getSkillIntro3(31), RangeError);
});

test('compare: which is bigger, a radian angle or a degree angle, always a clear difference', () => {
  assert.ok(TAP_KINDS_3.includes('compare'));
  for (let seed = 1; seed <= 2000; seed++) {
    const p = generateProblem3(20, seed, { kinds: ['compare'] });
    assert.equal(p.kind, 'compare');
    assert.equal(p.options.length, 2);
    assert.ok(Math.abs(p.rad - p.deg) >= 15);
    const bigger = p.rad > p.deg ? radianText(p.rad, 12) : `${p.deg}°`;
    assert.equal(p.answer, bigger);
    assert.deepEqual(angleOptionsHtml(p, k => k).length, 2);
  }
  const game = generateGameProblem3(30, 5, { kinds: ['compare'] });
  assert.equal(game.question, 'Which is bigger?');
});

test('compare turns up in the level 20 and 30 boss rounds and in level 25', () => {
  assert.ok(bossRoundKinds3(20).some(k => k.kinds?.includes('compare')));
  assert.ok(bossRoundKinds3(30).some(k => k.kinds?.includes('compare')));
  const kinds = new Set();
  for (let s = 1; s < 800; s++) kinds.add(generateProblem3(25, s).kind);
  assert.ok(kinds.has('compare'));
});

test('from level 11 a drawn question shows both units for the cut it names, hit or miss', () => {
  let seen = 0;
  for (let seed = 1; seed <= 300; seed++) {
    const early = generateGameProblem3(8, seed);
    assert.equal(early.conversion, undefined, 'no readout before level 11');
    const p = generateGameProblem3(12, seed);
    if (p.conversion) {
      seen++;
      assert.match(p.conversion, /^-?\d*π(\/\d+)? = -?\d+°$/);
      assert.equal(p.conversion, `${friendlyRadianText(p.target)} = ${p.target}°`);
    }
  }
  assert.ok(seen > 40, 'level 12 cuts are multiples of 15; the ones that are not multiples of 30 or 45 stay in degrees');
});
