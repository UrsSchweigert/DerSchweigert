// Adapts a Campaign 3 question (levels.js) to the problem shape the game already understands:
// `question` text for the speech bubble, `answer` and `options` as answer keys, `revealText`
// for the correction after a miss. Every character must have a glyph in the canvas pixel font
// (bubble-glyphs.test.js checks this for every level).
import { generateProblem3 } from './levels.js';
import { t } from '../i18n.js';
import { asksInRadians, radianText, maxDenominatorFor } from './radians.js';

// The kinds whose bubble names a bare angle, and so can say it in radians (triangle sums stay in degrees).
const RADIAN_KINDS = new Set(['construct', 'complement', 'supplement', 'clockwise', 'quadrant', 'circle', 'special', 'reference']);
// Which field holds the named angle.
const namedAngle = p => (['complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) ? p.given : p.target);

export function generateGameProblem3(level, seed, options = {}) {
  const p = generateProblem3(level, seed, options);
  // From level 11 some questions name their angle in radians; only the words change, the cut is still drawn.
  const rad = options.radians !== false && RADIAN_KINDS.has(p.kind) && asksInRadians(level, seed)
    ? radianText(namedAngle(p), maxDenominatorFor(level)) : null;
  const deg = v => rad ?? `${v}°`;
  // The correction after a miss names the cut itself, so in radians it is the target, not the given angle.
  const target = rad ? (radianText(p.target) ?? `${p.target}°`) : `${p.target}°`;
  const sized = ['name', 'side', 'ratio', 'special', 'solve', 'inverse', 'quadrant', 'circle', 'reference', 'locate'].includes(p.kind) ? null : target;
  // The named angle in both units, for kinds the child draws (awkward fractions allowed here: the readout teaches, the question stays friendly).
  const named = ['construct', 'complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) && level >= 11
    ? radianText(namedAngle(p)) : null;
  const conversion = named ? `${named} = ${namedAngle(p)}°` : null;
  const questions = {
    construct: t('c3.q.cut', { n: sized }),
    complement: t('c3.q.complement', { n: deg(p.given) }),
    supplement: t('c3.q.supplement', { n: deg(p.given) }),
    clockwise: t('c3.q.cutCw', { n: deg(p.given) }),
    triangle: p.text,
    isosceles: p.text,
    exterior: p.text,
    ratio: p.text,
    solve: p.text,
    inverse: p.text,
    reference: rad ? t('c3.q.reference', { n: rad }) : p.text,
    locate: p.text,
    quadrant: t('c3.q.quadrant', { n: deg(p.target) }),
    circle: `${p.fn ?? ''} ${deg(p.target)}`,
    special: `${p.fn ?? ''} ${deg(p.target)}`,
    compare: t('c3.q.compare'),
    name: t('c3.q.name'),
    side: t('c3.q.side'),
    measure: t('c3.q.measure'),
  };
  return {
    ...p,
    // The pad's centre label names the angle the child is given (the bare target for a plain cut).
    ...(rad && ['complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) ? { label: rad } : {}),
    ...(rad && p.kind === 'construct' ? { label: rad } : {}),
    radians: Boolean(rad),
    // From level 11 the pad shows the two units side by side after every cut, hit or miss.
    ...(conversion ? { conversion } : {}),
    campaign: 3,
    operation: null,
    question: questions[p.kind],
    revealText: sized ?? (p.kind === 'name' ? t(`angle.class.${p.answer}`) : p.kind === 'side' ? t(`trig.side.${p.answer}`) : p.answer.toUpperCase()),
  };
}
