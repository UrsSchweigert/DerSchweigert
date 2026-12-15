import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ANGLES_PRODUCT_ID, CAMPAIGN2_PRODUCT_ID, CATALOGUE_IDS, PRODUCT_ID } from '../game/purchase.js';
import { ANGLES_PRODUCT_ID as SHARED_ID } from '../../static/game/campaign3/access.js';

test('the app and the shared game code name the Angles product the same', () => {
  assert.equal(ANGLES_PRODUCT_ID, SHARED_ID);
  assert.equal(ANGLES_PRODUCT_ID, 'arithmoslayer_angles_unlock');
});

test('the Angles product is its own product and part of the catalogue', () => {
  assert.notEqual(ANGLES_PRODUCT_ID, PRODUCT_ID);
  assert.notEqual(ANGLES_PRODUCT_ID, CAMPAIGN2_PRODUCT_ID);
  assert.ok(CATALOGUE_IDS.includes(ANGLES_PRODUCT_ID));
});

// --- selling it: entitlement cache, paywall, panel ------------------------------------------
import { readFile } from 'node:fs/promises';
import { PURCHASE_OUTCOMES, createPurchaseStore } from '../game/purchase.js';
import { createEntitlementStore } from '../game/entitlement.js';
import { buildPaywallMarkup, createPaywall, paywallText } from '../game/paywall.js';
import { buildEntitlementMarkup, createEntitlementPanel } from '../game/entitlement-panel.js';

const memoryBackend = () => {
  const data = new Map();
  return { data, get: async key => data.get(key) ?? null, set: async (key, value) => { data.set(key, value); } };
};
const owned = id => ({ productIdentifier: id, transactionId: `t-${id}`, purchaseState: '1' });

test('Angles has its own entitlement cache: it unlocks neither the game nor Genius, and a refund revokes it', async () => {
  const backend = memoryBackend();
  let purchases = [owned(ANGLES_PRODUCT_ID)];
  const getPurchases = async () => purchases;
  const angles = createEntitlementStore({ backend, getPurchases, productId: ANGLES_PRODUCT_ID, key: 'arithmoslayer:entitlement:angles' });
  const genius = createEntitlementStore({ backend, getPurchases, productId: CAMPAIGN2_PRODUCT_ID, key: 'arithmoslayer:entitlement:campaign2' });
  const full = createEntitlementStore({ backend, getPurchases });
  assert.equal((await angles.refresh()).premium_access, true);
  assert.equal((await genius.refresh()).premium_access, false);
  assert.equal((await full.refresh()).premium_access, false);
  purchases = [{ ...owned(ANGLES_PRODUCT_ID), revocationDate: '2026-11-01T00:00:00.000Z' }];
  assert.equal((await angles.refresh()).premium_access, false);
});

test('the Angles paywall buys the Angles product only, and grants once the store lists it', async () => {
  const bought = [];
  const store = createPurchaseStore({
    gate: async () => true,
    plugin: {
      isAvailable: () => true,
      getProduct: async id => ({ identifier: id, priceString: '3,99 €' }),
      purchaseProduct: async id => { bought.push(id); return owned(id); },
      getPurchases: async () => [], acknowledgePurchase: async () => {}, restorePurchases: async () => {},
    },
    productId: ANGLES_PRODUCT_ID,
  });
  const statuses = [];
  const view = { render() {}, setStatus: (text, o) => statuses.push({ text, ...o }), setBusy() {}, close() {} };
  let ownedNow = [];
  const platform = { refreshEntitlement: async () => ({ premium_access: false }), getOwnedProductIds: async () => ownedNow };
  const paywall = createPaywall({ platform, purchaseStore: store, gateUi: {}, view, locale: 'en', product: 'angles' });
  assert.equal((await paywall.buy()).granted, false, 'a purchase the store does not list is not a grant');
  assert.deepEqual(bought, [ANGLES_PRODUCT_ID]);
  ownedNow = [CAMPAIGN2_PRODUCT_ID];
  assert.equal((await paywall.buy()).granted, false, 'owning Genius is not owning Angles');
  ownedNow = [ANGLES_PRODUCT_ID];
  assert.equal((await paywall.buy()).granted, true);
  assert.equal(statuses.at(-1).text, paywallText('paywall.angles.success', 'en'));
  assert.throws(() => createPaywall({ platform: { refreshEntitlement() {} }, product: 'angles' }), TypeError);
});

test('the Angles copy is bilingual and says what is sold', () => {
  assert.match(buildPaywallMarkup({ locale: 'en', product: 'angles' }), /Unlock Campaign III/);
  assert.match(buildPaywallMarkup({ locale: 'de', product: 'angles' }), /Abenteuer III freischalten/);
  assert.match(buildPaywallMarkup({ locale: 'en', product: 'angles' }), /Buy Campaign III/);
  assert.match(buildEntitlementMarkup({ locale: 'en', statusKey: 'free', angles: { owned: false, price: '3,99 €' } }), /Campaign III: Angles and Trigonometry[\s\S]*buyAngles[^>]*>Buy for 3,99 €</);
  assert.match(buildEntitlementMarkup({ locale: 'de', statusKey: 'free', angles: { owned: true } }), /Abenteuer III freigeschaltet/);
  assert.doesNotMatch(buildPaywallMarkup({ locale: 'en', product: 'angles' }), /levels 7-60/);
});

test('buying Angles from the panel buys that product only, and the switch is told', async () => {
  const gateUi = { ask: async () => 42 };
  const calls = [];
  const store = {
    queryProduct: async () => ({ product: { priceString: '3,99 €' }, error: null }),
    purchase: async options => { calls.push(options); ownedIds = [ANGLES_PRODUCT_ID]; return { outcome: PURCHASE_OUTCOMES.SUCCESS }; },
    restore: async () => ({ outcome: 'nothing' }),
  };
  let ownedIds = [];
  const granted = [];
  const platform = {
    async getBillingStatus() { return { premium_access: false }; },
    async refreshEntitlement() { return { premium_access: false }; },
    async getAuthorizedLevelConfig(i) { if (i < 2) return { level: i + 1 }; const e = new Error('locked'); e.code = 'entitlement_required'; throw e; },
    async getOwnedProductIds() { return ownedIds; },
  };
  const view = { markup: '', render(m) { view.markup = m; }, setBusy() {}, destroy() {} };
  const panel = createEntitlementPanel({ platform, purchaseStore: store, gateUi, view, locale: 'en', totalLevels: 60, onAnglesGranted: () => granted.push(1) });
  await panel.load();
  assert.match(view.markup, /data-entitlement-angles="offered"/);
  assert.match(view.markup, /data-entitlement-campaign2="offered"/, 'Genius is still listed');
  assert.equal((view.markup.match(/data-entitlement-action="restore"/g) ?? []).length, 1, 'one Restore for every product');
  const result = await panel.buyAngles();
  assert.equal(result.granted, true);
  assert.equal(calls[0].productId, ANGLES_PRODUCT_ID, 'never the full unlock or Genius');
  assert.deepEqual(granted, [1]);
  assert.equal(panel.getOutcome().key, 'paywall.angles.success');
  assert.match(view.markup, /data-entitlement-angles="owned"/);
  assert.match(view.markup, /data-entitlement-campaign2="offered"/, 'owning Angles does not mark Genius owned');
});

test('the platform adapter reads Angles ownership next to Genius', async () => {
  const source = await readFile(new URL('../game/platform-adapter.js', import.meta.url), 'utf8');
  assert.match(source, /anglesEntitlement[\s\S]{0,200}ANGLES_PRODUCT_ID/);
  assert.match(source, /read\(anglesEntitlement, ANGLES_PRODUCT_ID\)/);
  assert.match(source, /read\(campaign2Entitlement, CAMPAIGN2_PRODUCT_ID\)/);
});
