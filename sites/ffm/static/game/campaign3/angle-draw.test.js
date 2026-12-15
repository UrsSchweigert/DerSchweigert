import { test } from 'node:test';
import assert from 'node:assert/strict';
import { polar, angleDrawing, angleOptionSvg, angleOptionsHtml } from './angle-draw.js';
import { generateGameProblem3 } from './problem.js';
import { IMPLEMENTED_LEVELS_3, ANGLE_CLASSES } from './levels.js';
import { campaignEntry } from '../campaigns/registry.js';
import '../campaigns/index.js';
import { readFileSync } from 'node:fs';

const close = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, `${msg}: ${a} vs ${b}`);
const i18n = readFileSync(new URL('../i18n.js', import.meta.url), 'utf8');

test('up on screen is 90°: y is flipped once, in polar', () => {
  const p = polar(100, 100, 10, 90);
  close(p.x, 100, 'x'); close(p.y, 90, 'y');
  const right = polar(100, 100, 10, 0);
  close(right.x, 110, 'x'); close(right.y, 100, 'y');
  const left = polar(100, 100, 10, 180);
  close(left.x, 90, 'x');
});

test('an angle is drawn from its base arm, counter-clockwise', () => {
  const d = angleDrawing({ base: 0, target: 90, cx: 50, cy: 50, len: 20, arcR: 8 });
  close(d.baseEnd.x, 70, 'base x'); close(d.baseEnd.y, 50, 'base y');
  close(d.rayEnd.x, 50, 'ray x'); close(d.rayEnd.y, 30, 'ray y');
  assert.equal(d.largeArc, false);
  assert.equal(d.canvasArc.anticlockwise, true);
  const rotated = angleDrawing({ base: 90, target: 90, cx: 50, cy: 50, len: 20, arcR: 8 });
  close(rotated.rayEnd.x, 30, 'rotated ray x');   // 90° + 90° = 180°: pointing left
  assert.equal(angleDrawing({ target: 270, cx: 0, cy: 0, len: 1, arcR: 1 }).largeArc, true);
  assert.throws(() => angleDrawing({ target: 361, cx: 0, cy: 0, len: 1, arcR: 1 }), RangeError);
  assert.throws(() => angleDrawing({ target: -361, cx: 0, cy: 0, len: 1, arcR: 1 }), RangeError);
});

test('the answer picture carries its size as an accessible name and no script', () => {
  const svg = angleOptionSvg(0, 65);
  assert.match(svg, /^<svg class="angle-opt"/);
  assert.match(svg, /aria-label="65°"/);
  assert.match(svg, /<title>65°<\/title>/);
  assert.doesNotMatch(svg, /<script|on\w+=|javascript:/i);
  assert.match(angleOptionSvg(0, 360), /<circle cx="32" cy="32" r="11"/, 'a full turn is a ring');
  assert.doesNotMatch(angleOptionSvg(0, 0), /<path/, 'a zero angle has no arc');
});

test('options HTML is parallel to the options, for every kind, over many seeds', () => {
  const t = key => `T(${key})`;
  for (let level = 1; level <= IMPLEMENTED_LEVELS_3; level++) {
    for (let seed = 1; seed <= 300; seed++) {
      const p = generateGameProblem3(level, seed);
      const html = campaignEntry(3).optionsHtml(p, t);
      assert.equal(html.length, p.options.length);
      assert.equal(new Set(html).size, html.length, 'every button looks different');
      html.forEach((h, i) => {
        if (p.kind === 'name') assert.equal(h, `T(angle.class.${p.options[i]})`);
        else if (p.kind === 'compare') assert.equal(h, p.options[i]);
        else if (p.kind === 'side') assert.equal(h, `T(trig.side.${p.options[i]})`);
        else if (['ratio', 'special', 'solve', 'circle'].includes(p.kind)) assert.match(h, /^<span class="m2-expr">/);
        else if (p.kind === 'quadrant') assert.equal(h, ['', 'I', 'II', 'III', 'IV'][Number(p.options[i])]);
        else if (p.kind === 'measure') assert.equal(h, `${p.options[i]}°`);
        else assert.match(h, new RegExp(`aria-label="${p.options[i]}°"`));
      });
    }
  }
});

test('translated words are escaped before they reach innerHTML', () => {
  const html = angleOptionsHtml({ kind: 'name', options: ['acute'] }, () => '<img src=x onerror=alert(1)>&"\'');
  assert.deepEqual(html, ['&lt;img src=x onerror=alert(1)&gt;&amp;&quot;&#39;']);
  assert.throws(() => angleOptionsHtml({ kind: 'measure', options: ['6x'] }, String), TypeError);
});

test('every angle class has an English and a German word', () => {
  for (const cls of ANGLE_CLASSES) {
    const start = i18n.indexOf(`'angle.class.${cls}': {`);
    assert.ok(start >= 0, cls);
    const entry = i18n.slice(start, i18n.indexOf('\n', start));
    assert.ok(/\ben: '[^']+'/.test(entry) && /\bde: '[^']+'/.test(entry), cls);
  }
});

test('main.js draws an angle bubble and asks the registry for the answer pictures', () => {
  const main = readFileSync(new URL('../main.js', import.meta.url), 'utf8');
  assert.match(main, /f\.problem\.displayMode === 'angle' && f\.problem\.graph !== false && f\.state !== 'reveal'/);
  assert.match(main, /showRay: f\.problem\.inputMode !== 'swipe'/);
  assert.match(main, /campaignEntry\(campaignIdOf\(fiend\.problem\)\)\.optionsHtml\?\.\(fiend\.problem, t\)/);
});

test('a negative angle turns clockwise from the base arm', () => {
  const d = angleDrawing({ base: 0, target: -90, cx: 0, cy: 0, len: 10, arcR: 5 });
  assert.ok(Math.abs(d.rayEnd.x) < 1e-9 && d.rayEnd.y > 9.99, 'clockwise from +x ends pointing down the screen');
  assert.equal(d.canvasArc.anticlockwise, false);
  assert.equal(d.largeArc, false);
  assert.equal(angleDrawing({ target: -270, cx: 0, cy: 0, len: 1, arcR: 1 }).largeArc, true);
});
