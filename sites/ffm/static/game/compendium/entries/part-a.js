// Content of entries CONTENT_A: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_A = [
  {
    id: 'c1-zahlen',
    keywords: {
      de: ['zahlen', 'zahlen bis 60', 'zehner', 'einer', 'stellenwert', 'zählen', 'vergleichen', 'größer', 'kleiner', 'gerade', 'ungerade',
        'zahlenstrahl', 'vorgänger', 'nachfolger', 'fünferschritte', 'zehnerschritte', 'zahlendreher'],
      en: ['numbers', 'numbers up to 60', 'tens', 'ones', 'place value', 'counting', 'compare', 'greater than', 'less than', 'even',
        'odd', 'number line', 'skip counting', 'before and after'],
    },
    related: ['c1-addition', 'c1-subtraktion', 'c1-schaetzen-pruefen'],
    body: {
      de: [
        { t: 'lead', text: 'Jede Zahl bis 60 besteht aus Zehnern und Einern. Wer das sieht, rechnet schneller.' },
        { t: 'h', text: 'Zehner und Einer' },
        { t: 'p', text: 'Zehn Dinge bilden einen Zehner. Was übrig bleibt, sind die Einer. 34 sind 3 Zehner und 4 Einer: 34 = 30 + 4.' },
        { t: 'fig', id: 'tenFrame', args: { frames: 2, filled: 14 }, caption: '14 ist ein voller Zehner und 4 Einer.' },
        { t: 'fig', id: 'placeValue', args: { heads: ['Zehner', 'Einer'], counts: [3, 4] }, caption: 'Die 34 hat 3 Plättchen bei den Zehnern und 4 bei den Einern.' },
        { t: 'table', head: ['Zahl', 'Zehner', 'Einer'], rows: [['14', '1', '4'], ['27', '2', '7'], ['40', '4', '0'], ['58', '5', '8']],
          caption: 'Bei 40 gibt es keine Einer. Die 0 hält den Platz frei.' },

        { t: 'h', text: 'Zahlen vergleichen' },
        { t: 'p', text: 'Schau zuerst auf die Zehner. Mehr Zehner heißt: die Zahl ist größer. 47 hat 4 Zehner, 38 nur 3. Also ist 47 größer als 38.' },
        { t: 'p', text: 'Sind die Zehner gleich, entscheiden die Einer: 46 ist kleiner als 49.' },
        { t: 'p', text: 'Zwei Zeichen helfen dir: $47 > 38$ („größer als“) und $46 < 49$ („kleiner als“). Die Spitze zeigt immer auf die kleinere Zahl.' },

        { t: 'h', text: 'Gerade und ungerade' },
        { t: 'p', text: 'Eine gerade Zahl kannst du in lauter Paare legen, es bleibt keiner übrig. Sie endet auf 0, 2, 4, 6 oder 8: zum Beispiel 18 und 40. Alle anderen sind ungerade: 25 endet auf 5, ein Einer bleibt allein.' },

        { t: 'h', text: 'In Schritten zählen' },
        { t: 'list', items: [
          'In Zweierschritten: 2, 4, 6, 8, 10, …',
          'In Fünferschritten: 5, 10, 15, …, 60.',
          'In Zehnerschritten: Nur die Zehnerzahl wächst, die Einer bleiben. Von 23 aus: 33, 43, 53.',
        ] },
        { t: 'fig', id: 'hundredChart', args: { upTo: 60, step: 5 }, caption: 'Die Fünferschritte enden immer auf 5 oder 0: Sie bilden zwei Spalten.' },
        { t: 'fig', id: 'numberLine', args: { min: 20, max: 50, hops: [{ from: 23, to: 33, label: '+10' }, { from: 33, to: 43, label: '+10' }], marks: [23, 33, 43] },
          caption: 'Zehn Schritte weiter: Die Zehner wachsen, die 3 bleibt.' },

        { t: 'h', text: 'Vorgänger und Nachfolger' },
        { t: 'p', text: 'Der Nachfolger ist die nächste Zahl, der Vorgänger die davor. Vor 40 kommt 39, nach 39 kommt 40. Nach 9 Einern fängt der nächste Zehner an.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Zahlendreher: 52 gelesen als 25. Merke dir: Die Zehner stehen links, die Einer rechts.',
          'Bei 40 die 0 vergessen und „4“ gesagt. Die 0 sagt: keine Einer, aber 4 Zehner.',
          'Das Zeichen falsch herum: $38 < 47$ ist richtig, $38 > 47$ ist falsch. Die Spitze zeigt auf die kleinere Zahl.',
          'Beim Weiterzählen über die Zehn gestolpert: Nach 29 kommt 30, nicht 210.',
        ] },

        { t: 'try', items: ['Wie viele Zehner und Einer hat 47?', 'Welche Zahl ist größer: 38 oder 41?', 'Zähle weiter: 35, 40, ?'], solution: '4 Zehner und 7 Einer · 41 · 45' },
      ],
      en: [
        { t: 'lead', text: 'Every number up to 60 is made of tens and ones. When you see that, you calculate faster.' },
        { t: 'h', text: 'Tens and ones' },
        { t: 'p', text: 'Ten things make one ten. What is left over are the ones. 34 is 3 tens and 4 ones: 34 = 30 + 4.' },
        { t: 'fig', id: 'tenFrame', args: { frames: 2, filled: 14 }, caption: '14 is one full ten and 4 ones.' },
        { t: 'fig', id: 'placeValue', args: { heads: ['Tens', 'Ones'], counts: [3, 4] }, caption: 'The number 34 has 3 counters in the tens column and 4 in the ones column.' },
        { t: 'table', head: ['Number', 'Tens', 'Ones'], rows: [['14', '1', '4'], ['27', '2', '7'], ['40', '4', '0'], ['58', '5', '8']],
          caption: 'In 40 there are no ones. The 0 keeps the place.' },

        { t: 'h', text: 'Comparing numbers' },
        { t: 'p', text: 'Look at the tens first. More tens means the number is bigger. 47 has 4 tens, 38 only 3. So 47 is greater than 38.' },
        { t: 'p', text: 'If the tens are equal, the ones decide: 46 is less than 49.' },
        { t: 'p', text: 'Two signs help you: $47 > 38$ (“greater than”) and $46 < 49$ (“less than”). The pointed end always points at the smaller number.' },

        { t: 'h', text: 'Even and odd' },
        { t: 'p', text: 'You can put an even number into pairs, and nothing is left over. It ends in 0, 2, 4, 6 or 8: for example 18 and 40. All the others are odd: 25 ends in 5, one is left on its own.' },

        { t: 'h', text: 'Counting in steps' },
        { t: 'list', items: [
          'In steps of two: 2, 4, 6, 8, 10, …',
          'In steps of five: 5, 10, 15, …, 60.',
          'In steps of ten: only the tens grow, the ones stay. From 23: 33, 43, 53.',
        ] },
        { t: 'fig', id: 'hundredChart', args: { upTo: 60, step: 5 }, caption: 'Steps of five always end in 5 or 0: they form two columns.' },
        { t: 'fig', id: 'numberLine', args: { min: 20, max: 50, hops: [{ from: 23, to: 33, label: '+10' }, { from: 33, to: 43, label: '+10' }], marks: [23, 33, 43] },
          caption: 'Ten steps on: the tens grow, the 3 stays.' },

        { t: 'h', text: 'Before and after' },
        { t: 'p', text: 'The number after is the next one, the number before is the one just below. Before 40 comes 39, after 39 comes 40. After 9 ones, the next ten begins.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Swapped digits: reading 52 as 25. Remember: tens on the left, ones on the right.',
          'Forgetting the 0 in 40 and saying “4”. The 0 says: no ones, but 4 tens.',
          'The sign the wrong way round: $38 < 47$ is right, $38 > 47$ is wrong. The pointed end points at the smaller number.',
          'Tripping when counting past a ten: after 29 comes 30, not 210.',
        ] },

        { t: 'try', items: ['How many tens and ones does 47 have?', 'Which is greater: 38 or 41?', 'Keep counting: 35, 40, ?'], solution: '4 tens and 7 ones · 41 · 45' },
      ],
    },
  },
  {
    id: 'c1-addition',
    keywords: {
      de: ['plus', 'addieren', 'addition', 'dazutun', 'zusammenzählen', 'summe', 'summand', 'tauschaufgabe', 'zehnerübergang', 'verdoppeln',
        'plus rechnen', 'zahlenstrahl', 'zehner und einer', 'zehnerfeld', 'ergänzen'],
      en: ['addition', 'add', 'plus', 'sum', 'addend', 'total', 'adding', 'swap', 'doubles', 'make ten', 'crossing ten', 'ten frame', 'number line'],
    },
    related: ['c1-subtraktion', 'c1-zahlen', 'c1-fehlende-zahl'],
    body: {
      de: [
        { t: 'lead', text: 'Plus heißt: dazutun. Du legst zwei Mengen zusammen und zählst, wie viele es jetzt sind.' },
        { t: 'h', text: 'So geht’s' },
        { t: 'p', text: 'Du hast 3 Murmeln, du bekommst 2 dazu. Jetzt hast du 5. Das schreibst du so: 3 + 2 = **5**. Die Zahlen vorn heißen Summanden, das Ergebnis heißt Summe.' },

        { t: 'h', text: 'Trick 1: Tauschen' },
        { t: 'p', text: 'Bei Plus darfst du die Zahlen tauschen: 2 + 6 ist dasselbe wie 6 + 2. Fang mit der größeren an und zähle die kleinere weiter: 6, 7, 8. Das ist leichter.' },

        { t: 'h', text: 'Trick 2: Verdoppeln und Nachbarn' },
        { t: 'p', text: 'Doppelte Zahlen merkst du dir leicht: 6 + 6 = 12. Die Nachbaraufgabe ist dann nur eins mehr: 6 + 7 = **13**.' },

        { t: 'h', text: 'Trick 3: Über die Zehn' },
        { t: 'p', text: '8 + 5 geht in zwei Schritten. Fülle erst den Zehner auf:' },
        { t: 'steps', items: [
          '8 + **2** = 10. Du nimmst 2 von der 5.',
          'Von der 5 bleiben 5 − 2 = **3** übrig. 10 + 3 = **13**.',
        ] },
        { t: 'fig', id: 'tenFrame', args: { frames: 2, filled: 13 }, caption: '8 und 5: Erst füllst du den Zehner voll, dann kommen 3 dazu. Das ergibt 13.' },
        { t: 'p', text: 'Die Rechnung in der Schule heißt „Zehnerübergang“.' },

        { t: 'h', text: 'Trick 4: Zehner und Einer getrennt' },
        { t: 'p', text: 'Bei größeren Zahlen rechnest du erst die Zehner, dann die Einer: 23 + 11 = 20 + 10 + 3 + 1 = 30 + 4 = **34**.' },
        { t: 'p', text: 'Geht es über die Zehn, nimmst du Trick 3 dazu: 27 + 8. Erst 27 + 3 = 30, dann noch 5 dazu: **35**.' },
        { t: 'fig', id: 'numberLine', args: { min: 26, max: 36, hops: [{ from: 27, to: 30, label: '+3' }, { from: 30, to: 35, label: '+5' }] },
          caption: 'Von 27 erst bis zur 30, dann noch 5 weiter bis 35.' },

        { t: 'h', text: 'Gut zu wissen' },
        { t: 'list', items: [
          'Plus null ändert nichts: 9 + 0 = 9.',
          'Plus und Minus gehören zusammen: Aus 8 + 5 = 13 wird 13 − 5 = 8.',
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Um eins daneben gezählt: 8 + 5 = 12 oder 14. Beim Weiterzählen zählt die Startzahl nicht mit.',
          'Nur eine Zahl als Ergebnis genommen: bei 8 + 5 „8“ oder „5“ gesagt. Du musst beide zusammentun.',
          'Minus statt Plus gerechnet: bei 8 + 5 den Unterschied 3 genommen. Schau zuerst auf das Rechenzeichen!',
          'Beim Zehnerübergang den Rest vergessen: 8 + 5 = 10 gerechnet, weil die 3 verloren ging.',
        ] },

        { t: 'try', items: ['7 + 5 = ?', '9 + 6 = ?', '24 + 13 = ?'], solution: '12 · 15 · 37' },
      ],
      en: [
        { t: 'lead', text: 'Plus means adding on. You put two amounts together and count how many there are now.' },
        { t: 'h', text: 'How it works' },
        { t: 'p', text: 'You have 3 marbles and you get 2 more. Now you have 5. You write it like this: 3 + 2 = **5**. The numbers in front are called addends, the result is called the sum.' },

        { t: 'h', text: 'Trick 1: Swap them' },
        { t: 'p', text: 'With plus you may swap the numbers: 2 + 6 is the same as 6 + 2. Start with the bigger one and count on the smaller one: 6, 7, 8. That is easier.' },

        { t: 'h', text: 'Trick 2: Doubles and neighbors' },
        { t: 'p', text: 'Doubles are easy to remember: 6 + 6 = 12. The neighbor problem is just one more: 6 + 7 = **13**.' },

        { t: 'h', text: 'Trick 3: Make ten' },
        { t: 'p', text: '8 + 5 works in two steps. First fill up the ten:' },
        { t: 'steps', items: [
          '8 + **2** = 10. You take 2 from the 5.',
          'What is left of the 5 is 5 − 2 = **3**. 10 + 3 = **13**.',
        ] },
        { t: 'fig', id: 'tenFrame', args: { frames: 2, filled: 13 }, caption: '8 and 5: first fill the ten, then 3 more come on. That makes 13.' },
        { t: 'p', text: 'This is sometimes called “making ten” or “bridging ten”.' },

        { t: 'h', text: 'Trick 4: Tens and ones separately' },
        { t: 'p', text: 'With bigger numbers, add the tens first and then the ones: 23 + 11 = 20 + 10 + 3 + 1 = 30 + 4 = **34**.' },
        { t: 'p', text: 'If it goes past a ten, use Trick 3 as well: 27 + 8. First 27 + 3 = 30, then 5 more: **35**.' },
        { t: 'fig', id: 'numberLine', args: { min: 26, max: 36, hops: [{ from: 27, to: 30, label: '+3' }, { from: 30, to: 35, label: '+5' }] },
          caption: 'From 27 first up to 30, then 5 more to 35.' },

        { t: 'h', text: 'Good to know' },
        { t: 'list', items: [
          'Plus zero changes nothing: 9 + 0 = 9.',
          'Plus and minus belong together: from 8 + 5 = 13 you get 13 − 5 = 8.',
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Counting one too few or too many: 8 + 5 = 12 or 14. When you count on, the start number does not count.',
          'Taking just one number as the answer: saying “8” or “5” for 8 + 5. You must put both together.',
          'Doing minus instead of plus: taking the difference 3 for 8 + 5. Always look at the sign first!',
          'Losing the rest when you make ten: working out 8 + 5 = 10 because the 3 got lost.',
        ] },

        { t: 'try', items: ['7 + 5 = ?', '9 + 6 = ?', '24 + 13 = ?'], solution: '12 · 15 · 37' },
      ],
    },
  },
  {
    id: 'c1-subtraktion',
    keywords: {
      de: ['minus', 'abziehen', 'wegnehmen', 'subtrahieren', 'subtraktion', 'differenz', 'unterschied', 'umkehraufgabe',
        'zehnerübergang', 'rückwärts zählen', 'zahlenstrahl', 'minus rechnen', 'fehlende zahl', 'zahlenfamilie'],
      en: ['subtraction', 'minus', 'take away', 'subtract', 'difference', 'number line', 'counting back', 'missing number', 'inverse operation', 'number family', 'fact family', 'crossing ten', 'minuend', 'subtrahend'],
    },
    related: ['c1-addition', 'c1-einmaleins'],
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
          'Die zweite Zahl als Ergebnis genommen: bei 8 − 3 die „3“ aufgeschrieben. Aber die 3 wird weggenommen, sie ist nicht das Ergebnis.',
          'Um eins daneben: 8 − 3 = 4 oder 6. Beim Rückwärtszählen zählt die Startzahl nicht mit: bei 8 − 3 ist der erste Schritt die 7.',
        ] },

        { t: 'try', items: ['9 − 4 = ?', '13 − 6 = ?', '12 − ? = 5'], solution: '5 · 7 · 7' },
      ],
      en: [
        { t: 'lead', text: 'Minus means taking something away. Or: how far apart are two numbers?' },
        { t: 'h', text: 'How it works' },
        { t: 'p', text: 'You have 8 apples. You eat 3 of them. How many are left?' },
        { t: 'fig', id: 'apples', args: { total: 8, crossed: 3 }, caption: '8 apples, 3 of them eaten: 5 are left.' },
        { t: 'p', text: '8 − 3 = **5**. The sign − is called “minus”. You read it: “Eight minus three is five.”' },

        { t: 'h', text: 'Trick 1: Count back' },
        { t: 'p', text: 'With small numbers you can count back. For 8 − 3 you start at 8 and hop three steps back: 7, 6, 5.' },
        { t: 'fig', id: 'numberLine', args: { min: 0, max: 10, hops: [{ from: 8, to: 5, label: '−3' }] },
          caption: 'Three steps back from 8 and you land on 5.' },

        { t: 'h', text: 'Trick 2: The turn-around problem' },
        { t: 'p', text: 'Minus and plus belong together. If 8 − 3 is hard, ask yourself: “What must I add to 3 to get 8?”' },
        { t: 'p', text: '3 + **5** = 8, so 8 − 3 = 5.' },
        { t: 'p', text: 'These four problems are one family:' },
        { t: 'list', items: ['3 + 5 = 8', '5 + 3 = 8', '8 − 3 = 5', '8 − 5 = 3'] },

        { t: 'h', text: 'Trick 3: Go through ten' },
        { t: 'p', text: '15 − 7 is hard to do in one go. Do it in two steps:' },
        { t: 'steps', items: [
          'First down to ten: 15 − **5** = 10.',
          'Then the rest: you still have to take away 7 − 5 = **2**. 10 − 2 = **8**.',
        ] },
        { t: 'p', text: 'So 15 − 7 = **8**.' },
        { t: 'fig', id: 'numberLine', args: { min: 5, max: 16, hops: [{ from: 15, to: 10, label: '−5' }, { from: 10, to: 8, label: '−2' }] },
          caption: 'First 15 → 10, then 10 → 8.' },

        { t: 'h', text: 'Good to know' },
        { t: 'list', items: [
          'A number minus zero stays the same: 7 − 0 = 7.',
          'A number minus itself is zero: 7 − 7 = 0.',
          'With minus you **must not swap** the numbers: 8 − 3 is not the same as 3 − 8. In the game the bigger number always comes first.',
        ] },

        { t: 'h', text: 'When a number is missing: 10 − ? = 6' },
        { t: 'p', text: 'Turn it into a plus problem: 6 + ? = 10. The missing number is **4**.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Swapping the numbers: working out “3 − 8” for 8 − 3.',
          'Going the wrong way when crossing ten: 15 − 7 = 12 (because “7 − 5 = 2” and then 10 + 2).',
          'Reading plus instead of minus. Always look at the sign first!',
          'Taking the second number as the answer: writing “3” for 8 − 3. But the 3 is taken away, it is not the result.',
          'Being off by one: 8 − 3 = 4 or 6. When you count back, the start number does not count: for 8 − 3 the first step lands on 7.',
        ] },

        { t: 'try', items: ['9 − 4 = ?', '13 − 6 = ?', '12 − ? = 5'], solution: '5 · 7 · 7' },
      ],
    },
  },
  {
    id: 'c1-fehlende-zahl',
    keywords: {
      de: ['fehlende zahl', 'platzhalter', 'lücke', 'fragezeichen', 'unbekannte', 'umkehraufgabe', 'rückwärts rechnen', 'ergänzen', 'probe',
        'gleichung', 'minuend', 'subtrahend', 'faktor fehlt', 'was fehlt'],
      en: ['missing number', 'missing operand', 'unknown', 'placeholder', 'blank', 'question mark', 'inverse operation', 'work backwards',
        'fill in', 'equation', 'check by substituting', 'what is missing'],
    },
    related: ['c1-addition', 'c1-subtraktion', 'c1-division'],
    body: {
      de: [
        { t: 'lead', text: 'Ist eine Zahl verdeckt, drehst du die Aufgabe um. Mit der Umkehraufgabe findest du die fehlende Zahl.' },
        { t: 'h', text: 'Die Idee' },
        { t: 'p', text: 'Im Spiel steht manchmal ein Fragezeichen: 6 + ? = 10. Du sollst die Zahl finden, die an der Stelle fehlt. Frag dich: „Wie viel fehlt von 6 bis 10?“' },
        { t: 'fig', id: 'numberLine', args: { min: 0, max: 12, hops: [{ from: 6, to: 10, label: '?' }] },
          caption: 'Von 6 bis 10 sind es 4 Schritte. Also ist 6 + 4 = 10.' },
        { t: 'fig', id: 'balance', args: { left: '? + 4', right: '10', tilt: 0 }, caption: 'Die Waage ist im Gleichgewicht: Links muss genauso viel liegen wie rechts, also ist ? = 6.' },

        { t: 'h', text: 'Plus: Ergebnis minus die bekannte Zahl' },
        { t: 'p', text: 'Bei 6 + ? = 10 und bei ? + 4 = 10 rechnest du Minus: 10 − 6 = **4**, und 10 − 4 = **6**.' },

        { t: 'h', text: 'Minus: Achtung, hier kommt es auf die Stelle an' },
        { t: 'list', items: [
          '10 − ? = 6: Das Verdeckte wird weggenommen. Rechne 10 − 6 = **4**. Probe: 10 − 4 = 6. Stimmt.',
          '? − 4 = 6: Hier wurde etwas weggenommen und 6 sind geblieben. Davor waren es 6 + 4 = **10**.',
        ] },

        { t: 'h', text: 'Mal und geteilt' },
        { t: 'list', items: [
          '3 × ? = 12 und ? × 4 = 12: Teile das Ergebnis durch die bekannte Zahl: 12 : 3 = **4**, 12 : 4 = **3**.',
          '12 : ? = 3: Wie oft passt die 3 in die 12? 12 : 3 = **4**.',
          '? : 4 = 3: Etwas wurde durch 4 geteilt und 3 kamen heraus. Davor waren es 3 × 4 = **12**.',
        ] },
        { t: 'table', head: ['Aufgabe', 'Rechne', 'Fehlende Zahl'],
          rows: [['6 + ? = 10', '10 − 6', '4'], ['10 − ? = 6', '10 − 6', '4'], ['? − 4 = 6', '6 + 4', '10'], ['3 × ? = 12', '12 : 3', '4'], ['? : 4 = 3', '3 × 4', '12']],
          caption: 'Fünf Formen, fünf Rechnungen. Sieh genau hin, wo das Fragezeichen steht.' },

        { t: 'h', text: 'Die Probe' },
        { t: 'p', text: 'Setze deine Zahl in die Aufgabe ein und rechne nach. Bei 10 − ? = 6 probierst du 10 − 4 = 6. Wenn es stimmt, hast du die richtige Zahl.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Das Ergebnis als Antwort genommen: bei 6 + ? = 10 „10“ gesagt. Gefragt ist aber die Zahl, die fehlt.',
          'Die bekannte Zahl als Antwort genommen: bei 6 + ? = 10 „6“ gesagt.',
          'Plus statt Minus gerechnet: 6 + 10 = 16. Du musst zurückrechnen, nicht noch mehr dazutun.',
          'Um eins daneben: 3 oder 5 statt 4. Mach die Probe!',
          'Immer „groß minus klein“ gerechnet: Bei ? − 4 = 6 ist 6 − 4 = 2 falsch. Die Antwort ist 10, denn 10 − 4 = 6.',
        ] },

        { t: 'try', items: ['7 + ? = 12', '? − 5 = 8', '3 × ? = 18'], solution: '5 · 13 · 6' },
      ],
      en: [
        { t: 'lead', text: 'When a number is hidden, turn the problem around. The turn-around problem finds the missing number.' },
        { t: 'h', text: 'The idea' },
        { t: 'p', text: 'Sometimes the game shows a question mark: 6 + ? = 10. You have to find the number that is missing. Ask yourself: “How much is missing from 6 to 10?”' },
        { t: 'fig', id: 'numberLine', args: { min: 0, max: 12, hops: [{ from: 6, to: 10, label: '?' }] },
          caption: 'From 6 to 10 is 4 steps. So 6 + 4 = 10.' },
        { t: 'fig', id: 'balance', args: { left: '? + 4', right: '10', tilt: 0 }, caption: 'The scale is balanced: the left side must hold as much as the right, so ? = 6.' },

        { t: 'h', text: 'Plus: the result minus the known number' },
        { t: 'p', text: 'For 6 + ? = 10 and for ? + 4 = 10 you do a minus: 10 − 6 = **4**, and 10 − 4 = **6**.' },

        { t: 'h', text: 'Minus: careful, the place matters' },
        { t: 'list', items: [
          '10 − ? = 6: the hidden number is taken away. Work out 10 − 6 = **4**. Check: 10 − 4 = 6. Correct.',
          '? − 4 = 6: something was taken away and 6 were left. Before that there were 6 + 4 = **10**.',
        ] },

        { t: 'h', text: 'Times and divided by' },
        { t: 'list', items: [
          '3 × ? = 12 and ? × 4 = 12: divide the result by the known number: 12 ÷ 3 = **4**, 12 ÷ 4 = **3**.',
          '12 ÷ ? = 3: how many times does 3 fit into 12? 12 ÷ 3 = **4**.',
          '? ÷ 4 = 3: something was divided by 4 and 3 came out. Before that there were 3 × 4 = **12**.',
        ] },
        { t: 'table', head: ['Problem', 'Work out', 'Missing number'],
          rows: [['6 + ? = 10', '10 − 6', '4'], ['10 − ? = 6', '10 − 6', '4'], ['? − 4 = 6', '6 + 4', '10'], ['3 × ? = 12', '12 ÷ 3', '4'], ['? ÷ 4 = 3', '3 × 4', '12']],
          caption: 'Five forms, five calculations. Look closely at where the question mark is.' },

        { t: 'h', text: 'Check it' },
        { t: 'p', text: 'Put your number into the problem and work it out. For 10 − ? = 6 you try 10 − 4 = 6. If it works, you have the right number.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Taking the result as the answer: saying “10” for 6 + ? = 10. But you are asked for the number that is missing.',
          'Taking the known number as the answer: saying “6” for 6 + ? = 10.',
          'Doing plus instead of minus: 6 + 10 = 16. You must work backwards, not add even more.',
          'Being off by one: 3 or 5 instead of 4. Do the check!',
          'Always doing “big minus small”: for ? − 4 = 6, working out 6 − 4 = 2 is wrong. The answer is 10, because 10 − 4 = 6.',
        ] },

        { t: 'try', items: ['7 + ? = 12', '? − 5 = 8', '3 × ? = 18'], solution: '5 · 13 · 6' },
      ],
    },
  },
  {
    id: 'c1-einmaleins',
    keywords: {
      de: ['mal', 'malnehmen', 'multiplizieren', 'multiplikation', 'einmaleins', 'kleines einmaleins', 'malaufgaben', 'faktor', 'produkt',
        'reihen', 'tauschaufgabe', 'neunerreihe', 'verdoppeln', 'mal rechnen', 'punkt'],
      en: ['times', 'multiply', 'multiplication', 'times table', 'times tables', 'multiplication table', 'factor', 'product',
        'nines trick', 'doubling', 'swap', 'dot array', 'times sign'],
    },
    related: ['c1-division', 'c1-addition', 'c1-rechenarten-mischen'],
    body: {
      de: [
        { t: 'lead', text: 'Mal ist schnelles Plus: Gleich große Gruppen werden zusammengezählt. 3 × 4 heißt: dreimal die 4.' },
        { t: 'h', text: 'So geht’s' },
        { t: 'p', text: 'Du hast 3 Reihen mit je 4 Punkten. Du kannst zählen: 4 + 4 + 4 = 12. Kürzer schreibst du: 3 × 4 = **12**. Die Zahlen heißen Faktoren, das Ergebnis heißt Produkt.' },
        { t: 'fig', id: 'dotArray', args: { rows: 3, cols: 4 }, caption: '3 Reihen mit je 4 Punkten: zusammen 12.' },
        { t: 'note', text: 'Im Spiel steht das Zeichen ×. In der Schule schreibst du oft einen Punkt: 3 · 4. Und das Geteiltzeichen ÷ wird in der Schule meist zum Doppelpunkt: 12 : 4. Es bedeutet immer dasselbe.' },

        { t: 'h', text: 'Trick 1: Tauschen' },
        { t: 'p', text: 'Du darfst die Faktoren tauschen. 3 × 4 und 4 × 3 sind beide 12. Im Bild: Dreh das Feld, und die Punkte sind noch dieselben. So musst du dir nur halb so viele Aufgaben merken.' },

        { t: 'h', text: 'Trick 2: Die leichten Reihen zuerst' },
        { t: 'list', items: [
          'Mal 0 ist immer 0: 7 × 0 = 0. Mal 1 ändert nichts: 7 × 1 = 7.',
          'Mal 10 hängt eine 0 an: 6 × 10 = 60.',
          'Mal 5 ist die Hälfte von mal 10: 5 × 8 = 80 : 2 = **40**.',
          'Mal 2 ist doppelt: 2 × 7 = 14. Mal 4 ist doppelt doppelt: 4 × 6 = 12 + 12 = **24**.',
        ] },

        { t: 'h', text: 'Trick 3: Schwere Aufgaben aus leichten bauen' },
        { t: 'p', text: '6 × 7 kennst du nicht? Nimm 5 × 7 = 35 und noch einmal 7 dazu: 35 + 7 = **42**.' },
        { t: 'fig', id: 'areaSplit', args: { a: 6, b: 7, cutA: 5 }, caption: '6 · 7 ist 5 · 7 plus 1 · 7: das Rechteck in zwei Teile geschnitten, 35 und 7.' },
        { t: 'p', text: 'Mal 9: Rechne mal 10 und nimm einmal die Zahl weg. 9 × 6 = 60 − 6 = **54**.' },
        { t: 'p', text: 'Die schwersten Aufgaben lernst du am besten auswendig: 6 × 6 = 36, 6 × 8 = 48, 7 × 7 = 49, 7 × 8 = 56, 8 × 8 = 64.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Plus statt Mal gerechnet: 3 × 4 = 7. Das Zeichen × heißt: gleiche Gruppen, nicht einmal dazutun.',
          'Eine Reihe zu wenig: 3 × 4 = 9 oder 8. Das ist 12 − 3 oder 12 − 4. Du hast eine Zeile oder eine Spalte vergessen.',
          'Um eins daneben: 3 × 4 = 11 oder 13. Beim Weiterzählen rutschst du leicht um eins. Tipp: Alle Ergebnisse der Viererreihe sind gerade, 11 und 13 können also nicht stimmen.',
          'Die 0 vergessen: 10 × 5 = 5. Mal 10 macht aus 5 die 50.',
        ] },

        { t: 'try', items: ['6 × 7 = ?', '8 × 5 = ?', '9 × 4 = ?'], solution: '42 · 40 · 36' },
      ],
      en: [
        { t: 'lead', text: 'Times is fast plus: equal groups are added together. 3 × 4 means three times the 4.' },
        { t: 'h', text: 'How it works' },
        { t: 'p', text: 'You have 3 rows with 4 dots each. You can count: 4 + 4 + 4 = 12. The short way to write it: 3 × 4 = **12**. The numbers are called factors, the result is called the product.' },
        { t: 'fig', id: 'dotArray', args: { rows: 3, cols: 4 }, caption: '3 rows of 4 dots each: 12 altogether.' },
        { t: 'note', text: 'The game shows the sign ×. In German schools you often see a dot instead: 3 · 4. And the division sign ÷ becomes a colon there: 12 : 4. It always means the same thing.' },

        { t: 'h', text: 'Trick 1: Swap them' },
        { t: 'p', text: 'You may swap the factors. 3 × 4 and 4 × 3 are both 12. In the picture: turn the grid and the dots are still the same. That way you only have to remember half as many problems.' },

        { t: 'h', text: 'Trick 2: The easy tables first' },
        { t: 'list', items: [
          'Times 0 is always 0: 7 × 0 = 0. Times 1 changes nothing: 7 × 1 = 7.',
          'Times 10 puts a 0 on the end: 6 × 10 = 60.',
          'Times 5 is half of times 10: 5 × 8 = 80 ÷ 2 = **40**.',
          'Times 2 is double: 2 × 7 = 14. Times 4 is double double: 4 × 6 = 12 + 12 = **24**.',
        ] },

        { t: 'h', text: 'Trick 3: Build hard problems from easy ones' },
        { t: 'p', text: 'Don’t know 6 × 7? Take 5 × 7 = 35 and add one more 7: 35 + 7 = **42**.' },
        { t: 'fig', id: 'areaSplit', args: { a: 6, b: 7, cutA: 5 }, caption: '6 · 7 is 5 · 7 plus 1 · 7: the rectangle cut in two parts, 35 and 7.' },
        { t: 'p', text: 'Times 9: work out times 10 and take away one copy of the number. 9 × 6 = 60 − 6 = **54**.' },
        { t: 'p', text: 'The hardest ones are best learned by heart: 6 × 6 = 36, 6 × 8 = 48, 7 × 7 = 49, 7 × 8 = 56, 8 × 8 = 64.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Adding instead of multiplying: 3 × 4 = 7. The sign × means equal groups, not adding once.',
          'One row too few: 3 × 4 = 9 or 8. That is 12 − 3 or 12 − 4. You forgot one row or one column.',
          'Off by one: 3 × 4 = 11 or 13. When you count on, it is easy to slip by one. Tip: all answers in the four times table are even, so 11 and 13 cannot be right.',
          'Forgetting the 0: 10 × 5 = 5. Times 10 turns 5 into 50.',
        ] },

        { t: 'try', items: ['6 × 7 = ?', '8 × 5 = ?', '9 × 4 = ?'], solution: '42 · 40 · 36' },
      ],
    },
  },
  {
    id: 'c1-division',
    keywords: {
      de: ['geteilt', 'teilen', 'dividieren', 'division', 'durch', 'dividend', 'divisor', 'quotient', 'verteilen', 'aufteilen', 'rest',
        'umkehraufgabe', 'geteilt rechnen', 'doppelpunkt', 'probe'],
      en: ['division', 'divide', 'divided by', 'dividend', 'divisor', 'quotient', 'share', 'sharing equally', 'grouping', 'remainder',
        'inverse of multiplication', 'check by multiplying', 'long division'],
    },
    related: ['c1-einmaleins', 'c1-fehlende-zahl', 'c1-rechenarten-mischen'],
    body: {
      de: [
        { t: 'lead', text: 'Geteilt ist das Gegenteil von Mal. Du fragst: Wie oft passt die eine Zahl in die andere? Oder: Wie viel bekommt jeder?' },
        { t: 'h', text: 'Zwei Arten zu teilen' },
        { t: 'p', text: '**Verteilen:** 24 Kekse werden gerecht an 4 Kinder verteilt. Jedes Kind bekommt 6.' },
        { t: 'fig', id: 'groups', args: { groups: 4, each: 6 }, caption: '24 Punkte in 4 gleiche Gruppen: je 6.' },
        { t: 'p', text: '**Aufteilen:** 24 Kekse kommen in Tüten zu je 6. Du füllst 4 Tüten. Beide Male ist es 24 : 6 = **4** und 24 : 4 = **6**.' },
        { t: 'p', text: 'Die Zahlen haben Namen: Die 24 ist der Dividend, die Zahl, durch die du teilst, der Divisor, und das Ergebnis der Quotient. Im Spiel steht der Dividend immer vorn.' },
        { t: 'note', text: 'Im Spiel steht ÷. In der Schule schreibst du meist den Doppelpunkt: 24 : 4. Das Malzeichen × wird zum Punkt: 6 · 4.' },

        { t: 'h', text: 'Trick 1: Mal rückwärts' },
        { t: 'p', text: 'Jede Geteilt-Aufgabe ist eine Mal-Aufgabe, bei der ein Faktor fehlt. 42 : 6 = ? heißt: 6 mal was ist 42? Du kennst 6 × 7 = 42, also ist 42 : 6 = **7**.' },
        { t: 'p', text: 'Diese vier Aufgaben gehören zusammen:' },
        { t: 'list', items: ['6 × 7 = 42', '7 × 6 = 42', '42 : 6 = 7', '42 : 7 = 6'] },

        { t: 'h', text: 'Trick 2: Die Probe' },
        { t: 'p', text: 'Mal zurück rechnen zeigt, ob es stimmt: 42 : 6 = 7, denn 7 × 6 = 42.' },

        { t: 'h', text: 'Trick 3: In Stücken teilen' },
        { t: 'p', text: 'Bei einer größeren Zahl teilst du in leichte Stücke: 48 : 4. Erst 40 : 4 = 10, dann 8 : 4 = 2. Zusammen: 10 + 2 = **12**.' },

        { t: 'h', text: 'Besondere Fälle' },
        { t: 'list', items: [
          'Durch 1 bleibt die Zahl gleich: 9 : 1 = 9.',
          'Eine Zahl durch sich selbst ist 1: 9 : 9 = 1.',
          'Null geteilt durch eine Zahl ist 0: 0 : 5 = 0.',
          'Durch 0 darfst du nie teilen. Das kommt im Spiel auch nicht vor.',
          'In der Schule gibt es auch Aufgaben mit Rest: 17 : 5 = 3 Rest 2, denn 3 × 5 = 15 und 2 bleiben. Im Spiel gehen alle Aufgaben ohne Rest auf.',
        ] },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Mal statt geteilt gerechnet: 24 : 4 = 96. Schau zuerst auf das Rechenzeichen!',
          'Minus statt geteilt gerechnet: 24 : 4 = 20.',
          'Die erste Zahl als Antwort genommen: bei 24 : 4 die „24“ gesagt. Dann hast du gar nicht geteilt.',
          'Um eins daneben: 24 : 4 = 5 oder 7. Du bist in der falschen Zeile des Einmaleins gelandet. Probe: 5 × 4 = 20, nicht 24.',
          'Die Zahlen vertauscht: 4 : 24. Beim Teilen darf man das nicht, 24 : 4 und 4 : 24 sind verschieden.',
        ] },

        { t: 'try', items: ['28 : 4 = ?', '45 : 9 = ?', '56 : ? = 8'], solution: '7 · 5 · 7' },
      ],
      en: [
        { t: 'lead', text: 'Divided by is the opposite of times. You ask: how many times does one number fit into the other? Or: how much does each get?' },
        { t: 'h', text: 'Two ways of dividing' },
        { t: 'p', text: '**Sharing:** 24 cookies are shared out fairly among 4 children. Each child gets 6.' },
        { t: 'fig', id: 'groups', args: { groups: 4, each: 6 }, caption: '24 dots in 4 equal groups: 6 each.' },
        { t: 'p', text: '**Grouping:** 24 cookies go into bags of 6. You fill 4 bags. Both times it is 24 ÷ 6 = **4** and 24 ÷ 4 = **6**.' },
        { t: 'p', text: 'The numbers have names: the 24 is the dividend, the number you divide by is the divisor, and the result is the quotient. In the game the dividend is always first.' },
        { t: 'note', text: 'The game shows ÷. In German schools you usually see a colon: 24 : 4. The times sign × becomes a dot: 6 · 4.' },

        { t: 'h', text: 'Trick 1: Times backwards' },
        { t: 'p', text: 'Every division is a times problem with a missing factor. 42 ÷ 6 = ? means: 6 times what is 42? You know 6 × 7 = 42, so 42 ÷ 6 = **7**.' },
        { t: 'p', text: 'These four problems belong together:' },
        { t: 'list', items: ['6 × 7 = 42', '7 × 6 = 42', '42 ÷ 6 = 7', '42 ÷ 7 = 6'] },

        { t: 'h', text: 'Trick 2: Check it' },
        { t: 'p', text: 'Multiplying back shows whether it is right: 42 ÷ 6 = 7, because 7 × 6 = 42.' },

        { t: 'h', text: 'Trick 3: Divide in pieces' },
        { t: 'p', text: 'With a bigger number, split it into easy pieces: 48 ÷ 4. First 40 ÷ 4 = 10, then 8 ÷ 4 = 2. Together: 10 + 2 = **12**.' },

        { t: 'h', text: 'Special cases' },
        { t: 'list', items: [
          'Divided by 1 the number stays the same: 9 ÷ 1 = 9.',
          'A number divided by itself is 1: 9 ÷ 9 = 1.',
          'Zero divided by a number is 0: 0 ÷ 5 = 0.',
          'You must never divide by 0. It does not appear in the game either.',
          'In school there are also problems with a remainder: 17 ÷ 5 = 3 remainder 2, because 3 × 5 = 15 and 2 are left. In the game every problem works out exactly.',
        ] },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Multiplying instead of dividing: 24 ÷ 4 = 96. Always look at the sign first!',
          'Subtracting instead of dividing: 24 ÷ 4 = 20.',
          'Taking the first number as the answer: saying “24” for 24 ÷ 4. Then you did not divide at all.',
          'Off by one: 24 ÷ 4 = 5 or 7. You landed in the wrong spot of the times table. Check: 5 × 4 = 20, not 24.',
          'Swapping the numbers: 4 ÷ 24. You cannot do that with division: 24 ÷ 4 and 4 ÷ 24 are different.',
        ] },

        { t: 'try', items: ['28 ÷ 4 = ?', '45 ÷ 9 = ?', '56 ÷ ? = 8'], solution: '7 · 5 · 7' },
      ],
    },
  },
  {
    id: 'c1-rechenarten-mischen',
    keywords: {
      de: ['punkt vor strich', 'klammern', 'klammer', 'rechenreihenfolge', 'reihenfolge', 'rechenarten', 'gemischt', 'punktrechnung',
        'strichrechnung', 'termwert', 'term', 'von links nach rechts', 'rechenzeichen'],
      en: ['order of operations', 'pemdas', 'bodmas', 'brackets', 'parentheses', 'mixed operations', 'multiplication before addition',
        'left to right', 'expression', 'term', 'operation signs'],
    },
    related: ['c1-einmaleins', 'c1-division', 'c1-schaetzen-pruefen'],
    body: {
      de: [
        { t: 'lead', text: 'Mal und geteilt gehen vor Plus und Minus. Was in Klammern steht, rechnest du zuerst.' },
        { t: 'h', text: 'Im Spiel: Jede Frage hat eine Rechenart' },
        { t: 'p', text: 'Im Spiel mischen sich die Rechenarten immer mehr, ab Level 31 sind alle vier dabei: Einmal kommt Plus, dann Mal, dann Minus oder Geteilt. In jeder Frage steht aber nur ein Rechenzeichen. Schau also bei jeder Frage zuerst auf das Zeichen: + − × ÷. Wer Plus erwartet und Mal sieht, macht Fehler.' },
        { t: 'p', text: 'In der Schule stehen oft mehrere Rechenzeichen in einer Aufgabe. Dann gelten feste Regeln.' },

        { t: 'h', text: 'Punkt vor Strich' },
        { t: 'p', text: 'Mal (·) und geteilt (:) heißen Punktrechnung. Plus und Minus heißen Strichrechnung. **Punkt vor Strich** heißt: Mal und geteilt kommen zuerst.' },
        { t: 'p', text: 'Du hast 3 Äpfel und dazu 4 Tüten mit je 2 Äpfeln. Wie viele Äpfel sind das? Du rechnest 3 + 4 × 2. Erst die Tüten: 4 × 2 = 8. Dann die 3 dazu: 3 + 8 = **11**.' },
        { t: 'fig', id: 'dotArray', args: { rows: 4, cols: 2 }, caption: '4 Tüten mit je 2 Äpfeln sind 8 Äpfel. Die 3 einzelnen Äpfel kommen dazu: 11.' },
        { t: 'p', text: 'Von links nach rechts gerechnet bekämst du 7 × 2 = 14. Das stimmt nicht, denn die 3 Äpfel liegen nicht in den Tüten.' },

        { t: 'h', text: 'Klammern gehen vor' },
        { t: 'p', text: 'Mit Klammern änderst du die Reihenfolge. (3 + 4) × 2: Erst die Klammer, 3 + 4 = 7. Dann 7 × 2 = **14**.' },

        { t: 'h', text: 'Gleich starke Zeichen: von links nach rechts' },
        { t: 'p', text: 'Stehen nur Plus und Minus (oder nur Mal und geteilt) in einer Aufgabe, rechnest du von links nach rechts: 20 − 5 + 3 = 15 + 3 = **18**. Und 24 : 4 : 2 = 6 : 2 = **3**.' },

        { t: 'h', text: 'Die Reihenfolge in Schritten' },
        { t: 'steps', items: [
          'Klammern zuerst.',
          'Dann Mal und geteilt, von links nach rechts.',
          'Zuletzt Plus und Minus, von links nach rechts.',
        ] },
        { t: 'p', text: 'Ein Beispiel mit allem: 2 + 3 × (8 − 5) − 6 : 2. Klammer: 8 − 5 = 3. Punkt: 3 × 3 = 9 und 6 : 2 = 3. Strich: 2 + 9 − 3 = **8**.' },
        { t: 'table', head: ['Aufgabe', 'Häufiger Fehler', 'Richtig'],
          rows: [['5 + 3 × 4', '32 (nur von links gerechnet)', '17'], ['18 − 3 × 4', '60 (nur von links gerechnet)', '6'], ['20 − 5 + 3', '12 (eine Klammer erfunden)', '18']],
          caption: 'Der erste Blick sagt oft das Falsche. Erst die Regeln, dann rechnen.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Plus gerechnet, wo Mal stand: Im Spiel passiert das beim Wechsel der Rechenart. Zeichen anschauen!',
          'Nur von links nach rechts gerechnet: 5 + 3 × 4 = 32. Richtig ist 17.',
          'Eine Klammer erfunden: 20 − 5 + 3 = 20 − 8 = 12. Richtig ist 18, denn von links: 15 + 3.',
          'Die Klammer vergessen: Bei (5 + 3) × 4 ist es 32, nicht 5 + 12 = 17.',
          'Mal und geteilt falsch herum: 24 : 4 : 2 ist nicht 24 : 2 = 12 (das wäre 24 : (4 : 2)). Von links: 3.',
        ] },

        { t: 'try', items: ['5 + 3 × 4 = ?', '(5 + 3) × 4 = ?', '30 − 12 : 4 = ?'], solution: '17 · 32 · 27' },
      ],
      en: [
        { t: 'lead', text: 'Times and divided by come before plus and minus. What is in brackets you work out first.' },
        { t: 'h', text: 'In the game: every question has one operation' },
        { t: 'p', text: 'In the game the operations mix more and more, and from level 31 all four are in: sometimes plus, then times, then minus or divided by. But each question has only one sign. So look at the sign first in every question: + − × ÷. If you expect plus and see times, you make mistakes.' },
        { t: 'p', text: 'In school, one problem often has several signs. Then fixed rules apply.' },

        { t: 'h', text: 'Multiplication and division first' },
        { t: 'p', text: 'Times and divided by come before plus and minus. German children learn this as “Punkt vor Strich” (dot before dash), because · and : are dots and + and − are dashes.' },
        { t: 'p', text: 'You have 3 apples and 4 bags of 2 apples each. How many apples is that? You work out 3 + 4 × 2. First the bags: 4 × 2 = 8. Then add the 3: 3 + 8 = **11**.' },
        { t: 'fig', id: 'dotArray', args: { rows: 4, cols: 2 }, caption: '4 bags of 2 apples are 8 apples. The 3 single apples are added: 11.' },
        { t: 'p', text: 'Working from left to right you would get 7 × 2 = 14. That is wrong, because the 3 apples are not in the bags.' },

        { t: 'h', text: 'Brackets come first' },
        { t: 'p', text: 'Brackets change the order. (3 + 4) × 2: first the bracket, 3 + 4 = 7. Then 7 × 2 = **14**.' },

        { t: 'h', text: 'Equal rank: left to right' },
        { t: 'p', text: 'If a problem has only plus and minus (or only times and divided by), work from left to right: 20 − 5 + 3 = 15 + 3 = **18**. And 24 ÷ 4 ÷ 2 = 6 ÷ 2 = **3**.' },

        { t: 'h', text: 'The order in steps' },
        { t: 'steps', items: [
          'Brackets first.',
          'Then times and divided by, from left to right.',
          'Last plus and minus, from left to right.',
        ] },
        { t: 'p', text: 'An example with everything: 2 + 3 × (8 − 5) − 6 ÷ 2. Bracket: 8 − 5 = 3. Times and divide: 3 × 3 = 9 and 6 ÷ 2 = 3. Plus and minus: 2 + 9 − 3 = **8**.' },
        { t: 'table', head: ['Problem', 'Common mistake', 'Right'],
          rows: [['5 + 3 × 4', '32 (only left to right)', '17'], ['18 − 3 × 4', '60 (only left to right)', '6'], ['20 − 5 + 3', '12 (invented a bracket)', '18']],
          caption: 'The first glance often says the wrong thing. Rules first, then calculate.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Adding where the sign said times: in the game this happens when the operation changes. Look at the sign!',
          'Working only from left to right: 5 + 3 × 4 = 32. The right answer is 17.',
          'Inventing a bracket: 20 − 5 + 3 = 20 − 8 = 12. The right answer is 18, because from the left: 15 + 3.',
          'Forgetting the bracket: (5 + 3) × 4 is 32, not 5 + 12 = 17.',
          'Mixing up the order of times and divided by: 24 ÷ 4 ÷ 2 is not 24 ÷ 2 = 12 (that would be 24 ÷ (4 ÷ 2)). From the left: 3.',
        ] },

        { t: 'try', items: ['5 + 3 × 4 = ?', '(5 + 3) × 4 = ?', '30 − 12 ÷ 4 = ?'], solution: '17 · 32 · 27' },
      ],
    },
  },
  {
    id: 'c1-schaetzen-pruefen',
    keywords: {
      de: ['schätzen', 'überschlagen', 'überschlag', 'runden', 'überprüfen', 'kontrollieren', 'probe', 'ergebnis prüfen', 'einerziffer',
        'gerade ungerade', 'umkehraufgabe', 'plausibel', 'stimmt das', 'ungefähr', 'faustregel'],
      en: ['estimate', 'estimating', 'round', 'rounding', 'check', 'check your answer', 'does it make sense', 'about', 'approximately',
        'last digit', 'even odd', 'inverse operation', 'rule of thumb'],
    },
    related: ['c1-zahlen', 'c1-einmaleins', 'c1-subtraktion'],
    body: {
      de: [
        { t: 'lead', text: 'Schätze zuerst grob, rechne dann genau und prüfe am Ende. So fallen dir die meisten Fehler selbst auf.' },
        { t: 'h', text: 'Runden und überschlagen' },
        { t: 'p', text: 'Beim Überschlag rundest du die Zahlen auf volle Zehner und rechnest mit den runden Zahlen. Das geht schnell im Kopf.' },
        { t: 'p', text: 'Regel: Ist die Einerziffer 0 bis 4, rundest du ab. Bei 5 bis 9 rundest du auf. Also: 37 wird 40, 32 wird 30, 35 wird 40.' },
        { t: 'fig', id: 'numberLine', args: { min: 30, max: 40, hops: [{ from: 37, to: 40, label: '+3' }], marks: [35, 37] },
          caption: '37 liegt näher an 40 als an 30. Die 35 ist genau in der Mitte, sie wird aufgerundet.' },
        { t: 'p', text: '38 + 23: Das sind ungefähr 40 + 20 = 60. Genau gerechnet ist es **61**. Der Überschlag ist nah dran.' },
        { t: 'p', text: '48 − 19 ist ungefähr 50 − 20 = 30. Genau: **29**.' },
        { t: 'p', text: '9 × 6 ist ungefähr 10 × 6 = 60. Genau: **54**. Der Überschlag ist etwas größer, weil du 9 auf 10 aufgerundet hast.' },

        { t: 'h', text: 'Die letzte Ziffer prüfen' },
        { t: 'p', text: 'Im Spiel liegen die falschen Antworten oft nah beieinander. Ein Überschlag reicht dann nicht. Prüfe die Einer:' },
        { t: 'list', items: [
          '27 + 18: Die Einer 7 + 8 = 15 enden auf 5. Das Ergebnis muss auf 5 enden: 45.',
          '7 × 8: Die Einer 7 · 8 = 56 enden auf 6. Das Ergebnis muss auf 6 enden: 56.',
        ] },

        { t: 'h', text: 'Gerade und ungerade' },
        { t: 'list', items: [
          'Gerade + gerade ist gerade, ungerade + ungerade ist auch gerade. Gerade + ungerade ist ungerade.',
          'Ein Produkt mit einem geraden Faktor ist gerade. 6 × 7 muss gerade sein, also kann 41 nicht stimmen.',
        ] },

        { t: 'h', text: 'Die Probe mit der Umkehraufgabe' },
        { t: 'list', items: [
          'Plus prüfst du mit Minus: 27 + 18 = 45, denn 45 − 18 = 27.',
          'Minus prüfst du mit Plus: 45 − 18 = 27, denn 27 + 18 = 45.',
          'Geteilt prüfst du mit Mal: 56 : 7 = 8, denn 8 × 7 = 56.',
        ] },

        { t: 'h', text: 'Antworten ausschließen' },
        { t: 'p', text: 'Schreib vor dem Antippen kurz: Welche Antwort ist viel zu klein? Welche ist viel zu groß? Wenn zwei übrig bleiben, hilft die letzte Ziffer oder die Probe.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Zum Überschlag falsch gerundet: 35 + 24 wird 30 + 20 = 50 statt 40 + 20 = 60. Die 5 rundest du auf.',
          'Dem Überschlag als genauem Ergebnis geglaubt: Er ist nur eine Hilfe. 38 + 23 ist 61, nicht 60.',
          'Zu schnell getippt und die Rechenart verwechselt, etwa Plus statt Minus. Ein Überschlag zeigt es: 48 − 19 kann nicht 67 sein.',
          'Nur eins daneben: Das siehst du nur mit der letzten Ziffer oder der Probe.',
        ] },

        { t: 'try', items: ['Runde und rechne: 39 + 22 ≈ ?', 'Welche Antwort kann nicht stimmen: 6 × 7 = 41 oder 42?', 'Stimmt 45 − 18 = 27? Mache die Probe.'], solution: '60 · 41 · Ja, denn 27 + 18 = 45' },
      ],
      en: [
        { t: 'lead', text: 'Estimate roughly first, then calculate exactly, then check at the end. That way you catch most mistakes yourself.' },
        { t: 'h', text: 'Rounding and estimating' },
        { t: 'p', text: 'To estimate, round the numbers to whole tens and calculate with the round numbers. That is quick in your head.' },
        { t: 'p', text: 'Rule: if the ones digit is 0 to 4, round down. If it is 5 to 9, round up. So 37 becomes 40, 32 becomes 30, 35 becomes 40.' },
        { t: 'fig', id: 'numberLine', args: { min: 30, max: 40, hops: [{ from: 37, to: 40, label: '+3' }], marks: [35, 37] },
          caption: '37 is closer to 40 than to 30. 35 is exactly in the middle, it is rounded up.' },
        { t: 'p', text: '38 + 23: that is about 40 + 20 = 60. Exactly it is **61**. The estimate is close.' },
        { t: 'p', text: '48 − 19 is about 50 − 20 = 30. Exactly: **29**.' },
        { t: 'p', text: '9 × 6 is about 10 × 6 = 60. Exactly: **54**. The estimate is a bit bigger because you rounded 9 up to 10.' },

        { t: 'h', text: 'Check the last digit' },
        { t: 'p', text: 'In the game the wrong answers are often close together. An estimate is not enough then. Check the ones:' },
        { t: 'list', items: [
          '27 + 18: the ones 7 + 8 = 15 end in 5. The result must end in 5: 45.',
          '7 × 8: the ones 7 · 8 = 56 end in 6. The result must end in 6: 56.',
        ] },

        { t: 'h', text: 'Even and odd' },
        { t: 'list', items: [
          'Even + even is even, odd + odd is also even. Even + odd is odd.',
          'A product with an even factor is even. 6 × 7 must be even, so 41 cannot be right.',
        ] },

        { t: 'h', text: 'Check with the turn-around problem' },
        { t: 'list', items: [
          'You check plus with minus: 27 + 18 = 45, because 45 − 18 = 27.',
          'You check minus with plus: 45 − 18 = 27, because 27 + 18 = 45.',
          'You check divided by with times: 56 ÷ 7 = 8, because 8 × 7 = 56.',
        ] },

        { t: 'h', text: 'Rule out answers' },
        { t: 'p', text: 'Before you tap, ask yourself: which answer is much too small? Which is much too big? If two are left, the last digit or the check will help.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Rounding wrongly for the estimate: 35 + 24 becomes 30 + 20 = 50 instead of 40 + 20 = 60. You round the 5 up.',
          'Believing the estimate is the exact answer: it is only a help. 38 + 23 is 61, not 60.',
          'Tapping too fast and mixing up the operation, for example plus instead of minus. An estimate shows it: 48 − 19 cannot be 67.',
          'Only one off: you only see this with the last digit or the check.',
        ] },

        { t: 'try', items: ['Round and calculate: 39 + 22 ≈ ?', 'Which answer cannot be right: 6 × 7 = 41 or 42?', 'Is 45 − 18 = 27 right? Do the check.'], solution: '60 · 41 · Yes, because 27 + 18 = 45' },
      ],
    },
  },
];
