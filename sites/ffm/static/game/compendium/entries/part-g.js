// Content of entries CONTENT_G: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_G = [
  // ---------------------------------------------------------------------------------------------
  {
    id: 'c3-sin-cos-tan',
    keywords: {
      de: ['sinus', 'kosinus', 'cosinus', 'tangens', 'sin cos tan', 'gegenkathete', 'ankathete', 'hypotenuse',
        'seitenverhältnis', 'trigonometrie', 'rechtwinkliges dreieck', 'sinus berechnen', 'pythagoreische tripel',
        'sohcahtoa', 'winkelfunktionen', 'sinus kosinus vertauscht'],
      en: ['sine', 'cosine', 'tangent', 'sin cos tan', 'opposite', 'adjacent', 'hypotenuse', 'soh cah toa', 'sohcahtoa',
        'trigonometric ratios', 'right triangle ratios', 'pythagorean triples', 'trig'],
    },
    related: ['c3-rechtwinkliges-dreieck', 'c3-spezielle-winkel', 'c3-seiten-winkel-berechnen'],
    body: {
      de: [
        { t: 'lead', text: 'In einem rechtwinkligen Dreieck hängt das **Verhältnis zweier Seiten** nur vom Winkel $\\alpha$ ab. Dieses Verhältnis heißt Sinus, Kosinus oder Tangens von $\\alpha$.' },

        { t: 'h', text: 'Die drei Seiten, vom Winkel α aus gesehen' },
        { t: 'p', text: 'Die **Hypotenuse** liegt dem rechten Winkel gegenüber. Die **Gegenkathete** liegt dem Winkel $\\alpha$ gegenüber, die **Ankathete** liegt an $\\alpha$ an. Welche Kathete welche ist, hängt vom gewählten Winkel ab: Wechselst du zum anderen spitzen Winkel, tauschen die beiden Katheten ihre Namen.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'a', adjacent: 'b', hypotenuse: 'c', angleText: 'α', highlight: 'opposite' },
          caption: 'Von $\\alpha$ aus gesehen ist die rechte senkrechte Seite $a$ die Gegenkathete (grün hervorgehoben). $b$ ist die Ankathete, $c$ die Hypotenuse.' },

        { t: 'h', text: 'Die drei Verhältnisse' },
        { t: 'math', tex: '\\sin\\alpha=\\frac{a}{c}\\qquad \\cos\\alpha=\\frac{b}{c}\\qquad \\tan\\alpha=\\frac{a}{b}' },
        { t: 'table', head: ['', 'Ausgeschrieben'], rows: [['$\\sin\\alpha$', 'Gegenkathete durch Hypotenuse'], ['$\\cos\\alpha$', 'Ankathete durch Hypotenuse'], ['$\\tan\\alpha$', 'Gegenkathete durch Ankathete']], caption: 'Dieselben Formeln in Worten.' },
        { t: 'p', text: '*Warum nur vom Winkel abhängig?* Zwei rechtwinklige Dreiecke mit demselben Winkel $\\alpha$ sind ähnlich: Das eine ist eine Vergrößerung des anderen. Alle Seiten wachsen um denselben Faktor, also bleiben die Verhältnisse gleich.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: '3', adjacent: '4', hypotenuse: '5', angleText: 'α', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'Das 3-4-5-Dreieck für $\\sin\\alpha$: Die Gegenkathete (Gold) steht im Zähler, die Hypotenuse (Grün) im Nenner.' },
        { t: 'math', tex: '\\sin\\alpha=\\frac{3}{5}\\qquad \\cos\\alpha=\\frac{4}{5}\\qquad \\tan\\alpha=\\frac{3}{4}' },

        { t: 'h', text: 'Merkhilfe' },
        { t: 'p', text: 'Im Englischen merkt man sich **SOH-CAH-TOA**: Sine = Opposite / Hypotenuse, Cosine = Adjacent / Hypotenuse, Tangent = Opposite / Adjacent. Eine feste deutsche Eselsbrücke gibt es nicht. Du kannst dir eine eigene bauen: **Sin = Ge/Hy, Kos = An/Hy, Tan = Ge/An** (Ge = Gegenkathete, An = Ankathete, Hy = Hypotenuse).' },

        { t: 'h', text: 'Die Dreiecke aus dem Spiel' },
        { t: 'p', text: 'Das Spiel nutzt ganzzahlige Dreiecke, sogenannte **pythagoreische Tripel**: $3^2+4^2=5^2$, $5^2+12^2=13^2$ und $8^2+15^2=17^2$. Die Hypotenuse ist jeweils die größte Zahl.' },
        { t: 'table', head: ['Dreieck', '$\\sin$ (Gegenk. $a$)', '$\\cos$ (Ankathete $b$)', '$\\tan$'],
          rows: [
            ['3 · 4 · 5, $a=3$, $b=4$', '$\\frac35$', '$\\frac45$', '$\\frac34$'],
            ['5 · 12 · 13, $a=5$, $b=12$', '$\\frac{5}{13}$', '$\\frac{12}{13}$', '$\\frac{5}{12}$'],
            ['8 · 15 · 17, $a=8$, $b=15$', '$\\frac{8}{17}$', '$\\frac{15}{17}$', '$\\frac{8}{15}$'],
          ],
          caption: 'Im Spiel kann die Gegenkathete auch die längere Kathete sein. Dann tauschen die Werte für Sinus und Kosinus ihre Zähler.' },
        { t: 'h', text: 'Prüfen: Größe der Werte' },
        { t: 'list', items: [
          'Die Hypotenuse ist die längste Seite. Deshalb liegen $\\sin\\alpha$ und $\\cos\\alpha$ im spitzwinkligen Dreieck immer **zwischen 0 und 1**.',
          '$\\tan\\alpha$ kann auch größer als 1 sein: genau dann, wenn die Gegenkathete länger als die Ankathete ist.',
          'Alle Werte kürzt du vollständig. Im Spiel zählt nur der gekürzte Bruch.',
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Sinus und Kosinus vertauscht.** Der Sinus gehört zur Gegenkathete, der Kosinus zur Ankathete. Fehlerprobe: Beim kleinen Winkel $\\alpha$ ist die Gegenkathete klein, also muss auch $\\sin\\alpha$ klein sein.',
          '**Die falsche Kathete genommen.** Gegen- und Ankathete beziehen sich immer auf den markierten Winkel, nicht auf die Lage im Bild. Dreht oder spiegelst du das Dreieck, bleibt die Zuordnung.',
          '**Den Bruch umgedreht.** $\\frac{5}{3}$ statt $\\frac35$ kann kein Sinus sein, denn er wäre größer als 1.',
          '**Sinus als Gegenkathete durch Ankathete.** Das ist der Tangens. Beim Sinus und Kosinus steht immer die Hypotenuse im Nenner.',
          '**Nicht gekürzt.** $\\frac{6}{10}$ ist richtig, aber im Spiel zählt nur $\\frac35$.',
        ] },

        { t: 'try', items: [
          'Im Dreieck mit den Seiten 5, 12, 13 liegt die Seite 5 dem Winkel $\\alpha$ gegenüber. Gesucht: $\\sin\\alpha$.',
          'Im 3-4-5-Dreieck liegt die Seite 4 an $\\alpha$ an. Gesucht: $\\cos\\alpha$.',
          'Im Dreieck 8, 15, 17 liegt die Seite 15 dem Winkel $\\alpha$ gegenüber. Gesucht: $\\tan\\alpha$.',
        ], solution: '$\\frac{5}{13}$ · $\\frac45$ · $\\frac{15}{8}$ (hier liegt die 8 an $\\alpha$ an)' },
      ],
      en: [
        { t: 'lead', text: 'In a right triangle the **ratio of two sides** depends only on the angle $\\alpha$. That ratio is called the sine, cosine or tangent of $\\alpha$.' },

        { t: 'h', text: 'The three sides, seen from angle α' },
        { t: 'p', text: 'The **hypotenuse** is opposite the right angle. The **opposite** side faces the angle $\\alpha$, the **adjacent** side touches $\\alpha$. Which leg is which depends on the angle you choose: look from the other acute angle and the two legs swap names.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'a', adjacent: 'b', hypotenuse: 'c', angleText: 'α', highlight: 'opposite' },
          caption: 'Seen from $\\alpha$, the vertical side $a$ on the right is the opposite side (highlighted). $b$ is the adjacent side, $c$ the hypotenuse.' },

        { t: 'h', text: 'The three ratios' },
        { t: 'math', tex: '\\sin\\alpha=\\frac{a}{c}\\qquad \\cos\\alpha=\\frac{b}{c}\\qquad \\tan\\alpha=\\frac{a}{b}' },
        { t: 'table', head: ['', 'In words'], rows: [['$\\sin\\alpha$', 'opposite over hypotenuse'], ['$\\cos\\alpha$', 'adjacent over hypotenuse'], ['$\\tan\\alpha$', 'opposite over adjacent']], caption: 'The same formulas in words.' },
        { t: 'p', text: '*Why does only the angle matter?* Two right triangles with the same angle $\\alpha$ are similar: one is an enlargement of the other. All sides grow by the same factor, so the ratios stay the same.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: '3', adjacent: '4', hypotenuse: '5', angleText: 'α', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'The 3-4-5 triangle for $\\sin\\alpha$: the opposite side (gold) is the numerator, the hypotenuse (green) the denominator.' },
        { t: 'math', tex: '\\sin\\alpha=\\frac{3}{5}\\qquad \\cos\\alpha=\\frac{4}{5}\\qquad \\tan\\alpha=\\frac{3}{4}' },

        { t: 'h', text: 'A memory aid' },
        { t: 'p', text: 'Remember **SOH-CAH-TOA**: Sine = Opposite / Hypotenuse, Cosine = Adjacent / Hypotenuse, Tangent = Opposite / Adjacent. If you prefer your own: **S = O/H, C = A/H, T = O/A**.' },

        { t: 'h', text: 'The triangles in the game' },
        { t: 'p', text: 'The game uses triangles with whole-number sides, called **Pythagorean triples**: $3^2+4^2=5^2$, $5^2+12^2=13^2$ and $8^2+15^2=17^2$. The hypotenuse is always the largest number.' },
        { t: 'table', head: ['Triangle', '$\\sin$ (opposite $a$)', '$\\cos$ (adjacent $b$)', '$\\tan$'],
          rows: [
            ['3 · 4 · 5, $a=3$, $b=4$', '$\\frac35$', '$\\frac45$', '$\\frac34$'],
            ['5 · 12 · 13, $a=5$, $b=12$', '$\\frac{5}{13}$', '$\\frac{12}{13}$', '$\\frac{5}{12}$'],
            ['8 · 15 · 17, $a=8$, $b=15$', '$\\frac{8}{17}$', '$\\frac{15}{17}$', '$\\frac{8}{15}$'],
          ],
          caption: 'In the game the opposite side can also be the longer leg. Then the numerators of sine and cosine swap.' },
        { t: 'h', text: 'Checking the size of your answer' },
        { t: 'list', items: [
          'The hypotenuse is the longest side. So in a right triangle $\\sin\\alpha$ and $\\cos\\alpha$ always lie **between 0 and 1**.',
          '$\\tan\\alpha$ can be larger than 1: exactly when the opposite side is longer than the adjacent side.',
          'Always reduce to lowest terms. The game only accepts the reduced fraction.',
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Sine and cosine swapped.** Sine belongs to the opposite side, cosine to the adjacent side. Quick check: for a small angle $\\alpha$ the opposite side is short, so $\\sin\\alpha$ must be small.',
          '**Taking the wrong leg.** Opposite and adjacent always refer to the marked angle, not to where a side sits in the picture. Turn or mirror the triangle and the roles stay the same.',
          '**Flipping the fraction.** $\\frac{5}{3}$ instead of $\\frac35$ cannot be a sine, because it would be bigger than 1.',
          '**Opposite over adjacent for the sine.** That is the tangent. Sine and cosine always have the hypotenuse in the denominator.',
          '**Not reduced.** $\\frac{6}{10}$ is correct, but the game only takes $\\frac35$.',
        ] },

        { t: 'try', items: [
          'In the triangle 5, 12, 13 the side 5 is opposite $\\alpha$. Find $\\sin\\alpha$.',
          'In the 3-4-5 triangle the side 4 is adjacent to $\\alpha$. Find $\\cos\\alpha$.',
          'In the triangle 8, 15, 17 the side 15 is opposite $\\alpha$. Find $\\tan\\alpha$.',
        ], solution: '$\\frac{5}{13}$ · $\\frac45$ · $\\frac{15}{8}$ (here 8 is adjacent to $\\alpha$)' },
      ],
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    id: 'c3-spezielle-winkel',
    keywords: {
      de: ['30 grad', '45 grad', '60 grad', 'spezielle winkel', 'sin 30', 'cos 60', 'tan 45', 'wurzel 3 halbe',
        'wurzel 2 halbe', 'exakte werte', 'halbes quadrat', 'halbes gleichseitiges dreieck', 'handtrick', 'sinus 60',
        'tabelle sinus kosinus', 'wurzel drei durch zwei'],
      en: ['30 degrees', '45 degrees', '60 degrees', 'special angles', 'exact values', 'sin 30', 'cos 60', 'tan 45',
        'hand trick', 'half square', 'half equilateral triangle', 'square root of 3 over 2', 'trig table', '30-60-90 triangle'],
    },
    related: ['c3-sin-cos-tan', 'c3-einheitskreis', 'c2-nenner-rational'],
    body: {
      de: [
        { t: 'lead', text: 'Für $30^\\circ$, $45^\\circ$ und $60^\\circ$ kannst du Sinus, Kosinus und Tangens **exakt** angeben, mit Brüchen und Wurzeln. Du leitest sie aus zwei einfachen Figuren her: dem halben Quadrat und dem halben gleichseitigen Dreieck.' },

        { t: 'h', text: '45°: das halbe Quadrat' },
        { t: 'p', text: 'Teile ein Quadrat der Seite 1 an der Diagonale. Die Diagonale ist nach Pythagoras $\\sqrt{1^2+1^2}=\\sqrt2$ lang, und die Winkel sind $45^\\circ$, $45^\\circ$ und $90^\\circ$.' },
        { t: 'fig', id: 'specialTriangle', args: { kind: 45 },
          caption: 'Halbes Quadrat: Beide Katheten sind 1, die Diagonale (Hypotenuse) ist $\\sqrt2$.' },
        { t: 'math', tex: '\\sin 45^\\circ=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}\\qquad \\cos 45^\\circ=\\frac{\\sqrt2}{2}\\qquad \\tan 45^\\circ=\\frac11=1' },
        { t: 'p', text: 'Den Nenner $\\sqrt2$ machst du rational, indem du mit $\\sqrt2$ erweiterst: $\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{\\sqrt2\\cdot\\sqrt2}=\\frac{\\sqrt2}{2}$. Im Spiel steht der Wert immer in dieser Form.' },

        { t: 'h', text: '30° und 60°: das halbe gleichseitige Dreieck' },
        { t: 'p', text: 'Ein gleichseitiges Dreieck mit der Seite 2 hat drei Winkel zu $60^\\circ$. Die Höhe halbiert die Grundseite und den oberen Winkel. Es entsteht ein rechtwinkliges Dreieck mit den Winkeln $30^\\circ$, $60^\\circ$, $90^\\circ$ und den Seiten 1 (kurze Kathete), 2 (Hypotenuse) und nach Pythagoras $\\sqrt{2^2-1^2}=\\sqrt3$ (lange Kathete).' },
        { t: 'fig', id: 'specialTriangle', args: { kind: 30 },
          caption: 'Halbes gleichseitiges Dreieck (das gestrichelte Spiegelbild ergänzt es zum gleichseitigen Dreieck der Seite 2): Die kurze Kathete 1 liegt dem $30^\\circ$-Winkel gegenüber.' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac12\\qquad \\cos 30^\\circ=\\frac{\\sqrt3}{2}\\qquad \\tan 30^\\circ=\\frac{1}{\\sqrt3}=\\frac{\\sqrt3}{3}' },
        { t: 'p', text: 'Der andere spitze Winkel ist $60^\\circ$. Dort sind Gegen- und Ankathete vertauscht:' },
        { t: 'math', tex: '\\sin 60^\\circ=\\frac{\\sqrt3}{2}\\qquad \\cos 60^\\circ=\\frac12\\qquad \\tan 60^\\circ=\\frac{\\sqrt3}{1}=\\sqrt3' },

        { t: 'h', text: 'Die Tabelle zum Auswendiglernen' },
        { t: 'table', head: ['$\\alpha$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
          rows: [
            ['$\\sin\\alpha$', '$\\frac12$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$'],
            ['$\\cos\\alpha$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac12$'],
            ['$\\tan\\alpha$', '$\\frac{\\sqrt3}{3}$', '$1$', '$\\sqrt3$'],
          ],
          caption: 'Die Kosinus-Zeile ist die Sinus-Zeile rückwärts gelesen, denn $\\cos\\alpha=\\sin(90^\\circ-\\alpha)$.' },
        { t: 'p', text: 'Zur Kontrolle: $\\sin^2\\alpha+\\cos^2\\alpha=1$. Für $30^\\circ$ ist $\\frac14+\\frac34=1$. Der Tangens ist $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$: $\\frac{1/2}{\\sqrt3/2}=\\frac{1}{\\sqrt3}$.' },

        { t: 'h', text: 'Trick: die Handregel für 0°, 30°, 45°, 60°, 90°' },
        { t: 'p', text: 'Halte die linke Hand mit gespreizten Fingern vor dich. Der kleine Finger steht für $0^\\circ$, dann folgen Ringfinger $30^\\circ$, Mittelfinger $45^\\circ$, Zeigefinger $60^\\circ$ und Daumen $90^\\circ$. Klappe den Finger des gesuchten Winkels ein.' },
        { t: 'list', items: [
          '$\\sin$: Zähle die Finger **links davon** (zur Seite des kleinen Fingers). Der Wert ist $\\frac{\\sqrt{\\text{Anzahl}}}{2}$.',
          '$\\cos$: Zähle die Finger **rechts davon** (zur Daumenseite). Der Wert ist $\\frac{\\sqrt{\\text{Anzahl}}}{2}$.',
        ] },
        { t: 'table', head: ['$\\alpha$', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
          rows: [
            ['$\\sin\\alpha$', '$\\frac{\\sqrt0}{2}=0$', '$\\frac{\\sqrt1}{2}=\\frac12$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt4}{2}=1$'],
            ['$\\cos\\alpha$', '$\\frac{\\sqrt4}{2}=1$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt1}{2}=\\frac12$', '$\\frac{\\sqrt0}{2}=0$'],
          ],
          caption: 'Beim Sinus laufen die Radikanden 0, 1, 2, 3, 4, beim Kosinus 4, 3, 2, 1, 0.' },
        { t: 'p', text: 'Beispiel: $\\sin 60^\\circ$. Beim Zeigefinger (60°) liegen links davon 3 Finger (kleiner Finger, Ring-, Mittelfinger), also $\\frac{\\sqrt3}{2}$.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**$\\sin 30^\\circ$ und $\\sin 60^\\circ$ verwechselt.** Der kleinere Winkel hat den kleineren Sinus: $\\frac12<\\frac{\\sqrt3}{2}$ (denn $0{,}5<0{,}87$, hier gerundet). Beim Kosinus ist es umgekehrt.',
          '**$\\sin 45^\\circ=\\frac12$.** Das ist der Wert für $30^\\circ$. Bei $45^\\circ$ sind Sinus und Kosinus gleich groß, nämlich $\\frac{\\sqrt2}{2}$.',
          '**$\\tan 45^\\circ=\\frac{\\sqrt2}{2}$.** Beim Tangens teilst du die beiden gleich langen Katheten, das Ergebnis ist 1.',
          '**$\\tan 30^\\circ=\\frac{\\sqrt3}{2}$.** Das ist der Kosinus. Der Tangens ist $\\frac{1/2}{\\sqrt3/2}=\\frac{\\sqrt3}{3}$.',
          '**Den Nenner nicht rational gemacht.** $\\frac{1}{\\sqrt2}$ ist richtig, im Spiel steht aber $\\frac{\\sqrt2}{2}$.',
        ] },

        { t: 'try', items: ['$\\sin 60^\\circ$', '$\\tan 30^\\circ$', '$\\cos 45^\\circ$'], solution: '$\\frac{\\sqrt3}{2}$ · $\\frac{\\sqrt3}{3}$ · $\\frac{\\sqrt2}{2}$' },
      ],
      en: [
        { t: 'lead', text: 'For $30^\\circ$, $45^\\circ$ and $60^\\circ$ you can give sine, cosine and tangent **exactly**, with fractions and roots. You get them from two simple shapes: half a square and half an equilateral triangle.' },

        { t: 'h', text: '45°: half a square' },
        { t: 'p', text: 'Cut a square of side 1 along its diagonal. By Pythagoras the diagonal is $\\sqrt{1^2+1^2}=\\sqrt2$ long, and the angles are $45^\\circ$, $45^\\circ$ and $90^\\circ$.' },
        { t: 'fig', id: 'specialTriangle', args: { kind: 45 },
          caption: 'Half a square: both legs are 1, the diagonal (hypotenuse) is $\\sqrt2$.' },
        { t: 'math', tex: '\\sin 45^\\circ=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}\\qquad \\cos 45^\\circ=\\frac{\\sqrt2}{2}\\qquad \\tan 45^\\circ=\\frac11=1' },
        { t: 'p', text: 'You rationalize the denominator by multiplying top and bottom by $\\sqrt2$: $\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{\\sqrt2\\cdot\\sqrt2}=\\frac{\\sqrt2}{2}$. The game always writes the value in this form.' },

        { t: 'h', text: '30° and 60°: half an equilateral triangle' },
        { t: 'p', text: 'An equilateral triangle of side 2 has three angles of $60^\\circ$. Its altitude halves the base and the top angle. This leaves a right triangle with angles $30^\\circ$, $60^\\circ$, $90^\\circ$ and sides 1 (short leg), 2 (hypotenuse) and, by Pythagoras, $\\sqrt{2^2-1^2}=\\sqrt3$ (long leg).' },
        { t: 'fig', id: 'specialTriangle', args: { kind: 30 },
          caption: 'Half an equilateral triangle (the dashed mirror image completes it to an equilateral triangle of side 2): the short leg 1 is opposite the $30^\\circ$ angle.' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac12\\qquad \\cos 30^\\circ=\\frac{\\sqrt3}{2}\\qquad \\tan 30^\\circ=\\frac{1}{\\sqrt3}=\\frac{\\sqrt3}{3}' },
        { t: 'p', text: 'The other acute angle is $60^\\circ$. There the opposite and adjacent legs trade places:' },
        { t: 'math', tex: '\\sin 60^\\circ=\\frac{\\sqrt3}{2}\\qquad \\cos 60^\\circ=\\frac12\\qquad \\tan 60^\\circ=\\frac{\\sqrt3}{1}=\\sqrt3' },

        { t: 'h', text: 'The table to learn' },
        { t: 'table', head: ['$\\alpha$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$'],
          rows: [
            ['$\\sin\\alpha$', '$\\frac12$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$'],
            ['$\\cos\\alpha$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac12$'],
            ['$\\tan\\alpha$', '$\\frac{\\sqrt3}{3}$', '$1$', '$\\sqrt3$'],
          ],
          caption: 'The cosine row is the sine row read backwards, because $\\cos\\alpha=\\sin(90^\\circ-\\alpha)$.' },
        { t: 'p', text: 'A check: $\\sin^2\\alpha+\\cos^2\\alpha=1$. For $30^\\circ$ that is $\\frac14+\\frac34=1$. The tangent is $\\tan\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$: $\\frac{1/2}{\\sqrt3/2}=\\frac{1}{\\sqrt3}$.' },

        { t: 'h', text: 'Trick: the hand rule for 0°, 30°, 45°, 60°, 90°' },
        { t: 'p', text: 'Hold your left hand in front of you with the fingers spread. The little finger stands for $0^\\circ$, then ring finger $30^\\circ$, middle finger $45^\\circ$, index finger $60^\\circ$ and thumb $90^\\circ$. Fold down the finger of the angle you want.' },
        { t: 'list', items: [
          '$\\sin$: count the fingers **on the little-finger side** of it. The value is $\\frac{\\sqrt{\\text{count}}}{2}$.',
          '$\\cos$: count the fingers **on the thumb side** of it. The value is $\\frac{\\sqrt{\\text{count}}}{2}$.',
        ] },
        { t: 'table', head: ['$\\alpha$', '$0^\\circ$', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
          rows: [
            ['$\\sin\\alpha$', '$\\frac{\\sqrt0}{2}=0$', '$\\frac{\\sqrt1}{2}=\\frac12$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt4}{2}=1$'],
            ['$\\cos\\alpha$', '$\\frac{\\sqrt4}{2}=1$', '$\\frac{\\sqrt3}{2}$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt1}{2}=\\frac12$', '$\\frac{\\sqrt0}{2}=0$'],
          ],
          caption: 'For sine the radicands run 0, 1, 2, 3, 4; for cosine 4, 3, 2, 1, 0.' },
        { t: 'p', text: 'Example: $\\sin 60^\\circ$. On the index finger (60°) there are 3 fingers on the little-finger side (little, ring, middle), so $\\frac{\\sqrt3}{2}$.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Mixing up $\\sin 30^\\circ$ and $\\sin 60^\\circ$.** The smaller angle has the smaller sine: $\\frac12<\\frac{\\sqrt3}{2}$ (since $0.5<0.87$, rounded here). For cosine it is the other way round.',
          '**$\\sin 45^\\circ=\\frac12$.** That is the value for $30^\\circ$. At $45^\\circ$ sine and cosine are equal, namely $\\frac{\\sqrt2}{2}$.',
          '**$\\tan 45^\\circ=\\frac{\\sqrt2}{2}$.** For the tangent you divide the two equal legs, and the result is 1.',
          '**$\\tan 30^\\circ=\\frac{\\sqrt3}{2}$.** That is the cosine. The tangent is $\\frac{1/2}{\\sqrt3/2}=\\frac{\\sqrt3}{3}$.',
          '**Leaving the root in the denominator.** $\\frac{1}{\\sqrt2}$ is correct, but the game writes $\\frac{\\sqrt2}{2}$.',
        ] },

        { t: 'try', items: ['$\\sin 60^\\circ$', '$\\tan 30^\\circ$', '$\\cos 45^\\circ$'], solution: '$\\frac{\\sqrt3}{2}$ · $\\frac{\\sqrt3}{3}$ · $\\frac{\\sqrt2}{2}$' },
      ],
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    id: 'c3-seiten-winkel-berechnen',
    keywords: {
      de: ['seite berechnen', 'winkel berechnen', 'umkehrfunktion', 'arcsin', 'arccos', 'arctan', 'sin hoch minus eins',
        'sin-1', 'taschenrechner winkel', 'deg modus', 'welches verhältnis', 'trigonometrie anwenden', 'dreieck berechnen',
        'gegenkathete berechnen', 'hypotenuse berechnen', 'nach x auflösen'],
      en: ['find a side', 'find an angle', 'inverse sine', 'inverse cosine', 'inverse tangent', 'arcsin', 'arccos', 'arctan',
        'sin^-1', 'calculator degree mode', 'which ratio', 'solve a right triangle', 'trig word problems'],
    },
    related: ['c3-sin-cos-tan', 'c3-spezielle-winkel', 'c3-rechtwinkliges-dreieck'],
    body: {
      de: [
        { t: 'lead', text: 'Kennst du **einen Winkel und eine Seite**, findest du jede andere Seite mit einem der drei Verhältnisse. Kennst du **zwei Seiten**, findest du den Winkel mit der **Umkehrfunktion** $\\sin^{-1}$, $\\cos^{-1}$ oder $\\tan^{-1}$.' },

        { t: 'h', text: 'Die richtige Formel wählen' },
        { t: 'steps', items: [
          'Markiere den Winkel $\\alpha$ und benenne die Seiten von ihm aus: Gegenkathete, Ankathete, Hypotenuse.',
          'Markiere die **gegebene** und die **gesuchte** Seite.',
          'Wähle das Verhältnis, in dem genau diese beiden Seiten vorkommen: Gegenkathete und Hypotenuse → $\\sin$; Ankathete und Hypotenuse → $\\cos$; Gegenkathete und Ankathete → $\\tan$.',
          'Setze ein und löse nach der Unbekannten auf.',
        ] },

        { t: 'h', text: 'Eine Seite berechnen' },
        { t: 'p', text: 'Beispiel: $\\alpha=30^\\circ$, Hypotenuse $12$. Gesucht ist die Gegenkathete $x$. Gegenkathete und Hypotenuse gehören zum Sinus.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'x', adjacent: '', hypotenuse: '12', angleText: '30°', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'Gegeben: Hypotenuse 12 und $30^\\circ$. Gesucht: die Gegenkathete $x$ (Gold). Gegeben: die Hypotenuse (Grün).' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac{x}{12}\\;\\Rightarrow\\; x=12\\cdot\\sin 30^\\circ=12\\cdot\\frac12=6' },
        { t: 'p', text: 'Steht die gesuchte Seite im **Nenner**, dividierst du. Beispiel: $\\alpha=30^\\circ$, Gegenkathete $5$, gesucht ist die Hypotenuse $h$:' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac{5}{h}\\;\\Rightarrow\\; h=\\frac{5}{\\sin 30^\\circ}=\\frac{5}{1/2}=10' },
        { t: 'p', text: 'Für 45° gilt: Gegen- und Ankathete sind gleich lang, $\\tan 45^\\circ=1$. Ist die Ankathete 7, ist auch die Gegenkathete 7.' },
        { t: 'p', text: 'Mit dem Taschenrechner geht das auch für andere Winkel (Modus **DEG** einstellen, nicht RAD). Beispiel: $\\alpha=40^\\circ$, Ankathete $8$, gesucht ist die Gegenkathete: $x=8\\cdot\\tan 40^\\circ\\approx 6{,}71$. Das ist ein gerundeter Wert, kein exakter.' },
        { t: 'note', text: 'Im Spiel sind die Aufgaben so gewählt, dass die Länge eine ganze Zahl ist.' },

        { t: 'h', text: 'Einen Winkel berechnen' },
        { t: 'p', text: 'Aus $\\sin\\alpha=\\frac35$ folgt $\\alpha=\\sin^{-1}\\!\\left(\\frac35\\right)$, gelesen „Arkussinus von $\\frac35$“. Die Umkehrfunktion macht aus dem Verhältnis wieder den Winkel. Entsprechend gibt es $\\cos^{-1}$ und $\\tan^{-1}$.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: '3', adjacent: '4', hypotenuse: '5', angleText: 'α', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'Im 3-4-5-Dreieck ist $\\sin\\alpha=\\frac35$ (Gold durch Grün) und $\\tan\\alpha=\\frac34$.' },
        { t: 'list', items: [
          'Exakte Werte kennst du aus der Tabelle: $\\sin^{-1}\\!\\left(\\frac12\\right)=30^\\circ$, $\\sin^{-1}\\!\\left(\\frac{\\sqrt2}{2}\\right)=45^\\circ$, $\\cos^{-1}\\!\\left(\\frac{\\sqrt3}{2}\\right)=30^\\circ$, $\\tan^{-1}(1)=45^\\circ$.',
          'Im 3-4-5-Dreieck: $\\sin^{-1}\\!\\left(\\frac35\\right)\\approx 36{,}87^\\circ\\approx 37^\\circ$ und $\\cos^{-1}\\!\\left(\\frac35\\right)\\approx 53{,}13^\\circ\\approx 53^\\circ$. Auch $\\tan^{-1}\\!\\left(\\frac34\\right)\\approx 37^\\circ$ und $\\tan^{-1}\\!\\left(\\frac43\\right)\\approx 53^\\circ$.',
          'Die beiden spitzen Winkel ergänzen sich zu $90^\\circ$: $37^\\circ+53^\\circ=90^\\circ$ (gerundet). Damit kannst du den zweiten Winkel prüfen.',
        ] },
        { t: 'p', text: 'Das Spiel verlangt den Winkel auf dem Zeichenfeld, die Genauigkeit reicht auf ganze Grad.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Multipliziert statt dividiert.** Ist die Hypotenuse gesucht, steht sie im Nenner: $h=\\frac{5}{\\sin 30^\\circ}=10$, nicht $5\\cdot\\frac12=2{,}5$. Fehlerprobe: Die Hypotenuse ist die längste Seite.',
          '**Das falsche Verhältnis.** Hypotenuse und Ankathete gehören zu $\\cos$, nicht zu $\\sin$. Wer $\\sin$ nimmt, bekommt bei $60^\\circ$ den Wert der anderen Kathete.',
          '**Die Hypotenuse als Ergebnis.** Das Spiel bietet die gegebene Länge selbst als falsche Antwort an. Eine Kathete ist aber immer kürzer als die Hypotenuse.',
          '**Verdoppelt oder halbiert.** Bei $30^\\circ$ ist die Gegenkathete die **Hälfte** der Hypotenuse, nicht das Doppelte.',
          '**$\\sin^{-1}$ als Kehrwert.** $\\sin^{-1}(x)$ ist **nicht** $\\frac{1}{\\sin x}$. Es ist die Umkehrfunktion und liefert einen Winkel.',
          '**Den Ergänzungswinkel genommen.** Wer $\\cos^{-1}\\!\\left(\\frac35\\right)$ statt $\\sin^{-1}\\!\\left(\\frac35\\right)$ rechnet, erhält $53^\\circ$ statt $37^\\circ$, also $90^\\circ-\\alpha$.',
          '**Der Taschenrechner steht auf RAD.** Dann kommen bei Gradaufgaben falsche Werte heraus.',
        ] },

        { t: 'try', items: [
          '$\\alpha=30^\\circ$, Hypotenuse $18$. Gesucht: die Gegenkathete.',
          '$\\alpha=60^\\circ$, Ankathete $6$. Gesucht: die Hypotenuse.',
          'Gesucht: $\\alpha$ mit $\\cos\\alpha=\\frac12$ (im Dreieck).',
        ], solution: '9 · 12 · $60^\\circ$' },
      ],
      en: [
        { t: 'lead', text: 'If you know **one angle and one side**, you find any other side with one of the three ratios. If you know **two sides**, you find the angle with the **inverse function** $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$.' },

        { t: 'h', text: 'Choosing the right ratio' },
        { t: 'steps', items: [
          'Mark the angle $\\alpha$ and name the sides from its point of view: opposite, adjacent, hypotenuse.',
          'Mark the **given** side and the **wanted** side.',
          'Pick the ratio that contains exactly these two sides: opposite and hypotenuse → $\\sin$; adjacent and hypotenuse → $\\cos$; opposite and adjacent → $\\tan$.',
          'Substitute and solve for the unknown.',
        ] },

        { t: 'h', text: 'Finding a side' },
        { t: 'p', text: 'Example: $\\alpha=30^\\circ$, hypotenuse $12$. Find the opposite side $x$. Opposite and hypotenuse go with the sine.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'x', adjacent: '', hypotenuse: '12', angleText: '30°', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'Given: hypotenuse 12 and $30^\\circ$. Wanted: the opposite side $x$ (gold). Given: the hypotenuse (green).' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac{x}{12}\\;\\Rightarrow\\; x=12\\cdot\\sin 30^\\circ=12\\cdot\\frac12=6' },
        { t: 'p', text: 'If the wanted side is in the **denominator**, you divide. Example: $\\alpha=30^\\circ$, opposite side $5$, find the hypotenuse $h$:' },
        { t: 'math', tex: '\\sin 30^\\circ=\\frac{5}{h}\\;\\Rightarrow\\; h=\\frac{5}{\\sin 30^\\circ}=\\frac{5}{1/2}=10' },
        { t: 'p', text: 'At 45° the opposite and adjacent legs are equal, $\\tan 45^\\circ=1$. If the adjacent leg is 7, so is the opposite leg.' },
        { t: 'p', text: 'With a calculator you can do other angles too (set it to **DEG**, not RAD). Example: $\\alpha=40^\\circ$, adjacent side $8$, find the opposite side: $x=8\\cdot\\tan 40^\\circ\\approx 6.71$. That is a rounded value, not an exact one.' },
        { t: 'note', text: 'In the game the tasks are chosen so that the length is a whole number.' },

        { t: 'h', text: 'Finding an angle' },
        { t: 'p', text: 'From $\\sin\\alpha=\\frac35$ it follows that $\\alpha=\\sin^{-1}\\!\\left(\\frac35\\right)$, read “inverse sine of $\\frac35$” (also written arcsin). The inverse function turns the ratio back into the angle. There are also $\\cos^{-1}$ and $\\tan^{-1}$.' },
        { t: 'fig', id: 'rightTriangle', args: { opposite: '3', adjacent: '4', hypotenuse: '5', angleText: 'α', highlight: 'opposite', known: 'hypotenuse' },
          caption: 'In the 3-4-5 triangle, $\\sin\\alpha=\\frac35$ (gold over green) and $\\tan\\alpha=\\frac34$.' },
        { t: 'list', items: [
          'You know exact values from the table: $\\sin^{-1}\\!\\left(\\frac12\\right)=30^\\circ$, $\\sin^{-1}\\!\\left(\\frac{\\sqrt2}{2}\\right)=45^\\circ$, $\\cos^{-1}\\!\\left(\\frac{\\sqrt3}{2}\\right)=30^\\circ$, $\\tan^{-1}(1)=45^\\circ$.',
          'In the 3-4-5 triangle: $\\sin^{-1}\\!\\left(\\frac35\\right)\\approx 36.87^\\circ\\approx 37^\\circ$ and $\\cos^{-1}\\!\\left(\\frac35\\right)\\approx 53.13^\\circ\\approx 53^\\circ$. Also $\\tan^{-1}\\!\\left(\\frac34\\right)\\approx 37^\\circ$ and $\\tan^{-1}\\!\\left(\\frac43\\right)\\approx 53^\\circ$.',
          'The two acute angles add up to $90^\\circ$: $37^\\circ+53^\\circ=90^\\circ$ (rounded). Use that to check the second angle.',
        ] },
        { t: 'p', text: 'The game asks for the angle on the drawing pad; whole degrees are accurate enough.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Multiplying instead of dividing.** If the hypotenuse is wanted, it sits in the denominator: $h=\\frac{5}{\\sin 30^\\circ}=10$, not $5\\cdot\\frac12=2.5$. Quick check: the hypotenuse is the longest side.',
          '**The wrong ratio.** Hypotenuse and adjacent side go with $\\cos$, not $\\sin$. Using $\\sin$ at $60^\\circ$ gives you the other leg.',
          '**Giving the hypotenuse as the answer.** The game offers the given length itself as a wrong answer. A leg is always shorter than the hypotenuse.',
          '**Doubled or halved.** At $30^\\circ$ the opposite side is **half** the hypotenuse, not double.',
          '**$\\sin^{-1}$ as a reciprocal.** $\\sin^{-1}(x)$ is **not** $\\frac{1}{\\sin x}$. It is the inverse function and gives an angle.',
          '**Taking the complementary angle.** Using $\\cos^{-1}\\!\\left(\\frac35\\right)$ instead of $\\sin^{-1}\\!\\left(\\frac35\\right)$ gives $53^\\circ$ instead of $37^\\circ$, that is $90^\\circ-\\alpha$.',
          '**The calculator is in RAD mode.** Then degree problems give wrong values.',
        ] },

        { t: 'try', items: [
          '$\\alpha=30^\\circ$, hypotenuse $18$. Find the opposite side.',
          '$\\alpha=60^\\circ$, adjacent side $6$. Find the hypotenuse.',
          'Find $\\alpha$ with $\\cos\\alpha=\\frac12$ (in a triangle).',
        ], solution: '9 · 12 · $60^\\circ$' },
      ],
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    id: 'c3-bogenmass',
    keywords: {
      de: ['bogenmaß', 'bogenmass', 'radiant', 'rad', 'grad in bogenmaß', 'bogenmaß in grad', 'pi durch 3', 'pi halbe',
        'umrechnen grad radiant', 'gradmaß', 'bogenlänge', 'winkel in pi', 'taschenrechner rad deg', 'vollwinkel 2 pi'],
      en: ['radians', 'radian', 'degrees to radians', 'radians to degrees', 'pi over 3', 'pi over 2', 'arc length',
        'convert degrees', 'angle in pi', 'calculator rad deg', 'full turn 2 pi', 'angle measure'],
    },
    related: ['c3-einheitskreis', 'c3-winkel-erkennen', 'c3-spezielle-winkel'],
    body: {
      de: [
        { t: 'lead', text: 'Das **Bogenmaß** misst einen Winkel durch die Länge des Kreisbogens auf dem Einheitskreis. Ein halber Kreis ist $180^\\circ=\\pi$, ein ganzer Kreis $360^\\circ=2\\pi$.' },

        { t: 'h', text: 'Die Idee' },
        { t: 'p', text: 'Der Einheitskreis hat den Radius 1 und damit den Umfang $2\\pi$. Ein Winkel $\\alpha$ schneidet aus ihm einen Bogen heraus. Die **Länge dieses Bogens** ist das Bogenmaß von $\\alpha$ (die Einheit heißt Radiant, rad; sie wird meist weggelassen). Der halbe Kreis hat den Bogen $\\pi$, der Viertelkreis $\\frac{\\pi}{2}$.' },
        { t: 'fig', id: 'unitCircle', args: { deg: 60, cosText: '1/2', sinText: '√3/2', quadrants: false, arc: true },
          caption: 'Der Winkel $60^\\circ$ ist ein Sechstel des Vollwinkels. Der markierte Bogen auf dem Einheitskreis ist $\\frac{2\\pi}{6}=\\frac{\\pi}{3}$ lang.' },

        { t: 'h', text: 'Umrechnen' },
        { t: 'math', tex: '\\pi\\;\\widehat{=}\\;180^\\circ\\qquad \\alpha_{\\mathrm{rad}}=\\alpha_{\\mathrm{deg}}\\cdot\\frac{\\pi}{180}\\qquad \\alpha_{\\mathrm{deg}}=\\alpha_{\\mathrm{rad}}\\cdot\\frac{180}{\\pi}' },
        { t: 'p', text: 'In der Praxis: Kürze den Bruch $\\frac{\\text{Grad}}{180}$ und schreibe $\\pi$ dahinter. Beispiel: $135^\\circ\\to\\frac{135}{180}\\pi=\\frac34\\pi$. Zurück ersetzt du $\\pi$ durch $180^\\circ$: $\\frac{2\\pi}{3}=\\frac{2\\cdot180^\\circ}{3}=120^\\circ$.' },
        { t: 'table', head: ['Grad', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
          rows: [['Bogenmaß', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$']],
          caption: 'Diese Werte brauchst du immer wieder. Auch $15^\\circ=\\frac{\\pi}{12}$ kommt im Spiel vor.' },

        { t: 'h', text: 'Bogenlänge' },
        { t: 'p', text: 'Auf einem Kreis mit Radius $r$ ist der Bogen zum Winkel $\\alpha$ (im Bogenmaß) genau $b=r\\cdot\\alpha$ lang. Beispiel: $r=3$ und $\\alpha=\\frac{\\pi}{2}$ ergibt $b=\\frac{3\\pi}{2}$, ein Viertel des Umfangs $6\\pi$.' },

        { t: 'h', text: 'Vergleichen: Bogenmaß gegen Grad' },
        { t: 'p', text: 'Das Spiel fragt: Welcher Winkel ist größer, z. B. $\\frac{\\pi}{3}$ oder $50^\\circ$? Rechne **beide in dieselbe Einheit um**. Meist ist Grad am bequemsten: $\\frac{\\pi}{3}=60^\\circ$, also ist $\\frac{\\pi}{3}$ größer als $50^\\circ$.' },
        { t: 'list', items: [
          'Merke: $\\frac{\\pi}{2}=90^\\circ$, $\\frac{\\pi}{3}=60^\\circ$, $\\frac{\\pi}{4}=45^\\circ$, $\\frac{\\pi}{6}=30^\\circ$. Der Nenner sagt, wie oft der Winkel in $180^\\circ$ passt.',
          'Als Dezimalzahl ist $\\pi\\approx 3{,}14$ (gerundet) und $1\\text{ rad}\\approx 57{,}3^\\circ$ (gerundet). Nie die Zahl vor dem $\\pi$ mit den Grad-Zahlen vergleichen!',
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Nicht umgerechnet.** „$\\frac{\\pi}{2}$ ist kleiner als $80^\\circ$, denn $\\frac{\\pi}{2}\\approx 1{,}57$ ist kleiner als 80“: falsch. $\\frac{\\pi}{2}=90^\\circ$ ist größer als $80^\\circ$.',
          '**$\\pi$ als $360^\\circ$.** Es gilt $\\pi=180^\\circ$. Erst $2\\pi$ ist der Vollwinkel.',
          '**Falsch gekürzt.** $120^\\circ=\\frac{120}{180}\\pi=\\frac23\\pi$, nicht $\\frac{\\pi}{3}$. Kürze mit dem größten gemeinsamen Teiler 60.',
          '**Zähler und Nenner vertauscht.** $\\frac{3\\pi}{2}=270^\\circ$, nicht $\\frac{2\\pi}{3}=120^\\circ$.',
          '**Der Taschenrechner steht auf DEG oder RAD, aber nicht passend zur Aufgabe.** $\\sin(\\pi)$ ergibt 0 nur im Modus RAD.',
        ] },

        { t: 'try', items: [
          '$150^\\circ$ im Bogenmaß',
          '$\\frac{3\\pi}{4}$ in Grad',
          'Was ist größer: $\\frac{2\\pi}{3}$ oder $100^\\circ$?',
        ], solution: '$\\frac{5\\pi}{6}$ · $135^\\circ$ · $\\frac{2\\pi}{3}$ (das sind $120^\\circ$)' },
      ],
      en: [
        { t: 'lead', text: '**Radians** measure an angle by the length of the arc it cuts from the unit circle. Half a circle is $180^\\circ=\\pi$, a full circle $360^\\circ=2\\pi$.' },

        { t: 'h', text: 'The idea' },
        { t: 'p', text: 'The unit circle has radius 1, so its circumference is $2\\pi$. An angle $\\alpha$ cuts an arc out of it. The **length of that arc** is the radian measure of $\\alpha$ (the unit is the radian, rad; it is usually left out). A half circle has arc $\\pi$, a quarter circle $\\frac{\\pi}{2}$.' },
        { t: 'fig', id: 'unitCircle', args: { deg: 60, cosText: '1/2', sinText: '√3/2', quadrants: false, arc: true },
          caption: 'The angle $60^\\circ$ is one sixth of a full turn. The marked arc on the unit circle has length $\\frac{2\\pi}{6}=\\frac{\\pi}{3}$.' },

        { t: 'h', text: 'Converting' },
        { t: 'math', tex: '\\pi\\;\\widehat{=}\\;180^\\circ\\qquad \\alpha_{\\mathrm{rad}}=\\alpha_{\\mathrm{deg}}\\cdot\\frac{\\pi}{180}\\qquad \\alpha_{\\mathrm{deg}}=\\alpha_{\\mathrm{rad}}\\cdot\\frac{180}{\\pi}' },
        { t: 'p', text: 'In practice: reduce the fraction $\\frac{\\text{degrees}}{180}$ and put $\\pi$ after it. Example: $135^\\circ\\to\\frac{135}{180}\\pi=\\frac34\\pi$. To go back, replace $\\pi$ by $180^\\circ$: $\\frac{2\\pi}{3}=\\frac{2\\cdot180^\\circ}{3}=120^\\circ$.' },
        { t: 'table', head: ['Degrees', '$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$', '$270^\\circ$', '$360^\\circ$'],
          rows: [['Radians', '$\\frac{\\pi}{6}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{2}$', '$\\frac{2\\pi}{3}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{6}$', '$\\pi$', '$\\frac{3\\pi}{2}$', '$2\\pi$']],
          caption: 'You need these values again and again. $15^\\circ=\\frac{\\pi}{12}$ also appears in the game.' },

        { t: 'h', text: 'Arc length' },
        { t: 'p', text: 'On a circle of radius $r$ the arc for an angle $\\alpha$ (in radians) has length exactly $b=r\\cdot\\alpha$. Example: $r=3$ and $\\alpha=\\frac{\\pi}{2}$ give $b=\\frac{3\\pi}{2}$, a quarter of the circumference $6\\pi$.' },

        { t: 'h', text: 'Comparing: radians against degrees' },
        { t: 'p', text: 'The game asks: which angle is bigger, e.g. $\\frac{\\pi}{3}$ or $50^\\circ$? **Convert both to the same unit.** Degrees are usually easiest: $\\frac{\\pi}{3}=60^\\circ$, so $\\frac{\\pi}{3}$ is bigger than $50^\\circ$.' },
        { t: 'list', items: [
          'Learn: $\\frac{\\pi}{2}=90^\\circ$, $\\frac{\\pi}{3}=60^\\circ$, $\\frac{\\pi}{4}=45^\\circ$, $\\frac{\\pi}{6}=30^\\circ$. The denominator says how often the angle fits into $180^\\circ$.',
          'As decimals, $\\pi\\approx 3.14$ (rounded) and $1\\text{ rad}\\approx 57.3^\\circ$ (rounded). Never compare the number in front of $\\pi$ with a number of degrees!',
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Not converting.** “$\\frac{\\pi}{2}$ is smaller than $80^\\circ$, because $\\frac{\\pi}{2}\\approx 1.57$ is smaller than 80”: wrong. $\\frac{\\pi}{2}=90^\\circ$ is bigger than $80^\\circ$.',
          '**$\\pi$ as $360^\\circ$.** It is $\\pi=180^\\circ$. Only $2\\pi$ is the full turn.',
          '**Reducing wrongly.** $120^\\circ=\\frac{120}{180}\\pi=\\frac23\\pi$, not $\\frac{\\pi}{3}$. Reduce by the greatest common divisor 60.',
          '**Numerator and denominator swapped.** $\\frac{3\\pi}{2}=270^\\circ$, not $\\frac{2\\pi}{3}=120^\\circ$.',
          '**Calculator in the wrong mode.** $\\sin(\\pi)$ gives 0 only in RAD mode.',
        ] },

        { t: 'try', items: [
          '$150^\\circ$ in radians',
          '$\\frac{3\\pi}{4}$ in degrees',
          'Which is bigger: $\\frac{2\\pi}{3}$ or $100^\\circ$?',
        ], solution: '$\\frac{5\\pi}{6}$ · $135^\\circ$ · $\\frac{2\\pi}{3}$ (that is $120^\\circ$)' },
      ],
    },
  },

  // ---------------------------------------------------------------------------------------------
  {
    id: 'c3-einheitskreis',
    keywords: {
      de: ['einheitskreis', 'quadrant', 'quadranten', 'vorzeichen sinus', 'vorzeichen kosinus', 'bezugswinkel', 'referenzwinkel',
        'winkel über 90 grad', 'sin 150', 'cos 120', 'sin 210', 'stumpfe winkel', 'sinus negativ', 'winkel finden', 'sin cos am kreis'],
      en: ['unit circle', 'quadrant', 'quadrants', 'sign of sine', 'sign of cosine', 'reference angle', 'angles over 90 degrees',
        'sin 150', 'cos 120', 'obtuse angle trig', 'negative sine', 'find the angle', 'trig circle', 'all students take calculus'],
    },
    related: ['c3-spezielle-winkel', 'c3-bogenmass', 'c3-sin-cos-tan'],
    body: {
      de: [
        { t: 'lead', text: 'Am **Einheitskreis** (Radius 1) ist der Punkt zum Winkel $\\alpha$ genau $P(\\cos\\alpha\\,|\\,\\sin\\alpha)$. So haben Sinus und Kosinus auch für Winkel über $90^\\circ$ einen Sinn, und die Vorzeichen lesen sich am Quadranten ab.' },

        { t: 'h', text: 'Warum der Punkt (cos α | sin α) ist' },
        { t: 'p', text: 'Zeichne vom Mittelpunkt zum Punkt $P$ auf dem Kreis. Das ist die Hypotenuse mit der Länge 1. Das Lot von $P$ auf die waagerechte Achse bildet ein rechtwinkliges Dreieck: Die Ankathete ist $\\cos\\alpha$ lang, die Gegenkathete $\\sin\\alpha$, denn bei Hypotenuse 1 ist $\\sin\\alpha=\\frac{\\text{Gegenk.}}{1}$. Daraus folgt auch $\\sin^2\\alpha+\\cos^2\\alpha=1$ (Pythagoras).' },
        { t: 'fig', id: 'unitCircle', args: { deg: 150, cosText: '−√3/2', sinText: '1/2', quadrants: true, ref: true },
          caption: 'Bei $150^\\circ$ liegt der Punkt im II. Quadranten: Kosinus (waagerecht) negativ, Sinus (senkrecht) positiv. Der grüne Bogen $\\beta=180^\\circ-150^\\circ=30^\\circ$ ist der Bezugswinkel.' },

        { t: 'h', text: 'Die vier Quadranten und die Vorzeichen' },
        { t: 'p', text: 'Die Quadranten zählst du **gegen den Uhrzeigersinn** ab dem rechten oberen Feld. Winkel auf den Achsen ($0^\\circ$, $90^\\circ$, $180^\\circ$, $270^\\circ$) gehören zu keinem Quadranten.' },
        { t: 'table', head: ['Quadrant', 'Winkel', '$\\sin$', '$\\cos$'],
          rows: [
            ['I', '$0^\\circ$ bis $90^\\circ$', '$+$', '$+$'],
            ['II', '$90^\\circ$ bis $180^\\circ$', '$+$', '$-$'],
            ['III', '$180^\\circ$ bis $270^\\circ$', '$-$', '$-$'],
            ['IV', '$270^\\circ$ bis $360^\\circ$', '$-$', '$+$'],
          ],
          caption: 'Der Sinus ist die Höhe des Punktes: oberhalb der Achse positiv. Der Kosinus ist die waagerechte Lage: rechts der senkrechten Achse positiv.' },

        { t: 'h', text: 'Der Bezugswinkel' },
        { t: 'p', text: 'Der **Bezugswinkel** $\\beta$ ist der spitze Winkel zwischen dem Strahl und der waagerechten Achse. Die Zahlenwerte von $\\sin$ und $\\cos$ sind die von $\\beta$, nur das Vorzeichen kommt vom Quadranten.' },
        { t: 'table', head: ['Quadrant', 'Bezugswinkel $\\beta$'],
          rows: [['I', '$\\beta=\\alpha$'], ['II', '$\\beta=180^\\circ-\\alpha$'], ['III', '$\\beta=\\alpha-180^\\circ$'], ['IV', '$\\beta=360^\\circ-\\alpha$']],
          caption: 'So findest du den Bezugswinkel. Umgekehrt: $\\alpha=180^\\circ-\\beta$ in II, $180^\\circ+\\beta$ in III und $360^\\circ-\\beta$ in IV.' },
        { t: 'p', text: 'Beispiel: $\\sin 210^\\circ$. Der Winkel liegt im III. Quadranten, der Bezugswinkel ist $210^\\circ-180^\\circ=30^\\circ$. Der Betrag ist $\\sin 30^\\circ=\\frac12$, der Sinus ist im III. Quadranten negativ: $\\sin 210^\\circ=-\\frac12$.' },
        { t: 'fig', id: 'unitCircle', args: { deg: 225, cosText: '−√2/2', sinText: '−√2/2', quadrants: true, ref: true },
          caption: 'Bei $225^\\circ$ (III. Quadrant) ist der Bezugswinkel (grün) $225^\\circ-180^\\circ=45^\\circ$, beide Koordinaten sind negativ.' },

        { t: 'h', text: 'Alle exakten Werte rundherum' },
        { t: 'table', head: ['$\\alpha$', '$\\sin\\alpha$', '$\\cos\\alpha$', '$\\alpha$', '$\\sin\\alpha$', '$\\cos\\alpha$'],
          rows: [
            ['$30^\\circ$', '$\\frac12$', '$\\frac{\\sqrt3}{2}$', '$210^\\circ$', '$-\\frac12$', '$-\\frac{\\sqrt3}{2}$'],
            ['$45^\\circ$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt2}{2}$', '$225^\\circ$', '$-\\frac{\\sqrt2}{2}$', '$-\\frac{\\sqrt2}{2}$'],
            ['$60^\\circ$', '$\\frac{\\sqrt3}{2}$', '$\\frac12$', '$240^\\circ$', '$-\\frac{\\sqrt3}{2}$', '$-\\frac12$'],
            ['$120^\\circ$', '$\\frac{\\sqrt3}{2}$', '$-\\frac12$', '$300^\\circ$', '$-\\frac{\\sqrt3}{2}$', '$\\frac12$'],
            ['$135^\\circ$', '$\\frac{\\sqrt2}{2}$', '$-\\frac{\\sqrt2}{2}$', '$315^\\circ$', '$-\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt2}{2}$'],
            ['$150^\\circ$', '$\\frac12$', '$-\\frac{\\sqrt3}{2}$', '$330^\\circ$', '$-\\frac12$', '$\\frac{\\sqrt3}{2}$'],
          ],
          caption: 'Alle Werte sind aus der Tabelle für $30^\\circ$, $45^\\circ$, $60^\\circ$ plus Vorzeichen entstanden.' },
        { t: 'p', text: 'Auf den Achsen: $\\sin 0^\\circ=0$, $\\cos 0^\\circ=1$; $\\sin 90^\\circ=1$, $\\cos 90^\\circ=0$; $\\sin 180^\\circ=0$, $\\cos 180^\\circ=-1$; $\\sin 270^\\circ=-1$, $\\cos 270^\\circ=0$.' },

        { t: 'h', text: 'Den Winkel zu einem gegebenen Wert finden' },
        { t: 'p', text: 'Gesucht ist der Winkel mit $\\sin\\alpha=-\\frac{\\sqrt3}{2}$ im IV. Quadranten.' },
        { t: 'steps', items: [
          'Betrag ohne Vorzeichen: $\\frac{\\sqrt3}{2}$ gehört zum Bezugswinkel $\\beta=60^\\circ$.',
          'Im IV. Quadranten ist $\\alpha=360^\\circ-\\beta=300^\\circ$.',
          'Probe: $300^\\circ$ liegt im IV. Quadranten, dort ist der Sinus negativ. Es passt.',
        ] },
        { t: 'p', text: 'Zu jedem Winkel gehört derselbe Punkt nach einer vollen Drehung: $300^\\circ$ und $-60^\\circ$ liefern dieselben Werte (Unterschied $360^\\circ$). Im Spiel zählt jede dieser Schreibweisen, wenn der Strahl derselbe ist.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Falsches Vorzeichen.** Typisch: $\\cos 120^\\circ=+\\frac12$ (richtig: $-\\frac12$) oder $\\sin 240^\\circ=+\\frac{\\sqrt3}{2}$ (richtig: negativ). Merke: Sinus = Höhe, Kosinus = waagerechte Lage.',
          '**Falscher Bezugswinkel.** $\\sin 210^\\circ$ mit $210^\\circ-90^\\circ=120^\\circ$ gerechnet, statt mit $210^\\circ-180^\\circ=30^\\circ$. Im III. Quadranten ziehst du **$180^\\circ$** ab.',
          '**Bezugswinkel größer als $90^\\circ$.** Der Bezugswinkel ist immer spitz. Kommt etwas Größeres heraus, hast du falsch gerechnet.',
          '**Sinus und Kosinus vertauscht.** Beim Kosinus zählt die waagerechte, beim Sinus die senkrechte Koordinate. Bei $150^\\circ$: $\\sin=\\frac12$, $\\cos=-\\frac{\\sqrt3}{2}$.',
          '**Nur den Winkel des I. Quadranten genannt.** Gesucht ist der Winkel im verlangten Quadranten: $\\sin\\alpha=\\frac12$ im II. Quadranten ist $150^\\circ$, nicht $30^\\circ$.',
          '**Quadranten falsch gezählt.** Sie werden gegen den Uhrzeigersinn gezählt, I ist rechts oben. $200^\\circ$ liegt im III., nicht im IV. Quadranten.',
        ] },

        { t: 'try', items: [
          'In welchem Quadranten liegt $200^\\circ$?',
          '$\\cos 120^\\circ$',
          'Der Winkel mit $\\sin\\alpha=-\\frac{\\sqrt3}{2}$ im IV. Quadranten',
        ], solution: 'III · $-\\frac12$ · $300^\\circ$' },
      ],
      en: [
        { t: 'lead', text: 'On the **unit circle** (radius 1) the point for the angle $\\alpha$ is exactly $P(\\cos\\alpha\\,|\\,\\sin\\alpha)$. So sine and cosine make sense for angles over $90^\\circ$ too, and you read the signs from the quadrant.' },

        { t: 'h', text: 'Why the point is (cos α | sin α)' },
        { t: 'p', text: 'Draw from the center to the point $P$ on the circle. That is the hypotenuse, with length 1. Dropping a perpendicular from $P$ to the horizontal axis makes a right triangle: the adjacent side has length $\\cos\\alpha$, the opposite side $\\sin\\alpha$, because with hypotenuse 1 we get $\\sin\\alpha=\\frac{\\text{opposite}}{1}$. This also gives $\\sin^2\\alpha+\\cos^2\\alpha=1$ (Pythagoras).' },
        { t: 'fig', id: 'unitCircle', args: { deg: 150, cosText: '−√3/2', sinText: '1/2', quadrants: true, ref: true },
          caption: 'At $150^\\circ$ the point is in quadrant II: cosine (horizontal) negative, sine (vertical) positive. The green arc $\\beta=180^\\circ-150^\\circ=30^\\circ$ is the reference angle.' },

        { t: 'h', text: 'The four quadrants and the signs' },
        { t: 'p', text: 'Count the quadrants **counterclockwise**, starting at the upper right. Angles on the axes ($0^\\circ$, $90^\\circ$, $180^\\circ$, $270^\\circ$) belong to no quadrant.' },
        { t: 'table', head: ['Quadrant', 'Angles', '$\\sin$', '$\\cos$'],
          rows: [
            ['I', '$0^\\circ$ to $90^\\circ$', '$+$', '$+$'],
            ['II', '$90^\\circ$ to $180^\\circ$', '$+$', '$-$'],
            ['III', '$180^\\circ$ to $270^\\circ$', '$-$', '$-$'],
            ['IV', '$270^\\circ$ to $360^\\circ$', '$-$', '$+$'],
          ],
          caption: 'The sine is the height of the point: positive above the axis. The cosine is the horizontal position: positive to the right of the vertical axis.' },

        { t: 'h', text: 'The reference angle' },
        { t: 'p', text: 'The **reference angle** $\\beta$ is the acute angle between the ray and the horizontal axis. The numbers for $\\sin$ and $\\cos$ are those of $\\beta$; only the sign comes from the quadrant.' },
        { t: 'table', head: ['Quadrant', 'Reference angle $\\beta$'],
          rows: [['I', '$\\beta=\\alpha$'], ['II', '$\\beta=180^\\circ-\\alpha$'], ['III', '$\\beta=\\alpha-180^\\circ$'], ['IV', '$\\beta=360^\\circ-\\alpha$']],
          caption: 'How to find the reference angle. Backwards: $\\alpha=180^\\circ-\\beta$ in II, $180^\\circ+\\beta$ in III and $360^\\circ-\\beta$ in IV.' },
        { t: 'p', text: 'Example: $\\sin 210^\\circ$. The angle is in quadrant III, the reference angle is $210^\\circ-180^\\circ=30^\\circ$. The size is $\\sin 30^\\circ=\\frac12$, and the sine is negative in quadrant III: $\\sin 210^\\circ=-\\frac12$.' },
        { t: 'fig', id: 'unitCircle', args: { deg: 225, cosText: '−√2/2', sinText: '−√2/2', quadrants: true, ref: true },
          caption: 'At $225^\\circ$ (quadrant III) the reference angle (green) is $225^\\circ-180^\\circ=45^\\circ$, and both coordinates are negative.' },

        { t: 'h', text: 'All the exact values all the way round' },
        { t: 'table', head: ['$\\alpha$', '$\\sin\\alpha$', '$\\cos\\alpha$', '$\\alpha$', '$\\sin\\alpha$', '$\\cos\\alpha$'],
          rows: [
            ['$30^\\circ$', '$\\frac12$', '$\\frac{\\sqrt3}{2}$', '$210^\\circ$', '$-\\frac12$', '$-\\frac{\\sqrt3}{2}$'],
            ['$45^\\circ$', '$\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt2}{2}$', '$225^\\circ$', '$-\\frac{\\sqrt2}{2}$', '$-\\frac{\\sqrt2}{2}$'],
            ['$60^\\circ$', '$\\frac{\\sqrt3}{2}$', '$\\frac12$', '$240^\\circ$', '$-\\frac{\\sqrt3}{2}$', '$-\\frac12$'],
            ['$120^\\circ$', '$\\frac{\\sqrt3}{2}$', '$-\\frac12$', '$300^\\circ$', '$-\\frac{\\sqrt3}{2}$', '$\\frac12$'],
            ['$135^\\circ$', '$\\frac{\\sqrt2}{2}$', '$-\\frac{\\sqrt2}{2}$', '$315^\\circ$', '$-\\frac{\\sqrt2}{2}$', '$\\frac{\\sqrt2}{2}$'],
            ['$150^\\circ$', '$\\frac12$', '$-\\frac{\\sqrt3}{2}$', '$330^\\circ$', '$-\\frac12$', '$\\frac{\\sqrt3}{2}$'],
          ],
          caption: 'Every value comes from the table for $30^\\circ$, $45^\\circ$, $60^\\circ$ plus a sign.' },
        { t: 'p', text: 'On the axes: $\\sin 0^\\circ=0$, $\\cos 0^\\circ=1$; $\\sin 90^\\circ=1$, $\\cos 90^\\circ=0$; $\\sin 180^\\circ=0$, $\\cos 180^\\circ=-1$; $\\sin 270^\\circ=-1$, $\\cos 270^\\circ=0$.' },

        { t: 'h', text: 'Finding the angle for a given value' },
        { t: 'p', text: 'Find the angle with $\\sin\\alpha=-\\frac{\\sqrt3}{2}$ in quadrant IV.' },
        { t: 'steps', items: [
          'The size without the sign: $\\frac{\\sqrt3}{2}$ belongs to the reference angle $\\beta=60^\\circ$.',
          'In quadrant IV, $\\alpha=360^\\circ-\\beta=300^\\circ$.',
          'Check: $300^\\circ$ is in quadrant IV, where the sine is negative. It fits.',
        ] },
        { t: 'p', text: 'After a full turn you reach the same point: $300^\\circ$ and $-60^\\circ$ give the same values (they differ by $360^\\circ$). In the game any of these counts when the ray is the same.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Wrong sign.** Typical: $\\cos 120^\\circ=+\\frac12$ (correct: $-\\frac12$) or $\\sin 240^\\circ=+\\frac{\\sqrt3}{2}$ (correct: negative). Remember: sine = height, cosine = horizontal position.',
          '**Wrong reference angle.** Working out $\\sin 210^\\circ$ with $210^\\circ-90^\\circ=120^\\circ$ instead of $210^\\circ-180^\\circ=30^\\circ$. In quadrant III you subtract **$180^\\circ$**.',
          '**A reference angle over $90^\\circ$.** The reference angle is always acute. If you get something bigger, you made a slip.',
          '**Sine and cosine swapped.** Cosine is the horizontal, sine the vertical coordinate. At $150^\\circ$: $\\sin=\\frac12$, $\\cos=-\\frac{\\sqrt3}{2}$.',
          '**Giving only the quadrant I angle.** You need the angle in the quadrant asked for: $\\sin\\alpha=\\frac12$ in quadrant II is $150^\\circ$, not $30^\\circ$.',
          '**Miscounting the quadrants.** They run counterclockwise, I is upper right. $200^\\circ$ is in III, not IV.',
        ] },

        { t: 'try', items: [
          'Which quadrant contains $200^\\circ$?',
          '$\\cos 120^\\circ$',
          'The angle with $\\sin\\alpha=-\\frac{\\sqrt3}{2}$ in quadrant IV',
        ], solution: 'III · $-\\frac12$ · $300^\\circ$' },
      ],
    },
  },
];
