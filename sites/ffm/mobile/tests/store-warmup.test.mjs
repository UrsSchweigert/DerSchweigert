// store-warmup.test.mjs — the launch refresh starts the store lookups the Players page needs.
// Its own file because the adapter warms once per page load, and other suites refresh first.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const asked = [];
let purchaseReads = 0;
globalThis.Capacitor = {
  getPlatform: () => 'ios',
  Plugins: {
    Preferences: { async get() { return { value: null }; }, async set() {} },
    NativePurchases: {
      async getPurchases() { purchaseReads += 1; return { purchases: [] }; },
      async purchaseProduct() { throw new Error('unused'); },
      async getProduct({ productIdentifier }) { asked.push(productIdentifier); return { product: { identifier: productIdentifier } }; },
    },
  },
};
const { default: platform } = await import('../game/platform-adapter.js');
const { createPurchasesPlugin, CATALOGUE_IDS } = await import('../game/purchase.js');

test('the launch refresh warms ownership and every price, so the store page finds them ready', async () => {
  await platform.refreshEntitlement();
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.deepEqual([...asked].sort(), [...CATALOGUE_IDS].sort());
  assert.ok(purchaseReads >= 1);
  // The page's own plugin finds the prices already asked: no second round of store calls.
  const before = asked.length;
  await Promise.all(CATALOGUE_IDS.map((id) => createPurchasesPlugin().getProduct(id)));
  assert.equal(asked.length, before);
  // Later refreshes (every resume) do not ask again.
  await platform.refreshEntitlement();
  assert.equal(asked.length, before);
});
