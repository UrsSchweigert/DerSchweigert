// Content of entries CONTENT_E: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.
// String.raw keeps the TeX backslashes single; no text below contains a backtick or a dollar-brace.
const r = String.raw;

export const CONTENT_E = [
  // ------------------------------------------------------------------ c2-wurzeln-vereinfachen
  {
    id: 'c2-wurzeln-vereinfachen',
    keywords: {
      de: ['wurzel vereinfachen', 'teilweise radizieren', 'teilweises wurzelziehen', 'quadratzahl herausziehen', 'wurzel zerlegen',
        'faktor vor die wurzel', 'faktor aus der wurzel ziehen', 'gleichartige wurzeln', 'wurzeln addieren', 'wurzeln subtrahieren',
        'wurzel zusammenfassen', 'radikand', 'wurzel 72', 'sechs wurzel zwei', 'koeffizient'],
      en: ['simplify square root', 'simplifying radicals', 'pull out of the root', 'square factor', 'like radicals', 'add radicals',
        'subtract radicals', 'combine radicals', 'radicand', 'coefficient', 'square root of 72', 'surd'],
    },
    related: ['c2-wurzeln', 'c2-quadratzahlen', 'c2-nenner-rational', 'c2-gemischte-terme'],
    body: {
      de: [
        { t: 'lead', text: r`Steckt in der Zahl unter der Wurzel eine **Quadratzahl als Faktor**, darfst du ihre Wurzel vor die Wurzel ziehen: $\sqrt{72}=6\sqrt2$. Wurzeln mit **gleichem Radikanden** fasst du wie gleichartige Terme zusammen.` },

        { t: 'h', text: '1. Eine Quadratzahl herausziehen' },
        { t: 'p', text: r`Für nicht negative Zahlen $a$ und $b$ gilt $\sqrt{a\cdot b}=\sqrt a\cdot\sqrt b$. Warum? Beide Seiten sind nicht negativ, und quadriert ergeben beide $a\cdot b$. Du zerlegst also den Radikanden so, dass ein Faktor eine Quadratzahl ist, und ziehst aus ihm die Wurzel.` },
        { t: 'math', tex: r`\sqrt{72}=\sqrt{36\cdot 2}=\sqrt{36}\cdot\sqrt2=6\sqrt2` },
        { t: 'fig', id: 'specialTriangle', args: { kind: 45, labels: { leg: '6', hyp: '6√2' } },
          caption: r`Die Diagonale eines Quadrats mit Seite $6$ ist $\sqrt{6^2+6^2}=\sqrt{72}$, und sie ist $6\sqrt2$ lang.` },
        { t: 'p', text: r`Man sagt dazu **teilweises Radizieren**. Du bist fertig, wenn unter der Wurzel **keine Quadratzahl größer als 1** mehr als Faktor steckt. Dann ist $\sqrt{2}$, $\sqrt3$, $\sqrt5$, $\sqrt6$, $\sqrt7$ oder $\sqrt{10}$ nicht weiter zu vereinfachen. Die Zahl $6$ vor der Wurzel heißt **Koeffizient**; $6\sqrt2$ bedeutet $6\cdot\sqrt2$.` },

        { t: 'h', text: 'Quadratzahlen als Faktor erkennen' },
        { t: 'table', head: ['Quadratzahl', 'mal 2', 'mal 3', 'mal 5'],
          rows: [
            ['4 (2²)', r`$\sqrt8=2\sqrt2$`, r`$\sqrt{12}=2\sqrt3$`, r`$\sqrt{20}=2\sqrt5$`],
            ['9 (3²)', r`$\sqrt{18}=3\sqrt2$`, r`$\sqrt{27}=3\sqrt3$`, r`$\sqrt{45}=3\sqrt5$`],
            ['16 (4²)', r`$\sqrt{32}=4\sqrt2$`, r`$\sqrt{48}=4\sqrt3$`, r`$\sqrt{80}=4\sqrt5$`],
            ['25 (5²)', r`$\sqrt{50}=5\sqrt2$`, r`$\sqrt{75}=5\sqrt3$`, r`$\sqrt{125}=5\sqrt5$`],
            ['36 (6²)', r`$\sqrt{72}=6\sqrt2$`, r`$\sqrt{108}=6\sqrt3$`, r`$\sqrt{180}=6\sqrt5$`],
            ['49 (7²)', r`$\sqrt{98}=7\sqrt2$`, r`$\sqrt{147}=7\sqrt3$`, r`$\sqrt{245}=7\sqrt5$`],
          ],
          caption: 'Wenn du diese Tabelle im Kopf hast, siehst du die Zerlegung sofort.' },
        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          'Probiere die Quadratzahlen **von der größten abwärts**: 49, 36, 25, 16, 9, 4. Die erste, die in den Radikanden passt, ist die richtige.',
          r`Du hast die größte Quadratzahl nicht gleich gefunden? Kein Problem, du kannst in Schritten arbeiten: $\sqrt{72}=\sqrt{4\cdot18}=2\sqrt{18}=2\cdot3\sqrt2=6\sqrt2$.`,
          'Teilbarkeit hilft: Ist der Radikand durch 4 teilbar, kannst du eine 2 herausziehen. Durch 9 teilbar: eine 3. Durch 25 teilbar: eine 5.',
          r`**Probe:** Rechne rückwärts. $6\sqrt2$ ergibt $\sqrt{36\cdot2}=\sqrt{72}$. Der Koeffizient geht **quadriert** zurück unter die Wurzel.`,
        ] },

        { t: 'h', text: '2. Der Koeffizient: „Welche Zahl gehört vor die Wurzel?“' },
        { t: 'p', text: r`Im Spiel steht manchmal $\sqrt{98}=\;?\,\sqrt2$. Dann suchst du nur den Koeffizienten. Es gilt $98=49\cdot2$, also $\sqrt{98}=7\sqrt2$. Gesucht ist $7$, die **Wurzel** der Quadratzahl, nicht die Quadratzahl selbst.` },

        { t: 'h', text: '3. Wurzeln addieren und subtrahieren' },
        { t: 'p', text: r`Nur Wurzeln mit **gleichem Radikanden** darfst du zusammenfassen, genau wie $3x+4x=7x$. Vereinfache deshalb zuerst jede Wurzel und prüfe dann, ob die Radikanden gleich sind.` },
        { t: 'math', tex: r`3\sqrt2+\sqrt{32}-\sqrt8=3\sqrt2+4\sqrt2-2\sqrt2=(3+4-2)\sqrt2=5\sqrt2` },
        { t: 'math', tex: r`\sqrt{12}+\sqrt{27}=2\sqrt3+3\sqrt3=5\sqrt3` },
        { t: 'p', text: r`Der Radikand $2$ oder $3$ bleibt dabei **unverändert**. Nur die Koeffizienten werden gerechnet. Steht im Spiel $3\sqrt2+\,?\,=7\sqrt2$, so ist die fehlende Zahl $4\sqrt2$, denn $7-3=4$.` },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          r`**Radikanden zusammenzählen:** $\sqrt{18}+\sqrt{32}-\sqrt8$ wird zu $\sqrt{42}$. Das ist falsch, denn $\sqrt a+\sqrt b\neq\sqrt{a+b}$. Die richtige Rechnung ist $3\sqrt2+4\sqrt2-2\sqrt2=5\sqrt2$.`,
          r`**Das Quadrat statt der Wurzel herausziehen:** $\sqrt{72}=36\sqrt2$. Aus $36$ musst du die Wurzel ziehen: $\sqrt{36}=6$.`,
          r`**Die Wurzel wegrechnen:** $\sqrt{72}=6\cdot2=12$ ist falsch. Die $2$ steht weiter unter der Wurzel, $6\sqrt2\approx8{,}49$, nicht $12$.`,
          r`**Falsch zerlegt:** Der Koeffizient ist um 1 zu groß oder zu klein ($7\sqrt2$ oder $5\sqrt2$ statt $6\sqrt2$) oder der Rest ist falsch ($6\sqrt3$). Mach die Probe: $6^2\cdot 2=72$.`,
          r`**Koeffizient und Radikand vertauscht:** $2\sqrt6$ ist nicht $6\sqrt2$. Der Koeffizient kommt aus der Quadratzahl, der Rest bleibt unter der Wurzel.`,
          r`**Unterschiedliche Radikanden vermischt:** $2\sqrt2+3\sqrt3=5\sqrt5$ ist falsch. Das wäre wie $2x+3y=5xy$. Solche Terme lassen sich nicht zusammenfassen.`,
          r`**Radikand verändert:** $5\sqrt3$ statt $5\sqrt2$. Beim Zusammenfassen bleibt der Radikand genau so, wie er ist.`,
          r`**Alle Koeffizienten quadriert addiert:** $3\sqrt2+4\sqrt2$ wird zu $25\sqrt2$. Koeffizienten werden nur **addiert**: $3+4=7$.`,
        ] },

        { t: 'try', items: [r`$\sqrt{48}$`, r`$\sqrt{98}=\;?\,\sqrt2$`, r`$\sqrt{50}+\sqrt8-\sqrt2$`],
          solution: r`$4\sqrt3$ · 7 · $6\sqrt2$ (denn $5\sqrt2+2\sqrt2-\sqrt2$)` },
      ],
      en: [
        { t: 'lead', text: r`If the number under the root has a **perfect square as a factor**, you can take its root out in front: $\sqrt{72}=6\sqrt2$. Roots with the **same radicand** combine like similar terms.` },

        { t: 'h', text: '1. Pulling out a square factor' },
        { t: 'p', text: r`For non-negative $a$ and $b$ we have $\sqrt{a\cdot b}=\sqrt a\cdot\sqrt b$. Why? Both sides are non-negative and both square to $a\cdot b$. So split the radicand so that one factor is a perfect square, and take the root of that factor.` },
        { t: 'math', tex: r`\sqrt{72}=\sqrt{36\cdot 2}=\sqrt{36}\cdot\sqrt2=6\sqrt2` },
        { t: 'fig', id: 'specialTriangle', args: { kind: 45, labels: { leg: '6', hyp: '6√2' } },
          caption: r`The diagonal of a square with side $6$ is $\sqrt{6^2+6^2}=\sqrt{72}$, and it is $6\sqrt2$ long.` },
        { t: 'p', text: r`You are finished when **no perfect square greater than 1** is left as a factor under the root. Then $\sqrt2$, $\sqrt3$, $\sqrt5$, $\sqrt6$, $\sqrt7$ or $\sqrt{10}$ cannot be simplified any more. The $6$ in front is the **coefficient**; $6\sqrt2$ means $6\cdot\sqrt2$.` },

        { t: 'h', text: 'Spotting square factors' },
        { t: 'table', head: ['Perfect square', 'times 2', 'times 3', 'times 5'],
          rows: [
            ['4 (2²)', r`$\sqrt8=2\sqrt2$`, r`$\sqrt{12}=2\sqrt3$`, r`$\sqrt{20}=2\sqrt5$`],
            ['9 (3²)', r`$\sqrt{18}=3\sqrt2$`, r`$\sqrt{27}=3\sqrt3$`, r`$\sqrt{45}=3\sqrt5$`],
            ['16 (4²)', r`$\sqrt{32}=4\sqrt2$`, r`$\sqrt{48}=4\sqrt3$`, r`$\sqrt{80}=4\sqrt5$`],
            ['25 (5²)', r`$\sqrt{50}=5\sqrt2$`, r`$\sqrt{75}=5\sqrt3$`, r`$\sqrt{125}=5\sqrt5$`],
            ['36 (6²)', r`$\sqrt{72}=6\sqrt2$`, r`$\sqrt{108}=6\sqrt3$`, r`$\sqrt{180}=6\sqrt5$`],
            ['49 (7²)', r`$\sqrt{98}=7\sqrt2$`, r`$\sqrt{147}=7\sqrt3$`, r`$\sqrt{245}=7\sqrt5$`],
          ],
          caption: 'Know this table and you will see the split at once.' },
        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          'Try the perfect squares **from the largest down**: 49, 36, 25, 16, 9, 4. The first one that divides the radicand is the right one.',
          r`Did not spot the largest square right away? Work in steps: $\sqrt{72}=\sqrt{4\cdot18}=2\sqrt{18}=2\cdot3\sqrt2=6\sqrt2$.`,
          'Divisibility helps: if the radicand is divisible by 4 you can pull out a 2; by 9, a 3; by 25, a 5.',
          r`**Check:** go backwards. $6\sqrt2$ gives $\sqrt{36\cdot2}=\sqrt{72}$. The coefficient goes back under the root **squared**.`,
        ] },

        { t: 'h', text: '2. The coefficient: “which number goes in front?”' },
        { t: 'p', text: r`Sometimes the game shows $\sqrt{98}=\;?\,\sqrt2$. Then you only need the coefficient. Since $98=49\cdot2$, we get $\sqrt{98}=7\sqrt2$. The answer is $7$, the **root** of the square, not the square itself.` },

        { t: 'h', text: '3. Adding and subtracting roots' },
        { t: 'p', text: r`You may only combine roots with the **same radicand**, just like $3x+4x=7x$. So simplify each root first, then check whether the radicands match.` },
        { t: 'math', tex: r`3\sqrt2+\sqrt{32}-\sqrt8=3\sqrt2+4\sqrt2-2\sqrt2=(3+4-2)\sqrt2=5\sqrt2` },
        { t: 'math', tex: r`\sqrt{12}+\sqrt{27}=2\sqrt3+3\sqrt3=5\sqrt3` },
        { t: 'p', text: r`The radicand $2$ or $3$ stays **unchanged**; only the coefficients are calculated. If the game shows $3\sqrt2+\,?\,=7\sqrt2$, the missing term is $4\sqrt2$, because $7-3=4$.` },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          r`**Adding the radicands:** $\sqrt{18}+\sqrt{32}-\sqrt8$ becomes $\sqrt{42}$. Wrong, because $\sqrt a+\sqrt b\neq\sqrt{a+b}$. The correct work is $3\sqrt2+4\sqrt2-2\sqrt2=5\sqrt2$.`,
          r`**Pulling out the square instead of its root:** $\sqrt{72}=36\sqrt2$. You must take the root of $36$: $\sqrt{36}=6$.`,
          r`**Making the root disappear:** $\sqrt{72}=6\cdot2=12$ is wrong. The $2$ stays under the root, and $6\sqrt2\approx8.49$, not $12$.`,
          r`**Splitting wrongly:** the coefficient is 1 too big or too small ($7\sqrt2$ or $5\sqrt2$ instead of $6\sqrt2$), or the rest is wrong ($6\sqrt3$). Check: $6^2\cdot 2=72$.`,
          r`**Swapping coefficient and radicand:** $2\sqrt6$ is not $6\sqrt2$. The coefficient comes from the square, the rest stays under the root.`,
          r`**Mixing different radicands:** $2\sqrt2+3\sqrt3=5\sqrt5$ is wrong. It is like $2x+3y=5xy$. These terms cannot be combined.`,
          r`**Changing the radicand:** $5\sqrt3$ instead of $5\sqrt2$. When combining, the radicand stays exactly as it is.`,
          r`**Squaring the coefficients and adding:** $3\sqrt2+4\sqrt2$ becomes $25\sqrt2$. Coefficients are only **added**: $3+4=7$.`,
        ] },

        { t: 'try', items: [r`$\sqrt{48}$`, r`$\sqrt{98}=\;?\,\sqrt2$`, r`$\sqrt{50}+\sqrt8-\sqrt2$`],
          solution: r`$4\sqrt3$ · 7 · $6\sqrt2$ (since $5\sqrt2+2\sqrt2-\sqrt2$)` },
      ],
    },
  },

  // ------------------------------------------------------------------ c2-nenner-rational
  {
    id: 'c2-nenner-rational',
    keywords: {
      de: ['nenner rational machen', 'nenner rationalisieren', 'wurzel im nenner', 'wurzel multiplizieren', 'wurzeln malnehmen',
        'wurzel mal wurzel', 'erweitern mit wurzel', 'bruch mit wurzel', 'wurzel a mal wurzel b', 'wurzel quadrat', 'doppelbruch wurzel',
        'sechs durch wurzel drei'],
      en: ['rationalise denominator', 'rationalize the denominator', 'root in denominator', 'multiply radicals', 'multiplying square roots',
        'product rule for roots', 'square root times square root', 'radical in denominator', 'surd', 'conjugate'],
    },
    related: ['c2-wurzeln-vereinfachen', 'c2-wurzeln', 'c2-erweitern-kuerzen', 'c2-gemischte-terme'],
    body: {
      de: [
        { t: 'lead', text: r`Wurzeln multiplizierst du, indem du die Radikanden multiplizierst: $\sqrt a\cdot\sqrt b=\sqrt{ab}$. Und weil $\sqrt a\cdot\sqrt a=a$ ist, kannst du eine Wurzel im Nenner **wegerweitern**: $\frac{6}{\sqrt3}=2\sqrt3$.` },

        { t: 'h', text: '1. Wurzeln multiplizieren' },
        { t: 'p', text: r`Für $a,b\ge0$ gilt $\sqrt a\cdot\sqrt b=\sqrt{a\cdot b}$. Begründung: Beide Seiten sind nicht negativ und ihre Quadrate sind gleich, nämlich $a\cdot b$. Es ist dieselbe Regel wie beim Vereinfachen, nur in die andere Richtung gelesen.` },
        { t: 'math', tex: r`\sqrt{11}\cdot\sqrt5=\sqrt{55}` },
        { t: 'p', text: r`Danach **vereinfachst** du, falls eine Quadratzahl im Radikanden steckt. Das Spiel erwartet die vereinfachte Form.` },
        { t: 'math', tex: r`\sqrt{12}\cdot\sqrt{19}=\sqrt{228}=\sqrt{4\cdot57}=2\sqrt{57}` },
        { t: 'math', tex: r`\sqrt2\cdot\sqrt{18}=\sqrt{36}=6` },
        { t: 'p', text: r`Im letzten Beispiel verschwindet die Wurzel ganz. Das passiert, wenn das Produkt eine Quadratzahl ist. Der wichtigste Sonderfall: $\sqrt a\cdot\sqrt a=(\sqrt a)^2=a$, zum Beispiel $\sqrt7\cdot\sqrt7=7$.` },
        { t: 'p', text: r`**Rückwärts:** Steht $\sqrt3\cdot\,?\,=\sqrt{21}$, dann ist die gesuchte Wurzel $\sqrt{21:3}=\sqrt7$.` },

        { t: 'h', text: '2. Den Nenner rational machen' },
        { t: 'p', text: r`Ein Bruch wie $\frac{6}{\sqrt3}$ hat eine irrationale Zahl im Nenner. Das ist unhandlich, deshalb schafft man sie weg. Du **erweiterst** den Bruch mit der Wurzel aus dem Nenner. Das ist erlaubt, denn $\frac{\sqrt3}{\sqrt3}=1$ ändert den Wert nicht.` },
        { t: 'math', tex: r`\frac{6}{\sqrt3}=\frac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{6\sqrt3}{3}=2\sqrt3` },
        { t: 'p', text: r`Im Nenner steht nun $\sqrt3\cdot\sqrt3=3$, eine rationale Zahl. Zum Schluss **kürzt** du den Koeffizienten gegen den Nenner (hier $6:3=2$). Das Spiel verlangt den vollständig gekürzten Bruch.` },
        { t: 'table', head: ['Aufgabe', 'Erweitern', 'Ergebnis'],
          rows: [
            [r`$\dfrac{4}{\sqrt3}$`, r`$\dfrac{4\sqrt3}{3}$`, r`$\dfrac{4\sqrt3}{3}$ (nichts zu kürzen)`],
            [r`$\dfrac{8}{\sqrt5}$`, r`$\dfrac{8\sqrt5}{5}$`, r`$\dfrac{8\sqrt5}{5}$`],
            [r`$\dfrac{10}{\sqrt6}$`, r`$\dfrac{10\sqrt6}{6}$`, r`$\dfrac{5\sqrt6}{3}$ (durch 2 gekürzt)`],
            [r`$\dfrac{12}{\sqrt2}$`, r`$\dfrac{12\sqrt2}{2}$`, r`$6\sqrt2$`],
            [r`$\dfrac{7}{\sqrt7}$`, r`$\dfrac{7\sqrt7}{7}$`, r`$\sqrt7$`],
          ],
          caption: 'Erst erweitern, dann kürzen. Das Ergebnis hat nie mehr eine Wurzel im Nenner.' },
        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          r`**Kurzform:** $\frac{k}{\sqrt t}=\frac{k\sqrt t}{t}$. Den Radikanden schreibst du also unten **und** oben (oben als Wurzel).`,
          r`Ist $k$ durch $t$ teilbar, bleibt keine Bruchzahl übrig: $\frac{12}{\sqrt3}=4\sqrt3$.`,
          r`Steht dieselbe Zahl oben und unter der Wurzel, kürzt sich fast alles: $\frac{7}{\sqrt7}=\sqrt7$.`,
          r`**Probe mit dem Taschenrechner:** $\frac{6}{\sqrt3}\approx3{,}46$ und $2\sqrt3\approx3{,}46$.`,
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          r`**Radikanden addieren statt multiplizieren:** $\sqrt{11}\cdot\sqrt5=\sqrt{16}$ ist falsch. Beim Malnehmen wird malgenommen: $\sqrt{55}$.`,
          r`**Die Wurzel verlieren:** $\sqrt{11}\cdot\sqrt5=55$. Das Produkt der Radikanden steht weiter **unter** einer Wurzel.`,
          r`**Nicht vereinfacht:** $\sqrt{228}$ statt $2\sqrt{57}$ ist zwar richtig, aber nicht fertig. Suche immer noch eine Quadratzahl im Radikanden.`,
          r`**Nur mit dem Koeffizienten gerechnet:** $\sqrt{12}\cdot\sqrt{19}=12\sqrt{19}$. Die $12$ steht unter der Wurzel, sie ist kein Koeffizient. Ebenso falsch ist $2\sqrt{57}$ mal 2 oder durch 2 zu nehmen.`,
          r`**Beim Erweitern den Nenner vergessen:** $\frac{8}{\sqrt5}=8\sqrt5$ ist falsch. Du hast den Zähler mit $\sqrt5$ multipliziert, aber der Nenner $5$ fehlt.`,
          r`**Die Wurzel im Ergebnis streichen:** $\frac{8}{\sqrt5}=\frac85$. Die Wurzel verschwindet nicht einfach, sie wandert in den Zähler.`,
          r`**Alles unter eine Wurzel:** $\frac{8}{\sqrt5}=\sqrt{\frac85}$. Das stimmt nicht, denn quadriert ergibt es $\frac85$, nicht $\frac{64}5$. Die 8 bleibt vor der Wurzel.`,
          r`**Nenner zweimal erweitert:** $\frac{8\sqrt5}{25}$ entsteht, wenn du den Nenner quadrierst. Der Nenner wird nur $\sqrt5\cdot\sqrt5=5$.`,
          r`**Multipliziert statt geteilt:** $\frac{8}{\sqrt5}=40\sqrt5$. Das Teilen durch $5$ am Ende gehört dazu.`,
        ] },

        { t: 'try', items: [r`$\sqrt6\cdot\sqrt{10}$`, r`$\dfrac{9}{\sqrt6}$`, r`$\sqrt3\cdot\,?\,=\sqrt{21}$`],
          solution: r`$2\sqrt{15}$ · $\dfrac{3\sqrt6}{2}$ · $\sqrt7$` },
      ],
      en: [
        { t: 'lead', text: r`You multiply roots by multiplying the radicands: $\sqrt a\cdot\sqrt b=\sqrt{ab}$. And because $\sqrt a\cdot\sqrt a=a$, you can get rid of a root in the denominator by **expanding**: $\frac{6}{\sqrt3}=2\sqrt3$.` },

        { t: 'h', text: '1. Multiplying roots' },
        { t: 'p', text: r`For $a,b\ge0$ we have $\sqrt a\cdot\sqrt b=\sqrt{a\cdot b}$. Reason: both sides are non-negative and their squares are equal, namely $a\cdot b$. It is the same rule as for simplifying, read the other way round.` },
        { t: 'math', tex: r`\sqrt{11}\cdot\sqrt5=\sqrt{55}` },
        { t: 'p', text: r`Afterwards you **simplify** if a perfect square hides in the radicand. The game expects the simplified form.` },
        { t: 'math', tex: r`\sqrt{12}\cdot\sqrt{19}=\sqrt{228}=\sqrt{4\cdot57}=2\sqrt{57}` },
        { t: 'math', tex: r`\sqrt2\cdot\sqrt{18}=\sqrt{36}=6` },
        { t: 'p', text: r`In the last example the root vanishes completely. That happens when the product is a perfect square. The most important special case: $\sqrt a\cdot\sqrt a=(\sqrt a)^2=a$, for example $\sqrt7\cdot\sqrt7=7$.` },
        { t: 'p', text: r`**Backwards:** if you see $\sqrt3\cdot\,?\,=\sqrt{21}$, the missing root is $\sqrt{21:3}=\sqrt7$.` },

        { t: 'h', text: '2. Rationalising the denominator' },
        { t: 'p', text: r`A fraction like $\frac{6}{\sqrt3}$ has an irrational number in the denominator. That is awkward, so we remove it. **Expand** the fraction by the root from the denominator. This is allowed because $\frac{\sqrt3}{\sqrt3}=1$ does not change the value.` },
        { t: 'math', tex: r`\frac{6}{\sqrt3}=\frac{6\cdot\sqrt3}{\sqrt3\cdot\sqrt3}=\frac{6\sqrt3}{3}=2\sqrt3` },
        { t: 'p', text: r`The denominator is now $\sqrt3\cdot\sqrt3=3$, a rational number. Finally **cancel** the coefficient against the denominator (here $6:3=2$). The game wants the fraction in lowest terms.` },
        { t: 'table', head: ['Task', 'Expand', 'Result'],
          rows: [
            [r`$\dfrac{4}{\sqrt3}$`, r`$\dfrac{4\sqrt3}{3}$`, r`$\dfrac{4\sqrt3}{3}$ (nothing to cancel)`],
            [r`$\dfrac{8}{\sqrt5}$`, r`$\dfrac{8\sqrt5}{5}$`, r`$\dfrac{8\sqrt5}{5}$`],
            [r`$\dfrac{10}{\sqrt6}$`, r`$\dfrac{10\sqrt6}{6}$`, r`$\dfrac{5\sqrt6}{3}$ (cancelled by 2)`],
            [r`$\dfrac{12}{\sqrt2}$`, r`$\dfrac{12\sqrt2}{2}$`, r`$6\sqrt2$`],
            [r`$\dfrac{7}{\sqrt7}$`, r`$\dfrac{7\sqrt7}{7}$`, r`$\sqrt7$`],
          ],
          caption: 'Expand first, then cancel. The result never has a root in the denominator.' },
        { t: 'h', text: 'Tricks' },
        { t: 'list', items: [
          r`**Short form:** $\frac{k}{\sqrt t}=\frac{k\sqrt t}{t}$. The radicand goes to the bottom **and** to the top (as a root).`,
          r`If $k$ is divisible by $t$, no fraction is left: $\frac{12}{\sqrt3}=4\sqrt3$.`,
          r`If the same number is on top and under the root, almost everything cancels: $\frac{7}{\sqrt7}=\sqrt7$.`,
          r`**Check with a calculator:** $\frac{6}{\sqrt3}\approx3.46$ and $2\sqrt3\approx3.46$.`,
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          r`**Adding the radicands instead of multiplying:** $\sqrt{11}\cdot\sqrt5=\sqrt{16}$ is wrong. Multiplying roots multiplies the radicands: $\sqrt{55}$.`,
          r`**Losing the root:** $\sqrt{11}\cdot\sqrt5=55$. The product of the radicands stays **under** a root.`,
          r`**Not simplified:** $\sqrt{228}$ instead of $2\sqrt{57}$ is correct but not finished. Always look for a perfect square in the radicand.`,
          r`**Using only the coefficient:** $\sqrt{12}\cdot\sqrt{19}=12\sqrt{19}$. The $12$ is under the root, it is not a coefficient. Doubling or halving $2\sqrt{57}$ is wrong as well.`,
          r`**Forgetting the denominator when expanding:** $\frac{8}{\sqrt5}=8\sqrt5$ is wrong. You multiplied the numerator by $\sqrt5$ but the denominator $5$ is missing.`,
          r`**Striking out the root in the result:** $\frac{8}{\sqrt5}=\frac85$. The root does not simply vanish; it moves to the numerator.`,
          r`**Everything under one root:** $\frac{8}{\sqrt5}=\sqrt{\frac85}$. Wrong: squared it gives $\frac85$, not $\frac{64}5$. The 8 stays outside the root.`,
          r`**Expanding the denominator twice:** $\frac{8\sqrt5}{25}$ appears if you square the denominator. It only becomes $\sqrt5\cdot\sqrt5=5$.`,
          r`**Multiplying instead of dividing:** $\frac{8}{\sqrt5}=40\sqrt5$. The division by $5$ at the end is part of the method.`,
        ] },

        { t: 'try', items: [r`$\sqrt6\cdot\sqrt{10}$`, r`$\dfrac{9}{\sqrt6}$`, r`$\sqrt3\cdot\,?\,=\sqrt{21}$`],
          solution: r`$2\sqrt{15}$ · $\dfrac{3\sqrt6}{2}$ · $\sqrt7$` },
      ],
    },
  },

  // ------------------------------------------------------------------ c2-logarithmen
  {
    id: 'c2-logarithmen',
    keywords: {
      de: ['logarithmus', 'log', 'logarithmen', 'basis', 'exponent', 'zehnerlogarithmus', 'lg', 'ln', 'zweierlogarithmus',
        'log zur basis 2', 'logarithmus berechnen', 'umkehrung der potenz', 'wie oft muss ich', 'negativer logarithmus', 'log von 1', 'numerus'],
      en: ['logarithm', 'log', 'logs', 'base', 'exponent', 'log base 2', 'common logarithm', 'inverse of exponentiation',
        'what power', 'log of 1', 'negative logarithm', 'argument', 'ln'],
    },
    related: ['c2-potenzen', 'c2-negative-gebrochene-exponenten', 'c2-logarithmengesetze', 'c2-wurzeln'],
    body: {
      de: [
        { t: 'lead', text: r`Der Logarithmus beantwortet die Frage: **„Mit welcher Zahl muss ich die Basis potenzieren, um diese Zahl zu bekommen?“** Also: $\log_2 8=3$, weil $2^3=8$.` },

        { t: 'h', text: '1. Die Idee' },
        { t: 'p', text: r`Eine Potenz $b^x=a$ hat drei Zahlen: die Basis $b$, den Exponenten $x$ und das Ergebnis $a$. Fragst du nach dem Ergebnis, rechnest du eine Potenz. Fragst du nach dem **Exponenten**, brauchst du den Logarithmus.` },
        { t: 'math', tex: r`\log_b a = x \iff b^x = a` },
        { t: 'p', text: r`Lies $\log_b a$ als „Logarithmus von $a$ zur Basis $b$“. Die Zahl $a$ heißt **Numerus** (oder Argument), $b$ ist die **Basis**. Der Logarithmus ist also die **Umkehrung des Potenzierens**, so wie die Wurzel eine andere Umkehrung ist.` },
        { t: 'math', tex: r`\log_2 8=3\;(2^3=8)\qquad \log_3 81=4\;(3^4=81)\qquad \log_{10}1000=3\;(10^3=1000)` },

        { t: 'h', text: 'So rechnest du im Spiel' },
        { t: 'steps', items: [
          'Schreibe dir die Potenzen der Basis auf, bis du die Zahl triffst.',
          'Die Anzahl der Multiplikationen mit der Basis (der Exponent) ist die Antwort.',
          r`Probe: Rechne $b^x$ aus. Es muss die Zahl unter dem Logarithmus herauskommen.`,
        ] },
        { t: 'table', head: ['Basis', 'Potenzen'],
          rows: [
            ['2', '2, 4, 8, 16, 32, 64, 128, 256, 512, 1024'],
            ['3', '3, 9, 27, 81, 243'],
            ['5', '5, 25, 125, 625'],
            ['10', '10, 100, 1000, 10 000, 100 000, 1 000 000'],
          ],
          caption: 'Die Potenzen, die im Spiel vorkommen. Die erste Zahl hat den Exponenten 1, die zweite 2 und so weiter.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 6 },
          caption: 'Jeder Balken ist doppelt so lang wie der davor: $\log_2$ zählt, wie oft du verdoppelt hast.' },
        { t: 'math', tex: r`\log_5 625=4\qquad 5\cdot5\cdot5\cdot5=625` },

        { t: 'h', text: 'Rückwärts: Zahl oder Basis gesucht' },
        { t: 'p', text: r`Steht $\log_2(\,?\,)=5$, dann ist die Zahl $2^5=32$. Steht $\log_{\,?}81=4$, dann suchst du die Basis: Welche Zahl hoch 4 ist 81? Es ist $3$, denn $3^4=81$.` },

        { t: 'h', text: '2. Brüche geben negative Logarithmen' },
        { t: 'p', text: r`Ein Exponent darf negativ sein: $b^{-k}=\frac{1}{b^k}$. Deshalb ist der Logarithmus einer Zahl **kleiner als 1** (aber größer als 0) negativ.` },
        { t: 'math', tex: r`\log_2\frac18=-3\qquad 2^{-3}=\frac1{2^3}=\frac18` },
        { t: 'math', tex: r`\log_3\frac1{81}=-4\qquad \log_5\frac1{125}=-3\qquad \log_{10}\frac1{10^4}=-4` },
        { t: 'p', text: r`Vorgehen: Finde zuerst, welche Potenz der **Nenner** ist ($8=2^3$), und setze dann ein Minuszeichen davor.` },

        { t: 'fig', id: 'expLog', args: { base: 2 },
          caption: 'Die Kurve $\log_2 x$ ist die an der gestrichelten Geraden $y=x$ gespiegelte Kurve $2^x$; links von 1 ist sie negativ.' },
        { t: 'h', text: 'Zwei Merksätze' },
        { t: 'list', items: [
          r`$\log_b 1=0$, denn $b^0=1$ (jede Basis hoch 0 ist 1).`,
          r`$\log_b b=1$, denn $b^1=b$. Allgemein $\log_b(b^k)=k$.`,
        ] },
        { t: 'note', text: r`Basis und Numerus müssen **positiv** sein, und die Basis darf nicht 1 sein. Grund: Eine positive Basis hoch irgendeinen Exponenten ist immer positiv. Deshalb gibt es kein $\log_2(-8)$ und kein $\log_2 0$. Mit der Basis 1 käme immer 1 heraus. Ohne Basis geschrieben bedeutet $\lg$ den Logarithmus zur Basis 10, $\ln$ den zur Basis $e$.` },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          r`**Basis mal Exponent:** $\log_2 8=2\cdot3=6$. Die Basis wird nicht malgenommen. Es gilt $2^3=8$, also $3$.`,
          r`**Die Zahl selbst genannt:** $\log_2 8=8$ oder $\log_2 8=2^3$ als Ergebnis. Gefragt ist der Exponent, nicht die Potenz.`,
          r`**Um 1 verzählt:** $4$ oder $2$ statt $3$. Zähle die Faktoren: $2\cdot2\cdot2=8$ sind drei Faktoren, nicht vier.`,
          r`**Basis plus Exponent:** $\log_2 8=2+3=5$. Falsch, nichts wird addiert.`,
          r`**Vorzeichen vergessen oder falsch:** $\log_2 8=-3$ ist falsch (die Zahl ist größer als 1). Umgekehrt ist $\log_2\frac18=3$ falsch, richtig ist $-3$.`,
          r`**Den Kehrwert des Exponenten:** $\log_2\frac18=\frac13$. Der Bruch liegt in der Zahl, nicht im Ergebnis.`,
          r`**Die Potenz mit Minus:** $\log_2\frac18=-8$. Du hast den Nenner genommen. Gesucht ist sein Exponent: $8=2^3$.`,
          r`**Um 1 verzählt beim Bruch:** $-4$ oder $-2$ statt $-3$, oder $-2\cdot3=-6$.`,
          r`**Rückwärts:** Bei $\log_2(\,?\,)=5$ nicht $2\cdot5=10$ oder $5^2=25$ antworten, sondern $2^5=32$.`,
        ] },

        { t: 'try', items: [r`$\log_5 125$`, r`$\log_2\dfrac1{32}$`, r`$\log_{\,?}\,81=4$`],
          solution: r`3 · $-5$ · 3` },
      ],
      en: [
        { t: 'lead', text: r`The logarithm answers the question: **“What power of the base gives this number?”** So $\log_2 8=3$, because $2^3=8$.` },

        { t: 'h', text: '1. The idea' },
        { t: 'p', text: r`A power $b^x=a$ has three numbers: the base $b$, the exponent $x$ and the result $a$. If you ask for the result, you calculate a power. If you ask for the **exponent**, you need the logarithm.` },
        { t: 'math', tex: r`\log_b a = x \iff b^x = a` },
        { t: 'p', text: r`Read $\log_b a$ as “log base $b$ of $a$”. The number $a$ is the **argument**, and $b$ is the **base**. The logarithm is the **inverse of exponentiation**, just as the root is another inverse.` },
        { t: 'math', tex: r`\log_2 8=3\;(2^3=8)\qquad \log_3 81=4\;(3^4=81)\qquad \log_{10}1000=3\;(10^3=1000)` },

        { t: 'h', text: 'How to work it out in the game' },
        { t: 'steps', items: [
          'Write down the powers of the base until you hit the number.',
          'The number of times you multiplied by the base (the exponent) is the answer.',
          r`Check: calculate $b^x$. You must get the number inside the logarithm.`,
        ] },
        { t: 'table', head: ['Base', 'Powers'],
          rows: [
            ['2', '2, 4, 8, 16, 32, 64, 128, 256, 512, 1024'],
            ['3', '3, 9, 27, 81, 243'],
            ['5', '5, 25, 125, 625'],
            ['10', '10, 100, 1000, 10,000, 100,000, 1,000,000'],
          ],
          caption: 'The powers that occur in the game. The first number has exponent 1, the second 2, and so on.' },
        { t: 'fig', id: 'powerBars', args: { base: 2, upTo: 6 },
          caption: 'Each bar is twice as long as the one before: $\log_2$ counts how many times you doubled.' },
        { t: 'math', tex: r`\log_5 625=4\qquad 5\cdot5\cdot5\cdot5=625` },

        { t: 'h', text: 'Backwards: number or base missing' },
        { t: 'p', text: r`If you see $\log_2(\,?\,)=5$, the number is $2^5=32$. If you see $\log_{\,?}81=4$, you look for the base: which number to the 4th power is 81? It is $3$, since $3^4=81$.` },

        { t: 'h', text: '2. Fractions give negative logarithms' },
        { t: 'p', text: r`An exponent may be negative: $b^{-k}=\frac{1}{b^k}$. So the logarithm of a number **smaller than 1** (but greater than 0) is negative.` },
        { t: 'math', tex: r`\log_2\frac18=-3\qquad 2^{-3}=\frac1{2^3}=\frac18` },
        { t: 'math', tex: r`\log_3\frac1{81}=-4\qquad \log_5\frac1{125}=-3\qquad \log_{10}\frac1{10^4}=-4` },
        { t: 'p', text: r`Method: first find which power the **denominator** is ($8=2^3$), then put a minus sign in front.` },

        { t: 'fig', id: 'expLog', args: { base: 2 },
          caption: 'The curve $\log_2 x$ is the curve $2^x$ mirrored in the dashed line $y=x$; left of 1 it is negative.' },
        { t: 'h', text: 'Two facts to remember' },
        { t: 'list', items: [
          r`$\log_b 1=0$, because $b^0=1$ (any base to the power 0 is 1).`,
          r`$\log_b b=1$, because $b^1=b$. More generally $\log_b(b^k)=k$.`,
        ] },
        { t: 'note', text: r`Base and argument must be **positive**, and the base must not be 1. Reason: a positive base to any power is always positive, so there is no $\log_2(-8)$ and no $\log_2 0$. With base 1 the result would always be 1. Written without a base, $\lg$ means base 10 and $\ln$ means base $e$.` },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          r`**Base times exponent:** $\log_2 8=2\cdot3=6$. The base is not multiplied. We have $2^3=8$, so the answer is $3$.`,
          r`**Giving the number itself:** $\log_2 8=8$ or $2^3$ as the result. The question is for the exponent, not the power.`,
          r`**Off by one:** $4$ or $2$ instead of $3$. Count the factors: $2\cdot2\cdot2=8$ has three factors, not four.`,
          r`**Base plus exponent:** $\log_2 8=2+3=5$. Wrong, nothing is added.`,
          r`**Wrong sign:** $\log_2 8=-3$ is wrong (the number is greater than 1). The other way round, $\log_2\frac18=3$ is wrong; it is $-3$.`,
          r`**Taking the reciprocal of the exponent:** $\log_2\frac18=\frac13$. The fraction is in the argument, not in the result.`,
          r`**The denominator with a minus:** $\log_2\frac18=-8$. You took the denominator itself. You need its exponent: $8=2^3$.`,
          r`**Off by one for fractions:** $-4$ or $-2$ instead of $-3$, or $-2\cdot3=-6$.`,
          r`**Backwards:** for $\log_2(\,?\,)=5$ do not answer $2\cdot5=10$ or $5^2=25$; the answer is $2^5=32$.`,
        ] },

        { t: 'try', items: [r`$\log_5 125$`, r`$\log_2\dfrac1{32}$`, r`$\log_{\,?}\,81=4$`],
          solution: r`3 · $-5$ · 3` },
      ],
    },
  },

  // ------------------------------------------------------------------ c2-logarithmengesetze
  {
    id: 'c2-logarithmengesetze',
    keywords: {
      de: ['logarithmengesetze', 'logarithmusgesetze', 'log produkt', 'log quotient', 'log potenz', 'log summe', 'logarithmen addieren',
        'logarithmen subtrahieren', 'produktregel logarithmus', 'quotientenregel', 'potenzregel', 'log von x plus y', 'rechenregeln logarithmus'],
      en: ['laws of logarithms', 'log rules', 'product rule', 'quotient rule', 'power rule', 'log of a product', 'log of a quotient',
        'log of a power', 'add logs', 'subtract logs', 'log(x+y)', 'logarithm properties'],
    },
    related: ['c2-logarithmen', 'c2-potenzgesetze', 'c2-potenz-fehler', 'c2-gemischte-terme'],
    body: {
      de: [
        { t: 'lead', text: r`Der Logarithmus verwandelt **Malnehmen in Addieren**, **Teilen in Subtrahieren** und **Potenzieren in Malnehmen**. Es gibt aber keine Regel für $\log(x+y)$.` },

        { t: 'h', text: 'Die drei Gesetze' },
        { t: 'p', text: r`Für $b>0$, $b\neq1$ und $x,y>0$ gilt:` },
        { t: 'math', tex: r`\log_b(x\cdot y)=\log_b x+\log_b y` },
        { t: 'math', tex: r`\log_b\frac xy=\log_b x-\log_b y` },
        { t: 'math', tex: r`\log_b(x^n)=n\cdot\log_b x` },
        { t: 'p', text: r`*Warum?* Das sind die Potenzgesetze in anderer Schreibweise. Schreibe $x=b^m$ und $y=b^n$, also $m=\log_b x$ und $n=\log_b y$.` },
        { t: 'list', items: [
          r`$x\cdot y=b^m\cdot b^n=b^{m+n}$, also $\log_b(xy)=m+n$. Exponenten werden beim Malnehmen **addiert**.`,
          r`$\frac xy=\frac{b^m}{b^n}=b^{m-n}$, also $\log_b\frac xy=m-n$. Beim Teilen werden Exponenten **subtrahiert**.`,
          r`$x^n=(b^m)^n=b^{m\cdot n}$, also $\log_b(x^n)=n\cdot m$. Eine Potenz einer Potenz **multipliziert** die Exponenten.`,
        ] },

        { t: 'h', text: 'Beispiele mit den Zahlen des Spiels' },
        { t: 'p', text: r`**Summe.** $\log_2 8+\log_2 32=3+5=8$. Kontrolle über das Gesetz: $\log_2(8\cdot32)=\log_2 256=8$, denn $2^8=256$.` },
        { t: 'p', text: r`**Differenz.** $\log_3 81-\log_3 9=4-2=2$. Das ist $\log_3\frac{81}{9}=\log_3 9=2$.` },
        { t: 'p', text: r`**Produkt im Logarithmus.** $\log_2(8\cdot16)=\log_2 8+\log_2 16=3+4=7$. Du musst $8\cdot16=128$ nicht ausrechnen.` },
        { t: 'p', text: r`**Quotient im Logarithmus.** $\log_2\frac{32}{4}=5-2=3$, denn $\frac{32}4=8=2^3$.` },
        { t: 'p', text: r`**Potenz im Logarithmus.** $\log_3(9^3)=3\cdot\log_3 9=3\cdot2=6$. Und $\log_{10}(100^4)=4\cdot2=8$.` },
        { t: 'table', head: ['Gesetz', 'Rechnung', 'Ergebnis'],
          rows: [
            ['Summe', r`$\log_2 8+\log_2 32$`, r`$3+5=8$`],
            ['Differenz', r`$\log_3 81-\log_3 9$`, r`$4-2=2$`],
            ['Produkt', r`$\log_2(8\cdot16)$`, r`$3+4=7$`],
            ['Quotient', r`$\log_2\frac{32}{4}$`, r`$5-2=3$`],
            ['Potenz', r`$\log_3(9^3)$`, r`$3\cdot2=6$`],
          ],
          caption: 'Bei diesen Zahlen kannst du auch direkt rechnen. Die Gesetze sparen große Zwischenergebnisse.' },

        { t: 'h', text: 'Trick: Immer erst einzeln auswerten' },
        { t: 'p', text: r`Im Spiel stehen nur Potenzen der Basis. Bestimme jeden Logarithmus einzeln (Eintrag *Logarithmen*) und rechne dann mit den **kleinen Ergebnissen**. Bei gemischten Aufgaben ist das genauso, zum Beispiel $\log_5\frac1{125}\cdot\sqrt[3]{8}=-3\cdot2=-6$.` },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          r`**Die Summenregel gibt es nicht:** $\log(x+y)\neq\log x+\log y$. Beispiel: $\log_2(4+4)=\log_2 8=3$, aber $\log_2 4+\log_2 4=4$. Die Summe steht in der Regel für das **Produkt**: $\log x+\log y=\log(xy)$.`,
          r`**Logarithmen malnehmen statt addieren:** $\log_2 8+\log_2 32=3\cdot5=15$. Beim Produkt im Logarithmus wird addiert, nicht multipliziert.`,
          r`**Mit der Rechnung von $\log(xy)$ verwechselt:** $\log_2(8\cdot16)=\log_2 8\cdot\log_2 16=12$ ist falsch, richtig ist $3+4=7$.`,
          r`**Quotient als Quotient der Logarithmen:** $\log_2\frac{32}{4}=\frac52$ oder $5:2=2$. Falsch. Die Logarithmen werden **subtrahiert**: $5-2=3$. Ebenso falsch ist $\frac{\log x}{\log y}=\log\frac xy$.`,
          r`**Falsches Gesetz benutzt:** Bei der Differenz $4+2$ statt $4-2$ rechnen, beim Quotienten $5+2$ statt $5-2$ (oder das Produkt $5\cdot2=10$).`,
          r`**Reihenfolge vertauscht:** $\log_3 81-\log_3 9=2-4=-2$. Es heißt immer „erster Logarithmus minus zweiter“: $4-2=2$.`,
          r`**Um 1 verrechnet:** $7$ statt $8$ oder $9$ statt $8$. Prüfe über die Potenz: $2^8=256=8\cdot32$.`,
          r`**Die Zahlen statt der Logarithmen verrechnet:** $\log_2 8+\log_2 32=8+32=40$ oder $\log_3 81-\log_3 9=81-9=72$. Das sind die Zahlen unter dem Logarithmus, nicht die Ergebnisse. Ebenso ist $8\cdot16=128$ nicht die Antwort bei $\log_2(8\cdot16)$.`,
          r`**Mit der Basis multipliziert:** $(3+5)\cdot2=16$. Die Basis wird nie mit dem Ergebnis malgenommen.`,
          r`**Potenzregel falsch:** $\log_3(9^3)$ als $2+3=5$ (Exponent addiert), $2^3=8$ (Logarithmus potenziert), $3\cdot9=27$ (Zahl mal Exponent) oder $2\cdot3\cdot3=18$ (zusätzlich mit der Basis multipliziert). Richtig ist $3\cdot\log_3 9=6$: Der Exponent wird mit dem Logarithmus **multipliziert**.`,
        ] },

        { t: 'try', items: [r`$\log_3 27+\log_3 9$`, r`$\log_2\dfrac{128}{8}$`, r`$\log_{10}(1000^2)$`],
          solution: r`5 · 4 · 6` },
      ],
      en: [
        { t: 'lead', text: r`The logarithm turns **multiplying into adding**, **dividing into subtracting** and **powers into multiplying**. There is no rule for $\log(x+y)$, though.` },

        { t: 'h', text: 'The three laws' },
        { t: 'p', text: r`For $b>0$, $b\neq1$ and $x,y>0$:` },
        { t: 'math', tex: r`\log_b(x\cdot y)=\log_b x+\log_b y` },
        { t: 'math', tex: r`\log_b\frac xy=\log_b x-\log_b y` },
        { t: 'math', tex: r`\log_b(x^n)=n\cdot\log_b x` },
        { t: 'p', text: r`*Why?* They are the laws of exponents in a different notation. Write $x=b^m$ and $y=b^n$, so $m=\log_b x$ and $n=\log_b y$.` },
        { t: 'list', items: [
          r`$x\cdot y=b^m\cdot b^n=b^{m+n}$, so $\log_b(xy)=m+n$. Exponents are **added** when you multiply.`,
          r`$\frac xy=\frac{b^m}{b^n}=b^{m-n}$, so $\log_b\frac xy=m-n$. Exponents are **subtracted** when you divide.`,
          r`$x^n=(b^m)^n=b^{m\cdot n}$, so $\log_b(x^n)=n\cdot m$. A power of a power **multiplies** the exponents.`,
        ] },

        { t: 'h', text: 'Examples with the game’s numbers' },
        { t: 'p', text: r`**Sum.** $\log_2 8+\log_2 32=3+5=8$. Check with the law: $\log_2(8\cdot32)=\log_2 256=8$, since $2^8=256$.` },
        { t: 'p', text: r`**Difference.** $\log_3 81-\log_3 9=4-2=2$. That is $\log_3\frac{81}{9}=\log_3 9=2$.` },
        { t: 'p', text: r`**Product inside the log.** $\log_2(8\cdot16)=\log_2 8+\log_2 16=3+4=7$. You do not have to work out $8\cdot16=128$.` },
        { t: 'p', text: r`**Quotient inside the log.** $\log_2\frac{32}{4}=5-2=3$, because $\frac{32}4=8=2^3$.` },
        { t: 'p', text: r`**Power inside the log.** $\log_3(9^3)=3\cdot\log_3 9=3\cdot2=6$. And $\log_{10}(100^4)=4\cdot2=8$.` },
        { t: 'table', head: ['Law', 'Calculation', 'Result'],
          rows: [
            ['Sum', r`$\log_2 8+\log_2 32$`, r`$3+5=8$`],
            ['Difference', r`$\log_3 81-\log_3 9$`, r`$4-2=2$`],
            ['Product', r`$\log_2(8\cdot16)$`, r`$3+4=7$`],
            ['Quotient', r`$\log_2\frac{32}{4}$`, r`$5-2=3$`],
            ['Power', r`$\log_3(9^3)$`, r`$3\cdot2=6$`],
          ],
          caption: 'With these numbers you can also calculate directly. The laws save you from large intermediate results.' },

        { t: 'h', text: 'Trick: always evaluate each log on its own first' },
        { t: 'p', text: r`The game only uses powers of the base. Find each logarithm separately (see the entry *Logarithms*) and then calculate with the **small results**. Mixed tasks work the same way, for example $\log_5\frac1{125}\cdot\sqrt[3]{8}=-3\cdot2=-6$.` },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          r`**There is no sum rule:** $\log(x+y)\neq\log x+\log y$. Example: $\log_2(4+4)=\log_2 8=3$, but $\log_2 4+\log_2 4=4$. The sum of logs stands for the **product**: $\log x+\log y=\log(xy)$.`,
          r`**Multiplying the logs instead of adding:** $\log_2 8+\log_2 32=3\cdot5=15$. A product inside the log becomes a sum, not a product.`,
          r`**Mixing up the product law:** $\log_2(8\cdot16)=\log_2 8\cdot\log_2 16=12$ is wrong; the right answer is $3+4=7$.`,
          r`**Quotient as a quotient of logs:** $\log_2\frac{32}{4}=\frac52$ or $5:2=2$. Wrong. The logs are **subtracted**: $5-2=3$. Likewise $\frac{\log x}{\log y}=\log\frac xy$ is false.`,
          r`**Using the wrong law:** adding $4+2$ for a difference, or $5+2$ for a quotient (or multiplying $5\cdot2=10$).`,
          r`**Order swapped:** $\log_3 81-\log_3 9=2-4=-2$. It is always “first log minus second log”: $4-2=2$.`,
          r`**Off by one:** $7$ instead of $8$, or $9$ instead of $8$. Check with the power: $2^8=256=8\cdot32$.`,
          r`**Calculating with the numbers instead of the logs:** $\log_2 8+\log_2 32=8+32=40$ or $\log_3 81-\log_3 9=81-9=72$. Those are the numbers inside the logs, not the results. Likewise $8\cdot16=128$ is not the answer to $\log_2(8\cdot16)$.`,
          r`**Multiplying by the base:** $(3+5)\cdot2=16$. The base is never multiplied into the result.`,
          r`**Power rule wrong:** $\log_3(9^3)$ as $2+3=5$ (adding the exponent), $2^3=8$ (raising the log to a power), $3\cdot9=27$ (number times exponent) or $2\cdot3\cdot3=18$ (also multiplying by the base). The right answer is $3\cdot\log_3 9=6$: the exponent **multiplies** the logarithm.`,
        ] },

        { t: 'try', items: [r`$\log_3 27+\log_3 9$`, r`$\log_2\dfrac{128}{8}$`, r`$\log_{10}(1000^2)$`],
          solution: r`5 · 4 · 6` },
      ],
    },
  },

  // ------------------------------------------------------------------ c2-gemischte-terme
  {
    id: 'c2-gemischte-terme',
    keywords: {
      de: ['gemischte terme', 'terme berechnen', 'term auswerten', 'rechenreihenfolge', 'klammern zuerst', 'punkt vor strich',
        'von innen nach außen', 'brüche potenzen wurzeln logarithmen', 'exakte werte', 'synthese', 'rechenbaum', 'klammer auflösen', 'gemischte aufgabe'],
      en: ['mixed expressions', 'evaluate expression', 'order of operations', 'brackets first', 'parentheses', 'inside out',
        'fractions powers roots logs', 'exact values', 'synthesis', 'combined operations', 'bodmas', 'pemdas'],
    },
    related: ['c2-brueche-mal-geteilt', 'c2-potenzen', 'c2-wurzeln', 'c2-logarithmen'],
    body: {
      de: [
        { t: 'lead', text: r`Bei gemischten Termen gilt: **Werte jeden Baustein einzeln aus** (Potenz, Wurzel, Logarithmus), rechne mit **exakten Werten** (Brüche, nicht Dezimalzahlen) und beachte die Rechenreihenfolge.` },

        { t: 'h', text: 'Das Vorgehen' },
        { t: 'steps', items: [
          'Lies den Term von **innen nach außen**: Klammern zuerst.',
          r`Ersetze jede Potenz, Wurzel und jeden Logarithmus durch ihren **Wert**. Nutze die Einträge zu Potenzen, Wurzeln und Logarithmen.`,
          'Dann gilt die Reihenfolge: **Punkt vor Strich** (mal und geteilt vor plus und minus), von links nach rechts.',
          'Gib das Ergebnis als **vollständig gekürzten Bruch** oder ganze Zahl an. Kürze, bevor du multiplizierst, wenn du kannst.',
          'Prüfe: Hat das Ergebnis die richtige Größenordnung?',
        ] },
        { t: 'table', head: ['Baustein', 'So wertest du ihn aus', 'Beispiel'],
          rows: [
            ['Potenz', 'Basis so oft mit sich malnehmen, wie der Exponent sagt', r`$4^3=64$,  $\left(\frac34\right)^2=\frac9{16}$`],
            ['Negativer Exponent', 'Kehrwert bilden, dann potenzieren', r`$\left(\frac34\right)^{-2}=\left(\frac43\right)^2=\frac{16}9$`],
            ['Bruch als Exponent', r`$a^{\frac1n}$ ist die $n$-te Wurzel, $a^{\frac32}=\left(\sqrt a\right)^3$`, r`$27^{\frac13}=3$,  $4^{\frac32}=8$`],
            ['Wurzel', 'Quadratzahl erkennen, bei Brüchen Zähler und Nenner einzeln', r`$\sqrt{\frac{49}{25}}=\frac75$,  $\sqrt[3]{8}=2$`],
            ['Logarithmus', 'Exponent suchen', r`$\log_5125=3$,  $\log_3\frac1{27}=-3$`],
          ],
          caption: 'Jeder Baustein ergibt eine feste Zahl. Danach ist es nur noch Bruchrechnen.' },

        { t: 'h', text: 'Vier Beispiele, ausführlich' },
        { t: 'p', text: r`**1. Potenz minus Logarithmus.** $2^5-\log_3 81$` },
        { t: 'math', tex: r`2^5-\log_3 81=32-4=28` },
        { t: 'p', text: r`**2. Wurzel eines Bruchs mal Potenz.** $\sqrt{\frac{49}{25}}\cdot3^2$` },
        { t: 'math', tex: r`\sqrt{\tfrac{49}{25}}\cdot3^2=\frac75\cdot9=\frac{63}{5}` },
        { t: 'p', text: r`Die Wurzel gilt für Zähler und Nenner einzeln. Das Ergebnis $\frac{63}5=12\frac35$ ist gekürzt, weil $63$ und $5$ keinen gemeinsamen Teiler haben.` },
        { t: 'p', text: r`**3. Klammer zuerst.** $\left(\log_2 4+2^3\right)\cdot\log_5 125$` },
        { t: 'math', tex: r`\left(2+8\right)\cdot3=10\cdot3=30` },
        { t: 'p', text: r`Die Klammer ist ein eigener Term. Du darfst sie erst auflösen, wenn ihr Inhalt berechnet ist: $2+8=10$, dann mal $3$. Dagegen wäre $2+8\cdot3=26$ eine andere Aufgabe.` },
        { t: 'p', text: r`**4. Drei Bausteine mit negativem Exponenten.** $\left(\log_3 27\cdot2^2\right)\cdot\left(\frac34\right)^{-2}$` },
        { t: 'math', tex: r`\left(3\cdot4\right)\cdot\left(\frac43\right)^2=12\cdot\frac{16}9=\frac{4\cdot16}{3}=\frac{64}{3}` },
        { t: 'p', text: r`Hier hilft das Kürzen vor dem Multiplizieren: $12$ und $9$ haben den Teiler $3$, also $12\cdot\frac{16}{9}=4\cdot\frac{16}{3}$.` },
        { t: 'p', text: r`Aufgaben mit drei Bausteinen haben meist die Form $(A\;\circ\;B)\;\circ\;C$: Erst die Klammer, dann das Ergebnis mit $C$ verrechnen. Steht im Spiel ein Fragezeichen, rechne **rückwärts** mit der Umkehroperation: Aus $?+\frac35=2$ folgt $?=2-\frac35$.` },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          r`**Falsche Rechenart:** Du addierst die Bausteine, obwohl dort mal steht (oder umgekehrt). Setze die richtige Operation ein, bevor du rechnest.`,
          r`**Potenz mit Malnehmen verwechselt:** $n^2=2n$, $n^3=3n$, $2^k=2k$ (zum Beispiel $4^3=12$ oder $2^5=10$) oder $\left(\frac23\right)^2=\frac43$. Aber $n^2$ heißt $n\cdot n$.`,
          r`**Bruch umgedreht:** Aus $\frac35$ wird $\frac53$ (Kehrwert), obwohl kein Exponent $-1$ dasteht.`,
          r`**Wurzel als Halbieren:** $\sqrt{49}=\frac{49}{2}$ oder $\sqrt[3]{27}=\frac{27}{3}=9$, bei Brüchen $\sqrt{\frac{49}{25}}=\frac{49}{5}$. Die Wurzel zieht man aus Zähler **und** Nenner.`,
          r`**Den Kehrwert gebildet oder nicht:** $\left(\frac34\right)^{-2}=\frac{9}{16}$ ist falsch (negatives Vorzeichen ignoriert). Ebenso ist $3^{-2}=-9$ falsch, richtig ist $\frac19$.`,
          r`**Gebrochene Exponenten falsch:** $27^{\frac13}=\frac{27}{3}=9$ ist falsch, es ist die dritte Wurzel: $3$. Bei $9^{\frac32}$ ist $\frac{3\cdot9}{2}$ falsch, richtig ist $\left(\sqrt9\right)^3=27$.`,
          r`**Logarithmus als Produkt:** $\log_5125=5\cdot3=15$ statt $3$, oder $\log_3\frac1{27}=3$ statt $-3$, das Minus ging verloren.`,
          r`**Klammer ignoriert:** $(2+8)\cdot3$ wird zu $2+8\cdot3=26$. Ohne Klammer gilt Punkt vor Strich, mit Klammer rechnest du sie zuerst.`,
          r`**Fehler im ersten Baustein:** Ein einziger falscher Baustein zieht das ganze Ergebnis mit. Prüfe jeden Baustein einzeln, bevor du verrechnest.`,
          r`**Ergebnis nicht gekürzt oder auf den Kehrwert gedreht:** $\frac{192}{9}$ statt $\frac{64}{3}$, oder $\frac3{64}$ statt $\frac{64}3$. Kürze, und prüfe, ob das Ergebnis größer oder kleiner als 1 sein muss.`,
          r`**Um 1 daneben:** Das Ergebnis ist ein bisschen zu groß oder zu klein. Meist ist ein Baustein falsch ausgewertet oder eine Zahl abgeschrieben.`,
        ] },

        { t: 'try', items: [r`$\left(\frac23\right)^2+\log_2 8$`, r`$\sqrt{\frac{9}{16}}\div\log_2 2^3$`, r`$\left(\sqrt[3]{27}-2^{-1}\right)\cdot\log_{10}100$`],
          solution: r`$\frac{31}{9}$ · $\frac14$ · 5` },
      ],
      en: [
        { t: 'lead', text: r`With mixed expressions: **evaluate every building block on its own** (power, root, logarithm), calculate with **exact values** (fractions, not decimals), and respect the order of operations.` },

        { t: 'h', text: 'The method' },
        { t: 'steps', items: [
          'Read the expression **from the inside out**: brackets first.',
          r`Replace every power, root and logarithm by its **value**. Use the entries on powers, roots and logarithms.`,
          'Then the order applies: **multiplication and division before addition and subtraction**, from left to right.',
          'Give the result as a **fraction in lowest terms** or a whole number. Cancel before multiplying when you can.',
          'Check: is the size of the result sensible?',
        ] },
        { t: 'table', head: ['Block', 'How to evaluate it', 'Example'],
          rows: [
            ['Power', 'Multiply the base by itself as often as the exponent says', r`$4^3=64$,  $\left(\frac34\right)^2=\frac9{16}$`],
            ['Negative exponent', 'Take the reciprocal, then raise to the power', r`$\left(\frac34\right)^{-2}=\left(\frac43\right)^2=\frac{16}9$`],
            ['Fractional exponent', r`$a^{\frac1n}$ is the $n$th root, $a^{\frac32}=\left(\sqrt a\right)^3$`, r`$27^{\frac13}=3$,  $4^{\frac32}=8$`],
            ['Root', 'Spot the perfect square; for fractions use numerator and denominator separately', r`$\sqrt{\frac{49}{25}}=\frac75$,  $\sqrt[3]{8}=2$`],
            ['Logarithm', 'Find the exponent', r`$\log_5125=3$,  $\log_3\frac1{27}=-3$`],
          ],
          caption: 'Each block gives a fixed number. After that it is just fraction arithmetic.' },

        { t: 'h', text: 'Four worked examples' },
        { t: 'p', text: r`**1. Power minus logarithm.** $2^5-\log_3 81$` },
        { t: 'math', tex: r`2^5-\log_3 81=32-4=28` },
        { t: 'p', text: r`**2. Root of a fraction times a power.** $\sqrt{\frac{49}{25}}\cdot3^2$` },
        { t: 'math', tex: r`\sqrt{\tfrac{49}{25}}\cdot3^2=\frac75\cdot9=\frac{63}{5}` },
        { t: 'p', text: r`The root applies to numerator and denominator separately. The result $\frac{63}5=12\frac35$ is in lowest terms because $63$ and $5$ share no factor.` },
        { t: 'p', text: r`**3. Brackets first.** $\left(\log_2 4+2^3\right)\cdot\log_5 125$` },
        { t: 'math', tex: r`\left(2+8\right)\cdot3=10\cdot3=30` },
        { t: 'p', text: r`The bracket is a term of its own. Work out its content first: $2+8=10$, then times $3$. By contrast, $2+8\cdot3=26$ would be a different task.` },
        { t: 'p', text: r`**4. Three blocks with a negative exponent.** $\left(\log_3 27\cdot2^2\right)\cdot\left(\frac34\right)^{-2}$` },
        { t: 'math', tex: r`\left(3\cdot4\right)\cdot\left(\frac43\right)^2=12\cdot\frac{16}9=\frac{4\cdot16}{3}=\frac{64}{3}` },
        { t: 'p', text: r`Cancelling before multiplying helps: $12$ and $9$ share the factor $3$, so $12\cdot\frac{16}{9}=4\cdot\frac{16}{3}$.` },
        { t: 'p', text: r`Tasks with three blocks usually have the form $(A\;\circ\;B)\;\circ\;C$: first the bracket, then combine the result with $C$. If the game shows a question mark, work **backwards** with the inverse operation: from $?+\frac35=2$ follows $?=2-\frac35$.` },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          r`**Wrong operation:** you add the blocks although the sign says multiply (or the reverse). Put in the right operation before calculating.`,
          r`**Power mixed up with multiplying:** $n^2=2n$, $n^3=3n$, $2^k=2k$ (for example $4^3=12$ or $2^5=10$) or $\left(\frac23\right)^2=\frac43$. But $n^2$ means $n\cdot n$.`,
          r`**Fraction flipped:** $\frac35$ becomes $\frac53$ (reciprocal) although there is no exponent $-1$.`,
          r`**Root as halving:** $\sqrt{49}=\frac{49}{2}$ or $\sqrt[3]{27}=\frac{27}{3}=9$, and for fractions $\sqrt{\frac{49}{25}}=\frac{49}{5}$. Take the root of numerator **and** denominator.`,
          r`**Reciprocal missed or misused:** $\left(\frac34\right)^{-2}=\frac{9}{16}$ is wrong (negative sign ignored). Likewise $3^{-2}=-9$ is wrong; it is $\frac19$.`,
          r`**Fractional exponents wrong:** $27^{\frac13}=\frac{27}{3}=9$ is wrong; it is the cube root: $3$. For $9^{\frac32}$, $\frac{3\cdot9}{2}$ is wrong; the answer is $\left(\sqrt9\right)^3=27$.`,
          r`**Logarithm as a product:** $\log_5125=5\cdot3=15$ instead of $3$, or $\log_3\frac1{27}=3$ instead of $-3$ (the minus got lost).`,
          r`**Ignoring the bracket:** $(2+8)\cdot3$ becomes $2+8\cdot3=26$. Without brackets multiplication comes first; with brackets you calculate them first.`,
          r`**An error in the first block:** one wrong block drags the whole result along. Check each block on its own before combining.`,
          r`**Result not in lowest terms or upside down:** $\frac{192}{9}$ instead of $\frac{64}{3}$, or $\frac3{64}$ instead of $\frac{64}3$. Cancel, and check whether the result should be larger or smaller than 1.`,
          r`**Off by one:** the result is a little too big or too small. Usually one block was evaluated wrongly or a number was copied wrongly.`,
        ] },

        { t: 'try', items: [r`$\left(\frac23\right)^2+\log_2 8$`, r`$\sqrt{\frac{9}{16}}\div\log_2 2^3$`, r`$\left(\sqrt[3]{27}-2^{-1}\right)\cdot\log_{10}100$`],
          solution: r`$\frac{31}{9}$ · $\frac14$ · 5` },
      ],
    },
  },
];
