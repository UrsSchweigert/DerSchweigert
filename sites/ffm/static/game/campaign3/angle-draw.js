// How an angle is drawn: the numbers behind the picture in the speech bubble (canvas) and in
// the tap-to-choose answers (inline SVG). Pure, so the geometry is tested without a canvas.
// Angles are maths degrees (0° = +x, counter-clockwise); screen y grows downward, so y is
// flipped here once, in `polar`.

import { answerHtml } from '../campaign2/math-render.js';

const rad = deg => (deg * Math.PI) / 180;
const r1 = n => Math.round(n * 10) / 10;

/** A point at `deg` and distance `r` from (cx, cy), in screen space. */
export const polar = (cx, cy, r, deg) => ({ x: cx + r * Math.cos(rad(deg)), y: cy - r * Math.sin(rad(deg)) });

/**
 * The arms and arc of an angle between a base arm at `base` and a second arm `target`
 * degrees counter-clockwise from it; a negative target turns clockwise (-360 to 360).
 */
export function angleDrawing({ base = 0, target, cx, cy, len, arcR }) {
  if (!(target >= -360 && target <= 360)) throw new RangeError(`Cannot draw an angle of ${target}°`);
  return {
    vertex: { x: cx, y: cy },
    baseEnd: polar(cx, cy, len, base),
    rayEnd: polar(cx, cy, len, base + target),
    arcStart: polar(cx, cy, arcR, base),
    arcEnd: polar(cx, cy, arcR, base + target),
    // For ctx.arc: canvas angles run clockwise, so a maths angle a is -a, and the sweep is anticlockwise.
    canvasArc: { from: -rad(base), to: -rad(base + target), anticlockwise: target >= 0 },
    largeArc: Math.abs(target) > 180,
  };
}

const esc = value => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/** An answer picture: the base arm in white, the second arm in gold, a small arc between. */
export function angleOptionSvg(base, target) {
  const d = angleDrawing({ base, target, cx: 32, cy: 32, len: 26, arcR: 11 });
  const p = pt => `${r1(pt.x)} ${r1(pt.y)}`;
  // A full turn has no distinct end point to arc to, so it is drawn as a ring.
  const arc = Math.abs(target) >= 360
    ? '<circle cx="32" cy="32" r="11" fill="none" stroke="#f0f4ff" stroke-width="2"/>'
    : target !== 0 ? `<path d="M${p(d.arcStart)}A11 11 0 ${d.largeArc ? 1 : 0} ${target < 0 ? 1 : 0} ${p(d.arcEnd)}" fill="none" stroke="#f0f4ff" stroke-width="2"/>` : '';
  return `<svg class="angle-opt" viewBox="0 0 64 64" role="img" aria-label="${esc(`${target}°`)}" focusable="false">`
    + `<title>${esc(`${target}°`)}</title>${arc}`
    + `<line x1="32" y1="32" x2="${r1(d.baseEnd.x)}" y2="${r1(d.baseEnd.y)}" stroke="#f0f4ff" stroke-width="4" stroke-linecap="round"/>`
    + `<line x1="32" y1="32" x2="${r1(d.rayEnd.x)}" y2="${r1(d.rayEnd.y)}" stroke="#f5d36b" stroke-width="4" stroke-linecap="round"/>`
    + '<circle cx="32" cy="32" r="3.5" fill="#f5d36b"/></svg>';
}

/**
 * The HTML of each answer button, parallel to `problem.options`. `t` translates an i18n key.
 * Words come from the translation table and numbers are validated integers, and both are
 * escaped anyway, since this goes into innerHTML.
 *   name      the class of the drawn angle, as a word
 *   measure   the size as a number
 *   construct a picture of an angle of that size (the tap fallback for the swipe)
 */
export function angleOptionsHtml(problem, t) {
  return problem.options.map(option => {
    if (problem.kind === 'name') return esc(t(`angle.class.${option}`));
    if (['ratio', 'special', 'solve', 'circle'].includes(problem.kind)) return answerHtml(option);
    if (problem.kind === 'quadrant') return esc(['', 'I', 'II', 'III', 'IV'][Number(option)]);
    if (problem.kind === 'compare') return esc(option);
    if (problem.kind === 'side') return esc(t(`trig.side.${option}`));
    const degrees = Number(option);
    if (!Number.isInteger(degrees)) throw new TypeError(`Not an angle option: ${option}`);
    return problem.kind === 'measure' ? esc(`${degrees}°`) : angleOptionSvg(problem.base, degrees);
  });
}
