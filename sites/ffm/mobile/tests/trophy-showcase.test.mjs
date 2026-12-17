import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { effectiveShowcase } from '../game/trophy-shelf.js';
import { emptyRecord } from '../game/trophies.js';
import { medallionSvg, GLYPH_IDS } from '../game/trophy-art.js';

const rec = (earned, showcase = []) => ({ ...emptyRecord(), earned, showcase });
const at = (d, h = '10') => ({ at: `2026-12-${d}T${h}:00:00.000Z`, src: 'live' });

test('the showcase is the player\'s own three freshest trophies, newest first, never chosen by hand', () => {
  const mia = rec({ 'add.bronze': at('01'), 'add.silver': at('02'), firstClear: at('03'), fireball: at('04'), lastHeart: at('05') }, ['add.bronze']);
  assert.deepEqual(effectiveShowcase(mia), ['lastHeart', 'fireball', 'firstClear'], 'a stored choice is ignored');
  assert.deepEqual(effectiveShowcase(rec({ 'add.bronze': at('01') })), ['add.bronze']);
  assert.deepEqual(effectiveShowcase(rec({})), []);
});

test('trophies found in one run share a time: the rarer shows first, and the order is stable', () => {
  const run = rec({ 'add.bronze': at('06'), firstClear: at('06'), fireball: at('06'), 'add.silver': at('01') });
  assert.deepEqual(effectiveShowcase(run), ['fireball', 'firstClear', 'add.bronze']);
});

test('every glyph has painted art on disk and an earned medallion uses it; a locked one stays a vector outline', () => {
  for (const g of GLYPH_IDS) {
    assert.ok(existsSync(new URL(`../../static/game/trophies/${g}.webp`, import.meta.url)), g);
    assert.match(medallionSvg({ glyph: g, kind: 'gold', earned: true }), new RegExp(`game/trophies/${g}\\.webp`));
    assert.doesNotMatch(medallionSvg({ glyph: g, kind: 'gold', earned: false }), /<image/);
  }
});
