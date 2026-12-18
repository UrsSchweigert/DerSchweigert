// purchase.js — One-time unlock purchase through StoreKit 2 and Google Play.
//
// The app sells one non-consumable product, the full unlock (arithmoslayer_full_unlock),
// which also includes the hero colour schemes.
// The open-source @capgo/native-purchases plugin (MPL-2.0) wraps StoreKit 2 on
// iOS and Google Play Billing on Android; there is no backend, no receipt
// server and no third-party purchase service. Prices always come from the
// store (getProduct), never from a hard-coded amount.
//
// The module is DOM-free and native-free: createPurchasesPlugin() reads the
// Capacitor plugin lazily from the injected scope, and the store only needs
// the small method set below, so node:test drives it with a fake plugin.
//
// Both entry points run the parental gate first, because a child must not be
// able to reach a store sheet or a restore. A purchase is acknowledged (Play)
// or finished (StoreKit 2) after it is granted; already-owned transactions and
// restored ones are settled the same way. A pending purchase is never settled,
// because the store has not charged it yet.

import { gate as parentalGate } from './parental-gate.js';

/** The single non-consumable unlock sold by the app. */
export const PRODUCT_ID = 'arithmoslayer_full_unlock';

/**
 * Campaign 2 (Arithmoslayer II, the Genius Campaign), a second non-consumable. Keep it equal to
 * CAMPAIGN2_PRODUCT_ID in static/game/campaign2/access.js (a test fails if they drift apart).
 */
export const CAMPAIGN2_PRODUCT_ID = 'arithmoslayer_genius_unlock';

/**
 * Campaign 3 (Angles and Trigonometry), a third non-consumable. Keep it equal to ANGLES_PRODUCT_ID
 * in static/game/campaign3/access.js (a test fails if they drift apart). 
 */
export const ANGLES_PRODUCT_ID = 'arithmoslayer_angles_unlock';

/**
 * The two bundles. Each unlocks all three campaigns (the full unlock, Campaign II and Campaign III): the bundle for
 * a player who owns none, the completion for one who already owns one (the app offers it only then, at a lower
 * price; the store cannot check that, the panel does). The ids carry "angles" by a slip when they were created in
 * the stores; they are the real ids, so they stay as they are.
 */
export const BUNDLE_PRODUCT_ID = 'arithmoslayer_angles_bundle';
export const COMPLETION_PRODUCT_ID = 'arithmoslayer_angles_completion';

/**
 * Google Play: the two bundle products were created there without underscores, and a Play product id cannot be
 * renamed, so on Android the logical ids above map to these. The other three ids match in both stores. Without this
 * map Play finds neither bundle product: no price, and buying or restoring them fails.
 */
export const ANDROID_PRODUCT_IDS = Object.freeze({
  [BUNDLE_PRODUCT_ID]: 'arithmoslayeranglesbundle',
  [COMPLETION_PRODUCT_ID]: 'arithmoslayeranglescompletion',
});

/** Owning either of these is owning every campaign. */
export const BUNDLE_IDS = Object.freeze([BUNDLE_PRODUCT_ID, COMPLETION_PRODUCT_ID]);

/** The catalogue ids, in a stable order. */
export const CATALOGUE_IDS = Object.freeze([
  PRODUCT_ID, CAMPAIGN2_PRODUCT_ID, ANGLES_PRODUCT_ID, BUNDLE_PRODUCT_ID, COMPLETION_PRODUCT_ID,
]);

/** Google Play / StoreKit product type for a one-time purchase. */
export const PRODUCT_TYPE = 'inapp';

/** Every outcome of purchase(). */
export const PURCHASE_OUTCOMES = Object.freeze({
  SUCCESS: 'success',
  CANCELLED: 'cancelled',
  PENDING: 'pending',
  ALREADY_OWNED: 'already-owned',
  ERROR: 'error',
  GATED: 'gated',
});

/** Every outcome of restore(). */
export const RESTORE_OUTCOMES = Object.freeze({
  RESTORED: 'restored',
  ERROR: 'error',
  GATED: 'gated',
});

function messageOf(error) {
  if (typeof error === 'string' && error) return error;
  if (error && typeof error.message === 'string' && error.message) return error.message;
  return 'purchase failed';
}

/**
 * Map a plugin error to a purchase outcome. The plugin reports the store's
 * failure as an Error with a `code` and/or message, so both are inspected;
 * the match is intentionally case-insensitive because iOS and Android word
 * the same condition differently.
 * @param {unknown} error rejection from the plugin
 * @returns {string} one of PURCHASE_OUTCOMES
 */
export function classifyError(error) {
  const text = `${error?.code ?? ''} ${error?.message ?? ''}`.toLowerCase();
  if (/cancel/.test(text)) return PURCHASE_OUTCOMES.CANCELLED;
  if (/pending|deferred|ask.?to.?buy/.test(text)) return PURCHASE_OUTCOMES.PENDING;
  if (/already.?owned|already.?purchased|item.?already.?owned/.test(text)) {
    return PURCHASE_OUTCOMES.ALREADY_OWNED;
  }
  return PURCHASE_OUTCOMES.ERROR;
}

/**
 * Whether a transaction is a completed purchase. Android exposes a numeric
 * purchaseState where "1" is PURCHASED and "0" is PENDING; iOS has no state
 * field for a non-consumable and returns only completed transactions. A
 * revoked (refunded) StoreKit transaction never counts as owned.
 * @param {unknown} transaction store transaction
 * @returns {boolean} true when the transaction is charged and valid
 */
export function isPurchased(transaction) {
  if (!transaction || typeof transaction !== 'object') return false;
  if (typeof transaction.revocationDate === 'string' && transaction.revocationDate) return false;
  return transaction.purchaseState === undefined || transaction.purchaseState === '1';
}

/**
 * Whether a transaction still needs settling: StoreKit finishing on iOS
 * (`needsFinish`) or Google Play acknowledgment on Android (`isAcknowledged`).
 * @param {unknown} transaction store transaction
 * @returns {boolean} true when acknowledgePurchase() must run
 */
export function needsSettlement(transaction) {
  if (!transaction || typeof transaction !== 'object') return false;
  if (transaction.needsFinish === true) return true;
  return transaction.isAcknowledged === false;
}

/**
 * Create the Capacitor NativePurchases adapter.
 *
 * The plugin is resolved on every call, exactly like the Preferences backend:
 * the bundle is copied before Capacitor injects its plugins, so reading it at
 * module load would capture undefined. Tests pass a scope object instead of
 * globalThis.
 * @param {object} [scope] object holding Capacitor.Plugins
 * @returns {object} adapter with the store's plugin surface
 */
// Store products found, per scope, shared by every adapter made on it: the app warms the prices on launch and
// the store page reads them from here. Only a found product is kept (a miss or an error is asked again), and
// an ask in flight is shared by whoever arrives meanwhile.
const productCaches = new WeakMap();

// Native calls run one at a time per scope. The Android plugin builds a fresh BillingClient inside every call and
// closes the shared one first, so two calls in flight tear each other down: SERVICE_DISCONNECTED, 5 s setup
// timeouts and retries that made the Players page take 7 to 15 s (the plugin's own docs warn against concurrent
// calls). A read that never answers frees the queue after READ_SLOT_MS; a purchase sheet may stay open as long as
// the player likes, so it holds the slot until it settles.
const nativeQueues = new WeakMap();
const READ_SLOT_MS = 30_000;
const SLOW_METHODS = new Set(['purchaseProduct']);
function enqueue(scope, method, run) {
  const previous = nativeQueues.get(scope) ?? Promise.resolve();
  const result = previous.then(run, run);
  const slot = SLOW_METHODS.has(method)
    ? result.then(() => {}, () => {})
    : Promise.race([
      result.then(() => {}, () => {}),
      new Promise((resolve) => { setTimeout(resolve, READ_SLOT_MS).unref?.(); }),
    ]);
  nativeQueues.set(scope, slot);
  return result;
}

// Diagnostics for the store: every native call is logged with its start, its duration and a short summary of
// the answer, to the console (Capacitor copies that to Android logcat, release builds too) and to a ring
// buffer at globalThis.__ffmStoreLog. It carries product ids, prices and timings only: no account or
// purchase tokens. It exists to see where the Players page spends its time and which prices Play returns.
const LOG_LIMIT = 200;
const logStart = Date.now();
export function storeLog(message, scope = globalThis) {
  const line = `+${String(Date.now() - logStart).padStart(6)}ms ${message}`;
  try {
    const log = (scope.__ffmStoreLog ??= []);
    log.push(line);
    if (log.length > LOG_LIMIT) log.shift();
    console.log(`[ffm-store] ${line}`);
  } catch { /* logging never breaks the store */ }
}
// fullPrice and the discount are set by Play only on a discounted one-time offer; offerId is null on the base offer.
// None of these is a token, so they are safe to log.
const productSummary = (p) => `product ${p.identifier} price=${p.priceString ?? p.price} ${p.currencyCode ?? ''} title="${p.title ?? ''}"`
  + ` offer=${p.offerId ?? 'base'} fullPrice=${p.fullPrice ?? '-'} discount=${p.discountDisplayInfo?.percentageDiscount ?? '-'}`;
const summarize = (method, value) => {
  if (method === 'getProduct') {
    const p = value?.product;
    return p ? productSummary(p) : 'no product';
  }
  if (method === 'getProducts') {
    const list = Array.isArray(value?.products) ? value.products : [];
    return `${list.length} products [${list.map(productSummary).join('; ')}]`;
  }
  if (method === 'getPurchases') {
    const list = Array.isArray(value?.purchases) ? value.purchases : [];
    return `${list.length} purchases [${list.map((t) => `${t.productIdentifier}:${t.purchaseState ?? t.isAcknowledged ?? ''}`).join(', ')}]`;
  }
  return 'ok';
};

export function createPurchasesPlugin(scope = globalThis) {
  if (!productCaches.has(scope)) productCaches.set(scope, new Map());
  const productCache = productCaches.get(scope);
  const native = () => scope?.Capacitor?.Plugins?.NativePurchases ?? null;
  const call = (method) => {
    const plugin = native();
    if (!plugin || typeof plugin[method] !== 'function') {
      throw new Error('Capacitor NativePurchases is unavailable');
    }
    const bound = plugin[method].bind(plugin);
    return (options) => {
      const what = `${method}${options?.productIdentifier ? ` ${options.productIdentifier}` : ''}`;
      return enqueue(scope, method, async () => {
        const started = Date.now();
        storeLog(`-> ${what}`, scope);
        try {
          const result = await bound(options);
          storeLog(`<- ${what} ${Date.now() - started}ms ${summarize(method, result)}`, scope);
          return result;
        } catch (error) {
          storeLog(`!! ${what} ${Date.now() - started}ms ${error?.message ?? error}`, scope);
          throw error;
        }
      });
    };
  };
  const askOne = async (productId) => {
    const { product } = await call('getProduct')({
      productIdentifier: storeId(productId),
      productType: PRODUCT_TYPE,
    });
    return product ? withLogicalId(product) : null;
  };
  const cacheProduct = (productId, ask) => {
    productCache.set(productId, ask);
    ask.then((product) => { if (!product) productCache.delete(productId); }, () => productCache.delete(productId));
  };
  const isAndroid = () => {
    try { return scope?.Capacitor?.getPlatform?.() === 'android'; } catch { return false; }
  };
  const storeId = (id) => (isAndroid() ? (ANDROID_PRODUCT_IDS[id] ?? id) : id);
  const logicalId = (id) => {
    if (!isAndroid()) return id;
    return Object.keys(ANDROID_PRODUCT_IDS).find((key) => ANDROID_PRODUCT_IDS[key] === id) ?? id;
  };
  const withLogicalId = (transaction) => (
    transaction && typeof transaction === 'object' && transaction.productIdentifier
      ? { ...transaction, productIdentifier: logicalId(transaction.productIdentifier) }
      : transaction);
  return {
    isAvailable() {
      const plugin = native();
      return Boolean(
        plugin
        && typeof plugin.purchaseProduct === 'function'
        && typeof plugin.getPurchases === 'function',
      );
    },
    getProduct(productId = PRODUCT_ID) {
      if (!productCache.has(productId)) cacheProduct(productId, askOne(productId));
      return productCache.get(productId);
    },
    /**
     * Ask the store for several products in one native call and cache each one, so the page's per-product reads are
     * answered from the cache. A product the batch does not return, or a failed batch, is asked again on its own
     * by getProduct() (still one native call at a time). Returns nothing; failures are never thrown.
     * @param {string[]} [ids] logical product ids, default the whole catalogue
     */
    prefetchProducts(ids = CATALOGUE_IDS) {
      const missing = ids.filter((id) => !productCache.has(id));
      if (!missing.length) return;
      const batch = (async () => {
        const { products } = await call('getProducts')({
          productIdentifiers: missing.map(storeId),
          productType: PRODUCT_TYPE,
        });
        return Array.isArray(products) ? products : [];
      })();
      batch.catch(() => {});
      for (const id of missing) {
        // The first offer per product, like the plugin's own single-product read.
        cacheProduct(id, batch.then((list) => list.find((p) => p?.identifier === storeId(id)) ?? null)
          .then((product) => product ?? askOne(id), () => askOne(id)));
      }
    },
    async purchaseProduct(productId = PRODUCT_ID) {
      return withLogicalId(await call('purchaseProduct')({
        productIdentifier: storeId(productId),
        productType: PRODUCT_TYPE,
        quantity: 1,
      }));
    },
    async getPurchases() {
      let answer;
      try {
        answer = await call('getPurchases')({ productType: PRODUCT_TYPE });
      } catch (error) {
        // The billing service can drop between its setup and the query; one more try on a fresh connection.
        if (!/disconnect/i.test(`${error?.code ?? ''} ${error?.message ?? ''}`)) throw error;
        answer = await call('getPurchases')({ productType: PRODUCT_TYPE });
      }
      const { purchases } = answer;
      return Array.isArray(purchases) ? purchases.map(withLogicalId) : [];
    },
    async restorePurchases() {
      await call('restorePurchases')();
    },
    async acknowledgePurchase(transaction) {
      const purchaseToken = transaction?.purchaseToken ?? transaction?.transactionId;
      if (!purchaseToken) {
        throw new Error('transaction has no purchase token or transaction id');
      }
      await call('acknowledgePurchase')({ purchaseToken });
    },
  };
}

/**
 * Create the purchase/restore store around an injectable plugin.
 *
 * `gate` defaults to the real parental gate and is called before any store
 * call; a store without a gate function is a programming error, so purchase
 * and restore always return GATED when the adult check fails.
 * @param {{plugin: object, gate?: Function, productId?: string}} options
 * @returns {object} store API
 */
export function createPurchaseStore({
  plugin,
  gate = parentalGate,
  productId = PRODUCT_ID,
} = {}) {
  if (!plugin || typeof plugin.purchaseProduct !== 'function') {
    throw new TypeError('purchase store needs a plugin with purchaseProduct');
  }
  if (typeof gate !== 'function') {
    throw new TypeError('purchase store needs a gate function');
  }

  const inCatalogue = (id) => id === productId || CATALOGUE_IDS.includes(id);

  const owns = (purchases, id = productId) => (Array.isArray(purchases) ? purchases : [])
    .find((transaction) => transaction?.productIdentifier === id && isPurchased(transaction)) ?? null;

  // Settling is best effort: a charged purchase has already granted the
  // entitlement, and a failed finish can be retried from the store queue.
  const settle = async (transaction) => {
    if (!needsSettlement(transaction)) return { acknowledged: true, error: null };
    try {
      await plugin.acknowledgePurchase(transaction);
      return { acknowledged: true, error: null };
    } catch (error) {
      return { acknowledged: false, error: messageOf(error) };
    }
  };

  const history = async () => {
    try {
      return await plugin.getPurchases();
    } catch {
      return [];
    }
  };

  return {
    productId,

    isAvailable() {
      return typeof plugin.isAvailable === 'function' ? plugin.isAvailable() : true;
    },

    /**
     * Query the store's localised product, so the paywall can show the
     * store price string instead of a hard-coded amount.
     * @param {string} [id] catalogue product id, default the bound product
     * @returns {Promise<{product: object|null, error: string|null}>}
     */
    async queryProduct(id = productId) {
      if (!inCatalogue(id)) return { product: null, error: 'unknown product' };
      try {
        return { product: await plugin.getProduct(id), error: null };
      } catch (error) {
        return { product: null, error: messageOf(error) };
      }
    },

    /**
     * Gate, then buy a catalogue product (default the bound unlock).
     * @param {{ui: {ask: Function}, random?: () => number, locale?: string, productId?: string}} options
     * @returns {Promise<object>} purchase outcome
     */
    async purchase({ ui, random = Math.random, locale, productId: id = productId } = {}) {
      if (!inCatalogue(id)) {
        return { outcome: PURCHASE_OUTCOMES.ERROR, error: 'unknown product' };
      }
      if (!(await gate({ ui, random, locale, action: 'purchase' }))) {
        return { outcome: PURCHASE_OUTCOMES.GATED };
      }

      const owned = owns(await history(), id);
      if (owned) {
        const settled = await settle(owned);
        return {
          outcome: PURCHASE_OUTCOMES.ALREADY_OWNED,
          transaction: owned,
          acknowledged: settled.acknowledged,
          error: settled.error,
        };
      }

      let product;
      try {
        product = await plugin.getProduct(id);
      } catch (error) {
        return { outcome: PURCHASE_OUTCOMES.ERROR, error: messageOf(error) };
      }

      let transaction;
      try {
        transaction = await plugin.purchaseProduct(id);
      } catch (error) {
        return { outcome: classifyError(error), error: messageOf(error) };
      }
      if (!transaction || typeof transaction !== 'object') {
        return { outcome: PURCHASE_OUTCOMES.ERROR, error: 'store returned no transaction' };
      }
      if (!isPurchased(transaction)) {
        return { outcome: PURCHASE_OUTCOMES.PENDING, transaction, product };
      }

      const settled = await settle(transaction);
      return {
        outcome: PURCHASE_OUTCOMES.SUCCESS,
        transaction,
        product,
        acknowledged: settled.acknowledged,
        error: settled.error,
      };
    },

    /**
     * Gate, then ask the store to restore the unlock on a fresh install or a
     * new device signed in with the same store account. `ownedProducts` lists
     * the owned catalogue ids and is present only when at least one is owned.
     * @param {{ui: {ask: Function}, random?: () => number, locale?: string}} options
     * @returns {Promise<{outcome: string, entitled: boolean, ownedProducts?: string[], transaction?: object, error?: string|null}>}
     */
    async restore({ ui, random = Math.random, locale } = {}) {
      if (!(await gate({ ui, random, locale, action: 'restore' }))) {
        return { outcome: RESTORE_OUTCOMES.GATED, entitled: false };
      }
      try {
        await plugin.restorePurchases();
        const purchases = await plugin.getPurchases();
        const ownedProducts = [...new Set([productId, ...CATALOGUE_IDS])]
          .filter((id) => owns(purchases, id));
        for (const id of ownedProducts) {
          if (id !== productId) await settle(owns(purchases, id));
        }
        // A bundle unlocks the full unlock too, so it counts as owning the bound unlock here.
        const owned = owns(purchases) ?? BUNDLE_IDS.map((id) => owns(purchases, id)).find(Boolean) ?? null;
        if (!owned) {
          return ownedProducts.length
            ? { outcome: RESTORE_OUTCOMES.RESTORED, entitled: false, ownedProducts }
            : { outcome: RESTORE_OUTCOMES.RESTORED, entitled: false };
        }
        const settled = await settle(owned);
        return {
          outcome: RESTORE_OUTCOMES.RESTORED,
          entitled: true,
          ownedProducts,
          transaction: owned,
          acknowledged: settled.acknowledged,
          error: settled.error,
        };
      } catch (error) {
        return { outcome: RESTORE_OUTCOMES.ERROR, entitled: false, error: messageOf(error) };
      }
    },
  };
}
