import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TOTAL_LEVELS_3, IMPLEMENTED_LEVELS_3, OPTION_COUNT_3, ACTS_3, MIN_OPTION_GAP, ANGLE_CLASSES,
  actForLevel3, toleranceForLevel3, isBossRoundLevel3, bossRoundKinds3, levelKinds3, angleClass,
  pickAngleOptions, generateProblem3, cutPool3, PAD_KINDS_3,
} from './levels.js';
import { lcg } from '../levels.js';
import { generateGameProblem3 } from './problem.js';

const gap = (a, b) => { const d = Math.abs(a - b) % 360; return Math.min(d, 360 - d); };

test('30 levels resolve to six acts of five', () => {
  assert.equal(TOTAL_LEVELS_3, 30);
  assert.equal(ACTS_3.length, 6);
  for (let level = 1; level <= TOTAL_LEVELS_3; level++) {
    assert.equal(actForLevel3(level).act, Math.ceil(level / 5), `level ${level}`);
  }
  assert.throws(() => actForLevel3(0), RangeError);
  assert.throws(() => actForLevel3(31), RangeError);
});

test('tolerance never widens as the ladder climbs', () => {
  let previous = Infinity;
  for (let level = 1; level <= TOTAL_LEVELS_3; level++) {
    const tol = toleranceForLevel3(level);
    assert.ok(tol <= previous, `level ${level}`);
    previous = tol;
  }
  assert.equal(toleranceForLevel3(1), 20);
  assert.equal(toleranceForLevel3(30), 8);
});

test('angle classes', () => {
  assert.deepEqual([45, 90, 135, 180, 270].map(angleClass), ['acute', 'right', 'obtuse', 'straight', 'reflex']);
});

test('levels outside the campaign are refused, not guessed', () => {
  assert.equal(IMPLEMENTED_LEVELS_3, 30);
  assert.throws(() => generateProblem3(31, 1), RangeError);
  assert.throws(() => generateProblem3(0, 1), RangeError);
  assert.throws(() => levelKinds3(31), RangeError);
});

test('questions are deterministic for a seed', () => {
  for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
    assert.deepEqual(generateProblem3(level, 42), generateProblem3(level, 42));
  }
});

test('over 10,000 seeds per level: one correct option, distinct options, legal values', () => {
  for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
    const tol = toleranceForLevel3(level);
    const kinds = new Set();
    for (let seed = 1; seed <= 10000; seed++) {
      const p = generateProblem3(level, seed);
      kinds.add(p.kind);
      assert.equal(p.displayMode, p.kind === 'side' || p.kind === 'ratio' ? 'triangle' : p.kind === 'compare' ? 'text' : 'angle');
      assert.equal(p.tol, tol);
      // A side question has three words to choose from; everything else has four options.
      const count = p.kind === 'side' ? 3 : p.kind === 'compare' ? 2 : OPTION_COUNT_3;
      assert.equal(p.options.length, count, `level ${level} seed ${seed}`);
      assert.equal(new Set(p.options).size, count);
      assert.equal(p.options.filter(o => o === p.answer).length, 1);
      assert.ok(levelKinds3(level).includes(p.kind));
      if (p.kind === 'side') {
        assert.deepEqual([...p.options].sort(), ['adjacent', 'hypotenuse', 'opposite']);
        assert.equal(p.inputMode, 'multiple-choice');
        continue;
      }
      if (p.kind === 'compare') {
        assert.equal(p.inputMode, 'multiple-choice');
        continue;
      }
      if (p.kind === 'name') {
        assert.ok(ANGLE_CLASSES.includes(p.answer));
        assert.ok(p.options.every(o => ANGLE_CLASSES.includes(o)));
        assert.equal(p.answer, angleClass(p.target));
        assert.equal(p.inputMode, 'multiple-choice');
        continue;
      }
      if (['ratio', 'special', 'solve', 'circle', 'quadrant'].includes(p.kind)) {
        assert.equal(p.inputMode, 'multiple-choice');
        assert.match(p.answer, /^-?(\d+(\/\d+)?|(\d*)√\d+(\/\d+)?)$/, p.answer);
        continue;
      }
      assert.equal(p.answer, String(p.target));
      assert.equal(p.inputMode, PAD_KINDS_3.includes(p.kind) ? 'swipe' : 'multiple-choice');
      if (p.kind === 'construct') assert.ok(cutPool3(level).includes(p.target), `${p.target} is in level ${level}'s pool`);
      else if (p.kind === 'inverse') assert.ok([30, 37, 45, 53, 60].includes(p.target));
      else if (p.kind === 'locate') assert.ok(p.target % 15 === 0 && p.target > 0 && p.target < 360);
      else if (PAD_KINDS_3.includes(p.kind)) assert.ok(Number.isInteger(p.target) && p.target % (level === 2 ? 15 : 10) === 0, `${p.kind} ${p.target}`);
      else assert.ok(p.target > 0 && p.target <= 180 && p.target % (level <= 5 ? 45 : 10) === 0, `${p.target}`);
      assert.ok(p.base >= 0 && p.base < 360 && p.base % 15 === 0);
      if (level < 3) assert.equal(p.base, 0, 'levels 1 and 2 keep the base arm at 0');
      const sizes = p.options.map(Number);
      for (const s of sizes) if (s !== p.target) assert.ok(gap(s, p.target) > 2 * tol, `${s} vs ${p.target} at ±${tol}`);
      for (let i = 0; i < sizes.length; i++) for (let j = i + 1; j < sizes.length; j++) {
        assert.ok(gap(sizes[i], sizes[j]) >= MIN_OPTION_GAP, `${sizes[i]} ${sizes[j]}`);
      }
    }
    assert.deepEqual([...kinds].sort(), levelKinds3(level).sort(), `level ${level} draws every kind in its mix`);
  }
});

test('the base arm rotates through many directions from level 3, and name questions turn too', () => {
  for (const level of [3, 5, 8]) {
    const bases = new Set();
    for (let seed = 1; seed <= 500; seed++) bases.add(generateProblem3(level, seed).base);
    assert.ok(bases.size > 12, `level ${level}`);
  }
  const named = new Set();
  for (let seed = 1; seed <= 500; seed++) {
    const p = generateProblem3(3, seed, { kinds: ['name'] });
    assert.equal(p.kind, 'name');
    named.add(p.base);
  }
  assert.ok(named.size > 12, 'name questions at level 3 are drawn from turned base arms');
  for (const level of [1, 2]) for (let seed = 1; seed <= 100; seed++) assert.equal(generateProblem3(level, seed).base, 0);
});

test('level 2 plays differently from level 1: it adds partners with friendly sizes', () => {
  assert.deepEqual(levelKinds3(1).sort(), ['construct', 'name']);
  assert.deepEqual(levelKinds3(2).sort(), ['complement', 'construct', 'name', 'supplement']);
  const givens = { complement: new Set(), supplement: new Set() };
  for (let seed = 1; seed <= 2000; seed++) {
    const p = generateProblem3(2, seed, { kinds: ['complement', 'supplement'] });
    givens[p.kind].add(p.given);
  }
  assert.deepEqual([...givens.complement].sort((a, b) => a - b), [30, 45, 60]);
  assert.deepEqual([...givens.supplement].sort((a, b) => a - b), [45, 90, 135]);
});

test('boss rounds sit on level 10 and cycle through ordinary then newest kinds', () => {
  assert.equal(isBossRoundLevel3(10), true);
  assert.equal(isBossRoundLevel3(9), false);
  const kinds = bossRoundKinds3(10);
  assert.equal(kinds.length, 3);
  for (const k of kinds) {
    for (let seed = 1; seed <= 200; seed++) {
      const p = generateProblem3(10, seed, k);
      if (k.kinds) assert.ok(k.kinds.includes(p.kind));
    }
  }
  assert.throws(() => bossRoundKinds3(9), RangeError);
  assert.equal(bossRoundKinds3(30).length, 3);
});

test('pickAngleOptions refuses to invent options it cannot space', () => {
  assert.throws(() => pickAngleOptions(90, [90, 100], 20, lcg(1)), /Not enough/);
  const ok = pickAngleOptions(90, [0, 45, 135, 180], 20, lcg(1));
  assert.equal(ok.length, 3);
  assert.ok(ok.every(o => gap(o, 90) > 40));
});

test('cut pools climb: right angles, then 45s, then negatives, then multiples of 10 that reach further', () => {
  assert.deepEqual(cutPool3(1), [0, 90, 180, 270, 360]);
  assert.deepEqual(cutPool3(2), [0, 90, 180, 270, 360], 'level 2 draws the same angles as 1 (the mix shifts to drawing)');
  assert.deepEqual(cutPool3(3), [0, 45, 90, 135, 180, 225, 270, 315, 360], 'level 3 brings in every 45, all positive');
  assert.ok([-90, -180, -270].every(v => cutPool3(4).includes(v)) && cutPool3(3).every(v => v >= 0));
  assert.deepEqual(cutPool3(5), [-360, -315, -270, -225, -180, -135, -90, -45, 0, 45, 90, 135, 180, 225, 270, 315, 360]);
  for (let level = 6; level <= 10; level++) {
    const pool = cutPool3(level);
    const reach = 50 * (level - 5);
    assert.ok(pool.every(v => v % 10 === 0 && v !== 0 && Math.abs(v) <= reach), `level ${level}`);
    assert.ok(pool.includes(reach) && pool.includes(-reach), `level ${level} reaches +-${reach}`);
  }
});

test('act 3: reflex cuts, partners and clockwise cuts are consistent with what the pad judges', () => {
  const norm = a => ((a % 360) + 360) % 360;
  const seen = new Set();
  for (let level = 11; level <= 15; level++) {
    for (let seed = 1; seed <= 2000; seed++) {
      const p = generateProblem3(level, seed, { kinds: PAD_KINDS_3 });
      seen.add(`${level}:${p.kind}`);
      assert.equal(p.inputMode, 'swipe');
      assert.equal(p.answer, String(p.target));
      if (p.kind === 'construct') assert.ok(p.target > 180 && p.target < 360, `reflex: ${p.target}`);
      if (p.kind === 'complement') {
        assert.ok(p.given >= 10 && p.given <= 80 && p.target === 90 - p.given);
        // the wall and the cut make a right angle: wall -> base is `given`, base -> cut is the target
        assert.equal(norm(p.base - p.wall), p.given);
        assert.equal(norm(p.base + p.target - p.wall), 90);
      }
      if (p.kind === 'supplement') {
        assert.ok(p.given >= 10 && p.given <= 170 && p.target === 180 - p.given);
        assert.equal(norm(p.base + p.target - p.wall), 180);
      }
      if (p.kind === 'clockwise') assert.ok(p.target === -p.given && p.given >= 10 && p.given <= 180 && p.wall === undefined);
      if (level >= 12) assert.ok(p.base % 15 === 0);
    }
  }
  for (const key of ['11:construct', '12:construct', '13:complement', '14:supplement', '15:construct', '15:complement', '15:supplement', '15:clockwise']) {
    assert.ok(seen.has(key), `${key} appears`);
  }
  for (const level of [11, 12]) assert.ok(![...seen].some(k => k.startsWith(`${level}:`) && !k.endsWith(':construct')));
});

test('act 3 asks in plain English in the bubble', () => {
  for (let seed = 1; seed < 400; seed++) {
    const c = generateGameProblem3(13, seed, { kinds: PAD_KINDS_3, radians: false });
    assert.equal(c.question, `Complement of ${c.given}°`);
    const s = generateGameProblem3(14, seed, { kinds: PAD_KINDS_3, radians: false });
    assert.equal(s.question, `Supplement of ${s.given}°`);
  }
  const cw = generateGameProblem3(15, 3, { kinds: ['clockwise'], radians: false });
  assert.match(cw.question, /^Cut −\d+°$/, 'a clockwise cut is asked as a negative angle');
});

test('act 4 (16-18): triangle questions have the right answers and show their givens, not the answer', () => {
  const seen = new Set();
  for (let level = 16; level <= 18; level++) {
    for (let seed = 1; seed <= 2000; seed++) {
      const p = generateProblem3(level, seed, { kinds: PAD_KINDS_3 });
      seen.add(`${level}:${p.kind}`);
      assert.equal(p.inputMode, 'swipe');
      assert.equal(p.answer, String(p.target));
      assert.equal(p.label, p.given.map(g => `${g}°`).join(' '));
      assert.ok(p.target >= 20 && p.target <= 170 && p.target % 10 === 0, `${p.kind} ${p.target}`);
      if (p.kind === 'triangle') {
        const [a, b] = p.given;
        assert.equal(a + b + p.target, 180, 'the three angles of a triangle add to 180');
      }
      if (p.kind === 'isosceles') {
        const [apex] = p.given;
        assert.equal(apex + 2 * p.target, 180, 'apex and two equal base angles add to 180');
      }
      if (p.kind === 'exterior') {
        const [a, b] = p.given;
        assert.equal(a + b, p.target, 'the exterior angle is the sum of the two far inner angles');
      }
    }
  }
  assert.deepEqual([...seen].sort(), ['16:triangle', '17:isosceles', '18:exterior']);
  assert.match(generateGameProblem3(16, 5).question, /^Third of \d+° and \d+°$/);
  assert.match(generateGameProblem3(17, 5).question, /^Base angle for apex \d+°$/);
  assert.match(generateGameProblem3(18, 5).question, /^Outside of \d+° and \d+°$/);
});

test('campaigns II and III score a hit by their own level, not the art ladder', async () => {
  // Angles plays on art levels 31-60, whose fiend classes are worth up to 50 x classId;
  // scoring from those paid ~1,500 a hit on level 1. main.js must price a hit by the
  // campaign's own level (scoreClassId) and leave Campaign I (no artLevel) untouched.
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
  assert.match(src, /fiend\.scoreClassId = cfg\.artLevel != null && !cfg\.basicsSetId\s*\?\s*sampleFiendClassId\(cfg\.level, spawnIndex\)\s*:\s*fiend\.fiendClassId/);
  assert.match(src, /getFiendClass\(activeFiend\.scoreClassId \?\? activeFiend\.fiendClassId\)\.scoreValue/);
  const { getFiendClass, sampleFiendClassId } = await import('../difficulty-classes.js');
  let sum = 0;
  for (let i = 0; i < 26; i++) sum += getFiendClass(sampleFiendClassId(1, i)).scoreValue;
  assert.equal(sum / 26, 50, 'level 1 pays the first class only');
});

test('Campaign III questions are German in German, and every character is drawable', async () => {
  const { setLocale } = await import('../i18n.js');
  const { pixelGlyphs } = await import('../renderer.js');
  const { generateGameProblem3: gen } = await import('./problem.js');
  const missing = [];
  const texts = new Set();
  try {
    setLocale('de', { persist: false });
    for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
      for (let seed = 1; seed <= 60; seed++) {
        const p = gen(level, seed * 7919 + 13);
        for (const text of [p.question, p.revealText]) {
          texts.add(text);
          for (const g of pixelGlyphs(text, true)) if (!g.known && g.ch !== ' ') missing.push(`${g.ch} in "${text}"`);
        }
      }
    }
    assert.deepEqual([...new Set(missing)], []);
    const all = [...texts].join('\n');
    assert.match(all, /Schneide \d+°/);
    assert.doesNotMatch(all, /\bCut\b|Complement|Supplement|What kind|Which is bigger|Gold side|How wide|Reference of|Quadrant of|Base angle|Third of|Outside of|\bis\b.*quadrant/);
  } finally {
    setLocale('en', { persist: false });
  }
});
