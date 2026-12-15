// The cut pad of the Angles campaign: a big circle the child draws a ray in, replacing the
// answer buttons. The judging is pure (judgePadStroke) so it is testable without a DOM; the
// controller below only turns pointer events into points and paints the child's stroke.
//
// The pad is a 100 x 100 square in its own units. Pointer positions are mapped with
// clientToPad, which scales x and y separately, so a pad that layout stretched can never skew
// an angle. The vertex is the pad's centre: a cut starts there and runs outward.
import { clientToPad, judgeCut, norm360, strokeToRay } from './angle-geometry.js';
import { polar } from './angle-draw.js';

export const PAD_SIZE = 100;
export const PAD_CENTRE = Object.freeze({ x: 50, y: 50 });
const BASE_LEN = 40;
// In pad units: a cut shorter than a third of the radius is a tap, and it must start near the middle.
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
export function createAnglePad({ doc = document, parent, before = null, onStroke }) {
  const root = doc.createElement('div');
  root.id = 'angle-pad';
  root.hidden = true;
  root.tabIndex = 0;
  root.setAttribute('role', 'application');
  // Static markup, no data in it: parsing it as HTML puts the <svg> in the right namespace
  // without naming one. The question's own numbers are written with textContent below.
  root.innerHTML = '<svg viewBox="0 0 100 100" class="angle-pad-svg" aria-hidden="true">'
    + '<circle class="pad-disc" cx="50" cy="50" r="48"/>'
    + '<circle class="pad-ring" cx="50" cy="50" r="26"/>'
    + '<line class="pad-wall" x1="50" y1="50" x2="50" y2="50"/>'
    + '<line class="pad-base" x1="50" y1="50" x2="90" y2="50"/>'
    + '<line class="pad-ghost" x1="50" y1="50" x2="50" y2="50"/>'
    + '<polyline class="pad-stroke" points=""/>'
    + '<text class="pad-label" x="50" y="50"></text>'
    + '<circle class="pad-vertex" cx="50" cy="50" r="3"/></svg>'
    + '<p class="pad-hint" role="status"></p>';
  const baseLine = root.querySelector('.pad-base');
  const wallLine = root.querySelector('.pad-wall');
  const ghost = root.querySelector('.pad-ghost');
  const stroke = root.querySelector('.pad-stroke');
  const label = root.querySelector('.pad-label');
  const hint = root.querySelector('.pad-hint');
  parent.insertBefore(root, before);

  let active = false;
  let points = [];
  let pointerId = null;
  let problem = { base: 0, target: 0, messages: {} };
  let keyOffset = 0;
  let timer = null;

  const paint = () => stroke.setAttribute('points', points.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
  const setHint = text => { hint.textContent = text || ''; };
  const clearFlash = () => { root.classList.remove('hit', 'miss'); };
  const rayEnd = angle => { const e = polar(50, 50, BASE_LEN, angle); return e; };
  const toPad = e => clientToPad(e.clientX, e.clientY, root.getBoundingClientRect(), PAD_SIZE);

  function finish(press) {
    const taken = points;
    points = [];
    pointerId = null;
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
    paint();
  });
  root.addEventListener('pointermove', e => {
    if (pointerId === null || e.pointerId !== pointerId) return;
    points.push(toPad(e));
    paint();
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
      points = []; pointerId = null; paint();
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
