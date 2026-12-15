import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ANGLES_PRODUCT_ID, CAMPAIGN2_PRODUCT_ID, CATALOGUE_IDS, PRODUCT_ID } from '../game/purchase.js';
import { ANGLES_PRODUCT_ID as SHARED_ID } from '../../static/game/campaign3/access.js';

test('the app and the shared game code name the Angles product the same', () => {
  assert.equal(ANGLES_PRODUCT_ID, SHARED_ID);
  assert.equal(ANGLES_PRODUCT_ID, 'arithmoslayer_angles_unlock');
});

test('the Angles product is its own product, not yet queried from the stores', () => {
  assert.notEqual(ANGLES_PRODUCT_ID, PRODUCT_ID);
  assert.notEqual(ANGLES_PRODUCT_ID, CAMPAIGN2_PRODUCT_ID);
  assert.ok(!CATALOGUE_IDS.includes(ANGLES_PRODUCT_ID), 'add it to the catalogue when it exists in both stores');
});
