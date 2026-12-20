import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ENTRIES } from './entries.js';
import { emblemOf, flagsOf, campaignsOf, EMBLEM_FILES } from './emblems.js';

const here = fileURLToPath(new URL('.', import.meta.url));

test('every emblem and pennant the book can show is a file that exists', () => {
  for (const rel of EMBLEM_FILES) assert.ok(fs.existsSync(new URL(rel, import.meta.url)), rel);
});

test('every entry gets an emblem from the table and a pennant for each campaign it is relevant in', () => {
  for (const e of ENTRIES) {
    assert.match(emblemOf(e), /\.webp$/, e.id);
    const camps = campaignsOf(e);
    assert.ok(camps.length >= 1, `${e.id} is relevant in at least one campaign`);
    assert.deepEqual(flagsOf(e).map(f => f.match(/campaign-flag-(\d)/)[1]), camps.map(String), e.id);
    if (e.campaign > 0) assert.deepEqual(camps, [e.campaign], e.id);
  }
  assert.deepEqual(campaignsOf(ENTRIES.find(e => e.id === 'c0-glossar')), [1, 2, 3]);
});

test('an unknown id falls back to its campaign emblem and cannot reach the markup', () => {
  assert.match(emblemOf({ id: '"><script>', campaign: 3 }), /trophies\/angle\.webp$/);
  assert.match(emblemOf({ id: 'x', campaign: 9 }), /trophies\/book\.webp$/);
  assert.ok(here.length > 0);
});
