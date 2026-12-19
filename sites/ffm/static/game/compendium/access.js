// Who may open the compendium: anyone who bought anything. On the web that is the one
// subscription (premium_access); in the apps it is the full unlock, which the billing
// status reports as premium_access too, or any campaign product (Genius, Angles, and the
// bundles, which unlock those two). Pure: callers pass in what the platform already knows.
// The free levels alone do not open it.

/**
 * @param {{premiumAccess?: boolean, ownedProductIds?: string[]}} state
 *   `premiumAccess`: the billing status's premium_access (web subscription, or the app's full unlock).
 *   `ownedProductIds`: the app's owned campaign products (platform.getOwnedProductIds()).
 */
export function compendiumAccess({ premiumAccess = false, ownedProductIds = [] } = {}) {
  if (premiumAccess === true) return { granted: true, reason: 'premium' };
  if (Array.isArray(ownedProductIds) && ownedProductIds.length > 0) return { granted: true, reason: 'campaign_product' };
  return { granted: false, reason: 'purchase_required' };
}
