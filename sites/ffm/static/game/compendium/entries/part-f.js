// Content of entries CONTENT_F: see entries/spec.js for each entry's title, grade and level mapping,
// and AUTHORING.md for how to write one.

export const CONTENT_F = [
  // ------------------------------------------------------------------------------------------------
  {
    id: 'c3-winkel-erkennen',
    keywords: {
      de: ['winkel', 'winkelarten', 'spitzer winkel', 'rechter winkel', 'stumpfer winkel', 'gestreckter winkel',
        'überstumpfer winkel', 'vollwinkel', 'geodreieck', 'winkel messen', 'winkel zeichnen', 'winkel schätzen',
        'grad', 'uhrzeigersinn', 'gegen den uhrzeigersinn', 'drehung', 'schenkel', 'scheitelpunkt'],
      en: ['angle', 'types of angles', 'acute', 'right angle', 'obtuse', 'straight angle', 'reflex angle', 'full turn',
        'protractor', 'measure an angle', 'draw an angle', 'estimate angles', 'degrees', 'clockwise', 'counter-clockwise'],
    },
    related: ['c3-ergaenzung-nebenwinkel', 'c3-dreieckswinkel', 'c3-bogenmass'],
    body: {
      de: [
        { t: 'lead', text: 'Ein Winkel sagt dir, **wie weit** man sich dreht. Eine ganze Drehung sind $360^\\circ$, ein rechter Winkel ist eine Vierteldrehung, also $90^\\circ$. Mit den Marken $45^\\circ$, $90^\\circ$, $135^\\circ$ und $180^\\circ$ kannst du jeden Winkel gut schätzen.' },

        { t: 'h', text: 'Was ein Winkel ist' },
        { t: 'p', text: 'Ein Winkel entsteht aus zwei **Schenkeln**, die im **Scheitelpunkt** zusammenstoßen. Stell dir vor: Der eine Schenkel bleibt liegen, der andere dreht sich. Wie weit er sich gedreht hat, misst du in **Grad** ($^\\circ$). Im Spiel ist der liegende Schenkel die goldene Grundlinie.' },
        { t: 'fig', id: 'angle', args: { deg: 90, rightMark: true },
          caption: 'Der rechte Winkel hat ein kleines Quadrat statt eines Bogens. Er ist eine Vierteldrehung: $90^\\circ$.' },

        { t: 'h', text: 'Die Winkelarten' },
        { t: 'table', head: ['Name', 'Größe', 'Merkhilfe'],
          rows: [
            ['spitz', 'kleiner als $90^\\circ$', 'schmal wie eine Spitze'],
            ['rechter Winkel', 'genau $90^\\circ$', 'Ecke eines Blattes'],
            ['stumpf', 'zwischen $90^\\circ$ und $180^\\circ$', 'weit geöffnet'],
            ['gestreckt', 'genau $180^\\circ$', 'eine gerade Linie'],
            ['überstumpf', 'zwischen $180^\\circ$ und $360^\\circ$', 'mehr als eine halbe Drehung'],
            ['Vollwinkel', 'genau $360^\\circ$', 'einmal ganz herum'],
          ],
          caption: 'Sechs Winkelarten, nach der Größe geordnet.' },

        { t: 'h', text: 'Schätzen mit vier Marken' },
        { t: 'p', text: 'Du musst nicht messen, um einen Winkel zu erkennen. Vergleiche ihn mit diesen Marken:' },
        { t: 'list', items: [
          '$90^\\circ$: Ecke eines Blattes, Vierteldrehung.',
          '$180^\\circ$: eine gerade Linie, halbe Drehung.',
          '$45^\\circ$: genau die Hälfte eines rechten Winkels (ein Blatt Papier einmal quer durch die Ecke gefaltet).',
          '$135^\\circ$: ein rechter Winkel und noch die Hälfte davon, $90^\\circ + 45^\\circ$.',
        ] },
        { t: 'fig', id: 'angle', args: { deg: 135 },
          caption: 'Dieser Winkel ist größer als ein rechter und kleiner als eine Gerade: stumpf. Er liegt genau zwischen $90^\\circ$ und $180^\\circ$, also bei $135^\\circ$.' },
        { t: 'p', text: 'Bei überstumpfen Winkeln rechnest du von der Halbdrehung aus: $270^\\circ$ sind $180^\\circ + 90^\\circ$, also eine halbe und noch eine Vierteldrehung.' },

        { t: 'h', text: 'Mit dem Geodreieck messen und zeichnen' },
        { t: 'steps', items: [
          'Lege den Mittelpunkt des Geodreiecks (die kleine Kerbe oder das Kreuz in der Mitte der langen Kante) genau auf den Scheitelpunkt.',
          'Lege die lange Kante genau auf einen Schenkel.',
          'Lies am anderen Schenkel die Skala ab, **die bei diesem Schenkel mit 0 beginnt**. Es gibt zwei Skalen, eine läuft von links, eine von rechts.',
          'Prüfe mit deiner Schätzung: Ein spitzer Winkel muss unter $90^\\circ$ liegen. Stimmt das nicht, hast du die falsche Skala gelesen.',
        ] },
        { t: 'fig', id: 'protractor', args: { deg: 50 },
          caption: 'Der Mittelpunkt liegt auf dem Scheitelpunkt, der erste Schenkel auf der 0: Am zweiten Schenkel liest du $50^\\circ$ ab.' },
        { t: 'p', text: 'Zum Zeichnen gehst du rückwärts: Schenkel zeichnen, Geodreieck anlegen, die Größe an der Skala markieren, den zweiten Schenkel vom Scheitelpunkt zur Markierung ziehen.' },
        { t: 'p', text: '**Überstumpfe Winkel** gehen über die $180^\\circ$ des Geodreiecks hinaus. Miss dann den **Rest bis zur vollen Drehung** und ziehe ihn von $360^\\circ$ ab. Ein Winkel, der innen $110^\\circ$ hat, ist außen $360^\\circ - 110^\\circ = 250^\\circ$ groß.' },

        { t: 'h', text: 'Im Uhrzeigersinn oder dagegen' },
        { t: 'p', text: 'In der Mathematik zählt man Winkel **gegen den Uhrzeigersinn**: vom Grundschenkel aus entgegen der Richtung, in die die Zeiger einer Uhr laufen. Das ist auch im Spiel so. Ein **Minus** davor heißt: in die andere Richtung drehen, **im Uhrzeigersinn**.' },
        { t: 'math', tex: '-90^\\circ \\;\\text{(im Uhrzeigersinn)} \\;=\\; 360^\\circ - 90^\\circ = 270^\\circ \\;\\text{(dagegen)}' },
        { t: 'fig', id: 'rotation', args: { deg: -90 },
          caption: 'Der Pfeil dreht im Uhrzeigersinn um $90^\\circ$ (also $-90^\\circ$) und landet dort, wo $270^\\circ$ gegen den Uhrzeigersinn hinführen.' },
        { t: 'p', text: 'Beide Wege führen zum selben Schenkel. Vierteldrehung nach rechts oder dreiviertel Drehung nach links: Du landest am gleichen Ort.' },
        { t: 'note', text: 'Beim Zeichnen im Spiel startest du in der Mitte und ziehst eine gerade Linie in die gefragte Richtung. Vergleiche vorher mit den Marken: Zeigt die Linie ungefähr nach oben, sind es etwa $90^\\circ$, nach links $180^\\circ$, nach unten $270^\\circ$ (wenn die Grundlinie nach rechts zeigt; sonst drehe in Gedanken mit).' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Den Winkel an der **Länge** der Schenkel schätzen. Die Schenkel können beliebig lang sein; nur die Öffnung zählt.',
          '$180^\\circ$ „stumpf“ nennen. Stumpf ist nur, was **zwischen** $90^\\circ$ und $180^\\circ$ liegt. Genau $180^\\circ$ ist gestreckt, genau $90^\\circ$ ist ein rechter Winkel.',
          'Einen überstumpfen Winkel für stumpf halten, weil er „weit offen“ aussieht. Frage immer: Ist er größer als eine Gerade?',
          'Am Geodreieck die **falsche Skala** ablesen. Ein spitzer Winkel kann nicht $140^\\circ$ haben.',
          'Die Drehrichtung vertauschen: $-90^\\circ$ zeigt nach unten (wenn die Grundlinie nach rechts zeigt), nicht nach oben.',
          'Den Grundschenkel nicht beachten. Im Spiel ist er oft gedreht: „Nach oben“ ist dann nicht automatisch $90^\\circ$. Miss immer vom goldenen Schenkel aus.',
        ] },

        { t: 'try', items: [
          'Welche Art Winkel ist $135^\\circ$?',
          'Wie groß ist $-90^\\circ$ gegen den Uhrzeigersinn gemessen?',
          'Innen liest du $110^\\circ$ am Geodreieck. Wie groß ist der überstumpfe Winkel außen?',
        ], solution: 'stumpf · $270^\\circ$ · $250^\\circ$' },
      ],
      en: [
        { t: 'lead', text: 'An angle tells you **how far** something turns. A full turn is $360^\\circ$, a right angle is a quarter turn, $90^\\circ$. With the landmarks $45^\\circ$, $90^\\circ$, $135^\\circ$ and $180^\\circ$ you can estimate any angle well.' },

        { t: 'h', text: 'What an angle is' },
        { t: 'p', text: 'An angle is made of two **arms** that meet at the **vertex**. Imagine one arm staying put while the other turns. How far it has turned is measured in **degrees** ($^\\circ$). In the game the arm that stays put is the gold base line.' },
        { t: 'fig', id: 'angle', args: { deg: 90, rightMark: true },
          caption: 'The right angle has a small square instead of an arc. It is a quarter turn: $90^\\circ$.' },

        { t: 'h', text: 'The kinds of angle' },
        { t: 'table', head: ['Name', 'Size', 'Memory aid'],
          rows: [
            ['acute', 'less than $90^\\circ$', 'narrow, like a sharp point'],
            ['right', 'exactly $90^\\circ$', 'corner of a sheet of paper'],
            ['obtuse', 'between $90^\\circ$ and $180^\\circ$', 'opened wide'],
            ['straight', 'exactly $180^\\circ$', 'a straight line'],
            ['reflex', 'between $180^\\circ$ and $360^\\circ$', 'more than a half turn'],
            ['full angle', 'exactly $360^\\circ$', 'once all the way around'],
          ],
          caption: 'Six kinds of angle, ordered by size.' },

        { t: 'h', text: 'Estimating with four landmarks' },
        { t: 'p', text: 'You do not have to measure to recognise an angle. Compare it with these landmarks:' },
        { t: 'list', items: [
          '$90^\\circ$: the corner of a sheet of paper, a quarter turn.',
          '$180^\\circ$: a straight line, a half turn.',
          '$45^\\circ$: exactly half a right angle (fold a corner of paper in half).',
          '$135^\\circ$: a right angle plus half of it more, $90^\\circ + 45^\\circ$.',
        ] },
        { t: 'fig', id: 'angle', args: { deg: 135 },
          caption: 'This angle is bigger than a right angle and smaller than a straight line: obtuse. It sits exactly halfway between $90^\\circ$ and $180^\\circ$, at $135^\\circ$.' },
        { t: 'p', text: 'For reflex angles count on from the half turn: $270^\\circ$ is $180^\\circ + 90^\\circ$, a half turn and then a quarter turn more.' },

        { t: 'h', text: 'Measuring and drawing with a protractor' },
        { t: 'steps', items: [
          'Put the center mark of the protractor (the small notch or cross in the middle of the long edge) exactly on the vertex.',
          'Line up the long edge exactly with one arm.',
          'Read the scale at the other arm **that starts at 0 on your arm**. There are two scales, one running from the left and one from the right.',
          'Check against your estimate: an acute angle must be under $90^\\circ$. If it is not, you read the wrong scale.',
        ] },
        { t: 'fig', id: 'protractor', args: { deg: 50 },
          caption: 'The center mark sits on the vertex and the first arm on 0: at the second arm you read $50^\\circ$.' },
        { t: 'p', text: 'To draw an angle, work backwards: draw one arm, place the protractor, mark the size on the scale, then draw the second arm from the vertex through the mark.' },
        { t: 'p', text: '**Reflex angles** go beyond the $180^\\circ$ of a protractor. Measure the **rest of the full turn** instead and subtract it from $360^\\circ$. If the angle on the inside measures $110^\\circ$, the reflex angle on the outside is $360^\\circ - 110^\\circ = 250^\\circ$.' },

        { t: 'h', text: 'Clockwise or counter-clockwise' },
        { t: 'p', text: 'In maths, angles are counted **counter-clockwise**: from the base arm against the direction a clock hand moves. The game does the same. A **minus** sign in front means the other way: **clockwise**.' },
        { t: 'math', tex: '-90^\\circ \\;\\text{(clockwise)} \\;=\\; 360^\\circ - 90^\\circ = 270^\\circ \\;\\text{(counter-clockwise)}' },
        { t: 'fig', id: 'rotation', args: { deg: -90 },
          caption: 'The arrow turns clockwise by $90^\\circ$ (that is $-90^\\circ$) and ends where $270^\\circ$ counter-clockwise would end.' },
        { t: 'p', text: 'Both ways end at the same arm: a quarter turn to the right or three quarters to the left lands in the same place.' },
        { t: 'note', text: 'In the game you start in the middle and swipe a straight line in the direction asked for. Compare with the landmarks first: a line pointing up is about $90^\\circ$, left $180^\\circ$, down $270^\\circ$ (if the base line points right; otherwise turn the picture in your head).' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Judging the angle by the **length** of its arms. The arms can be any length; only the opening counts.',
          'Calling $180^\\circ$ “obtuse”. Obtuse means **between** $90^\\circ$ and $180^\\circ$. Exactly $180^\\circ$ is straight, exactly $90^\\circ$ is a right angle.',
          'Taking a reflex angle for obtuse because it looks “wide open”. Always ask: is it bigger than a straight line?',
          'Reading the **wrong scale** on the protractor. An acute angle cannot be $140^\\circ$.',
          'Mixing up the direction: $-90^\\circ$ points down (if the base line points right), not up.',
          'Ignoring the base arm. In the game it is often turned: “up” is then not automatically $90^\\circ$. Always measure from the gold arm.',
        ] },

        { t: 'try', items: [
          'What kind of angle is $135^\\circ$?',
          'How big is $-90^\\circ$ measured counter-clockwise?',
          'The protractor reads $110^\\circ$ on the inside. How big is the reflex angle on the outside?',
        ], solution: 'obtuse · $270^\\circ$ · $250^\\circ$' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c3-ergaenzung-nebenwinkel',
    keywords: {
      de: ['ergänzungswinkel', 'nebenwinkel', 'ergänzen', 'ergänzung', 'auf 90 ergänzen', 'auf 180 ergänzen',
        'rechter winkel ergänzen', 'gerade', 'komplementwinkel', 'supplementwinkel', 'winkel ausrechnen', '90 grad minus',
        '180 grad minus', 'winkelpaare'],
      en: ['complementary angles', 'supplementary angles', 'complement', 'supplement', 'adds up to 90', 'adds up to 180',
        'angles on a line', 'angle pairs', 'missing angle', 'right angle', 'straight line', 'linear pair'],
    },
    related: ['c3-winkel-erkennen', 'c3-dreieckswinkel', 'c3-rechtwinkliges-dreieck'],
    body: {
      de: [
        { t: 'lead', text: 'Zwei Winkel, die zusammen einen **rechten Winkel** ergeben, ergänzen sich zu $90^\\circ$. Zwei Winkel, die zusammen eine **gerade Linie** ergeben (**Nebenwinkel**), ergeben $180^\\circ$. Der fehlende Winkel ist immer: Ganzes minus Gegebenes.' },

        { t: 'h', text: 'Ergänzungswinkel: zusammen $90^\\circ$' },
        { t: 'p', text: 'Ein rechter Winkel ist $90^\\circ$ groß. Teilst du ihn mit einem Strahl in zwei Teile, ergeben beide Teile zusammen wieder $90^\\circ$. Der eine Teil heißt dann **Ergänzungswinkel** des anderen.' },
        { t: 'math', tex: '90^\\circ - 30^\\circ = 60^\\circ' },
        { t: 'fig', id: 'anglePair', args: { deg: 30, kind: 'complement' },
          caption: 'Der Strahl teilt den rechten Winkel. Ein Teil hat $30^\\circ$, der andere ist gesucht: $90^\\circ - 30^\\circ = 60^\\circ$.' },

        { t: 'h', text: 'Nebenwinkel: zusammen $180^\\circ$' },
        { t: 'p', text: 'Eine gerade Linie ist ein Winkel von $180^\\circ$. Ein Strahl, der von ihr abzweigt, teilt sie in zwei **Nebenwinkel**. Zusammen ergeben sie $180^\\circ$.' },
        { t: 'math', tex: '180^\\circ - 45^\\circ = 135^\\circ' },
        { t: 'fig', id: 'anglePair', args: { deg: 45, kind: 'supplement' },
          caption: 'Zwei Winkel liegen auf einer Geraden. Einer ist $45^\\circ$ groß, der Nebenwinkel ist $180^\\circ - 45^\\circ = 135^\\circ$.' },
        { t: 'p', text: 'Der Nebenwinkel eines rechten Winkels ist wieder ein rechter Winkel: $180^\\circ - 90^\\circ = 90^\\circ$.' },

        { t: 'h', text: 'Schneller rechnen' },
        { t: 'list', items: [
          '**Ergänzung zu $90^\\circ$:** Einfach abziehen. Bei $70^\\circ$: $90 - 70 = 20$. Bei $35^\\circ$: erst $90 - 30 = 60$, dann noch $5$ weniger, also $55^\\circ$.',
          '**Nebenwinkel:** Ziehe von $180^\\circ$ ab. Bei $110^\\circ$: $180 - 110 = 70$. Rechne erst die Hunderter weg: $180 = 100 + 80$.',
          '**Zusammenhang:** Der Nebenwinkel ist immer um $90^\\circ$ größer als die Ergänzung: $135^\\circ = 45^\\circ + 90^\\circ$.',
        ] },
        { t: 'note', text: 'Ein Winkel hat nur dann eine Ergänzung, wenn er kleiner als $90^\\circ$ ist. Einen Nebenwinkel hat jeder Winkel unter $180^\\circ$.' },

        { t: 'h', text: 'Im Spiel zeichnen' },
        { t: 'p', text: 'Im Spiel ist ein Strahl als „Wand“ vorgegeben. Zusammen mit dem goldenen Grundschenkel liegt der Winkel, den du kennst, zwischen Wand und Grundschenkel. Der gesuchte Winkel schließt sich **auf der anderen Seite** des Grundschenkels an, bis die Summe $90^\\circ$ oder $180^\\circ$ ergibt. Rechne zuerst die Größe aus, zeichne dann vom Grundschenkel aus.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          '**$180^\\circ$ statt $90^\\circ$** (oder umgekehrt) benutzen. Frage dich: Rechter Winkel oder Gerade?',
          'Den **gegebenen Winkel selbst** als Antwort nehmen.',
          'Den gegebenen Winkel zu $90^\\circ$ oder $180^\\circ$ **addieren** statt subtrahieren: $90^\\circ + 30^\\circ = 120^\\circ$ ist falsch, richtig ist $60^\\circ$.',
          'Den **Ergänzungswinkel mit dem Nebenwinkel verwechseln**: Zur $30^\\circ$ ist $60^\\circ$ die Ergänzung, aber $150^\\circ$ der Nebenwinkel.',
          'Den Strahl auf der **falschen Seite** zeichnen (in die falsche Drehrichtung). Der gesuchte Winkel liegt auf der anderen Seite des Grundschenkels, nicht dort, wo schon der gegebene Winkel liegt.',
        ] },

        { t: 'try', items: [
          'Ergänzungswinkel von $70^\\circ$',
          'Nebenwinkel von $110^\\circ$',
          'Ergänzungswinkel von $55^\\circ$',
        ], solution: '$20^\\circ$ · $70^\\circ$ · $35^\\circ$' },
      ],
      en: [
        { t: 'lead', text: 'Two angles that together make a **right angle** are complementary: they add up to $90^\\circ$. Two angles that together make a **straight line** are supplementary: they add up to $180^\\circ$. The missing angle is always: whole minus what you are given.' },

        { t: 'h', text: 'Complementary angles: together $90^\\circ$' },
        { t: 'p', text: 'A right angle is $90^\\circ$. If you cut it into two parts with a ray, the two parts together are again $90^\\circ$. Each part is the **complement** of the other.' },
        { t: 'math', tex: '90^\\circ - 30^\\circ = 60^\\circ' },
        { t: 'fig', id: 'anglePair', args: { deg: 30, kind: 'complement' },
          caption: 'The ray splits the right angle. One part is $30^\\circ$, the other is missing: $90^\\circ - 30^\\circ = 60^\\circ$.' },

        { t: 'h', text: 'Supplementary angles: together $180^\\circ$' },
        { t: 'p', text: 'A straight line is an angle of $180^\\circ$. A ray leaving it splits it into two **supplementary angles**. Together they make $180^\\circ$.' },
        { t: 'math', tex: '180^\\circ - 45^\\circ = 135^\\circ' },
        { t: 'fig', id: 'anglePair', args: { deg: 45, kind: 'supplement' },
          caption: 'Two angles sit on a straight line. One is $45^\\circ$, its supplement is $180^\\circ - 45^\\circ = 135^\\circ$.' },
        { t: 'p', text: 'The supplement of a right angle is again a right angle: $180^\\circ - 90^\\circ = 90^\\circ$.' },

        { t: 'h', text: 'Quicker calculating' },
        { t: 'list', items: [
          '**Complement to $90^\\circ$:** Just subtract. For $70^\\circ$: $90 - 70 = 20$. For $35^\\circ$: $90 - 35 = 55$ (first $90 - 30 = 60$, then take away $5$ more).',
          '**Supplement:** Subtract from $180^\\circ$. For $110^\\circ$: $180 - 110 = 70$. Handle the hundreds first: $180 = 100 + 80$.',
          '**Link:** The supplement is always $90^\\circ$ bigger than the complement: $135^\\circ = 45^\\circ + 90^\\circ$.',
        ] },
        { t: 'note', text: 'An angle only has a complement if it is smaller than $90^\\circ$. Every angle below $180^\\circ$ has a supplement.' },

        { t: 'h', text: 'Drawing it in the game' },
        { t: 'p', text: 'In the game one ray is given as a “wall”. The angle you know sits between the wall and the gold base arm. The missing angle continues **on the other side** of the base arm until the total is $90^\\circ$ or $180^\\circ$. Work out the size first, then draw from the base arm.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Using **$180^\\circ$ instead of $90^\\circ$** (or the other way round). Ask yourself: right angle or straight line?',
          'Giving the **angle you were given** as the answer.',
          '**Adding** the given angle to $90^\\circ$ or $180^\\circ$ instead of subtracting: $90^\\circ + 30^\\circ = 120^\\circ$ is wrong, the answer is $60^\\circ$.',
          '**Mixing up complement and supplement**: for $30^\\circ$ the complement is $60^\\circ$, but the supplement is $150^\\circ$.',
          'Drawing the ray on the **wrong side** (in the wrong direction). The missing angle lies on the other side of the base arm, not where the given angle already is.',
        ] },

        { t: 'try', items: [
          'Complement of $70^\\circ$',
          'Supplement of $110^\\circ$',
          'Complement of $55^\\circ$',
        ], solution: '$20^\\circ$ · $70^\\circ$ · $35^\\circ$' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c3-dreieckswinkel',
    keywords: {
      de: ['dreieck', 'winkelsumme', 'winkelsumme dreieck', '180 grad', 'innenwinkel', 'außenwinkel', 'gleichschenkliges dreieck',
        'basiswinkel', 'schenkel', 'spitze', 'dritter winkel', 'dreieckswinkel berechnen', 'gleichseitiges dreieck'],
      en: ['triangle', 'angle sum', 'sum of angles in a triangle', '180 degrees', 'interior angle', 'exterior angle',
        'isosceles triangle', 'base angle', 'apex', 'third angle', 'equilateral triangle', 'find the third angle'],
    },
    related: ['c3-ergaenzung-nebenwinkel', 'c3-rechtwinkliges-dreieck', 'c3-winkel-erkennen'],
    body: {
      de: [
        { t: 'lead', text: 'Die drei Winkel eines Dreiecks ergeben immer zusammen $180^\\circ$. Im **gleichschenkligen** Dreieck sind die beiden Basiswinkel gleich. Der **Außenwinkel** ist so groß wie die beiden **nicht anliegenden** Innenwinkel zusammen.' },

        { t: 'h', text: 'Die Winkelsumme: $180^\\circ$' },
        { t: 'math', tex: '\\alpha + \\beta + \\gamma = 180^\\circ' },
        { t: 'p', text: 'Das gilt für **jedes** Dreieck, egal wie schief es ist. Den dritten Winkel findest du, indem du die beiden anderen addierst und von $180^\\circ$ abziehst.' },
        { t: 'math', tex: '180^\\circ - (50^\\circ + 60^\\circ) = 180^\\circ - 110^\\circ = 70^\\circ' },
        { t: 'fig', id: 'triangle', args: { angles: [50, 60, 70], labels: ['50°', '60°', '?'] },
          caption: 'Zwei Winkel sind bekannt: $50^\\circ$ und $60^\\circ$. Der dritte ist $180^\\circ - 110^\\circ = 70^\\circ$.' },
        { t: 'p', text: '*Warum ist das so?* Schneide die drei Ecken eines Papierdreiecks ab und lege sie mit den Spitzen aneinander: Sie bilden eine gerade Linie, also $180^\\circ$. Der strenge Beweis zeichnet durch eine Ecke eine Parallele zur gegenüberliegenden Seite. Die Wechselwinkel dort sind gleich groß und ergeben mit dem dritten Winkel eine Gerade.' },

        { t: 'h', text: 'Das gleichschenklige Dreieck' },
        { t: 'p', text: 'Ein Dreieck mit zwei gleich langen Seiten (den **Schenkeln**) heißt gleichschenklig. Der Winkel zwischen den Schenkeln liegt an der **Spitze**. Die beiden Winkel an der **Basis** (der dritten Seite) sind gleich groß.' },
        { t: 'math', tex: '\\text{Basiswinkel}=\\frac{180^\\circ-\\text{Winkel an der Spitze}}{2}' },
        { t: 'p', text: 'Beispiel: Die Spitze hat $40^\\circ$. Dann bleiben $180^\\circ - 40^\\circ = 140^\\circ$ für die beiden Basiswinkel, jeder hat also $140^\\circ : 2 = 70^\\circ$.' },
        { t: 'fig', id: 'triangle', args: { angles: [70, 70, 40], labels: ['70°', '70°', '40°'] },
          caption: 'Die Spitze oben hat $40^\\circ$. Die beiden Basiswinkel sind gleich: $(180^\\circ - 40^\\circ) : 2 = 70^\\circ$.' },
        { t: 'note', text: 'Ein Sonderfall: Sind alle drei Seiten gleich lang (gleichseitiges Dreieck), hat jeder Winkel $180^\\circ : 3 = 60^\\circ$.' },

        { t: 'h', text: 'Der Außenwinkel' },
        { t: 'p', text: 'Verlängerst du eine Seite des Dreiecks über eine Ecke hinaus, entsteht dort der **Außenwinkel**. Er ist der Nebenwinkel des Innenwinkels in dieser Ecke.' },
        { t: 'math', tex: '\\text{Außenwinkel}=\\text{die beiden anderen Innenwinkel zusammen}' },
        { t: 'p', text: '*Warum?* Außenwinkel und Innenwinkel in der Ecke ergeben $180^\\circ$ (Nebenwinkel). Die drei Innenwinkel ergeben auch $180^\\circ$. Nimmst du den Innenwinkel der Ecke weg, bleibt für den Außenwinkel genau die Summe der beiden anderen.' },
        { t: 'p', text: 'Beispiel: Die beiden anderen Innenwinkel sind $50^\\circ$ und $60^\\circ$. Der Außenwinkel ist $50^\\circ + 60^\\circ = 110^\\circ$. Probe: Der Innenwinkel dort ist $70^\\circ$, und $70^\\circ + 110^\\circ = 180^\\circ$.' },
        { t: 'fig', id: 'exteriorAngle', args: { a: 50, c: 60, labels: ['50°', '60°', '70°', '?'] },
          caption: 'Der Außenwinkel an der dritten Ecke ist so groß wie die beiden anderen Winkel zusammen: $50^\\circ + 60^\\circ = 110^\\circ$.' },
        { t: 'p', text: 'Du brauchst für den Außenwinkel den dritten Winkel gar nicht auszurechnen: einfach die zwei anderen addieren.' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Die beiden bekannten Winkel nur **addieren** und das Ergebnis als dritten Winkel nehmen. Der dritte Winkel ist $180^\\circ$ **minus** diese Summe.',
          'Von $90^\\circ$ oder $360^\\circ$ statt von $180^\\circ$ abziehen. Die Winkelsumme im Dreieck ist immer $180^\\circ$.',
          'Beim gleichschenkligen Dreieck **nicht halbieren**: $180^\\circ - 40^\\circ = 140^\\circ$ ist die Summe beider Basiswinkel, nicht einer.',
          'Den Winkel an der Spitze selbst halbieren: $40^\\circ : 2 = 20^\\circ$ ist falsch.',
          'Den Winkel an der Spitze für einen Basiswinkel halten und doppelt abziehen.',
          'Beim Außenwinkel den **dritten Innenwinkel** (den Nachbarn) angeben: $180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$ ist der Innenwinkel, nicht der Außenwinkel.',
          'Beim Außenwinkel **alle drei** Innenwinkel addieren: Das ergibt immer $180^\\circ$.',
        ] },

        { t: 'try', items: [
          'Ein Dreieck hat $40^\\circ$ und $75^\\circ$. Wie groß ist der dritte Winkel?',
          'Ein gleichschenkliges Dreieck hat an der Spitze $80^\\circ$. Wie groß ist ein Basiswinkel?',
          'Zwei Innenwinkel sind $35^\\circ$ und $65^\\circ$. Wie groß ist der Außenwinkel an der dritten Ecke?',
        ], solution: '$65^\\circ$ · $50^\\circ$ · $100^\\circ$' },
      ],
      en: [
        { t: 'lead', text: 'The three angles of a triangle always add up to $180^\\circ$. In an **isosceles** triangle the two base angles are equal. An **exterior angle** is as big as the two **remote** interior angles together.' },

        { t: 'h', text: 'The angle sum: $180^\\circ$' },
        { t: 'math', tex: '\\alpha + \\beta + \\gamma = 180^\\circ' },
        { t: 'p', text: 'This holds for **every** triangle, however lopsided. To find the third angle, add the other two and subtract from $180^\\circ$.' },
        { t: 'math', tex: '180^\\circ - (50^\\circ + 60^\\circ) = 180^\\circ - 110^\\circ = 70^\\circ' },
        { t: 'fig', id: 'triangle', args: { angles: [50, 60, 70], labels: ['50°', '60°', '?'] },
          caption: 'Two angles are known: $50^\\circ$ and $60^\\circ$. The third is $180^\\circ - 110^\\circ = 70^\\circ$.' },
        { t: 'p', text: '*Why is this so?* Tear off the three corners of a paper triangle and put them together with their points touching: they form a straight line, so $180^\\circ$. The proper proof draws a parallel to the opposite side through one corner. The alternate angles there are equal, and together with the third angle they make a straight line.' },

        { t: 'h', text: 'The isosceles triangle' },
        { t: 'p', text: 'A triangle with two sides of equal length (the **legs**) is isosceles. The angle between the legs is at the **apex**. The two angles at the **base** (the third side) are equal.' },
        { t: 'math', tex: '\\text{base angle}=\\frac{180^\\circ-\\text{apex angle}}{2}' },
        { t: 'p', text: 'Example: the apex is $40^\\circ$. That leaves $180^\\circ - 40^\\circ = 140^\\circ$ for the two base angles, so each one is $140^\\circ : 2 = 70^\\circ$.' },
        { t: 'fig', id: 'triangle', args: { angles: [70, 70, 40], labels: ['70°', '70°', '40°'] },
          caption: 'The top angle (apex) is $40^\\circ$. The two base angles are equal: $(180^\\circ - 40^\\circ) : 2 = 70^\\circ$.' },
        { t: 'note', text: 'A special case: if all three sides are equal (an equilateral triangle), every angle is $180^\\circ : 3 = 60^\\circ$.' },

        { t: 'h', text: 'The exterior angle' },
        { t: 'p', text: 'If you extend one side of the triangle past a corner, the **exterior angle** appears there. It is the supplement of the interior angle at that corner.' },
        { t: 'math', tex: '\\text{exterior angle}=\\text{sum of the two remote interior angles}' },
        { t: 'p', text: '*Why?* The exterior angle and the interior angle at that corner make $180^\\circ$ (a straight line). The three interior angles also make $180^\\circ$. Take away the interior angle of that corner and the exterior angle is exactly what the other two make together.' },
        { t: 'p', text: 'Example: the other two interior angles are $50^\\circ$ and $60^\\circ$. The exterior angle is $50^\\circ + 60^\\circ = 110^\\circ$. Check: the interior angle there is $70^\\circ$, and $70^\\circ + 110^\\circ = 180^\\circ$.' },
        { t: 'fig', id: 'exteriorAngle', args: { a: 50, c: 60, labels: ['50°', '60°', '70°', '?'] },
          caption: 'The exterior angle at the third corner equals the two other angles together: $50^\\circ + 60^\\circ = 110^\\circ$.' },
        { t: 'p', text: 'You do not need to work out the third angle for the exterior angle: just add the two others.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Only **adding** the two known angles and giving that as the third angle. The third angle is $180^\\circ$ **minus** the sum.',
          'Subtracting from $90^\\circ$ or $360^\\circ$ instead of $180^\\circ$. The angle sum of a triangle is always $180^\\circ$.',
          'In an isosceles triangle, **forgetting to halve**: $180^\\circ - 40^\\circ = 140^\\circ$ is both base angles together, not one.',
          'Halving the apex angle itself: $40^\\circ : 2 = 20^\\circ$ is wrong.',
          'Taking the apex angle for a base angle and subtracting it twice.',
          'For the exterior angle, giving the **third interior angle** (its neighbor): $180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$ is the interior angle, not the exterior angle.',
          'For the exterior angle, adding **all three** interior angles: that is always $180^\\circ$.',
        ] },

        { t: 'try', items: [
          'A triangle has angles $40^\\circ$ and $75^\\circ$. How big is the third angle?',
          'An isosceles triangle has an apex angle of $80^\\circ$. How big is a base angle?',
          'Two interior angles are $35^\\circ$ and $65^\\circ$. How big is the exterior angle at the third corner?',
        ], solution: '$65^\\circ$ · $50^\\circ$ · $100^\\circ$' },
      ],
    },
  },

  // ------------------------------------------------------------------------------------------------
  {
    id: 'c3-rechtwinkliges-dreieck',
    keywords: {
      de: ['rechtwinkliges dreieck', 'hypotenuse', 'kathete', 'katheten', 'gegenkathete', 'ankathete', 'pythagoras',
        'satz des pythagoras', 'a² + b² = c²', 'pythagoreische zahlentripel', '3 4 5', 'längste seite', 'seiten benennen',
        'rechter winkel im dreieck', 'seitenlänge berechnen'],
      en: ['right triangle', 'hypotenuse', 'legs', 'opposite', 'adjacent', 'pythagoras', 'pythagorean theorem',
        'a squared plus b squared', 'pythagorean triple', '3 4 5', 'longest side', 'name the sides', 'find a side length'],
    },
    related: ['c3-sin-cos-tan', 'c3-dreieckswinkel', 'c2-wurzeln'],
    body: {
      de: [
        { t: 'lead', text: 'In einem rechtwinkligen Dreieck heißt die Seite gegenüber dem rechten Winkel **Hypotenuse** (die längste), die beiden anderen **Katheten**. Für die Längen gilt der **Satz des Pythagoras**: $a^2 + b^2 = c^2$.' },

        { t: 'h', text: 'Die Seiten benennen' },
        { t: 'p', text: 'Ein rechtwinkliges Dreieck hat einen Winkel von $90^\\circ$. Die Seiten haben feste Namen:' },
        { t: 'list', items: [
          '**Hypotenuse:** die Seite, die dem rechten Winkel **gegenüberliegt**. Sie ist immer die längste Seite.',
          '**Katheten:** die beiden Seiten, die den rechten Winkel **bilden**.',
        ] },
        { t: 'p', text: 'Sobald du einen der beiden spitzen Winkel auswählst (zum Beispiel $\\alpha$), bekommen die Katheten noch genauere Namen:' },
        { t: 'list', items: [
          '**Gegenkathete:** die Kathete, die $\\alpha$ **gegenüberliegt**. Sie berührt den Winkel nicht.',
          '**Ankathete:** die Kathete, die an $\\alpha$ **anliegt**. Sie bildet mit der Hypotenuse den Winkel $\\alpha$.',
        ] },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'Gegenkathete', adjacent: 'Ankathete', hypotenuse: 'Hypotenuse', angleText: 'α' },
          caption: 'Von $\\alpha$ aus gesehen: Die Ankathete liegt am Winkel an, die Gegenkathete liegt gegenüber, die Hypotenuse liegt dem rechten Winkel gegenüber.' },
        { t: 'p', text: '**So findest du die Seiten schnell:**' },
        { t: 'steps', items: [
          'Suche den rechten Winkel (kleines Quadrat). Die Seite ihm gegenüber ist die Hypotenuse.',
          'Suche den Winkel $\\alpha$ (den Bogen). Die Kathete, die ihn berührt, ist die Ankathete.',
          'Die übrige Kathete ist die Gegenkathete.',
        ] },
        { t: 'note', text: 'Die Namen hängen vom gewählten Winkel ab. Schaust du vom anderen spitzen Winkel aus, tauschen Ankathete und Gegenkathete die Rollen. Die Hypotenuse bleibt immer die Hypotenuse.' },
        { t: 'p', text: 'Im Spiel ist das Dreieck gedreht und manchmal gespiegelt. Die Hypotenuse liegt also nicht immer „schräg“ und die Ankathete nicht immer „unten“. Verlass dich nur auf die Regel.' },

        { t: 'h', text: 'Der Satz des Pythagoras' },
        { t: 'p', text: 'Im rechtwinkligen Dreieck ist die Summe der Quadrate der Katheten gleich dem Quadrat der Hypotenuse. Mit den Katheten $a$ und $b$ und der Hypotenuse $c$:' },
        { t: 'math', tex: 'a^2 + b^2 = c^2' },
        { t: 'fig', id: 'pythagoras', args: { a: 3, b: 4, areas: true },
          caption: 'Auf jeder Seite steht ein Quadrat: $9 + 16 = 25$. Die beiden kleinen Quadrate zusammen sind so groß wie das große über der Hypotenuse.' },
        { t: 'p', text: '*Beispiel:* Die Katheten sind $3$ und $4$.' },
        { t: 'math', tex: 'c^2 = 3^2 + 4^2 = 9 + 16 = 25 \\quad\\Rightarrow\\quad c = \\sqrt{25} = 5' },
        { t: 'p', text: 'Ist die Hypotenuse bekannt und eine Kathete gesucht, **stellst du um**: Von der Hypotenuse wird abgezogen.' },
        { t: 'math', tex: 'b^2 = c^2 - a^2 = 17^2 - 8^2 = 289 - 64 = 225 \\quad\\Rightarrow\\quad b = 15' },

        { t: 'h', text: 'Zahlen, die genau passen' },
        { t: 'p', text: 'Manche Dreiecke haben nur ganze Zahlen als Seiten. Solche Zahlentripel heißen **pythagoreisch**. Diese drei lohnt es sich zu kennen:' },
        { t: 'table', head: ['$a$', '$b$', '$c$', 'Probe'],
          rows: [
            ['3', '4', '5', '$9 + 16 = 25$'],
            ['5', '12', '13', '$25 + 144 = 169$'],
            ['8', '15', '17', '$64 + 225 = 289$'],
          ],
          caption: 'Drei pythagoreische Tripel. Mit jeder Zahl malgenommen entsteht wieder eins: $6, 8, 10$ oder $9, 12, 15$.' },
        { t: 'p', text: 'Erkennst du so ein Tripel, brauchst du nicht zu rechnen. Eine Kathete $5$ und die Hypotenuse $13$? Dann muss die andere $12$ sein.' },
        { t: 'note', text: 'Der Satz geht auch rückwärts: Passen drei Seitenlängen in $a^2 + b^2 = c^2$, dann ist das Dreieck rechtwinklig. Das nutzten die Ägypter mit einem Seil mit 12 Knoten ($3 + 4 + 5$).' },

        { t: 'h', text: 'Das passiert oft' },
        { t: 'pitfalls', items: [
          'Als Hypotenuse die **längste sichtbare Kante** oder die „unterste“ Seite nehmen. Gedrehte oder gespiegelte Dreiecke täuschen. Suche den rechten Winkel: Die Seite gegenüber ist es.',
          '**Gegenkathete und Ankathete vertauschen.** Die Ankathete berührt den Winkel, die Gegenkathete nicht.',
          'Als Gegenkathete oder Ankathete die **Hypotenuse** wählen. Die Hypotenuse bildet zwar auch den Winkel, heißt aber nie Ankathete.',
          'Beim Satz des Pythagoras die Seiten **addieren** statt die Quadrate: $3 + 4 = 7$ ist nicht die Hypotenuse.',
          'Das **Wurzelziehen vergessen**: $c^2 = 25$ ist noch nicht $c$. Die Seite ist $5$.',
          'Eine Kathete gesucht, aber **addiert** statt subtrahiert: Dann würde $17^2 + 8^2 = 353$ herauskommen, und die Kathete wäre länger als die Hypotenuse. Das kann nicht sein.',
          'Den Satz auf ein Dreieck **ohne rechten Winkel** anwenden. Er gilt nur im rechtwinkligen.',
        ] },

        { t: 'try', items: [
          'Die Katheten sind $5$ und $12$. Wie lang ist die Hypotenuse?',
          'Die Hypotenuse ist $17$, eine Kathete $8$. Wie lang ist die andere Kathete?',
          'Die Katheten sind $6$ und $8$. Wie lang ist die Hypotenuse?',
        ], solution: '$13$ · $15$ · $10$' },
      ],
      en: [
        { t: 'lead', text: 'In a right triangle the side across from the right angle is the **hypotenuse** (the longest), and the other two are the **legs**. Their lengths follow the **Pythagorean theorem**: $a^2 + b^2 = c^2$.' },

        { t: 'h', text: 'Naming the sides' },
        { t: 'p', text: 'A right triangle has one angle of $90^\\circ$. Its sides have fixed names:' },
        { t: 'list', items: [
          '**Hypotenuse:** the side **across from** the right angle. It is always the longest side.',
          '**Legs:** the two sides that **form** the right angle.',
        ] },
        { t: 'p', text: 'As soon as you pick one of the two acute angles (say $\\alpha$), the legs get more exact names:' },
        { t: 'list', items: [
          '**Opposite:** the leg **across from** $\\alpha$. It does not touch the angle.',
          '**Adjacent:** the leg **next to** $\\alpha$. Together with the hypotenuse it forms the angle $\\alpha$.',
        ] },
        { t: 'fig', id: 'rightTriangle', args: { opposite: 'opposite', adjacent: 'adjacent', hypotenuse: 'hypotenuse', angleText: 'α' },
          caption: 'Seen from $\\alpha$: the adjacent leg is next to the angle, the opposite leg is across from it, the hypotenuse is across from the right angle.' },
        { t: 'p', text: '**How to find the sides quickly:**' },
        { t: 'steps', items: [
          'Find the right angle (small square). The side across from it is the hypotenuse.',
          'Find the angle $\\alpha$ (the arc). The leg that touches it is the adjacent leg.',
          'The remaining leg is the opposite leg.',
        ] },
        { t: 'note', text: 'The names depend on the angle you pick. Looking from the other acute angle, adjacent and opposite swap roles. The hypotenuse is always the hypotenuse.' },
        { t: 'p', text: 'In the game the triangle is turned and sometimes mirrored. The hypotenuse is not always “slanted” and the adjacent leg is not always “at the bottom”. Trust only the rule.' },

        { t: 'h', text: 'The Pythagorean theorem' },
        { t: 'p', text: 'In a right triangle, the squares of the legs add up to the square of the hypotenuse. With legs $a$ and $b$ and hypotenuse $c$:' },
        { t: 'math', tex: 'a^2 + b^2 = c^2' },
        { t: 'fig', id: 'pythagoras', args: { a: 3, b: 4, areas: true },
          caption: 'There is a square on each side: $9 + 16 = 25$. The two small squares together are as big as the large one on the hypotenuse.' },
        { t: 'p', text: '*Example:* the legs are $3$ and $4$.' },
        { t: 'math', tex: 'c^2 = 3^2 + 4^2 = 9 + 16 = 25 \\quad\\Rightarrow\\quad c = \\sqrt{25} = 5' },
        { t: 'p', text: 'If the hypotenuse is known and a leg is missing, **rearrange**: subtract from the hypotenuse.' },
        { t: 'math', tex: 'b^2 = c^2 - a^2 = 17^2 - 8^2 = 289 - 64 = 225 \\quad\\Rightarrow\\quad b = 15' },

        { t: 'h', text: 'Numbers that fit exactly' },
        { t: 'p', text: 'Some triangles have only whole numbers as sides. Such triples are called **Pythagorean triples**. These three are worth knowing:' },
        { t: 'table', head: ['$a$', '$b$', '$c$', 'Check'],
          rows: [
            ['3', '4', '5', '$9 + 16 = 25$'],
            ['5', '12', '13', '$25 + 144 = 169$'],
            ['8', '15', '17', '$64 + 225 = 289$'],
          ],
          caption: 'Three Pythagorean triples. Multiply all three numbers by the same number and you get another: $6, 8, 10$ or $9, 12, 15$.' },
        { t: 'p', text: 'If you spot such a triple you do not have to calculate. One leg $5$ and hypotenuse $13$? Then the other leg must be $12$.' },
        { t: 'note', text: 'The theorem also works backwards: if three side lengths fit $a^2 + b^2 = c^2$, the triangle has a right angle. The ancient Egyptians used a rope with 12 knots ($3 + 4 + 5$) for this.' },

        { t: 'h', text: 'Common mistakes' },
        { t: 'pitfalls', items: [
          'Taking the **longest-looking edge** or the “bottom” side as the hypotenuse. Turned or mirrored triangles fool you. Find the right angle: the side across from it is the hypotenuse.',
          '**Swapping opposite and adjacent.** The adjacent leg touches the angle, the opposite leg does not.',
          'Choosing the **hypotenuse** as opposite or adjacent. The hypotenuse also touches the angle, but it is never called adjacent.',
          'In the theorem, **adding the sides** instead of the squares: $3 + 4 = 7$ is not the hypotenuse.',
          '**Forgetting the square root**: $c^2 = 25$ is not yet $c$. The side is $5$.',
          'Looking for a leg but **adding** instead of subtracting: $17^2 + 8^2 = 353$ would give a leg longer than the hypotenuse. That cannot be.',
          'Using the theorem for a triangle **without a right angle**. It only holds in right triangles.',
        ] },

        { t: 'try', items: [
          'The legs are $5$ and $12$. How long is the hypotenuse?',
          'The hypotenuse is $17$, one leg is $8$. How long is the other leg?',
          'The legs are $6$ and $8$. How long is the hypotenuse?',
        ], solution: '$13$ · $15$ · $10$' },
      ],
    },
  },
];
