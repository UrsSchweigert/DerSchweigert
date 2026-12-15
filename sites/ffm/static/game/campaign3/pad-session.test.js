import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStrokeSession, IDLE_DROP_MS } from './pad-session.js';
import { createAnglePad } from './angle-pad.js';
import { MAX_SPARKS } from './pad-fx.js';

test('a stroke is live while its finger is held, and only its own pointer moves or ends it', () => {
  const s = createStrokeSession();
  assert.equal(s.check(0, true), 'none');
  s.begin(7, 100);
  assert.equal(s.open, true);
  assert.equal(s.check(200, true), 'live');
  assert.equal(s.move(8, 300), false, 'another finger does not move this stroke');
  assert.equal(s.end(8), false);
  assert.equal(s.move(7, 300), true);
  assert.equal(s.end(7), true);
  assert.equal(s.check(400, true), 'none');
});

test('a finger the browser no longer holds is a lost stroke, even though no pointerup came', () => {
  const s = createStrokeSession();
  s.begin(1, 0);
  assert.equal(s.check(50, false), 'lost');
});

test('when the browser cannot say, only a very long idle drops the stroke', () => {
  const s = createStrokeSession();
  s.begin(1, 0);
  assert.equal(s.check(IDLE_DROP_MS - 1, undefined), 'live');
  assert.equal(s.check(IDLE_DROP_MS, undefined), 'idle');
  s.move(1, IDLE_DROP_MS);
  assert.equal(s.check(IDLE_DROP_MS + 100, undefined), 'live', 'moving refreshes the stroke');
});

// ---- the real pad controller, on a minimal fake DOM ------------------------------------------------

function fakeEl() {
  const attrs = {};
  const classes = new Set();
  const handlers = {};
  const kids = {};
  const el = {
    attrs, classes, handlers, textContent: '', hidden: false, style: { setProperty() {} }, offsetWidth: 100,
    setAttribute: (k, v) => { attrs[k] = String(v); },
    getAttribute: k => attrs[k],
    classList: { add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c), toggle: (c, on) => (on ? classes.add(c) : classes.delete(c)) },
    addEventListener: (t, f) => { (handlers[t] ||= []).push(f); },
    querySelector: sel => (kids[sel] ||= fakeEl()),
    querySelectorAll: sel => (sel === '.pad-spark' ? Array.from({ length: MAX_SPARKS }, () => fakeEl()) : []),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }),
    insertBefore() {},
  };
  return el;
}

function makePad() {
  const captured = new Set();
  const root = fakeEl();
  root.setPointerCapture = id => { captured.add(id); };
  root.hasPointerCapture = id => captured.has(id);
  const doc = { createElement: () => root };
  const strokes = [];
  const pad = createAnglePad({ doc, parent: fakeEl(), onStroke: (points, press) => { strokes.push({ points, press }); return { ok: true, hit: true }; }, onBuzz: () => {} });
  pad.show({ base: 0, target: 180 });
  pad.setActive(true);
  const fire = (type, e) => (root.handlers[type] || []).forEach(f => f({ preventDefault() {}, pointerType: 'touch', ...e }));
  const line = () => root.querySelector('.pad-stroke').attrs.points;
  return { root, pad, strokes, captured, fire, line };
}

// Stub the watchdog's interval so a test can fire it by hand.
function withManualInterval(fn) {
  const real = { setInterval: globalThis.setInterval, clearInterval: globalThis.clearInterval };
  let cb = null;
  globalThis.setInterval = f => { cb = f; return 1; };
  globalThis.clearInterval = () => { cb = null; };
  try { return fn({ tick: () => cb?.(), armed: () => cb !== null }); } finally { Object.assign(globalThis, real); }
}

const draw = (fire, id, xs) => {
  fire('pointerdown', { pointerId: id, clientX: xs[0], clientY: 50 });
  for (const x of xs.slice(1)) fire('pointermove', { pointerId: id, clientX: x, clientY: 50 });
};

test('a normal stroke is scored once, on the lift', () => withManualInterval(() => {
  const { strokes, fire, root } = makePad();
  draw(fire, 1, [52, 40, 30, 20]);
  assert.ok(root.classes.has('drawing'));
  fire('pointerup', { pointerId: 1, clientX: 10, clientY: 50 });
  assert.equal(strokes.length, 1);
  assert.equal(root.classes.has('drawing'), false);
}));

test('a finger the phone lost without a pointerup is scored when the capture is released', () => withManualInterval(() => {
  const { strokes, fire, root, captured } = makePad();
  draw(fire, 1, [52, 40, 30, 20]);
  captured.delete(1); // the browser let go of the pointer
  fire('lostpointercapture', { pointerId: 1 });
  assert.equal(strokes.length, 1, 'the stroke was scored, not left hanging');
  assert.equal(root.classes.has('drawing'), false);
  fire('pointerup', { pointerId: 1, clientX: 10, clientY: 50 });
  assert.equal(strokes.length, 1, 'a late pointerup does not score it twice');
}));

test('the watchdog scores a stroke whose finger is gone, even when no event at all arrives', () => withManualInterval(({ tick, armed }) => {
  const { strokes, fire, root, captured } = makePad();
  draw(fire, 1, [52, 40, 30, 20]);
  assert.ok(armed(), 'the watchdog runs while a stroke is open');
  tick();
  assert.equal(strokes.length, 0, 'a finger that is still held is left alone');
  captured.delete(1);
  tick();
  assert.equal(strokes.length, 1);
  assert.equal(root.classes.has('drawing'), false);
  assert.equal(armed(), false, 'the watchdog stops once the stroke is over');
}));

test('a new touch takes over a stroke whose finger is gone; the old stroke is dropped unscored', () => withManualInterval(() => {
  const { strokes, fire, captured } = makePad();
  draw(fire, 1, [52, 40, 30]);
  captured.delete(1); // lost, and no event told the pad
  draw(fire, 2, [52, 60, 70, 80]);
  fire('pointerup', { pointerId: 2, clientX: 90, clientY: 50 });
  assert.equal(strokes.length, 1, 'only the new stroke is scored');
  assert.ok(strokes[0].points[strokes[0].points.length - 1].x > 50, 'it is the new stroke, drawn to the right');
}));

test('a second finger is ignored while the first is really still drawing', () => withManualInterval(() => {
  const { strokes, fire } = makePad();
  draw(fire, 1, [52, 40, 30]);
  fire('pointerdown', { pointerId: 2, clientX: 80, clientY: 50 });
  fire('pointermove', { pointerId: 2, clientX: 90, clientY: 50 });
  fire('pointerup', { pointerId: 1, clientX: 20, clientY: 50 });
  assert.equal(strokes.length, 1);
  assert.ok(strokes[0].points.every(p => p.x < 60), 'the second finger added nothing');
}));

test('a cancelled touch (the phone took it) wipes the half stroke without a verdict', () => withManualInterval(({ armed }) => {
  const { strokes, fire, root, line } = makePad();
  draw(fire, 1, [52, 40, 30]);
  assert.notEqual(line(), '');
  fire('pointercancel', { pointerId: 1 });
  assert.equal(strokes.length, 0);
  assert.equal(line(), '');
  assert.equal(root.classes.has('drawing'), false);
  assert.equal(armed(), false);
}));

test('showing the next question stops the watchdog and clears an open stroke', () => withManualInterval(({ armed }) => {
  const { pad, fire, root } = makePad();
  draw(fire, 1, [52, 40, 30]);
  pad.show({ base: 0, target: 90 });
  assert.equal(armed(), false);
  assert.equal(root.classes.has('drawing'), false);
}));
