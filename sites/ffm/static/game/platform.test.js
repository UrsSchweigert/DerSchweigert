import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// api.js captures window.location.origin when it is first imported, so the
// browser globals must exist before any adapter is loaded.
globalThis.window = { location: { origin: 'https://game.example' } };

const calls = [];
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, options = {}) => {
  calls.push({ url: String(url), options });
  return { ok: true, status: 200, json: async () => ({ ok: true }) };
};

const {
  PLATFORM_METHODS,
  HERO_METHODS,
  PERSONAL_METHODS,
  PLATFORM_PROPERTIES,
  PLATFORM_CAPABILITIES,
  assertPlatformAdapter,
  resolvePlatform,
} = await import('./platform.js');
const { LevelConfig, FREE_LEVELS } = await import('./levels.js');
const { default: webPlatform } = await import('./platform-adapter.js');
const { default: appPlatform, PlatformUnavailableError } = await import('../../mobile/game/platform-adapter.js');

function fakeAdapter(overrides = {}) {
  const adapter = {
    isApp: false,
    hasAccount: true,
    hasLeaderboard: true,
    isLoggedIn: false,
    username: null,
    localProfiles: null,
  };
  for (const name of PLATFORM_METHODS) adapter[name] = async () => undefined;
  return Object.assign(adapter, overrides);
}

describe('platform interface', () => {
  it('lists every api.js and access-flow.js call the game needs', () => {
    for (const name of [
      'getAuthorizedLevelConfig', 'setCurrentLevelConfig', 'getCurrentLevelConfig',
      'incrementRequestGeneration', 'isStripeRedirect', 'validatePendingRecord',
      'postHighScore', 'postLevelScore', 'getScoreHistory', 'getBillingStatus',
      'login', 'logout', 'refresh', 'getLeaderboard', '_fetch',
      'postSpeedrunRun', 'getSpeedrunRecords', 'getSpeedrunLeaderboard',
    ]) {
      assert.ok(PLATFORM_METHODS.includes(name), name);
    }
    assert.equal(new Set(PLATFORM_METHODS).size, PLATFORM_METHODS.length);
    assert.deepEqual([...PLATFORM_PROPERTIES], ['isLoggedIn', 'username', 'localProfiles']);
    assert.deepEqual([...PLATFORM_CAPABILITIES], ['isApp', 'hasAccount', 'hasLeaderboard']);
  });

  it('lists the hero method apart from the personal ones', () => {
    assert.deepEqual([...HERO_METHODS], ['getActiveHeroSkin']);
    assert.ok(PLATFORM_METHODS.includes('getActiveHeroSkin'));
    assert.deepEqual([...PERSONAL_METHODS], ['getAccountAvailability', 'getBestScores', 'getCompletedLevels']);
    assert.equal(typeof webPlatform.getActiveHeroSkin, 'function');
    assert.equal(typeof appPlatform.getActiveHeroSkin, 'function');
  });

  it('routes every game-to-platform call through the adapter', async () => {
    const source = await readFile(new URL('./main.js', import.meta.url), 'utf8');
    const completionSource = await readFile(new URL('./level-completion.js', import.meta.url), 'utf8');
    const imports = source.match(/^import\s[^\n]*$/gm) || [];
    assert.ok(
      imports.some((line) => /from '\.\/platform\.js'/.test(line)),
      'main.js imports platform.js',
    );
    for (const line of imports) {
      assert.doesNotMatch(line, /from '\.\/api\.js'/, 'main.js must not import api.js');
      assert.doesNotMatch(line, /from '\.\/access-flow\.js'/, 'main.js must not import access-flow.js');
    }
    assert.match(source, /const platform = await resolvePlatform\(\);/);

    const calls = new Set(
      [...`${source}\n${completionSource}`.matchAll(/\bplatform\.([A-Za-z_]\w*)/g)]
        .map((match) => match[1])
        .filter((name) => name !== 'js'),
    );
    for (const name of calls) {
      assert.ok(
        PLATFORM_METHODS.includes(name)
          || PLATFORM_PROPERTIES.includes(name)
          || PLATFORM_CAPABILITIES.includes(name),
        `${name} is not part of the platform interface`,
      );
    }
    for (const name of [
      'getAuthorizedLevelConfig', 'getCurrentLevelConfig', 'setCurrentLevelConfig',
      'incrementRequestGeneration', 'isStripeRedirect', 'validatePendingRecord',
      'postHighScore', 'postLevelScore', 'getScoreHistory', 'getBillingStatus',
      'getLeaderboard', 'login', 'logout', 'isLoggedIn', 'username',
      'postSpeedrunRun', 'getSpeedrunRecords', 'getSpeedrunLeaderboard',
    ]) {
      assert.ok(calls.has(name), `${name} must go through the platform adapter`);
    }
  });

  it('accepts a complete fake adapter', () => {
    const fake = fakeAdapter();
    assert.equal(assertPlatformAdapter(fake), fake);
  });

  it('rejects an adapter that misses a method or capability', () => {
    const missingMethod = fakeAdapter();
    delete missingMethod.postLevelScore;
    assert.throws(() => assertPlatformAdapter(missingMethod), /postLevelScore/);

    const missingHero = fakeAdapter();
    delete missingHero.getActiveHeroSkin;
    assert.throws(() => assertPlatformAdapter(missingHero), /getActiveHeroSkin/);

    const missingCapability = fakeAdapter({ hasAccount: 'yes' });
    assert.throws(() => assertPlatformAdapter(missingCapability), /hasAccount/);

    assert.throws(() => assertPlatformAdapter(null), /must be an object/);
  });
});

describe('resolvePlatform', () => {
  it('resolves and validates the adapter from the supplied loader', async () => {
    const fake = fakeAdapter();
    const adapter = await resolvePlatform(async () => ({ default: fake }));
    assert.equal(adapter, fake);
  });

  it('rejects an invalid adapter from a loader', async () => {
    await assert.rejects(
      resolvePlatform(async () => fakeAdapter({ isApp: undefined })),
      /isApp/,
    );
  });

  it('resolves the web adapter by default', async () => {
    const adapter = await resolvePlatform();
    assert.equal(adapter, webPlatform);
    assert.equal(adapter.isApp, false);
    assert.equal(adapter.hasAccount, true);
    assert.equal(adapter.hasLeaderboard, true);
  });
});

describe('web platform adapter', () => {
  it('delegates account calls to the existing api.js routes', async () => {
    calls.length = 0;
    await webPlatform.login('ada', 'secret');
    assert.equal(calls[0].url, 'https://game.example/api/auth/login');
    assert.equal(calls[0].options.method, 'POST');
    assert.deepEqual(JSON.parse(calls[0].options.body), { username: 'ada', password: 'secret' });
    assert.equal(webPlatform.isLoggedIn, true);
    assert.equal(webPlatform.username, null); // the fake token is not a JWT

    await webPlatform.logout();
    assert.equal(calls[1].url, 'https://game.example/api/auth/logout');
    assert.equal(webPlatform.isLoggedIn, false);
  });

  it('addresses a client-side campaign by name and leaves Campaign I requests as they were', async () => {
    calls.length = 0;
    await webPlatform.postHighScore(900, 7, 3);
    assert.equal(calls[0].url, 'https://game.example/api/high-score');
    assert.deepEqual(JSON.parse(calls[0].options.body), { score: 900, level: 7, campaign: 3 });
    await webPlatform.postHighScore(900, 7, 1);
    assert.deepEqual(JSON.parse(calls[1].options.body), { score: 900, level: 7 });
    await webPlatform.getScoreHistory(2);
    assert.equal(calls[2].url, 'https://game.example/api/profile/score-history?campaign=2');
    await webPlatform.getLeaderboard(undefined, 3);
    assert.equal(calls[3].url, 'https://game.example/api/leaderboard?campaign=3');
    await webPlatform.getLeaderboard(2024, 2);
    assert.equal(calls[4].url, 'https://game.example/api/leaderboard?first_grade_year=2024&campaign=2');
    await webPlatform.getLeaderboard(2024);
    assert.equal(calls[5].url, 'https://game.example/api/leaderboard?first_grade_year=2024');
  });

  it('delegates score, history and billing calls to the existing api.js routes', async () => {
    calls.length = 0;
    await webPlatform.postHighScore(1234, 2);
    assert.equal(calls[0].url, 'https://game.example/api/high-score');
    assert.equal(calls[0].options.method, 'POST');
    assert.deepEqual(JSON.parse(calls[0].options.body), { score: 1234, level: 2 });

    await webPlatform.postLevelScore(3, 50, 'easy');
    assert.equal(calls[1].url, 'https://game.example/api/score');
    assert.deepEqual(JSON.parse(calls[1].options.body), { level: 3, score: 50, difficulty: 'easy' });

    await webPlatform.getScoreHistory();
    assert.equal(calls[2].url, 'https://game.example/api/profile/score-history');

    await webPlatform.getLeaderboard();
    assert.equal(calls[3].url, 'https://game.example/api/leaderboard');

    await webPlatform.getBillingStatus();
    assert.equal(calls[4].url, 'https://game.example/api/billing/status');

    await webPlatform.openBillingPortal();
    assert.equal(calls[5].url, 'https://game.example/api/billing/portal');
    assert.equal(calls[5].options.method, 'POST');

    await webPlatform.cancelSubscription();
    assert.equal(calls[6].url, 'https://game.example/api/billing/cancel');

    await webPlatform.redeemCode('FOUNDING');
    assert.equal(calls[7].url, 'https://game.example/api/billing/redeem');
    assert.deepEqual(JSON.parse(calls[7].options.body), { code: 'FOUNDING' });
  });

  it('serves free levels without a network call', async () => {
    calls.length = 0;
    const cfg = await webPlatform.getAuthorizedLevelConfig(0);
    assert.deepEqual(cfg, LevelConfig[0]);
    assert.equal(calls.length, 0);
  });

  it('delegates premium level access to the API', async () => {
    calls.length = 0;
    const cfg = await webPlatform.getAuthorizedLevelConfig(2);
    assert.equal(calls[0].url, 'https://game.example/api/levels/3');
    assert.deepEqual(cfg, { ok: true });
  });

  it('keeps the access-flow helpers working', () => {
    webPlatform.setCurrentLevelConfig({ level: 9 });
    assert.deepEqual(webPlatform.getCurrentLevelConfig(), { level: 9 });
    webPlatform.incrementRequestGeneration();
    assert.equal(webPlatform.isStripeRedirect('https://checkout.stripe.com/x', 'checkout.stripe.com'), true);
    assert.equal(webPlatform.isStripeRedirect('https://evil.example/x', 'checkout.stripe.com'), false);
    assert.equal(webPlatform.validatePendingRecord({
      levelIndex: 0, score: 10, difficulty: 'easy', timerMax: 30, maxHearts: 3,
    }), true);
    assert.equal(webPlatform.validatePendingRecord({ levelIndex: 0 }), false);
  });
});

describe('app platform adapter', () => {
  it('implements the whole interface and advertises app capabilities', () => {
    assert.equal(assertPlatformAdapter(appPlatform), appPlatform);
    assert.equal(appPlatform.isApp, true);
    assert.equal(appPlatform.hasAccount, false);
    assert.equal(appPlatform.hasLeaderboard, false);
    assert.equal(appPlatform.isLoggedIn, false);
    assert.equal(appPlatform.username, null);
  });

  it('keeps the free-level count equal across web, app and server', async () => {
    const { FREE_LEVEL_COUNT } = await import('../../mobile/game/platform-adapter.js');
    assert.equal(FREE_LEVEL_COUNT, FREE_LEVELS);
    const server = await readFile(new URL('../../app/entitlements.py', import.meta.url), 'utf8');
    assert.match(server, new RegExp(`^FREE_LEVELS = ${FREE_LEVELS}$`, 'm'));
  });

  it('serves levels 1-2 inline, leaves 3-6 to the bundle and locks the rest until entitled', async () => {
    assert.deepEqual(await appPlatform.getAuthorizedLevelConfig(0), LevelConfig[0]);
    assert.deepEqual(await appPlatform.getAuthorizedLevelConfig(1), LevelConfig[1]);
    // Free, so never the paywall; without the generated bundle the answer is "unavailable".
    await assert.rejects(
      appPlatform.getAuthorizedLevelConfig(FREE_LEVELS - 1),
      (error) => error.statusCode === 404 && error.code !== 'entitlement_required',
    );
    await assert.rejects(
      appPlatform.getAuthorizedLevelConfig(FREE_LEVELS),
      (error) => error instanceof PlatformUnavailableError && error.code === 'entitlement_required',
    );
  });

  it('reports no entitlement and explicitly rejects unavailable local storage', async () => {
    assert.equal((await appPlatform.getBillingStatus()).premium_access, false);
    await assert.rejects(appPlatform.getScoreHistory(), { code: 'storage_unavailable' });
    assert.deepEqual(await appPlatform.getLeaderboard(), []);
    assert.deepEqual(await appPlatform.postHighScore(10, 1), { saved: false });
    await assert.rejects(appPlatform.postLevelScore(1, 10, 'easy'), { code: 'storage_unavailable' });
  });

  it('validates pending records like the web adapter', () => {
    const record = { levelIndex: 2, score: 100, difficulty: 'medium', timerMax: 45, maxHearts: 4 };
    assert.equal(appPlatform.validatePendingRecord(record), webPlatform.validatePendingRecord(record));
    assert.equal(appPlatform.validatePendingRecord({ ...record, timerMax: 0 }), false);
  });

  it('rejects account, purchase and network methods', async () => {
    for (const name of ['login', 'register', '_fetch', 'startCheckout', 'deleteAccount']) {
      await assert.rejects(
        appPlatform[name](),
        (error) => error instanceof PlatformUnavailableError && error.code === 'platform_unavailable',
        name,
      );
    }
  });

  it('never touches the network', async () => {
    let networkCalls = 0;
    globalThis.fetch = async () => {
      networkCalls++;
      throw new Error('app adapter must not use the network');
    };
    try {
      await appPlatform.getAuthorizedLevelConfig(0);
      await appPlatform.getBillingStatus();
      await assert.rejects(appPlatform.getScoreHistory(), { code: 'storage_unavailable' });
      await appPlatform.postHighScore(1, 1);
      await assert.rejects(appPlatform.login('ada', 'secret'));
    } finally {
      globalThis.fetch = realFetch;
    }
    assert.equal(networkCalls, 0);
  });

  it('has no api.js/access-flow.js import and no network primitive', async () => {
    const source = await readFile(new URL('../../mobile/game/platform-adapter.js', import.meta.url), 'utf8');
    assert.doesNotMatch(source, /from '\.\/api\.js'/);
    assert.doesNotMatch(source, /from '\.\/access-flow\.js'/);
    assert.doesNotMatch(source, /\bfetch\s*\(/);
    assert.doesNotMatch(source, /\bXMLHttpRequest\b/);
    assert.doesNotMatch(source, /\bnavigator\.sendBeacon\b/);
  });
});
