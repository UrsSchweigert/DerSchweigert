// The one skill intro Campaign III has: level 11, where radians first appear. The text is plain (no
// maths layout needed), so it lives here rather than in i18n.js; German and English only, like Campaign II's.
export const INTRO_TEXT_3 = Object.freeze({
  'c3Intro.radians.explanation': {
    en: 'From now on some angles come in radians. A half turn is 180°, and that is π radians, so π/2 is a right angle and π/3 is 60°. Draw the angle just as before: the answer shows both units after every cut.',
    de: 'Ab jetzt gibt es Winkel auch im Bogenmaß. Ein halber Kreis sind 180°, das sind π Radiant, also ist π/2 ein rechter Winkel und π/3 sind 60°. Zeichne den Winkel wie bisher: Nach jedem Schnitt siehst du beide Einheiten.',
  },
  'c3Intro.radians.workedExample': {
    en: 'π = 180°, π/2 = 90°, π/3 = 60°, π/4 = 45°, π/6 = 30°. To go from radians to degrees, put 180° where π is.',
    de: 'π = 180°, π/2 = 90°, π/3 = 60°, π/4 = 45°, π/6 = 30°. Vom Bogenmaß zu Grad: Setze 180° für π ein.',
  },
});

const SKILL_INTROS_3 = Object.freeze({ 11: 'radians' });

export function getSkillIntro3(level) {
  if (!Number.isInteger(level) || level < 1 || level > 30) throw new RangeError('Level must be between 1 and 30');
  const slug = SKILL_INTROS_3[level];
  if (!slug) return null;
  const base = `c3Intro.${slug}`;
  return {
    level,
    localizationKey: base,
    stages: [
      { type: 'explanation', localizationKey: `${base}.explanation` },
      { type: 'worked-example', localizationKey: `${base}.workedExample` },
    ],
    timed: false,
  };
}
