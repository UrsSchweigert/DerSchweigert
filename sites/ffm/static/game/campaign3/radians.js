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

/** Levels up to 20 keep to the friendly fractions (denominator 12 or less); after that any whole degree goes. */
export const maxDenominatorFor = level => (level <= 20 ? 12 : null);
