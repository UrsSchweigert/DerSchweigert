import { test } from 'node:test';
import assert from 'node:assert/strict';
import { judgePadStroke, keyboardStroke, PAD_CENTRE } from './angle-pad.js';
import { createOrientationLock } from './orientation.js';
import { getCampaign3LevelConfig } from './config.js';
import { campaignEntry } from '../campaigns/index.js';
import { judgeCut } from './angle-geometry.js';

// A straight stroke from the pad's centre at a maths angle (0 = right, counter-clockwise), in pad
// units with y pointing down, the way the pad reports pointer positions.
const ray = (deg, len = 40, jitter = 0) => Array.from({ length: 12 }, (_, i) => {
  const r = (len * i) / 11;
  const a = (deg * Math.PI) / 180;
  return { x: PAD_CENTRE.x + r * Math.cos(a) + (i % 2 ? jitter : -jitter), y: PAD_CENTRE.y - r * Math.sin(a) };
});

test('a ray drawn from the centre is judged against the base arm', () => {
  assert.equal(judgePadStroke(ray(90), { base: 0, target: 90, tol: 10 }).hit, true);
  assert.equal(judgePadStroke(ray(135), { base: 45, target: 90, tol: 10 }).hit, true, 'the angle is swept from the base arm');
  const miss = judgePadStroke(ray(60), { base: 0, target: 90, tol: 10 });
  assert.equal(miss.ok, true);
  assert.equal(miss.hit, false);
  assert.ok(Math.abs(miss.error - 30) < 1);
});

test('a drawing up the screen is 90 degrees, not 270 (y is flipped once)', () => {
  const up = judgePadStroke(ray(90), { base: 0, target: 90, tol: 5 });
  const down = judgePadStroke(ray(270), { base: 0, target: 90, tol: 5 });
  assert.equal(up.hit, true);
  assert.equal(down.hit, false);
  assert.ok(Math.abs(down.measured - 270) < 1);
});

test('a wobbly finger within tolerance still hits; a reflex cut works', () => {
  assert.equal(judgePadStroke(ray(46, 40, 0.8), { base: 0, target: 45, tol: 8 }).hit, true);
  assert.equal(judgePadStroke(ray(225), { base: 0, target: 225, tol: 8 }).hit, true);
});

test('strokes that are not cuts are refused, never marked wrong', () => {
  assert.deepEqual(judgePadStroke([{ x: 50, y: 50 }, { x: 52, y: 51 }], { target: 90, tol: 10 }), { ok: false, reason: 'short' });
  const far = ray(90).map(p => ({ x: p.x + 40, y: p.y }));
  assert.equal(judgePadStroke(far, { target: 90, tol: 10 }).reason, 'far-from-vertex');
  const arc = Array.from({ length: 30 }, (_, i) => ({ x: 50 + 40 * Math.sin(i / 9), y: 50 - 40 * (1 - Math.cos(i / 9)) }));
  assert.equal(judgePadStroke(arc, { target: 90, tol: 10 }).reason, 'curved');
});

test('the keyboard stand-in judges like a drawn cut', () => {
  const stroke = keyboardStroke(30, 60);
  assert.equal(stroke.angle, 90);
  assert.equal(judgeCut({ target: 60, base: 30, stroke, tol: 5 }).hit, true);
  assert.equal(keyboardStroke(350, 20).angle, 10);
});

test('Angles plays as a drawing level: swipe input, and every question is a cut', () => {
  assert.equal(getCampaign3LevelConfig(1).inputMode, 'swipe');
  const { problemFor } = campaignEntry(3);
  for (let level = 1; level <= 10; level++) {
    for (let seed = 1; seed < 40; seed++) {
      const kinds = new Set([problemFor({ level }, seed * 977, {}).kind, problemFor({ level }, seed, { kinds: ['measure'] }).kind]);
      // Level 2 also asks partners (still drawn); nothing at these levels is a name or measure question.
      const allowed = level === 2 ? ['construct', 'complement', 'supplement'] : ['construct'];
      assert.ok([...kinds].every(k => allowed.includes(k)), `level ${level}: the pad cannot answer a name or measure question (${[...kinds]})`);
    }
  }
});

test('the orientation lock asks for portrait once, marks the page, and lets go', async () => {
  const calls = [];
  const classes = new Set();
  const doc = { documentElement: { classList: { toggle: (c, on) => (on ? classes.add(c) : classes.delete(c)) } } };
  const orientation = { lock: async o => { calls.push(['lock', o]); }, unlock: () => calls.push(['unlock']) };
  const lock = createOrientationLock({ doc, orientation });
  lock.sync(true); lock.sync(true);
  await Promise.resolve(); await Promise.resolve();
  assert.deepEqual(calls, [['lock', 'portrait']]);
  assert.ok(classes.has('draw-mode'));
  lock.sync(false); lock.sync(false);
  assert.deepEqual(calls, [['lock', 'portrait'], ['unlock']]);
  assert.ok(!classes.has('draw-mode'));
});

test('a refused lock is not an error (desktop, ordinary tab)', async () => {
  const doc = { documentElement: { classList: { toggle() {} } } };
  const lock = createOrientationLock({ doc, orientation: { lock: async () => { throw new Error('NotSupportedError'); }, unlock() { throw new Error('x'); } } });
  lock.sync(true);
  await new Promise(r => setTimeout(r, 5));
  assert.doesNotThrow(() => lock.sync(false));
  assert.doesNotThrow(() => createOrientationLock({ doc: null, orientation: null }).sync(true));
});

test('the same angle is never asked twice in a row, on any level', () => {
  const { problemFor } = campaignEntry(3);
  for (let level = 1; level <= 10; level++) {
    let last = null;
    for (let i = 0; i < 200; i++) {
      const p = problemFor({ level }, i * 104729 + 7, {});
      assert.notEqual(p.target, last, `level ${level}, question ${i}`);
      last = p.target;
    }
  }
});

test('the generator avoids a given angle and stays a pure function of its seed', async () => {
  const { generateProblem3 } = await import('./levels.js');
  for (let seed = 1; seed < 300; seed++) {
    for (const avoid of [0, 90, 180, 270, 360]) assert.notEqual(generateProblem3(1, seed, { avoidTarget: avoid }).target % 360, avoid % 360);
  }
  assert.deepEqual(generateProblem3(3, 42, {}), generateProblem3(3, 42, {}));
});

test('level 1 reaches every right-angle step, and never asks an equal ray twice', () => {
  const { problemFor } = campaignEntry(3);
  const seen = new Set();
  let last = null;
  for (let i = 0; i < 200; i++) {
    const t = problemFor({ level: 1 }, (i * 2654435761) % 2147483647, {}).target;
    seen.add(t);
    if (last !== null) assert.notEqual(((t % 360) + 360) % 360, ((last % 360) + 360) % 360, '0 and 360 are the same ray');
    last = t;
  }
  assert.deepEqual([...seen].sort((a, b) => a - b), [0, 90, 180, 270, 360]);
});

test('a negative angle is a clockwise cut, and 0 and 360 are both accepted for a full turn', () => {
  assert.equal(judgePadStroke(ray(270), { base: 0, target: -90, tol: 10 }).hit, true);
  assert.equal(judgePadStroke(ray(90), { base: 0, target: -90, tol: 10 }).hit, false);
  assert.equal(judgePadStroke(ray(0), { base: 0, target: 360, tol: 10 }).hit, true);
  assert.equal(judgePadStroke(ray(0), { base: 0, target: 0, tol: 10 }).hit, true);
  assert.equal(judgePadStroke(ray(315), { base: 0, target: -45, tol: 10 }).hit, true);
});

test('Angles access: web needs the subscription, the app needs the one-time product', async () => {
  const { campaign3Access, ANGLES_PRODUCT_ID, CAMPAIGN3_ACCESS_IS_PLACEHOLDER } = await import('./access.js');
  assert.equal(CAMPAIGN3_ACCESS_IS_PLACEHOLDER, false);
  assert.deepEqual(campaign3Access({ platform: 'web', premiumAccess: true }), { granted: true, reason: 'web_subscription' });
  assert.deepEqual(campaign3Access({ platform: 'web' }), { granted: false, reason: 'subscription_required' });
  assert.equal(campaign3Access({ platform: 'web', premiumAccess: false, ownedProductIds: [ANGLES_PRODUCT_ID] }).granted, false, 'a store product does not unlock the web');
  assert.deepEqual(campaign3Access({ platform: 'app', ownedProductIds: [ANGLES_PRODUCT_ID] }), { granted: true, reason: 'app_purchase' });
  assert.deepEqual(campaign3Access({ platform: 'app', ownedProductIds: ['arithmoslayer_genius_unlock', 'arithmoslayer_full_unlock'] }), { granted: false, reason: 'app_purchase_required' });
  assert.equal(campaign3Access({ platform: 'app', premiumAccess: true }).granted, false, 'the web subscription does not unlock the app product');
  assert.throws(() => campaign3Access({ platform: 'tv' }), RangeError);
});

test('anyone may try the first three Angles levels, and no more', () => {
  const entry = campaignEntry(3);
  assert.equal(entry.freeLevels, 3);
  assert.equal(entry.config(3).level, 3);
});
