import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCampaignLevelScores } from './level-scores.js';

const memory = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data };
};

test('a level best is kept and never lowered', () => {
  const storage = memory();
  const scores = createCampaignLevelScores({ storage, playerId: 'p', campaign: 3 });
  assert.equal(scores.record(2, 500), true);
  assert.equal(scores.record(2, 300), false, 'a worse replay changes nothing');
  assert.equal(scores.record(2, 500), false, 'a repeated save changes nothing');
  assert.equal(scores.record(2, 800), true);
  assert.deepEqual(scores.state().best.map(({ level, score }) => [level, score]), [[2, 800]]);
});

test('levels are listed in order and the history keeps every improvement, oldest first', () => {
  const scores = createCampaignLevelScores({ storage: memory(), playerId: 'p', campaign: 3 });
  scores.record(3, 100, new Date('2026-01-02T00:00:00Z'));
  scores.record(1, 200, new Date('2026-01-03T00:00:00Z'));
  scores.record(3, 150, new Date('2026-01-04T00:00:00Z'));
  const { best, history } = scores.state();
  assert.deepEqual(best.map((e) => e.level), [1, 3]);
  assert.deepEqual(history.map((e) => [e.level, e.score]), [[3, 100], [1, 200], [3, 150]]);
});

test('each player and campaign has a record of its own', () => {
  const storage = memory();
  createCampaignLevelScores({ storage, playerId: 'a', campaign: 3 }).record(1, 100);
  assert.equal(createCampaignLevelScores({ storage, playerId: 'b', campaign: 3 }).state().best.length, 0);
  assert.equal(createCampaignLevelScores({ storage, playerId: 'a', campaign: 2 }).state().best.length, 0);
});

test('bad scores are ignored; corrupt or failing storage never throws', () => {
  const storage = memory();
  const scores = createCampaignLevelScores({ storage, playerId: 'p', campaign: 2 });
  for (const [level, score] of [[0, 5], [1, 0], [1, -3], [1, 2.5], [1.5, 5], [1, NaN]]) assert.equal(scores.record(level, score), false);
  storage.setItem('ffm.campaign2.levels.p', '{not json');
  assert.deepEqual(scores.state(), { best: [], history: [] });
  const broken = { getItem: () => { throw new Error('blocked'); }, setItem: () => { throw new Error('full'); } };
  const safe = createCampaignLevelScores({ storage: broken, playerId: 'p', campaign: 2 });
  assert.equal(safe.record(1, 10), false);
  assert.deepEqual(safe.state(), { best: [], history: [] });
});

test('Campaign I is not a client-side campaign', () => {
  assert.throws(() => createCampaignLevelScores({ campaign: 1 }), RangeError);
});
