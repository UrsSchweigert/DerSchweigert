// A right triangle for the "name the side" questions: pure geometry, so the picture is tested
// without a canvas. The right angle is at C and the marked angle (the child's reference) is at A.
// Relative to A: the leg across from it is the OPPOSITE, the leg that touches it is the ADJACENT,
// and the long side is the HYPOTENUSE. Rotating and mirroring the whole triangle is what keeps the
// child from learning "the bottom side is the adjacent".

export const SIDES = Object.freeze(['opposite', 'adjacent', 'hypotenuse']);

const rad = deg => (deg * Math.PI) / 180;
const norm = a => { const t = ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); return t - Math.PI; };

/**
 * @param {{rot?:number, mirror?:boolean, legs?:[number,number], cx:number, cy:number, size:number}} spec
 *   rot: degrees counter-clockwise; legs: [AC, BC] lengths; size: the longest extent in pixels.
 * @returns the corners and sides in canvas space (y down), the arc that marks the angle at A and the
 *   square that marks the right angle at C.
 */
export function triangleDrawing({ rot = 0, mirror = false, legs = [3, 2], cx, cy, size }) {
  const [ac, bc] = legs;
  if (!(ac > 0 && bc > 0)) throw new RangeError('A triangle needs two positive legs');
  const raw = { C: [0, 0], A: [ac, 0], B: [0, bc] };
  const t = rad(rot);
  const placed = {};
  for (const [k, [x0, y0]] of Object.entries(raw)) {
    const x = mirror ? -x0 : x0;
    placed[k] = [x * Math.cos(t) - y0 * Math.sin(t), x * Math.sin(t) + y0 * Math.cos(t)];
  }
  const xs = Object.values(placed).map(p => p[0]);
  const ys = Object.values(placed).map(p => p[1]);
  const mx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const my = (Math.min(...ys) + Math.max(...ys)) / 2;
  const extent = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  const k = size / extent;
  const pt = ([x, y]) => ({ x: cx + (x - mx) * k, y: cy - (y - my) * k });
  const A = pt(placed.A); const B = pt(placed.B); const C = pt(placed.C);

  const toward = (from, to) => Math.atan2(to.y - from.y, to.x - from.x);
  const arcFrom = toward(A, C);
  const arcTo = toward(A, B);
  const delta = norm(arcTo - arcFrom);
  const r = Math.min(Math.hypot(C.x - A.x, C.y - A.y), Math.hypot(B.x - A.x, B.y - A.y)) * 0.32;
  // The square at the right angle, one corner on C, along the two legs.
  const q = Math.min(Math.hypot(A.x - C.x, A.y - C.y), Math.hypot(B.x - C.x, B.y - C.y)) * 0.22;
  const ua = { x: (A.x - C.x) / Math.hypot(A.x - C.x, A.y - C.y), y: (A.y - C.y) / Math.hypot(A.x - C.x, A.y - C.y) };
  const ub = { x: (B.x - C.x) / Math.hypot(B.x - C.x, B.y - C.y), y: (B.y - C.y) / Math.hypot(B.x - C.x, B.y - C.y) };
  return {
    A, B, C,
    sides: { opposite: [B, C], adjacent: [A, C], hypotenuse: [A, B] },
    angleArc: { x: A.x, y: A.y, r, from: arcFrom, to: arcFrom + delta, anticlockwise: delta < 0 },
    rightMark: [
      { x: C.x + ua.x * q, y: C.y + ua.y * q },
      { x: C.x + (ua.x + ub.x) * q, y: C.y + (ua.y + ub.y) * q },
      { x: C.x + ub.x * q, y: C.y + ub.y * q },
    ],
  };
}

/** Which of the three sides a segment is, relative to the marked angle (for tests and checks). */
export function sideOf(drawing, p, q) {
  const same = (u, v) => (u === p && v === q) || (u === q && v === p);
  for (const [name, [u, v]] of Object.entries(drawing.sides)) if (same(u, v)) return name;
  return null;
}
