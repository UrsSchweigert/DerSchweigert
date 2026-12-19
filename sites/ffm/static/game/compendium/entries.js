// The compendium's entries. German is the authoring language; `en` is optional and a reader on an
// English screen gets the German body with a notice until it exists (title and keywords are
// searchable in both).
//
// Entry fields
//   id          stable, `c<campaign>-<topic>`; used in links and in the search index
//   grade       [from, to] school years the text is written for (Klasse); it sets the register
//   campaign    1 Arithmetic, 2 Genius, 3 Angles (or 0 for a topic outside the campaigns)
//   levels      campaign levels that teach it (full suggestion weight); `review`: levels that
//               only revisit it (lower weight)
//   kinds       question kinds that point at it: Campaign I `problem.operation` ('+', '-', '*', '/'),
//               Campaign II/III `problem.kind`
//   body.<lang> blocks, see render.js: lead, h, p, math, list, steps, pitfalls, fig, try, note
//   Text may hold `$tex$` for maths (KaTeX) and `**bold**`.

export const ENTRIES = Object.freeze([
  {
    id: 'c1-subtraktion',
    grade: [1, 2],
    campaign: 1,
    levels: [[10, 19]],
    review: [[20, 60]],
    kinds: ['-'],
    title: { de: 'Minus rechnen: Subtraktion', en: 'Subtraction' },
    keywords: {
      de: ['minus', 'abziehen', 'wegnehmen', 'subtrahieren', 'subtraktion', 'differenz', 'unterschied', 'umkehraufgabe',
        'zehnerübergang', 'rückwärts zählen', 'zahlenstrahl', 'minus rechnen', 'fehlende zahl', 'zahlenfamilie'],
      en: ['subtraction', 'minus', 'take away', 'difference', 'number line', 'counting back', 'missing number'],
    },
    related: [
      { de: 'Plus rechnen' },
      { de: 'Zahlenstrahl' },
      { de: 'Das Einmaleins' },
    ],
    body: {
      de: [
        { t: 'lead', text: 'Minus heißt: etwas wegnehmen. Oder: Wie weit sind zwei Zahlen voneinander entfernt?' },
        { t: 'h', text: 'So geht’s' },
        { t: 'p', text: 'Du hast 8 Äpfel. 3 davon isst du auf. Wie viele bleiben übrig?' },
        { t: 'fig', id: 'apples', args: { total: 8, crossed: 3 }, caption: '8 Äpfel, 3 davon gegessen: 5 bleiben.' },
        { t: 'p', text: '8 − 3 = **5**. Das Rechenzeichen − heißt „minus“. Du liest: „Acht minus drei ist fünf.“' },

        { t: 'h', text: 'Trick 1: Rückwärts zählen' },
        { t: 'p', text: 'Bei kleinen Zahlen kannst du rückwärts zählen. Bei 8 − 3 startest du bei 8 und hüpfst drei Schritte zurück: 7, 6, 5.' },
        { t: 'fig', id: 'numberLine', args: { min: 0, max: 10, hops: [{ from: 8, to: 5, label: '−3' }] },
          caption: 'Von der 8 drei Schritte zurück landest du bei der 5.' },

        { t: 'h', text: 'Trick 2: Die Umkehraufgabe' },
        { t: 'p', text: 'Minus und plus gehören zusammen. Wenn du bei 8 − 3 nicht weiterkommst, frag dich: „Was muss ich zu 3 dazutun, damit ich 8 bekomme?“' },
        { t: 'p', text: '3 + **5** = 8, also ist 8 − 3 = 5.' },
        { t: 'p', text: 'Diese vier Aufgaben gehören zu einer Familie:' },
        { t: 'list', items: ['3 + 5 = 8', '5 + 3 = 8', '8 − 3 = 5', '8 − 5 = 3'] },

        { t: 'h', text: 'Trick 3: Über die Zehn' },
        { t: 'p', text: '15 − 7 ist schwer, wenn du es auf einmal rechnest. Mach es in zwei Schritten:' },
        { t: 'steps', items: [
          'Erst bis zur Zehn: 15 − **5** = 10.',
          'Dann den Rest: Du musst noch 7 − 5 = **2** wegnehmen. 10 − 2 = **8**.',
        ] },
        { t: 'p', text: 'Also: 15 − 7 = **8**.' },
        { t: 'fig', id: 'numberLine', args: { min: 5, max: 16, hops: [{ from: 15, to: 10, label: '−5' }, { from: 10, to: 8, label: '−2' }] },
          caption: 'Erst 15 → 10, dann 10 → 8.' },

        { t: 'h', text: 'Gut zu wissen' },
        { t: 'list', items: [
          'Eine Zahl minus null bleibt gleich: 7 − 0 = 7.',
          'Eine Zahl minus sich selbst ist null: 7 − 7 = 0.',
          'Bei Minus darfst du die Zahlen **nicht tauschen**: 8 − 3 ist nicht dasselbe wie 3 − 8. Im Spiel steht vorne immer die größere Zahl.',
        ] },

        { t: 'h', text: 'Wenn eine Zahl fehlt: 10 − ? = 6' },
        { t: 'p', text: 'Mach daraus eine Plusaufgabe: 6 + ? = 10. Die fehlende Zahl ist **4**.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Die Zahlen vertauscht: bei 8 − 3 „3 − 8“ gerechnet.',
          'Beim Zehnerübergang falsch herum gerechnet: 15 − 7 = 12 (weil „7 − 5 = 2“ und dann 10 + 2).',
          'Plus statt Minus gelesen. Schau immer zuerst auf das Rechenzeichen!',
        ] },

        { t: 'try', items: ['9 − 4 = ?', '13 − 6 = ?', '12 − ? = 5'], solution: '5 · 7 · 7' },
      ],
    },
  },

  {
    id: 'c2-brueche-mal-geteilt',
    grade: [6, 6],
    campaign: 2,
    levels: [[8, 10]],
    review: [[11, 40]],
    kinds: ['mul', 'div'],
    title: { de: 'Brüche multiplizieren und dividieren', en: 'Multiplying and dividing fractions' },
    keywords: {
      de: ['brüche malnehmen', 'bruch mal bruch', 'kehrwert', 'brüche teilen', 'durch einen bruch teilen', 'kürzen',
        'über kreuz kürzen', 'gemischte zahl', 'unechter bruch', 'brüche multiplizieren', 'brüche dividieren',
        'zähler mal zähler', 'bruchrechnen'],
      en: ['multiplying fractions', 'dividing fractions', 'reciprocal', 'cross cancel', 'mixed number', 'improper fraction'],
    },
    related: [
      { de: 'Brüche kürzen und erweitern' },
      { de: 'Brüche addieren' },
      { de: 'Potenzen mit negativem Exponenten' },
    ],
    body: {
      de: [
        { t: 'lead', text: 'Beim **Malnehmen** rechnest du Zähler mal Zähler und Nenner mal Nenner. Beim **Teilen** drehst du den zweiten Bruch um und rechnest dann mal.' },
        { t: 'note', text: 'Im Spiel steht × und ÷. In der Schule schreibst du meist · und : . Das ist dasselbe.' },

        { t: 'h', text: '1. Brüche multiplizieren' },
        { t: 'p', text: 'Regel: **Zähler · Zähler, Nenner · Nenner.** Einen gemeinsamen Nenner brauchst du hier **nicht**.' },
        { t: 'math', tex: '\\frac{2}{3}\\cdot\\frac{3}{4}=\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}' },
        { t: 'p', text: '*Warum funktioniert das?* Stell dir eine Tafel Schokolade vor. Du nimmst ein Drittel davon und davon wieder die Hälfte. Das ist ein Sechstel der Tafel: $\\frac12\\cdot\\frac13=\\frac16$. Der Nenner wird größer, weil die Stücke kleiner werden.' },
        { t: 'fig', id: 'areaProduct', args: { cols: 3, rows: 2, pickCols: 1, pickRows: 1 },
          caption: 'Das Rechteck hat 6 Felder. Ein Drittel ist die linke Spalte, die Hälfte ist die obere Zeile (beide grün). Das goldene Feld liegt in beiden: $\\frac12\\cdot\\frac13=\\frac16$.' },

        { t: 'h', text: 'Trick: Erst kürzen, dann rechnen' },
        { t: 'p', text: 'Du kannst **über Kreuz** kürzen, bevor du multiplizierst. Das macht die Zahlen klein.' },
        { t: 'p', text: '$\\frac{2}{3}\\cdot\\frac{3}{4}$: Die 3 oben und die 3 unten kürzen sich weg. Übrig bleibt $\\frac{2}{4}=\\frac12$.' },

        { t: 'h', text: 'Eine ganze Zahl mal einen Bruch' },
        { t: 'p', text: 'Schreib die ganze Zahl als Bruch mit dem Nenner 1.' },
        { t: 'math', tex: '3\\cdot\\frac{2}{5}=\\frac{3}{1}\\cdot\\frac{2}{5}=\\frac{6}{5}=1\\frac{1}{5}' },

        { t: 'h', text: 'Gemischte Zahlen' },
        { t: 'p', text: 'Wandle sie **zuerst** in einen unechten Bruch um.' },
        { t: 'math', tex: '1\\frac12\\cdot\\frac23=\\frac32\\cdot\\frac23=\\frac66=1' },

        { t: 'h', text: '2. Brüche dividieren' },
        { t: 'p', text: 'Regel: **Durch einen Bruch teilen heißt: mit seinem Kehrwert malnehmen.**' },
        { t: 'p', text: 'Den **Kehrwert** bekommst du, wenn du Zähler und Nenner vertauschst: Der Kehrwert von $\\frac45$ ist $\\frac54$. Der Kehrwert von 4 ist $\\frac14$.' },
        { t: 'math', tex: '\\frac{2}{3}:\\frac{4}{5}=\\frac{2}{3}\\cdot\\frac{5}{4}=\\frac{10}{12}=\\frac{5}{6}' },
        { t: 'p', text: '*Warum funktioniert das?* Frag: „Wie oft passt $\\frac14$ in 3?“ In jedes Ganze passen 4 Viertel, in 3 Ganze also 12. Es gilt: $3:\\frac14=3\\cdot4=12$.' },
        { t: 'fig', id: 'strips', args: { wholes: 3, parts: 4 },
          caption: 'Drei Ganze, jedes in Viertel geteilt: Es sind 12 Viertel.' },

        { t: 'h', text: 'Schnell abschätzen' },
        { t: 'list', items: [
          'Mal einen Bruch **kleiner als 1** → das Ergebnis wird **kleiner**.',
          'Geteilt durch einen Bruch **kleiner als 1** → das Ergebnis wird **größer**.',
        ] },
        { t: 'p', text: 'Wenn dein Ergebnis das nicht tut, hast du dich wahrscheinlich verrechnet.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Beim Malnehmen erst gleichnamig gemacht. Das ist unnötig und kostet Zeit.',
          'Beim Malnehmen die Nenner addiert: $\\frac13\\cdot\\frac13=\\frac26$ ist falsch, richtig ist $\\frac19$.',
          'Beim Teilen den **falschen** Bruch umgedreht. Nur der zweite (hinter dem Doppelpunkt) wird umgedreht.',
          'Das Kürzen vergessen. Im Spiel zählt nur der vollständig gekürzte Bruch.',
        ] },

        { t: 'try', items: ['$\\frac34\\cdot\\frac25$', '$\\frac12:\\frac34$', '$2\\frac13\\cdot\\frac37$'], solution: '$\\frac{3}{10}$ · $\\frac23$ · 1' },
      ],
    },
  },
]);

const BY_ID = new Map(ENTRIES.map(entry => [entry.id, entry]));
export const entryById = id => BY_ID.get(id) ?? null;
