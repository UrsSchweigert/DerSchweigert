import test from 'node:test';
import assert from 'node:assert/strict';
import { effectiveShowcase } from '../game/trophy-shelf.js';
import { emptyRecord } from '../game/trophies.js';
import { medallionSvg, GLYPH_IDS } from '../game/trophy-art.js';
import { existsSync } from 'node:fs';

const rec = (earned, showcase = []) => ({ ...emptyRecord(), earned, showcase });
const at = (d) => ({ at: `2026-12-${d}T10:00:00.000Z`, src: 'live' });

test('a player without a chosen showcase gets their own best three, never someone else\'s', () => {
  const mia = rec({ 'add.bronze': at('01'), 'add.silver': at('02'), firstClear: at('03'), fireball: at('04'), lastHeart: at('05') });
  const leo = rec({ 'add.bronze': at('01') });
  assert.deepEqual(effectiveShowcase(mia), ['lastHeart', 'fireball', 'firstClear']);
  assert.deepEqual(effectiveShowcase(leo), ['add.bronze']);
  assert.deepEqual(effectiveShowcase(rec({})), []);
});

test('a chosen showcase wins, and ids that are no longer earned are dropped', () => {
  const r = rec({ 'add.bronze': at('01'), fireball: at('02') }, ['add.bronze', 'dragon']);
  assert.deepEqual(effectiveShowcase(r), ['add.bronze']);
});

test('every glyph has painted art on disk and an earned medallion uses it; a locked one stays a vector outline', () => {
  for (const g of GLYPH_IDS) {
    assert.ok(existsSync(new URL(`../../static/game/trophies/${g}.webp`, import.meta.url)), g);
    assert.match(medallionSvg({ glyph: g, kind: 'gold', earned: true }), new RegExp(`game/trophies/${g}\\.webp`));
    assert.doesNotMatch(medallionSvg({ glyph: g, kind: 'gold', earned: false }), /<image/);
  }
});
