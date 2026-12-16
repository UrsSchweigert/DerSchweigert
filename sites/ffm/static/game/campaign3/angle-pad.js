// The cut pad of the Angles campaign: a big circle the child draws a ray in, replacing the
// answer buttons. The judging is pure (judgePadStroke) so it is testable without a DOM; the
// controller below only turns pointer events into points and paints the child's stroke.
//
// The pad is a 100 x 100 square in its own units. Pointer positions are mapped with
// clientToPad, which scales x and y separately, so a pad that layout stretched can never skew
// an angle. The vertex is the pad's centre: a cut starts there and runs outward.
import { clientToPad, judgeCut, norm360, strokeToRay } from './angle-geometry.js';
import { polar } from './angle-draw.js';
import { createStrokeSession } from './pad-session.js';
import { strokeLength, strokePower, spikeOutline, buzzesBetween, createSparks, MAX_SPARKS, GOLD_SPARKS, MISS_SPARKS, zigzagPoints } from './pad-fx.js';

export const PAD_SIZE = 100;
export const PAD_CENTRE = Object.freeze({ x: 50, y: 50 });
const BASE_LEN = 40;
// In pad units: a cut shorter than a third of the radius is a tap, and it must start near the middle.
// Engraved marks round the rim: a long one every 45 degrees, a short one every 15.
const TICKS = Array.from({ length: 24 }, (_, i) => {
  const a = (i * 15 * Math.PI) / 180;
  const inner = i % 3 === 0 ? 41 : 44;
  const x = r => (50 + r * Math.cos(a)).toFixed(2);
  const y = r => (50 - r * Math.sin(a)).toFixed(2);
  return `<line x1="${x(inner)}" y1="${y(inner)}" x2="${x(46)}" y2="${y(46)}"/>`;
}).join('');
const STROKE_RULES = Object.freeze({ vertex: PAD_CENTRE, minLength: 18, maxStartDist: 26, minStraightness: 0.85 });

/** Judge raw pad points against a construct question: {ok:false, reason} or {ok:true, hit, clean, error, measured}. */
export function judgePadStroke(points, { base = 0, target, tol }) {
  const stroke = strokeToRay(points, STROKE_RULES);
  if (!stroke.ok) return { ok: false, reason: stroke.reason };
  return { ok: true, ...judgeCut({ target, base, stroke, tol }) };
}

/** The keyboard stand-in for a drawn cut: the base arm turned `offset` degrees counter-clockwise. */
export const keyboardStroke = (base, offset) => ({ ok: true, angle: norm360(base + offset), length: BASE_LEN });

/**
 * Build the pad inside `parent` (before `before` when given).
 *
 * @param {{doc?:Document, parent:Element, before?:Element|null,
 *   onStroke:(points:{x:number,y:number}[], press:{x:number,y:number})=>({ok:boolean, hit?:boolean, reason?:string}|void)}} opts
 *   onStroke judges the cut; ok:false (too short, too curved ...) keeps the pad live for another try.
 */
export function createAnglePad({ doc = document, parent, before = null, onStroke, onBuzz = ms => globalThis.ffmHaptics?.pulse?.(ms) }) {
  const root = doc.createElement('div');
  root.id = 'angle-pad';
  root.hidden = true;
  root.tabIndex = 0;
  root.setAttribute('role', 'application');
  // Static markup, no data in it: parsing it as HTML puts the <svg> in the right namespace
  // without naming one. The question's own numbers are written with textContent below.
  root.innerHTML = '<span class="pad-scales"></span>'
    + '<svg viewBox="0 0 100 100" class="angle-pad-svg" aria-hidden="true">'
    + '<circle class="pad-disc" cx="50" cy="50" r="48"/>'
    + `<g class="pad-ticks">${TICKS}</g>`
    + '<circle class="pad-ring" cx="50" cy="50" r="26"/>'
    + '<line class="pad-wall" x1="50" y1="50" x2="50" y2="50"/>'
    + '<line class="pad-base" x1="50" y1="50" x2="90" y2="50"/>'
    + '<line class="pad-ghost" x1="50" y1="50" x2="50" y2="50"/>'
    + '<polyline class="pad-answer" points=""/>'
    + '<polygon class="pad-spikes" points=""/>'
    + '<polyline class="pad-bloom" points=""/>'
    + '<polyline class="pad-glow" points=""/>'
    + '<polyline class="pad-stroke" points=""/>'
    + `<g class="pad-sparks">${'<circle class="pad-spark" cx="0" cy="0" r="0"/>'.repeat(MAX_SPARKS)}</g>`
    + '<text class="pad-label" x="50" y="50"></text>'
    + '<circle class="pad-vertex" cx="50" cy="50" r="3"/></svg>'
    // The breathing centre is HTML, not SVG: see styles.css (.pad-halo).
    + '<span class="pad-halo"></span>'
    // Four gilded dragons, one image mirrored into each corner of the square (CSS, styles.css).
    + ['tl', 'tr', 'bl', 'br'].map(c => `<span class="pad-dragon pad-dragon--${c}"></span>`).join('')
    + '<p class="pad-hint" role="status"></p>';
  const baseLine = root.querySelector('.pad-base');
  const wallLine = root.querySelector('.pad-wall');
  const ghost = root.querySelector('.pad-ghost');
  const stroke = root.querySelector('.pad-stroke');
  const glow = root.querySelector('.pad-glow');
  const bloom = root.querySelector('.pad-bloom');
  const answerLine = root.querySelector('.pad-answer');
  const spikes = root.querySelector('.pad-spikes');
  const sparkEls = [...root.querySelectorAll('.pad-spark')];
  const label = root.querySelector('.pad-label');
  const hint = root.querySelector('.pad-hint');
  parent.insertBefore(root, before);
  // The sword columns beside the pad (styles.css) need its real diameter, which the free height decides.
  if (typeof globalThis.ResizeObserver === 'function') {
    new globalThis.ResizeObserver(() => {
      const d = root.offsetWidth;
      if (d > 0) parent.style?.setProperty?.('--pad-d', `${d}px`);
    }).observe(root);
  }

  let active = false;
  let points = [];
  let pointerId = null;
  // Who is drawing, and whether that finger is still really down (pad-session.js). A phone can drop a pointerup;
  // the session lets the pad notice and recover instead of staying "mid-stroke" with the line stuck on screen.
  const session = createStrokeSession();
  let lastPress = null;
  let captured = false;
  let watch = null;
  const nowMs = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const stopWatch = () => { if (watch !== null) { clearInterval(watch); watch = null; } };
  let problem = { base: 0, target: 0, messages: {} };
  let keyOffset = 0;
  let timer = null;

  const sparks = createSparks();
  const calm = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  let raf = null;
  let lastTick = 0;
  let buzzed = 0;
  let head = null;

  const drawSparks = () => {
    sparkEls.forEach((el, i) => {
      const sp = sparks.live[i];
      if (!sp) { el.setAttribute('r', '0'); return; }
      el.setAttribute('cx', sp.x.toFixed(1)); el.setAttribute('cy', sp.y.toFixed(1));
      el.setAttribute('r', (sp.size * (0.4 + 0.6 * (sp.life / sp.max))).toFixed(2));
      el.setAttribute('fill', sp.colour);
    });
  };
  const frame = ts => {
    sparks.step(Math.min(0.05, (ts - lastTick) / 1000 || 0.016));
    lastTick = ts;
    drawSparks();
    raf = sparks.live.length && typeof requestAnimationFrame === 'function' ? requestAnimationFrame(frame) : null;
  };
  const kick = () => {
    if (raf !== null || typeof requestAnimationFrame !== 'function') return;
    lastTick = typeof performance !== 'undefined' ? performance.now() : 0;
    raf = requestAnimationFrame(frame);
  };
  const burst = (at, count, power, colours) => {
    if (!at || calm()) return;
    sparks.emit(at.x, at.y, count, power, colours);
    kick();
  };

  const paint = () => {
    const pts = points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    stroke.setAttribute('points', pts);
    glow.setAttribute('points', pts);
    bloom.setAttribute('points', pts);
    spikes.setAttribute('points', spikeOutline(points));
  };
  // A stroke that grows: the glow, the sparks at the fingertip and the buzz under it all strengthen with its length.
  const grow = () => {
    const length = strokeLength(points);
    const power = strokePower(length);
    root.style.setProperty('--pad-power', power.toFixed(2));
    head = points[points.length - 1];
    burst(head, 1 + Math.round(power * 3), power);
    for (const b of buzzesBetween(buzzed, length)) onBuzz(b.ms);
    buzzed = length;
  };
  const setHint = text => { hint.textContent = text || ''; };
  const clearFlash = () => { root.classList.remove('hit', 'miss'); answerLine.setAttribute('points', ''); };
  const rayEnd = angle => { const e = polar(50, 50, BASE_LEN, angle); return e; };
  const toPad = e => clientToPad(e.clientX, e.clientY, root.getBoundingClientRect(), PAD_SIZE);

  function finish(press) {
    root.classList.remove('drawing');
    stopWatch();
    session.clear();
    const taken = points;
    points = [];
    pointerId = null;
    buzzed = 0;
    const verdict = onStroke(taken, press);
    if (verdict && verdict.ok === false) {
      paint();
      setHint(problem.messages?.[verdict.reason] ?? '');
      return;
    }
    flash(verdict?.hit ? 'hit' : 'miss');
  }

  function flash(kind) {
    clearFlash();
    root.classList.add(kind);
    // A hit bursts gold from where the cut ended; a miss scatters red embers, nearly as many, so it reads as a result too.
    if (kind === 'hit') burst(head, 26, 1, GOLD_SPARKS); else burst(head, 22, 0.8, MISS_SPARKS);
    // The stroke stays visible while the fiend reacts; the next problem's show() wipes it.
    // From level 11 the answer in both units (π/3 = 60°) stays under the pad, whether the cut hit or missed.
    // A miss also names the right answer in words, not only as the faded zigzag.
    const shown = [kind === 'miss' ? problem.answerText : '', problem.result].filter(Boolean).join(' · ');
    if (shown) setHint(shown);
    // A miss also shows where the cut belonged (a faded red zigzag), and holds it a little longer to be read.
    if (kind === 'miss' && Number.isFinite(problem.target)) {
      answerLine.setAttribute('points', zigzagPoints({ x: 50, y: 50 }, rayEnd(norm360(problem.base + problem.target))));
    }
    timer = setTimeout(clearFlash, kind === 'miss' ? 1600 : 600);
  }

  // The stroke ended without us hearing it (see pad-session.js): score what was drawn, as a normal lift would.
  const endLost = () => {
    if (pointerId === null) return;
    const press = lastPress ?? { x: 0, y: 0 };
    finish(press);
  };
  // A stroke nobody finishes, or one the page was interrupted in: wipe it, no verdict, no penalty.
  const discard = () => {
    stopWatch();
    session.clear();
    root.classList.remove('drawing');
    points = []; pointerId = null; buzzed = 0;
    paint();
  };
  // Only trust the capture state if the capture really took at the start; otherwise "not held" says nothing.
  const heldNow = () => (captured && pointerId !== null ? root.hasPointerCapture(pointerId) : undefined);
  const tick = () => {
    const state = session.check(nowMs(), heldNow());
    if (state === 'lost') endLost();
    else if (state === 'idle') discard();
    else if (state === 'none') stopWatch();
  };

  root.addEventListener('pointerdown', e => {
    if (!active) return;
    if (pointerId !== null) {
      // An earlier stroke is still "open". If its finger is gone (or it sat idle), drop it and take this touch;
      // if it is really still drawing, a second finger is ignored as before.
      const state = session.check(nowMs(), heldNow());
      if (state === 'live') return;
      discard();
    }
    e.preventDefault?.();
    pointerId = e.pointerId;
    session.begin(e.pointerId, nowMs());
    lastPress = { x: e.clientX, y: e.clientY };
    try { root.setPointerCapture?.(e.pointerId); } catch { /* a synthetic pointer cannot be captured */ }
    captured = typeof root.hasPointerCapture === 'function' && root.hasPointerCapture(e.pointerId) === true;
    setHint('');
    root.classList.add('drawing');
    points = [toPad(e)];
    buzzed = 0;
    paint();
    grow();
    stopWatch();
    watch = setInterval(tick, 400);
  });
  root.addEventListener('pointermove', e => {
    if (!session.move(e.pointerId, nowMs())) return;
    lastPress = { x: e.clientX, y: e.clientY };
    points.push(toPad(e));
    paint();
    grow();
  });
  root.addEventListener('pointerup', e => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    points.push(toPad(e));
    paint();
    finish({ x: e.clientX, y: e.clientY });
  });
  root.addEventListener('pointercancel', e => {
    if (e.pointerId !== pointerId) return;
    discard();
  });
  // Capture released with no pointerup/pointercancel: the finger is gone. A normal lift fires this after the
  // pointerup (pointerId is already null by then), so only the lost case gets through.
  root.addEventListener('lostpointercapture', e => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    endLost();
  });
  // Leaving the page mid-stroke (app switch, call, control centre) must not leave a half stroke behind.
  globalThis.addEventListener?.('pagehide', discard);
  globalThis.addEventListener?.('blur', discard);
  globalThis.document?.addEventListener?.('visibilitychange', () => { if (globalThis.document.hidden) discard(); });

  // No pointer? Arrow keys turn a ghost ray from the base arm (Shift = 1° steps), Enter cuts.
  root.addEventListener('keydown', e => {
    if (!active) return;
    const step = e.shiftKey ? 1 : 5;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') keyOffset = norm360(keyOffset + step);
    else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') keyOffset = norm360(keyOffset - step);
    else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault?.();
      const r = root.getBoundingClientRect();
      const press = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      head = rayEnd(norm360(problem.base + keyOffset));
      const verdict = onStroke(keyboardStroke(problem.base, keyOffset), press);
      if (!(verdict && verdict.ok === false)) flash(verdict?.hit ? 'hit' : 'miss');
      return;
    } else return;
    e.preventDefault?.();
    const end = rayEnd(norm360(problem.base + keyOffset));
    ghost.setAttribute('x2', String(end.x)); ghost.setAttribute('y2', String(end.y));
    setHint(`${Math.round(keyOffset)}°`);
  });

  return {
    el: root,
    /** Show a fresh question: its base arm and size, ready for a cut. `ariaLabel` names the task for screen readers. */
    show({ base = 0, target, wall = null, label: labelText = null, messages = {}, ariaLabel = '', hint: startHint = '', result = '', answerText = '' }) {
      clearTimeout(timer);
      clearFlash();
      problem = { base, target, messages, result, answerText };
      keyOffset = 0;
      root.classList.remove('drawing');
      stopWatch(); session.clear();
      points = []; pointerId = null; buzzed = 0; head = null; sparks.clear(); drawSparks();
      root.style.setProperty('--pad-power', '0');
      paint();
      const e = rayEnd(base);
      baseLine.setAttribute('x2', String(e.x)); baseLine.setAttribute('y2', String(e.y));
      ghost.setAttribute('x2', '50'); ghost.setAttribute('y2', '50');
      // A partner question names the given angle, never the answer; a plain cut names the target.
      label.textContent = labelText ?? `${target}°`;
      const w = wall === null ? { x: 50, y: 50 } : rayEnd(wall);
      wallLine.setAttribute('x2', String(w.x)); wallLine.setAttribute('y2', String(w.y));
      root.setAttribute('aria-label', ariaLabel);
      setHint(startHint);
      root.hidden = false;
    },
    setActive(on) {
      active = Boolean(on);
      root.classList.toggle('live', active);
      if (!active) { stopWatch(); session.clear(); root.classList.remove('drawing'); points = []; pointerId = null; paint(); }
    },
    hide() { active = false; stopWatch(); session.clear(); root.hidden = true; clearTimeout(timer); clearFlash(); },
    reject(reason) { setHint(problem.messages?.[reason] ?? ''); },
  };
}
