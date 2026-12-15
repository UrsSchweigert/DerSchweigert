// Who may play Campaign 3 (Angles and Trigonometry). Sold like Campaign II: on the web it is part
// of the one existing subscription (no extra product); only the apps sell it separately, as a
// one-time non-consumable in-app product. Pure logic: callers pass in what the platform knows.

// The store product id of Campaign III, sold only in the apps. Create it with exactly this id in
// App Store Connect and Google Play, and keep it equal to ANGLES_PRODUCT_ID in
// mobile/game/purchase.js (a test fails if they drift apart). Store ids can never be reused, so
// do not change it once created.
export const ANGLES_PRODUCT_ID = 'arithmoslayer_angles_unlock';

/** Levels anyone may try without access: the first three. */
export const FREE_LEVELS_3 = 3;

// Kept for campaigns.test.js: the release flag may not be flipped while access is a placeholder.
export const CAMPAIGN3_ACCESS_IS_PLACEHOLDER = false;

/**
 * @param {{platform: 'web'|'app', premiumAccess?: boolean, ownedProductIds?: string[]}} state
 *   `premiumAccess` is the existing web entitlement (the subscription); `ownedProductIds` are the
 *   app's owned store products (see mobile/game/entitlement.js).
 */
export function campaign3Access({ platform, premiumAccess = false, ownedProductIds = [] }) {
  if (platform === 'web') {
    return premiumAccess
      ? { granted: true, reason: 'web_subscription' }
      : { granted: false, reason: 'subscription_required' };
  }
  if (platform === 'app') {
    return ownedProductIds.includes(ANGLES_PRODUCT_ID)
      ? { granted: true, reason: 'app_purchase' }
      : { granted: false, reason: 'app_purchase_required' };
  }
  throw new RangeError(`Unknown platform "${platform}"`);
}
