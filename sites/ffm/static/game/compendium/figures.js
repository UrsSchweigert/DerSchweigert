// The compendium's pictures, drawn as small inline SVGs. Everything is built from numbers the entry
// data passes in (coerced with Number below), never from text, so a figure cannot carry markup.
// Colours come from the classes in compendium.css, which keeps them in the app's palette.

const n = v => {
  const x = Number(v);
  if (!Number.isFinite(x)) throw new RangeError('A figure needs finite numbers');
  return x;
};
const r1 = v => Math.round(v * 10) / 10;

function svg(w, h, label, inner) {
  // width/height give the picture its natural size; max-width in compendium.css only shrinks it on a narrow card.
  return `<svg class="fig" width="${r1(w)}" height="${r1(h)}" viewBox="0 0 ${r1(w)} ${r1(h)}" role="img" aria-label="${label}">${inner}</svg>`;
}

/** A row of apples, the last `crossed` of them struck through ("8 apples, 3 eaten"). */
function apples({ total, crossed = 0 }) {
  total = n(total); crossed = n(crossed);
  const step = 38, w = total * step + 6, h = 58;
  let out = '';
  for (let i = 0; i < total; i++) {
    const cx = 22 + i * step, gone = i >= total - crossed;
    out += `<g class="${gone ? 'fig-gone' : ''}"><circle class="fig-apple" cx="${cx}" cy="34" r="15"/>` +
      `<path class="fig-leaf" d="M${cx} 19 q4 -9 11 -8 q-1 8 -11 8z"/></g>`;
    if (gone) out += `<path class="fig-cross" d="M${cx - 13} 21 L${cx + 13} 47 M${cx + 13} 21 L${cx - 13} 47"/>`;
  }
  return svg(w, h, `${total} Äpfel, ${crossed} davon durchgestrichen`, out);
}

/** A number line with curved hops. hops: [{from, to, label}]. */
function numberLine({ min, max, hops = [], marks = [] }) {
  min = n(min); max = n(max);
  const W = 420, pad = 24, y = 62, H = 100;
  const x = v => pad + ((v - min) / (max - min)) * (W - 2 * pad);
  const showAll = max - min <= 20;
  let out = `<line class="fig-axis" x1="${pad - 8}" y1="${y}" x2="${W - pad + 8}" y2="${y}"/>`;
  for (let v = min; v <= max; v++) {
    const label = showAll || marks.includes(v);
    out += `<line class="fig-tick" x1="${r1(x(v))}" y1="${y - 5}" x2="${r1(x(v))}" y2="${y + 5}"/>`;
    if (label) out += `<text class="fig-num" x="${r1(x(v))}" y="${y + 22}" text-anchor="middle">${v}</text>`;
  }
  hops.forEach(h => {
    const a = x(n(h.from)), b = x(n(h.to)), mid = (a + b) / 2, lift = Math.min(46, 16 + Math.abs(b - a) / 4);
    out += `<path class="fig-hop" d="M${r1(a)} ${y - 4} Q${r1(mid)} ${r1(y - 4 - lift * 1.6)} ${r1(b)} ${y - 4}"/>` +
      `<path class="fig-arrowhead" d="M${r1(b)} ${y - 4} l-4 -7 l8 0z"/>`;
    if (h.label !== undefined) {
      out += `<text class="fig-hoplabel" x="${r1(mid)}" y="${r1(y - 10 - lift * 0.8)}" text-anchor="middle">${String(h.label).replace(/[^0-9+−-]/g, '')}</text>`;
    }
  });
  return svg(W, H, `Zahlenstrahl von ${min} bis ${max}`, out);
}

/** A rectangle cut into cols × rows cells; the first pickCols columns and pickRows rows are shaded. */
function areaProduct({ cols, rows, pickCols, pickRows }) {
  cols = n(cols); rows = n(rows); pickCols = n(pickCols); pickRows = n(pickRows);
  const cw = 56, ch = 48, W = cols * cw + 4, H = rows * ch + 4;
  let out = '';
  for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) {
    const a = c < pickCols, b = r < pickRows;
    out += `<rect class="${a && b ? 'fig-strong' : a || b ? 'fig-soft' : 'fig-empty'}" x="${2 + c * cw}" y="${2 + r * ch}" width="${cw}" height="${ch}"/>`;
  }
  return svg(W, H, `Rechteck mit ${cols * rows} gleich großen Feldern, ${pickCols * pickRows} davon doppelt markiert`, out);
}

/** `wholes` strips, each cut into `parts` pieces, every piece numbered. */
function strips({ wholes, parts }) {
  wholes = n(wholes); parts = n(parts);
  const cw = 44, ch = 34, gap = 8, W = parts * cw + 4, H = wholes * (ch + gap) + 4 - gap;
  let out = '', k = 1;
  for (let s = 0; s < wholes; s++) for (let p = 0; p < parts; p++, k++) {
    const X = 2 + p * cw, Y = 2 + s * (ch + gap);
    out += `<rect class="fig-strong" x="${X}" y="${Y}" width="${cw}" height="${ch}"/>` +
      `<text class="fig-num fig-onfill" x="${X + cw / 2}" y="${Y + ch / 2 + 5}" text-anchor="middle">${k}</text>`;
  }
  return svg(W, H, `${wholes} Streifen, jeder in ${parts} gleiche Teile geteilt, zusammen ${wholes * parts} Teile`, out);
}

// ---- more figures (numbers and a short allow-listed label only; nothing here can carry markup) ----

/** A label keeps letters, digits, Greek letters and a few maths signs; everything else is dropped. */
const label = v => String(v ?? '').replace(/[^0-9A-Za-zα-ωΑ-Ω°+−\-=?·:/()., ²³√π]/g, '').slice(0, 24);
const rad = d => (d * Math.PI) / 180;
const px = v => r1(v);

/** Ten-frame(s): 2 × 5 boxes each, `filled` of them holding a counter. */
function tenFrame({ frames = 1, filled }) {
  frames = n(frames); filled = n(filled);
  const cell = 34, W = frames * (5 * cell + 14) + 4, H = 2 * cell + 4;
  let out = '', k = 0;
  for (let f = 0; f < frames; f++) for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++, k++) {
    const x = 2 + f * (5 * cell + 14) + c * cell, y = 2 + r * cell;
    const idx = f * 10 + r * 5 + c;
    out += `<rect class="fig-empty" x="${x}" y="${y}" width="${cell}" height="${cell}"/>`;
    if (idx < filled) out += `<circle class="fig-strong" cx="${x + cell / 2}" cy="${y + cell / 2}" r="${cell / 2 - 5}"/>`;
  }
  return svg(W, H, `${frames} Zehnerfeld${frames > 1 ? 'er' : ''} mit ${filled} Plättchen`, out);
}

/** rows × cols dots: the multiplication array. */
function dotArray({ rows, cols }) {
  rows = n(rows); cols = n(cols);
  const g = 26, W = cols * g + 8, H = rows * g + 8;
  let out = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out += `<circle class="fig-strong" cx="${4 + g / 2 + c * g}" cy="${4 + g / 2 + r * g}" r="9"/>`;
  return svg(W, H, `${rows} Reihen mit je ${cols} Punkten, zusammen ${rows * cols}`, out);
}

/** `groups` circles with `each` dots in every one: sharing and grouping. */
function groups({ groups: count, each }) {
  count = n(count); each = n(each);
  const perRow = Math.min(count, 4), rowsN = Math.ceil(count / perRow), R = 38, gap = 14;
  const W = perRow * (2 * R + gap) + 4, H = rowsN * (2 * R + gap) + 4;
  let out = '';
  for (let g = 0; g < count; g++) {
    const cx = 2 + R + (g % perRow) * (2 * R + gap), cy = 2 + R + Math.floor(g / perRow) * (2 * R + gap);
    out += `<circle class="fig-empty" cx="${cx}" cy="${cy}" r="${R}"/>`;
    const cols = Math.ceil(Math.sqrt(each));
    for (let i = 0; i < each; i++) {
      out += `<circle class="fig-strong" cx="${px(cx + (((i % cols) - (cols - 1) / 2) * 17))}" cy="${px(cy + (Math.floor(i / cols) - (Math.ceil(each / cols) - 1) / 2) * 17)}" r="6"/>`;
    }
  }
  return svg(W, H, `${count} Gruppen mit je ${each}, zusammen ${count * each}`, out);
}

/** Stacked bars of equal width, each cut into `parts` with `filled` shaded: equivalent fractions, adding, ordering. */
function fractionBars({ bars }) {
  const barW = 300, W = 372, h = 34, gap = 10, H = bars.length * (h + gap) - gap + 4;
  let out = '';
  bars.forEach((b, i) => {
    const parts = n(b.parts), filled = n(b.filled), y = 2 + i * (h + gap), w = (barW - 4) / parts;
    for (let p = 0; p < parts; p++) out += `<rect class="${p < filled ? 'fig-strong' : 'fig-empty'}" x="${px(2 + p * w)}" y="${y}" width="${px(w)}" height="${h}"/>`;
    if (b.label !== undefined) out += `<text class="fig-num" x="${barW + 10}" y="${y + h / 2 + 5}">${label(b.label)}</text>`;
  });
  return svg(W, H, `${bars.length} Streifen, in gleich große Teile geteilt`, out);
}

/** A circle cut into `parts` sectors, `filled` of them shaded. */
function pie({ parts, filled }) {
  parts = n(parts); filled = n(filled);
  const R = 70, c = R + 4;
  let out = '';
  for (let i = 0; i < parts; i++) {
    const a0 = -90 + (360 / parts) * i, a1 = a0 + 360 / parts;
    const [x0, y0, x1, y1] = [c + R * Math.cos(rad(a0)), c + R * Math.sin(rad(a0)), c + R * Math.cos(rad(a1)), c + R * Math.sin(rad(a1))];
    out += parts === 1
      ? `<circle class="${filled ? 'fig-strong' : 'fig-empty'}" cx="${c}" cy="${c}" r="${R}"/>`
      : `<path class="${i < filled ? 'fig-strong' : 'fig-empty'}" d="M${c} ${c} L${px(x0)} ${px(y0)} A${R} ${R} 0 ${360 / parts > 180 ? 1 : 0} 1 ${px(x1)} ${px(y1)}Z"/>`;
  }
  return svg(2 * c, 2 * c, `Kreis in ${parts} gleiche Teile, ${filled} davon eingefärbt`, out);
}

/** n × n dots; the last row and column (the "L") are marked: n² = (n−1)² + (2n−1). */
function squares({ n: side, markL = true }) {
  side = n(side);
  const g = 24, W = side * g + 8;
  let out = '';
  for (let r = 0; r < side; r++) for (let c = 0; c < side; c++) {
    const edge = markL && (r === side - 1 || c === side - 1);
    out += `<circle class="${edge ? 'fig-apple' : 'fig-strong'}" cx="${4 + g / 2 + c * g}" cy="${4 + g / 2 + r * g}" r="8"/>`;
  }
  return svg(W, W, `Quadrat aus ${side} mal ${side} Punkten`, out);
}

// An angle: base ray to the right, second ray turned counter-clockwise by `deg`, an arc, a label.
function arcPath(cx, cy, r, from, to) {
  const a = Math.min(to - from, 359.9);
  const [x0, y0] = [cx + r * Math.cos(rad(from)), cy - r * Math.sin(rad(from))];
  const [x1, y1] = [cx + r * Math.cos(rad(from + a)), cy - r * Math.sin(rad(from + a))];
  return `M${px(x0)} ${px(y0)} A${r} ${r} 0 ${a > 180 ? 1 : 0} 0 ${px(x1)} ${px(y1)}`;
}
const ray = (cx, cy, L, deg, cls = 'fig-hop') => `<line class="${cls}" x1="${cx}" y1="${cy}" x2="${px(cx + L * Math.cos(rad(deg)))}" y2="${px(cy - L * Math.sin(rad(deg)))}"/>`;
const at = (cx, cy, r, deg) => [px(cx + r * Math.cos(rad(deg))), px(cy - r * Math.sin(rad(deg)))];

/** One angle of `deg` degrees (0-360), optionally with a right-angle mark and a label. */
function angle({ deg, text, rightMark = false }) {
  deg = n(deg);
  const cx = 100, cy = 100, L = 80;
  let out = ray(cx, cy, L, 0) + ray(cx, cy, L, deg) + `<circle class="fig-vertex" cx="${cx}" cy="${cy}" r="3.5"/>`;
  if (rightMark && deg === 90) out += `<path class="fig-axis fig-thin" d="M${cx + 16} ${cy} L${cx + 16} ${cy - 16} L${cx} ${cy - 16}"/>`;
  else out += `<path class="fig-arc" d="${arcPath(cx, cy, 26, 0, deg)}"/>`;
  const [lx, ly] = at(cx, cy, 46, deg / 2);
  out += `<text class="fig-hoplabel" x="${lx}" y="${ly + 5}" text-anchor="middle">${label(text ?? `${deg}°`)}</text>`;
  return svg(200, 200, `Ein Winkel von ${deg} Grad`, out);
}

/** A complement ("makes a right angle") or supplement ("makes a straight line") pair around a middle ray. */
function anglePair({ deg, kind }) {
  deg = n(deg);
  const whole = kind === 'supplement' ? 180 : 90, cx = 100, cy = 120, L = 82;
  let out = ray(cx, cy, L, 0) + ray(cx, cy, L, whole, kind === 'supplement' ? 'fig-hop' : 'fig-hop') + ray(cx, cy, L, deg, 'fig-wall');
  if (kind === 'supplement') out = ray(cx, cy, L, 0) + ray(cx, cy, L, 180) + ray(cx, cy, L, deg, 'fig-wall');
  out += `<circle class="fig-vertex" cx="${cx}" cy="${cy}" r="3.5"/>`;
  out += `<path class="fig-arc" d="${arcPath(cx, cy, 24, 0, deg)}"/><path class="fig-arc fig-arc2" d="${arcPath(cx, cy, 34, deg, whole)}"/>`;
  const [a1x, a1y] = at(cx, cy, 52, deg / 2), [a2x, a2y] = at(cx, cy, 58, (deg + whole) / 2);
  out += `<text class="fig-hoplabel" x="${a1x}" y="${a1y + 5}" text-anchor="middle">${deg}°</text><text class="fig-hoplabel" x="${a2x}" y="${a2y + 5}" text-anchor="middle">?</text>`;
  return svg(200, 140, kind === 'supplement' ? `Zwei Winkel auf einer Geraden: ${deg} Grad und ein gesuchter` : `Zwei Winkel in einem rechten Winkel: ${deg} Grad und ein gesuchter`, out);
}

/** A triangle drawn from its three angles (they must add to 180). `labels`: text at each corner, default the angle. */
function triangle({ angles, labels }) {
  const [a, b, c] = angles.map(n);
  if (Math.abs(a + b + c - 180) > 1e-6) throw new RangeError('The angles of a triangle add up to 180');
  const AB = 100, AC = (AB * Math.sin(rad(b))) / Math.sin(rad(c));
  const A = [0, 0], B = [AB, 0], C = [AC * Math.cos(rad(a)), -AC * Math.sin(rad(a))];
  const xs = [A[0], B[0], C[0]], ys = [A[1], B[1], C[1]];
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min(250 / (maxX - minX), 150 / (maxY - minY)), pad = 26;
  const P = [A, B, C].map(([x, y]) => [px(pad + (x - minX) * scale), px(pad + (y - minY) * scale)]);
  const W = (maxX - minX) * scale + 2 * pad, H = (maxY - minY) * scale + 2 * pad;
  let out = `<polygon class="fig-tri" points="${P.map(p => p.join(',')).join(' ')}"/>`;
  const cen = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  P.forEach(([x, y], i) => {
    const dx = cen[0] - x, dy = cen[1] - y, d = Math.hypot(dx, dy) || 1;
    out += `<text class="fig-hoplabel" x="${px(x + (dx / d) * 30)}" y="${px(y + (dy / d) * 30 + 5)}" text-anchor="middle">${label(labels?.[i] ?? `${[a, b, c][i]}°`)}</text>`;
  });
  return svg(W, H, `Dreieck mit den Winkeln ${a}, ${b} und ${c} Grad`, out);
}

/** The right triangle for sin, cos, tan: angle α bottom left, right angle bottom right. */
function rightTriangle({ opposite = '', adjacent = '', hypotenuse = '', angleText = 'α', highlight = '' }) {
  const A = [30, 150], B = [230, 150], C = [230, 40];
  const side = (p, q, name) => `<line class="${highlight === name ? 'fig-hl' : 'fig-tri-side'}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;
  let out = side(A, B, 'adjacent') + side(B, C, 'opposite') + side(A, C, 'hypotenuse');
  out += `<path class="fig-axis fig-thin" d="M${B[0] - 14} ${B[1]} L${B[0] - 14} ${B[1] - 14} L${B[0]} ${B[1] - 14}"/>`;
  out += `<path class="fig-arc" d="${arcPath(A[0], A[1], 34, 0, (Math.atan2(110, 200) * 180) / Math.PI)}"/>`;
  out += `<text class="fig-hoplabel" x="${A[0] + 46}" y="${A[1] - 6}" text-anchor="middle">${label(angleText)}</text>`;
  out += `<text class="fig-num" x="${(A[0] + B[0]) / 2}" y="${A[1] + 22}" text-anchor="middle">${label(adjacent)}</text>`;
  out += `<text class="fig-num" x="${B[0] + 8}" y="${(B[1] + C[1]) / 2}">${label(opposite)}</text>`;
  out += `<text class="fig-num" x="${(A[0] + C[0]) / 2 - 12}" y="${(A[1] + C[1]) / 2 - 8}" text-anchor="end">${label(hypotenuse)}</text>`;
  return svg(300, 180, 'Rechtwinkliges Dreieck mit Winkel alpha, Gegenkathete, Ankathete und Hypotenuse', out);
}

/** The unit circle with the point at `deg`, its cosine (horizontal) and sine (vertical) drawn. */
function unitCircle({ deg, cosText = 'cos', sinText = 'sin', quadrants = true }) {
  deg = n(deg);
  const c = 140, R = 90, [x, y] = at(c, c, R, deg);
  let out = `<circle class="fig-circle" cx="${c}" cy="${c}" r="${R}"/>` +
    `<line class="fig-axis fig-thin" x1="${c - R - 14}" y1="${c}" x2="${c + R + 14}" y2="${c}"/><line class="fig-axis fig-thin" x1="${c}" y1="${c + R + 14}" x2="${c}" y2="${c - R - 14}"/>`;
  out += `<line class="fig-hl" x1="${c}" y1="${c}" x2="${x}" y2="${y}"/>` +
    `<line class="fig-hop" x1="${x}" y1="${c}" x2="${x}" y2="${y}"/><line class="fig-cos" x1="${c}" y1="${c}" x2="${x}" y2="${c}"/>` +
    `<circle class="fig-vertex" cx="${x}" cy="${y}" r="4.5"/><path class="fig-arc" d="${arcPath(c, c, 24, 0, deg)}"/>`;
  out += `<text class="fig-hoplabel" x="${px((x + c) / 2)}" y="${px(c + (y < c ? 18 : -8))}" text-anchor="middle">${label(cosText)}</text>` +
    `<text class="fig-hoplabel" x="${px(x + (x >= c ? 8 : -8))}" y="${px((y + c) / 2)}" text-anchor="${x >= c ? 'start' : 'end'}">${label(sinText)}</text>`;
  if (quadrants) [['I', 1], ['II', 2], ['III', 3], ['IV', 4]].forEach(([q, i]) => {
    const [qx, qy] = at(c, c, 72, 45 + 90 * (i - 1));
    out += `<text class="fig-quadrant" x="${qx}" y="${qy + 5}" text-anchor="middle">${q}</text>`;
  });
  return svg(2 * c, 2 * c - 20, `Einheitskreis mit einem Punkt bei ${deg} Grad`, out);
}

export const FIGURES = Object.freeze({ apples, numberLine, areaProduct, strips, tenFrame, dotArray, groups, fractionBars, pie, squares, angle, anglePair, triangle, rightTriangle, unitCircle });

/** The SVG markup of a figure, or null when the id is unknown. */
export function figureSvg(id, args = {}) {
  const make = Object.hasOwn(FIGURES, id) ? FIGURES[id] : null;
  return make ? make(args) : null;
}
