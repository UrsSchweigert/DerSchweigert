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

export const FIGURES = Object.freeze({ apples, numberLine, areaProduct, strips });

/** The SVG markup of a figure, or null when the id is unknown. */
export function figureSvg(id, args = {}) {
  const make = Object.hasOwn(FIGURES, id) ? FIGURES[id] : null;
  return make ? make(args) : null;
}
