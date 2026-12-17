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
  assert.match(main, /if \(platform\.isApp\) \{\s*Promise\.all\(\[import\('\.\/trophies\.js'\), import\('\.\/trophy-text\.js'\)\]\)/);
  assert.match(main, /trophyEngine && platform\.isApp && !practiceRun && !state\.isShapesMode/);
});

test('retries and practice never reach the tally', () => {
  const body = main.slice(main.indexOf('function noteTrophyAnswer'), main.indexOf('function clearedForTrophies'));
  assert.match(body, /requeued: Boolean\(fiend\.wasRequeued\)/);
});
