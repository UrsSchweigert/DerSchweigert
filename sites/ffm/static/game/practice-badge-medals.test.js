import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBadgeMedal, hasMedalMark, MEDAL_ART_IDS, PRACTICE_BADGE_ORDER } from './practice-badge-medals.js';
import { readFileSync, statSync } from 'node:fs';

test('every practice badge in the dictionary has its own medal mark', () => {
  const source = readFileSync(new URL('./i18n.js', import.meta.url), 'utf8');
  const ids = [...source.matchAll(/'practice\.badge\.([a-z0-9-]+)'/g)].map((m) => m[1]);
  assert.ok(ids.length >= 10);
  for (const id of ids) assert.ok(hasMedalMark(id), `${id} needs a medal mark`);
});

test('a medal is a decorative image, its art file exists and stays small, and an unknown id cannot inject markup', () => {
  const medal = buildBadgeMedal('practice-addition');
  assert.match(medal, /^<img [^>]*src="game\/practice-medals\/practice-addition\.webp" alt=""/);
  for (const id of MEDAL_ART_IDS) {
    const size = statSync(new URL(`./practice-medals/${id}.webp`, import.meta.url)).size;
    assert.ok(size > 0 && size < 20 * 1024, `${id} art is present and small`);
  }
  assert.match(buildBadgeMedal('nope'), /^<svg /);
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
  assert.doesNotMatch(css, /#practice-badges \{[^}]*overflow-x: auto/, 'the medals fit the row, they do not scroll');
});

test('every badge the menu always shows has a medal and a requirement text in both languages', () => {
  const source = readFileSync(new URL('./i18n.js', import.meta.url), 'utf8');
  assert.equal(PRACTICE_BADGE_ORDER.length, 9);
  for (const id of PRACTICE_BADGE_ORDER) {
    assert.ok(hasMedalMark(id), `${id} has art`);
    const entry = source.match(new RegExp(`'practice\\.badgeNeed\\.${id}': \\{\\s*en: '[^']+',\\s*de: '[^']+',`));
    assert.ok(entry, `${id} needs an English and a German requirement`);
  }
  assert.ok(!PRACTICE_BADGE_ORDER.includes('practice-basics'), 'the unreachable fallback badge is not listed');
});
