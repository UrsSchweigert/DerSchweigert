// Adapts a Campaign 3 question (levels.js) to the problem shape the game already understands:
// `question` text for the speech bubble, `answer` and `options` as answer keys, `revealText`
// for the correction after a miss. Every character must have a glyph in the canvas pixel font
// (bubble-glyphs.test.js checks this for every level).
import { generateProblem3 } from './levels.js';

export function generateGameProblem3(level, seed, options = {}) {
  const p = generateProblem3(level, seed, options);
  const sized = ['name', 'side', 'ratio', 'special', 'solve', 'inverse', 'quadrant', 'circle', 'reference', 'locate'].includes(p.kind) ? null : `${p.target}°`;
  const questions = {
    construct: `CUT ${sized}`,
    complement: `COMPLEMENT OF ${p.given}°`,
    supplement: `SUPPLEMENT OF ${p.given}°`,
    clockwise: `CUT ${p.given}° CLOCKWISE`,
    triangle: p.text,
    isosceles: p.text,
    exterior: p.text,
    ratio: p.text,
    solve: p.text,
    inverse: p.text,
    reference: p.text,
    locate: p.text,
    quadrant: `QUADRANT OF ${p.target}°`,
    circle: `${(p.fn ?? '').toUpperCase()} ${p.target}°`,
    special: `${(p.fn ?? "").toUpperCase()} ${p.target}°`,
    name: 'WHAT KIND?',
    side: 'GOLD SIDE?',
    measure: 'HOW WIDE?',
  };
  return {
    ...p,
    campaign: 3,
    operation: null,
    question: questions[p.kind],
    revealText: sized ?? p.answer.toUpperCase(),
  };
}
