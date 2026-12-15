// Adapts a Campaign 3 question (levels.js) to the problem shape the game already understands:
// `question` text for the speech bubble, `answer` and `options` as answer keys, `revealText`
// for the correction after a miss. Every character must have a glyph in the canvas pixel font
// (bubble-glyphs.test.js checks this for every level).
import { generateProblem3 } from './levels.js';

export function generateGameProblem3(level, seed, options = {}) {
  const p = generateProblem3(level, seed, options);
  const sized = ['name', 'side', 'ratio', 'special', 'solve', 'inverse', 'quadrant', 'circle', 'reference', 'locate'].includes(p.kind) ? null : `${p.target}°`;
  const questions = {
    construct: `Cut ${sized}`,
    complement: `Complement of ${p.given}°`,
    supplement: `Supplement of ${p.given}°`,
    clockwise: `Cut ${p.given}° clockwise`,
    triangle: p.text,
    isosceles: p.text,
    exterior: p.text,
    ratio: p.text,
    solve: p.text,
    inverse: p.text,
    reference: p.text,
    locate: p.text,
    quadrant: `Quadrant of ${p.target}°`,
    circle: `${p.fn ?? ''} ${p.target}°`,
    special: `${p.fn ?? ''} ${p.target}°`,
    name: 'What kind?',
    side: 'Gold side?',
    measure: 'How wide?',
  };
  return {
    ...p,
    campaign: 3,
    operation: null,
    question: questions[p.kind],
    revealText: sized ?? p.answer.toUpperCase(),
  };
}
