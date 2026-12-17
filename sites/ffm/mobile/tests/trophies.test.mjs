import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CLUSTERS, TROPHIES, TROPHY_IDS, POW_KINDS, clustersOf, createRunTracker, applyRun, award, evaluate,
  retroAward, sanitizeRecord, emptyRecord, clusterProgress, totals, MIN_FLAWLESS_QUESTIONS,
} from '../game/trophies.js';
import { createProfileStore } from '../game/profile-store.js';
import { LATE_KINDS } from '../../static/game/campaign2/kinds.js';
import { PAD_KINDS_3, TAP_KINDS_3 } from '../../static/game/campaign3/levels.js';

const NOW = '2026-12-17T10:00:00.000Z';

test('the table has 55 trophies: 9 clusters of 4, 14 milestones, 5 surprises, with unique ids', () => {
  assert.equal(TROPHIES.length, 55);
  assert.equal(new Set(TROPHY_IDS).size, 55);
  assert.equal(TROPHIES.filter((t) => t.group === 'cluster').length, 36);
  assert.equal(TROPHIES.filter((t) => t.group === 'milestone').length, 14);
  assert.equal(TROPHIES.filter((t) => t.hidden).length, 5);
  assert.deepEqual(totals(emptyRecord()), { earned: 0, total: 50, hiddenLeft: 5 });
});

test('the Campaign II power kinds match the game', () => {
  assert.deepEqual([...POW_KINDS].sort(), Object.keys(LATE_KINDS).sort());
});

test('every Campaign III kind belongs to the angles or the trigonometry cluster', () => {
  const kinds = new Set([...PAD_KINDS_3, ...TAP_KINDS_3, 'measure', 'name', 'compare']);
  for (const kind of kinds) assert.ok(['ang', 'trig'].includes(clustersOf({ kind }, 3)[0]), kind);
});

test('problems map to clusters by operation, missing number and campaign', () => {
  assert.deepEqual(clustersOf({ operation: '+' }, 1), ['add']);
  assert.deepEqual(clustersOf({ operation: '*', hidden: 'a' }, 1), ['mul', 'miss']);
  assert.deepEqual(clustersOf({ operation: null, kind: 'equiv' }, 2), ['frac']);
  assert.deepEqual(clustersOf({ kind: 'logSum' }, 2), ['pow']);
  assert.deepEqual(clustersOf({ kind: 'ratio' }, 3), ['trig']);
  assert.deepEqual(clustersOf({ kind: 'complement' }, 3), ['ang']);
  assert.deepEqual(clustersOf(null), []);
});

function play(tracker, n, problem, extra = {}) {
  for (let i = 0; i < n; i++) tracker.answer(problem, { correct: true, ...extra });
}

test('only first-try correct answers count; retries and misses do not', () => {
  const t = createRunTracker({ campaign: 1, level: 1, maxHearts: 5 });
  const add = { operation: '+' };
  play(t, 3, add);
  t.answer(add, { correct: false });
  t.answer(add, { correct: true, requeued: true });
  const run = t.finish({ heartsLeft: 4 });
  assert.equal(run.counts.add, 3);
  assert.equal(run.flawless, false);
});

test('a flawless level needs no miss and enough questions', () => {
  const short = createRunTracker({ campaign: 1 });
  play(short, MIN_FLAWLESS_QUESTIONS - 1, { operation: '+' });
  assert.equal(short.finish({}).flawless, false);
  const long = createRunTracker({ campaign: 1 });
  play(long, MIN_FLAWLESS_QUESTIONS, { operation: '+' });
  assert.equal(long.finish({}).flawless, true);
});

test('volume tiers, the flawless capstone and combos are earned from run summaries', () => {
  const tracker = createRunTracker({ campaign: 1 });
  play(tracker, 50, { operation: '+' });
  tracker.combo(21);
  const run = tracker.finish({ heartsLeft: 3 });
  const facts = { cleared: { 1: [1] } };
  const { record, fresh } = award(applyRun(emptyRecord(), run, 'r1'), facts, NOW);
  for (const id of ['add.bronze', 'add.cap', 'flawless', 'firstClear', 'fireball', 'lightning', 'dragon']) {
    assert.ok(fresh.includes(id), id);
  }
  assert.ok(!fresh.includes('add.silver'));
  assert.deepEqual(clusterProgress(record, 'add'), { next: 'silver', have: 50, need: 250 });
});

test('applying the same run twice counts once', () => {
  const tracker = createRunTracker({ campaign: 1 });
  play(tracker, 10, { operation: '-' });
  const run = tracker.finish({});
  const once = applyRun(emptyRecord(), run, 'same');
  const twice = applyRun(once, run, 'same');
  assert.equal(twice.counters.sub, 10);
  assert.equal(twice.flawlessLevels, once.flawlessLevels);
});

test('milestones that follow from cleared levels are earned retroactively and stay earned', () => {
  const all = Array.from({ length: 60 }, (_, i) => i + 1);
  const ids = evaluate(emptyRecord(), { cleared: { 1: all, 2: [10, 40], 3: [20, 30] }, practiceBadges: 1 });
  for (const id of ['halfway', 'arithMaster', 'warden', 'trainingDay', 'miss.cap', 'frac.cap', 'pow.cap', 'ang.cap', 'trig.cap', 'fullSet']) {
    assert.ok(ids.includes(id), id);
  }
  assert.ok(!ids.includes('genius') && !ids.includes('angleAce'));
});

test('the one-time retro grant gives Bronze only for clusters the player has clearly played', () => {
  const facts = { cleared: { 1: [1, 2, 3, 4, 5, 6, 10, 11], 2: [], 3: [] }, practiceBadges: 0 };
  const first = retroAward(emptyRecord(), facts, NOW);
  assert.ok(first.fresh.includes('add.bronze'));
  assert.ok(!first.fresh.includes('sub.bronze'), 'two subtraction levels are not enough');
  assert.ok(!first.fresh.includes('add.silver'));
  assert.equal(first.record.earned['add.bronze'].src, 'retro');
  const again = retroAward(first.record, facts, NOW);
  assert.deepEqual(again.fresh, []);
});

test('a corrupt record reads as empty and drops unknown ids', () => {
  assert.deepEqual(sanitizeRecord('nonsense'), emptyRecord());
  assert.deepEqual(sanitizeRecord({ v: 2 }), emptyRecord());
  const messy = sanitizeRecord({ v: 1, counters: { add: -5, sub: 'x', mul: 7 }, earned: { nope: { at: NOW }, 'add.bronze': { at: NOW } }, showcase: ['add.bronze', 'dragon', 'dragon'] });
  assert.equal(messy.counters.add, 0);
  assert.equal(messy.counters.mul, 7);
  assert.deepEqual(Object.keys(messy.earned), ['add.bronze']);
  assert.deepEqual(messy.showcase, ['add.bronze'], 'a showcase can only hold earned trophies');
});

test('surprises: last heart, quick draw, comeback and lesson learned', () => {
  const t = createRunTracker({ campaign: 1, maxHearts: 3, comeback: true });
  for (let i = 0; i < 10; i++) t.answer({ operation: '+' }, { correct: true, timerRatio: 0.95 });
  t.lessonLearned();
  const run = t.finish({ heartsLeft: 1 });
  const { fresh } = award(applyRun(emptyRecord(), run, 'x'), { cleared: { 1: [1] } }, NOW);
  for (const id of ['lastHeart', 'quickDraw', 'comeback', 'lessonLearned']) assert.ok(fresh.includes(id), id);
  const easy = createRunTracker({ campaign: 1, maxHearts: 1 });
  assert.equal(easy.finish({ heartsLeft: 1 }).lastHeart, false, 'a one-heart level has no last heart');
});

// ---- the profile store

function storeFixture() {
  const data = new Map();
  let n = 0;
  const backend = { async get(k) { return data.get(k) ?? null; }, async set(k, v) { data.set(k, v); } };
  return { store: createProfileStore(backend, { makeId: () => `p${++n}`, now: () => NOW }), data };
}

test('the store records trophies once per run id and keeps them with the profile', async () => {
  const { store } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  const t = createRunTracker({ campaign: 1 });
  play(t, 60, { operation: '+' });
  const run = t.finish({ heartsLeft: 2 });
  const first = await store.recordTrophies({ profileId: id, runId: 'run-1', run, cleared: {} });
  assert.ok(first.fresh.includes('add.bronze'));
  const retry = await store.recordTrophies({ profileId: id, runId: 'run-1', run, cleared: {} });
  assert.deepEqual(retry.fresh, []);
  assert.equal((await store.getTrophies(id)).counters.add, 60);
});

test('syncing awards milestones from Campaign II/III progress and runs the retro grant once', async () => {
  const { store } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  const result = await store.syncTrophies({ profileId: id, cleared: { 2: [1, 2, 3, 4], 3: [] } });
  assert.ok(result.fresh.includes('firstClear'));
  assert.ok(result.fresh.includes('frac.bronze'));
  assert.equal(result.retro, true);
  assert.equal((await store.syncTrophies({ profileId: id, cleared: { 2: [1, 2, 3, 4] } })).retro, false);
});

test('the showcase holds only earned trophies, three at most, and seen marks them', async () => {
  const { store } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  await store.syncTrophies({ profileId: id, cleared: { 2: [1, 2, 3, 4, 5, 6, 7] } });
  const set = await store.setTrophyShowcase(id, ['dragon', 'firstClear', 'fiveDown', 'tenDown', 'frac.bronze']);
  assert.ok(set.showcase.every((x) => ['firstClear', 'fiveDown', 'frac.bronze'].includes(x)));
  assert.ok(set.showcase.length <= 3);
  await store.markTrophiesSeen(id);
  assert.equal((await store.getTrophies(id)).seen.length, Object.keys((await store.getTrophies(id)).earned).length);
});

test('a corrupt stored record never breaks the profile', async () => {
  const { store, data } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  const doc = JSON.parse(data.get('arithmoslayer:profiles'));
  doc.profiles[0].trophies = { v: 1, counters: 'bad', earned: 7 };
  data.set('arithmoslayer:profiles', JSON.stringify(doc));
  const fresh = createProfileStore({ async get(k) { return data.get(k) ?? null; }, async set(k, v) { data.set(k, v); } }, { now: () => NOW });
  await fresh.initialize({ defaultName: 'Kid' });
  assert.deepEqual(await fresh.getTrophies(id), emptyRecord());
});
