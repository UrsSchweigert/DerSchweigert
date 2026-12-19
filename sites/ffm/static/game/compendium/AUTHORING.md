# Writing a compendium entry

An entry teaches one topic of the maths the campaigns ask, to a child of a given school year, in German and in English.
The canonical list of entries (title, grade, campaign, levels, question kinds) is `entries/spec.js`; **do not change it**.
You write the content of the entries you are given into your own part file `entries/part-<x>.js`, and nothing else.

## What an entry is

```js
export const CONTENT_X = [
  {
    id: 'c1-addition',                       // exactly the id from spec.js
    keywords: { de: [...], en: [...] },      // what a child or parent would type to find it: 8-16 each
    related: ['c1-subtraktion', ...],        // ids of other entries (spec.js): 2-4, they must exist
    body: { de: [ ...blocks ], en: [ ...blocks ] },
  },
];
```

German is written first; the English body says the same thing in natural English, it is not a word-for-word
translation. Same structure, same figures, same worked numbers, same `try` tasks and solutions. Names, objects and
idioms may differ where English reads better.

## Who you are writing for: explain at the entry's grade

Read `grade` in spec.js and write for that school year (Klasse), in the German Gymnasium/Grundschule frame. The reader
may be a child on their own, or a parent reading along.

| Klasse | Register |
| --- | --- |
| 1-2 | Very short sentences (about 12 words at most). Everyday things: apples, sweets, steps, coins. One idea at a time. Say "du". No terms the class has not met; give the school's word once when you introduce a thing (Umkehraufgabe, Zehnerübergang). |
| 3-4 | Short sentences, one rule per paragraph, a concrete picture first and the rule second. Short "why it works" in one sentence. School terms are fine and are explained once. |
| 5-6 | Full sentences. State the rule, show the picture that makes it believable, then the trick. A real reason ("warum funktioniert das?") for every rule. Introduce notation carefully. |
| 7-9 | Precise wording and correct notation. Rules come with a short justification or a check by example. Mention the case that breaks a naive rule. |
| 10-11 | Concise, exact, with a short derivation or proof idea where it helps. Notation as in the school books. |

Never talk down. Never use a word the grade has not met without explaining it. Keep sentences as simple as the
content allows, not simpler. Address the reader as "du" in German and "you" in English.

## What every entry contains, in this order

1. `lead`: the whole idea in one or two sentences ("Kurz gesagt").
2. The idea: why it is so, with a figure where a figure helps (see below).
3. The rule(s), each with a **worked example** whose every number you have checked.
4. Tricks and shortcuts, as `h` + `p`/`list`/`steps`.
5. `h` "Das passiert oft" / "Common mistakes" with a `pitfalls` list. **Take these from the game**: the wrong answer
   buttons are built from real slips, see `campaign2/kinds.js`, `campaign2/campaign2-levels.js` (the `*Distractors`
   functions), `campaign3/levels.js` and `levels.js` (`getErrorCandidates`, the `slips` lists). A mistake the game
   offers as a wrong answer must be named and explained here.
6. A `try` block ("Probier's aus") of 3 tasks with the solution (shown on tap), at the game's difficulty.
7. Nothing else. No introduction, no conclusion, no "In this entry you will learn".

Length: roughly 350-700 words per language, the figures not counted. Shorter for Klasse 1-2. Do not pad.

## Fit the game

Read the generator for your entry's kinds before writing, and use the number ranges and forms the game actually asks.
Campaign I: `levels.js` and `app/level_data.json` (operands 0-30, results up to 60, a hidden operand from level 10).
Campaign II: `campaign2/campaign2-levels.js` and `campaign2/kinds.js` (answers are exact: fractions in lowest terms,
radicals as `a√b`). Campaign III: `campaign3/levels.js`, `radians.js`, `angle-geometry.js` (angles are drawn on a pad; the
exact values come from `campaign2/exact.js`). The game shows `×` and `÷`; schools write `·` and `:`. Mention both once, in
the first entry on multiplication or division you write (Part A does; others may rely on it).

## Blocks

| Block | Fields | Use |
| --- | --- | --- |
| `{ t: 'lead', text }` | | The one-sentence idea, first. |
| `{ t: 'h', text }` | | A heading inside the entry (not the title: that comes from spec.js). |
| `{ t: 'p', text }` | | A paragraph. |
| `{ t: 'note', text }` | | A short aside (a notation remark). |
| `{ t: 'math', tex }` | | One displayed formula, as TeX. |
| `{ t: 'list', items: [text] }` | | Bullets. |
| `{ t: 'steps', items: [text] }` | | Numbered steps. |
| `{ t: 'pitfalls', items: [text] }` | | Common mistakes, marked with a red cross. Do not write a cross or an emoji yourself. |
| `{ t: 'fig', id, args, caption }` | | A picture, see the catalogue. The caption is a sentence that says what to see. |
| `{ t: 'table', head: [text], rows: [[text]], caption }` | | A table; cells take the same markup as text. |
| `{ t: 'try', items: [text], solution: text }` | | Three tasks and their solutions in one line ("5 · 7 · 7"). |

Inside `text`: `$tex$` is inline maths (KaTeX), `**bold**`, `*italic*`. In a JavaScript string write TeX backslashes
doubled: `'$\\frac{2}{3}$'`. A dollar sign that is not maths does not occur. No Markdown headings, no HTML, no emoji.
Use the typographic minus `−` between plain numbers in running text ("8 − 3 = 5") and `-` only inside TeX. German
quotation marks „so“, English “so”. Decimal comma in German („0,5“), decimal point in English.
KaTeX covers everything a school needs (`\frac`, `\sqrt[3]{}`, `\log_2`, `\cdot`, `^{}`, `\pi`, `\alpha`, `\circ`,
`\sin`, `\cos`, `\tan`, `\overline`, `\approx`, `\neq`, `\le`). Prefer a `math` block for anything with a fraction on
its own line, `$...$` for a symbol inside a sentence.

## Figures (the catalogue; `figures.js`)

Use a figure when a picture makes the idea believable, not for decoration. One to three per entry, four where an entry has several ideas that each need one.
Arguments are numbers (and short labels). A bad or missing argument throws in the test, so you will see it.

| id | args | Shows |
| --- | --- | --- |
| `apples` | `{ total, crossed }` | A row of apples, the last `crossed` struck through. |
| `numberLine` | `{ min, max, hops: [{ from, to, label }], marks: [numbers] }` | A number line with arcs. |
| `tenFrame` | `{ frames, filled }` | One or two ten-frames with counters. |
| `dotArray` | `{ rows, cols }` | A dot array: multiplication. |
| `groups` | `{ groups, each }` | Circles holding equal dot groups: sharing and grouping. |
| `squares` | `{ n, markL }` | n × n dots, the last row and column marked: square numbers. |
| `fractionBars` | `{ bars: [{ parts, filled, label }] }` | Stacked bars of equal width: equivalent fractions, adding, comparing. |
| `pie` | `{ parts, filled }` | A circle cut in equal parts. |
| `areaProduct` | `{ cols, rows, pickCols, pickRows }` | The area model of a fraction times a fraction. |
| `strips` | `{ wholes, parts }` | Wholes cut into parts, numbered: dividing by a fraction. |
| `angle` | `{ deg, text, rightMark }` | One angle, 0-360 degrees, with an arc and a label. |
| `anglePair` | `{ deg, kind: 'complement' \| 'supplement' }` | A given angle and the missing one (marked `?`). |
| `triangle` | `{ angles: [a, b, c], labels: [..] }` | A triangle drawn from its angles (they must sum to 180); `labels` replace the degree text at each corner. |
| `rightTriangle` | `{ opposite, adjacent, hypotenuse, angleText, highlight, known }` | The right triangle for sin/cos/tan; side labels are short text; `highlight` (gold) and `known` (green) each name a side: 'opposite', 'adjacent' or 'hypotenuse', so the wanted and the given side can differ in colour. |
| `unitCircle` | `{ deg, cosText, sinText, quadrants, ref, arc }` | The unit circle with the point at `deg` and its cosine and sine. `ref: true` adds the reference angle β against the x-axis (green arc); `arc: true` marks the arc of length α on the circle (radians). |
| `hundredChart` | `{ upTo, step, marks }` | The hundred chart 1..`upTo` (at most 100) in rows of ten; every `step`-th number or the listed `marks` shaded: counting in steps, even/odd, the 2-, 5-, 10-times table. |
| `placeValue` | `{ heads: ['H','Z','E'], counts: [h, t, o] }` | A place-value board with counters per column (at most 9). The headings are short labels: use `H Z E` in German and `H T O` in English. |
| `balance` | `{ left, right, tilt }` | A balance with a short term on each side, `tilt` -1, 0 or 1 (0 = level): the missing number as an equation. |
| `areaSplit` | `{ a, b, cutA, cutB }` | An a × b rectangle cut at `cutA` (and optionally `cutB`) with the partial products inside: 13 · 14 = 13 · 10 + 13 · 4, 6 · 7 = 5 · 7 + 1 · 7. |
| `fractionLine` | `{ d, max, marks: [numerators] }` | A number line 0..`max` in steps of 1/`d`, labelled dots at k/`d`: placing fractions, improper fractions beyond 1. |
| `improper` | `{ parts, filled }` | Whole bars in `parts` pieces with `filled` shaded across several wholes: 5/4 = 1 1/4. |
| `fractionProduct` | `{ n1, d1, n2, d2 }` | The unit square for n1/d1 · n2/d2: columns for the first factor, rows for the second, the overlap (gold) is the product. |
| `pythagoras` | `{ a, b, areas }` | A right triangle with a square on each side; labels `a² b² c²`, or with `areas: true` the area numbers (3, 4 gives 9, 16, 25). |
| `cube` | `{ n }` | An n × n × n block of small cubes (n up to 6): n³. |
| `powerBars` | `{ base, upTo }` | Bars for base⁰ .. base^`upTo` drawn to scale, values at the bar ends: how fast powers grow, doubling. |
| `specialTriangle` | `{ kind: 45 \| 30, labels }` | Half a square (45°) or half an equilateral triangle (30°), the other half dashed. `labels`: `{ leg, hyp }` or `{ short, long, hyp }`, defaults 1, √2 and 1, √3, 2. Also for a diagonal such as 6√2. |
| `protractor` | `{ deg }` | A protractor (Geodreieck) with a ray at `deg` (0 to 180) on the scale. |
| `exteriorAngle` | `{ a, c, labels }` | A triangle with its base extended and the exterior angle at B marked; `a` and `c` are the far angles, the exterior angle is `a + c`. `labels` is `[A, C, B, exterior]` texts, e.g. `'?'`. |
| `rotation` | `{ deg }` | A turn from -360 to 360 degrees with an arrowhead: counter-clockwise is positive, clockwise negative. |
| `expLog` | `{ base: 2 \| 3 }` | The graphs of base^x and log to that base, mirrored in the dashed line y = x. |

Labels are limited to letters, digits, Greek letters and `° + − = ? · : / ( ) . , √ π ² ³ ⁰¹⁴⁵⁶⁷⁸⁹ ⁻ ˣ ₀-₉`, at most 24 characters.
If you need a picture that is not in the catalogue, **do not edit `figures.js`**: describe the idea in plain words in
your report and carry on without it.

## Checking your numbers

Every worked example, table cell and `try` solution is a promise to a child. **Compute each one** (Python is
available: `python3 -c`), do not trust your head. Common traps: fractions not in lowest terms, sign errors with negative
bases and exponents, `(−3)² = 9` versus `−3² = −9`, radicals not simplified, exact trigonometric values, degrees versus
radians. A `try` task must have exactly one correct answer in the form the game accepts. Do not state facts you are not
sure of. If a statement is a matter of school convention (a name, a notation), use the common German school form.

## Terms: German and English

German: use the words of the school books (Summand, Summe, Minuend, Subtrahend, Differenz, Faktor, Produkt, Dividend,
Divisor, Quotient, Rest, Zähler, Nenner, Bruchstrich, gleichnamig, Hauptnenner, erweitern, kürzen, Kehrwert, gemischte
Zahl, unechter Bruch, Basis, Exponent, Potenz, Radikand, Wurzel, Quadratzahl, Kathete, Hypotenuse, Gegenkathete,
Ankathete, Scheitelwinkel, Nebenwinkel, Ergänzungswinkel, Bogenmaß, Einheitskreis). English: plain international
English with American spelling (math, color), school terms (numerator, denominator, lowest terms, multiply, divide,
legs, hypotenuse, opposite, adjacent, radicand, exponent, base).

## Keywords

`keywords.de` and `keywords.en`: lower-case words and short phrases a child, a parent or a teacher might type: the
topic, the operation, the school term, the colloquial name ("minus rechnen"), common misspellings and word forms
("brueche" is handled by the search, you need not add it), the English equivalents. Do not repeat the title word for
word more than once.

## Tests, and what to run

```
node --test sites/ffm/static/game/compendium/compendium.test.js
```

parses every formula with the real KaTeX, checks that figures draw, that every `related` id exists, that both languages
are present and that German and English use the same blocks. Other parts may not be written yet, so a test about
*other* ids can fail while you work; yours must pass. Check your part loads: `node -e "import('./sites/ffm/static/game/compendium/entries.js').then(m=>console.log(m.ENTRIES.map(e=>e.id)))"`.

When you are done, report: the ids you wrote, anything you are unsure about as a maths matter (the reviewer is a
qualified teacher and will read every text), any figure you wished you had, and any place where the game and
the school convention differ.
