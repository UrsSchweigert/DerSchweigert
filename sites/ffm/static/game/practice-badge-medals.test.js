import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBadgeMedal, hasMedalMark } from './practice-badge-medals.js';
import { readFileSync } from 'node:fs';

test('every practice badge in the dictionary has its own medal mark', () => {
  const source = readFileSync(new URL('./i18n.js', import.meta.url), 'utf8');
  const ids = [...source.matchAll(/'practice\.badge\.([a-z0-9-]+)'/g)].map((m) => m[1]);
  assert.ok(ids.length >= 10);
  for (const id of ids) assert.ok(hasMedalMark(id), `${id} needs a medal mark`);
});

test('a medal is a decorative svg and an unknown id cannot inject markup', () => {
  const medal = buildBadgeMedal('practice-addition');
  assert.match(medal, /^<svg [^>]*aria-hidden="true"/);
  const hostile = buildBadgeMedal('"><script>alert(1)</script>');
  assert.ok(!hostile.includes('script'));
  assert.equal(hasMedalMark('toString'), false);
});

test('the practice menu has a name line for the tapped medal, and the medals are buttons in one row', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /id="practice-badge-name"[^>]*aria-live="polite"/);
  const main = readFileSync(new URL('./main.js', import.meta.url), 'utf8');
  assert.match(main, /createElement\('button'\)[\s\S]{0,400}practice-badge/);
  const css = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
  assert.match(css, /#practice-badges \{[^}]*flex-wrap: nowrap/);
});
