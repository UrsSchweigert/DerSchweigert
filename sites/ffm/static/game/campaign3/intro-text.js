// The two skill intros Campaign III has: level 2, where complements and supplements first appear, and level 11,
// where radians do. The text is plain (no
// maths layout needed), so it lives here rather than in i18n.js; German and English only, like Campaign II's.
export const INTRO_TEXT_3 = Object.freeze({
  'c3Intro.partners.explanation': {
    en: 'New: partners. A complement is the angle that completes a right angle (90°): the complement of 30° is 60°. A supplement completes a straight line (180°): the supplement of 45° is 135°. Draw the missing angle just as before.',
    de: 'Neu: Ergänzungen und Nebenwinkel. Eine Ergänzung macht aus einem Winkel einen rechten Winkel (90°): Die Ergänzung von 30° ist 60°. Ein Nebenwinkel macht daraus eine gerade Linie (180°): Der Nebenwinkel von 45° ist 135°. Zeichne den fehlenden Winkel wie bisher.',
  },
  'c3Intro.partners.workedExample': {
    en: 'Complement of 30°: 90° − 30° = 60°. Supplement of 45°: 180° − 45° = 135°.',
    de: 'Ergänzung von 30°: 90° − 30° = 60°. Nebenwinkel von 45°: 180° − 45° = 135°.',
  },
  'c3Intro.radians.explanation': {
    en: 'From now on some angles come in radians. A half turn is 180°, and that is π radians, so π/2 is a right angle and π/3 is 60°. Draw the angle just as before: the answer shows both units after every cut.',
    de: 'Ab jetzt gibt es Winkel auch im Bogenmaß. Ein halber Kreis sind 180°, das sind π Radiant, also ist π/2 ein rechter Winkel und π/3 sind 60°. Zeichne den Winkel wie bisher: Nach jedem Schnitt siehst du beide Einheiten.',
  },
  'c3Intro.radians.workedExample': {
    en: 'π = 180°, π/2 = 90°, π/3 = 60°, π/4 = 45°, π/6 = 30°. To go from radians to degrees, put 180° where π is.',
    de: 'π = 180°, π/2 = 90°, π/3 = 60°, π/4 = 45°, π/6 = 30°. Vom Bogenmaß zu Grad: Setze 180° für π ein.',
  },
});

const SKILL_INTROS_3 = Object.freeze({ 2: 'partners', 11: 'radians' });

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
