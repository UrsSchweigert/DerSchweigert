import test from 'node:test';
import assert from 'node:assert/strict';
import { createCampaignBest } from './best-score.js';

const memory = (seed = {}) => {
  const data = { ...seed };
  return { getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v; }, data };
};

test('the first score becomes the best, a lower one never replaces it', () => {
  const store = createCampaignBest({ storage: memory(), playerId: 'ann', campaign: 3 });
  assert.equal(store.get(), null);
  assert.equal(store.record(900, 4), true);
  assert.equal(store.record(500, 6), false);
  assert.equal(store.record(900, 7), false);
  assert.equal(store.get().score, 900);
  assert.equal(store.get().level, 4);
  assert.equal(store.record(1200, 8), true);
  assert.equal(store.get().score, 1200);
});

test('each player and campaign has its own best', () => {
  const storage = memory();
  createCampaignBest({ storage, playerId: 'ann', campaign: 3 }).record(100, 1);
  assert.equal(createCampaignBest({ storage, playerId: 'bob', campaign: 3 }).get(), null);
  assert.equal(createCampaignBest({ storage, playerId: 'ann', campaign: 2 }).get(), null);
});

test('corrupt or unavailable storage reads as no best and never throws', () => {
  const corrupt = memory({ 'ffm.campaign3.best.ann': '{not json' });
  const store = createCampaignBest({ storage: corrupt, playerId: 'ann', campaign: 3 });
  assert.equal(store.get(), null);
  assert.equal(store.record(50, 1), true);
  assert.equal(store.get().score, 50);
  const broken = { getItem() { throw new Error('denied'); }, setItem() { throw new Error('full'); } };
  const blocked = createCampaignBest({ storage: broken, campaign: 3 });
  assert.equal(blocked.get(), null);
  assert.equal(blocked.record(10, 1), false);
});

test('junk scores are ignored and Campaign I is not a client-side best', () => {
  const store = createCampaignBest({ storage: memory(), campaign: 2 });
  for (const bad of [0, -5, 1.5, NaN, '300', null]) assert.equal(store.record(bad, 1), false);
  assert.throws(() => createCampaignBest({ storage: memory(), campaign: 1 }), RangeError);
});
