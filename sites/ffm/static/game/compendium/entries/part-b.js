// Content of entries CONTENT_B: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_B = [
  {
    id: 'c2-einmaleins-gross',
    keywords: {
      de: ['großes einmaleins', 'einmaleins bis 15', 'malnehmen', 'mal rechnen', 'multiplizieren', 'malaufgaben',
        'basics math', 'rechentricks', 'verdoppeln', 'halbieren', 'zerlegen', 'mal 11', 'mal 15', 'einmaleins lernen',
        'kopfrechnen', 'endziffernprobe'],
      en: ['big times table', 'times table to 15', 'multiplication table', 'multiply', 'times tables', 'basics math',
        'mental math', 'doubling and halving', 'split the factor', 'times 11', 'times 15', 'multiplication tricks',
        'check last digit'],
    },
    related: ['c1-einmaleins', 'c2-quadratzahlen', 'c0-spickzettel-zahlen'],
    body: {
      de: [
        { t: 'lead', text: 'Das große Einmaleins reicht bis $15 \\cdot 15$. Du musst nicht alle 225 Aufgaben auswendig kennen: Wenn du die Zahlen **zerlegst**, **verdoppelst** und **halbierst**, kommst du immer ans Ziel.' },
        { t: 'p', text: 'Im Übungsmodus „Basics Math“ kannst du die Reihen bis 15 trainieren. Die Reihen bis 10 kennst du schon aus dem kleinen Einmaleins. Neu sind die Reihen von 11 bis 15.' },

        { t: 'h', text: 'Trick 1: Zerlegen' },
        { t: 'p', text: 'Zerlege einen Faktor in 10 und den Rest. Dann rechnest du zwei leichte Aufgaben und zählst die Ergebnisse zusammen.' },
        { t: 'math', tex: '13\\cdot14=13\\cdot10+13\\cdot4=130+52=182' },
        { t: 'fig', id: 'areaSplit', args: { a: 14, b: 13, cutA: 10 },
          caption: 'Das Rechteck mit 13 Reihen und 14 Spalten, bei 10 durchgeschnitten: $13 \\cdot 10 = 130$ und $13 \\cdot 4 = 52$.' },
        { t: 'p', text: '*Warum funktioniert das?* Ein Rechteck aus 13 Reihen mit je 14 Punkten lässt sich in zwei Teile schneiden: 13 Reihen mit 10 Punkten und 13 Reihen mit 4 Punkten. Zusammen sind es genau so viele Punkte wie vorher.' },
        { t: 'p', text: 'Noch ein Beispiel: $12 \\cdot 15 = 12 \\cdot 10 + 12 \\cdot 5 = 120 + 60 = 180$.' },

        { t: 'h', text: 'Trick 2: Verdoppeln und halbieren' },
        { t: 'p', text: 'Halbiere einen Faktor und verdopple den anderen. Das Ergebnis bleibt gleich, und die Aufgabe wird oft viel leichter.' },
        { t: 'math', tex: '12\\cdot15=6\\cdot30=180' },
        { t: 'p', text: 'Auch $14 \\cdot 15 = 7 \\cdot 30 = 210$ geht so. Für die 14 hilft außerdem: **mal 14 ist das Doppelte von mal 7.** Es gilt $13 \\cdot 14 = 2 \\cdot 91 = 182$.' },

        { t: 'h', text: 'Trick 3: Die Reihen mit 11, 12 und 15' },
        { t: 'list', items: [
          '**Mal 11:** Rechne mal 10 und addiere die Zahl noch einmal. $13 \\cdot 11 = 130 + 13 = 143$. Für eine zweistellige Zahl mit der Quersumme unter 10 geht es noch schneller: Schreibe die Quersumme in die Mitte. Aus 1 _ 3 wird $1\\,(1+3)\\,3 = 143$.',
          '**Mal 12:** Rechne mal 10 und mal 2 und addiere. $13 \\cdot 12 = 130 + 26 = 156$.',
          '**Mal 15:** Rechne mal 10 und addiere die Hälfte davon. $14 \\cdot 15 = 140 + 70 = 210$ und $13 \\cdot 15 = 130 + 65 = 195$.',
        ] },

        { t: 'h', text: 'Trick 4: Nachbarn und Quadrate' },
        { t: 'p', text: 'Aufgaben wie $13 \\cdot 14$ liegen direkt neben einer Quadratzahl. Es gilt $13 \\cdot 14 = 13 \\cdot 13 + 13 = 169 + 13 = 182$. Die Quadratzahlen findest du im Eintrag „Quadratzahlen und ihre Wurzeln“.' },

        { t: 'table', head: ['×', '11', '12', '13', '14', '15'], rows: [
          ['**11**', '121', '132', '143', '154', '165'],
          ['**12**', '132', '144', '156', '168', '180'],
          ['**13**', '143', '156', '169', '182', '195'],
          ['**14**', '154', '168', '182', '196', '210'],
          ['**15**', '165', '180', '195', '210', '225'],
        ], caption: 'Die neuen Reihen von 11 bis 15. Die Tabelle ist an der Diagonalen gespiegelt: $13 \\cdot 14$ und $14 \\cdot 13$ sind dasselbe.' },

        { t: 'h', text: 'Die Probe: Endziffer und Schätzung' },
        { t: 'p', text: 'Die letzte Ziffer des Ergebnisses kommt nur von den letzten Ziffern der Faktoren: $3 \\cdot 4 = 12$, also endet $13 \\cdot 14$ auf 2. Das stimmt mit 182 überein. Zusätzlich schätzt du: $13 \\cdot 14$ liegt zwischen $10 \\cdot 14 = 140$ und $15 \\cdot 14 = 210$.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Eine Reihe daneben gegriffen: Bei $13 \\cdot 14$ stehen 168 ($12 \\cdot 14$), 196 ($14 \\cdot 14$), 169 ($13 \\cdot 13$) und 195 ($13 \\cdot 15$) als falsche Antworten bereit. Ein Faktor ist dann um 1 zu klein oder zu groß. Die Endziffernprobe fängt das ab: 168 endet auf 8, aber $3 \\cdot 4$ endet auf 2.',
          'Um 1 verrechnet: 181 oder 183 statt 182. Meist ist beim Zusammenzählen von 130 und 52 etwas schiefgegangen. Rechne die Teilaufgaben noch einmal einzeln.',
          'Beim Zerlegen den Rest vergessen: $13 \\cdot 14 = 130 + 4 = 134$ ist falsch. Die 13 muss auch mit der 4 malgenommen werden: $13 \\cdot 4 = 52$.',
          'Beim Halbieren und Verdoppeln nur einen Faktor verändert: $12 \\cdot 15 = 6 \\cdot 15$ ist falsch. Es muss $6 \\cdot 30$ heißen.',
        ] },

        { t: 'try', items: ['$12 \\cdot 13$', '$14 \\cdot 15$', '$13 \\cdot 11$'], solution: '156 · 210 · 143' },
      ],
      en: [
        { t: 'lead', text: 'The big times table goes up to $15 \\cdot 15$. You do not have to memorize all 225 facts: if you **split** numbers, **double** and **halve**, you can always work it out.' },
        { t: 'p', text: 'In the practice mode “Basics Math” you can train the tables up to 15. You already know the tables up to 10 from the small times table. What is new are the tables from 11 to 15.' },

        { t: 'h', text: 'Trick 1: Splitting' },
        { t: 'p', text: 'Split one factor into 10 and the rest. Then you do two easy problems and add the results.' },
        { t: 'math', tex: '13\\cdot14=13\\cdot10+13\\cdot4=130+52=182' },
        { t: 'fig', id: 'areaSplit', args: { a: 14, b: 13, cutA: 10 },
          caption: 'The rectangle of 13 rows and 14 columns, cut at 10: $13 \\cdot 10 = 130$ and $13 \\cdot 4 = 52$.' },
        { t: 'p', text: '*Why does it work?* A rectangle of 13 rows with 14 dots each can be cut into two pieces: 13 rows of 10 dots and 13 rows of 4 dots. Together they hold exactly as many dots as before.' },
        { t: 'p', text: 'One more example: $12 \\cdot 15 = 12 \\cdot 10 + 12 \\cdot 5 = 120 + 60 = 180$.' },

        { t: 'h', text: 'Trick 2: Doubling and halving' },
        { t: 'p', text: 'Halve one factor and double the other. The result stays the same, and the problem often gets much easier.' },
        { t: 'math', tex: '12\\cdot15=6\\cdot30=180' },
        { t: 'p', text: '$14 \\cdot 15 = 7 \\cdot 30 = 210$ works the same way. For 14 there is another help: **times 14 is double times 7.** So $13 \\cdot 14 = 2 \\cdot 91 = 182$.' },

        { t: 'h', text: 'Trick 3: The tables of 11, 12 and 15' },
        { t: 'list', items: [
          '**Times 11:** Multiply by 10 and add the number once more. $13 \\cdot 11 = 130 + 13 = 143$. For a two-digit number whose digits add up to less than 10 there is an even faster way: put the digit sum in the middle. From 1 _ 3 you get $1\\,(1+3)\\,3 = 143$.',
          '**Times 12:** Multiply by 10 and by 2 and add. $13 \\cdot 12 = 130 + 26 = 156$.',
          '**Times 15:** Multiply by 10 and add half of that. $14 \\cdot 15 = 140 + 70 = 210$ and $13 \\cdot 15 = 130 + 65 = 195$.',
        ] },

        { t: 'h', text: 'Trick 4: Neighbors and squares' },
        { t: 'p', text: 'Problems like $13 \\cdot 14$ sit right next to a square number. $13 \\cdot 14 = 13 \\cdot 13 + 13 = 169 + 13 = 182$. You find the squares in the entry “Square numbers and their roots”.' },

        { t: 'table', head: ['×', '11', '12', '13', '14', '15'], rows: [
          ['**11**', '121', '132', '143', '154', '165'],
          ['**12**', '132', '144', '156', '168', '180'],
          ['**13**', '143', '156', '169', '182', '195'],
          ['**14**', '154', '168', '182', '196', '210'],
          ['**15**', '165', '180', '195', '210', '225'],
        ], caption: 'The new tables from 11 to 15. The table is a mirror image along the diagonal: $13 \\cdot 14$ and $14 \\cdot 13$ are the same.' },

        { t: 'h', text: 'Checking: last digit and estimate' },
        { t: 'p', text: 'The last digit of the result depends only on the last digits of the factors: $3 \\cdot 4 = 12$, so $13 \\cdot 14$ ends in 2. That matches 182. You can also estimate: $13 \\cdot 14$ lies between $10 \\cdot 14 = 140$ and $15 \\cdot 14 = 210$.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Picking the wrong neighbor: for $13 \\cdot 14$ the wrong buttons include 168 ($12 \\cdot 14$), 196 ($14 \\cdot 14$), 169 ($13 \\cdot 13$) and 195 ($13 \\cdot 15$). One factor is 1 too small or too big. The last-digit check catches this: 168 ends in 8, but $3 \\cdot 4$ ends in 2.',
          'Off by 1: 181 or 183 instead of 182. Usually something went wrong when adding 130 and 52. Redo the small problems one by one.',
          'Forgetting the rest when splitting: $13 \\cdot 14 = 130 + 4 = 134$ is wrong. The 13 must also be multiplied by the 4: $13 \\cdot 4 = 52$.',
          'Changing only one factor when halving and doubling: $12 \\cdot 15 = 6 \\cdot 15$ is wrong. It must be $6 \\cdot 30$.',
        ] },

        { t: 'try', items: ['$12 \\cdot 13$', '$14 \\cdot 15$', '$13 \\cdot 11$'], solution: '156 · 210 · 143' },
      ],
    },
  },

  {
    id: 'c2-quadratzahlen',
    keywords: {
      de: ['quadratzahlen', 'quadrieren', 'zum quadrat', 'hoch 2', 'wurzel', 'wurzel ziehen', 'quadratwurzel',
        'zahl mal sich selbst', 'hoch zwei', 'potenz', 'basics math', 'endziffer', 'quadrat von 15', 'wurzeln bis 15',
        'binomische formel'],
      en: ['square numbers', 'squares', 'squaring', 'square root', 'root', 'number times itself', 'to the power of 2',
        'perfect squares', 'basics math', 'last digit', 'squares up to 15', 'exponent 2'],
    },
    related: ['c2-einmaleins-gross', 'c2-potenzen', 'c2-wurzeln'],
    body: {
      de: [
        { t: 'lead', text: 'Eine **Quadratzahl** ist eine Zahl mal sich selbst: $n^2 = n \\cdot n$. Die **Wurzel** macht das rückgängig: $\\sqrt{144} = 12$, weil $12^2 = 144$.' },

        { t: 'h', text: 'Warum heißt das „Quadrat“?' },
        { t: 'p', text: 'Lege $5 \\cdot 5$ Punkte in ein Quadrat: 5 Reihen mit je 5 Punkten. Das sind 25 Punkte. Deshalb liest man $5^2$ als „fünf zum Quadrat“.' },
        { t: 'fig', id: 'squares', args: { n: 5, markL: true },
          caption: 'Von $4^2 = 16$ zu $5^2 = 25$ kommen 9 Punkte dazu: eine Reihe und eine Spalte, zusammen $2 \\cdot 5 - 1 = 9$.' },
        { t: 'p', text: 'Daraus folgt ein Muster: Von einer Quadratzahl zur nächsten wächst der Abstand um jeweils 2.' },
        { t: 'math', tex: 'n^2=(n-1)^2+2n-1' },
        { t: 'p', text: 'Beispiel: $13^2 = 12^2 + 25 = 144 + 25 = 169$. Du kannst auch die ungeraden Zahlen addieren: $1 + 3 + 5 + 7 + 9 = 25$.' },

        { t: 'table', head: ['$n$', '$n^2$', 'Zuwachs $2n-1$'], rows: [
          ['2', '4', '3'], ['3', '9', '5'], ['4', '16', '7'], ['5', '25', '9'], ['6', '36', '11'],
          ['7', '49', '13'], ['8', '64', '15'], ['9', '81', '17'], ['10', '100', '19'], ['11', '121', '21'],
          ['12', '144', '23'], ['13', '169', '25'], ['14', '196', '27'], ['15', '225', '29'],
        ], caption: 'Die Quadratzahlen von 2 bis 15. Diese Werte fragt das Spiel ab. Die letzte Spalte zeigt, wie viel zum Vorgänger dazukommt.' },

        { t: 'h', text: 'Tricks zum Ausrechnen' },
        { t: 'list', items: [
          '**Zahlen mit 5 am Ende:** Rechne die Zehnerziffer mal ihrer Nachfolgerin und hänge 25 an. $15^2$: $1 \\cdot 2 = 2$, dann 25, also 225.',
          '**Zahlen von 11 bis 15:** Zerlege in 10 und den Rest $b$: $(10+b)^2 = 100 + 20b + b^2$. Das ist die erste binomische Formel. $13^2 = 100 + 60 + 9 = 169$ und $14^2 = 100 + 80 + 16 = 196$.',
          '**Vom Nachbarn:** $14^2 = 13^2 + 27 = 169 + 27 = 196$.',
        ] },
        { t: 'fig', id: 'areaSplit', args: { a: 15, b: 15, cutA: 10, cutB: 10 },
          caption: 'Das Quadrat $15 \\cdot 15$, bei 10 in beide Richtungen geschnitten: $100 + 50 + 50 + 25 = 225$.' },

        { t: 'h', text: 'Wurzeln: rückwärts denken' },
        { t: 'p', text: 'Bei $\\sqrt{196}$ fragst du: Welche Zahl mal sich selbst gibt 196? Die Endziffer hilft: Eine Quadratzahl endet nur auf 0, 1, 4, 5, 6 oder 9, **nie** auf 2, 3, 7 oder 8. Und die Endziffer 6 kommt nur von Zahlen, die auf 4 oder 6 enden. Wegen $10^2 = 100$ und $20^2 = 400$ liegt die Wurzel zwischen 10 und 20. Also ist es 14 oder 16. Wegen $15^2 = 225 > 196$ ist es 14.' },
        { t: 'note', text: 'Die Wurzel ist die nichtnegative Zahl: $\\sqrt{144} = 12$. Zwar ist auch $(-12)^2 = 144$, aber das Zeichen $\\sqrt{\\ }$ meint nur die positive Lösung.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Verdoppelt statt quadriert:** $12^2 = 24$ ist falsch. Die Hochzahl 2 heißt: die Zahl zweimal als Faktor, $12 \\cdot 12 = 144$.',
          '**Die Nachbarin erwischt:** Bei $12^2$ stehen 121 ($11^2$) und 169 ($13^2$) als falsche Antworten bereit. Auch $12 \\cdot 13 = 156$ und $12 \\cdot 11 = 132$ sind nah dran. Prüfe mit der Endziffer: 144 endet auf 4, weil $2 \\cdot 2 = 4$.',
          '**Zu groß gedacht:** $12^3 = 1728$ ist keine Quadratzahl. Bei der Hochzahl 2 sind es zwei Faktoren, nicht drei.',
          '**Zahl neben der Quadratzahl:** 143 und 145 sehen aus wie 144, sind aber keine Quadratzahlen. Bei $\\sqrt{\\square} = 12$ muss genau 144 hineinpassen.',
          '**Wurzel und Quadrat verwechselt:** $\\sqrt{144} = 72$ (halbiert) oder $\\sqrt{144} = 24$ (verdoppelt) ist falsch. Probe: $12 \\cdot 12 = 144$. Auch die Nachbarn 11 und 13 fallen durch die Probe: $11^2 = 121$ und $13^2 = 169$.',
        ] },

        { t: 'try', items: ['$13^2$', '$\\sqrt{196}$', 'Welche Zahl hat das Quadrat 121?'], solution: '169 · 14 · 11' },
      ],
      en: [
        { t: 'lead', text: 'A **square number** is a number times itself: $n^2 = n \\cdot n$. The **square root** undoes that: $\\sqrt{144} = 12$, because $12^2 = 144$.' },

        { t: 'h', text: 'Why is it called “square”?' },
        { t: 'p', text: 'Lay out $5 \\cdot 5$ dots in a square: 5 rows of 5 dots. That is 25 dots. This is why $5^2$ is read “five squared”.' },
        { t: 'fig', id: 'squares', args: { n: 5, markL: true },
          caption: 'From $4^2 = 16$ to $5^2 = 25$, 9 dots are added: one row and one column, $2 \\cdot 5 - 1 = 9$ together.' },
        { t: 'p', text: 'This gives a pattern: from one square number to the next, the step grows by 2 each time.' },
        { t: 'math', tex: 'n^2=(n-1)^2+2n-1' },
        { t: 'p', text: 'Example: $13^2 = 12^2 + 25 = 144 + 25 = 169$. You can also add up the odd numbers: $1 + 3 + 5 + 7 + 9 = 25$.' },

        { t: 'table', head: ['$n$', '$n^2$', 'Step $2n-1$'], rows: [
          ['2', '4', '3'], ['3', '9', '5'], ['4', '16', '7'], ['5', '25', '9'], ['6', '36', '11'],
          ['7', '49', '13'], ['8', '64', '15'], ['9', '81', '17'], ['10', '100', '19'], ['11', '121', '21'],
          ['12', '144', '23'], ['13', '169', '25'], ['14', '196', '27'], ['15', '225', '29'],
        ], caption: 'The square numbers from 2 to 15. These are the values the game asks. The last column shows how much is added to the previous square.' },

        { t: 'h', text: 'Tricks for working them out' },
        { t: 'list', items: [
          '**Numbers ending in 5:** Multiply the tens digit by the next number up and attach 25. $15^2$: $1 \\cdot 2 = 2$, then 25, so 225.',
          '**Numbers from 11 to 15:** Split into 10 and the rest $b$: $(10+b)^2 = 100 + 20b + b^2$. This is the first binomial formula. $13^2 = 100 + 60 + 9 = 169$ and $14^2 = 100 + 80 + 16 = 196$.',
          '**From the neighbor:** $14^2 = 13^2 + 27 = 169 + 27 = 196$.',
        ] },
        { t: 'fig', id: 'areaSplit', args: { a: 15, b: 15, cutA: 10, cutB: 10 },
          caption: 'The square $15 \\cdot 15$, cut at 10 in both directions: $100 + 50 + 50 + 25 = 225$.' },

        { t: 'h', text: 'Roots: think backwards' },
        { t: 'p', text: 'For $\\sqrt{196}$ you ask: which number times itself gives 196? The last digit helps: a square number ends only in 0, 1, 4, 5, 6 or 9, **never** in 2, 3, 7 or 8. And the last digit 6 only comes from numbers ending in 4 or 6. Since $10^2 = 100$ and $20^2 = 400$, the root lies between 10 and 20. So it is 14 or 16. Because $15^2 = 225 > 196$, it is 14.' },
        { t: 'note', text: 'The root is the non-negative number: $\\sqrt{144} = 12$. It is true that $(-12)^2 = 144$ too, but the sign $\\sqrt{\\ }$ means only the positive solution.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Doubled instead of squared:** $12^2 = 24$ is wrong. The exponent 2 means the number twice as a factor, $12 \\cdot 12 = 144$.',
          '**Picking the neighbor:** for $12^2$ the wrong buttons include 121 ($11^2$) and 169 ($13^2$). Also $12 \\cdot 13 = 156$ and $12 \\cdot 11 = 132$ are close. Check the last digit: 144 ends in 4, because $2 \\cdot 2 = 4$.',
          '**Thinking too big:** $12^3 = 1728$ is not a square number. With the exponent 2 there are two factors, not three.',
          '**A number next to a square:** 143 and 145 look like 144 but are not square numbers. In $\\sqrt{\\square} = 12$ exactly 144 must go in.',
          '**Mixing up root and square:** $\\sqrt{144} = 72$ (halved) or $\\sqrt{144} = 24$ (doubled) is wrong. Check: $12 \\cdot 12 = 144$. The neighbors 11 and 13 fail the check too: $11^2 = 121$ and $13^2 = 169$.',
        ] },

        { t: 'try', items: ['$13^2$', '$\\sqrt{196}$', 'Which number has the square 121?'], solution: '169 · 14 · 11' },
      ],
    },
  },
];
