// store-billing.test.mjs — the Android billing plugin opens and closes its client inside every call, so the app
// must never have two native calls in flight, ask for prices in one batch and retry a dropped connection once.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  createPurchasesPlugin, CATALOGUE_IDS, ANDROID_PRODUCT_IDS, BUNDLE_PRODUCT_ID, COMPLETION_PRODUCT_ID,
} from '../game/purchase.js';

const tick = (ms = 5) => new Promise((resolve) => { setTimeout(resolve, ms); });

// A fake plugin that records how many native calls overlap, as the real client would tear each other down.
function fakeNative(overrides = {}) {
  const state = { inFlight: 0, maxInFlight: 0, calls: [] };
  const track = (name, work) => async (options) => {
    state.calls.push(name);
    state.inFlight += 1;
    state.maxInFlight = Math.max(state.maxInFlight, state.inFlight);
    try { await tick(); return await work(options); } finally { state.inFlight -= 1; }
  };
  const plugin = {
    purchaseProduct: track('purchaseProduct', async () => ({})),
    getPurchases: track('getPurchases', async () => ({ purchases: [] })),
    getProduct: track('getProduct', async ({ productIdentifier }) => ({ product: { identifier: productIdentifier, priceString: '1 €' } })),
    getProducts: track('getProducts', async ({ productIdentifiers }) => ({
      products: productIdentifiers.map((identifier) => ({ identifier, priceString: '1 €' })),
    })),
    ...Object.fromEntries(Object.entries(overrides).map(([name, work]) => [name, track(name, work)])),
  };
  return { state, scope: { Capacitor: { getPlatform: () => 'android', Plugins: { NativePurchases: plugin } } } };
}

test('native calls run one at a time, however many the page starts together', async () => {
  const { state, scope } = fakeNative();
  const plugin = createPurchasesPlugin(scope);
  await Promise.all([
    plugin.getPurchases(),
    ...CATALOGUE_IDS.map((id) => plugin.getProduct(id)),
    plugin.getPurchases(),
  ]);
  assert.equal(state.maxInFlight, 1);
  assert.equal(state.calls.length, 7);
});

test('a failed call does not block the ones queued behind it', async () => {
  const { state, scope } = fakeNative({ getPurchases: async () => { throw new Error('boom'); } });
  const plugin = createPurchasesPlugin(scope);
  const results = await Promise.allSettled([plugin.getPurchases(), plugin.getProduct(CATALOGUE_IDS[0])]);
  assert.equal(results[0].status, 'rejected');
  assert.equal(results[1].status, 'fulfilled');
  assert.equal(state.maxInFlight, 1);
});

test('the catalogue is priced in one native call, under the Play ids, and the page reads hit the cache', async () => {
  const { state, scope } = fakeNative();
  const plugin = createPurchasesPlugin(scope);
  plugin.prefetchProducts(CATALOGUE_IDS);
  const products = await Promise.all(CATALOGUE_IDS.map((id) => plugin.getProduct(id)));
  assert.deepEqual(state.calls, ['getProducts']);
  assert.deepEqual(products.map((p) => p.identifier), CATALOGUE_IDS.map((id) => ANDROID_PRODUCT_IDS[id] ?? id));
  // Asking again, or prefetching again, makes no further native call.
  plugin.prefetchProducts(CATALOGUE_IDS);
  await plugin.getProduct(BUNDLE_PRODUCT_ID);
  assert.deepEqual(state.calls, ['getProducts']);
});

test('a product the batch leaves out, or a failed batch, is asked for on its own', async () => {
  const partial = fakeNative({
    getProducts: async ({ productIdentifiers }) => ({
      products: productIdentifiers.filter((id) => id !== ANDROID_PRODUCT_IDS[COMPLETION_PRODUCT_ID]).map((identifier) => ({ identifier })),
    }),
  });
  const a = createPurchasesPlugin(partial.scope);
  a.prefetchProducts(CATALOGUE_IDS);
  const missing = await a.getProduct(COMPLETION_PRODUCT_ID);
  assert.equal(missing.identifier, ANDROID_PRODUCT_IDS[COMPLETION_PRODUCT_ID]);
  assert.deepEqual(partial.state.calls, ['getProducts', 'getProduct']);

  const failing = fakeNative({ getProducts: async () => { throw new Error('boom'); } });
  const b = createPurchasesPlugin(failing.scope);
  b.prefetchProducts(CATALOGUE_IDS);
  const products = await Promise.all(CATALOGUE_IDS.map((id) => b.getProduct(id)));
  assert.equal(products.length, CATALOGUE_IDS.length);
  assert.equal(failing.state.maxInFlight, 1);
});

test('getPurchases retries once when the billing service dropped, and only then', async () => {
  let attempts = 0;
  const flaky = fakeNative({
    getPurchases: async () => {
      attempts += 1;
      if (attempts === 1) throw new Error('Failed to query purchases: inapp: SERVICE_DISCONNECTED (-1) Service connection is disconnected.');
      return { purchases: [{ productIdentifier: 'arithmoslayer_full_unlock', purchaseState: '1' }] };
    },
  });
  const purchases = await createPurchasesPlugin(flaky.scope).getPurchases();
  assert.equal(attempts, 2);
  assert.equal(purchases[0].productIdentifier, 'arithmoslayer_full_unlock');

  let other = 0;
  const broken = fakeNative({ getPurchases: async () => { other += 1; throw new Error('Billing unavailable'); } });
  await assert.rejects(createPurchasesPlugin(broken.scope).getPurchases(), /Billing unavailable/);
  assert.equal(other, 1);
  let always = 0;
  const dead = fakeNative({ getPurchases: async () => { always += 1; throw new Error('SERVICE_DISCONNECTED'); } });
  await assert.rejects(createPurchasesPlugin(dead.scope).getPurchases(), /SERVICE_DISCONNECTED/);
  assert.equal(always, 2);
});

test('main.js mounts the volume control only once the audio engine exists', () => {
  const main = readFileSync(new URL('../../static/game/main.js', import.meta.url), 'utf8');
  const mount = main.indexOf("import('./volume-control.js')");
  const engine = main.indexOf('const audio = new AudioEngine(');
  assert.ok(mount > 0 && engine > mount, 'the mount precedes the engine in the file, as it did when it crashed');
  assert.match(main.slice(mount, mount + 400), /audioReadyPromise/);
  assert.match(main.slice(engine, engine + 400), /audioReady\(\);/);
});
