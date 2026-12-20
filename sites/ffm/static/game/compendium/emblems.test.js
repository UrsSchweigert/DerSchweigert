import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ENTRIES } from './entries.js';
import { emblemOf, flagOf, EMBLEM_FILES } from './emblems.js';

const here = fileURLToPath(new URL('.', import.meta.url));

test('every emblem and pennant the book can show is a file that exists', () => {
  for (const rel of EMBLEM_FILES) assert.ok(fs.existsSync(new URL(rel, import.meta.url)), rel);
});

test('every entry gets an emblem from the table, and campaign entries get their pennant', () => {
  for (const e of ENTRIES) {
    assert.match(emblemOf(e), /\.webp$/, e.id);
    if (e.campaign > 0) assert.match(flagOf(e), new RegExp(`campaign-flag-${e.campaign}\\.webp$`), e.id);
    else assert.equal(flagOf(e), null, e.id);
  }
});

test('an unknown id falls back to its campaign emblem and cannot reach the markup', () => {
  assert.match(emblemOf({ id: '"><script>', campaign: 3 }), /trophies\/angle\.webp$/);
  assert.match(emblemOf({ id: 'x', campaign: 9 }), /trophies\/book\.webp$/);
  assert.ok(here.length > 0);
});
