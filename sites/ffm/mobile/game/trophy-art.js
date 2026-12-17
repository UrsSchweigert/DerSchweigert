// trophy-art.js — the medallions. One SVG template; the glyph says what the trophy is about, the rim
// says how far: a plain rim for Bronze, a notched rim and two pips for Silver, a starburst rim and
// three pips for Gold, a rounded square for a cluster's capstone, a hexagon for a milestone and a
// diamond for a surprise. Shape and pips carry the tier, so colour is only reinforcement.

const GLYPHS = Object.freeze({
  plus: '<path d="M50 28v44M28 50h44"/>',
  minus: '<path d="M28 50h44"/>',
  times: '<path d="M33 33l34 34M67 33L33 67"/>',
  divide: '<path d="M28 50h44"/><circle cx="50" cy="34" r="4" class="fill"/><circle cx="50" cy="66" r="4" class="fill"/>',
  blank: '<rect x="30" y="36" width="40" height="28" rx="4" stroke-dasharray="6 5"/>',
  fraction: '<path d="M32 50h36"/><path d="M42 34h16M42 66h16"/>',
  power: '<path d="M26 46l22 26M48 46L26 72"/><path d="M58 34a7 7 0 1 1 10 6l-10 10h12"/>',
  angle: '<path d="M28 72h46M28 72L62 36"/><path d="M52 72a24 24 0 0 0-7-17"/>',
  wave: '<path d="M22 50c8-24 18-24 28 0s20 24 28 0"/>',
  star: '<path d="M50 24l8 18 19 2-14 13 4 19-17-10-17 10 4-19L23 44l19-2z" class="fill"/>',
  crown: '<path d="M26 68h48l4-28-16 12-12-18-12 18-16-12z" class="fill"/>',
  shield: '<path d="M50 24l22 8v16c0 14-10 24-22 30-12-6-22-16-22-30V32z"/>',
  gem: '<path d="M34 38h32l10 12-26 26-26-26z" class="fill"/>',
  flame: '<path d="M50 24c10 12 20 20 20 34a20 20 0 0 1-40 0c0-9 6-14 11-21 2 7 6 9 9 5z" class="fill"/>',
  bolt: '<path d="M56 22L32 54h15l-4 24 25-34H54z" class="fill"/>',
  dragon: '<path d="M26 68c6-22 18-32 44-32-4 9-9 13-15 15 9 0 14 5 16 12-11-3-20 1-27 9z" class="fill"/>',
  book: '<path d="M28 34h20v38H28zM52 34h20v38H52z"/>',
  heart: '<path d="M50 72C24 55 28 32 41 32c6 0 9 4 9 8 0-4 3-8 9-8 13 0 17 23-9 40z" class="fill"/>',
  flag: '<path d="M34 26v50M34 28h34l-9 11 9 11H34"/>',
});
export const GLYPH_IDS = Object.freeze(Object.keys(GLYPHS));

const RIM = {
  bronze: { rim: '#b87a4b', face: '#3a2a1c' },
  silver: { rim: '#cfd6db', face: '#27343b' },
  gold: { rim: '#e8c768', face: '#3b3216' },
  cap: { rim: '#6fd1c4', face: '#14383a' },
  milestone: { rim: '#d4a64a', face: '#2c3a2a' },
  hidden: { rim: '#b69be8', face: '#2a2142' },
};

function rimShape(kind, colour, earned) {
  const stroke = earned ? colour : '#7b8a83';
  const common = `fill="none" stroke="${stroke}" stroke-width="5"`;
  if (kind === 'cap') return `<rect x="9" y="9" width="82" height="82" rx="22" ${common}/>`;
  if (kind === 'milestone') return `<path d="M50 6l38 22v44L50 94 12 72V28z" ${common} stroke-linejoin="round"/>`;
  if (kind === 'hidden') return `<path d="M50 5l45 45-45 45L5 50z" ${common} stroke-linejoin="round"/>`;
  if (kind === 'silver') return `<circle cx="50" cy="50" r="42" ${common} stroke-dasharray="10 4"/>`;
  if (kind === 'gold') {
    const points = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? 40 : 46;
      return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${points}" ${common} stroke-linejoin="round"/>`;
  }
  return `<circle cx="50" cy="50" r="42" ${common}/>`;
}

function faceShape(kind, colour, earned) {
  const fill = earned ? colour : 'none';
  if (kind === 'cap') return `<rect x="16" y="16" width="68" height="68" rx="16" fill="${fill}"/>`;
  if (kind === 'milestone') return `<path d="M50 13l31 18v38L50 87 19 69V31z" fill="${fill}"/>`;
  if (kind === 'hidden') return `<path d="M50 14l36 36-36 36-36-36z" fill="${fill}"/>`;
  return `<circle cx="50" cy="50" r="34" fill="${fill}"/>`;
}

const PIPS = { silver: 2, gold: 3 };

/**
 * An SVG string for one medallion. `kind` is the tier or group: bronze | silver | gold | cap | milestone | hidden.
 * A trophy not yet earned is a grey outline, never a padlock.
 */
export function medallionSvg({ glyph, kind = 'bronze', earned = true, label = '' } = {}) {
  const palette = RIM[kind] ?? RIM.bronze;
  const ink = earned ? '#f6efd8' : '#8d9a94';
  const pipCount = PIPS[kind] ?? 0;
  const pips = Array.from({ length: pipCount }, (_, i) => {
    const x = 50 + (i - (pipCount - 1) / 2) * 9;
    return `<circle cx="${x}" cy="84" r="3" fill="${earned ? palette.rim : '#7b8a83'}"/>`;
  }).join('');
  const body = GLYPHS[glyph] ?? GLYPHS.star;
  // An earned trophy shows its painted emblem (black background, blended away) inside the rim; a trophy not yet
  // earned stays a grey vector outline so the shelf never shows art the player hasn't won.
  const art = earned && GLYPHS[glyph]
    ? `<image class="art" href="game/trophies/${glyph}.webp" x="12" y="11" width="76" height="76" preserveAspectRatio="xMidYMid meet"/>` : '';
  const title = label ? `<title>${label.replace(/[<>&"]/g, '')}</title>` : '';
  return `<svg class="medallion ${earned ? 'earned' : 'locked'}" viewBox="0 0 100 100" role="img" aria-hidden="${label ? 'false' : 'true'}" xmlns="http://www.w3.org/2000/svg">${title}`
    + `${faceShape(kind, palette.face, earned)}${rimShape(kind, palette.rim, earned)}`
    + `${art || `<g fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="glyph">${body.replace(/class="fill"/g, `fill="${ink}"`)}</g>`}${pips}</svg>`;
}

/** The medallion kind for a trophy from the engine's table. */
export const kindOf = (trophy) => (trophy.group === 'cluster' ? trophy.tier : trophy.group);
