// Adapts a Campaign 3 question (levels.js) to the problem shape the game already understands:
// `question` text for the speech bubble, `answer` and `options` as answer keys, `revealText`
// for the correction after a miss. Every character must have a glyph in the canvas pixel font
// (bubble-glyphs.test.js checks this for every level).
import { generateProblem3 } from './levels.js';

export function generateGameProblem3(level, seed, options = {}) {
  const p = generateProblem3(level, seed, options);
  const sized = p.kind === 'name' ? null : `${p.target}°`;
  return {
    ...p,
    campaign: 3,
    operation: null,
    question: p.kind === 'construct' ? `CUT ${sized}` : p.kind === 'name' ? 'WHAT KIND?' : 'HOW WIDE?',
    revealText: sized ?? p.answer.toUpperCase(),
  };
}
