// The look and feel of a drawn cut, apart from the DOM so it can be tested: how long the stroke
// is, the spiked outline around it, how hard the phone should buzz, and the sparks it throws.
// Everything is in pad units (the pad is 100 x 100). Nothing here touches the angle judging.

export const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);

/** Length of the polyline through `points`, in pad units. */
export function strokeLength(points) {
  let total = 0;
  for (let i = 1; i < points.length; i++) total += dist(points[i - 1], points[i]);
  return total;
}

/** 0 for a tap, 1 for a stroke that reaches the rim: what the glow, the sparks and the buzz grow with. */
export const strokePower = length => Math.max(0, Math.min(1, length / 40));

/** Points `spacing` apart along the stroke (the first and last are kept). */
export function resample(points, spacing) {
  if (points.length < 2) return points.slice();
  const out = [points[0]];
  let need = spacing;   // distance still to walk before the next sample
  for (let i = 1; i < points.length; i++) {
    let from = points[i - 1];
    const to = points[i];
    let d = dist(from, to);
    while (d >= need && d > 0) {
      const t = need / d;
      from = { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
      out.push(from);
      d = dist(from, to);
      need = spacing;
    }
    need -= d;
  }
  const last = points[points.length - 1];
  if (dist(out[out.length - 1], last) > spacing / 3) out.push(last);
  return out;
}

/**
 * A spiked outline around the stroke: a closed polygon whose edge alternates between hugging the line
 * and standing off it, the standing-off points on opposite sides half a beat apart so it reads as a
 * row of thorns. The ends taper to a point. Returns "x,y x,y ..." for an SVG polygon, or '' when
 * there is no stroke to outline.
 */
export function spikeOutline(points, { spacing = 2.4, narrow = 1.2, wide = 3.8 } = {}) {
  const pts = resample(points, spacing);
  if (pts.length < 3) return '';
  const left = [];
  const right = [];
  const last = pts.length - 1;
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(last, i + 1)];
    const len = dist(a, b) || 1;
    const nx = -(b.y - a.y) / len;
    const ny = (b.x - a.x) / len;
    const taper = Math.min(1, i / 2, (last - i) / 2);
    const lw = (i % 2 === 0 ? wide : narrow) * taper;
    const rw = (i % 2 === 0 ? narrow : wide) * taper;
    left.push(`${(p.x + nx * lw).toFixed(1)},${(p.y + ny * lw).toFixed(1)}`);
    right.push(`${(p.x - nx * rw).toFixed(1)},${(p.y - ny * rw).toFixed(1)}`);
  });
  return [...left, ...right.reverse()].join(' ');
}

/** Pad units of drawing between two buzzes. */
export const BUZZ_EVERY = 7;

/** How long a buzz lasts at this stroke power: a tick under the finger that firms up as the line grows (ms). */
export const buzzMs = power => Math.round(4 + 26 * Math.max(0, Math.min(1, power)));

/** The buzzes a stroke has earned between `from` and `to` pad units long: [{ at, ms }]. */
export function buzzesBetween(from, to) {
  const out = [];
  for (let at = (Math.floor(from / BUZZ_EVERY) + 1) * BUZZ_EVERY; at <= to; at += BUZZ_EVERY) {
    out.push({ at, ms: buzzMs(strokePower(at)) });
  }
  return out;
}

/**
 * The correct cut, drawn as a zigzag from `from` to `to` for a miss to reveal: `teeth` sharp
 * turns alternating either side of the straight line, `amp` out. Returns an SVG points string.
 */
export function zigzagPoints(from, to, { teeth = 7, amp = 2.6 } = {}) {
  const len = dist(from, to) || 1;
  const nx = -(to.y - from.y) / len, ny = (to.x - from.x) / len;
  const out = [`${from.x.toFixed(1)},${from.y.toFixed(1)}`];
  for (let i = 1; i < teeth * 2; i++) {
    const f = i / (teeth * 2);
    const side = (i % 2 ? 1 : -1) * amp;
    out.push(`${(from.x + (to.x - from.x) * f + nx * side).toFixed(1)},${(from.y + (to.y - from.y) * f + ny * side).toFixed(1)}`);
  }
  out.push(`${to.x.toFixed(1)},${to.y.toFixed(1)}`);
  return out.join(' ');
}

export const MAX_SPARKS = 72;
export const SPARK_COLOURS = Object.freeze(['#ffffff', '#bfe0ff', '#6aa8ff']);
export const MISS_SPARKS = Object.freeze(['#ffb3a7', '#ff6b57', '#d92f2f']);
export const GOLD_SPARKS = Object.freeze(['#fff3c4', '#f5d36b', '#d6a100']);

/**
 * A small particle store. `emit` adds sparks at a point; `step(seconds)` moves them and drops the
 * dead; `live` is what to draw. `rng` is injectable so a test is deterministic.
 */
export function createSparks(rng = Math.random) {
  let live = [];
  return {
    get live() { return live; },
    emit(x, y, count, power = 0.5, colours = SPARK_COLOURS) {
      for (let i = 0; i < count && live.length < MAX_SPARKS; i++) {
        const a = rng() * Math.PI * 2;
        const speed = (6 + rng() * 22) * (0.5 + power);
        const max = 0.25 + rng() * 0.35;
        live.push({
          x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: max, max,
          size: 0.5 + rng() * (0.6 + power), colour: colours[Math.floor(rng() * colours.length) % colours.length],
        });
      }
    },
    step(dt) {
      live = live.filter(s => {
        s.life -= dt;
        s.x += s.vx * dt; s.y += s.vy * dt;
        s.vx *= 0.94; s.vy *= 0.94;
        return s.life > 0;
      });
      return live;
    },
    clear() { live = []; },
  };
}
