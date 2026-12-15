// The cut pad of the Angles campaign: a big circle the child draws a ray in, replacing the
// answer buttons. The judging is pure (judgePadStroke) so it is testable without a DOM; the
// controller below only turns pointer events into points and paints the child's stroke.
//
// The pad is a 100 x 100 square in its own units. Pointer positions are mapped with
// clientToPad, which scales x and y separately, so a pad that layout stretched can never skew
// an angle. The vertex is the pad's centre: a cut starts there and runs outward.
import { clientToPad, judgeCut, norm360, strokeToRay } from './angle-geometry.js';
import { polar } from './angle-draw.js';
import { strokeLength, strokePower, spikeOutline, buzzesBetween, createSparks, MAX_SPARKS, GOLD_SPARKS } from './pad-fx.js';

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
// Gold scrollwork in each corner of the square the circle sits in: a bracket, an inner curl, a bead and a diamond.
const CORNER = '<path d="M1.5 17V7.5Q1.5 1.5 7.5 1.5H17"/><path class="curl" d="M5.5 13Q5.5 5.5 13 5.5"/>'
  + '<circle cx="19.5" cy="1.5" r="1.1"/><circle cx="1.5" cy="19.5" r="1.1"/><path class="gem" d="M1.5 -0.6 3.6 1.5 1.5 3.6-0.6 1.5Z"/>';
const CORNERS = [0, 90, 180, 270].map(deg => `<g transform="rotate(${deg} 50 50)">${CORNER}</g>`).join('');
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
  root.innerHTML = '<svg viewBox="0 0 100 100" class="angle-pad-svg" aria-hidden="true">'
    + '<defs>'
    // Worn stone: fractal noise darkened into the disc, so the pad reads as a slab and not a flat colour.
    + '<filter id="pad-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/>'
    + '<feColorMatrix type="matrix" values="0 0 0 0 .02  0 0 0 0 .08  0 0 0 0 .06  0 0 0 .9 -.28" result="n"/>'
    + '<feComposite in="n" in2="SourceGraphic" operator="in"/></filter>'
    + '<radialGradient id="pad-sheen" cx="50%" cy="46%" r="60%"><stop offset="0" stop-color="#2c5a49"/><stop offset=".7" stop-color="#17332a"/><stop offset="1" stop-color="#0c1c16"/></radialGradient>'
    + '<linearGradient id="pad-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#e0a92a"/><stop offset="1" stop-color="#8a5f0a"/></linearGradient>'
    + '</defs>'
    + '<circle class="pad-disc" cx="50" cy="50" r="48"/>'
    + '<circle class="pad-grain" cx="50" cy="50" r="48" filter="url(#pad-grain)"/>'
    + `<g class="pad-ticks">${TICKS}</g>`
    + '<circle class="pad-ring" cx="50" cy="50" r="26"/>'
    + `<g class="pad-corners">${CORNERS}</g>`
    + '<line class="pad-wall" x1="50" y1="50" x2="50" y2="50"/>'
    + '<line class="pad-base" x1="50" y1="50" x2="90" y2="50"/>'
    + '<line class="pad-ghost" x1="50" y1="50" x2="50" y2="50"/>'
    + '<polygon class="pad-spikes" points=""/>'
    + '<polyline class="pad-glow" points=""/>'
    + '<polyline class="pad-stroke" points=""/>'
    + `<g class="pad-sparks">${'<circle class="pad-spark" cx="0" cy="0" r="0"/>'.repeat(MAX_SPARKS)}</g>`
    + '<text class="pad-label" x="50" y="50"></text>'
    + '<circle class="pad-halo" cx="50" cy="50" r="5"/>'
    + '<circle class="pad-vertex" cx="50" cy="50" r="3"/></svg>'
    + '<p class="pad-hint" role="status"></p>';
  const baseLine = root.querySelector('.pad-base');
  const wallLine = root.querySelector('.pad-wall');
  const ghost = root.querySelector('.pad-ghost');
  const stroke = root.querySelector('.pad-stroke');
  const glow = root.querySelector('.pad-glow');
  const spikes = root.querySelector('.pad-spikes');
  const sparkEls = [...root.querySelectorAll('.pad-spark')];
  const label = root.querySelector('.pad-label');
  const hint = root.querySelector('.pad-hint');
  parent.insertBefore(root, before);

  let active = false;
  let points = [];
  let pointerId = null;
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
  const clearFlash = () => { root.classList.remove('hit', 'miss'); };
  const rayEnd = angle => { const e = polar(50, 50, BASE_LEN, angle); return e; };
  const toPad = e => clientToPad(e.clientX, e.clientY, root.getBoundingClientRect(), PAD_SIZE);

  function finish(press) {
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
    // A hit bursts gold from where the cut ended; a miss only coughs a few dull sparks.
    if (kind === 'hit') burst(head, 26, 1, GOLD_SPARKS); else burst(head, 6, 0.2, ['#ff8a7d', '#ff5d4d']);
    // The stroke stays visible while the fiend reacts; the next problem's show() wipes it.
    timer = setTimeout(clearFlash, 600);
  }

  root.addEventListener('pointerdown', e => {
    if (!active || pointerId !== null) return;
    e.preventDefault?.();
    pointerId = e.pointerId;
    try { root.setPointerCapture?.(e.pointerId); } catch { /* a synthetic pointer cannot be captured */ }
    setHint('');
    points = [toPad(e)];
    buzzed = 0;
    paint();
    grow();
  });
  root.addEventListener('pointermove', e => {
    if (pointerId === null || e.pointerId !== pointerId) return;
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
    points = []; pointerId = null; paint();
  });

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
    show({ base = 0, target, wall = null, label: labelText = null, messages = {}, ariaLabel = '', hint: startHint = '' }) {
      clearTimeout(timer);
      clearFlash();
      problem = { base, target, messages };
      keyOffset = 0;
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
      if (!active) { points = []; pointerId = null; paint(); }
    },
    hide() { active = false; root.hidden = true; clearTimeout(timer); clearFlash(); },
    reject(reason) { setHint(problem.messages?.[reason] ?? ''); },
  };
}
