import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// @capacitor/cli still asks for tar 7, which has open advisories that are only
// fixed in 8. package.json overrides it; drop both once Capacitor moves to 8.
test('every locked copy of tar is version 8 or newer', async () => {
  const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
  const versions = Object.entries(lock.packages)
    .filter(([path]) => path.endsWith('node_modules/tar'))
    .map(([, entry]) => entry.version);
  assert.ok(versions.length > 0, 'tar is no longer locked: remove the override and this test');
  for (const version of versions) {
    assert.ok(Number(version.split('.')[0]) >= 8, `tar ${version} is locked`);
  }
});
