// Content of entries CONTENT_D: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_D = [
  // ------------------------------------------------------------------------------------------------
  {
    id: 'c2-potenzen',
    keywords: {
      de: ['potenz', 'hoch', 'hoch zwei', 'hoch drei', 'basis', 'exponent', 'quadrat', 'quadratzahl', 'kubikzahl',
        'zweierpotenzen', 'zehnerpotenzen', 'hoch null', 'minus hoch', 'negative basis', 'potenzieren', 'hochzahl'],
      en: ['power', 'exponent', 'base', 'squared', 'cubed', 'square number', 'cube number', 'powers of two',
        'powers of ten', 'to the power of', 'raise to a power', 'zero exponent', 'negative base'],
    },
    related: ['c2-wurzeln', 'c2-potenzgesetze', 'c2-potenz-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Eine **Potenz** $a^n$ ist die Kurzschreibweise für ein Produkt aus $n$ gleichen Faktoren $a$. $a$ heißt **Basis**, $n$ heißt **Exponent** (Hochzahl).' },

        { t: 'h', text: '1. Was eine Potenz bedeutet' },
        { t: 'math', tex: '2^5=\\underbrace{2\\cdot 2\\cdot 2\\cdot 2\\cdot 2}_{5\\text{ Faktoren}}=32' },
        { t: 'p', text: 'Der Exponent sagt, **wie oft die Basis als Faktor dasteht**. Er sagt nicht, womit die Basis multipliziert wird. Deshalb ist $2^5$ nicht $2\\cdot5$.' },
        { t: 'p', text: 'Hoch 2 heißt auch „Quadrat“, hoch 3 „Kubik“. Ein Quadrat siehst du: $4^2$ sind 4 Reihen mit je 4 Punkten.' },
        { t: 'fig', id: 'squares', args: { n: 4, markL: true },
          caption: '$4^2=4\\cdot4=16$ Punkte. Von $3^2=9$ auf $4^2=16$ kommen die 7 markierten Punkte dazu.' },
        { t: 'fig', id: 'cube', args: { n: 3 },
          caption: '$3^3=3\\cdot3\\cdot3=27$ kleine Würfel: 3 Schichten mit je 3 mal 3.' },

        { t: 'h', text: '2. Werte, die du kennen solltest' },
        { t: 'table', head: ['Exponent', 'Basis 2', 'Basis 3', 'Basis 5', 'Basis 10'], rows: [
          ['1', '2', '3', '5', '10'],
          ['2', '4', '9', '25', '100'],
          ['3', '8', '27', '125', '1000'],
          ['4', '16', '81', '625', '10 000'],
          ['5', '32', '243', '3125', '100 000'],
        ], caption: 'Potenzen von 2, 3, 5 und 10.' },
        { t: 'list', items: [
          'Weiter mit der Zwei: $2^6=64$, $2^7=128$, $2^8=256$, $2^9=512$, $2^{10}=1024$.',
          'Quadratzahlen: $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$.',
          'Kubikzahlen: $2^3=8$, $3^3=27$, $4^3=64$, $5^3=125$, $6^3=216$.',
          'Zehnerpotenzen: $10^n$ ist eine 1 mit $n$ Nullen.',
        ] },
        { t: 'p', text: '**Trick für Zweierpotenzen:** Jeder Schritt im Exponenten verdoppelt. Wenn du $2^7$ brauchst und $2^5=32$ kennst, rechne $32\\cdot2\\cdot2=128$.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 6 },
          caption: 'Links stehen die Potenzen von 2, rechts ihre Werte: Jeder Balken ist doppelt so lang wie der darüber.' },
        { t: 'p', text: '**Rückwärts:** Bei $2^{\\,?}=64$ zählst du die Verdopplungen: 2, 4, 8, 16, 32, 64. Das sind 6 Schritte, also $2^6$.' },

        { t: 'h', text: '3. Negative Basis und das Vorzeichen' },
        { t: 'p', text: 'Bei einer **negativen Basis** in Klammern entscheidet der Exponent über das Vorzeichen: Jeder Faktor $-1$ dreht das Vorzeichen um.' },
        { t: 'table', head: ['Potenz', 'Rechnung', 'Ergebnis'], rows: [
          ['$(-2)^1$', '$-2$', '$-2$'],
          ['$(-2)^2$', '$(-2)\\cdot(-2)$', '$4$'],
          ['$(-2)^3$', '$4\\cdot(-2)$', '$-8$'],
          ['$(-2)^4$', '$-8\\cdot(-2)$', '$16$'],
        ], caption: 'Gerader Exponent: das Ergebnis ist positiv. Ungerader Exponent: es bleibt negativ.' },
        { t: 'p', text: '**Klammern sind wichtig:** $(-3)^2=(-3)\\cdot(-3)=9$, aber $-3^2=-(3\\cdot3)=-9$. Ohne Klammer gehört der Exponent nur zur 3, das Minus kommt zuletzt.' },
        { t: 'math', tex: '(-5)^3=-125\\qquad(-6)^4=1296\\qquad -2^4=-16' },

        { t: 'h', text: '4. Die Sonderfälle $a^1$ und $a^0$' },
        { t: 'p', text: '$a^1=a$: ein einziger Faktor. Und $a^0=1$ für jede Basis $a\\neq0$. Das sieht seltsam aus, ist aber festgelegt, damit das Muster weitergeht. Bei jedem Schritt nach unten teilst du durch die Basis:' },
        { t: 'math', tex: '2^4=16,\\quad 2^3=8,\\quad 2^2=4,\\quad 2^1=2,\\quad 2^0=1' },
        { t: 'p', text: 'Das gilt für jede Basis: $7^0=1$, $12^0=1$ und auch $(-7)^0=1$. Beachte: $7^0$ ist **nicht** 0 und **nicht** 7.' },

        { t: 'h', text: '5. Potenzen in Rechnungen' },
        { t: 'p', text: 'Zuerst die Potenzen, dann Punkt, dann Strich. Rechne jede Potenz einzeln aus.' },
        { t: 'math', tex: '3^2+2^4=9+16=25\\qquad 4^2-2^3=16-8=8\\qquad 2^5\\cdot3^2=32\\cdot9=288' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Hochzahl als Malzahl:** $7^2=14$ oder $4^3=12$. Richtig: $7^2=7\\cdot7=49$ und $4^3=4\\cdot4\\cdot4=64$.',
          '**Basis und Exponent vertauscht:** $2^5=5^2=25$. Richtig ist $2^5=32$. Die Basis ist die Zahl, die vervielfacht wird.',
          '**Basis mal Exponent:** $3^4=12$. Richtig: $81$.',
          '**Ein Faktor zu viel oder zu wenig:** $2^5=16$ ($2^4$) oder $2^5=64$ ($2^6$). Zähle die Faktoren, nicht die Rechenschritte: $n$ Faktoren sind nur $n-1$ Malzeichen.',
          '**Falsche Nachbarzahl:** $5^2=36$ ($6^2$) oder $5^2=16$ ($4^2$). Auch $n^2+n$ (also $5^2=30$) ist falsch. Quadrat und Kubik nicht verwechseln: $5^2=25$, $5^3=125$.',
          '**Eine Basis zu viel addiert oder abgezogen:** $2^5=30$ oder $34$. Rechne die Potenz zu Ende, ohne etwas dazuzugeben.',
          '**Vorzeichenfehler:** $(-3)^2=-9$ oder $(-2)^3=8$. Gerader Exponent ergibt plus, ungerader ergibt minus. Dazu gehört: $-3^2$ ist $-9$, aber $(-3)^2$ ist $9$.',
          '**$a^0=0$ oder $a^0=a$ oder $a^0=-1$:** alles falsch, es ist $1$. Genauso ist $a^1=a$, nicht $0$ und nicht $a^2$. Und $(-n)^0=1$, nicht $-1$.',
          '**Rechenzeichen verwechselt:** In $3^2+2^4$ rechnest du $9+16=25$, nicht $9\\cdot16$. Bei $4^2-2^3$ ist das Ergebnis $16-8=8$, nicht $16+8$ und nicht $2^3-4^2$.',
          '**In Summen:** $a^0+a^1$ ist $1+a$, nicht $a$ und nicht 2. In $5^2+2^3$ rechnest du $25+8=33$, nicht $10+6=16$ (das wäre $2\\cdot5+2\\cdot3$).',
        ] },

        { t: 'try', items: ['$13^2$', '$(-2)^5$', '$4^2-2^3$'], solution: '169 · −32 · 8' },
      ],
      en: [
        { t: 'lead', text: 'A **power** $a^n$ is shorthand for a product of $n$ equal factors $a$. $a$ is the **base**, $n$ is the **exponent**.' },

        { t: 'h', text: '1. What a power means' },
        { t: 'math', tex: '2^5=\\underbrace{2\\cdot 2\\cdot 2\\cdot 2\\cdot 2}_{5\\text{ factors}}=32' },
        { t: 'p', text: 'The exponent tells you **how many times the base appears as a factor**. It does not tell you what to multiply the base by. So $2^5$ is not $2\\cdot5$.' },
        { t: 'p', text: 'Power 2 is also called “squared”, power 3 “cubed”. You can see a square: $4^2$ is 4 rows of 4 dots.' },
        { t: 'fig', id: 'squares', args: { n: 4, markL: true },
          caption: '$4^2=4\\cdot4=16$ dots. Going from $3^2=9$ to $4^2=16$ adds the 7 marked dots.' },
        { t: 'fig', id: 'cube', args: { n: 3 },
          caption: '$3^3=3\\cdot3\\cdot3=27$ small cubes: 3 layers of 3 by 3.' },

        { t: 'h', text: '2. Values worth knowing' },
        { t: 'table', head: ['Exponent', 'Base 2', 'Base 3', 'Base 5', 'Base 10'], rows: [
          ['1', '2', '3', '5', '10'],
          ['2', '4', '9', '25', '100'],
          ['3', '8', '27', '125', '1000'],
          ['4', '16', '81', '625', '10,000'],
          ['5', '32', '243', '3125', '100,000'],
        ], caption: 'Powers of 2, 3, 5 and 10.' },
        { t: 'list', items: [
          'More powers of two: $2^6=64$, $2^7=128$, $2^8=256$, $2^9=512$, $2^{10}=1024$.',
          'Square numbers: $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$.',
          'Cube numbers: $2^3=8$, $3^3=27$, $4^3=64$, $5^3=125$, $6^3=216$.',
          'Powers of ten: $10^n$ is a 1 followed by $n$ zeros.',
        ] },
        { t: 'p', text: '**Trick for powers of two:** every step up in the exponent doubles the value. If you need $2^7$ and know $2^5=32$, compute $32\\cdot2\\cdot2=128$.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 6 },
          caption: 'Powers of 2 on the left, their values on the right: each bar is twice as long as the one above.' },
        { t: 'p', text: '**Backwards:** for $2^{\\,?}=64$ count the doublings: 2, 4, 8, 16, 32, 64. That is 6 steps, so $2^6$.' },

        { t: 'h', text: '3. A negative base and the sign' },
        { t: 'p', text: 'With a **negative base in brackets**, the exponent decides the sign: every factor $-1$ flips it.' },
        { t: 'table', head: ['Power', 'Working', 'Result'], rows: [
          ['$(-2)^1$', '$-2$', '$-2$'],
          ['$(-2)^2$', '$(-2)\\cdot(-2)$', '$4$'],
          ['$(-2)^3$', '$4\\cdot(-2)$', '$-8$'],
          ['$(-2)^4$', '$-8\\cdot(-2)$', '$16$'],
        ], caption: 'Even exponent: the result is positive. Odd exponent: it stays negative.' },
        { t: 'p', text: '**Brackets matter:** $(-3)^2=(-3)\\cdot(-3)=9$, but $-3^2=-(3\\cdot3)=-9$. Without brackets the exponent belongs to the 3 alone, and the minus comes last.' },
        { t: 'math', tex: '(-5)^3=-125\\qquad(-6)^4=1296\\qquad -2^4=-16' },

        { t: 'h', text: '4. The special cases $a^1$ and $a^0$' },
        { t: 'p', text: '$a^1=a$: just one factor. And $a^0=1$ for every base $a\\neq0$. That looks odd, but it is defined so that the pattern keeps going. Each step down divides by the base:' },
        { t: 'math', tex: '2^4=16,\\quad 2^3=8,\\quad 2^2=4,\\quad 2^1=2,\\quad 2^0=1' },
        { t: 'p', text: 'This holds for every base: $7^0=1$, $12^0=1$ and also $(-7)^0=1$. Note that $7^0$ is **not** 0 and **not** 7.' },

        { t: 'h', text: '5. Powers inside calculations' },
        { t: 'p', text: 'Powers first, then multiplication and division, then addition and subtraction. Work out each power on its own.' },
        { t: 'math', tex: '3^2+2^4=9+16=25\\qquad 4^2-2^3=16-8=8\\qquad 2^5\\cdot3^2=32\\cdot9=288' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Exponent used as a multiplier:** $7^2=14$ or $4^3=12$. Correct: $7^2=7\\cdot7=49$ and $4^3=4\\cdot4\\cdot4=64$.',
          '**Base and exponent swapped:** $2^5=5^2=25$. The right value is $2^5=32$. The base is the number that gets multiplied.',
          '**Base times exponent:** $3^4=12$. Correct: $81$.',
          '**One factor too many or too few:** $2^5=16$ (that is $2^4$) or $2^5=64$ (that is $2^6$). Count the factors, not the multiplication signs: $n$ factors have only $n-1$ signs.',
          '**The wrong neighbor:** $5^2=36$ (that is $6^2$) or $5^2=16$ (that is $4^2$). Also $n^2+n$ (so $5^2=30$) is wrong. Do not mix up square and cube: $5^2=25$, $5^3=125$.',
          '**One base too many added or taken away:** $2^5=30$ or $34$. Finish the power without adding anything.',
          '**Sign errors:** $(-3)^2=-9$ or $(-2)^3=8$. An even exponent gives plus, an odd one gives minus. Related: $-3^2$ is $-9$, but $(-3)^2$ is $9$.',
          '**$a^0=0$ or $a^0=a$ or $a^0=-1$:** all wrong, it is $1$. Likewise $a^1=a$, not $0$ and not $a^2$. And $(-n)^0=1$, not $-1$.',
          '**Wrong operation:** in $3^2+2^4$ you compute $9+16=25$, not $9\\cdot16$. For $4^2-2^3$ the result is $16-8=8$, not $16+8$ and not $2^3-4^2$.',
          '**In sums:** $a^0+a^1$ is $1+a$, not $a$ and not 2. In $5^2+2^3$ you compute $25+8=33$, not $10+6=16$ (that would be $2\\cdot5+2\\cdot3$).',
        ] },

        { t: 'try', items: ['$13^2$', '$(-2)^5$', '$4^2-2^3$'], solution: '169 · −32 · 8' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c2-wurzeln',
    keywords: {
      de: ['wurzel', 'quadratwurzel', 'kubikwurzel', 'dritte wurzel', 'wurzel ziehen', 'radikand', 'quadratzahlen',
        'kubikzahlen', 'pythagoras', 'pythagoräisches tripel', 'wurzel aus bruch', 'umkehrung potenz', 'wurzelzeichen'],
      en: ['root', 'square root', 'cube root', 'radical', 'radicand', 'perfect square', 'perfect cube',
        'pythagorean triple', 'pythagoras', 'root of a fraction', 'inverse of power', 'radical sign'],
    },
    related: ['c2-potenzen', 'c2-potenzgesetze', 'c2-wurzeln-vereinfachen', 'c2-potenz-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Die **Wurzel** macht das Potenzieren rückgängig. $\\sqrt{a}$ ist die nicht negative Zahl, deren Quadrat $a$ ist. $\\sqrt[3]{a}$ ist die Zahl, deren dritte Potenz $a$ ist.' },

        { t: 'h', text: '1. Quadratwurzel' },
        { t: 'p', text: 'Die Frage lautet: „Welche Zahl mit sich selbst malgenommen ergibt $a$?“ Der Radikand $a$ steht unter dem Wurzelzeichen.' },
        { t: 'math', tex: '\\sqrt{49}=7\\ \\text{, denn}\\ 7^2=49' },
        { t: 'fig', id: 'squares', args: { n: 5, markL: false },
          caption: '25 Punkte lassen sich zu einem Quadrat mit 5 mal 5 Punkten legen. Die Seitenlänge ist $\\sqrt{25}=5$.' },
        { t: 'table', head: ['n', 'n²', 'n', 'n²'], rows: [
          ['11', '121', '16', '256'],
          ['12', '144', '17', '289'],
          ['13', '169', '18', '324'],
          ['14', '196', '19', '361'],
          ['15', '225', '20', '400'],
        ], caption: 'Quadratzahlen von 11 bis 20. Lernst du sie, kennst du die Wurzeln dazu.' },
        { t: 'note', text: '$\\sqrt{9}=3$ und nur 3. Die Gleichung $x^2=9$ hat zwei Lösungen, $3$ und $-3$. Das Wurzelzeichen aber steht immer für den nicht negativen Wert. Aus negativen Zahlen kannst du in den reellen Zahlen keine Quadratwurzel ziehen, denn ein Quadrat ist nie negativ.' },

        { t: 'h', text: '2. Kubikwurzel' },
        { t: 'math', tex: '\\sqrt[3]{27}=3\\ \\text{, denn}\\ 3^3=27\\qquad \\sqrt[3]{-27}=-3\\ \\text{, denn}\\ (-3)^3=-27' },
        { t: 'p', text: 'Anders als bei der Quadratwurzel darf der Radikand **negativ** sein, weil ein ungerader Exponent das Vorzeichen erhält.' },
        { t: 'table', head: ['n', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [
          ['n³', '1', '8', '27', '64', '125', '216', '343', '512', '729', '1000'],
        ], caption: 'Kubikzahlen von 1 bis 10.' },

        { t: 'h', text: '3. Wurzeln im Dreieck: Pythagoras' },
        { t: 'p', text: 'Im rechtwinkligen Dreieck gilt $a^2+b^2=c^2$. Die Hypotenuse ist also $c=\\sqrt{a^2+b^2}$. **Erst** die Quadrate, **dann** die Summe, **zuletzt** die Wurzel.' },
        { t: 'math', tex: '\\sqrt{3^2+4^2}=\\sqrt{9+16}=\\sqrt{25}=5' },
        { t: 'fig', id: 'pythagoras', args: { a: 3, b: 4, areas: true },
          caption: 'Die Quadrate über den Katheten haben die Flächen 9 und 16. Zusammen sind das 25, die Fläche des Quadrats über der Hypotenuse, also ist ihre Seite $\\sqrt{25}=5$.' },
        { t: 'p', text: 'Diese Tripel gehen glatt auf. Das Spiel verwendet sie:' },
        { t: 'table', head: ['Kathete', 'Kathete', 'Hypotenuse'], rows: [
          ['3', '4', '5'], ['6', '8', '10'], ['5', '12', '13'], ['9', '12', '15'],
          ['8', '15', '17'], ['12', '16', '20'], ['7', '24', '25'], ['20', '21', '29'],
        ], caption: 'Pythagoreische Tripel. Das Vielfache eines Tripels ist wieder eines: $(3,4,5)\\cdot2=(6,8,10)$.' },

        { t: 'h', text: '4. Wurzel aus einem Bruch' },
        { t: 'p', text: 'Du ziehst die Wurzel **aus Zähler und Nenner getrennt**.' },
        { t: 'math', tex: '\\sqrt{\\frac{9}{16}}=\\frac{\\sqrt9}{\\sqrt{16}}=\\frac34\\qquad \\sqrt[3]{\\frac{8}{27}}=\\frac{2}{3}' },
        { t: 'p', text: '**Probe:** $\\left(\\frac34\\right)^2=\\frac{9}{16}$. **Schätzen:** Ein echter Bruch wird beim Wurzelziehen **größer**. $\\sqrt{\\frac14}=\\frac12$, und $\\frac12>\\frac14$.' },

        { t: 'h', text: '5. Rückwärts und gemischt' },
        { t: 'p', text: 'Fehlt der Radikand, rechnest du mit der Umkehrung: Aus $\\sqrt{\\,?}=6$ wird $6^2=36$. Aus $\\sqrt[3]{\\,?}=4$ wird $4^3=64$. In gemischten Aufgaben löst du zuerst jede Wurzel einzeln und rechnest dann mit den Ergebnissen, zum Beispiel $\\sqrt{16}+\\sqrt[3]{27}=4+3=7$.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Wurzel gleich Hälfte:** $\\sqrt{49}=24{,}5$. Prüfe mit der Probe: $24{,}5^2$ ist viel größer als 49. Richtig: $7$.',
          '**Daneben geraten:** $\\sqrt{144}=11$ oder $13$ statt $12$. Die Probe $12\\cdot12=144$ entscheidet. Auch $2\\cdot12$ als Ergebnis ist falsch.',
          '**Rückwärts verwechselt:** Zu $\\sqrt{\\,?}=6$ ist die Antwort nicht 12 und nicht 7·6 = 42, sondern $6^2=36$. Auch $35$ oder $37$ sind falsch.',
          '**Kubikwurzel durch 3 geteilt:** $\\sqrt[3]{27}=9$. Richtig ist $3$, denn $3\\cdot3\\cdot3=27$. Ebenso falsch: $3\\cdot3=9$ (das ist $3^2$), $3\\cdot3\\cdot3$ als Antwort zu $\\sqrt[3]{27}$ oder $\\sqrt[3]{64}=12$ ($3\\cdot4$).',
          '**Vorzeichen bei der Kubikwurzel:** $\\sqrt[3]{-8}=2$. Richtig: $-2$, weil $(-2)^3=-8$.',
          '**Pythagoras mit Summe:** $\\sqrt{3^2+4^2}=3+4=7$. Das stimmt nicht, denn $\\sqrt{a^2+b^2}\\neq a+b$. Auch falsch: $12$ ($3\\cdot4$), $6$ oder $4$ (um 1 daneben) und $25$ (die Wurzel vergessen). Richtig: $5$.',
          '**Wurzel aus dem Bruch nur zur Hälfte:** $\\sqrt{\\frac{9}{16}}=\\frac94$ oder $\\frac{3}{16}$. Aus Zähler **und** Nenner ziehen: $\\frac34$. Nicht kehrwertbilden ($\\frac43$) und nicht gar nichts ziehen ($\\frac{9}{16}$).',
          '**Dritte Wurzel aus dem Bruch:** $\\sqrt[3]{\\frac{8}{27}}=\\frac83$ oder $\\frac{2}{27}$. Richtig: $\\frac23$.',
        ] },

        { t: 'try', items: ['$\\sqrt{196}$', '$\\sqrt{8^2+15^2}$', '$\\sqrt[3]{\\frac{8}{27}}$'], solution: '14 · 17 · $\\frac23$' },
      ],
      en: [
        { t: 'lead', text: 'A **root** undoes a power. $\\sqrt{a}$ is the non-negative number whose square is $a$. $\\sqrt[3]{a}$ is the number whose cube is $a$.' },

        { t: 'h', text: '1. Square root' },
        { t: 'p', text: 'The question is: “Which number multiplied by itself gives $a$?” The radicand $a$ sits under the radical sign.' },
        { t: 'math', tex: '\\sqrt{49}=7\\ \\text{, because}\\ 7^2=49' },
        { t: 'fig', id: 'squares', args: { n: 5, markL: false },
          caption: '25 dots can be laid out as a square of 5 by 5 dots. The side length is $\\sqrt{25}=5$.' },
        { t: 'table', head: ['n', 'n²', 'n', 'n²'], rows: [
          ['11', '121', '16', '256'],
          ['12', '144', '17', '289'],
          ['13', '169', '18', '324'],
          ['14', '196', '19', '361'],
          ['15', '225', '20', '400'],
        ], caption: 'Square numbers from 11 to 20. Learn them and you know the roots too.' },
        { t: 'note', text: '$\\sqrt{9}=3$ and only 3. The equation $x^2=9$ has two solutions, $3$ and $-3$. But the radical sign always means the non-negative value. Among the real numbers you cannot take the square root of a negative number, since a square is never negative.' },

        { t: 'h', text: '2. Cube root' },
        { t: 'math', tex: '\\sqrt[3]{27}=3\\ \\text{, because}\\ 3^3=27\\qquad \\sqrt[3]{-27}=-3\\ \\text{, because}\\ (-3)^3=-27' },
        { t: 'p', text: 'Unlike the square root, the radicand may be **negative**, because an odd exponent keeps the sign.' },
        { t: 'table', head: ['n', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], rows: [
          ['n³', '1', '8', '27', '64', '125', '216', '343', '512', '729', '1000'],
        ], caption: 'Cube numbers from 1 to 10.' },

        { t: 'h', text: '3. Roots in a triangle: Pythagoras' },
        { t: 'p', text: 'In a right triangle $a^2+b^2=c^2$. So the hypotenuse is $c=\\sqrt{a^2+b^2}$. **First** the squares, **then** the sum, **last** the root.' },
        { t: 'math', tex: '\\sqrt{3^2+4^2}=\\sqrt{9+16}=\\sqrt{25}=5' },
        { t: 'fig', id: 'pythagoras', args: { a: 3, b: 4, areas: true },
          caption: 'The squares on the legs have areas 9 and 16. Together that is 25, the area of the square on the hypotenuse, so its side is $\\sqrt{25}=5$.' },
        { t: 'p', text: 'These triples come out even. The game uses them:' },
        { t: 'table', head: ['Leg', 'Leg', 'Hypotenuse'], rows: [
          ['3', '4', '5'], ['6', '8', '10'], ['5', '12', '13'], ['9', '12', '15'],
          ['8', '15', '17'], ['12', '16', '20'], ['7', '24', '25'], ['20', '21', '29'],
        ], caption: 'Pythagorean triples. A multiple of a triple is again a triple: $(3,4,5)\\cdot2=(6,8,10)$.' },

        { t: 'h', text: '4. Root of a fraction' },
        { t: 'p', text: 'Take the root of the **numerator and the denominator separately**.' },
        { t: 'math', tex: '\\sqrt{\\frac{9}{16}}=\\frac{\\sqrt9}{\\sqrt{16}}=\\frac34\\qquad \\sqrt[3]{\\frac{8}{27}}=\\frac{2}{3}' },
        { t: 'p', text: '**Check:** $\\left(\\frac34\\right)^2=\\frac{9}{16}$. **Estimate:** a proper fraction gets **bigger** when you take its root. $\\sqrt{\\frac14}=\\frac12$, and $\\frac12>\\frac14$.' },

        { t: 'h', text: '5. Backwards and mixed' },
        { t: 'p', text: 'If the radicand is missing, use the inverse: $\\sqrt{\\,?}=6$ becomes $6^2=36$. $\\sqrt[3]{\\,?}=4$ becomes $4^3=64$. In mixed tasks, work out each root on its own first and then calculate with the results, for example $\\sqrt{16}+\\sqrt[3]{27}=4+3=7$.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Root means half:** $\\sqrt{49}=24.5$. Check it: $24.5^2$ is far bigger than 49. Correct: $7$.',
          '**Landing next door:** $\\sqrt{144}=11$ or $13$ instead of $12$. The check $12\\cdot12=144$ decides. Doubling, $2\\cdot12$, is wrong too.',
          '**Backwards mixed up:** for $\\sqrt{\\,?}=6$ the answer is not 12 and not 7·6 = 42, but $6^2=36$. Also $35$ and $37$ are wrong.',
          '**Cube root divided by 3:** $\\sqrt[3]{27}=9$. The right value is $3$, since $3\\cdot3\\cdot3=27$. Equally wrong: $3\\cdot3=9$ (that is $3^2$), or $\\sqrt[3]{64}=12$ ($3\\cdot4$).',
          '**Sign of a cube root:** $\\sqrt[3]{-8}=2$. Correct: $-2$, because $(-2)^3=-8$.',
          '**Pythagoras with a sum:** $\\sqrt{3^2+4^2}=3+4=7$. That is not true, because $\\sqrt{a^2+b^2}\\neq a+b$. Also wrong: $12$ ($3\\cdot4$), $6$ or $4$ (off by 1) and $25$ (forgetting the root). Correct: $5$.',
          '**Root of a fraction done by half:** $\\sqrt{\\frac{9}{16}}=\\frac94$ or $\\frac{3}{16}$. Take the root of the numerator **and** the denominator: $\\frac34$. Do not flip it ($\\frac43$) and do not take no root at all ($\\frac{9}{16}$).',
          '**Cube root of a fraction:** $\\sqrt[3]{\\frac{8}{27}}=\\frac83$ or $\\frac{2}{27}$. Correct: $\\frac23$.',
        ] },

        { t: 'try', items: ['$\\sqrt{196}$', '$\\sqrt{8^2+15^2}$', '$\\sqrt[3]{\\frac{8}{27}}$'], solution: '14 · 17 · $\\frac23$' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c2-potenzgesetze',
    keywords: {
      de: ['potenzgesetze', 'potenzregeln', 'exponenten addieren', 'exponenten subtrahieren', 'exponenten multiplizieren',
        'gleiche basis', 'potenzen multiplizieren', 'potenzen dividieren', 'potenz hoch potenz', 'potenzen teilen',
        'hochzahlen', 'basis bleibt'],
      en: ['exponent laws', 'laws of exponents', 'exponent rules', 'index laws', 'add exponents', 'subtract exponents',
        'multiply exponents', 'same base', 'multiply powers', 'divide powers', 'power of a power'],
    },
    related: ['c2-potenzen', 'c2-negative-gebrochene-exponenten', 'c2-potenz-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Bei **gleicher Basis** gilt: Beim Malnehmen **addierst** du die Exponenten, beim Teilen **subtrahierst** du sie, und eine Potenz hoch eine Zahl **multiplizierst** du mit ihr. Die Basis bleibt.' },

        { t: 'table', head: ['Gesetz', 'Formel'], rows: [
          ['Malnehmen', '$a^m\\cdot a^n=a^{m+n}$'],
          ['Teilen', '$a^m:a^n=a^{m-n}\\quad(a\\neq0)$'],
          ['Potenz einer Potenz', '$(a^m)^n=a^{m\\cdot n}$'],
        ], caption: 'Die drei Potenzgesetze.' },
        { t: 'note', text: 'Im Spiel steht × und ÷, in der Schule schreibst du · und : .' },

        { t: 'h', text: '1. Gleiche Basis malnehmen' },
        { t: 'p', text: 'Schreib die Potenzen aus und zähle die Faktoren:' },
        { t: 'math', tex: '2^3\\cdot2^4=(2\\cdot2\\cdot2)\\cdot(2\\cdot2\\cdot2\\cdot2)=2^7=128' },
        { t: 'p', text: 'Es stehen $3+4=7$ Faktoren da. Ganz allgemein sind es $m+n$ Faktoren.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 7 },
          caption: 'Links die Potenzen von 2, rechts die Werte: $2^3=8$ und $2^4=16$ ergeben $8\\cdot16=128=2^7$. Drei plus vier Schritte sind sieben Schritte.' },

        { t: 'h', text: '2. Gleiche Basis teilen' },
        { t: 'p', text: 'Im Bruch kürzt du gleiche Faktoren oben und unten:' },
        { t: 'math', tex: '3^7:3^2=\\frac{3\\cdot3\\cdot3\\cdot3\\cdot3\\cdot\\cancel3\\cdot\\cancel3}{\\cancel3\\cdot\\cancel3}=3^5=243' },
        { t: 'p', text: 'Es bleiben $7-2=5$ Faktoren. Ist der Exponent oben **kleiner**, wird die Differenz negativ ($2^2:2^6=2^{-4}$, siehe „Negative und gebrochene Exponenten“). Sind beide gleich, kommt $a^0=1$ heraus: $2^3:2^3=2^0=1$.' },

        { t: 'h', text: '3. Potenz einer Potenz' },
        { t: 'math', tex: '(5^2)^3=5^2\\cdot5^2\\cdot5^2=5^{2+2+2}=5^6=15625' },
        { t: 'p', text: 'Drei Mal der Exponent 2 ergibt $3\\cdot2=6$. Merke: **hoch** und **hoch** wird **mal**.' },

        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          '**Probe mit kleinen Zahlen:** $2^2\\cdot2^3=4\\cdot8=32=2^5$. Stimmt.',
          '**Zehnerpotenzen:** $10^2\\cdot10^3=10^5=100\\,000$. Du zählst nur die Nullen.',
          '**Fehlender Exponent:** Bei $2^3\\cdot2^{\\,?}=2^7$ fragst du „3 plus wie viel ist 7?“ und rechnest $7-3=4$. Bei $(a^{\\,?})^3=a^{12}$ rechnest du $12:3=4$.',
          'Die Exponenten selbst darfst du addieren, subtrahieren und multiplizieren. Die **Basis bleibt unverändert**.',
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Malnehmen, aber Exponenten multipliziert:** $2^3\\cdot2^4=2^{12}$. Richtig: $2^7$. Beim Malnehmen wird addiert; multipliziert wird nur bei „Potenz einer Potenz“.',
          '**Um 1 daneben, doppelt oder Differenz:** $2^3\\cdot2^4=2^6$, $2^8$, $2^1$ oder $2^{14}$. Zähle die Faktoren nach: $3+4=7$.',
          '**Teilen, aber Exponenten addiert oder multipliziert:** $3^7:3^2=3^9$ oder $3^{14}$. Richtig ist $3^5$.',
          '**Teilen: um 1 daneben oder Reihenfolge vertauscht:** $3^7:3^2=3^6$ ($7-2+1$) oder $3^{-5}$ ($2-7$). Der Exponent des **Dividenden** steht vorn: $7-2$.',
          '**Teilen, Exponenten geteilt:** $2^8:2^4=2^2$. Richtig: $2^{8-4}=2^4$. Du teilst die Potenzen, nicht ihre Exponenten.',
          '**Potenz einer Potenz, Exponenten addiert:** $(5^2)^3=5^5$. Richtig: $5^6$.',
          '**Potenz einer Potenz vertauscht:** $(5^2)^3=5^{2^3}=5^8$ oder $5^9$ ($3^2$). Es ist $2\\cdot3=6$, kein Potenzieren der Exponenten. Auch $5^7$ und $5^5$ (um 1 daneben) sind falsch.',
          '**Die Basis mitrechnen:** $2^3\\cdot2^4=4^7$. Die Basis bleibt 2.',
          '**Verschiedene Basen:** $2^3\\cdot3^2=6^5$. Falsch: $8\\cdot9=72$, aber $6^5=7776$. Die Gesetze brauchen die **gleiche Basis**.',
          '**Summen:** $2^3+2^4=2^7$. Falsch: $8+16=24$, aber $2^7=128$. Für Summen gibt es kein solches Gesetz.',
        ] },

        { t: 'try', items: ['$2^5\\cdot2^3=2^{\\,?}$', '$7^9:7^4=7^{\\,?}$', '$(10^2)^4=10^{\\,?}$'], solution: '8 · 5 · 8' },
      ],
      en: [
        { t: 'lead', text: 'With the **same base**: when multiplying you **add** the exponents, when dividing you **subtract** them, and for a power of a power you **multiply** them. The base stays.' },

        { t: 'table', head: ['Law', 'Formula'], rows: [
          ['Multiplying', '$a^m\\cdot a^n=a^{m+n}$'],
          ['Dividing', '$a^m:a^n=a^{m-n}\\quad(a\\neq0)$'],
          ['Power of a power', '$(a^m)^n=a^{m\\cdot n}$'],
        ], caption: 'The three laws of exponents.' },
        { t: 'note', text: 'The game shows × and ÷. In math class you may also see · and : .' },

        { t: 'h', text: '1. Multiplying with the same base' },
        { t: 'p', text: 'Write the powers out and count the factors:' },
        { t: 'math', tex: '2^3\\cdot2^4=(2\\cdot2\\cdot2)\\cdot(2\\cdot2\\cdot2\\cdot2)=2^7=128' },
        { t: 'p', text: 'There are $3+4=7$ factors. In general there are $m+n$ factors.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 7 },
          caption: 'Powers of 2 on the left, values on the right: $2^3=8$ and $2^4=16$ give $8\\cdot16=128=2^7$. Three steps plus four steps is seven steps.' },

        { t: 'h', text: '2. Dividing with the same base' },
        { t: 'p', text: 'In a fraction you cancel equal factors above and below:' },
        { t: 'math', tex: '3^7:3^2=\\frac{3\\cdot3\\cdot3\\cdot3\\cdot3\\cdot\\cancel3\\cdot\\cancel3}{\\cancel3\\cdot\\cancel3}=3^5=243' },
        { t: 'p', text: '$7-2=5$ factors are left. If the exponent on top is **smaller**, the difference is negative ($2^2:2^6=2^{-4}$, see “Negative and fractional exponents”). If they are equal you get $a^0=1$: $2^3:2^3=2^0=1$.' },

        { t: 'h', text: '3. Power of a power' },
        { t: 'math', tex: '(5^2)^3=5^2\\cdot5^2\\cdot5^2=5^{2+2+2}=5^6=15625' },
        { t: 'p', text: 'Three times the exponent 2 makes $3\\cdot2=6$. Remember: **power** of a **power** means **multiply**.' },

        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          '**Check with small numbers:** $2^2\\cdot2^3=4\\cdot8=32=2^5$. It works.',
          '**Powers of ten:** $10^2\\cdot10^3=10^5=100{,}000$. You just count the zeros.',
          '**A missing exponent:** for $2^3\\cdot2^{\\,?}=2^7$ ask “3 plus what is 7?” and compute $7-3=4$. For $(a^{\\,?})^3=a^{12}$ compute $12:3=4$.',
          'You may add, subtract and multiply the exponents themselves. The **base stays unchanged**.',
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Multiplying powers but multiplying the exponents:** $2^3\\cdot2^4=2^{12}$. Correct: $2^7$. When multiplying powers you add; you multiply only for a “power of a power”.',
          '**Off by one, doubled or the difference:** $2^3\\cdot2^4=2^6$, $2^8$, $2^1$ or $2^{14}$. Recount the factors: $3+4=7$.',
          '**Dividing but adding or multiplying the exponents:** $3^7:3^2=3^9$ or $3^{14}$. The right answer is $3^5$.',
          '**Dividing: off by one or in the wrong order:** $3^7:3^2=3^6$ ($7-2+1$) or $3^{-5}$ ($2-7$). The exponent of the **dividend** comes first: $7-2$.',
          '**Dividing the exponents:** $2^8:2^4=2^2$. Correct: $2^{8-4}=2^4$. You divide the powers, not their exponents.',
          '**Power of a power, exponents added:** $(5^2)^3=5^5$. Correct: $5^6$.',
          '**Power of a power, mixed up:** $(5^2)^3=5^{2^3}=5^8$ or $5^9$ ($3^2$). It is $2\\cdot3=6$, not raising the exponents to powers. Also $5^7$ and $5^5$ (off by one) are wrong.',
          '**Multiplying the bases as well:** $2^3\\cdot2^4=4^7$. The base stays 2.',
          '**Different bases:** $2^3\\cdot3^2=6^5$. Wrong: $8\\cdot9=72$, but $6^5=7776$. The laws need the **same base**.',
          '**Sums:** $2^3+2^4=2^7$. Wrong: $8+16=24$, but $2^7=128$. There is no such law for sums.',
        ] },

        { t: 'try', items: ['$2^5\\cdot2^3=2^{\\,?}$', '$7^9:7^4=7^{\\,?}$', '$(10^2)^4=10^{\\,?}$'], solution: '8 · 5 · 8' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c2-negative-gebrochene-exponenten',
    keywords: {
      de: ['negative exponenten', 'negativer exponent', 'gebrochene exponenten', 'bruch im exponenten', 'hoch minus',
        'kehrwert', 'potenz als wurzel', 'hoch ein halb', 'hoch ein drittel', 'wurzel als potenz', 'hoch minus eins',
        'hochzahl negativ'],
      en: ['negative exponents', 'negative exponent', 'fractional exponents', 'rational exponents', 'reciprocal',
        'power of one half', 'root as a power', 'power as a root', 'exponent minus one', 'exponent one third'],
    },
    related: ['c2-potenzgesetze', 'c2-wurzeln', 'c2-potenzen', 'c2-potenz-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Ein **negativer Exponent** bedeutet den Kehrwert: $a^{-n}=\\frac{1}{a^n}$. Ein **gebrochener Exponent** bedeutet eine Wurzel: $a^{\\frac1n}=\\sqrt[n]{a}$ und $a^{\\frac mn}=\\left(\\sqrt[n]{a}\\right)^m$.' },

        { t: 'h', text: '1. Negative Exponenten' },
        { t: 'p', text: 'Setz das Muster der Zweierpotenzen nach unten fort. Jeder Schritt nach unten halbiert:' },
        { t: 'table', head: ['$2^3$', '$2^2$', '$2^1$', '$2^0$', '$2^{-1}$', '$2^{-2}$', '$2^{-3}$'], rows: [
          ['8', '4', '2', '1', '$\\frac12$', '$\\frac14$', '$\\frac18$'],
        ], caption: 'Nach unten wird jeder Wert halbiert. So ergibt sich $2^{-3}=\\frac18$.' },
        { t: 'p', text: '*Warum ist das so?* Nach dem Potenzgesetz muss $a^3\\cdot a^{-3}=a^{3+(-3)}=a^0=1$ gelten. Also ist $a^{-3}$ die Zahl, die mit $a^3$ malgenommen 1 ergibt. Das ist der Kehrwert von $a^3$.' },
        { t: 'math', tex: '2^{-3}=\\frac1{2^3}=\\frac18\\qquad 5^{-2}=\\frac1{25}\\qquad 3^{-4}=\\frac1{81}\\qquad 10^{-3}=\\frac1{1000}=0{,}001' },
        { t: 'note', text: 'Ein negativer Exponent macht die Zahl **nicht** negativ. Eine Potenz mit positiver Basis bleibt immer positiv. $2^{-3}$ ist ein kleiner Bruch, nicht $-8$.' },

        { t: 'h', text: '2. Brüche mit negativem Exponenten' },
        { t: 'p', text: 'Bei einem Bruch als Basis **drehst du den Bruch um** und machst den Exponenten positiv.' },
        { t: 'math', tex: '\\left(\\frac23\\right)^{-2}=\\left(\\frac32\\right)^2=\\frac94\\qquad \\left(\\frac34\\right)^{-3}=\\left(\\frac43\\right)^3=\\frac{64}{27}' },
        { t: 'p', text: 'Das ist das Gesetz von eben: $\\frac1{(p/q)^n}=\\left(\\frac qp\\right)^n$. Der Exponent wird dabei **potenziert**, nicht mit dem Nenner malgenommen.' },

        { t: 'h', text: '3. Gebrochene Exponenten' },
        { t: 'p', text: '*Warum?* Nach dem Gesetz für „Potenz einer Potenz“ gilt $\\left(a^{\\frac12}\\right)^2=a^{\\frac12\\cdot2}=a^1=a$. Also ist $a^{\\frac12}$ die Zahl, deren Quadrat $a$ ist: die Quadratwurzel. Genauso ist $a^{\\frac13}$ die Kubikwurzel.' },
        { t: 'p', text: 'Bei $a^{\\frac mn}$ ist der **Nenner** die Wurzel und der **Zähler** die Potenz. **Trick:** Ziehe zuerst die Wurzel, dann potenziere. So bleiben die Zahlen klein.' },
        { t: 'math', tex: '49^{\\frac12}=\\sqrt{49}=7\\qquad 27^{\\frac13}=\\sqrt[3]{27}=3' },
        { t: 'math', tex: '4^{\\frac32}=\\left(\\sqrt4\\right)^3=2^3=8\\qquad 8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4' },
        { t: 'math', tex: '25^{-\\frac12}=\\frac1{25^{\\frac12}}=\\frac1{\\sqrt{25}}=\\frac15' },
        { t: 'p', text: 'Ist der Exponent gebrochen **und** negativ, kommt erst der Kehrwert, dann die Wurzel (oder umgekehrt, das Ergebnis ist gleich).' },

        { t: 'h', text: '4. Alles zusammen' },
        { t: 'p', text: 'Bei gemischten Aufgaben rechnest du jeden Teil für sich und verbindest erst am Ende:' },
        { t: 'math', tex: '4^{-1}\\cdot8^{\\frac13}=\\frac14\\cdot2=\\frac12' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Negativer Exponent, negative Zahl:** $2^{-3}=-8$. Richtig: $\\frac18$. Ebenso falsch: $-\\frac18$.',
          '**Basis mal Exponent:** $2^{-3}=-6$ oder $\\frac16$ ($\\frac1{2\\cdot3}$). Es ist $\\frac1{2\\cdot2\\cdot2}$.',
          '**Das Minus ignoriert:** $2^{-3}=8$. Dann fehlt der Kehrwert: $\\frac18$.',
          '**Falscher Nenner:** $3^{-2}=\\frac1{27}$. Du hast $3^3$ im Nenner. Richtig: $\\frac1{3^2}=\\frac19$.',
          '**Bruch nicht umgedreht:** $\\left(\\frac23\\right)^{-2}=\\frac49$. Richtig: $\\frac94$. Das Minus im Exponenten heißt „umdrehen“.',
          '**Bruch mit Exponent falsch behandelt:** $\\left(\\frac23\\right)^{-2}=-\\frac49$ (Vorzeichen) oder $\\frac{3\\cdot2}{2}=3$ (Nenner mal Exponent, statt zu potenzieren). Richtig: Nach dem Umdrehen werden Zähler **und** Nenner quadriert: $\\frac{3^2}{2^2}=\\frac94$.',
          '**Halber Exponent heißt halbe Zahl:** $25^{\\frac12}=12{,}5$. Richtig: $\\sqrt{25}=5$. Probe: $5\\cdot5=25$.',
          '**Zähler und Nenner vertauscht:** $8^{\\frac23}=\\sqrt{8^3}$ statt $\\sqrt[3]{8^2}$. Der **Nenner** ist der Wurzelexponent: $8^{\\frac23}=4$.',
          '**Basis mal Bruch:** $27^{\\frac13}=9$ ($27:3$). Richtig: $3$, denn $3^3=27$. Auch $27\\cdot\\frac13$ ist nicht dasselbe wie $27^{\\frac13}$.',
          '**Minus im gebrochenen Exponenten vergessen:** $25^{-\\frac12}=5$. Richtig: $\\frac15$. Auch das Verdoppeln des Ergebnisses ($10$) oder Plus 1 ($6$) ist falsch.',
        ] },

        { t: 'try', items: ['$4^{-3}$', '$\\left(\\frac23\\right)^{-2}$', '$8^{\\frac23}$'], solution: '$\\frac1{64}$ · $\\frac94$ · 4' },
      ],
      en: [
        { t: 'lead', text: 'A **negative exponent** means the reciprocal: $a^{-n}=\\frac{1}{a^n}$. A **fractional exponent** means a root: $a^{\\frac1n}=\\sqrt[n]{a}$ and $a^{\\frac mn}=\\left(\\sqrt[n]{a}\\right)^m$.' },

        { t: 'h', text: '1. Negative exponents' },
        { t: 'p', text: 'Continue the pattern of the powers of two downward. Each step down halves the value:' },
        { t: 'table', head: ['$2^3$', '$2^2$', '$2^1$', '$2^0$', '$2^{-1}$', '$2^{-2}$', '$2^{-3}$'], rows: [
          ['8', '4', '2', '1', '$\\frac12$', '$\\frac14$', '$\\frac18$'],
        ], caption: 'Going down, each value is halved. That gives $2^{-3}=\\frac18$.' },
        { t: 'p', text: '*Why is that so?* By the exponent law, $a^3\\cdot a^{-3}=a^{3+(-3)}=a^0=1$. So $a^{-3}$ is the number that gives 1 when multiplied by $a^3$. That is the reciprocal of $a^3$.' },
        { t: 'math', tex: '2^{-3}=\\frac1{2^3}=\\frac18\\qquad 5^{-2}=\\frac1{25}\\qquad 3^{-4}=\\frac1{81}\\qquad 10^{-3}=\\frac1{1000}=0.001' },
        { t: 'note', text: 'A negative exponent does **not** make the number negative. A power with a positive base is always positive. $2^{-3}$ is a small fraction, not $-8$.' },

        { t: 'h', text: '2. Fractions with a negative exponent' },
        { t: 'p', text: 'When the base is a fraction, **flip the fraction** and make the exponent positive.' },
        { t: 'math', tex: '\\left(\\frac23\\right)^{-2}=\\left(\\frac32\\right)^2=\\frac94\\qquad \\left(\\frac34\\right)^{-3}=\\left(\\frac43\\right)^3=\\frac{64}{27}' },
        { t: 'p', text: 'This is the law from above: $\\frac1{(p/q)^n}=\\left(\\frac qp\\right)^n$. The exponent is **applied as a power**, not multiplied with the denominator.' },

        { t: 'h', text: '3. Fractional exponents' },
        { t: 'p', text: '*Why?* By the law for a power of a power, $\\left(a^{\\frac12}\\right)^2=a^{\\frac12\\cdot2}=a^1=a$. So $a^{\\frac12}$ is the number whose square is $a$: the square root. In the same way $a^{\\frac13}$ is the cube root.' },
        { t: 'p', text: 'In $a^{\\frac mn}$ the **denominator** is the root and the **numerator** is the power. **Trick:** take the root first, then the power. That keeps the numbers small.' },
        { t: 'math', tex: '49^{\\frac12}=\\sqrt{49}=7\\qquad 27^{\\frac13}=\\sqrt[3]{27}=3' },
        { t: 'math', tex: '4^{\\frac32}=\\left(\\sqrt4\\right)^3=2^3=8\\qquad 8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4' },
        { t: 'math', tex: '25^{-\\frac12}=\\frac1{25^{\\frac12}}=\\frac1{\\sqrt{25}}=\\frac15' },
        { t: 'p', text: 'If the exponent is fractional **and** negative, take the reciprocal and the root (in either order, the result is the same).' },

        { t: 'h', text: '4. All together' },
        { t: 'p', text: 'In mixed tasks, work out each part on its own and combine only at the end:' },
        { t: 'math', tex: '4^{-1}\\cdot8^{\\frac13}=\\frac14\\cdot2=\\frac12' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Negative exponent, negative number:** $2^{-3}=-8$. Correct: $\\frac18$. Equally wrong: $-\\frac18$.',
          '**Base times exponent:** $2^{-3}=-6$ or $\\frac16$ ($\\frac1{2\\cdot3}$). It is $\\frac1{2\\cdot2\\cdot2}$.',
          '**Ignoring the minus:** $2^{-3}=8$. The reciprocal is missing: $\\frac18$.',
          '**Wrong denominator:** $3^{-2}=\\frac1{27}$. You used $3^3$ below. Correct: $\\frac1{3^2}=\\frac19$.',
          '**Fraction not flipped:** $\\left(\\frac23\\right)^{-2}=\\frac49$. Correct: $\\frac94$. The minus in the exponent means “flip”.',
          '**Fraction with an exponent handled wrongly:** $\\left(\\frac23\\right)^{-2}=-\\frac49$ (a sign) or $\\frac{3\\cdot2}{2}=3$ (denominator times exponent instead of a power). Correct: after flipping, square the numerator **and** the denominator: $\\frac{3^2}{2^2}=\\frac94$.',
          '**Half the exponent means half the number:** $25^{\\frac12}=12.5$. Correct: $\\sqrt{25}=5$. Check: $5\\cdot5=25$.',
          '**Numerator and denominator swapped:** $8^{\\frac23}=\\sqrt{8^3}$ instead of $\\sqrt[3]{8^2}$. The **denominator** is the root index: $8^{\\frac23}=4$.',
          '**Base times fraction:** $27^{\\frac13}=9$ ($27:3$). Correct: $3$, since $3^3=27$. And $27\\cdot\\frac13$ is not the same as $27^{\\frac13}$.',
          '**Forgetting the minus in a fractional exponent:** $25^{-\\frac12}=5$. Correct: $\\frac15$. Doubling the result ($10$) or adding 1 ($6$) is wrong too.',
        ] },

        { t: 'try', items: ['$4^{-3}$', '$\\left(\\frac23\\right)^{-2}$', '$8^{\\frac23}$'], solution: '$\\frac1{64}$ · $\\frac94$ · 4' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c2-potenz-fehler',
    keywords: {
      de: ['fehler potenzen', 'typische fehler', 'häufige fehler', 'potenz fehler', 'wurzel fehler', 'binomische formel',
        'klammer minus', 'wurzel summe', 'a plus b hoch zwei', 'basis exponent verwechselt', 'vorzeichenfehler',
        'rechenfehler potenzen', 'was ist falsch'],
      en: ['common mistakes', 'typical errors', 'power mistakes', 'root mistakes', 'binomial formula', 'sign error',
        'brackets and minus', 'square root of a sum', 'a plus b squared', 'what is wrong', 'wrong exponent rule'],
    },
    related: ['c2-potenzen', 'c2-wurzeln', 'c2-potenzgesetze', 'c2-negative-gebrochene-exponenten'],
    body: {
      de: [
        { t: 'lead', text: 'Hier stehen die häufigsten Fehler bei Potenzen und Wurzeln auf einen Blick. Jeder hat vier Teile: die falsche Rechnung, warum sie falsch ist, eine Probe mit Zahlen und die richtige Rechnung.' },
        { t: 'p', text: '**Die Probe mit kleinen Zahlen** ist dein bester Helfer. Setze zwei einfache Zahlen ein. Wenn die beiden Seiten verschieden herauskommen, ist die Regel falsch.' },

        { t: 'h', text: '1. Klammern und Vorzeichen' },
        { t: 'pitfalls', items: [
          '**Falsch:** $-3^2=9$. **Warum:** Der Exponent gehört nur zur 3. Das Minus kommt danach. **Probe:** $-3^2=-(3\\cdot3)$. **Richtig:** $-3^2=-9$, aber $(-3)^2=9$.',
          '**Falsch:** $(-2)^3=8$. **Warum:** Drei Faktoren $-2$: $(-2)(-2)=4$, dann noch $\\cdot(-2)$ gibt $-8$. **Regel:** Gerader Exponent ergibt plus, ungerader ergibt minus. **Richtig:** $(-2)^3=-8$.',
          '**Falsch:** $5^0=0$ oder $5^0=5$. **Warum:** $a^0$ ist das leere Produkt und wird $1$ gesetzt. **Probe:** $5^2=25$, $5^1=5$, $5^0=1$: Jeder Schritt nach unten teilt durch 5. **Richtig:** $5^0=1$ und auch $(-5)^0=1$.',
        ] },

        { t: 'h', text: '2. Die Bedeutung von Basis und Exponent' },
        { t: 'pitfalls', items: [
          '**Falsch:** $7^2=14$. **Warum:** Der Exponent zählt die Faktoren, er ist keine Malzahl. **Probe:** Ein Quadrat mit Seite 7 hat $7\\cdot7$ Felder. **Richtig:** $7^2=49$.',
          '**Falsch:** $2^5=5^2=25$. **Warum:** Basis und Exponent haben verschiedene Aufgaben. **Probe:** $2^5=2\\cdot2\\cdot2\\cdot2\\cdot2=32$. **Richtig:** $32$.',
        ] },

        { t: 'h', text: '3. Summen unter Potenz und Wurzel' },
        { t: 'pitfalls', items: [
          '**Falsch:** $(a+b)^2=a^2+b^2$. **Warum:** $(a+b)^2=(a+b)(a+b)$ hat vier Teilprodukte. **Probe:** $(3+4)^2=49$, aber $3^2+4^2=25$. **Richtig:** $(a+b)^2=a^2+2ab+b^2$, also $9+24+16=49$.',
          '**Falsch:** $\\sqrt{a+b}=\\sqrt a+\\sqrt b$. **Probe:** $\\sqrt{9+16}=\\sqrt{25}=5$, aber $\\sqrt9+\\sqrt{16}=3+4=7$. **Richtig:** Eine Summe unter der Wurzel zuerst ausrechnen. Wurzeln dürfen nur über **Produkte und Quotienten** aufgeteilt werden: $\\sqrt{9\\cdot16}=\\sqrt9\\cdot\\sqrt{16}=12$.',
          '**Falsch:** $\\sqrt{a^2+b^2}=a+b$. **Probe:** $\\sqrt{3^2+4^2}=\\sqrt{25}=5$, nicht $7$. **Richtig:** Erst quadrieren, dann addieren, dann die Wurzel ziehen. Vergisst du die Wurzel, bekommst du $25$.',
        ] },

        { t: 'h', text: '4. Wurzeln' },
        { t: 'pitfalls', items: [
          '**Falsch:** $\\sqrt{49}=24{,}5$ („Wurzel ist die Hälfte“). **Probe:** $24{,}5\\cdot24{,}5\\neq49$. **Richtig:** $\\sqrt{49}=7$, denn $7\\cdot7=49$.',
          '**Falsch:** $\\sqrt{16}=\\pm4$. **Warum:** Das Wurzelzeichen steht für den nicht negativen Wert. **Richtig:** $\\sqrt{16}=4$; die Gleichung $x^2=16$ hat aber die Lösungen $4$ und $-4$.',
          '**Falsch:** $\\sqrt[3]{-8}=2$ oder „nicht definiert“. **Probe:** $(-2)^3=-8$. **Richtig:** $\\sqrt[3]{-8}=-2$. Nur die **Quadratwurzel** aus einer negativen Zahl gibt es nicht.',
          '**Falsch:** $\\sqrt{\\frac{9}{16}}=\\frac{9}{4}$. **Warum:** Du hast nur aus dem Nenner die Wurzel gezogen. **Probe:** $\\left(\\frac94\\right)^2\\neq\\frac9{16}$. **Richtig:** $\\frac34$.',
        ] },

        { t: 'h', text: '5. Potenzgesetze' },
        { t: 'pitfalls', items: [
          '**Falsch:** $2^3\\cdot2^4=2^{12}$. **Probe:** $8\\cdot16=128$, aber $2^{12}=4096$. **Richtig:** Beim Malnehmen werden die Exponenten addiert: $2^7=128$.',
          '**Falsch:** $(2^3)^4=2^7$. **Probe:** $(2^3)^4=8\\cdot8\\cdot8\\cdot8=4096$, nicht $128$. **Richtig:** Potenz einer Potenz: Exponenten malnehmen: $2^{12}=4096$.',
          '**Falsch:** $3^7:3^2=3^{3{,}5}$ oder $3^9$. **Richtig:** Beim Teilen werden die Exponenten subtrahiert: $3^5=243$. Kontrolle: $2187:9=243$.',
          '**Falsch:** $2^3\\cdot2^4=4^7$. **Warum:** Beim Malnehmen bleibt die Basis. **Richtig:** $2^7$.',
          '**Falsch:** $2^3\\cdot3^2=6^5$. **Warum:** Die Gesetze brauchen die **gleiche Basis**. **Probe:** $8\\cdot9=72$, aber $6^5=7776$. **Richtig:** $72$ ausrechnen.',
          '**Falsch:** $2^3+2^4=2^7$. **Probe:** $8+16=24$, aber $2^7=128$. **Richtig:** Für Summen gibt es kein Potenzgesetz. Rechne jede Potenz einzeln aus: $24$.',
        ] },

        { t: 'h', text: '6. Negative und gebrochene Exponenten' },
        { t: 'pitfalls', items: [
          '**Falsch:** $2^{-3}=-8$ oder $-6$. **Warum:** Das Minus im Exponenten ist ein Kehrwert, kein Vorzeichen. **Probe:** Eine Potenz einer positiven Zahl ist positiv. **Richtig:** $2^{-3}=\\frac18$.',
          '**Falsch:** $\\left(\\frac23\\right)^{-2}=\\frac49$. **Warum:** Der Bruch muss umgedreht werden. **Probe:** $\\left(\\frac23\\right)^{-1}=\\frac32$. **Richtig:** $\\frac94$.',
          '**Falsch:** $25^{\\frac12}=12{,}5$. **Probe:** $12{,}5^2=156{,}25$. **Richtig:** $25^{\\frac12}=\\sqrt{25}=5$.',
          '**Falsch:** $8^{\\frac23}=\\sqrt{8^3}$ (Zähler und Nenner vertauscht). **Warum:** Der Nenner ist der Wurzelexponent. **Richtig:** $8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=4$.',
          '**Falsch:** $25^{-\\frac12}=5$. **Warum:** Das Minus bedeutet den Kehrwert. **Richtig:** $\\frac15$.',
        ] },

        { t: 'try', items: ['$-4^2$', '$\\sqrt{6^2+8^2}$', '$(1+2)^2$'], solution: '−16 · 10 · 9' },
      ],
      en: [
        { t: 'lead', text: 'Here are the most common mistakes with powers and roots at a glance. Each has four parts: the wrong calculation, why it is wrong, a check with numbers and the right calculation.' },
        { t: 'p', text: '**The check with small numbers** is your best helper. Put in two simple numbers. If the two sides come out different, the rule is wrong.' },

        { t: 'h', text: '1. Brackets and signs' },
        { t: 'pitfalls', items: [
          '**Wrong:** $-3^2=9$. **Why:** The exponent belongs to the 3 alone. The minus comes after. **Check:** $-3^2=-(3\\cdot3)$. **Right:** $-3^2=-9$, but $(-3)^2=9$.',
          '**Wrong:** $(-2)^3=8$. **Why:** Three factors $-2$: $(-2)(-2)=4$, and then $\\cdot(-2)$ gives $-8$. **Rule:** an even exponent gives plus, an odd one gives minus. **Right:** $(-2)^3=-8$.',
          '**Wrong:** $5^0=0$ or $5^0=5$. **Why:** $a^0$ is the empty product and is defined as $1$. **Check:** $5^2=25$, $5^1=5$, $5^0=1$: each step down divides by 5. **Right:** $5^0=1$ and also $(-5)^0=1$.',
        ] },

        { t: 'h', text: '2. What base and exponent mean' },
        { t: 'pitfalls', items: [
          '**Wrong:** $7^2=14$. **Why:** The exponent counts the factors; it is not a multiplier. **Check:** a square with side 7 has $7\\cdot7$ cells. **Right:** $7^2=49$.',
          '**Wrong:** $2^5=5^2=25$. **Why:** Base and exponent do different jobs. **Check:** $2^5=2\\cdot2\\cdot2\\cdot2\\cdot2=32$. **Right:** $32$.',
        ] },

        { t: 'h', text: '3. Sums under a power or a root' },
        { t: 'pitfalls', items: [
          '**Wrong:** $(a+b)^2=a^2+b^2$. **Why:** $(a+b)^2=(a+b)(a+b)$ has four partial products. **Check:** $(3+4)^2=49$, but $3^2+4^2=25$. **Right:** $(a+b)^2=a^2+2ab+b^2$, so $9+24+16=49$.',
          '**Wrong:** $\\sqrt{a+b}=\\sqrt a+\\sqrt b$. **Check:** $\\sqrt{9+16}=\\sqrt{25}=5$, but $\\sqrt9+\\sqrt{16}=3+4=7$. **Right:** work out the sum under the root first. You may split a root only over **products and quotients**: $\\sqrt{9\\cdot16}=\\sqrt9\\cdot\\sqrt{16}=12$.',
          '**Wrong:** $\\sqrt{a^2+b^2}=a+b$. **Check:** $\\sqrt{3^2+4^2}=\\sqrt{25}=5$, not $7$. **Right:** square first, then add, then take the root. If you forget the root you get $25$.',
        ] },

        { t: 'h', text: '4. Roots' },
        { t: 'pitfalls', items: [
          '**Wrong:** $\\sqrt{49}=24.5$ (“root means half”). **Check:** $24.5\\cdot24.5\\neq49$. **Right:** $\\sqrt{49}=7$, since $7\\cdot7=49$.',
          '**Wrong:** $\\sqrt{16}=\\pm4$. **Why:** The radical sign stands for the non-negative value. **Right:** $\\sqrt{16}=4$; the equation $x^2=16$ however has the solutions $4$ and $-4$.',
          '**Wrong:** $\\sqrt[3]{-8}=2$ or “undefined”. **Check:** $(-2)^3=-8$. **Right:** $\\sqrt[3]{-8}=-2$. Only the **square root** of a negative number does not exist.',
          '**Wrong:** $\\sqrt{\\frac{9}{16}}=\\frac{9}{4}$. **Why:** You took the root of the denominator only. **Check:** $\\left(\\frac94\\right)^2\\neq\\frac9{16}$. **Right:** $\\frac34$.',
        ] },

        { t: 'h', text: '5. Laws of exponents' },
        { t: 'pitfalls', items: [
          '**Wrong:** $2^3\\cdot2^4=2^{12}$. **Check:** $8\\cdot16=128$, but $2^{12}=4096$. **Right:** when multiplying powers you add the exponents: $2^7=128$.',
          '**Wrong:** $(2^3)^4=2^7$. **Check:** $(2^3)^4=8\\cdot8\\cdot8\\cdot8=4096$, not $128$. **Right:** power of a power: multiply the exponents: $2^{12}=4096$.',
          '**Wrong:** $3^7:3^2=3^{3.5}$ or $3^9$. **Right:** when dividing you subtract the exponents: $3^5=243$. Check: $2187:9=243$.',
          '**Wrong:** $2^3\\cdot2^4=4^7$. **Why:** when multiplying, the base stays. **Right:** $2^7$.',
          '**Wrong:** $2^3\\cdot3^2=6^5$. **Why:** the laws need the **same base**. **Check:** $8\\cdot9=72$, but $6^5=7776$. **Right:** work out $72$.',
          '**Wrong:** $2^3+2^4=2^7$. **Check:** $8+16=24$, but $2^7=128$. **Right:** there is no exponent law for sums. Work out each power: $24$.',
        ] },

        { t: 'h', text: '6. Negative and fractional exponents' },
        { t: 'pitfalls', items: [
          '**Wrong:** $2^{-3}=-8$ or $-6$. **Why:** the minus in the exponent is a reciprocal, not a sign. **Check:** a power of a positive number is positive. **Right:** $2^{-3}=\\frac18$.',
          '**Wrong:** $\\left(\\frac23\\right)^{-2}=\\frac49$. **Why:** the fraction must be flipped. **Check:** $\\left(\\frac23\\right)^{-1}=\\frac32$. **Right:** $\\frac94$.',
          '**Wrong:** $25^{\\frac12}=12.5$. **Check:** $12.5^2=156.25$. **Right:** $25^{\\frac12}=\\sqrt{25}=5$.',
          '**Wrong:** $8^{\\frac23}=\\sqrt{8^3}$ (numerator and denominator swapped). **Why:** the denominator is the root index. **Right:** $8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=4$.',
          '**Wrong:** $25^{-\\frac12}=5$. **Why:** the minus means the reciprocal. **Right:** $\\frac15$.',
        ] },

        { t: 'try', items: ['$-4^2$', '$\\sqrt{6^2+8^2}$', '$(1+2)^2$'], solution: '−16 · 10 · 9' },
      ],
    },
  },
];
