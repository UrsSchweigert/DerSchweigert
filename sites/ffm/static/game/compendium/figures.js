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
const label = v => String(v ?? '').replace(/[^0-9A-Za-zα-ωΑ-Ω°+−\-=?·:/()., ²³√π⁰¹⁴⁵⁶⁷⁸⁹⁻ˣ₀₁₂₃₄₅₆₇₈₉]/g, '').slice(0, 24);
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
function rightTriangle({ opposite = '', adjacent = '', hypotenuse = '', angleText = 'α', highlight = '', known = '' }) {
  const A = [30, 150], B = [230, 150], C = [230, 40];
  const side = (p, q, name) => `<line class="${highlight === name ? 'fig-hl' : known === name ? 'fig-hl2' : 'fig-tri-side'}" x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}"/>`;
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
function unitCircle({ deg, cosText = 'cos', sinText = 'sin', quadrants = true, ref = false, arc = false }) {
  deg = n(deg);
  const c = 140, R = 90, [x, y] = at(c, c, R, deg);
  let out = `<circle class="fig-circle" cx="${c}" cy="${c}" r="${R}"/>` +
    `<line class="fig-axis fig-thin" x1="${c - R - 14}" y1="${c}" x2="${c + R + 14}" y2="${c}"/><line class="fig-axis fig-thin" x1="${c}" y1="${c + R + 14}" x2="${c}" y2="${c - R - 14}"/>`;
  out += `<line class="fig-hl" x1="${c}" y1="${c}" x2="${x}" y2="${y}"/>` +
    `<line class="fig-hop" x1="${x}" y1="${c}" x2="${x}" y2="${y}"/><line class="fig-cos" x1="${c}" y1="${c}" x2="${x}" y2="${c}"/>` +
    `<circle class="fig-vertex" cx="${x}" cy="${y}" r="4.5"/><path class="fig-arc" d="${arcPath(c, c, 24, 0, deg)}"/>`;
  out += `<text class="fig-hoplabel" x="${px((x + c) / 2)}" y="${px(c + (y < c ? 18 : -8))}" text-anchor="middle">${label(cosText)}</text>` +
    `<text class="fig-hoplabel" x="${px(x + (x >= c ? 8 : -8))}" y="${px((y + c) / 2)}" text-anchor="${x >= c ? 'start' : 'end'}">${label(sinText)}</text>`;
  if (arc) out += `<path class="fig-arclen" d="${arcPath(c, c, R, 0, deg)}"/>`;
  if (ref) {
    // The reference angle β: the acute angle between the ray and the x-axis, in the colour of the second arc.
    const d = ((deg % 360) + 360) % 360, beta = d <= 90 ? d : d <= 180 ? 180 - d : d <= 270 ? d - 180 : 360 - d;
    const [from, to] = d <= 90 ? [0, d] : d <= 180 ? [d, 180] : d <= 270 ? [180, d] : [d, 360];
    out += `<path class="fig-arc fig-arc2" d="${arcPath(c, c, 38, from, to)}"/>`;
    const [bx, by] = at(c, c, 56, (from + to) / 2);
    out += `<text class="fig-hoplabel fig-ref" x="${bx}" y="${by + 5}" text-anchor="middle">β</text>`;
    void beta;
  }
  if (quadrants) [['I', 1], ['II', 2], ['III', 3], ['IV', 4]].forEach(([q, i]) => {
    const [qx, qy] = at(c, c, 72, 45 + 90 * (i - 1));
    out += `<text class="fig-quadrant" x="${qx}" y="${qy + 5}" text-anchor="middle">${q}</text>`;
  });
  return svg(2 * c, 2 * c - 20, `Einheitskreis mit einem Punkt bei ${deg} Grad`, out);
}


// ---- more pictures: counting, area, fractions, powers, angles ----------------------------------

const unit = v => Math.max(0, Math.floor(n(v)));

/** The hundred chart: 1..upTo in rows of ten, the numbers in `marks` (or every `step`-th) shaded. */
function hundredChart({ upTo = 60, step = 0, marks = [] }) {
  upTo = Math.min(unit(upTo), 100); step = unit(step);
  const want = new Set(marks.map(n));
  const cell = 30, W = 10 * cell + 4, H = Math.ceil(upTo / 10) * cell + 4;
  let out = '';
  for (let v = 1; v <= upTo; v++) {
    const x = 2 + ((v - 1) % 10) * cell, y = 2 + Math.floor((v - 1) / 10) * cell, on = want.has(v) || (step > 0 && v % step === 0);
    out += `<rect class="${on ? 'fig-strong' : 'fig-empty'}" x="${x}" y="${y}" width="${cell}" height="${cell}"/>` +
      `<text class="fig-cellnum ${on ? 'fig-onfill' : ''}" x="${x + cell / 2}" y="${y + cell / 2 + 4}" text-anchor="middle">${v}</text>`;
  }
  return svg(W, H, `Hunderterfeld bis ${upTo}`, out);
}

/** A place-value board: one column per heading, `counts[i]` counters in column i (at most nine). */
function placeValue({ heads = ['H', 'Z', 'E'], counts }) {
  const cols = counts.map(c => Math.min(unit(c), 9)), colW = 96, W = cols.length * colW + 4, H = 150;
  const tone = ['fig-apple', 'fig-soft', 'fig-strong'];
  let out = '';
  cols.forEach((count, i) => {
    const x = 2 + i * colW;
    out += `<rect class="fig-empty" x="${x}" y="2" width="${colW}" height="${H - 4}"/>` +
      `<text class="fig-hoplabel" x="${x + colW / 2}" y="24" text-anchor="middle">${label(heads[i] ?? '')}</text>` +
      `<line class="fig-tick" x1="${x}" y1="34" x2="${x + colW}" y2="34"/>`;
    for (let k = 0; k < count; k++) {
      out += `<circle class="${tone[(i + tone.length - cols.length % tone.length) % tone.length]}" cx="${x + 20 + (k % 3) * 28}" cy="${56 + Math.floor(k / 3) * 28}" r="10"/>`;
    }
  });
  return svg(W, H, `Stellenwerttafel mit den Anzahlen ${cols.join(', ')}`, out);
}

/** A balance: `left` and `right` are short texts such as "?+4" and "10"; `tilt` (-1, 0, 1) leans it. */
function balance({ left, right, tilt = 0 }) {
  tilt = Math.sign(n(tilt));
  const cx = 160, pivot = 70, arm = 100, dy = 14 * tilt;     // tilt 1: the left side is heavier and sinks
  const [lx, ly, rx, ry] = [cx - arm, pivot + dy, cx + arm, pivot - dy];
  let out = `<polygon class="fig-tri" points="${cx - 22},170 ${cx + 22},170 ${cx},${pivot}"/>` +
    `<line class="fig-hl" x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}"/><circle class="fig-vertex" cx="${cx}" cy="${pivot}" r="5"/>`;
  [[lx, ly, left], [rx, ry, right]].forEach(([x, y, text]) => {
    out += `<line class="fig-tick" x1="${x}" y1="${y}" x2="${x - 38}" y2="${y + 50}"/><line class="fig-tick" x1="${x}" y1="${y}" x2="${x + 38}" y2="${y + 50}"/>` +
      `<path class="fig-soft" d="M${x - 44} ${y + 50} H${x + 44} Q${x + 40} ${y + 78} ${x} ${y + 78} Q${x - 40} ${y + 78} ${x - 44} ${y + 50}Z"/>` +
      `<text class="fig-hoplabel" x="${x}" y="${y + 44}" text-anchor="middle">${label(text)}</text>`;
  });
  return svg(320, 190, 'Eine Waage mit einem Term links und einer Zahl rechts', out);
}

/** An a × b rectangle cut at `cutA` (along a) and optionally `cutB` (along b): the area model of 13 · 14 = 13 · 10 + 13 · 4. */
function areaSplit({ a, b, cutA, cutB = 0 }) {
  a = n(a); b = n(b); cutA = n(cutA); cutB = n(cutB);
  const u = Math.min(260 / a, 140 / b), padL = 34, padT = 28, W = a * u + padL + 8, H = b * u + padT + 8;
  const xs = [0, ...(cutA > 0 && cutA < a ? [cutA] : []), a], ys = [0, ...(cutB > 0 && cutB < b ? [cutB] : []), b];
  const tones = ['fig-strong', 'fig-soft', 'fig-blue', 'fig-apple'];
  let out = '', k = 0;
  for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < xs.length - 1; i++, k++) {
    const x = padL + xs[i] * u, y = padT + ys[j] * u, w = (xs[i + 1] - xs[i]) * u, h = (ys[j + 1] - ys[j]) * u;
    out += `<rect class="${tones[k % tones.length]}" x="${px(x)}" y="${px(y)}" width="${px(w)}" height="${px(h)}"/>` +
      `<text class="fig-hoplabel fig-onfill" x="${px(x + w / 2)}" y="${px(y + h / 2 + 5)}" text-anchor="middle">${(xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j])}</text>`;
  }
  for (let i = 0; i < xs.length - 1; i++) out += `<text class="fig-num" x="${px(padL + ((xs[i] + xs[i + 1]) / 2) * u)}" y="${padT - 8}" text-anchor="middle">${xs[i + 1] - xs[i]}</text>`;
  for (let j = 0; j < ys.length - 1; j++) out += `<text class="fig-num" x="${padL - 8}" y="${px(padT + ((ys[j] + ys[j + 1]) / 2) * u + 5)}" text-anchor="end">${ys[j + 1] - ys[j]}</text>`;
  return svg(W, H, `Rechteck ${a} mal ${b}, in Teilflächen zerlegt`, out);
}

/** A number line from 0 to `max` cut into steps of 1/d, with a labelled dot at k/d for each numerator in `marks`. */
function fractionLine({ d, max = 1, marks = [] }) {
  d = unit(d); max = unit(max);
  const x0 = 20, len = 300, W = len + 40, y = 60, at0 = v => px(x0 + (v / max) * len);
  let out = `<line class="fig-axis" x1="${x0}" y1="${y}" x2="${x0 + len}" y2="${y}"/>`;
  for (let k = 0; k <= d * max; k++) {
    const whole = k % d === 0;
    out += `<line class="fig-tick" x1="${at0(k / d)}" y1="${y - (whole ? 12 : 7)}" x2="${at0(k / d)}" y2="${y + (whole ? 12 : 7)}"/>`;
    if (whole) out += `<text class="fig-num" x="${at0(k / d)}" y="${y + 30}" text-anchor="middle">${k / d}</text>`;
  }
  marks.forEach(m => {
    m = unit(m);
    out += `<circle class="fig-strong" cx="${at0(m / d)}" cy="${y}" r="6"/><text class="fig-hoplabel" x="${at0(m / d)}" y="${y - 20}" text-anchor="middle">${m}/${d}</text>`;
  });
  return svg(W, 100, `Zahlenstrahl von 0 bis ${max} in Schritten von ein ${d}tel`, out);
}

/** Whole bars cut into `parts` pieces, `filled` pieces shaded across them: improper fractions and mixed numbers. */
function improper({ parts, filled }) {
  parts = unit(parts); filled = unit(filled);
  const wholes = Math.max(1, Math.ceil(filled / parts)), barW = 240, h = 30, gap = 10, W = barW + 90, H = wholes * (h + gap) - gap + 4;
  let out = '';
  for (let w = 0; w < wholes; w++) for (let p = 0; p < parts; p++) {
    out += `<rect class="${w * parts + p < filled ? 'fig-strong' : 'fig-empty'}" x="${px(2 + (p * (barW - 4)) / parts)}" y="${2 + w * (h + gap)}" width="${px((barW - 4) / parts)}" height="${h}"/>`;
  }
  out += `<text class="fig-hoplabel" x="${barW + 12}" y="${H / 2 + 5}">${filled}/${parts}</text>`;
  return svg(W, H, `${filled} Teile von je ein ${parts}tel auf ${wholes} Ganze verteilt`, out);
}

/** The unit square for n1/d1 · n2/d2: columns for the first factor, rows for the second, their overlap is the product. */
function fractionProduct({ n1, d1, n2, d2 }) {
  [n1, d1, n2, d2] = [n1, d1, n2, d2].map(unit);
  const S = 180, padL = 44, padT = 30, cw = S / d1, ch = S / d2, W = S + padL + 8, H = S + padT + 8;
  let out = '';
  for (let j = 0; j < d2; j++) for (let i = 0; i < d1; i++) {
    const col = i < n1, row = j < n2, cls = col && row ? 'fig-strong' : col ? 'fig-soft' : row ? 'fig-blue' : 'fig-empty';
    out += `<rect class="${cls}" x="${px(padL + i * cw)}" y="${px(padT + j * ch)}" width="${px(cw)}" height="${px(ch)}"/>`;
  }
  out += `<text class="fig-hoplabel" x="${padL + S / 2}" y="${padT - 9}" text-anchor="middle">${n1}/${d1}</text>` +
    `<text class="fig-hoplabel" x="${padL - 8}" y="${padT + S / 2 + 5}" text-anchor="end">${n2}/${d2}</text>`;
  return svg(W, H, `Einheitsquadrat: ${n1}/${d1} der Breite und ${n2}/${d2} der Höhe überlappen sich in ${n1 * n2} von ${d1 * d2} Feldern`, out);
}

/** A right triangle with a square on each side: a² + b² = c². Labels are the squares ("a²") or, with `areas`, their areas. */
function pythagoras({ a, b, areas = false }) {
  a = n(a); b = n(b);
  const c = Math.hypot(a, b), O = [0, 0], A = [a, 0], B = [0, -b], nrm = [b, -a];
  const sq = [[O, A, [a, a], [0, a]], [B, O, [0, 0], [-b, -b]], [A, B, [B[0] + nrm[0], B[1] + nrm[1]], [A[0] + nrm[0], A[1] + nrm[1]]]];
  sq[1] = [[-b, 0], [-b, -b], [0, -b], [0, 0]];
  const pts = [...sq.flat()], minX = Math.min(...pts.map(p => p[0])), maxX = Math.max(...pts.map(p => p[0]));
  const minY = Math.min(...pts.map(p => p[1])), maxY = Math.max(...pts.map(p => p[1]));
  const u = Math.min(280 / (maxX - minX), 250 / (maxY - minY)), pad = 10;
  const P = ([x, y]) => [px(pad + (x - minX) * u), px(pad + (y - minY) * u)];
  const tones = ['fig-soft', 'fig-blue', 'fig-strong'], names = [`a²`, `b²`, `c²`], vals = [a * a, b * b, c * c];
  let out = '';
  sq.forEach((q, i) => {
    out += `<polygon class="${tones[i]}" points="${q.map(p => P(p).join(',')).join(' ')}"/>`;
    const cen = [q.reduce((t, p) => t + p[0], 0) / 4, q.reduce((t, p) => t + p[1], 0) / 4], [tx, ty] = P(cen);
    out += `<text class="fig-hoplabel fig-onfill" x="${tx}" y="${ty + 5}" text-anchor="middle">${areas ? Math.round(vals[i] * 1000) / 1000 : names[i]}</text>`;
  });
  out += `<polygon class="fig-tri" points="${[O, A, B].map(p => P(p).join(',')).join(' ')}"/>`;
  const [ox, oy] = P(O);
  out += `<path class="fig-axis fig-thin" d="M${ox + 12} ${oy} L${ox + 12} ${oy - 12} L${ox} ${oy - 12}"/>`;
  return svg((maxX - minX) * u + 2 * pad, (maxY - minY) * u + 2 * pad, `Rechtwinkliges Dreieck mit Quadraten auf den drei Seiten, Flächen ${a * a}, ${b * b} und ${Math.round(c * c * 1000) / 1000}`, out);
}

/** An n × n × n block of unit cubes in isometric view. */
function cube({ n: side }) {
  side = Math.min(unit(side), 6);
  const s = 72 / side, ax = 0.866 * s, ay = 0.5 * s, W = 2 * ax * side + 8, H = 2 * side * s + 8, ox = W / 2, oy = H - 4;
  const P = (i, j, k) => [px(ox + (i - j) * ax), px(oy - (i + j) * ay - k * s)];
  const quad = (p, q, r, t, cls) => `<polygon class="${cls}" points="${[p, q, r, t].map(v => v.join(',')).join(' ')}"/>`;
  let out = '';
  for (let u = 0; u < side; u++) for (let v = 0; v < side; v++) {
    out += quad(P(0, u, v), P(0, u + 1, v), P(0, u + 1, v + 1), P(0, u, v + 1), 'fig-soft');     // left face (nearest the viewer)
    out += quad(P(u, 0, v), P(u + 1, 0, v), P(u + 1, 0, v + 1), P(u, 0, v + 1), 'fig-blue');     // right face
    out += quad(P(u, v, side), P(u + 1, v, side), P(u + 1, v + 1, side), P(u, v + 1, side), 'fig-strong');   // top face
  }
  return svg(W, H, `Würfel aus ${side} mal ${side} mal ${side} kleinen Würfeln, zusammen ${side ** 3}`, out);
}

/** Bars for base^0 .. base^upTo, drawn to scale: the doubling that makes exponents grow so fast. */
function powerBars({ base = 2, upTo = 6 }) {
  base = Math.max(2, unit(base)); upTo = Math.min(unit(upTo), 10);
  const sup = k => String(k).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const top = base ** upTo, h = 22, gap = 6, labW = 52, barMax = 230, W = labW + barMax + 60, H = (upTo + 1) * (h + gap) - gap + 4;
  let out = '';
  for (let k = 0; k <= upTo; k++) {
    const y = 2 + k * (h + gap), w = Math.max(3, (base ** k / top) * barMax);
    out += `<text class="fig-num" x="${labW - 8}" y="${y + 16}" text-anchor="end">${base}${sup(k)}</text>` +
      `<rect class="${k % 2 ? 'fig-soft' : 'fig-strong'}" x="${labW}" y="${y}" width="${px(w)}" height="${h}"/>` +
      `<text class="fig-num" x="${px(labW + w + 8)}" y="${y + 16}">${base ** k}</text>`;
  }
  return svg(W, H, `Balken für die Potenzen von ${base} bis ${base}^${upTo}`, out);
}

/** Half a square (45°-45°-90°) or half an equilateral triangle (30°-60°-90°), the other half dashed. `labels`: leg, hyp (45) or short, long, hyp (30). */
function specialTriangle({ kind, labels = {} }) {
  if (n(kind) === 45) {
    const [A, B, C, D] = [[40, 150], [170, 150], [40, 20], [170, 20]], L = labels;
    let out = `<line class="fig-wall" x1="${C[0]}" y1="${C[1]}" x2="${D[0]}" y2="${D[1]}"/><line class="fig-wall" x1="${D[0]}" y1="${D[1]}" x2="${B[0]}" y2="${B[1]}"/>` +
      `<polygon class="fig-tri" points="${[A, B, C].map(p => p.join(',')).join(' ')}"/>` +
      `<path class="fig-axis fig-thin" d="M${A[0] + 14} ${A[1]} L${A[0] + 14} ${A[1] - 14} L${A[0]} ${A[1] - 14}"/>` +
      `<text class="fig-hoplabel" x="${B[0] - 40}" y="${B[1] - 8}" text-anchor="middle">45°</text><text class="fig-hoplabel" x="${C[0] + 14}" y="${C[1] + 40}">45°</text>` +
      `<text class="fig-num" x="${(A[0] + B[0]) / 2}" y="${A[1] + 22}" text-anchor="middle">${label(L.leg ?? '1')}</text>` +
      `<text class="fig-num" x="${A[0] - 10}" y="${(A[1] + C[1]) / 2 + 5}" text-anchor="end">${label(L.leg ?? '1')}</text>` +
      `<text class="fig-hoplabel" x="${(B[0] + C[0]) / 2 + 12}" y="${(B[1] + C[1]) / 2 - 10}">${label(L.hyp ?? '√2')}</text>`;
    return svg(240, 180, 'Halbes Quadrat: rechtwinkliges Dreieck mit zwei Winkeln von 45 Grad', out);
  }
  const k = 75, P = [100, 160], T = [100, 160 - 1.732 * k], Q = [100 + k, 160], Q2 = [100 - k, 160], L = labels;
  let out = `<line class="fig-wall" x1="${T[0]}" y1="${px(T[1])}" x2="${Q2[0]}" y2="${Q2[1]}"/><line class="fig-wall" x1="${Q2[0]}" y1="${Q2[1]}" x2="${P[0]}" y2="${P[1]}"/>` +
    `<polygon class="fig-tri" points="${[P, Q, T].map(p => `${p[0]},${px(p[1])}`).join(' ')}"/>` +
    `<path class="fig-axis fig-thin" d="M${P[0] + 14} ${P[1]} L${P[0] + 14} ${P[1] - 14} L${P[0]} ${P[1] - 14}"/>` +
    `<text class="fig-hoplabel" x="${Q[0] - 34}" y="${Q[1] - 8}" text-anchor="middle">60°</text><text class="fig-hoplabel" x="${T[0] + 10}" y="${px(T[1] + 34)}">30°</text>` +
    `<text class="fig-num" x="${(P[0] + Q[0]) / 2}" y="${P[1] + 22}" text-anchor="middle">${label(L.short ?? '1')}</text>` +
    `<text class="fig-num" x="${P[0] - 10}" y="${px((P[1] + T[1]) / 2 + 5)}" text-anchor="end">${label(L.long ?? '√3')}</text>` +
    `<text class="fig-hoplabel" x="${px((Q[0] + T[0]) / 2 + 12)}" y="${px((Q[1] + T[1]) / 2 - 8)}">${label(L.hyp ?? '2')}</text>`;
  return svg(240, 185, 'Halbes gleichseitiges Dreieck: Winkel 30, 60 und 90 Grad', out);
}

/** A protractor with a ray at `deg` (0-180) and the reading on the outer scale. */
function protractor({ deg }) {
  deg = Math.min(180, Math.max(0, n(deg)));
  const cx = 130, cy = 130, R = 112;
  let out = `<path class="fig-circle" d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}Z"/>` +
    `<line class="fig-axis fig-thin" x1="${cx - R - 8}" y1="${cy}" x2="${cx + R + 8}" y2="${cy}"/>`;
  for (let d = 0; d <= 180; d += 10) {
    const [x0, y0] = at(cx, cy, R, d), [x1, y1] = at(cx, cy, R - (d % 30 === 0 ? 14 : 8), d);
    out += `<line class="fig-tick" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>`;
    if (d % 30 === 0) { const [tx, ty] = at(cx, cy, R - 26, d); out += `<text class="fig-num" x="${tx}" y="${ty + 4}" text-anchor="middle">${d}</text>`; }
  }
  const [ex, ey] = at(cx, cy, R + 4, deg);
  out += `<line class="fig-hl" x1="${cx}" y1="${cy}" x2="${ex}" y2="${ey}"/><circle class="fig-vertex" cx="${cx}" cy="${cy}" r="4"/>` +
    `<path class="fig-arc" d="${arcPath(cx, cy, 34, 0, deg)}"/>`;
  const [lx, ly] = at(cx, cy, 52, deg / 2);
  out += `<text class="fig-hoplabel" x="${lx}" y="${ly + 5}" text-anchor="middle">${deg}°</text>`;
  return svg(260, 146, `Geodreieck, Strahl bei ${deg} Grad`, out);
}

/** A triangle with its base extended past B and the exterior angle at B marked: exterior = the two far angles. `labels`: [A, C, B, exterior]. */
function exteriorAngle({ a, c, labels }) {
  a = n(a); c = n(c);
  const b = 180 - a - c;
  if (b <= 0) throw new RangeError('The two angles must leave room for a third');
  const AB = 120, AC = (AB * Math.sin(rad(b))) / Math.sin(rad(c)), Cm = [AC * Math.cos(rad(a)), AC * Math.sin(rad(a))];
  const ext = 55, minX = 0, maxX = Math.max(AB + ext, Cm[0]), maxY = Cm[1];
  const scale = Math.min(250 / (maxX - minX), 130 / maxY), pad = 24;
  const S = ([x, y]) => [px(pad + x * scale), px(pad + (maxY - y) * scale)];
  const [pa, pb, pc, pd] = [S([0, 0]), S([AB, 0]), S(Cm), S([AB + ext, 0])];
  let out = `<line class="fig-wall" x1="${pb[0]}" y1="${pb[1]}" x2="${pd[0]}" y2="${pd[1]}"/><polygon class="fig-tri" points="${[pa, pb, pc].map(p => p.join(',')).join(' ')}"/>`;
  const ea = a + c;
  out += `<path class="fig-arc fig-arc2" d="${arcPath(pb[0], pb[1], 30, 0, ea)}"/><path class="fig-arc" d="${arcPath(pb[0], pb[1], 20, ea, 180)}"/>`;
  const T = labels ?? [`${a}°`, `${c}°`, `${px(b)}°`, `${ea}°`];
  const cen = [(pa[0] + pb[0] + pc[0]) / 3, (pa[1] + pb[1] + pc[1]) / 3];
  [[pa, 0], [pc, 1]].forEach(([p, i]) => {
    const dx = cen[0] - p[0], dy = cen[1] - p[1], d = Math.hypot(dx, dy) || 1;
    out += `<text class="fig-hoplabel" x="${px(p[0] + (dx / d) * 32)}" y="${px(p[1] + (dy / d) * 32 + 5)}" text-anchor="middle">${label(T[i])}</text>`;
  });
  const [bx, by] = at(pb[0], pb[1], 46, ea / 2 + 0), [ix, iy] = at(pb[0], pb[1], 38, (ea + 180) / 2);
  out += `<text class="fig-hoplabel fig-ref" x="${bx}" y="${by + 5}" text-anchor="middle">${label(T[3])}</text><text class="fig-hoplabel" x="${ix}" y="${iy + 5}" text-anchor="middle">${label(T[2])}</text>`;
  return svg(pad * 2 + maxX * scale, pad * 2 + maxY * scale, 'Dreieck mit verlängerter Grundseite und markiertem Außenwinkel', out);
}

/** A turn of `deg` degrees (-360..360) with an arrowhead: counter-clockwise is positive, clockwise negative. */
function rotation({ deg }) {
  deg = Math.max(-360, Math.min(360, n(deg)));
  const cx = 100, cy = 100, R = 56, abs = Math.abs(deg), from = deg >= 0 ? 0 : deg + 360 * 0, to = deg >= 0 ? deg : 0;
  const start = deg >= 0 ? 0 : 360 + deg;                       // clockwise turns sweep the same arc, drawn from its far end
  let out = `<circle class="fig-circle fig-thin" cx="${cx}" cy="${cy}" r="${R}" style="fill:none"/>` + ray(cx, cy, R + 24, 0, 'fig-wall');
  out += `<path class="fig-arc" style="stroke-width:5" d="${deg >= 0 ? arcPath(cx, cy, R, from, to) : arcPath(cx, cy, R, start, 360)}"/>`;
  out += ray(cx, cy, R + 24, deg, 'fig-hl') + `<circle class="fig-vertex" cx="${cx}" cy="${cy}" r="4"/>`;
  const th = deg, dir = deg >= 0 ? 1 : -1, [x, y] = at(cx, cy, R, th);
  const t = [-Math.sin(rad(th)) * dir, -Math.cos(rad(th)) * dir], nr = [-t[1], t[0]];
  out += `<polygon class="fig-arrowhead" points="${px(x + t[0] * 12)},${px(y + t[1] * 12)} ${px(x + nr[0] * 7)},${px(y + nr[1] * 7)} ${px(x - nr[0] * 7)},${px(y - nr[1] * 7)}"/>`;
  const [lx, ly] = at(cx, cy, 24, deg / 2);
  out += `<text class="fig-hoplabel" x="${lx}" y="${ly + 5}" text-anchor="middle">${deg}°</text>`;
  void abs;
  return svg(200, 200, `Drehung um ${deg} Grad, ${deg >= 0 ? 'gegen' : 'mit'} dem Uhrzeigersinn`, out);
}

/** y = base^x and y = log_base(x) as mirror images in the dashed line y = x (base 2 or 3). */
function expLog({ base = 2 }) {
  base = n(base);
  if (base !== 2 && base !== 3) throw new RangeError('expLog draws base 2 or 3');
  const lo = -3, hi = 4, u = 36, pad = 18, W = (hi - lo) * u + 2 * pad, X = v => px(pad + (v - lo) * u), Y = v => px(pad + (hi - v) * u);
  const sample = f => {
    let d = '', pen = false;
    for (let i = 0; i <= 160; i++) {
      const x = lo + ((hi - lo) * i) / 160, y = f(x);
      if (Number.isFinite(y) && y >= lo && y <= hi) { d += `${pen ? 'L' : 'M'}${X(x)} ${Y(y)}`; pen = true; } else pen = false;
    }
    return d;
  };
  let out = `<line class="fig-axis fig-thin" x1="${X(lo)}" y1="${Y(0)}" x2="${X(hi)}" y2="${Y(0)}"/><line class="fig-axis fig-thin" x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(hi)}"/>` +
    `<line class="fig-wall" x1="${X(lo)}" y1="${Y(lo)}" x2="${X(hi)}" y2="${Y(hi)}"/>`;
  for (let v = lo; v <= hi; v++) if (v !== 0) out += `<line class="fig-tick" x1="${X(v)}" y1="${Y(0) - 4}" x2="${X(v)}" y2="${Y(0) + 4}"/><line class="fig-tick" x1="${X(0) - 4}" y1="${Y(v)}" x2="${X(0) + 4}" y2="${Y(v)}"/>`;
  out += `<path class="fig-hop fig-thin" d="${sample(x => base ** x)}"/><path class="fig-cos fig-thin" style="fill:none" d="${sample(x => Math.log(x) / Math.log(base))}"/>`;
  [[0, 1], [1, base], [1, 0], [base, 1]].forEach(([x, y]) => { out += `<circle class="fig-vertex" cx="${X(x)}" cy="${Y(y)}" r="4"/>`; });
  out += `<text class="fig-hoplabel" x="${X(hi - 1.9)}" y="${Y(hi) + 4}">${base}ˣ</text><text class="fig-hoplabel fig-ref" x="${X(hi) - 4}" y="${Y(1.6)}" text-anchor="end">log${base === 2 ? '₂' : '₃'}x</text>`;
  return svg(W, W, `Graphen von ${base} hoch x und dem Logarithmus zur Basis ${base}, gespiegelt an der Geraden y gleich x`, out);
}

export const FIGURES = Object.freeze({ apples, numberLine, areaProduct, strips, tenFrame, dotArray, groups, fractionBars, pie, squares, angle, anglePair, triangle, rightTriangle, unitCircle, hundredChart, placeValue, balance, areaSplit, fractionLine, improper, fractionProduct, pythagoras, cube, powerBars, specialTriangle, protractor, exteriorAngle, rotation, expLog });

/** The SVG markup of a figure, or null when the id is unknown. */
export function figureSvg(id, args = {}) {
  const make = Object.hasOwn(FIGURES, id) ? FIGURES[id] : null;
  return make ? make(args) : null;
}
