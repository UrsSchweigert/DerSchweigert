// Adapts a Campaign 3 question (levels.js) to the problem shape the game already understands:
// `question` text for the speech bubble, `answer` and `options` as answer keys, `revealText`
// for the correction after a miss. Every character must have a glyph in the canvas pixel font
// (bubble-glyphs.test.js checks this for every level).
import { generateProblem3 } from './levels.js';
import { t } from '../i18n.js';
import { asksInRadians, radianText, friendlyRadianText, withTurns } from './radians.js';

// The kinds whose bubble names a bare angle, and so can say it in radians (triangle sums stay in degrees).
const RADIAN_KINDS = new Set(['construct', 'complement', 'supplement', 'clockwise', 'quadrant', 'circle', 'special', 'reference']);
// Which field holds the named angle.
const namedAngle = p => (['complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) ? p.given : p.target);

export function generateGameProblem3(level, seed, options = {}) {
  const p = generateProblem3(level, seed, options);
  // From level 26 a named angle may carry whole extra turns (up to 4π, then 8π): same ray, so the answer is unchanged.
  const turns = ['quadrant', 'circle', 'reference'].includes(p.kind);
  const shown = turns ? withTurns(level, seed, namedAngle(p)) : namedAngle(p);
  // From level 11 some questions name their angle in radians (only the friendly fractions: halves, thirds, quarters,
  // sixths); only the words change, the cut is still drawn.
  const rad = options.radians !== false && RADIAN_KINDS.has(p.kind) && asksInRadians(level, seed)
    ? friendlyRadianText(shown) : null;
  const deg = v => rad ?? `${v}°`;
  // The correction after a miss names the cut itself, so in radians it is the target, not the given angle.
  const target = rad ? (radianText(p.target) ?? `${p.target}°`) : `${p.target}°`;
  const sized = ['name', 'side', 'ratio', 'special', 'solve', 'inverse', 'quadrant', 'circle', 'reference', 'locate'].includes(p.kind) ? null : target;
  // The named angle in both units, for kinds the child draws (awkward fractions allowed here: the readout teaches, the question stays friendly).
  const named = ['construct', 'complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) && level >= 11
    ? friendlyRadianText(shown) : null;
  const minus = p.kind === 'clockwise' ? '−' : '';
  const conversion = named ? `${minus}${named} = ${minus}${shown}°` : null;
  const questions = {
    construct: t('c3.q.cut', { n: sized }),
    complement: t('c3.q.complement', { n: deg(p.given) }),
    supplement: t('c3.q.supplement', { n: deg(p.given) }),
    // A clockwise cut is asked as a negative angle (the sign is the direction).
    clockwise: t('c3.q.cut', { n: `−${deg(p.given)}` }),
    triangle: p.text,
    isosceles: p.text,
    exterior: p.text,
    ratio: p.text,
    solve: p.text,
    inverse: p.text,
    reference: rad ? t('c3.q.reference', { n: rad }) : (shown !== p.given ? t('c3.q.reference', { n: `${shown}°` }) : p.text),
    locate: p.text,
    quadrant: t('c3.q.quadrant', { n: deg(shown) }),
    circle: `${p.fn ?? ''} ${deg(shown)}`,
    special: `${p.fn ?? ''} ${deg(p.target)}`,
    compare: t('c3.q.compare'),
    name: t('c3.q.name'),
    side: t('c3.q.side'),
    measure: t('c3.q.measure'),
  };
  return {
    ...p,
    // The pad's centre label names the angle the child is given (the bare target for a plain cut).
    ...(rad && ['complement', 'supplement', 'clockwise', 'reference'].includes(p.kind) ? { label: `${minus}${rad}` } : {}),
    ...(rad && p.kind === 'construct' ? { label: rad } : {}),
    radians: Boolean(rad),
    // The angle the question names, with any extra turns (the answer and the cut use p.target, the same ray).
    namedDegrees: shown,
    // The angle drawn inside the bubble gives the answer away; from level 28 the tap questions go without it.
    graph: !(level >= 28 && ['quadrant', 'circle', 'special'].includes(p.kind)),
    // From level 11 the pad shows the two units side by side after every cut, hit or miss.
    ...(conversion ? { conversion } : {}),
    campaign: 3,
    operation: null,
    question: questions[p.kind],
    revealText: sized ?? (p.kind === 'name' ? t(`angle.class.${p.answer}`) : p.kind === 'side' ? t(`trig.side.${p.answer}`) : p.answer.toUpperCase()),
  };
}
