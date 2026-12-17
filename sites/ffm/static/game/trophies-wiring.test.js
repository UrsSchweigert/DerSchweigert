import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const main = await readFile(new URL('./main.js', import.meta.url), 'utf8');

test('main.js feeds every answer, the combo and the level clear to the trophy run', () => {
  assert.match(main, /noteTrophyAnswer\(activeFiend, true\)/);
  assert.match(main, /noteTrophyAnswer\(activeFiend, false\)/);
  assert.match(main, /trophyRun\?\.combo\(state\.combo\)/);
  assert.match(main, /pendingTrophyRun = trophyRun\?\.finish\(/);
  assert.match(main, /await submitTrophies\(\);\s*await action\(\);/, 'a Campaign I clear is counted after the profile save');
  assert.match(main, /submitTrophies\(\);\s*\/\/ Campaign II and III/);
});

test('trophies are app-only and load on demand', () => {
  assert.match(main, /if \(platform\.isApp\) \{\s*Promise\.all\(\[import\('\.\/trophies\.js'\), import\('\.\/trophy-text\.js'\), import\('\.\/trophy-shelf\.js'\)\]\)/);
  assert.match(main, /trophyEngine && platform\.isApp && !practiceRun && !state\.isShapesMode/);
});

test('retries and practice never reach the tally', () => {
  const body = main.slice(main.indexOf('function noteTrophyAnswer'), main.indexOf('function clearedForTrophies'));
  assert.match(body, /requeued: Boolean\(fiend\.wasRequeued\)/);
});

test('the Players page and the title screen carry the trophy surfaces', async () => {
  const index = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  assert.doesNotMatch(index, /id="trophy-root"/, 'the Players page has no trophy summary any more');
  assert.match(index, /id="title-trophies"/);
  assert.doesNotMatch(main, /renderTrophySummary/);
  assert.match(main, /trophyFor: profile =>/);
  assert.match(main, /onOpenTrophies:/);
  assert.match(main, /renderTitleTrophies\(/);
});
