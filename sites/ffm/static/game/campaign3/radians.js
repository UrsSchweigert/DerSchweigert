// Radians for Campaign III. From level 11 a growing share of the angles a question *names* are
// written in radians (π/3 rather than 60°); the pad, the answer keys and the marking stay in
// degrees, so only the words change. Pure: no DOM.

/** The chance, 0 to 0.7, that a question at `level` names its angle in radians: none up to level 10, then climbing. */
export const radianChance = level => (level <= 10 ? 0 : Math.min(0.7, 0.05 + 0.035 * (level - 10)));

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

/**
 * Degrees as a multiple of π: 60 → "π/3", 270 → "3π/2", -45 → "-π/4", 0 → "0". Whole degrees only.
 * `maxDenominator` keeps the early radians kind (nothing worse than π/12); null allows any.
 * Returns null when the angle is not a whole number of degrees or the fraction is too awkward.
 */
export function radianText(degrees, maxDenominator = null) {
  if (!Number.isInteger(degrees)) return null;
  if (degrees === 0) return '0';
  const g = gcd(degrees, 180);
  const n = degrees / g, d = 180 / g;
  if (maxDenominator !== null && d > maxDenominator) return null;
  const sign = n < 0 ? '-' : '';
  const num = Math.abs(n) === 1 ? '' : String(Math.abs(n));
  return `${sign}${num}π${d === 1 ? '' : `/${d}`}`;
}

/** A number in [0,1) from a seed, so the choice is stable for the same question. */
export const seedUnit = seed => {
  let x = (Number(seed) >>> 0) ^ 0x9e3779b9;
  x = Math.imul(x ^ (x >>> 16), 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
};

/** Does this question, at this level and seed, speak in radians? */
export const asksInRadians = (level, seed) => seedUnit(seed) < radianChance(level);

/** Radians are only ever written with a denominator that reduces cleanly: halves, thirds, quarters, sixths. */
export const FRIENDLY_DENOMINATORS = Object.freeze([1, 2, 3, 4, 6]);

/** Degrees as radians when the fraction is a friendly one (multiples of 30 and 45); null otherwise, and the question stays in degrees. */
export function friendlyRadianText(degrees) {
  const text = radianText(degrees, 6);
  if (text === null) return null;
  const d = degrees === 0 ? 1 : 180 / gcd(degrees, 180);
  return FRIENDLY_DENOMINATORS.includes(d) ? text : null;
}

/** The most an angle may be *named* as, in degrees: one turn (2π) up to level 25, 4π in levels 26-27, 8π from level 28. */
export const maxNamedDegrees = level => (level <= 25 ? 360 : level <= 27 ? 720 : 1440);

/**
 * The same ray named with whole extra turns, so the child has to reduce it (13π/6 is π/6, 405° is 45°). Only from level 26;
 * the result never passes `maxNamedDegrees` and always points the same way. A stable function of the seed.
 */
export function withTurns(level, seed, degrees) {
  if (level < 26) return degrees;
  const max = maxNamedDegrees(level);
  const lo = Math.ceil((-max - degrees) / 360);
  const hi = Math.floor((max - degrees) / 360);
  if (hi < lo) return degrees;
  const k = lo + Math.floor(seedUnit(Number(seed) + 7919) * (hi - lo + 1));
  return degrees + 360 * k;
}
