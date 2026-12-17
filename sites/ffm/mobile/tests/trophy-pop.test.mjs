import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeRecord, emptyRecord } from '../game/trophies.js';
import { createProfileStore } from '../game/profile-store.js';
import { popFreshOnTitle } from '../game/trophy-shelf.js';

const AT = '2026-12-17T10:00:00.000Z';
function storeFixture() {
  const data = new Map();
  const store = createProfileStore({ async get(k) { return data.get(k) ?? null; }, async set(k, v) { data.set(k, v); } }, { now: () => AT });
  return { store, data };
}

test('a record from before `shown` existed starts from what the shelf already showed', () => {
  const old = sanitizeRecord({ v: 1, earned: { fireball: { at: AT, src: 'live' }, firstClear: { at: AT, src: 'live' } }, seen: ['fireball'] });
  assert.deepEqual(old.shown, ['fireball'], 'the unseen one will pop, the seen one will not');
  assert.deepEqual(emptyRecord().shown, []);
  const kept = sanitizeRecord({ v: 1, earned: { fireball: { at: AT, src: 'live' } }, seen: [], shown: ['fireball', 'dragon'] });
  assert.deepEqual(kept.shown, ['fireball'], 'only earned trophies can be shown');
});

test('markTrophiesShown is separate from markTrophiesSeen', async () => {
  const { store } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  await store.syncTrophies({ profileId: id, cleared: { 2: [1, 2, 3, 4] } });
  await store.markTrophiesSeen(id);
  assert.deepEqual((await store.getTrophies(id)).shown, [], 'the shelf having shown them says nothing about the title');
  await store.markTrophiesShown(id, ['firstClear']);
  assert.deepEqual((await store.getTrophies(id)).shown, ['firstClear']);
});

// A strip that records what happens to its pips.
function strip(ids, { visible = true } = {}) {
  const pips = ids.map((id) => ({ dataset: { trophy: id }, classList: { added: [], add(c) { this.added.push(c); } }, style: { set: {}, setProperty(k, v) { this.set[k] = v; } }, children: [],
    appendChild(el) { this.children.push(el); }, ownerDocument: null }));
  const root = { hidden: false, getClientRects: () => (visible ? [{}] : []),
    querySelectorAll: () => pips, querySelector: (sel) => pips.find((p) => sel.includes(`"${p.dataset.trophy}"`)) };
  return { root, pips };
}
const sparks = [];
const burst = { burst: (host, tone, count) => { sparks.push([host.dataset.trophy, tone, count]); return count; } };

async function playerWith(earned) {
  const { store, data } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  const doc = JSON.parse(data.get('arithmoslayer:profiles'));
  doc.profiles[0].trophies = { v: 1, earned: Object.fromEntries(earned.map((t) => [t, { at: AT, src: 'live' }])), retroDone: true };
  data.set('arithmoslayer:profiles', JSON.stringify(doc));
  const fresh = createProfileStore({ async get(k) { return data.get(k) ?? null; }, async set(k, v) { data.set(k, v); } }, { now: () => AT });
  await fresh.initialize({ defaultName: 'Kid' });
  return { store: fresh, id };
}

test('a freshly earned trophy pops in once on the title screen, and only while the title is on screen', async () => {
  const { store } = await playerWith(['fireball', 'add.bronze']);
  const hiddenTitle = strip(['fireball', 'add.bronze'], { visible: false });
  assert.deepEqual(await popFreshOnTitle({ burst, root: hiddenTitle.root, adapter: store }), [], 'nothing pops behind a level');
  assert.equal(sparks.length, 0);
  const shownTitle = strip(['fireball', 'add.bronze']);
  const first = await popFreshOnTitle({ burst, root: shownTitle.root, adapter: store });
  assert.deepEqual(first.sort(), ['add.bronze', 'fireball']);
  assert.ok(shownTitle.pips.every((p) => p.classList.added.includes('trophy-pop')));
  assert.deepEqual(sparks.map(([, tone]) => tone), ['trophy', 'trophy'], 'gold sparks for each');
  assert.deepEqual(await popFreshOnTitle({ burst, root: strip(['fireball', 'add.bronze']).root, adapter: store }), [], 'the second visit is quiet');
});

test('trophies granted once to an existing player never pop', async () => {
  const { store } = storeFixture();
  await store.initialize({ defaultName: 'Kid' });
  const id = store.getActiveProfile().id;
  await store.syncTrophies({ profileId: id, cleared: { 2: [1, 2, 3, 4], 3: [] } });
  const record = await store.getTrophies(id);
  const retro = Object.entries(record.earned).filter(([, v]) => v.src === 'retro').map(([k]) => k);
  const view = strip(retro);
  assert.deepEqual(await popFreshOnTitle({ burst, root: view.root, adapter: store }), []);
});
