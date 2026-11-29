// The store pack recipe has to stay in step with itself: the capture script
// writes files, captions.json names them, and the copy tables describe them.
// Renaming a shot in one place only is the failure this guards against.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

const SCRIPT = '../marketing-pack/tools/build.py';
const CAPTIONS = '../marketing-pack/copy/captions.json';
const README = '../marketing-pack/README.md';
const COPY = { de: '../marketing-pack/copy/de.md', en: '../marketing-pack/copy/en.md' };

async function captureStems() {
  const script = await read(SCRIPT);
  const stems = [...script.matchAll(/out_dir \/ "([^"]+)\.png"/g)].map((match) => match[1]);
  assert.ok(stems.length > 0, 'build.py should name its captures');
  return stems;
}

test('every capture has a caption and alt text in both languages', async () => {
  const stems = await captureStems();
  const captions = JSON.parse(await read(CAPTIONS));

  assert.deepEqual(captions.order, stems, 'captions.order should follow the capture order');
  for (const stem of stems) {
    for (const locale of Object.keys(COPY)) {
      const shot = captions.shots[stem]?.[locale];
      assert.ok(shot?.caption, `${stem}.${locale} caption`);
      assert.ok(shot?.alt, `${stem}.${locale} alt`);
    }
  }
});

test('no caption describes a shot the script no longer writes', async () => {
  const stems = new Set(await captureStems());
  const captions = JSON.parse(await read(CAPTIONS));
  const orphans = Object.keys(captions.shots).filter((stem) => !stems.has(stem));
  assert.deepEqual(orphans, [], 'captions.json holds stale shots');
});

test('the pack README and the copy tables list every shot', async () => {
  const stems = await captureStems();
  const readme = await read(README);
  for (const stem of stems) {
    assert.ok(readme.includes(`\`${stem}.png\``), `README lists ${stem}`);
  }
  for (const [locale, path] of Object.entries(COPY)) {
    const copy = await read(path);
    for (const stem of stems) {
      assert.ok(copy.includes(`\`${stem}\``), `${locale}.md lists ${stem}`);
    }
  }
});
