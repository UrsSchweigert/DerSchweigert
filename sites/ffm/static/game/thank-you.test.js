import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { showThankYou } from './thank-you.js';
import { createStoryIntro, STORY_SCENES_ENABLED } from './story-intro.js';

class El {
  constructor(tag) { this.tag = tag; this.children = []; this.listeners = {}; this.attrs = {}; this.className = ''; this.textContent = ''; }
  append(...c) { this.children.push(...c); }
  setAttribute(k, v) { this.attrs[k] = v; }
  addEventListener(n, f) { (this.listeners[n] ??= []).push(f); }
  focus() {}
  remove() { this.removed = true; }
  click() { for (const f of this.listeners.click ?? []) f(); }
  find(cls) { return this.className.split(' ').includes(cls) ? this : this.children.map((c) => c.find?.(cls)).find(Boolean); }
}
const fakeDoc = () => {
  const doc = { body: new El('body'), listeners: {}, createElement: (t) => new El(t),
    addEventListener(n, f) { (this.listeners[n] ??= []).push(f); }, removeEventListener(n, f) { this.listeners[n] = (this.listeners[n] ?? []).filter((x) => x !== f); } };
  return doc;
};
const t = (key, vars = {}) => `${key}${vars.levels ? `:${vars.levels}` : ''}`;

test('the thank-you card names the campaign, carries its level count and resolves on Continue', async () => {
  const doc = fakeDoc();
  const done = showThankYou({ doc, t, campaign: 2, levels: 40 });
  const overlay = doc.body.children[0];
  assert.equal(overlay.attrs.role, 'dialog');
  assert.equal(overlay.find('thank-you-campaign').textContent, 'campaign.switch.eyebrow2: campaign.switch.title2');
  assert.equal(overlay.find('thank-you-body').textContent, 'thanks.body:40');
  assert.match(overlay.find('thank-you-flag').src, /campaign-flag-2\.webp$/);
  assert.equal(overlay.find('thank-you-numeral').textContent, 'II');
  let settled = false;
  done.then(() => { settled = true; });
  await Promise.resolve();
  assert.equal(settled, false, 'it waits for the player');
  overlay.find('thank-you-close').click();
  await done;
  assert.equal(overlay.removed, true);
  assert.deepEqual(doc.listeners.keydown, [], 'the key listener is gone');
});

test('a card that cannot be built never blocks the victory screen', async () => {
  await showThankYou({ doc: { body: null, createElement: () => { throw new Error('no dom'); } }, t, campaign: 1, levels: 60 });
});

test('the story scenes are switched off, but stay in the code', async () => {
  assert.equal(STORY_SCENES_ENABLED, false);
  const played = [];
  const marks = new Map();
  const storage = { getItem: (k) => marks.get(k) ?? null, setItem: (k, v) => marks.set(k, v) };
  const off = createStoryIntro({ play: async (id) => { played.push(id); return id; }, sceneForLevel: async () => 'act-1', storage, enabled: STORY_SCENES_ENABLED });
  assert.equal(await off.playOnOpen(), null);
  assert.equal(await off.playBeforeLevel(1), null);
  assert.equal(await off.playBeforeLevel(11), null);
  assert.equal(await off.playFinish(), null);
  assert.equal(await off.replay(), null);
  assert.deepEqual(played, []);
  assert.equal(marks.size, 0, 'nothing is marked seen, so the reworked story still shows as a first time');
  const on = createStoryIntro({ play: async (id) => { played.push(id); return id; }, sceneForLevel: async () => 'act-1', storage });
  await on.playOnOpen();
  assert.deepEqual(played, ['intro'], 'the controller itself still works when enabled');
});

test('main wires the switch and the card, and the scene files are still there', async () => {
  const main = await readFile(new URL('./main.js', import.meta.url), 'utf8');
  assert.match(main, /createStoryIntro\(\{\s*enabled: STORY_SCENES_ENABLED,/);
  assert.match(main, /await showThankYou\(\{ t, campaign: campaignIdOf\(state\), levels: totalLevelsOf\(state\) \}\);\s*\}\s*triggerGameOver\(true\);/);
  const index = JSON.parse(await readFile(new URL('../story/scenes/index.json', import.meta.url), 'utf8'));
  assert.ok(index.scenes.length >= 7, 'the intro, six acts and the finish are kept for the rework');
});
