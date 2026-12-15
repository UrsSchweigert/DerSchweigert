import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './index.js';
import { registerCampaign, campaignEntry, campaignIdOf, enabledCampaignIds, isClientSide,
  totalLevelsOf, usesExactAnswers, abilityLevelOf } from './registry.js';
import { anglesEnabled, trigEnabled, ANGLES_ENABLED, TRIG_ENABLED } from './flags.js';
import { createCampaignSelection } from '../campaign2/selection.js';
import { TOTAL_LEVELS } from '../levels.js';
import { TOTAL_LEVELS_2 } from '../campaign2/campaign2-levels.js';

test('Campaign I and II are described as before the registry existed', () => {
  assert.deepEqual(enabledCampaignIds(), [1, 2]);
  assert.equal(totalLevelsOf(1), TOTAL_LEVELS);
  assert.equal(totalLevelsOf({ campaign: 2 }), TOTAL_LEVELS_2);
  assert.equal(isClientSide(1), false);
  assert.equal(isClientSide({ campaign: 2 }), true);
  assert.equal(usesExactAnswers({ campaign: 2 }), true);
  assert.equal(usesExactAnswers({}), false);
  assert.equal(abilityLevelOf(2), 60);
  assert.equal(abilityLevelOf(1), null);
});

test('anything unknown falls back to Campaign I', () => {
  for (const bad of [undefined, null, 0, 99, '2', NaN, {}, { campaign: 'x' }]) {
    assert.equal(campaignIdOf(bad), 1, String(bad));
  }
  assert.equal(campaignEntry(99).id, 1);
});

test('registration rejects bad or duplicate entries', () => {
  assert.throws(() => registerCampaign({ id: 0, totalLevels: 5 }), RangeError);
  assert.throws(() => registerCampaign({ id: 7 }), RangeError);
  assert.throws(() => registerCampaign({ id: 2, totalLevels: 5 }), /already registered/);
});

test('a flagged campaign is only offered when its flag is open', () => {
  registerCampaign({ id: 90, totalLevels: 3, flag: ({ force }) => force === true });
  assert.ok(!enabledCampaignIds().includes(90));
  assert.ok(enabledCampaignIds({ force: true }).includes(90));
});

test('Angles and Trigonometry stay off for players and open with their query', () => {
  assert.equal(ANGLES_ENABLED, false, 'release flag must stay false until the campaign ships');
  assert.equal(TRIG_ENABLED, false, 'release flag must stay false until the campaign ships');
  assert.equal(anglesEnabled({ search: '' }), false);
  assert.equal(anglesEnabled({ search: '?angles=1' }), true);
  assert.equal(anglesEnabled({ search: '?angles=0' }), false);
  assert.equal(anglesEnabled({ search: '?trig=1' }), false);
  assert.equal(trigEnabled({ search: '?trig=1' }), true);
  assert.equal(trigEnabled({ search: '?angles=1' }), false);
  assert.equal(trigEnabled({ force: true }), true);
});

test('a stored choice of an unreleased campaign reads as Campaign I', () => {
  const store = new Map();
  const storage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k) };
  const open = createCampaignSelection({ storage, playerId: 'a', allowed: [1, 2, 3] });
  open.set(3);
  assert.equal(open.get(), 3);
  const closed = createCampaignSelection({ storage, playerId: 'a', allowed: [1, 2] });
  assert.equal(closed.get(), 1, 'flag closed again: the player is not stranded');
  closed.set(3);
  assert.equal(createCampaignSelection({ storage, playerId: 'a', allowed: [1, 2, 3] }).get(), 3, 'a refused set writes nothing');
  closed.set(1);
  assert.equal(open.get(), 1);
});

test('main.js no longer branches on the campaign number for rules the registry owns', () => {
  const main = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
  assert.doesNotMatch(main, /cfg\.campaign === 2 \? (bossRoundKinds2|getSkillIntro2|isBossRoundLevel2)/);
  assert.doesNotMatch(main, /state\.campaign === 2 \? TOTAL_LEVELS_2/);
});
