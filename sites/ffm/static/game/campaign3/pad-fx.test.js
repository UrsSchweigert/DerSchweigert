import { test } from 'node:test';
import assert from 'node:assert/strict';
import { strokeLength, strokePower, resample, spikeOutline, buzzMs, buzzesBetween, BUZZ_EVERY, createSparks, MAX_SPARKS , zigzagPoints } from './pad-fx.js';

const line = (n, len) => Array.from({ length: n }, (_, i) => ({ x: 50 + (len * i) / (n - 1), y: 50 }));

test('stroke length and power grow with the line and stop at the rim', () => {
  assert.equal(strokeLength([]), 0);
  assert.ok(Math.abs(strokeLength(line(10, 30)) - 30) < 1e-9);
  assert.equal(strokePower(0), 0);
  assert.equal(strokePower(20), 0.5);
  assert.equal(strokePower(400), 1);
});

test('resampling keeps the ends and spaces the points evenly', () => {
  const out = resample(line(60, 40), 2);
  assert.deepEqual(out[0], { x: 50, y: 50 });
  assert.ok(Math.abs(out[out.length - 1].x - 90) < 0.5);
  for (let i = 1; i < out.length - 1; i++) assert.ok(Math.abs(Math.hypot(out[i].x - out[i - 1].x, out[i].y - out[i - 1].y) - 2) < 1e-6);
});

test('the spiked outline is a closed polygon that tapers at both ends, and is empty for a tap', () => {
  assert.equal(spikeOutline([{ x: 50, y: 50 }]), '');
  assert.equal(spikeOutline(line(3, 1)), '');
  const poly = spikeOutline(line(40, 30)).split(' ').map(p => p.split(',').map(Number));
  assert.ok(poly.length >= 20);
  assert.ok(poly.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y)));
  const widest = Math.max(...poly.map(([, y]) => Math.abs(y - 50)));
  assert.ok(widest > 3 && widest <= 3.8 + 1e-9, `spikes stand off the line: ${widest}`);
  assert.ok(Math.abs(poly[0][1] - 50) < 1e-9, 'the tail is a point');
});

test('buzzes get longer as the stroke grows, and each is earned once', () => {
  assert.ok(buzzMs(0) < buzzMs(0.5) && buzzMs(0.5) < buzzMs(1));
  assert.equal(buzzMs(2), buzzMs(1));
  assert.deepEqual(buzzesBetween(0, BUZZ_EVERY - 1), []);
  const first = buzzesBetween(0, 3 * BUZZ_EVERY);
  assert.deepEqual(first.map(b => b.at), [BUZZ_EVERY, 2 * BUZZ_EVERY, 3 * BUZZ_EVERY]);
  assert.ok(first[2].ms > first[0].ms);
  assert.deepEqual(buzzesBetween(3 * BUZZ_EVERY, 3 * BUZZ_EVERY + 1), [], 'a buzz already given is not given again');
});

test('sparks fly, fade and are capped', () => {
  let n = 0.1;
  const sparks = createSparks(() => (n = (n * 7.3 + 0.13) % 1));
  sparks.emit(50, 50, 500, 1);
  assert.equal(sparks.live.length, MAX_SPARKS);
  for (let i = 0; i < 40; i++) sparks.step(0.05);
  assert.equal(sparks.live.length, 0, 'every spark dies within a second');
  sparks.emit(50, 50, 5, 0);
  sparks.clear();
  assert.equal(sparks.live.length, 0);
});

test('the pad is wired to the effects: layers, corners, sparks pool, buzz and a reduced-motion check', async () => {
  const { readFileSync } = await import('node:fs');
  const src = readFileSync(new URL('./angle-pad.js', import.meta.url), 'utf8');
  for (const cls of ['pad-scales', 'pad-ticks', 'pad-spikes', 'pad-glow', 'pad-stroke', 'pad-sparks', 'pad-bloom', 'pad-halo']) {
    assert.ok(src.includes(`class="${cls}"`), cls);
  }
  assert.ok(src.includes('pad-dragon pad-dragon--${c}'));
  assert.match(src, /globalThis\.ffmHaptics\?\.pulse\?\.\(ms\)/);
  assert.match(src, /prefers-reduced-motion: reduce/);
  const css = readFileSync(new URL('../../styles.css', import.meta.url), 'utf8');
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\) \{\s*#angle-pad\.live:not\(\.drawing\) \.pad-halo \{ animation: pad-pulse/);
  // Heat: nothing on the pad animates inside the SVG or runs a runtime blur filter while a cut is drawn.
  assert.doesNotMatch(css, /@keyframes pad-core/, 'the centre dot no longer animates inside the SVG');
  assert.match(src, /<span class="pad-halo"><\/span>/, 'the pulse is an HTML element on its own layer');
  assert.match(css, /#angle-pad \.pad-halo \{[^}]*will-change: transform, opacity/);
  const padRules = css.split('\n').filter(l => /#angle-pad \.(pad-glow|pad-dragon|pad-bloom)\b/.test(l)).join('\n');
  assert.doesNotMatch(padRules, /drop-shadow/, 'no blur filter on the stroke or the corner dragons');
  assert.match(css, /#angle-pad\.miss \.pad-answer \{[^}]*drop-shadow/, 'the answer glow exists only while shown');
  assert.match(css, /--pad-power/);
});

test('a miss scatters a real burst of red embers, not a cough', async () => {
  const { readFile } = await import('node:fs/promises');
  const src = await readFile(new URL('./angle-pad.js', import.meta.url), 'utf8');
  const m = src.match(/else burst\(head, (\d+), ([\d.]+), MISS_SPARKS\)/);
  assert.ok(m, 'miss uses the MISS_SPARKS burst');
  assert.ok(Number(m[1]) >= 18, 'at least 18 embers on a miss');
});

test('a miss reveals the right cut as a zigzag that starts and ends on the straight line', () => {
  const pts = zigzagPoints({ x: 50, y: 50 }, { x: 90, y: 50 }, { teeth: 4, amp: 2 }).split(' ').map(p => p.split(',').map(Number));
  assert.deepEqual(pts[0], [50, 50]);
  assert.deepEqual(pts.at(-1), [90, 50]);
  assert.equal(pts.length, 9);
  assert.deepEqual(pts.slice(1, -1).map(p => p[1]), [52, 48, 52, 48, 52, 48, 52]);
});

test('the pad reveals the answer on a miss and the idle pad replaces the answer boxes', async () => {
  const { readFile } = await import('node:fs/promises');
  const pad = await readFile(new URL('./angle-pad.js', import.meta.url), 'utf8');
  assert.match(pad, /pad-answer/);
  assert.match(pad, /kind === 'miss'[\s\S]{0,120}zigzagPoints/);
  const input = await readFile(new URL('../input.js', import.meta.url), 'utf8');
  assert.match(input, /showIdlePad\(\)[\s\S]{0,200}_mcContainer\.hidden = true/);
  const main = await readFile(new URL('../main.js', import.meta.url), 'utf8');
  assert.match(main, /cfg\.inputMode === 'swipe'\) input\.showIdlePad/);
});

test('the pad gives way to a short screen instead of wrapping off the right edge (iPhone SE)', async () => {
  const { readFile } = await import('node:fs/promises');
  const css = await readFile(new URL('../../styles.css', import.meta.url), 'utf8');
  // The portrait answer zone wraps; with a pad in it the zone must not, and the pad must be allowed to shrink.
  assert.match(css, /#input-zone:has\(> #angle-pad:not\(\[hidden\]\)\) \{ flex-wrap: nowrap; \}/);
  const rule = /#game-wrap\[data-layout\] #input-zone > #angle-pad \{([^}]*)\}/.exec(css)?.[1] ?? '';
  assert.match(rule, /flex: 0 1 min\(88vw, 46vh, 420px\)/, 'basis is the old size, shrink is on');
  assert.match(rule, /min-height: 0/);
  // The swords no longer cost the circle any height: they leave the row and flank the pad, odd on the left, even on the right.
  assert.match(css, /#input-zone:has\(> #angle-pad:not\(\[hidden\]\)\) > \.app-encounter-swords \{\s*position: absolute;/);
  assert.match(css, /app-encounter-sword:nth-child\(even\) \{\s*grid-column: 3;/);
  assert.doesNotMatch(css, /max-height: 720px\)[\s\S]{0,300}app-encounter-swords \{ display: none/);
});

test('while drawing, the status header compacts so the circle gets the height', async () => {
  const { readFile } = await import('node:fs/promises');
  const css = await readFile(new URL('../../styles.css', import.meta.url), 'utf8');
  const block = /@media \(orientation: portrait\) \{\s*html\.draw-mode #gameplay-chrome \{[\s\S]*?\n\}\n/.exec(css)?.[0] ?? '';
  assert.ok(block, 'a portrait draw-mode block exists');
  assert.match(block, /\.gameplay-readouts \{[^}]*font-size: 12px/, 'the readouts shrink');
  assert.match(block, /#encounter-progress \{ display: none; \}/, 'the swords already count the fiends');
  // The pause button keeps its touch target: nothing in the block shrinks it.
  assert.doesNotMatch(block, /btn-pause-game/);
  // The sword stacks follow the pad's real diameter.
  assert.match(css, /grid-auto-rows: calc\(var\(--pad-d, 156px\) \/ 13\)/);
});
