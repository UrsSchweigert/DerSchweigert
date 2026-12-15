import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import './index.js';
import { registerCampaign, campaignEntry, campaignIdOf, enabledCampaignIds, isClientSide,
  totalLevelsOf, usesExactAnswers, abilityLevelOf } from './registry.js';
import { anglesEnabled, trigEnabled, ANGLES_ENABLED, TRIG_ENABLED, ANGLES_IN_APP } from './flags.js';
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

test('the apps offer Angles for testing; the web does not', () => {
  const before = globalThis.document;
  try {
    globalThis.document = { documentElement: { dataset: { platform: 'app' } } };
    assert.equal(anglesEnabled({ search: '' }), ANGLES_IN_APP);
    assert.equal(trigEnabled({ search: '' }), false, 'Trigonometry is not part of this');
    globalThis.document = { documentElement: { dataset: { platform: 'web' } } };
    assert.equal(anglesEnabled({ search: '' }), false);
  } finally {
    if (before === undefined) delete globalThis.document; else globalThis.document = before;
  }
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

test('Campaign III is registered but offered only through its flag', async () => {
  assert.deepEqual(enabledCampaignIds(), [1, 2]);
  assert.deepEqual(enabledCampaignIds({ search: '?angles=1' }), [1, 2, 3]);
  assert.deepEqual(enabledCampaignIds({ search: '?trig=1' }), [1, 2], 'the Trig flag does not open Angles');
  const entry = campaignEntry(3);
  assert.equal(entry.id, 3);
  assert.equal(entry.clientSide, true);
  assert.equal(totalLevelsOf(3), 30);
  assert.equal(entry.config(1).campaign, 3);
});

test('Angles cannot be released while its access is still the placeholder', async () => {
  const { CAMPAIGN3_ACCESS_IS_PLACEHOLDER } = await import('../campaign3/access.js');
  if (ANGLES_ENABLED) assert.equal(CAMPAIGN3_ACCESS_IS_PLACEHOLDER, false, 'decide how Angles is sold before flipping ANGLES_ENABLED');
});

test('the switch has its English and German words for every registered campaign', () => {
  const i18n = readFileSync(new URL('../i18n.js', import.meta.url), 'utf8');
  // Find the entry by its literal key (no regex built from the key), then check both languages.
  const hasEnAndDe = key => {
    const start = i18n.indexOf(`'${key}': {`);
    if (start < 0) return false;
    const entry = i18n.slice(start, i18n.indexOf('\n', start));   // these entries are one line each
    return /\ben: '[^']+'/.test(entry) && /\bde: '[^']+'/.test(entry);
  };
  const keys = [];
  for (const id of [1, 2, 3]) keys.push(`campaign.switch.eyebrow${id}`, `campaign.switch.title${id}`);
  for (const id of [2, 3]) {
    const { i18nPrefix, switchName } = campaignEntry(id);
    keys.push(`${i18nPrefix}.continueAt`, `${i18nPrefix}.complete`, `campaign.switch.to${switchName}`);
  }
  for (const key of keys) assert.ok(hasEnAndDe(key), key);
});

test('the switch button goes round the released campaigns and back to Campaign I', () => {
  const main = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
  assert.match(main, /function nextCampaignId\(current\) \{\s*const ids = enabledCampaignIds\(\);\s*return ids\.find\(id => id > current\) \?\? 1;/);
  assert.match(main, /chooseCampaign\(nextCampaignId\(selectedCampaign\)\);/);
});
