// platform-adapter.js — App platform adapter (local-only stub) for Arithmo Slayer.
//
// The Capacitor bundle copies this file over www/game/platform-adapter.js, so
// the game resolves it through platform.js like any other adapter. It is
// deliberately local: no api.js or access-flow.js import, no fetch or other
// network call, and no Stripe, account or leaderboard code path. Progress and
// the store entitlement live on the device (./progress-store.js,
// ./entitlement.js); purchases go through the native store (./purchase.js).
//
// The app lifecycle seam (pause/resume, Android back, keep-awake) lives in
// ./lifecycle.js and is wired by main.js inside its platform.isApp branch.
import { createPreferencesBackend } from './progress-store.js';
import { createLocalProfileAdapter } from './local-profile-adapter.js';
import { createPurchasesPlugin, ANGLES_PRODUCT_ID, BUNDLE_IDS, CAMPAIGN2_PRODUCT_ID, CATALOGUE_IDS, storeLog } from './purchase.js';
import { createEntitlementStore } from './entitlement.js';

// Progress and the entitlement cache share the Capacitor Preferences store.
const localProfiles = createLocalProfileAdapter({ backend: createPreferencesBackend() });
const nativePurchases = createPurchasesPlugin();
// The three entitlements each read the store's purchase list when they refresh. Concurrent readers
// share one native call: Play answers slowly (seconds), and asking it three times at once only queues.
let purchasesInFlight = null;
const purchases = {
  ...nativePurchases,
  getPurchases() {
    if (!purchasesInFlight) {
      purchasesInFlight = nativePurchases.getPurchases().finally(() => { purchasesInFlight = null; });
    }
    return purchasesInFlight;
  },
};
// The bundles unlock every campaign, so each of the three entitlements also reads them as a grant.
const entitlement = createEntitlementStore({
  backend: createPreferencesBackend(),
  getPurchases: () => purchases.getPurchases(),
  alsoGrantedBy: BUNDLE_IDS,
});

// Campaign II is a second non-consumable with its own cached entitlement, so owning it offline
// keeps working and a refund revokes it, exactly like the full unlock above.
const campaign2Entitlement = createEntitlementStore({
  backend: createPreferencesBackend(),
  getPurchases: () => purchases.getPurchases(),
  productId: CAMPAIGN2_PRODUCT_ID,
  alsoGrantedBy: BUNDLE_IDS,
  key: 'arithmoslayer:entitlement:campaign2',
});

// Campaign III (Angles and Trigonometry) is a third non-consumable, cached the same way.
const anglesEntitlement = createEntitlementStore({
  backend: createPreferencesBackend(),
  getPurchases: () => purchases.getPurchases(),
  productId: ANGLES_PRODUCT_ID,
  alsoGrantedBy: BUNDLE_IDS,
  key: 'arithmoslayer:entitlement:angles',
});

// How long a store read stays good for the background refresh behind the cached ownership answer.
const OWNED_REFRESH_MS = 60_000;
let ownedRefreshedAt = 0;
let ownedRefresh = null;
// Read each product on its own, so one that cannot be read never hides the other. One read at a time:
// callers that arrive meanwhile share it.
function refreshOwned() {
  if (!ownedRefresh) {
    const began = Date.now();
    storeLog('ownership refresh started');
    const read = async (entitlement, id) => {
      try { return (await entitlement.refresh())?.premium_access === true ? [id] : []; } catch { return []; }
    };
    ownedRefresh = Promise.all([
      read(campaign2Entitlement, CAMPAIGN2_PRODUCT_ID),
      read(anglesEntitlement, ANGLES_PRODUCT_ID),
    ]).then(([campaign2, angles]) => {
      ownedRefreshedAt = Date.now();
      storeLog(`ownership refresh done ${Date.now() - began}ms owned=[${[...campaign2, ...angles]}]`);
      return [...campaign2, ...angles];
    }).finally(() => { ownedRefresh = null; });
  }
  return ownedRefresh;
}

// Start the store lookups the Players page needs (ownership and every price) as soon as the app asks to
// refresh on launch, so by the time the page opens they are done or well under way. Play answers slowly;
// nothing here waits on it, and a failure is simply asked again when the page needs the answer.
let warmed = false;
function warmStore() {
  if (warmed || !nativePurchases.isAvailable()) return;
  warmed = true;
  storeLog('launch warm-up: ownership and prices');
  refreshOwned().catch(() => {});
  for (const id of CATALOGUE_IDS) nativePurchases.getProduct(id).catch(() => {});
}

// level-data.js is generated into www/ at build time, so premium configs are
// imported lazily and only once the cached entitlement allows them.
let levelConfigsPromise = null;
const loadLevelConfigs = () => {
  if (!levelConfigsPromise) {
    levelConfigsPromise = import('./level-data.js')
      .then((module) => module.LevelConfig ?? null)
      .catch(() => null);
  }
  return levelConfigsPromise;
};

export class PlatformUnavailableError extends Error {
  constructor(feature) {
    super(`${feature} is not available in the app build`);
    this.name = 'PlatformUnavailableError';
    this.code = 'platform_unavailable';
    this.feature = feature;
  }
}

// Campaign I levels playable without a store entitlement. Keep equal to FREE_LEVELS in
// static/game/levels.js and app/entitlements.py (platform.test.js checks the web one).
export const FREE_LEVEL_COUNT = 6;

// Levels 1-2 are inlined so the first launch never waits on the bundle. Mirrors
// LevelConfig[0..1] in sites/ffm/static/game/levels.js; platform.test.js fails if the
// two drift apart. Levels 3-6 come from the generated bundle like the paid ones, just
// without the entitlement check; 7-60 stay locked until a store entitlement exists.
const FREE_LEVELS = Object.freeze([
  { level: 1, chapter: 1, chapterName: 'Grade 1 Foundations', operations: ['+'],
    operandRange: { a: [1, 3], b: [1, 3] }, maxResult: 6,
    fiendType: 'slimeling', fiendHP: 1, waveSize: 30, inputMode: 'multiple-choice' },
  { level: 2, chapter: 1, chapterName: 'Grade 1 Foundations', operations: ['+'],
    operandRange: { a: [1, 6], b: [1, 6] }, maxResult: 12,
    fiendType: 'bonehead', fiendHP: 1, waveSize: 30, inputMode: 'multiple-choice' },
]);

// Web-shaped billing fields the app merges the cached entitlement status into.
const NOT_ENTITLED = Object.freeze({
  access_control_enabled: true,
  premium_access: false,
  reason: 'not_entitled',
  access_until: null,
  paid_until: null,
  gift_until: null,
  subscription_id: null,
  subscription_status: null,
  cancel_at_period_end: false,
  next_payment_at: null,
  can_checkout: false,
});

const UNAVAILABLE = Object.freeze({
  register: 'Account registration',
  login: 'Account login',
  logout: 'Account logout',
  refresh: 'Session refresh',
  resendVerification: 'Email verification',
  verifyEmail: 'Email verification',
  forgotPassword: 'Password reset',
  resetPassword: 'Password reset',
  confirmEmailChange: 'Email change',
  getProfile: 'Account profile',
  updateProfile: 'Account profile',
  changePassword: 'Account profile',
  changeEmail: 'Account profile',
  deleteAccount: 'Account deletion',
  _fetch: 'Network access',
  startCheckout: 'Purchases',
  openBillingPortal: 'Billing management',
  redeemCode: 'Redeem codes',
  cancelSubscription: 'Subscription management',
});

let currentLevelConfig = null;
let requestGeneration = 0;

const platform = {
  isApp: true,
  hasAccount: false,
  hasLeaderboard: false,
  isLoggedIn: false,
  username: null,
  localProfiles,

  // Levels 1-6 are always free (1-2 inlined, 3-6 from the bundle). Every other level
  // needs the cached store entitlement and, once entitled, its generated config. includeBaseline
  // stays unsupported: local continuation/replay starts a fresh score and
  // main.js ignores server-style baseline_score in native campaigns.
  async getAuthorizedLevelConfig(levelIndex) {
    if (Number.isInteger(levelIndex) && levelIndex >= 0 && levelIndex < FREE_LEVELS.length) {
      return FREE_LEVELS[levelIndex];
    }
    const isFree = Number.isInteger(levelIndex) && levelIndex >= 0 && levelIndex < FREE_LEVEL_COUNT;
    if (!isFree && !(await entitlement.getStatus()).premium_access) {
      const error = new PlatformUnavailableError(`Level ${levelIndex + 1} requires an entitlement`);
      error.code = 'entitlement_required';
      error.statusCode = 402;
      throw error;
    }
    const configs = await loadLevelConfigs();
    const cfg = Array.isArray(configs) ? configs[levelIndex] : null;
    if (!cfg) {
      const error = new PlatformUnavailableError(`Level ${levelIndex + 1} config is unavailable`);
      error.statusCode = 404;
      throw error;
    }
    return cfg;
  },

  setCurrentLevelConfig(config) {
    currentLevelConfig = config;
  },

  getCurrentLevelConfig() {
    return currentLevelConfig;
  },

  incrementRequestGeneration() {
    requestGeneration++;
  },

  isStripeRedirect() {
    return false;
  },

  validatePendingRecord(record) {
    return record && Number.isInteger(record.levelIndex) && record.levelIndex >= 0 && record.levelIndex < 60
      && Number.isSafeInteger(record.score) && record.score >= 0
      && ['easy', 'medium', 'hard'].includes(record.difficulty)
      && Number.isFinite(record.timerMax) && record.timerMax > 0 && record.timerMax <= 60
      && Number.isInteger(record.maxHearts) && record.maxHearts >= 1 && record.maxHearts <= 20;
  },

  // The app keeps per-level bests instead of one high score, so the web
  // leaderboard's high-score call stays a no-op that never fails gameplay.
  async postHighScore() {
    return { saved: false };
  },

  // A cleared level is recorded locally: the per-level best, the timestamped
  // history behind the title-screen chart and the completed set. `saved`
  // reports a new personal best, matching the web score endpoint.
  async postLevelScore(level, score, difficulty, options = {}) {
    const attemptSummary = options.attemptSummary ? { ...options.attemptSummary } : undefined;
    const profileId = options.profileId;
    const completionId = options.completionId ?? globalThis.crypto.randomUUID();
    await localProfiles.initialize();
    const result = await localProfiles.recordLevel({
      profileId: profileId ?? localProfiles.getActiveProfile().id,
      completionId,
      level, score, difficulty,
      ...(attemptSummary ? { attemptSummary } : {}),
    });
    return {
      saved: result.bestImproved,
      ...(attemptSummary ? { previousAttemptSummary: result.previousAttemptSummary } : {}),
    };
  },

  async getScoreHistory(profileId) {
    await localProfiles.initialize();
    return localProfiles.getScoreHistory(profileId ?? localProfiles.getActiveProfile().id);
  },

  // The app has no account: the title screen renders the local
  // personal-development panel instead of the web leaderboard.
  getAccountAvailability() {
    return 'none';
  },

  async getBestScores(profileId) {
    await localProfiles.initialize();
    return localProfiles.getBestScores(profileId ?? localProfiles.getActiveProfile().id);
  },

  async getCompletedLevels(profileId) {
    await localProfiles.initialize();
    return localProfiles.getCompletedLevels(profileId ?? localProfiles.getActiveProfile().id);
  },

  async getLeaderboard() {
    return [];
  },

  // Speedruns are a device record in the app build: nothing is reported and
  // there is no central table to read. The game keeps its own local records
  // (see game/speedrun.js) and hides the account-facing parts.
  async postSpeedrunRun() {
    return { saved: false, central_best_ms: null };
  },

  async getSpeedrunRecords() {
    return { best_run: null, levels: [] };
  },

  async getSpeedrunLeaderboard() {
    return { entries: [], levels: [] };
  },

  // The active profile's hero id when the cached full unlock is owned (it
  // includes the hero colour schemes), else null. Offline-safe, never rejects.
  async getActiveHeroSkin() {
    try {
      await localProfiles.initialize();
      const hero = localProfiles.getActiveProfile().hero;
      if (typeof hero !== 'string' || hero === '') return null;
      return (await entitlement.getStatus()).premium_access === true ? hero : null;
    } catch {
      return null;
    }
  },

  // Billing is the cached store entitlement, not a subscription.
  async getBillingStatus() {
    return { ...NOT_ENTITLED, ...(await entitlement.getStatus()) };
  },

  // Refresh the entitlement from the store on launch and on resume; keeps the
  // cache when the store is unreachable (offline).
  async refreshEntitlement() {
    warmStore();
    return entitlement.refresh();
  },

  // The extra store products this player owns (Campaigns II and III). Never rejects.
  // Default: the cached answer, instantly. The campaign switcher asks on every render and a tap, and a
  // store read takes seconds on Android, so it must not wait on one; a throttled background refresh
  // keeps the cache current. `{ fresh: true }` (store page, restore, after a purchase) reads the store
  // and keeps the cached answer when it is unreachable.
  async getOwnedProductIds({ fresh = false } = {}) {
    const readCached = async () => {
      const [campaign2, angles] = await Promise.all([
        campaign2Entitlement.getStatus().catch(() => null),
        anglesEntitlement.getStatus().catch(() => null),
      ]);
      return [
        ...(campaign2?.premium_access === true ? [CAMPAIGN2_PRODUCT_ID] : []),
        ...(angles?.premium_access === true ? [ANGLES_PRODUCT_ID] : []),
      ];
    };
    if (!fresh) {
      if (Date.now() - ownedRefreshedAt > OWNED_REFRESH_MS) refreshOwned().catch(() => {});
      return readCached();
    }
    return refreshOwned();
  },
};

for (const [name, feature] of Object.entries(UNAVAILABLE)) {
  platform[name] = async () => {
    throw new PlatformUnavailableError(feature);
  };
}

export default platform;
