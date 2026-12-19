// Content of entries CONTENT_C: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_C = [
  {
    id: 'c2-bruch-begriff',
    keywords: {
      de: ['bruch', 'brüche', 'zähler', 'nenner', 'bruchstrich', 'drittel', 'viertel', 'halbe', 'bruchteil',
        'teil vom ganzen', 'echter bruch', 'unechter bruch', 'gemischte zahl', 'gleichwertige brüche', 'was ist ein bruch'],
      en: ['fraction', 'numerator', 'denominator', 'fraction bar', 'half', 'quarter', 'third', 'part of a whole',
        'proper fraction', 'improper fraction', 'mixed number', 'equivalent fractions', 'what is a fraction'],
    },
    related: ['c2-erweitern-kuerzen', 'c2-brueche-addieren', 'c2-bruch-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Ein Bruch sagt, wie viele gleich große Teile eines Ganzen du nimmst. Der **Nenner** unten zeigt, in wie viele Teile das Ganze geteilt ist. Der **Zähler** oben zählt, wie viele Teile du nimmst.' },

        { t: 'h', text: 'Teile eines Ganzen' },
        { t: 'p', text: 'Eine Pizza wird in 4 gleich große Stücke geschnitten. Du isst 3 davon. Dann hast du $\\frac34$ gegessen. Man liest „drei Viertel“.' },
        { t: 'fig', id: 'pie', args: { parts: 4, filled: 3 },
          caption: 'Der Kreis ist in 4 gleich große Teile geteilt, 3 davon sind eingefärbt: $\\frac34$.' },
        { t: 'list', items: [
          'Der **Nenner** (unten) nennt die Teile: Viertel, Fünftel, Achtel.',
          'Der **Zähler** (oben) zählt sie: 3 Viertel.',
          'Der **Bruchstrich** bedeutet „geteilt durch“: $\\frac34$ ist dasselbe wie $3 : 4$.',
        ] },
        { t: 'p', text: 'Wichtig: Die Teile müssen **gleich groß** sein. Zwei verschieden große Stücke sind keine zwei Hälften.' },
        { t: 'p', text: 'Du kannst auch einen Bruchteil von einer Menge nehmen. $\\frac34$ von 20: Erst teilst du 20 in 4 gleiche Teile, $20 : 4 = 5$. Dann nimmst du 3 davon, $3 \\cdot 5 = 15$.' },

        { t: 'h', text: 'Größer oder kleiner?' },
        { t: 'p', text: 'Je mehr Teile das Ganze hat, desto kleiner ist jedes Stück. Ein Achtel ist deshalb kleiner als ein Viertel.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 4, filled: 1, label: '1/4' }, { parts: 8, filled: 1, label: '1/8' }] },
          caption: 'Je größer der Nenner, desto kleiner das Stück: $\\frac12>\\frac14>\\frac18$.' },

        { t: 'h', text: 'Echt, unecht, gemischt' },
        { t: 'p', text: 'Ist der Zähler **kleiner** als der Nenner, ist der Bruch kleiner als ein Ganzes (**echter Bruch**). Ist er gleich oder größer, hast du ein Ganzes oder mehr (**unechter Bruch**). Dann schreibst du ihn oft als **gemischte Zahl**: ganze Zahl und Bruch zusammen.' },
        { t: 'math', tex: '\\frac{5}{4}=1\\frac14' },
        { t: 'fig', id: 'improper', args: { parts: 4, filled: 5 },
          caption: 'Fünf Viertel füllen ein ganzes Stück und noch ein Viertel vom nächsten: $\\frac54=1\\frac14$.' },
        { t: 'p', text: 'Umwandeln: $5 : 4 = 1$ Rest 1, also ein Ganzes und ein Viertel. Zurück: $1\\frac14$ heißt $4 \\cdot 1 + 1 = 5$ Viertel. Ebenso ist $\\frac73 = 2\\frac13$.' },

        { t: 'h', text: 'Gleichwertige Brüche' },
        { t: 'p', text: 'Dasselbe Stück kann man verschieden einteilen. Die Hälfte einer Pizza sind 2 von 4 Stücken oder 3 von 6.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 4, filled: 2, label: '2/4' }, { parts: 6, filled: 3, label: '3/6' }] },
          caption: 'Alle drei Streifen sind gleich weit gefüllt: $\\frac12=\\frac24=\\frac36$.' },
        { t: 'p', text: 'Regel: Wenn du Zähler **und** Nenner mit derselben Zahl malnimmst, bleibt der Wert gleich.' },
        { t: 'math', tex: '\\frac12=\\frac{1\\cdot3}{2\\cdot3}=\\frac36' },
        { t: 'p', text: 'Das nennt man **erweitern**. Mehr dazu steht im Eintrag „Brüche erweitern und kürzen“.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Zähler und Nenner um dieselbe Zahl größer gemacht: $\\frac12=\\frac56$ ist falsch (beide plus 4). Aus $\\frac12$ wird $\\frac36$, denn $6 = 2 \\cdot 3$, also muss auch der Zähler mal 3 genommen werden. $\\frac56$ ist fast ein ganzer Kreis.',
          'Die Zahl addiert statt malgenommen: Der Nenner wird mal 3, der Zähler nur plus 3. Dann steht $\\frac12=\\frac46$ da. Das ist falsch, denn 4 von 6 ist mehr als die Hälfte. Auch $\\frac26$ ist falsch: Das ist nur ein Drittel.',
          'Gedacht, dass der Bruch mit dem größeren Nenner größer ist: $\\frac18>\\frac14$ ist falsch. Mehr Teile heißen kleinere Teile.',
        ] },

        { t: 'try', items: ['$\\frac13=\\frac{\\square}{9}$', '$\\frac34=\\frac{\\square}{8}$', 'Welcher Bruch ist größer, $\\frac15$ oder $\\frac18$?'], solution: '3 · 6 · $\\frac15$' },
      ],
      en: [
        { t: 'lead', text: 'A fraction tells you how many equal parts of a whole you take. The **denominator** at the bottom shows how many parts the whole is cut into. The **numerator** at the top counts how many parts you take.' },

        { t: 'h', text: 'Parts of a whole' },
        { t: 'p', text: 'A pizza is cut into 4 equal slices. You eat 3 of them. Then you have eaten $\\frac34$. You say “three quarters”.' },
        { t: 'fig', id: 'pie', args: { parts: 4, filled: 3 },
          caption: 'The circle is cut into 4 equal parts and 3 of them are colored: $\\frac34$.' },
        { t: 'list', items: [
          'The **denominator** (bottom) names the parts: fourths, fifths, eighths.',
          'The **numerator** (top) counts them: 3 fourths.',
          'The **fraction bar** means “divided by”: $\\frac34$ is the same as $3 : 4$.',
        ] },
        { t: 'p', text: 'Important: the parts must be **equal in size**. Two pieces of different sizes are not two halves.' },
        { t: 'p', text: 'You can also take a fraction of an amount. $\\frac34$ of 20: first you split 20 into 4 equal parts, $20 : 4 = 5$. Then you take 3 of them, $3 \\cdot 5 = 15$.' },

        { t: 'h', text: 'Bigger or smaller?' },
        { t: 'p', text: 'The more parts the whole has, the smaller each piece is. So one eighth is smaller than one fourth.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 4, filled: 1, label: '1/4' }, { parts: 8, filled: 1, label: '1/8' }] },
          caption: 'The bigger the denominator, the smaller the piece: $\\frac12>\\frac14>\\frac18$.' },

        { t: 'h', text: 'Proper, improper, mixed' },
        { t: 'p', text: 'If the numerator is **smaller** than the denominator, the fraction is less than one whole (a **proper fraction**). If it is equal or bigger, you have one whole or more (an **improper fraction**). Then you often write it as a **mixed number**: a whole number and a fraction together.' },
        { t: 'math', tex: '\\frac{5}{4}=1\\frac14' },
        { t: 'fig', id: 'improper', args: { parts: 4, filled: 5 },
          caption: 'Five fourths fill one whole bar and one fourth of the next: $\\frac54=1\\frac14$.' },
        { t: 'p', text: 'Converting: $5 : 4 = 1$ remainder 1, so one whole and one fourth. Back again: $1\\frac14$ means $4 \\cdot 1 + 1 = 5$ fourths. In the same way $\\frac73 = 2\\frac13$.' },

        { t: 'h', text: 'Equivalent fractions' },
        { t: 'p', text: 'The same amount can be cut up in different ways. Half a pizza is 2 of 4 slices or 3 of 6.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 4, filled: 2, label: '2/4' }, { parts: 6, filled: 3, label: '3/6' }] },
          caption: 'All three bars are filled equally far: $\\frac12=\\frac24=\\frac36$.' },
        { t: 'p', text: 'Rule: if you multiply the numerator **and** the denominator by the same number, the value stays the same.' },
        { t: 'math', tex: '\\frac12=\\frac{1\\cdot3}{2\\cdot3}=\\frac36' },
        { t: 'p', text: 'This is called **expanding**. You find more in the entry “Equivalent fractions: expanding and reducing”.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Adding the same number to the numerator and the denominator: $\\frac12=\\frac56$ is wrong (both plus 4). $\\frac12$ becomes $\\frac36$, because $6 = 2 \\cdot 3$, so the numerator must be multiplied by 3 as well. $\\frac56$ is almost a whole circle.',
          'Adding the number instead of multiplying: the denominator is multiplied by 3, the numerator only has 3 added. Then you get $\\frac12=\\frac46$. That is wrong, because 4 out of 6 is more than half. $\\frac26$ is wrong too: that is only one third.',
          'Thinking the fraction with the bigger denominator is bigger: $\\frac18>\\frac14$ is wrong. More parts means smaller parts.',
        ] },

        { t: 'try', items: ['$\\frac13=\\frac{\\square}{9}$', '$\\frac34=\\frac{\\square}{8}$', 'Which fraction is bigger, $\\frac15$ or $\\frac18$?'], solution: '3 · 6 · $\\frac15$' },
      ],
    },
  },

  {
    id: 'c2-erweitern-kuerzen',
    keywords: {
      de: ['erweitern', 'kürzen', 'bruch kürzen', 'bruch erweitern', 'gleichwertige brüche', 'gleichnamig machen',
        'hauptnenner', 'ggt', 'größter gemeinsamer teiler', 'teilbarkeitsregeln', 'vollständig gekürzt', 'brüche vergleichen',
        'gleiche brüche', 'bruch vereinfachen'],
      en: ['expanding fractions', 'reducing fractions', 'simplify fraction', 'lowest terms', 'equivalent fractions',
        'common denominator', 'greatest common divisor', 'gcd', 'divisibility rules', 'compare fractions',
        'cancel', 'simplest form'],
    },
    related: ['c2-bruch-begriff', 'c2-brueche-addieren', 'c2-bruch-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Beim **Erweitern** nimmst du Zähler und Nenner mit derselben Zahl mal, beim **Kürzen** teilst du beide durch dieselbe Zahl. Der Wert des Bruchs bleibt gleich, nur die Einteilung ändert sich.' },

        { t: 'h', text: 'Erweitern: feiner einteilen' },
        { t: 'math', tex: '\\frac{3}{4}=\\frac{3\\cdot3}{4\\cdot3}=\\frac{9}{12}' },
        { t: 'p', text: '*Warum funktioniert das?* Du schneidest jedes Stück in 3 kleinere Stücke. Es gibt dann 3-mal so viele Stücke, und du nimmst 3-mal so viele. Gegessen hast du genau gleich viel.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 3, filled: 2, label: '2/3' }, { parts: 6, filled: 4, label: '4/6' }, { parts: 12, filled: 8, label: '8/12' }] },
          caption: 'Jeder Streifen ist gleich weit gefüllt: $\\frac23=\\frac46=\\frac8{12}$. Erweitert wurde mit 2 und mit 4.' },
        { t: 'p', text: 'So findest du die fehlende Zahl: $\\frac35=\\frac{\\square}{15}$. Der Nenner wurde von 5 auf 15 gebracht, also mal 3. Der Zähler wird ebenfalls mal 3: $3 \\cdot 3 = 9$. Es gilt $\\frac35=\\frac9{15}$.' },

        { t: 'h', text: 'Kürzen: gröber einteilen' },
        { t: 'math', tex: '\\frac{18}{24}=\\frac{18:6}{24:6}=\\frac{3}{4}' },
        { t: 'p', text: 'Kürzen ist die Umkehrung vom Erweitern. Du suchst eine Zahl, die in Zähler **und** Nenner aufgeht. Hier ist es die 6. Die größte solche Zahl heißt **größter gemeinsamer Teiler** (ggT). Du musst sie nicht gleich finden: Du kannst auch in mehreren Schritten kürzen.' },
        { t: 'math', tex: '\\frac{45}{60}=\\frac{9}{12}=\\frac{3}{4}' },
        { t: 'list', items: [
          '**Durch 2** teilbar: Die Endziffer ist gerade.',
          '**Durch 5** teilbar: Die Endziffer ist 0 oder 5.',
          '**Durch 3** teilbar: Die Quersumme ist durch 3 teilbar. Bei 45 ist $4 + 5 = 9$, bei 60 ist $6 + 0 = 6$. Also kannst du durch 3 kürzen.',
          '**Durch 9** teilbar: Die Quersumme ist durch 9 teilbar.',
        ] },
        { t: 'p', text: 'Ein Bruch ist **vollständig gekürzt**, wenn keine Zahl größer als 1 mehr in Zähler und Nenner aufgeht. Im Spiel zählt nur der vollständig gekürzte Bruch. Kontrolliere am Ende: Sind beide Zahlen noch durch 2, 3 oder 5 teilbar?' },

        { t: 'h', text: 'Wozu erweitern? Vergleichen und Rechnen' },
        { t: 'p', text: 'Welcher Bruch ist größer, $\\frac34$ oder $\\frac56$? Erweitere beide auf den gemeinsamen Nenner 12: $\\frac34=\\frac9{12}$ und $\\frac56=\\frac{10}{12}$. Zehn Zwölftel sind mehr als neun Zwölftel, also ist $\\frac56$ größer. Dasselbe brauchst du beim Addieren von Brüchen mit verschiedenen Nennern.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 12, filled: 9, label: '9/12' }, { parts: 12, filled: 10, label: '10/12' }] },
          caption: 'Bei gleichem Nenner siehst du sofort, welcher Streifen weiter gefüllt ist: $\\frac9{12}<\\frac{10}{12}$.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Nur oben oder nur unten gekürzt: $\\frac68=\\frac38$ ist falsch. Was du oben teilst, musst du unten auch teilen. Richtig ist $\\frac68=\\frac34$.',
          'Etwas abgezogen statt geteilt: Wenn du bei $\\frac68$ oben und unten 2 abziehst, steht $\\frac46=\\frac23$ da. Das ist kleiner als $\\frac34$. Gekürzt wird durch **Teilen**.',
          'Beim Erweitern addiert: $\\frac35=\\frac{8}{10}$ ist falsch (beide plus 5). Richtig ist $\\frac35=\\frac6{10}$. Erweitern heißt **malnehmen**.',
          'Zähler und Nenner vertauscht: $\\frac68=\\frac43$ ist falsch. $\\frac68$ ist kleiner als 1, $\\frac43$ ist größer als 1.',
          'Nicht fertig gekürzt: $\\frac{12}{18}=\\frac69$ geht noch weiter, bis $\\frac23$. Wenn beide Zahlen noch durch dieselbe Zahl teilbar sind, ist noch nicht Schluss.',
        ] },

        { t: 'try', items: ['$\\frac35=\\frac{\\square}{15}$', '$\\frac{18}{30}$ kürzen', '$\\frac{15}{40}$ kürzen'], solution: '9 · $\\frac35$ · $\\frac38$' },
      ],
      en: [
        { t: 'lead', text: 'When you **expand**, you multiply the numerator and the denominator by the same number. When you **reduce**, you divide both by the same number. The value of the fraction stays the same, only the cutting-up changes.' },

        { t: 'h', text: 'Expanding: a finer cut' },
        { t: 'math', tex: '\\frac{3}{4}=\\frac{3\\cdot3}{4\\cdot3}=\\frac{9}{12}' },
        { t: 'p', text: '*Why does it work?* You cut each piece into 3 smaller pieces. Now there are 3 times as many pieces, and you take 3 times as many. You have eaten exactly the same amount.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 3, filled: 2, label: '2/3' }, { parts: 6, filled: 4, label: '4/6' }, { parts: 12, filled: 8, label: '8/12' }] },
          caption: 'Each bar is filled equally far: $\\frac23=\\frac46=\\frac8{12}$. It was expanded by 2 and by 4.' },
        { t: 'p', text: 'This is how you find the missing number: $\\frac35=\\frac{\\square}{15}$. The denominator went from 5 to 15, so times 3. The numerator is multiplied by 3 as well: $3 \\cdot 3 = 9$. So $\\frac35=\\frac9{15}$.' },

        { t: 'h', text: 'Reducing: a coarser cut' },
        { t: 'math', tex: '\\frac{18}{24}=\\frac{18:6}{24:6}=\\frac{3}{4}' },
        { t: 'p', text: 'Reducing is the reverse of expanding. You look for a number that divides the numerator **and** the denominator. Here it is 6. The largest such number is called the **greatest common divisor** (GCD). You do not have to find it right away: you can also reduce in several steps.' },
        { t: 'math', tex: '\\frac{45}{60}=\\frac{9}{12}=\\frac{3}{4}' },
        { t: 'list', items: [
          'Divisible by **2**: the last digit is even.',
          'Divisible by **5**: the last digit is 0 or 5.',
          'Divisible by **3**: the digit sum is divisible by 3. For 45, $4 + 5 = 9$; for 60, $6 + 0 = 6$. So you can reduce by 3.',
          'Divisible by **9**: the digit sum is divisible by 9.',
        ] },
        { t: 'p', text: 'A fraction is in **lowest terms** when no number bigger than 1 divides both the numerator and the denominator. In the game only the fraction in lowest terms counts. Check at the end: are both numbers still divisible by 2, 3 or 5?' },

        { t: 'h', text: 'Why expand? Comparing and calculating' },
        { t: 'p', text: 'Which fraction is bigger, $\\frac34$ or $\\frac56$? Expand both to the common denominator 12: $\\frac34=\\frac9{12}$ and $\\frac56=\\frac{10}{12}$. Ten twelfths are more than nine twelfths, so $\\frac56$ is bigger. You need the same step when you add fractions with different denominators.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 12, filled: 9, label: '9/12' }, { parts: 12, filled: 10, label: '10/12' }] },
          caption: 'With the same denominator you see at once which bar is filled further: $\\frac9{12}<\\frac{10}{12}$.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Reducing only the top or only the bottom: $\\frac68=\\frac38$ is wrong. Whatever you divide on top, you must divide on the bottom too. The right answer is $\\frac68=\\frac34$.',
          'Subtracting instead of dividing: if you take 2 away from the top and the bottom of $\\frac68$, you get $\\frac46=\\frac23$. That is smaller than $\\frac34$. You reduce by **dividing**.',
          'Adding when expanding: $\\frac35=\\frac{8}{10}$ is wrong (both plus 5). The right answer is $\\frac35=\\frac6{10}$. Expanding means **multiplying**.',
          'Swapping numerator and denominator: $\\frac68=\\frac43$ is wrong. $\\frac68$ is less than 1, $\\frac43$ is more than 1.',
          'Not finished reducing: $\\frac{12}{18}=\\frac69$ goes on to $\\frac23$. If both numbers can still be divided by the same number, you are not done.',
        ] },

        { t: 'try', items: ['$\\frac35=\\frac{\\square}{15}$', 'Reduce $\\frac{18}{30}$', 'Reduce $\\frac{15}{40}$'], solution: '9 · $\\frac35$ · $\\frac38$' },
      ],
    },
  },

  {
    id: 'c2-brueche-addieren',
    keywords: {
      de: ['brüche addieren', 'brüche subtrahieren', 'brüche abziehen', 'gleichnamig', 'ungleichnamig', 'hauptnenner',
        'kleinstes gemeinsames vielfaches', 'kgv', 'plus bruch', 'bruch zusammenzählen', 'gemischte zahlen addieren',
        'unechter bruch', 'fehlender bruch', 'bruchrechnen'],
      en: ['adding fractions', 'subtracting fractions', 'like denominators', 'unlike denominators', 'common denominator',
        'least common multiple', 'lcm', 'add fractions', 'mixed numbers', 'improper fraction', 'missing fraction'],
    },
    related: ['c2-erweitern-kuerzen', 'c2-bruch-begriff', 'c2-bruch-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Brüche mit **gleichem Nenner** addierst du, indem du nur die Zähler addierst: Der Nenner bleibt. Bei **verschiedenen Nennern** machst du sie erst gleich, indem du erweiterst.' },

        { t: 'h', text: '1. Gleicher Nenner' },
        { t: 'math', tex: '\\frac{2}{8}+\\frac{3}{8}=\\frac{5}{8}' },
        { t: 'p', text: '*Warum funktioniert das?* Der Nenner ist wie eine Einheit: 2 Achtel und 3 Achtel sind zusammen 5 Achtel, so wie 2 Äpfel und 3 Äpfel 5 Äpfel sind. Die Einheit „Achtel“ ändert sich nicht.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 8, filled: 2, label: '2/8' }, { parts: 8, filled: 3, label: '3/8' }, { parts: 8, filled: 5, label: '5/8' }] },
          caption: 'Zwei Achtel und drei Achtel ergeben fünf Achtel.' },
        { t: 'p', text: 'Beim Abziehen ist es genauso. Danach kürzt du, wenn es geht:' },
        { t: 'math', tex: '\\frac{7}{9}-\\frac{4}{9}=\\frac{3}{9}=\\frac{1}{3}' },

        { t: 'h', text: '2. Verschiedene Nenner' },
        { t: 'p', text: 'Drittel und Halbe kannst du nicht direkt zusammenzählen, denn die Einheiten sind verschieden. Du brauchst eine gemeinsame Einheit.' },
        { t: 'steps', items: [
          'Finde den **Hauptnenner**: die kleinste Zahl, in der beide Nenner aufgehen.',
          '**Erweitere** beide Brüche auf diesen Nenner.',
          'Addiere oder subtrahiere die Zähler. Der Nenner bleibt.',
          '**Kürze**, wenn es geht.',
        ] },
        { t: 'math', tex: '\\frac12+\\frac13=\\frac36+\\frac26=\\frac56' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 6, filled: 3, label: '1/2' }, { parts: 6, filled: 2, label: '1/3' }, { parts: 6, filled: 5, label: '5/6' }] },
          caption: 'Eine Hälfte sind 3 Sechstel, ein Drittel sind 2 Sechstel. Zusammen sind es 5 Sechstel.' },

        { t: 'h', text: 'Den Hauptnenner finden' },
        { t: 'p', text: 'Schreibe die Vielfachen des größeren Nenners auf, bis der kleinere hineinpasst. Bei den Nennern 4 und 6: 6, **12**. Die 4 geht in 12 auf. Der Hauptnenner ist 12.' },
        { t: 'math', tex: '\\frac14+\\frac56=\\frac3{12}+\\frac{10}{12}=\\frac{13}{12}=1\\frac1{12}' },
        { t: 'p', text: 'Du kannst auch einfach beide Nenner malnehmen. Das geht immer, aber die Zahlen werden oft größer als nötig. Bei 4 und 6 wären es 24 statt 12. Am Ende musst du dann kürzen: $\\frac{26}{24}=\\frac{13}{12}$.' },
        { t: 'p', text: 'Noch ein Beispiel zum Abziehen: $\\frac56-\\frac38$. Die Nenner 6 und 8 gehen beide in 24 auf. Es gilt $\\frac{20}{24}-\\frac9{24}=\\frac{11}{24}$.' },

        { t: 'h', text: 'Gemischte Zahlen' },
        { t: 'p', text: 'Ab Level 7 kommen gemischte Zahlen vor. Wandle sie in einen unechten Bruch um und rechne dann wie gewohnt. Das Ergebnis darf ein unechter Bruch bleiben.' },
        { t: 'math', tex: '2\\frac14-\\frac56=\\frac94-\\frac56=\\frac{27}{12}-\\frac{10}{12}=\\frac{17}{12}' },
        { t: 'fig', id: 'improper', args: { parts: 12, filled: 17 },
          caption: 'Siebzehn Zwölftel sind ein Ganzes und fünf Zwölftel: $\\frac{17}{12}=1\\frac5{12}$.' },

        { t: 'h', text: 'Wenn ein Bruch fehlt' },
        { t: 'p', text: 'Bei $\\square+\\frac13=\\frac56$ rechnest du rückwärts: Vom Ergebnis ziehst du den bekannten Bruch ab. $\\frac56-\\frac13=\\frac56-\\frac26=\\frac36=\\frac12$.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**Oben plus oben, unten plus unten:** $\\frac12+\\frac13=\\frac25$ ist falsch. Schätzprobe: $\\frac25$ ist kleiner als $\\frac12$, obwohl du noch etwas dazugetan hast.',
          '**Oben addiert, Nenner malgenommen:** $\\frac12+\\frac13=\\frac26$ ist falsch. Das ist nur ein Drittel.',
          '**Malgenommen statt addiert:** $\\frac12+\\frac13=\\frac16$ ist falsch. Eine Summe ist größer als jeder einzelne Bruch.',
          '**Den größeren Nenner behalten:** $\\frac12+\\frac13=\\frac23$ ist falsch. Die Stücke sind erst nach dem Erweitern gleich groß.',
          '**Beim Abziehen oben und unten einzeln abgezogen:** $\\frac34-\\frac13=\\frac21$ ist falsch. Das Ergebnis müsste kleiner als $\\frac34$ sein. Richtig ist $\\frac9{12}-\\frac4{12}=\\frac5{12}$. Ebenso falsch ist es, den Nenner einfach zu behalten ($\\frac24$) oder die Nenner zu multiplizieren ($\\frac2{12}$).',
          '**Addiert statt abgezogen** (oder umgekehrt): $\\frac34-\\frac13=\\frac{13}{12}$ ist falsch. Das Rechenzeichen genau lesen.',
          '**Bei einem fehlenden Bruch gleich addiert:** Bei $\\square+\\frac13=\\frac56$ ist nicht $\\frac56+\\frac13=\\frac76$ gesucht, sondern $\\frac56-\\frac13$.',
          '**Nicht gekürzt:** $\\frac36$ ist noch nicht fertig. Es muss $\\frac12$ heißen.',
        ] },

        { t: 'try', items: ['$\\frac5{12}+\\frac4{12}$', '$\\frac23-\\frac14$', '$\\frac56+\\frac34$'], solution: '$\\frac34$ · $\\frac5{12}$ · $\\frac{19}{12}=1\\frac7{12}$' },
      ],
      en: [
        { t: 'lead', text: 'Fractions with the **same denominator** are added by adding only the numerators: the denominator stays. With **different denominators** you first make them the same by expanding.' },

        { t: 'h', text: '1. The same denominator' },
        { t: 'math', tex: '\\frac{2}{8}+\\frac{3}{8}=\\frac{5}{8}' },
        { t: 'p', text: '*Why does it work?* The denominator is like a unit: 2 eighths and 3 eighths make 5 eighths, just as 2 apples and 3 apples make 5 apples. The unit “eighth” does not change.' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 8, filled: 2, label: '2/8' }, { parts: 8, filled: 3, label: '3/8' }, { parts: 8, filled: 5, label: '5/8' }] },
          caption: 'Two eighths and three eighths make five eighths.' },
        { t: 'p', text: 'Subtracting works the same way. Afterwards you reduce if you can:' },
        { t: 'math', tex: '\\frac{7}{9}-\\frac{4}{9}=\\frac{3}{9}=\\frac{1}{3}' },

        { t: 'h', text: '2. Different denominators' },
        { t: 'p', text: 'You cannot add thirds and halves directly, because the units are different. You need a common unit.' },
        { t: 'steps', items: [
          'Find the **common denominator**: the smallest number that both denominators divide.',
          '**Expand** both fractions to this denominator.',
          'Add or subtract the numerators. The denominator stays.',
          '**Reduce** if you can.',
        ] },
        { t: 'math', tex: '\\frac12+\\frac13=\\frac36+\\frac26=\\frac56' },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 6, filled: 3, label: '1/2' }, { parts: 6, filled: 2, label: '1/3' }, { parts: 6, filled: 5, label: '5/6' }] },
          caption: 'One half is 3 sixths, one third is 2 sixths. Together that is 5 sixths.' },

        { t: 'h', text: 'Finding the common denominator' },
        { t: 'p', text: 'Write down the multiples of the larger denominator until the smaller one fits. For the denominators 4 and 6: 6, **12**. 4 goes into 12. The common denominator is 12.' },
        { t: 'math', tex: '\\frac14+\\frac56=\\frac3{12}+\\frac{10}{12}=\\frac{13}{12}=1\\frac1{12}' },
        { t: 'p', text: 'You can also simply multiply the two denominators. That always works, but the numbers are often bigger than needed. For 4 and 6 it would be 24 instead of 12. At the end you then have to reduce: $\\frac{26}{24}=\\frac{13}{12}$.' },
        { t: 'p', text: 'One more example for subtracting: $\\frac56-\\frac38$. The denominators 6 and 8 both go into 24. So $\\frac{20}{24}-\\frac9{24}=\\frac{11}{24}$.' },

        { t: 'h', text: 'Mixed numbers' },
        { t: 'p', text: 'From level 7 on, mixed numbers appear. Turn them into an improper fraction and then calculate as usual. The result may stay an improper fraction.' },
        { t: 'math', tex: '2\\frac14-\\frac56=\\frac94-\\frac56=\\frac{27}{12}-\\frac{10}{12}=\\frac{17}{12}' },
        { t: 'fig', id: 'improper', args: { parts: 12, filled: 17 },
          caption: 'Seventeen twelfths are one whole and five twelfths: $\\frac{17}{12}=1\\frac5{12}$.' },

        { t: 'h', text: 'When a fraction is missing' },
        { t: 'p', text: 'For $\\square+\\frac13=\\frac56$ you work backwards: the result take away the known fraction. $\\frac56-\\frac13=\\frac56-\\frac26=\\frac36=\\frac12$.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          '**Top plus top, bottom plus bottom:** $\\frac12+\\frac13=\\frac25$ is wrong. Estimate: $\\frac25$ is smaller than $\\frac12$, although you added something.',
          '**Adding the tops, multiplying the bottoms:** $\\frac12+\\frac13=\\frac26$ is wrong. That is only one third.',
          '**Multiplying instead of adding:** $\\frac12+\\frac13=\\frac16$ is wrong. A sum is bigger than each single fraction.',
          '**Keeping the bigger denominator:** $\\frac12+\\frac13=\\frac23$ is wrong. The pieces only have the same size after expanding.',
          '**Subtracting top and bottom separately:** $\\frac34-\\frac13=\\frac21$ is wrong. The result must be smaller than $\\frac34$. The right answer is $\\frac9{12}-\\frac4{12}=\\frac5{12}$. It is equally wrong to just keep the denominator ($\\frac24$) or to multiply the denominators ($\\frac2{12}$).',
          '**Adding instead of subtracting** (or the other way round): $\\frac34-\\frac13=\\frac{13}{12}$ is wrong. Read the sign carefully.',
          '**Adding straight away when a fraction is missing:** for $\\square+\\frac13=\\frac56$ you do not want $\\frac56+\\frac13=\\frac76$ but $\\frac56-\\frac13$.',
          '**Not reduced:** $\\frac36$ is not finished. It must be $\\frac12$.',
        ] },

        { t: 'try', items: ['$\\frac5{12}+\\frac4{12}$', '$\\frac23-\\frac14$', '$\\frac56+\\frac34$'], solution: '$\\frac34$ · $\\frac5{12}$ · $\\frac{19}{12}=1\\frac7{12}$' },
      ],
    },
  },

  {
    id: 'c2-brueche-mal-geteilt',
    keywords: {
      de: ['brüche malnehmen', 'bruch mal bruch', 'kehrwert', 'brüche teilen', 'durch einen bruch teilen', 'kürzen',
        'über kreuz kürzen', 'gemischte zahl', 'unechter bruch', 'brüche multiplizieren', 'brüche dividieren',
        'zähler mal zähler', 'bruchrechnen'],
      en: ['multiplying fractions', 'dividing fractions', 'reciprocal', 'cross cancel', 'mixed number', 'improper fraction',
        'fraction times fraction', 'divide by a fraction', 'flip and multiply', 'numerator times numerator',
        'fraction division', 'fraction multiplication'],
    },
    related: ['c2-erweitern-kuerzen', 'c2-brueche-addieren', 'c2-bruch-fehler'],
    body: {
      de: [
        { t: 'lead', text: 'Beim **Malnehmen** rechnest du Zähler mal Zähler und Nenner mal Nenner. Beim **Teilen** drehst du den zweiten Bruch um und rechnest dann mal.' },
        { t: 'note', text: 'Im Spiel steht × und ÷. In der Schule schreibst du meist · und : . Das ist dasselbe.' },

        { t: 'h', text: '1. Brüche multiplizieren' },
        { t: 'p', text: 'Regel: **Zähler · Zähler, Nenner · Nenner.** Einen gemeinsamen Nenner brauchst du hier **nicht**.' },
        { t: 'math', tex: '\\frac{2}{3}\\cdot\\frac{3}{4}=\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}' },
        { t: 'fig', id: 'fractionProduct', args: { n1: 2, d1: 3, n2: 3, d2: 4 },
          caption: 'Die Spalten zeigen $\\frac23$ (grün), die Zeilen $\\frac34$ (blau). Das goldene Feld liegt in beiden: 6 von 12 Feldern, also $\\frac12$.' },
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
          'Beim Malnehmen die Nenner addiert: $\\frac13\\cdot\\frac13=\\frac16$ ist falsch, richtig ist $\\frac19$.',
          'Statt zu malnehmen die Brüche addiert: $\\frac12\\cdot\\frac13=\\frac56$ ist falsch, richtig ist $\\frac16$. Das Rechenzeichen genau lesen.',
          'Beim Teilen den **falschen** Bruch umgedreht. Nur der zweite (hinter dem Doppelpunkt) wird umgedreht.',
          'Beim Teilen gar nichts umgedreht und einfach malgenommen: $\\frac12:\\frac14=\\frac18$ ist falsch, richtig ist $\\frac12\\cdot\\frac41=2$. Geteilt durch einen Bruch kleiner als 1 muss das Ergebnis größer werden.',
          'Am Ende das Ergebnis noch einmal umgedreht: Bei $\\frac23:\\frac45$ kommt $\\frac56$ heraus, nicht $\\frac65$.',
          'Das Kürzen vergessen. Im Spiel zählt nur der vollständig gekürzte Bruch.',
        ] },

        { t: 'try', items: ['$\\frac34\\cdot\\frac25$', '$\\frac12:\\frac34$', '$2\\frac13\\cdot\\frac37$'], solution: '$\\frac{3}{10}$ · $\\frac23$ · 1' },
      ],
      en: [
        { t: 'lead', text: 'When you **multiply**, you do numerator times numerator and denominator times denominator. When you **divide**, you flip the second fraction and then multiply.' },
        { t: 'note', text: 'In the game you see × and ÷. Some schools write · and : instead. It means the same.' },

        { t: 'h', text: '1. Multiplying fractions' },
        { t: 'p', text: 'Rule: **numerator · numerator, denominator · denominator.** You do **not** need a common denominator here.' },
        { t: 'math', tex: '\\frac{2}{3}\\cdot\\frac{3}{4}=\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}' },
        { t: 'fig', id: 'fractionProduct', args: { n1: 2, d1: 3, n2: 3, d2: 4 },
          caption: 'The columns show $\\frac23$ (green), the rows $\\frac34$ (blue). The gold part lies in both: 6 of 12 squares, so $\\frac12$.' },
        { t: 'p', text: '*Why does it work?* Picture a bar of chocolate. You take a third of it, and of that you take half. That is one sixth of the bar: $\\frac12\\cdot\\frac13=\\frac16$. The denominator gets bigger because the pieces get smaller.' },
        { t: 'fig', id: 'areaProduct', args: { cols: 3, rows: 2, pickCols: 1, pickRows: 1 },
          caption: 'The rectangle has 6 squares. One third is the left column, one half is the top row (both green). The gold square lies in both: $\\frac12\\cdot\\frac13=\\frac16$.' },

        { t: 'h', text: 'Trick: reduce first, then calculate' },
        { t: 'p', text: 'You can **cross-cancel** before you multiply. That keeps the numbers small.' },
        { t: 'p', text: '$\\frac{2}{3}\\cdot\\frac{3}{4}$: the 3 on top and the 3 on the bottom cancel. What is left is $\\frac{2}{4}=\\frac12$.' },

        { t: 'h', text: 'A whole number times a fraction' },
        { t: 'p', text: 'Write the whole number as a fraction with the denominator 1.' },
        { t: 'math', tex: '3\\cdot\\frac{2}{5}=\\frac{3}{1}\\cdot\\frac{2}{5}=\\frac{6}{5}=1\\frac{1}{5}' },

        { t: 'h', text: 'Mixed numbers' },
        { t: 'p', text: '**First** turn them into an improper fraction.' },
        { t: 'math', tex: '1\\frac12\\cdot\\frac23=\\frac32\\cdot\\frac23=\\frac66=1' },

        { t: 'h', text: '2. Dividing fractions' },
        { t: 'p', text: 'Rule: **dividing by a fraction means multiplying by its reciprocal.**' },
        { t: 'p', text: 'You get the **reciprocal** by swapping the numerator and the denominator: the reciprocal of $\\frac45$ is $\\frac54$. The reciprocal of 4 is $\\frac14$.' },
        { t: 'math', tex: '\\frac{2}{3}:\\frac{4}{5}=\\frac{2}{3}\\cdot\\frac{5}{4}=\\frac{10}{12}=\\frac{5}{6}' },
        { t: 'p', text: '*Why does it work?* Ask: “How many times does $\\frac14$ fit into 3?” Each whole holds 4 fourths, so 3 wholes hold 12. So $3:\\frac14=3\\cdot4=12$.' },
        { t: 'fig', id: 'strips', args: { wholes: 3, parts: 4 },
          caption: 'Three wholes, each cut into fourths: that makes 12 fourths.' },

        { t: 'h', text: 'Quick estimate' },
        { t: 'list', items: [
          'Times a fraction **smaller than 1** → the result gets **smaller**.',
          'Divided by a fraction **smaller than 1** → the result gets **bigger**.',
        ] },
        { t: 'p', text: 'If your result does not do that, you probably made a slip.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Finding a common denominator first when multiplying. That is not needed and costs time.',
          'Adding the denominators when multiplying: $\\frac13\\cdot\\frac13=\\frac16$ is wrong, the right answer is $\\frac19$.',
          'Adding the fractions instead of multiplying: $\\frac12\\cdot\\frac13=\\frac56$ is wrong, the right answer is $\\frac16$. Read the sign carefully.',
          'Flipping the **wrong** fraction when dividing. Only the second one (after the division sign) is flipped.',
          'Flipping nothing when dividing and just multiplying: $\\frac12:\\frac14=\\frac18$ is wrong, the right answer is $\\frac12\\cdot\\frac41=2$. Dividing by a fraction smaller than 1 must make the result bigger.',
          'Flipping the result once more at the end: $\\frac23:\\frac45$ gives $\\frac56$, not $\\frac65$.',
          'Forgetting to reduce. In the game only the fraction in lowest terms counts.',
        ] },

        { t: 'try', items: ['$\\frac34\\cdot\\frac25$', '$\\frac12:\\frac34$', '$2\\frac13\\cdot\\frac37$'], solution: '$\\frac{3}{10}$ · $\\frac23$ · 1' },
      ],
    },
  },

  {
    id: 'c2-bruch-fehler',
    keywords: {
      de: ['fehler bruchrechnen', 'typische fehler', 'brüche falsch', 'schätzprobe', 'probe', 'zähler und nenner addieren',
        'falsch gekürzt', 'summen kürzen', 'bruch teilen fehler', 'bruchrechnen fehler', 'warum falsch', 'häufige fehler',
        'gemischte zahlen fehler'],
      en: ['fraction mistakes', 'common errors', 'typical mistakes', 'wrong answer fractions', 'estimate check',
        'why is it wrong', 'adding numerators and denominators', 'cancelling sums', 'check your answer',
        'mixed numbers mistakes', 'fraction errors'],
    },
    related: ['c2-bruch-begriff', 'c2-erweitern-kuerzen', 'c2-brueche-addieren', 'c2-brueche-mal-geteilt'],
    body: {
      de: [
        { t: 'lead', text: 'Beim Bruchrechnen passieren immer dieselben Fehler. Hier siehst du jeden mit der falschen Rechnung, dem Grund und der richtigen Lösung. Mit einer kurzen **Schätzprobe** findest du die meisten selbst.' },

        { t: 'h', text: 'Zuerst: die Schätzprobe' },
        { t: 'list', items: [
          'Eine **Summe** ist größer als jeder einzelne Bruch. Eine **Differenz** ist kleiner als der erste Bruch.',
          'Mal einen Bruch **kleiner als 1** macht kleiner. Geteilt durch einen Bruch **kleiner als 1** macht größer.',
          'Beim Teilen hilft die **Probe mit Malnehmen**: Ergebnis mal Teiler muss die Ausgangszahl ergeben.',
        ] },

        { t: 'h', text: 'Beim Addieren und Abziehen' },
        { t: 'pitfalls', items: [
          '**Zähler und Nenner einzeln addiert:** $\\frac12+\\frac13=\\frac25$. Warum falsch? $\\frac25$ ist kleiner als $\\frac12$, obwohl du etwas dazugetan hast. Richtig: erst gleichnamig machen, $\\frac36+\\frac26=\\frac56$.',
          '**Beim Abziehen oben und unten einzeln abgezogen:** $\\frac34-\\frac13=\\frac21$. Warum falsch? Das Ergebnis 2 ist größer als $\\frac34$, aber Abziehen macht kleiner. Richtig: $\\frac9{12}-\\frac4{12}=\\frac5{12}$.',
          '**Zähler abgezogen, größeren Nenner behalten:** $\\frac56-\\frac13=\\frac46$. Warum falsch? Sechstel und Drittel sind verschiedene Einheiten. Richtig: $\\frac56-\\frac26=\\frac36=\\frac12$.',
        ] },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 5, filled: 2, label: '2/5' }] },
          caption: 'Die Schätzprobe zu $\\frac12+\\frac13=\\frac25$: Der Streifen von $\\frac25$ ist kürzer als der von $\\frac12$. Das kann keine Summe sein.' },

        { t: 'h', text: 'Beim Erweitern und Kürzen' },
        { t: 'pitfalls', items: [
          '**Beim Erweitern addiert:** $\\frac12=\\frac34$ (beide plus 2). Warum falsch? $\\frac34$ ist mehr als die Hälfte. Richtig: mit 2 **malnehmen**, $\\frac12=\\frac24$.',
          '**Nur oben oder nur unten gekürzt:** $\\frac68=\\frac38$. Warum falsch? $\\frac38$ ist nur halb so groß wie $\\frac68$. Richtig: oben **und** unten durch 2, $\\frac68=\\frac34$.',
          '**Aus einer Summe gekürzt:** $\\frac{2+3}{2+5}=\\frac35$ (die 2 gestrichen). Warum falsch? Kürzen darfst du nur Faktoren, keine Summanden. Rechne zuerst aus: $\\frac{2+3}{2+5}=\\frac57$. Aus $\\frac{2\\cdot3}{2\\cdot5}=\\frac35$ darfst du die 2 streichen.',
          '**Nicht fertig gekürzt:** $\\frac{12}{18}=\\frac69$. Warum zu wenig? Beide Zahlen sind noch durch 3 teilbar. Richtig: $\\frac23$. Im Spiel zählt nur der vollständig gekürzte Bruch.',
        ] },

        { t: 'h', text: 'Beim Malnehmen und Teilen' },
        { t: 'pitfalls', items: [
          '**Brüche addiert statt malgenommen:** $\\frac12\\cdot\\frac13=\\frac56$. Warum falsch? Ein Bruchteil von einem Bruchteil ist kleiner als jeder der beiden. Richtig: $\\frac16$.',
          '**Beim Malnehmen den Nenner addiert oder behalten:** $\\frac13\\cdot\\frac13=\\frac16$ oder $\\frac13$. Warum falsch? Ein Drittel von einem Drittel ist ein Neuntel, wie das Bild zeigt. Richtig: Zähler mal Zähler, Nenner mal Nenner.',
          '**Beim Teilen nichts umgedreht:** $\\frac12:\\frac14=\\frac18$. Warum falsch? Geteilt durch einen kleinen Bruch muss das Ergebnis größer werden. Probe: $\\frac18\\cdot\\frac14$ ist nicht $\\frac12$. Richtig: $\\frac12\\cdot\\frac41=2$, Probe $2\\cdot\\frac14=\\frac12$.',
          '**Den ersten statt den zweiten Bruch umgedreht:** $\\frac12:\\frac14=\\frac21\\cdot\\frac14=\\frac12$. Warum falsch? Die Probe $\\frac12\\cdot\\frac14=\\frac18$ ergibt nicht $\\frac12$. Nur der Bruch **hinter** dem Doppelpunkt wird umgedreht.',
          '**Gemischte Zahlen getrennt malgenommen:** $1\\frac12\\cdot1\\frac12=1\\cdot1+\\frac12\\cdot\\frac12=1\\frac14$. Warum falsch? Du hast zwei Teilprodukte vergessen. Richtig: erst unechte Brüche, $\\frac32\\cdot\\frac32=\\frac94=2\\frac14$.',
        ] },
        { t: 'fig', id: 'fractionProduct', args: { n1: 1, d1: 3, n2: 1, d2: 3 },
          caption: 'Ein Drittel (Spalte) von einem Drittel (Zeile) ist das goldene Feld, eines von neun: $\\frac13\\cdot\\frac13=\\frac19$.' },

        { t: 'h', text: 'Mehr dazu' },
        { t: 'p', text: 'Wie es richtig geht, steht in den Einträgen „Was ist ein Bruch?“, „Brüche erweitern und kürzen“, „Brüche addieren und subtrahieren“ und „Brüche multiplizieren und dividieren“.' },

        { t: 'try', items: ['Ein Schüler rechnet $\\frac14+\\frac13=\\frac27$. Was ist richtig?', 'Ein Schüler rechnet $\\frac23:\\frac12=\\frac13$. Was ist richtig?', 'Ein Schüler kürzt $\\frac68$ zu $\\frac38$. Was ist richtig?'], solution: '$\\frac7{12}$ · $\\frac43$ · $\\frac34$' },
      ],
      en: [
        { t: 'lead', text: 'The same mistakes happen again and again with fractions. Here you see each one with the wrong calculation, the reason and the right solution. A quick **estimate check** finds most of them by yourself.' },

        { t: 'h', text: 'First: the estimate check' },
        { t: 'list', items: [
          'A **sum** is bigger than each single fraction. A **difference** is smaller than the first fraction.',
          'Times a fraction **smaller than 1** makes smaller. Divided by a fraction **smaller than 1** makes bigger.',
          'For division, the **check by multiplying** helps: result times divisor must give the starting number.',
        ] },

        { t: 'h', text: 'When adding and subtracting' },
        { t: 'pitfalls', items: [
          '**Adding numerators and denominators separately:** $\\frac12+\\frac13=\\frac25$. Why is it wrong? $\\frac25$ is smaller than $\\frac12$, although you added something. Right: make the denominators equal first, $\\frac36+\\frac26=\\frac56$.',
          '**Subtracting top and bottom separately:** $\\frac34-\\frac13=\\frac21$. Why is it wrong? The result 2 is bigger than $\\frac34$, but subtracting makes smaller. Right: $\\frac9{12}-\\frac4{12}=\\frac5{12}$.',
          '**Subtracting the numerators, keeping the bigger denominator:** $\\frac56-\\frac13=\\frac46$. Why is it wrong? Sixths and thirds are different units. Right: $\\frac56-\\frac26=\\frac36=\\frac12$.',
        ] },
        { t: 'fig', id: 'fractionBars', args: { bars: [{ parts: 2, filled: 1, label: '1/2' }, { parts: 5, filled: 2, label: '2/5' }] },
          caption: 'The estimate check for $\\frac12+\\frac13=\\frac25$: the bar for $\\frac25$ is shorter than the one for $\\frac12$. That cannot be a sum.' },

        { t: 'h', text: 'When expanding and reducing' },
        { t: 'pitfalls', items: [
          '**Adding when expanding:** $\\frac12=\\frac34$ (both plus 2). Why is it wrong? $\\frac34$ is more than half. Right: **multiply** by 2, $\\frac12=\\frac24$.',
          '**Reducing only the top or only the bottom:** $\\frac68=\\frac38$. Why is it wrong? $\\frac38$ is only half as big as $\\frac68$. Right: divide the top **and** the bottom by 2, $\\frac68=\\frac34$.',
          '**Cancelling out of a sum:** $\\frac{2+3}{2+5}=\\frac35$ (the 2 crossed out). Why is it wrong? You may only cancel factors, not addends. Work out first: $\\frac{2+3}{2+5}=\\frac57$. From $\\frac{2\\cdot3}{2\\cdot5}=\\frac35$ you may cross out the 2.',
          '**Not fully reduced:** $\\frac{12}{18}=\\frac69$. Why is it too little? Both numbers are still divisible by 3. Right: $\\frac23$. In the game only the fraction in lowest terms counts.',
        ] },

        { t: 'h', text: 'When multiplying and dividing' },
        { t: 'pitfalls', items: [
          '**Adding the fractions instead of multiplying:** $\\frac12\\cdot\\frac13=\\frac56$. Why is it wrong? A part of a part is smaller than either of the two. Right: $\\frac16$.',
          '**Adding or keeping the denominator when multiplying:** $\\frac13\\cdot\\frac13=\\frac16$ or $\\frac13$. Why is it wrong? One third of one third is one ninth, as the picture shows. Right: numerator times numerator, denominator times denominator.',
          '**Flipping nothing when dividing:** $\\frac12:\\frac14=\\frac18$. Why is it wrong? Divided by a small fraction the result must get bigger. Check: $\\frac18\\cdot\\frac14$ is not $\\frac12$. Right: $\\frac12\\cdot\\frac41=2$, check $2\\cdot\\frac14=\\frac12$.',
          '**Flipping the first instead of the second fraction:** $\\frac12:\\frac14=\\frac21\\cdot\\frac14=\\frac12$. Why is it wrong? The check $\\frac12\\cdot\\frac14=\\frac18$ does not give $\\frac12$. Only the fraction **after** the division sign is flipped.',
          '**Multiplying mixed numbers part by part:** $1\\frac12\\cdot1\\frac12=1\\cdot1+\\frac12\\cdot\\frac12=1\\frac14$. Why is it wrong? You left out two partial products. Right: improper fractions first, $\\frac32\\cdot\\frac32=\\frac94=2\\frac14$.',
        ] },
        { t: 'fig', id: 'fractionProduct', args: { n1: 1, d1: 3, n2: 1, d2: 3 },
          caption: 'One third (column) of one third (row) is the gold square, one out of nine: $\\frac13\\cdot\\frac13=\\frac19$.' },

        { t: 'h', text: 'More on this' },
        { t: 'p', text: 'How to do it right is explained in the entries “What is a fraction?”, “Equivalent fractions: expanding and reducing”, “Adding and subtracting fractions” and “Multiplying and dividing fractions”.' },

        { t: 'try', items: ['A student calculates $\\frac14+\\frac13=\\frac27$. What is right?', 'A student calculates $\\frac23:\\frac12=\\frac13$. What is right?', 'A student reduces $\\frac68$ to $\\frac38$. What is right?'], solution: '$\\frac7{12}$ · $\\frac43$ · $\\frac34$' },
      ],
    },
  },
];
