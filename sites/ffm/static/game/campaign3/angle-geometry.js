// Swipe geometry for the Angles campaign: pure functions, no DOM, so every rule is testable.
//
// Convention: angles are degrees in the maths direction, 0° = +x and counter-clockwise
// positive. Canvas y grows downward, so y is flipped exactly once, in toMathAngle, and
// nowhere else.

export const norm360 = a => ((a % 360) + 360) % 360;

/** Direction of a canvas-space vector (dx right, dy DOWN) as a maths angle in [0, 360). */
export const toMathAngle = (dx, dy) => norm360((Math.atan2(-dy, dx) * 180) / Math.PI);

/**
 * Smallest difference between two directions. `period` 360 compares rays, 180 compares
 * undirected lines (a line at 10° and one at 190° are the same line).
 */
export function angularError(a, b, period = 360) {
  const d = ((((a - b) % period) + period) % period);
  return Math.min(d, period - d);
}

/** The angle swept counter-clockwise from the base arm to the ray, in [0, 360): reflex works. */
export const sweptAngle = (baseAngle, rayAngle) => norm360(rayAngle - baseAngle);

/**
 * Pointer position to the pad's own square coordinate system. X and Y scale separately, so a
 * pad that is stretched by layout never skews an angle; a square pad makes both scales equal.
 */
export function clientToPad(clientX, clientY, rect, size = 100) {
  if (!(rect?.width > 0) || !(rect?.height > 0)) throw new RangeError('The pad has no size');
  return { x: ((clientX - rect.left) / rect.width) * size, y: ((clientY - rect.top) / rect.height) * size };
}

const dist = (p, q) => Math.hypot(q.x - p.x, q.y - p.y);

/**
 * Turn raw pointer samples (canvas space, y down) into a ray from the vertex.
 *
 * The direction is the samples' principal axis (total least squares), which a wobbly finger
 * moves far less than the last two samples would, oriented from the first sample toward the
 * last. Strokes that are too short, too curved, or that do not start near the vertex are
 * rejected with a reason, so the caller can ask the child to try again instead of marking a miss.
 *
 * @param {{x:number,y:number}[]} points
 * @param {{vertex?:{x:number,y:number}, minLength?:number, maxStartDist?:number, minStraightness?:number}} [opts]
 * @returns {{ok:true, angle:number, length:number, straightness:number, start:object, end:object}
 *   | {ok:false, reason:'short'|'curved'|'far-from-vertex'}}
 */
export function strokeToRay(points, { vertex, minLength = 40, maxStartDist = 60, minStraightness = 0.85 } = {}) {
  if (!Array.isArray(points) || points.length < 2) return { ok: false, reason: 'short' };
  const start = points[0];
  const end = points[points.length - 1];
  const chord = dist(start, end);
  if (chord < minLength) return { ok: false, reason: 'short' };
  if (vertex && dist(start, vertex) > maxStartDist) return { ok: false, reason: 'far-from-vertex' };
  let path = 0;
  for (let i = 1; i < points.length; i++) path += dist(points[i - 1], points[i]);
  const straightness = path > 0 ? chord / path : 0;
  if (straightness < minStraightness) return { ok: false, reason: 'curved' };

  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  let sxx = 0; let sxy = 0; let syy = 0;
  for (const p of points) {
    sxx += (p.x - mx) ** 2; sxy += (p.x - mx) * (p.y - my); syy += (p.y - my) ** 2;
  }
  const theta = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  let dx = Math.cos(theta);
  let dy = Math.sin(theta);
  if (dx * (end.x - start.x) + dy * (end.y - start.y) < 0) { dx = -dx; dy = -dy; }
  return { ok: true, angle: toMathAngle(dx, dy), length: chord, straightness, start, end };
}

/**
 * Judge one cut against a target.
 *   mode 'ray'  : the stroke is the second arm; compared as swept from `base`, period 360.
 *   mode 'line' : a free line (period 180), for "cut along a line at x degrees".
 * A hit is within `tol` degrees; a clean cut is within a third of it.
 *
 * @returns {{hit:boolean, clean:boolean, error:number, measured:number}}
 */
export function judgeCut({ target, base = 0, stroke, tol, mode = 'ray' }) {
  if (!stroke?.ok) throw new TypeError('judgeCut needs a stroke that strokeToRay accepted');
  if (!(tol > 0)) throw new RangeError('tol must be positive');
  const period = mode === 'line' ? 180 : 360;
  const measured = mode === 'line' ? ((stroke.angle - base) % 180 + 180) % 180 : sweptAngle(base, stroke.angle);
  const error = angularError(measured, target, period);
  return { hit: error <= tol, clean: error <= tol / 3, error, measured };
}

// --- tolerance ---------------------------------------------------------------------------

/** Finger jitter on a phone is about ±3-4° over a 150 px stroke; never ask for less than this. */
export const TOLERANCE_FLOOR = 5;
export const DIFFICULTY_TOLERANCE_SCALE = Object.freeze({ easy: 1.5, medium: 1, hard: 0.6 });

/** The level's tolerance scaled by the difficulty setting, never below the jitter floor. */
export function scaleTolerance(tol, difficulty = 'medium') {
  const scale = DIFFICULTY_TOLERANCE_SCALE[difficulty];
  if (scale === undefined) throw new RangeError(`Unknown difficulty "${difficulty}"`);
  return Math.max(TOLERANCE_FLOOR, Math.round(tol * scale * 2) / 2);
}
