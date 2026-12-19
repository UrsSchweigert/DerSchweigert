// The canonical list of compendium entries: what each one is called, who it is for and where in the game it
// belongs. The writers' files (entries/part-*.js) supply only the content; entries.js joins the two by id, so the
// metadata cannot drift between an entry and the rest of the app.
//
//   grade     [from, to] school years (Klasse) the text is written for
//   campaign  1 Arithmetic, 2 Genius, 3 Angles, 0 reference pages that belong to no single campaign
//   levels    levels that teach it (full suggestion weight), review: levels that only revisit it
//   kinds     what points at it after a wrong answer: Campaign I operations ('+', '-', '*', '/', and 'missing' for a
//             hidden operand) or Campaign II/III `problem.kind` values (campaign2/kinds.js, campaign3/levels.js)

const e = (id, grade, campaign, levels, review, kinds, de, en) =>
  Object.freeze({ id, grade, campaign, levels, review, kinds, title: Object.freeze({ de, en }) });

export const SPEC = Object.freeze([
  // Part A: arithmetic (Campaign I, Grundschule)
  e('c1-zahlen', [1, 2], 1, [[1, 9]], [], [], 'Zahlen bis 60', 'Numbers up to 60'),
  e('c1-addition', [1, 2], 1, [[1, 19]], [[20, 60]], ['+'], 'Plus rechnen: Addition', 'Addition'),
  e('c1-subtraktion', [1, 2], 1, [[10, 19]], [[20, 60]], ['-'], 'Minus rechnen: Subtraktion', 'Subtraction'),
  e('c1-fehlende-zahl', [2, 3], 1, [[10, 19]], [[20, 60]], ['missing'], 'Wenn eine Zahl fehlt', 'When a number is missing'),
  e('c1-einmaleins', [2, 3], 1, [[20, 29]], [[30, 60]], ['*'], 'Das kleine Einmaleins', 'The small times table'),
  e('c1-division', [3, 4], 1, [[30, 39]], [[40, 60]], ['/'], 'Geteilt rechnen: Division', 'Division'),
  e('c1-rechenarten-mischen', [3, 4], 1, [[31, 35]], [[36, 60]], [], 'Rechenarten mischen und Punkt vor Strich', 'Mixing operations and the order of operations'),
  e('c1-schaetzen-pruefen', [3, 4], 1, [], [[20, 60]], [], 'Schätzen und überprüfen', 'Estimating and checking'),
  // Part B: times tables and squares (the practice modes behind Campaign II)
  e('c2-einmaleins-gross', [5, 6], 2, [], [[8, 10]], [], 'Das große Einmaleins bis 15', 'The big times table up to 15'),
  e('c2-quadratzahlen', [6, 8], 2, [[11, 11], [16, 16]], [[17, 40]], ['pwSq', 'rtSq'], 'Quadratzahlen und ihre Wurzeln bis 15', 'Square numbers and their roots up to 15'),
  // Part C: fractions (Campaign II, acts 1-2)
  e('c2-bruch-begriff', [4, 6], 2, [[1, 1]], [], ['equiv'], 'Was ist ein Bruch?', 'What is a fraction?'),
  e('c2-erweitern-kuerzen', [5, 6], 2, [[1, 5]], [[6, 40]], ['equiv', 'simplify'], 'Brüche erweitern und kürzen', 'Equivalent fractions: expanding and reducing'),
  e('c2-brueche-addieren', [5, 6], 2, [[3, 7]], [[8, 40]], ['addLike', 'subLike', 'addUnlike', 'subUnlike'], 'Brüche addieren und subtrahieren', 'Adding and subtracting fractions'),
  e('c2-brueche-mal-geteilt', [6, 6], 2, [[8, 10]], [[11, 40]], ['mul', 'div'], 'Brüche multiplizieren und dividieren', 'Multiplying and dividing fractions'),
  e('c2-bruch-fehler', [5, 7], 2, [], [[1, 10]], [], 'Typische Fehler beim Bruchrechnen', 'Common mistakes with fractions'),
  // Part D: powers, roots, exponent laws (Campaign II, acts 3-5)
  e('c2-potenzen', [8, 9], 2, [[11, 15]], [[16, 40]], ['pwSq', 'pwCube', 'pwTwo', 'pwNeg', 'pwSpecial', 'pwExpr'], 'Potenzen', 'Powers'),
  e('c2-wurzeln', [8, 9], 2, [[16, 20]], [[21, 40]], ['rtSq', 'rtCube', 'rtPyth', 'rtFrac', 'combo'], 'Wurzeln', 'Roots'),
  e('c2-potenzgesetze', [9, 10], 2, [[21, 22]], [[23, 40]], ['lawMul', 'lawDiv', 'lawPow'], 'Potenzgesetze', 'Laws of exponents'),
  e('c2-negative-gebrochene-exponenten', [10, 10], 2, [[22, 25]], [[26, 40]], ['negExp', 'negExpFrac', 'fracExp', 'comboExp'], 'Negative und gebrochene Exponenten', 'Negative and fractional exponents'),
  e('c2-potenz-fehler', [8, 10], 2, [], [[11, 30]], [], 'Typische Fehler bei Potenzen und Wurzeln', 'Common mistakes with powers and roots'),
  // Part E: radicals, logarithms, mixed expressions (Campaign II, acts 6-8)
  e('c2-wurzeln-vereinfachen', [9, 10], 2, [[26, 28]], [[29, 40]], ['surdSimplify', 'surdCoef', 'surdAdd'], 'Wurzeln vereinfachen und zusammenfassen', 'Simplifying roots and combining like radicals'),
  e('c2-nenner-rational', [10, 10], 2, [[29, 30]], [[31, 40]], ['surdMul', 'rationalise'], 'Wurzeln multiplizieren und den Nenner rational machen', 'Multiplying radicals and rationalising the denominator'),
  e('c2-logarithmen', [10, 11], 2, [[31, 32]], [[33, 40]], ['logBasic', 'logFrac'], 'Logarithmen', 'Logarithms'),
  e('c2-logarithmengesetze', [10, 11], 2, [[33, 35]], [[36, 40]], ['logSum', 'logDiff', 'logProd', 'logQuot', 'logPow', 'comboLog'], 'Logarithmengesetze', 'Laws of logarithms'),
  e('c2-gemischte-terme', [10, 11], 2, [[36, 40]], [], ['synth', 'synth3', 'combo'], 'Gemischte Terme Schritt für Schritt', 'Mixed expressions, step by step'),
  // Part F: angles and triangles (Campaign III, acts 1-4)
  e('c3-winkel-erkennen', [5, 6], 3, [[1, 12]], [[13, 30]], ['name', 'construct', 'measure', 'clockwise'], 'Winkel erkennen, schätzen und zeichnen', 'Recognising, estimating and drawing angles'),
  e('c3-ergaenzung-nebenwinkel', [5, 7], 3, [[2, 2], [13, 15]], [[16, 30]], ['complement', 'supplement'], 'Ergänzungswinkel und Nebenwinkel', 'Complementary and supplementary angles'),
  e('c3-dreieckswinkel', [6, 7], 3, [[16, 18]], [[19, 20]], ['triangle', 'isosceles', 'exterior'], 'Winkel im Dreieck', 'Angles in a triangle'),
  e('c3-rechtwinkliges-dreieck', [7, 9], 3, [[19, 20]], [[21, 25]], ['side'], 'Das rechtwinklige Dreieck und Pythagoras', 'The right triangle and Pythagoras'),
  // Part G: trigonometry and the unit circle (Campaign III, acts 5-6)
  e('c3-sin-cos-tan', [9, 10], 3, [[21, 22]], [[23, 25]], ['ratio'], 'Sinus, Kosinus und Tangens', 'Sine, cosine and tangent'),
  e('c3-spezielle-winkel', [9, 10], 3, [[23, 23]], [[24, 30]], ['special'], 'Die Werte für 30°, 45° und 60°', 'Exact values for 30°, 45° and 60°'),
  e('c3-seiten-winkel-berechnen', [9, 10], 3, [[24, 25]], [], ['solve', 'inverse'], 'Seiten und Winkel berechnen', 'Finding sides and angles'),
  e('c3-bogenmass', [10, 11], 3, [[11, 11]], [[12, 30]], ['compare'], 'Gradmaß und Bogenmaß', 'Degrees and radians'),
  e('c3-einheitskreis', [10, 11], 3, [[26, 30]], [], ['quadrant', 'circle', 'reference', 'locate'], 'Der Einheitskreis', 'The unit circle'),
  // Appendix: reference pages
  e('c0-spickzettel-zahlen', [3, 8], 0, [], [], [], 'Spickzettel: Zahlen, Einmaleins und Teilbarkeit', 'Cheat sheet: numbers, times tables and divisibility'),
  e('c0-spickzettel-algebra', [9, 11], 0, [], [], [], 'Spickzettel: Potenzen, Wurzeln und Logarithmen', 'Cheat sheet: powers, roots and logarithms'),
  e('c0-spickzettel-trigonometrie', [5, 11], 0, [], [], [], 'Spickzettel: Winkel und Trigonometrie', 'Cheat sheet: angles and trigonometry'),
  e('c0-glossar', [1, 11], 0, [], [], [], 'Glossar Deutsch–Englisch', 'Glossary German–English'),
  e('c0-fehlerindex', [1, 11], 0, [], [], [], 'Die häufigsten Fehler im Überblick', 'The most common mistakes at a glance'),
]);

export const SPEC_IDS = Object.freeze(SPEC.map(s => s.id));
