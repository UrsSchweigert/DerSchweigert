// review-prompt.test.mjs — the app-only App Store rating request.
//
// Pins: the offer thresholds (4 levels in Campaign I, 2 in Campaign II), the
// parental gate in front of the system sheet, no further pop-up once a parent
// has rated, the snooze and the cap, and a settings button that still works
// after the pop-up has retired.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  APP_STORE_ID, MAX_ASKS, REVIEW_AFTER_LEVEL, WRITE_REVIEW_URL, REVIEW_KEY, SNOOZE_DAYS, STRINGS, buildReviewMarkup,
  createReviewPlugin, createReviewPrompt, createReviewStore, reviewText, shouldOffer,
} from '../game/review-prompt.js';
import { GATED_ACTIONS } from '../game/parental-gate.js';

const DAY = 24 * 60 * 60 * 1000;
const NOW = Date.parse('2026-12-07T12:00:00Z');

function backend(initial = {}) {
  const data = new Map(Object.entries(initial));
  return { data, isAvailable: () => true, async get(k) { return data.get(k) ?? null; }, async set(k, v) { data.set(k, v); } };
}

function fakeDoc() {
  const listeners = [];
  const buttons = {};
  const host = {
    className: '', style: {}, innerHTML: '', removed: false,
    setAttribute() {}, addEventListener() {}, remove() { this.removed = true; },
    querySelector(selector) {
      const action = /data-review-action="(\w+)"/.exec(selector)?.[1];
      buttons[action] ??= { handlers: {}, addEventListener(type, fn) { this.handlers[type] = fn; }, focus() {} };
      return buttons[action];
    },
  };
  return {
    host, buttons, listeners,
    doc: { body: { appendChild(el) { listeners.push(el); } }, createElement: () => host },
  };
}

function fixture({ gateResult = true, stored = null, plugin } = {}) {
  const opened = [];
  const store = backend(stored ? { [REVIEW_KEY]: JSON.stringify({ version: 1, ...stored }) } : {});
  const calls = { gate: [], review: 0, opened };
  const view = fakeDoc();
  const prompt = createReviewPrompt({
    backend: store,
    plugin: plugin ?? { isAvailable: () => true, async requestReview() { calls.review += 1; } },
    gateUi: {},
    gate: async (options) => { calls.gate.push(options.action); return gateResult; },
    doc: view.doc,
    now: () => NOW,
    openUrl: (url) => opened.push(url),
  });
  return { prompt, store, calls, view };
}

const saved = (store) => JSON.parse(store.data.get(REVIEW_KEY));

test('the pop-up waits for 4 levels in Campaign I and 2 in Campaign II', () => {
  assert.deepEqual({ ...REVIEW_AFTER_LEVEL }, { 1: 4, 2: 2 });
  const fresh = { rated: false, asks: 0, lastAskedAt: null };
  assert.equal(shouldOffer(fresh, { campaign: 1, level: 3, now: NOW }), false);
  assert.equal(shouldOffer(fresh, { campaign: 1, level: 4, now: NOW }), true);
  assert.equal(shouldOffer(fresh, { campaign: 2, level: 1, now: NOW }), false);
  assert.equal(shouldOffer(fresh, { campaign: 2, level: 2, now: NOW }), true);
  assert.equal(shouldOffer(fresh, { campaign: 3, level: 9, now: NOW }), false);
});

test('a player who has rated is never offered the pop-up again', () => {
  const rated = { rated: true, asks: 1, lastAskedAt: new Date(NOW - 999 * DAY).toISOString() };
  assert.equal(shouldOffer(rated, { campaign: 1, level: 30, now: NOW }), false);
});

test('Not now snoozes for the spacing window, and the offer retires after the cap', () => {
  const recent = { rated: false, asks: 1, lastAskedAt: new Date(NOW - (SNOOZE_DAYS - 1) * DAY).toISOString() };
  const old = { ...recent, lastAskedAt: new Date(NOW - (SNOOZE_DAYS + 1) * DAY).toISOString() };
  assert.equal(shouldOffer(recent, { campaign: 1, level: 5, now: NOW }), false);
  assert.equal(shouldOffer(old, { campaign: 1, level: 5, now: NOW }), true);
  assert.equal(shouldOffer({ ...old, asks: MAX_ASKS }, { campaign: 1, level: 5, now: NOW }), false);
});

test('maybeOffer shows the card once, counts the ask and does not stack', async () => {
  const { prompt, store, view } = fixture();
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 3 }), false);
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 4 }), true);
  assert.deepEqual(saved(store), { version: 1, rated: false, asks: 1, lastAskedAt: new Date(NOW).toISOString() });
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 5 }), false);
  view.buttons.later.handlers.click();
  assert.equal(view.host.removed, true);
  // Closed, but the ask was spent: the snooze now holds it back.
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 6 }), false);
});

test('Rate runs the parental gate, requests the review and marks the install rated', async () => {
  const { prompt, store, calls, view } = fixture();
  await prompt.maybeOffer({ campaign: 2, level: 2 });
  await view.buttons.rate.handlers.click();
  assert.deepEqual(calls.gate, ['review']);
  assert.equal(calls.review, 1);
  assert.equal(saved(store).rated, true);
  assert.equal(view.host.removed, true);
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 40 }), false);
});

test('a failed gate requests nothing and leaves the card up', async () => {
  const { prompt, store, calls, view } = fixture({ gateResult: false });
  await prompt.maybeOffer({ campaign: 1, level: 4 });
  await view.buttons.rate.handlers.click();
  assert.equal(calls.review, 0);
  assert.equal(saved(store).rated, false);
  assert.equal(view.host.removed, false);
});

test('the settings button works after the pop-up retired and after rating', async () => {
  const { prompt, calls } = fixture({ stored: { rated: true, asks: MAX_ASKS, lastAskedAt: null } });
  assert.equal(await prompt.rate(), true);
  assert.equal(calls.review, 1);
  assert.deepEqual(calls.gate, ['review']);
});

test('the settings route goes through the gate to the App Store review page', async () => {
  assert.equal(APP_STORE_ID, '6832570305');
  const { prompt, calls, store } = fixture({ stored: { rated: true, asks: MAX_ASKS, lastAskedAt: null } });
  assert.equal(await prompt.rate({ viaStore: true }), true);
  assert.deepEqual(calls.gate, ['review']);
  assert.deepEqual(calls.opened, [WRITE_REVIEW_URL]);
  assert.equal(calls.review, 0);
  assert.match(WRITE_REVIEW_URL, /id6832570305\?action=write-review$/);
  assert.equal(saved(store).rated, true);
  const denied = fixture({ gateResult: false });
  assert.equal(await denied.prompt.rate({ viaStore: true }), false);
  assert.deepEqual(denied.calls.opened, []);
});

test('without the native plugin nothing is offered and the button stays hidden', async () => {
  const gone = { isAvailable: () => false };
  const { prompt } = fixture({ plugin: gone });
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 9 }), false);
  assert.equal(await prompt.rate(), false);
  const button = { hidden: true, addEventListener() {} };
  assert.equal(prompt.bindSettingsButton(button), null);
  assert.equal(button.hidden, true);
});

test('a corrupt or unavailable store reads as never asked and does not throw', async () => {
  assert.deepEqual(await createReviewStore(backend({ [REVIEW_KEY]: '{nope' })).read(), { rated: false, asks: 0, lastAskedAt: null });
  assert.equal(await createReviewStore(null).write({ rated: true }), false);
});

test('the plugin adapter reads Capacitor.Plugins lazily', async () => {
  assert.equal(createReviewPlugin({}).isAvailable(), false);
  let called = false;
  const plugin = createReviewPlugin({ Capacitor: { Plugins: { InAppReview: { requestReview: async () => { called = true; } } } } });
  assert.equal(plugin.isAvailable(), true);
  await plugin.requestReview();
  assert.equal(called, true);
});

test('copy is bilingual and the markup escapes nothing it should not', () => {
  for (const [key, entry] of Object.entries(STRINGS)) {
    assert.ok(entry.en && entry.de, `${key} needs en and de`);
  }
  assert.match(buildReviewMarkup({ locale: 'de' }), /Bewerten/);
  assert.equal(reviewText('review.settings', 'fr'), 'Rate Arithmo Slayer');
  assert.ok(GATED_ACTIONS.includes('review'));
});

test('the app wires the prompt: plugin dependency, level-clear trigger and settings button', async () => {
  const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
  const pkg = JSON.parse(await read('../package.json'));
  assert.ok(pkg.dependencies['@capacitor-community/in-app-review']);
  assert.match(await read('../ios/App/CapApp-SPM/Package.swift'), /in-app-review/);
  const main = await read('../../static/game/main.js');
  assert.match(main, /reviewPrompt\?\.maybeOffer\(/);
  assert.match(main, /bindSettingsButton\(document\.getElementById\('rate-app-link'\)\)/);
  assert.match(await read('../../static/index.html'), /id="rate-app-link"[^>]*hidden/);
});

test('the card joins the gameplay focus trap and leaves it again', async () => {
  // Opened over the level-clear dialog, the trap makes every other body child
  // inert; a card that does not register is visible but cannot be tapped.
  const events = [];
  const view = fakeDoc();
  const prompt = createReviewPrompt({
    backend: backend(),
    plugin: { isAvailable: () => true, async requestReview() {} },
    gateUi: {},
    gate: async () => true,
    doc: view.doc,
    now: () => NOW,
    registerOverlay: (el) => { events.push(['register', el === view.host]); return () => events.push(['unregister']); },
  });
  assert.equal(await prompt.maybeOffer({ campaign: 1, level: 5 }), true);
  assert.deepEqual(events, [['register', true]]);
  view.buttons.later.handlers.click();
  assert.deepEqual(events, [['register', true], ['unregister']]);
  assert.equal(view.host.removed, true);
});

test('main.js hands the focus trap to the rate card and its parental gate', async () => {
  const source = await readFile(new URL('../../static/game/main.js', import.meta.url), 'utf8');
  const block = source.slice(source.indexOf('reviewPrompt = createReviewPrompt({'));
  const call = block.slice(0, block.indexOf('});'));
  assert.match(call, /createDomGateUi\(\{[^}]*registerOverlay: gameplayModalFocus\.registerOverlay/);
  assert.match(call, /\n\s+registerOverlay: gameplayModalFocus\.registerOverlay,/);
});
