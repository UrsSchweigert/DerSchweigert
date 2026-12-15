import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getCampaign3LevelConfig, timerScale3, WAVE_SIZE_3, ABILITY_LEVEL_3 } from './config.js';
import { generateGameProblem3 } from './problem.js';
import { IMPLEMENTED_LEVELS_3, TOTAL_LEVELS_3 } from './levels.js';
import { PIXEL_FONT, pixelGlyphs } from '../renderer.js';
import { createCampaignProgress } from '../campaigns/progress.js';

const SEEDS = Array.from({ length: 200 }, (_, i) => i * 7919 + 13);

test('every level has a config shaped like the other campaigns, on scenes 31-60', () => {
  for (let level = 1; level <= TOTAL_LEVELS_3; level++) {
    const cfg = getCampaign3LevelConfig(level);
    assert.equal(cfg.campaign, 3);
    assert.equal(cfg.level, level);
    assert.equal(cfg.act, Math.ceil(level / 5));
    assert.equal(cfg.artLevel, 30 + level);
    assert.equal(cfg.waveSize, WAVE_SIZE_3);
    assert.equal(cfg.abilityLevel, ABILITY_LEVEL_3);
    assert.ok(cfg.chapter >= 1 && cfg.chapter <= 4);
  }
  assert.equal(timerScale3(1), 1.4);
  assert.equal(timerScale3(30), 2);
});

test('the degree sign has a glyph, and every bubble and reveal text is drawable', () => {
  assert.ok(PIXEL_FONT['°'].some(row => row.includes('1')));
  const missing = new Set();
  for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
    for (const seed of SEEDS) {
      const p = generateGameProblem3(level, seed);
      for (const text of [p.question, p.revealText]) {
        for (const g of pixelGlyphs(text)) if (!g.known && g.ch !== ' ') missing.add(`${g.ch} in "${text}"`);
      }
    }
  }
  assert.deepEqual([...missing], []);
});

test('the game problem keeps the question and its single correct answer key', () => {
  for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
    for (const seed of SEEDS.slice(0, 40)) {
      const p = generateGameProblem3(level, seed, { radians: false });
      assert.equal(p.campaign, 3);
      assert.equal(typeof p.answer, 'string');
      assert.equal(p.options.filter(o => o === p.answer).length, 1);
      if (p.kind === 'construct') assert.equal(p.question, `Cut ${p.target}°`);
    }
  }
});

test('Campaign 3 progress is its own record, apart from Campaign 2', () => {
  const store = new Map();
  const storage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const make = () => createCampaignProgress({ storage, playerId: 'p', total: TOTAL_LEVELS_3, keyPrefix: 'arithmoslayer:campaign3:', label: 'Campaign 3' });
  const progress = make();
  assert.deepEqual(progress.progress(), { cleared: [], nextLevel: 1, complete: false });
  progress.markCleared(1);
  progress.markCleared(2);
  assert.deepEqual(make().progress().cleared, [1, 2]);
  assert.equal(make().progress().nextLevel, 3);
  assert.throws(() => progress.markCleared(31), /Invalid Campaign 3 level/);
  assert.deepEqual([...store.keys()], ['arithmoslayer:campaign3:p']);
});

test('every spell from level 1, but the bonuses are earned level by level', async () => {
  const { readFile } = await import('node:fs/promises');
  const { bonusForLevel } = await import('../bonus-ladder.js');
  const { ABILITY_ROSTER } = await import('../cooldown-abilities.js');
  for (let level = 1; level <= TOTAL_LEVELS_3; level++) {
    const cfg = getCampaign3LevelConfig(level);
    assert.equal(cfg.abilityLevel, ABILITY_LEVEL_3);
    assert.ok(ABILITY_ROSTER.every(a => cfg.abilityLevel >= a.unlockLevel), 'all three spells are unlocked');
    assert.equal(cfg.bonusLevel, level, 'the bonuses follow the campaign level');
  }
  assert.equal(bonusForLevel(getCampaign3LevelConfig(1).bonusLevel), null, 'level 1 starts with no bonus');
  assert.ok(bonusForLevel(getCampaign3LevelConfig(2).bonusLevel), 'the first bonus arrives at level 2');
  // The level start must read the bonus level, never the spell-unlock level, for the readouts and the notice.
  const main = await readFile(new URL('../main.js', import.meta.url), 'utf8');
  assert.match(main, /const bonusLevel = cfg\.bonusLevel \?\? abilityLevel;/);
  assert.match(main, /bonusReadoutsForLevel\(bonusLevel\)/);
  assert.match(main, /\? bonusForLevel\(bonusLevel\)/);
  assert.doesNotMatch(main, /bonusReadoutsForLevel\(abilityLevel\)|\? bonusForLevel\(abilityLevel\)/);
});

test('the 50/30/20 fiend mix starts at the campaign\'s own first level, not the one before it', async () => {
  const { getFiendClassWeights } = await import('../difficulty-classes.js');
  const { getFiendWeights } = await import('../levels.js');
  const total = ws => ws.reduce((s, w) => s + w.weight, 0);
  for (const level of [1, 2, 3, 12, 30]) {
    const cfg = getCampaign3LevelConfig(level);
    const classes = getFiendClassWeights(cfg.artLevel, cfg.artFloor);
    assert.ok(classes.every(w => w.id >= 31), `level ${level} only fields campaign III classes`);
    assert.equal(classes[0].id, cfg.artLevel);
    assert.ok(Math.abs(total(classes) - 1) < 1e-9);
  }
  assert.deepEqual(getFiendClassWeights(31, 31), [{ id: 31, weight: 1 }]);
  assert.deepEqual(getFiendClassWeights(33, 31).map(w => w.weight.toFixed(2)), ['0.50', '0.30', '0.20']);
  assert.ok(getFiendWeights(31, 31).length === 1);
  // The default is unchanged for Campaigns I and II.
  assert.equal(getFiendClassWeights(31).length, 3);
});
