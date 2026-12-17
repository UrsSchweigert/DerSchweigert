// practice-badge-medals.js — small vector medals for the practice badges.
//
// A practice badge used to be a bare text label. Each one now carries a little
// medal: a brass disc on a ribbon with a mark for what was practised. Drawn as
// inline SVG (no image files), from fixed strings only: the badge id picks a
// mark from MARKS and is never written into the markup, so an unknown or
// hostile id falls back to the plain star and cannot inject anything.

const MARKS = Object.freeze({
  'practice-targeted': '<circle cx="12" cy="12" r="5" fill="none" stroke="#3a2a0c" stroke-width="1.6"/><circle cx="12" cy="12" r="1.7" fill="#3a2a0c"/>',
  'practice-shapes': '<path d="M12 6.8 17.6 16.4H6.4Z" fill="none" stroke="#3a2a0c" stroke-width="1.7" stroke-linejoin="round"/>',
  'practice-basics': '<path d="M7 10.2h10M7 13.8h10" stroke="#3a2a0c" stroke-width="1.8" stroke-linecap="round"/>',
  'practice-basics-tables-1-10': '<text x="12" y="16.2" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2a0c">1×</text>',
  'practice-basics-tables-1-15': '<text x="12" y="16.2" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3a2a0c">15</text>',
  'practice-basics-squares-roots': '<text x="12" y="16.4" text-anchor="middle" font-size="11" font-weight="700" fill="#3a2a0c">x²</text>',
  'practice-addition': '<path d="M12 7v10M7 12h10" stroke="#3a2a0c" stroke-width="2" stroke-linecap="round"/>',
  'practice-subtraction': '<path d="M7 12h10" stroke="#3a2a0c" stroke-width="2" stroke-linecap="round"/>',
  'practice-multiplication': '<path d="M8 8l8 8M16 8l-8 8" stroke="#3a2a0c" stroke-width="2" stroke-linecap="round"/>',
  'practice-division': '<path d="M7 12h10" stroke="#3a2a0c" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="8" r="1.4" fill="#3a2a0c"/><circle cx="12" cy="16" r="1.4" fill="#3a2a0c"/>',
});

const FALLBACK = '<path d="m12 6.6 1.6 3.4 3.7.5-2.7 2.5.7 3.7-3.3-1.8-3.3 1.8.7-3.7L6.7 10.5l3.7-.5Z" fill="#3a2a0c"/>';

/** Whether a badge id has its own mark. */
export function hasMedalMark(id) {
  return Object.hasOwn(MARKS, id);
}

/**
 * Markup of one small medal (decorative: the label next to it names the badge).
 * @param {string} id practice badge id, e.g. `practice-addition`
 * @returns {string} an `<svg>` string built only from fixed parts
 */
export function buildBadgeMedal(id) {
  const mark = hasMedalMark(id) ? MARKS[id] : FALLBACK;
  return '<svg class="practice-medal" viewBox="0 0 24 28" width="22" height="26" aria-hidden="true" focusable="false">'
    + '<path d="M7 1h4l2 8H8Z" fill="#6c2f2a"/><path d="M17 1h-4l-2 8h5Z" fill="#a8473d"/>'
    + '<circle cx="12" cy="16" r="10.4" fill="#e2b95b" stroke="#8a6420" stroke-width="1.2"/>'
    + '<circle cx="12" cy="16" r="8" fill="#f1d283" stroke="#c9a04a" stroke-width="0.8"/>'
    + `<g transform="translate(0 4)">${mark}</g>`
    + '</svg>';
}
