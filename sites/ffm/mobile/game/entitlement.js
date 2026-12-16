// entitlement.js — Cached store entitlement for the app build.
//
// The app has no entitlement server. The single non-consumable unlock is read
// from StoreKit 2 / Google Play through the injected getPurchases function and
// cached in the same Capacitor Preferences backend as progress, so an offline
// launch still knows the player bought the game. A failed store read is not a
// revocation: offline, the cached grant stays and the status reports
// `offline: true`. Only a successful read without an owned, non-revoked
// transaction (a refund) clears the cache.
//
// An empty store answer is not that proof. Offline, StoreKit and Play can
// resolve with an empty list instead of failing, and treating it as a refund
// locked paying players out in airplane mode. An empty list therefore only
// revokes once the grant has gone unconfirmed for ENTITLEMENT_GRACE_MS; an
// explicit revocation (StoreKit lists refunded transactions) revokes at once.

import { PRODUCT_ID, isPurchased } from './purchase.js';

/** The only entitlement schema version this module understands. */
export const ENTITLEMENT_SCHEMA_VERSION = 1;

/** The single key holding the cached entitlement. */
export const ENTITLEMENT_KEY = 'arithmoslayer:entitlement';

/** How long a cached grant survives store answers that do not list the unlock. */
export const ENTITLEMENT_GRACE_MS = 30 * 24 * 60 * 60 * 1000;

/** A store read that has not answered by now is treated as offline. */
export const STORE_READ_TIMEOUT_MS = 8000;

const NOT_ENTITLED = Object.freeze({
  premium_access: false,
  entitled: false,
  reason: 'not_entitled',
  source: 'none',
  checked_at: null,
  product_id: PRODUCT_ID,
  transaction_id: null,
});

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/** A missing, corrupt or unknown-version document reads as no entitlement. */
function normalizeRecord(parsed, defaultProductId = PRODUCT_ID) {
  if (!isPlainObject(parsed) || parsed.version !== ENTITLEMENT_SCHEMA_VERSION) return null;
  if (parsed.entitled !== true || typeof parsed.checked_at !== 'string' || !parsed.checked_at) {
    return null;
  }
  return {
    entitled: true,
    product_id: typeof parsed.product_id === 'string' ? parsed.product_id : defaultProductId,
    transaction_id: typeof parsed.transaction_id === 'string' ? parsed.transaction_id : null,
    checked_at: parsed.checked_at,
  };
}

function statusOf(record) {
  if (!record) return { ...NOT_ENTITLED };
  return {
    premium_access: true,
    entitled: true,
    reason: 'store_purchase',
    source: 'cache',
    checked_at: record.checked_at,
    product_id: record.product_id,
    transaction_id: record.transaction_id,
  };
}

/**
 * Create the entitlement store around an injectable backend and purchase reader.
 * @param {{backend?: object, getPurchases?: Function, productId?: string, key?: string, now?: () => string}} options
 * @returns {object} store API with read/write/getStatus/refresh
 */
export function createEntitlementStore({
  backend,
  getPurchases,
  productId = PRODUCT_ID,
  // Other products that unlock the same thing (the bundles unlock every campaign).
  alsoGrantedBy = [],
  key = ENTITLEMENT_KEY,
  now = () => new Date().toISOString(),
  graceMs = ENTITLEMENT_GRACE_MS,
  timeoutMs = STORE_READ_TIMEOUT_MS,
} = {}) {
  const unlock = { key, id: productId };
  const grantingIds = [productId, ...alsoGrantedBy];
  const available = () => Boolean(
    backend
    && typeof backend.get === 'function'
    && typeof backend.set === 'function'
    && (typeof backend.isAvailable !== 'function' || backend.isAvailable()),
  );

  async function read(product = unlock) {
    if (!available()) return null;
    try {
      const raw = await backend.get(product.key);
      return typeof raw === 'string' && raw !== ''
        ? normalizeRecord(JSON.parse(raw), product.id)
        : null;
    } catch {
      return null;
    }
  }

  async function write(record, product = unlock) {
    if (!available()) return false;
    try {
      await backend.set(product.key, JSON.stringify({
        version: ENTITLEMENT_SCHEMA_VERSION,
        entitled: record.entitled === true,
        product_id: record.product_id ?? product.id,
        transaction_id: record.transaction_id ?? null,
        checked_at: record.checked_at ?? now(),
        reason: record.reason ?? (record.entitled === true ? 'store_purchase' : 'not_entitled'),
      }));
      return true;
    } catch {
      return false;
    }
  }

  async function getStatus() {
    return statusOf(await read());
  }

  /**
   * Re-read the store and reconcile the cache: grant on an owned, non-revoked
   * unlock; revoke on a refund or an empty list; keep the cache when offline.
   * @returns {Promise<object>} entitlement status with `offline` and `cached`
   */
  const offlineStatus = async () => {
    const status = await getStatus();
    return {
      ...status,
      offline: true,
      cached: status.premium_access,
    };
  };

  async function refresh() {
    if (typeof getPurchases !== 'function') return offlineStatus();
    let purchases;
    try {
      // A store call that hangs offline must not hold the launch refresh open.
      let timer;
      const timedOut = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('store read timed out')), timeoutMs);
      });
      try {
        purchases = await Promise.race([getPurchases(), timedOut]);
      } finally {
        clearTimeout(timer);
      }
    } catch {
      return offlineStatus();
    }
    const owned = (Array.isArray(purchases) ? purchases : []).find(
      (transaction) => grantingIds.includes(transaction?.productIdentifier) && isPurchased(transaction),
    );
    const checkedAt = now();
    if (!owned) {
      const cached = await read();
      const refunded = (Array.isArray(purchases) ? purchases : []).some(
        (transaction) => grantingIds.includes(transaction?.productIdentifier)
          && typeof transaction.revocationDate === 'string' && transaction.revocationDate,
      );
      const age = cached ? Date.parse(checkedAt) - Date.parse(cached.checked_at) : NaN;
      // A cached grant with no refund on record and a recent confirmation
      // survives an answer that simply does not list it.
      if (cached && !refunded && !(age >= graceMs)) return offlineStatus();
      const hadGrant = cached !== null;
      const saved = await write({
        entitled: false,
        checked_at: checkedAt,
        reason: hadGrant ? 'revoked' : 'not_entitled',
      });
      return {
        ...NOT_ENTITLED,
            reason: hadGrant ? 'revoked' : 'not_entitled',
        source: 'store',
        checked_at: checkedAt,
        cached: saved,
        offline: false,
      };
    }
    const record = {
      entitled: true,
      product_id: owned.productIdentifier ?? productId,
      transaction_id: owned.transactionId ?? owned.purchaseToken ?? null,
      checked_at: checkedAt,
    };
    const saved = await write(record);
    return { ...statusOf(record), source: 'store', cached: saved, offline: false };
  }

  return { read, write, getStatus, refresh };
}
