// placement.test.mjs — the app-only "find my starting level" check: the ladder, the store write,
// the dialog markup and the second card after "What is new".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  RUNGS, TOTAL_LEVELS, SLOW_MS, makeQuestion, placementLevel, createPlacementSession,
} from '../game/placement.js';
import { buildResultMarkup, buildQuestionMarkup, promptText } from '../game/placement-ui.js';
import { createProfileStore, PROFILE_KEY } from '../game/profile-store.js';
import { createFirstOpenNotice, buildPlacementCardMarkup } from '../game/first-open-notice.js';
import { GATED_ACTIONS } from '../game/parental-gate.js';
import { readFile } from 'node:fs/promises';

const questionFor = ({ level, seed }) => ({
  prompt: `L${level}-${seed}`, options: [{ key: 'a' }, { key: 'b' }, { key: 'c' }, { key: 'd' }], answer: 'a',
});

function drive(campaign, rightUntilRung) {
  const session = createPlacementSession({ campaign, seed: 99, questionFor });
  while (!session.done) {
    const q = session.question();
    const rungIndex = RUNGS[campaign].indexOf(q.level);
    session.answer(rungIndex < rightUntilRung ? q.answer : '');
  }
  return session.result();
}

test('every rung of every campaign yields four distinct options holding the answer', () => {
  for (const campaign of [1, 3]) {
    for (const level of RUNGS[campaign]) {
      for (let seed = 1; seed <= 200; seed++) {
        const q = makeQuestion({ campaign, level, seed });
        const keys = q.options.map((option) => option.key);
        assert.ok(keys.includes(q.answer), `c${campaign} L${level} seed ${seed}: answer missing`);
        assert.equal(new Set(keys).size, keys.length, `c${campaign} L${level} seed ${seed}: duplicate options`);
        assert.ok(keys.length >= 4);
      }
    }
  }
});

test('the ladder places a player between the last rung passed and the first failed', () => {
  assert.equal(drive(1, 0).level, 1, 'failing the first rung starts at level 1');
  assert.equal(drive(1, 8).level, 50, 'passing every rung starts at the last rung');
  const mid = drive(1, 3); // passed 1, 5, 10; failed 15
  assert.equal(mid.level, 10, 'the last rung passed, never a guess above it');
  assert.equal(mid.passedRungs, 3);
  assert.equal(placementLevel(RUNGS[2], 2), 6);
  for (const campaign of [1, 2, 3]) {
    for (let rungs = 0; rungs <= RUNGS[campaign].length; rungs++) {
      const { level } = drive(campaign, rungs);
      assert.ok(level >= 1 && level <= TOTAL_LEVELS[campaign]);
    }
  }
});

test('a right answer that takes too long does not count, the levels run on a clock', () => {
  const session = createPlacementSession({ campaign: 1, seed: 5 });
  assert.equal(session.answer(session.question().answer, SLOW_MS + 1), false);
  assert.equal(session.answer(session.question().answer, SLOW_MS), true, 'right at the limit still counts');
  const slow = createPlacementSession({ campaign: 1, seed: 6 });
  slow.answer(slow.question().answer, SLOW_MS + 1);
  slow.answer(slow.question().answer, SLOW_MS + 1);
  assert.equal(slow.done, true);
  assert.equal(slow.result().level, 1);
});

test('Campaign I asks through the injected generator when there is one', () => {
  const q = makeQuestion({ campaign: 1, level: 50, seed: 3, questionFor });
  assert.equal(q.prompt, 'L50-3');
});

test('two right answers pass a rung, two wrong fail it, a split asks a third', () => {
  const session = createPlacementSession({ campaign: 1, seed: 5 });
  session.answer(session.question().answer);
  session.answer('');
  assert.equal(session.done, false, 'one right and one wrong is not settled');
  assert.equal(session.question().level, 1, 'the tie-break is on the same rung');
  session.answer(session.question().answer);
  assert.equal(session.question().level, 5, 'two right moved up');
  session.answer(''); session.answer('');
  assert.equal(session.done, true);
  assert.equal(session.result().passedRungs, 1);
});

test('Campaign II asks through the injected generator and fails loudly without one', () => {
  assert.throws(() => makeQuestion({ campaign: 2, level: 1, seed: 1 }), /No question source/);
  assert.equal(makeQuestion({ campaign: 2, level: 6, seed: 3, questionFor }).prompt, 'L6-3');
});

test('markup: the result card names the level, bounds the stepper and explains an empty change', () => {
  const t = (key, vars = {}) => `${key}${Object.keys(vars).length ? JSON.stringify(vars) : ''}`;
  const open = buildResultMarkup({ translate: t, campaignName: 'Arithmetic', level: 12, total: 60, nextLevel: 1 });
  assert.match(open, /placement\.confirm\{&quot;level&quot;:12\}/);
  assert.match(open, /data-placement-action="confirm">/);
  const same = buildResultMarkup({ translate: t, campaignName: 'x', level: 3, total: 60, nextLevel: 9 });
  assert.match(same, /placement\.alreadyPast/);
  assert.match(same, /data-placement-action="confirm" disabled/);
  assert.match(buildResultMarkup({ translate: t, campaignName: 'x', level: 1, total: 60, nextLevel: 1 }), /data-placement-action="down"[^>]* disabled/);
  assert.match(buildResultMarkup({ translate: t, campaignName: 'x', level: 60, total: 60, nextLevel: 1 }), /data-placement-action="up"[^>]* disabled/);
  const q = buildQuestionMarkup({ translate: t, question: { prompt: '1 < 2', options: [{ key: '<script>' }] }, number: 2 });
  assert.ok(!q.toLowerCase().includes('<script'), 'option keys are escaped');
  assert.ok(q.includes('&lt;script&gt;'), 'and shown as text');
  assert.match(q, /data-placement-option=""/, 'there is always an "I do not know"');
  assert.equal(promptText({ promptKey: 'k', vars: { a: 1 } }, (key, vars) => key + vars.a), 'k1');
});

function profileStore() {
  const data = new Map();
  let id = 0;
  const backend = { get: async (k) => data.get(k) ?? null, set: async (k, v) => { data.set(k, v); } };
  return { data, store: createProfileStore(backend, { makeId: () => `p-${++id}` }) };
}

test('placeAt opens every level below the start, never closes one and survives a reload', async () => {
  const { store, data } = profileStore();
  const profile = await store.initialize();
  await store.recordLevel({ profileId: profile.id, completionId: 'c1', level: 1, score: 30 });
  const result = await store.placeAt({ profileId: profile.id, campaign: 1, level: 7 });
  assert.deepEqual(result.opened, [2, 3, 4, 5, 6]);
  assert.deepEqual((await store.getCompletedLevels(profile.id)).completed, [1, 2, 3, 4, 5, 6]);
  const lower = await store.placeAt({ profileId: profile.id, campaign: 1, level: 3 });
  assert.deepEqual(lower.opened, []);
  assert.deepEqual((await store.getCompletedLevels(profile.id)).completed, [1, 2, 3, 4, 5, 6], 'a lower start closes nothing');
  assert.deepEqual(JSON.parse(data.get(PROFILE_KEY)).profiles[0].placed, { 1: [2, 3, 4, 5, 6] });
  await assert.rejects(store.placeAt({ profileId: profile.id, campaign: 1, level: 61 }), { code: 'invalid_placement' });
  await assert.rejects(store.placeAt({ profileId: profile.id, campaign: 3, level: 31 }), { code: 'invalid_placement' });
});

test('Campaign II and III levels are returned to the caller, which keeps them on the device', async () => {
  const { store } = profileStore();
  const profile = await store.initialize();
  const result = await store.placeAt({ profileId: profile.id, campaign: 2, level: 5, cleared: [1, 2] });
  assert.deepEqual(result.opened, [3, 4]);
  assert.deepEqual((await store.getCompletedLevels(profile.id)).completed, [], 'Campaign I is untouched');
});

test('opened levels never earn trophies, until they are really played', async () => {
  const { store } = profileStore();
  const profile = await store.initialize();
  await store.placeAt({ profileId: profile.id, campaign: 1, level: 30 });
  const synced = await store.syncTrophies({ profileId: profile.id, cleared: {} });
  assert.deepEqual(synced.fresh, [], 'no retro grant and no milestone from levels nobody played');
  await store.recordLevel({ profileId: profile.id, completionId: 'real', level: 29, score: 100 });
  const after = await store.syncTrophies({ profileId: profile.id, cleared: {} });
  assert.ok(after.fresh.includes('firstClear') || after.record.earned.firstClear, 'a level really played counts');
});

test('the check sits behind the parental gate and the app hands over its focus trap', async () => {
  assert.ok(GATED_ACTIONS.includes('placement'));
  const main = await readFile(new URL('../../static/game/main.js', import.meta.url), 'utf8');
  assert.match(main, /createPlacementFlow\(\{[\s\S]*?gate,[\s\S]*?registerOverlay: gameplayModalFocus\.registerOverlay/);
  assert.match(main, /onPlacement: \(\) => \{\s*showTitlePage\('levels'\);/);
  const html = await readFile(new URL('../../static/index.html', import.meta.url), 'utf8');
  assert.match(html, /id="btn-find-level"[^>]*\shidden/, 'hidden until the app reveals it');
});

function fakeView() {
  const view = { markup: '', visible: false, handlers: {} };
  view.render = (markup, handlers = {}) => { view.markup = markup; view.handlers = handlers; };
  view.show = () => { view.visible = true; };
  view.hide = () => { view.visible = false; };
  view.focusContinue = () => {};
  return view;
}

function notice(extra = {}) {
  const view = fakeView();
  const data = new Map();
  const controller = createFirstOpenNotice({
    platform: {}, translate: (k) => k, getLocale: () => 'en', totalLevels: 60, view,
    backend: { isAvailable: () => true, get: async (k) => data.get(k) ?? null, set: async (k, v) => { data.set(k, v); } },
    probe: async () => 2, doc: null, ...extra,
  });
  return { controller, view };
}

test('a second card follows "What is new" and leads to the check', async () => {
  let placed = 0;
  const { controller, view } = notice({ onPlacement: () => { placed += 1; } });
  assert.equal(await controller.maybeShow(), true);
  assert.match(view.markup, /data-notice-action="continue"/);
  await view.handlers.continue();
  assert.equal(view.visible, true, 'the notice stays up for the second card');
  assert.match(view.markup, /data-notice-action="place"/);
  assert.match(view.markup, /notice\.placement\.title/);
  assert.equal(await controller.store.isAcknowledged(), true, 'card one is acknowledged at once');
  view.handlers.place();
  assert.equal(view.visible, false);
  assert.equal(placed, 1);
});

test('"Not now" on the second card closes it without opening the check', async () => {
  let placed = 0;
  const { controller, view } = notice({ onPlacement: () => { placed += 1; } });
  await controller.maybeShow();
  await view.handlers.continue();
  view.handlers.later();
  assert.equal(view.visible, false);
  assert.equal(placed, 0);
});

test('without the hook, or when reopened from "What is free?", the notice is one card', async () => {
  const single = notice();
  await single.controller.maybeShow();
  await single.view.handlers.continue();
  assert.equal(single.view.visible, false);
  const reopened = notice({ onPlacement: () => {} });
  await reopened.controller.open();
  await reopened.view.handlers.continue();
  assert.equal(reopened.view.visible, false, 'only the first-open path offers the second card');
  assert.match(buildPlacementCardMarkup({ translate: (k) => k }), /data-notice-action="later"/);
});

test('markup: an answer past the open levels says so and the stepper stops at the open limit', () => {
  const t = (key, vars = {}) => `${key}${Object.keys(vars).length ? JSON.stringify(vars) : ''}`;
  const capped = buildResultMarkup({ translate: t, campaignName: 'x', level: 6, total: 60, nextLevel: 1, limit: 6, suggested: 25 });
  assert.match(capped, /placement\.capped\{&quot;suggested&quot;:25,&quot;level&quot;:6\}/);
  assert.match(capped, /data-placement-action="up"[^>]* disabled/);
  const free = buildResultMarkup({ translate: t, campaignName: 'x', level: 4, total: 60, nextLevel: 1, limit: 6, suggested: 4 });
  assert.doesNotMatch(free, /placement\.capped/);
});

function fakeDom() {
  const host = {
    style: {}, attrs: {}, removed: false, html: '',
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener() {}, focus() {}, remove() { this.removed = true; },
    querySelector() { return null; },
    set innerHTML(value) { this.html = value; this.cache = new Map(); },
    get innerHTML() { return this.html; },
    querySelectorAll(selector) {
      if (!selector.includes('[data-')) return [];
      const attr = /\[(data-[\w-]+)\]/.exec(selector)[1];
      const key = attr.replace('data-', '').replace(/-(\w)/g, (_, c) => c.toUpperCase());
      const found = [...this.html.matchAll(new RegExp(`<button[^>]*${attr}="([^"]*)"[^>]*>`, 'g'))];
      return found.map((m) => {
        const id = `${attr}=${m[1]}`;
        if (!this.cache.has(id)) {
          const button = { dataset: { [key]: m[1].replace(/&quot;/g, '"') }, handlers: [], addEventListener(_, fn) { this.handlers.push(fn); }, click: () => button.handlers.forEach((fn) => fn()) };
          this.cache.set(id, button);
        }
        return this.cache.get(id);
      });
    },
  };
  return { host, doc: { body: { appendChild() {} }, createElement: () => host } };
}

test('the flow caps the start at the highest open level and opens everything below it', async () => {
  const { createPlacementFlow } = await import('../game/placement-ui.js');
  const { host, doc } = fakeDom();
  const applied = [];
  const flow = createPlacementFlow({
    doc, translate: (key) => key, gate: async () => true, gateUi: {},
    questionFor,
    getContext: async () => ({ name: 'Arithmetic', nextLevel: 1, reachable: 3 }),
    apply: async (input) => { applied.push(input); return { opened: [], startLevel: input.level }; },
  });
  assert.equal(await flow.open({ campaign: 2 }), true);
  const click = (selector, value) => { const hit = host.querySelectorAll(selector).find((b) => Object.values(b.dataset)[0] === value); assert.ok(hit, `no ${selector}=${value} in ${host.html.slice(0, 300)}`); hit.click(); };
  click('[data-placement-action]', 'start');
  // Answer every question right until the ladder is finished: the suggestion is the top rung.
  for (let guard = 0; guard < 80 && !/placement\.resultTitle/.test(host.html); guard++) click('[data-placement-option]', 'a');
  assert.match(host.html, /placement\.capped/);
  assert.match(host.html, /placement\.confirm/);
  click('[data-placement-action]', 'confirm');
  await new Promise((resolve) => setImmediate(resolve));
  assert.deepEqual(applied, [{ campaign: 2, level: 3 }], 'the start is the highest open level, not the suggested one');
});

test('main.js tells the flow how far this player can open', async () => {
  const main = await readFile(new URL('../../static/game/main.js', import.meta.url), 'utf8');
  assert.match(main, /getContext: async \(campaign\) => \{[\s\S]*?probeFreeLevels\(platform[\s\S]*?freeLevels[\s\S]*?reachable \}/);
});

test('main.js feeds Campaign I its real level configs through the real generator', async () => {
  const main = await readFile(new URL('../../static/game/main.js', import.meta.url), 'utf8');
  assert.match(main, /import\('\.\/level-data\.js'\)/);
  assert.match(main, /LEVEL_DATA\.levels\.find\(\(entry\) => entry\.level === level\)[\s\S]*?generateProblem\(level - 1, seed, config\)/);
});
