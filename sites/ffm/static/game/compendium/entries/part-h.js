// Content of entries CONTENT_H: the reference pages (appendix), see entries/spec.js for each entry's title, grade and
// level mapping, and AUTHORING.md for how to write one. Tables here were generated from computed values.

export const CONTENT_H = [
  {
    "id": "c0-spickzettel-zahlen",
    "keywords": {
      "de": [
        "einmaleins",
        "einmaleins tabelle",
        "malreihen",
        "quadratzahlen",
        "kubikzahlen",
        "teilbarkeit",
        "teilbarkeitsregeln",
        "primzahlen",
        "quersumme",
        "neunerprobe",
        "endziffernprobe",
        "mal 11",
        "mal 9",
        "spickzettel",
        "rechentricks",
        "verdoppeln halbieren"
      ],
      "en": [
        "times table",
        "multiplication table",
        "square numbers",
        "cube numbers",
        "divisibility rules",
        "prime numbers",
        "digit sum",
        "casting out nines",
        "cheat sheet",
        "multiplication tricks",
        "times 11",
        "times 9"
      ]
    },
    "related": [
      "c1-einmaleins",
      "c2-einmaleins-gross",
      "c2-quadratzahlen",
      "c1-division",
      "c1-schaetzen-pruefen"
    ],
    "body": {
      "de": [
        {
          "t": "lead",
          "text": "Hier steht alles auf einer Seite: Einmaleins, Quadrat- und Kubikzahlen, Teilbarkeitsregeln, Primzahlen, Rechenproben und ein paar schnelle Tricks."
        },
        {
          "t": "note",
          "text": "Im Spiel steht × und ÷. In der Schule schreibst du meist · und : . Das ist dasselbe."
        },
        {
          "t": "h",
          "text": "Das Einmaleins von 1 bis 10"
        },
        {
          "t": "table",
          "head": [
            "×",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10"
          ],
          "rows": [
            [
              "1",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10"
            ],
            [
              "2",
              "2",
              "4",
              "6",
              "8",
              "10",
              "12",
              "14",
              "16",
              "18",
              "20"
            ],
            [
              "3",
              "3",
              "6",
              "9",
              "12",
              "15",
              "18",
              "21",
              "24",
              "27",
              "30"
            ],
            [
              "4",
              "4",
              "8",
              "12",
              "16",
              "20",
              "24",
              "28",
              "32",
              "36",
              "40"
            ],
            [
              "5",
              "5",
              "10",
              "15",
              "20",
              "25",
              "30",
              "35",
              "40",
              "45",
              "50"
            ],
            [
              "6",
              "6",
              "12",
              "18",
              "24",
              "30",
              "36",
              "42",
              "48",
              "54",
              "60"
            ],
            [
              "7",
              "7",
              "14",
              "21",
              "28",
              "35",
              "42",
              "49",
              "56",
              "63",
              "70"
            ],
            [
              "8",
              "8",
              "16",
              "24",
              "32",
              "40",
              "48",
              "56",
              "64",
              "72",
              "80"
            ],
            [
              "9",
              "9",
              "18",
              "27",
              "36",
              "45",
              "54",
              "63",
              "72",
              "81",
              "90"
            ],
            [
              "10",
              "10",
              "20",
              "30",
              "40",
              "50",
              "60",
              "70",
              "80",
              "90",
              "100"
            ]
          ],
          "caption": "Zeile mal Spalte: Die Zahl, in der sich Zeile 7 und Spalte 8 treffen, ist 56."
        },
        {
          "t": "h",
          "text": "Die großen Reihen von 11 bis 15"
        },
        {
          "t": "table",
          "head": [
            "×",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "13",
            "14",
            "15"
          ],
          "rows": [
            [
              "11",
              "11",
              "22",
              "33",
              "44",
              "55",
              "66",
              "77",
              "88",
              "99",
              "110",
              "121",
              "132",
              "143",
              "154",
              "165"
            ],
            [
              "12",
              "12",
              "24",
              "36",
              "48",
              "60",
              "72",
              "84",
              "96",
              "108",
              "120",
              "132",
              "144",
              "156",
              "168",
              "180"
            ],
            [
              "13",
              "13",
              "26",
              "39",
              "52",
              "65",
              "78",
              "91",
              "104",
              "117",
              "130",
              "143",
              "156",
              "169",
              "182",
              "195"
            ],
            [
              "14",
              "14",
              "28",
              "42",
              "56",
              "70",
              "84",
              "98",
              "112",
              "126",
              "140",
              "154",
              "168",
              "182",
              "196",
              "210"
            ],
            [
              "15",
              "15",
              "30",
              "45",
              "60",
              "75",
              "90",
              "105",
              "120",
              "135",
              "150",
              "165",
              "180",
              "195",
              "210",
              "225"
            ]
          ],
          "caption": "So weit reicht das große Einmaleins im Spiel. Alles andere liest du in der Tabelle oben ab: Es gilt 12 · 7 = 7 · 12."
        },
        {
          "t": "h",
          "text": "Quadratzahlen bis 15 und Kubikzahlen bis 10"
        },
        {
          "t": "table",
          "head": [
            "$n$",
            "$n^2$",
            "$n^3$"
          ],
          "rows": [
            [
              "1",
              "1",
              "1"
            ],
            [
              "2",
              "4",
              "8"
            ],
            [
              "3",
              "9",
              "27"
            ],
            [
              "4",
              "16",
              "64"
            ],
            [
              "5",
              "25",
              "125"
            ],
            [
              "6",
              "36",
              "216"
            ],
            [
              "7",
              "49",
              "343"
            ],
            [
              "8",
              "64",
              "512"
            ],
            [
              "9",
              "81",
              "729"
            ],
            [
              "10",
              "100",
              "1000"
            ],
            [
              "11",
              "121",
              "–"
            ],
            [
              "12",
              "144",
              "–"
            ],
            [
              "13",
              "169",
              "–"
            ],
            [
              "14",
              "196",
              "–"
            ],
            [
              "15",
              "225",
              "–"
            ]
          ],
          "caption": "Quadratzahl: $n\\cdot n$. Kubikzahl: $n\\cdot n\\cdot n$."
        },
        {
          "t": "fig",
          "id": "squares",
          "args": {
            "n": 5,
            "markL": true
          },
          "caption": "Von $4^2=16$ zu $5^2=25$ kommen 9 Punkte dazu, die ungerade Zahl 9. So wächst jede Quadratzahl um die nächste ungerade Zahl."
        },
        {
          "t": "p",
          "text": "**Trick für Zahlen mit einer 5 am Ende:** Rechne (Zehnerziffer · (Zehnerziffer + 1)) und hänge 25 an. Bei $35^2$: 3 · 4 = 12, also $35^2=1225$."
        },
        {
          "t": "h",
          "text": "Teilbarkeitsregeln"
        },
        {
          "t": "table",
          "head": [
            "Teiler",
            "Regel",
            "Beispiel"
          ],
          "rows": [
            [
              "2",
              "Die letzte Ziffer ist gerade (0, 2, 4, 6, 8).",
              "Letzte Ziffer 8, also $3478 : 2 = 1739$."
            ],
            [
              "3",
              "Die Quersumme ist durch 3 teilbar.",
              "$4+1+2+5=12$, also $4125 : 3 = 1375$."
            ],
            [
              "4",
              "Die letzten zwei Ziffern bilden eine durch 4 teilbare Zahl.",
              "Endet auf 16, und $16 : 4 = 4$, also $7316 : 4 = 1829$."
            ],
            [
              "5",
              "Die letzte Ziffer ist 0 oder 5.",
              "Letzte Ziffer 5, also $2685 : 5 = 537$."
            ],
            [
              "6",
              "Die Zahl ist durch 2 **und** durch 3 teilbar.",
              "Gerade, und $1+8+4+2=15$ (durch 3 teilbar), also $1842 : 6 = 307$."
            ],
            [
              "8",
              "Die letzten drei Ziffern bilden eine durch 8 teilbare Zahl.",
              "Endet auf 512, und $512 : 8 = 64$, also $3512 : 8 = 439$."
            ],
            [
              "9",
              "Die Quersumme ist durch 9 teilbar.",
              "$6+7+2+3=18$, also $6723 : 9 = 747$."
            ],
            [
              "10",
              "Die letzte Ziffer ist 0.",
              "Letzte Ziffer 0, also $4570 : 10 = 457$."
            ],
            [
              "11",
              "Die wechselnde Quersumme (von rechts: plus, minus, plus, ...) ist 0 oder durch 11 teilbar.",
              "$8-2+7-2=11$, also $2728 : 11 = 248$."
            ]
          ],
          "caption": "Eine Zahl ist durch den Teiler teilbar, wenn beim Teilen kein Rest bleibt."
        },
        {
          "t": "p",
          "text": "Die **Quersumme** ist die Summe aller Ziffern einer Zahl. Für 4125 ist sie 4 + 1 + 2 + 5 = 12."
        },
        {
          "t": "fig",
          "id": "hundredChart",
          "args": {
            "upTo": 100,
            "step": 9
          },
          "caption": "Die Vielfachen von 9 liegen auf einer schrägen Linie: Ihre Quersumme ist immer 9 oder 18."
        },
        {
          "t": "h",
          "text": "Primzahlen bis 50"
        },
        {
          "t": "p",
          "text": "Eine **Primzahl** hat genau zwei Teiler: die 1 und sich selbst. Das sind die 15 Primzahlen bis 50:"
        },
        {
          "t": "p",
          "text": "**2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47**"
        },
        {
          "t": "list",
          "items": [
            "Die 1 ist keine Primzahl, denn sie hat nur einen Teiler.",
            "Die 2 ist die einzige gerade Primzahl.",
            "Um zu prüfen, ob eine Zahl bis 50 prim ist, probiere die Teiler 2, 3, 5 und 7. Wenn keiner passt, ist sie prim."
          ]
        },
        {
          "t": "h",
          "text": "Zur Probe: Quersumme und Endziffer"
        },
        {
          "t": "list",
          "items": [
            "**Endziffernprobe:** Rechne nur mit den letzten Ziffern. Bei $47 \\cdot 23$ ist $7 \\cdot 3 = 21$, das Ergebnis muss also auf 1 enden. Es ist 1081. Das passt.",
            "**Quersummenprobe (Neunerprobe):** Ersetze jede Zahl durch ihre Quersumme, bis nur eine Ziffer bleibt (die 9 zählt wie 0). 47 wird zu 4 + 7 = 11, dann 1 + 1 = 2. 23 wird zu 5. Dann $2 \\cdot 5 = 10$, also 1. Das Ergebnis 1081 hat die Quersumme 1 + 0 + 8 + 1 = 10, dann 1. Das passt.",
            "Beide Proben finden viele Fehler, aber nicht alle. Zahlendreher (1081 statt 1018) fallen bei der Quersummenprobe nicht auf, bei der Endziffernprobe schon."
          ]
        },
        {
          "t": "h",
          "text": "Schnelle Tricks"
        },
        {
          "t": "list",
          "items": [
            "**Halbieren und verdoppeln:** Halbiere die eine Zahl, verdopple die andere. $14 \\cdot 15 = 7 \\cdot 30 = 210$.",
            "**Mal 4:** zweimal verdoppeln. $4 \\cdot 13$: 13, 26, 52.",
            "**Mal 5:** Rechne mal 10 und halbiere. $5 \\cdot 18$: 180, halbiert 90.",
            "**Mal 9:** Rechne mal 10 minus die Zahl. $9 \\cdot 7 = 70 - 7 = 63$. Die Quersumme des Ergebnisses ist bei der 9er-Reihe bis $9 \\cdot 10$ immer 9: $6 + 3 = 9$.",
            "**Mal 11:** Schreibe die Ziffern auseinander und setze ihre Summe dazwischen. $11 \\cdot 34$: 3, (3 + 4), 4 gibt 374. Ist die Summe größer als 9, trage 1 weiter: $11 \\cdot 78$: 7, (7 + 8 = 15), 8 gibt $7 | 15 | 8 = 858$."
          ]
        },
        {
          "t": "fig",
          "id": "areaSplit",
          "args": {
            "a": 6,
            "b": 7,
            "cutA": 5
          },
          "caption": "Zerlegetrick: $6\\cdot7=5\\cdot7+1\\cdot7=35+7=42$. Eine Aufgabe, die du nicht kennst, wird aus zwei bekannten."
        },
        {
          "t": "try",
          "items": [
            "Ist 3816 durch 9 teilbar?",
            "Welche dieser Zahlen ist eine Primzahl: 39, 41 oder 51?",
            "$12 \\cdot 15 = ?$"
          ],
          "solution": "Ja (Quersumme 18) · 41 · 180"
        }
      ],
      "en": [
        {
          "t": "lead",
          "text": "Everything on one page: times tables, square and cube numbers, divisibility rules, primes, checks for your answers and a few quick tricks."
        },
        {
          "t": "note",
          "text": "The game shows × and ÷. Many schools write · and : . It means the same."
        },
        {
          "t": "h",
          "text": "The times table from 1 to 10"
        },
        {
          "t": "table",
          "head": [
            "×",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10"
          ],
          "rows": [
            [
              "1",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10"
            ],
            [
              "2",
              "2",
              "4",
              "6",
              "8",
              "10",
              "12",
              "14",
              "16",
              "18",
              "20"
            ],
            [
              "3",
              "3",
              "6",
              "9",
              "12",
              "15",
              "18",
              "21",
              "24",
              "27",
              "30"
            ],
            [
              "4",
              "4",
              "8",
              "12",
              "16",
              "20",
              "24",
              "28",
              "32",
              "36",
              "40"
            ],
            [
              "5",
              "5",
              "10",
              "15",
              "20",
              "25",
              "30",
              "35",
              "40",
              "45",
              "50"
            ],
            [
              "6",
              "6",
              "12",
              "18",
              "24",
              "30",
              "36",
              "42",
              "48",
              "54",
              "60"
            ],
            [
              "7",
              "7",
              "14",
              "21",
              "28",
              "35",
              "42",
              "49",
              "56",
              "63",
              "70"
            ],
            [
              "8",
              "8",
              "16",
              "24",
              "32",
              "40",
              "48",
              "56",
              "64",
              "72",
              "80"
            ],
            [
              "9",
              "9",
              "18",
              "27",
              "36",
              "45",
              "54",
              "63",
              "72",
              "81",
              "90"
            ],
            [
              "10",
              "10",
              "20",
              "30",
              "40",
              "50",
              "60",
              "70",
              "80",
              "90",
              "100"
            ]
          ],
          "caption": "Row times column: where row 7 meets column 8 you find 56."
        },
        {
          "t": "h",
          "text": "The big rows from 11 to 15"
        },
        {
          "t": "table",
          "head": [
            "×",
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "13",
            "14",
            "15"
          ],
          "rows": [
            [
              "11",
              "11",
              "22",
              "33",
              "44",
              "55",
              "66",
              "77",
              "88",
              "99",
              "110",
              "121",
              "132",
              "143",
              "154",
              "165"
            ],
            [
              "12",
              "12",
              "24",
              "36",
              "48",
              "60",
              "72",
              "84",
              "96",
              "108",
              "120",
              "132",
              "144",
              "156",
              "168",
              "180"
            ],
            [
              "13",
              "13",
              "26",
              "39",
              "52",
              "65",
              "78",
              "91",
              "104",
              "117",
              "130",
              "143",
              "156",
              "169",
              "182",
              "195"
            ],
            [
              "14",
              "14",
              "28",
              "42",
              "56",
              "70",
              "84",
              "98",
              "112",
              "126",
              "140",
              "154",
              "168",
              "182",
              "196",
              "210"
            ],
            [
              "15",
              "15",
              "30",
              "45",
              "60",
              "75",
              "90",
              "105",
              "120",
              "135",
              "150",
              "165",
              "180",
              "195",
              "210",
              "225"
            ]
          ],
          "caption": "This is how far the big times table in the game goes. Read the rest from the table above: 12 · 7 = 7 · 12."
        },
        {
          "t": "h",
          "text": "Square numbers to 15 and cube numbers to 10"
        },
        {
          "t": "table",
          "head": [
            "$n$",
            "$n^2$",
            "$n^3$"
          ],
          "rows": [
            [
              "1",
              "1",
              "1"
            ],
            [
              "2",
              "4",
              "8"
            ],
            [
              "3",
              "9",
              "27"
            ],
            [
              "4",
              "16",
              "64"
            ],
            [
              "5",
              "25",
              "125"
            ],
            [
              "6",
              "36",
              "216"
            ],
            [
              "7",
              "49",
              "343"
            ],
            [
              "8",
              "64",
              "512"
            ],
            [
              "9",
              "81",
              "729"
            ],
            [
              "10",
              "100",
              "1000"
            ],
            [
              "11",
              "121",
              "–"
            ],
            [
              "12",
              "144",
              "–"
            ],
            [
              "13",
              "169",
              "–"
            ],
            [
              "14",
              "196",
              "–"
            ],
            [
              "15",
              "225",
              "–"
            ]
          ],
          "caption": "Square number: $n\\cdot n$. Cube number: $n\\cdot n\\cdot n$."
        },
        {
          "t": "fig",
          "id": "squares",
          "args": {
            "n": 5,
            "markL": true
          },
          "caption": "Going from $4^2=16$ to $5^2=25$ adds 9 dots, an odd number. Every square grows by the next odd number."
        },
        {
          "t": "p",
          "text": "**Trick for numbers ending in 5:** work out (tens digit · (tens digit + 1)) and write 25 after it. For $35^2$: 3 · 4 = 12, so $35^2=1225$."
        },
        {
          "t": "h",
          "text": "Divisibility rules"
        },
        {
          "t": "table",
          "head": [
            "Divisor",
            "Rule",
            "Example"
          ],
          "rows": [
            [
              "2",
              "The last digit is even (0, 2, 4, 6, 8).",
              "Last digit 8, so $3478 : 2 = 1739$."
            ],
            [
              "3",
              "The digit sum is divisible by 3.",
              "$4+1+2+5=12$, so $4125 : 3 = 1375$."
            ],
            [
              "4",
              "The last two digits form a number divisible by 4.",
              "Ends in 16, and $16 : 4 = 4$, so $7316 : 4 = 1829$."
            ],
            [
              "5",
              "The last digit is 0 or 5.",
              "Last digit 5, so $2685 : 5 = 537$."
            ],
            [
              "6",
              "The number is divisible by 2 **and** by 3.",
              "Even, and $1+8+4+2=15$ (divisible by 3), so $1842 : 6 = 307$."
            ],
            [
              "8",
              "The last three digits form a number divisible by 8.",
              "Ends in 512, and $512 : 8 = 64$, so $3512 : 8 = 439$."
            ],
            [
              "9",
              "The digit sum is divisible by 9.",
              "$6+7+2+3=18$, so $6723 : 9 = 747$."
            ],
            [
              "10",
              "The last digit is 0.",
              "Last digit 0, so $4570 : 10 = 457$."
            ],
            [
              "11",
              "The alternating digit sum (from the right: plus, minus, plus, ...) is 0 or divisible by 11.",
              "$8-2+7-2=11$, so $2728 : 11 = 248$."
            ]
          ],
          "caption": "A number is divisible by the divisor if nothing is left over when you divide."
        },
        {
          "t": "p",
          "text": "The **digit sum** is the sum of all the digits of a number. For 4125 it is 4 + 1 + 2 + 5 = 12."
        },
        {
          "t": "fig",
          "id": "hundredChart",
          "args": {
            "upTo": 100,
            "step": 9
          },
          "caption": "The multiples of 9 lie on a slanting line: their digit sum is always 9 or 18."
        },
        {
          "t": "h",
          "text": "Prime numbers up to 50"
        },
        {
          "t": "p",
          "text": "A **prime number** has exactly two factors: 1 and itself. These are the 15 primes up to 50:"
        },
        {
          "t": "p",
          "text": "**2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47**"
        },
        {
          "t": "list",
          "items": [
            "1 is not a prime, because it has only one factor.",
            "2 is the only even prime.",
            "To test a number up to 50, try dividing by 2, 3, 5 and 7. If none fits, it is prime."
          ]
        },
        {
          "t": "h",
          "text": "Checking your answer: digit sum and last digit"
        },
        {
          "t": "list",
          "items": [
            "**Last-digit check:** work with the last digits only. For $47 \\cdot 23$, $7 \\cdot 3 = 21$, so the result must end in 1. It is 1081. That fits.",
            "**Digit-sum check (casting out nines):** replace each number by its digit sum until one digit is left (a 9 counts like 0). 47 becomes 4 + 7 = 11, then 1 + 1 = 2. 23 becomes 5. Then $2 \\cdot 5 = 10$, so 1. The result 1081 has digit sum 1 + 0 + 8 + 1 = 10, then 1. That fits.",
            "Both checks catch many mistakes, but not all. Swapped digits (1081 instead of 1018) slip through the digit-sum check, the last-digit check does catch this one."
          ]
        },
        {
          "t": "h",
          "text": "Quick tricks"
        },
        {
          "t": "list",
          "items": [
            "**Halve and double:** halve one number, double the other. $14 \\cdot 15 = 7 \\cdot 30 = 210$.",
            "**Times 4:** double twice. $4 \\cdot 13$: 13, 26, 52.",
            "**Times 5:** multiply by 10 and halve. $5 \\cdot 18$: 180, halved 90.",
            "**Times 9:** multiply by 10 and subtract the number. $9 \\cdot 7 = 70 - 7 = 63$. In the 9 times table up to $9 \\cdot 10$ the digit sum of the answer is always 9: $6 + 3 = 9$.",
            "**Times 11:** spread the digits apart and put their sum between them. $11 \\cdot 34$: 3, (3 + 4), 4 gives 374. If the sum is more than 9, carry the 1: $11 \\cdot 78$: 7, (7 + 8 = 15), 8 gives $7 | 15 | 8 = 858$."
          ]
        },
        {
          "t": "fig",
          "id": "areaSplit",
          "args": {
            "a": 6,
            "b": 7,
            "cutA": 5
          },
          "caption": "Splitting trick: $6\\cdot7=5\\cdot7+1\\cdot7=35+7=42$. A fact you do not know becomes two you do."
        },
        {
          "t": "try",
          "items": [
            "Is 3816 divisible by 9?",
            "Which of these numbers is prime: 39, 41 or 51?",
            "$12 \\cdot 15 = ?$"
          ],
          "solution": "Yes (digit sum 18) · 41 · 180"
        }
      ]
    }
  },
  {
    "id": "c0-spickzettel-algebra",
    "keywords": {
      "de": [
        "potenzen",
        "potenzgesetze",
        "exponent",
        "hochzahl",
        "wurzeln",
        "wurzelgesetze",
        "wurzel vereinfachen",
        "nenner rational machen",
        "logarithmus",
        "logarithmengesetze",
        "zweierpotenzen",
        "negative exponenten",
        "spickzettel",
        "formelsammlung",
        "was geht nicht"
      ],
      "en": [
        "powers",
        "laws of exponents",
        "exponent rules",
        "roots",
        "radicals",
        "simplify radicals",
        "rationalise denominator",
        "logarithm",
        "log laws",
        "powers of two",
        "negative exponents",
        "cheat sheet",
        "formula sheet"
      ]
    },
    "related": [
      "c2-potenzen",
      "c2-potenzgesetze",
      "c2-wurzeln-vereinfachen",
      "c2-nenner-rational",
      "c2-logarithmen",
      "c2-logarithmengesetze"
    ],
    "body": {
      "de": [
        {
          "t": "lead",
          "text": "Potenzen, Wurzeln und Logarithmen folgen wenigen Regeln. Hier sind sie alle auf einer Seite, mit Beispielen und der Liste dessen, was **nicht** erlaubt ist."
        },
        {
          "t": "h",
          "text": "Potenzen von 2, 3, 5 und 10"
        },
        {
          "t": "table",
          "head": [
            "$n$",
            "$2^n$",
            "$3^n$",
            "$5^n$",
            "$10^n$"
          ],
          "rows": [
            [
              "0",
              "1",
              "1",
              "1",
              "1"
            ],
            [
              "1",
              "2",
              "3",
              "5",
              "10"
            ],
            [
              "2",
              "4",
              "9",
              "25",
              "100"
            ],
            [
              "3",
              "8",
              "27",
              "125",
              "1000"
            ],
            [
              "4",
              "16",
              "81",
              "625",
              "10 000"
            ],
            [
              "5",
              "32",
              "243",
              "3125",
              "100 000"
            ],
            [
              "6",
              "64",
              "729",
              "15 625",
              "1 000 000"
            ],
            [
              "7",
              "128",
              "–",
              "–",
              "–"
            ],
            [
              "8",
              "256",
              "–",
              "–",
              "–"
            ],
            [
              "9",
              "512",
              "–",
              "–",
              "–"
            ],
            [
              "10",
              "1024",
              "–",
              "–",
              "–"
            ]
          ],
          "caption": "Jede Zeile gehört zum Exponenten $n$. Die Potenzen von 2 reichen bis $2^{10}=1024$."
        },
        {
          "t": "fig",
          "id": "powerBars",
          "args": {
            "base": 2,
            "upTo": 6
          },
          "caption": "Jeder Balken ist doppelt so lang wie der davor: Potenzen wachsen immer schneller ($2^6=64$)."
        },
        {
          "t": "h",
          "text": "Die Potenzgesetze"
        },
        {
          "t": "table",
          "head": [
            "Gesetz",
            "Beispiel",
            "In Worten"
          ],
          "rows": [
            [
              "$a^m\\cdot a^n=a^{m+n}$",
              "$2^3\\cdot 2^4=2^7=128$",
              "Gleiche Basis beim Malnehmen: Exponenten addieren."
            ],
            [
              "$\\dfrac{a^m}{a^n}=a^{m-n}$",
              "$\\dfrac{5^6}{5^4}=5^2=25$",
              "Gleiche Basis beim Teilen: Exponenten subtrahieren."
            ],
            [
              "$(a^m)^n=a^{m\\cdot n}$",
              "$(3^2)^3=3^6=729$",
              "Potenz einer Potenz: Exponenten multiplizieren."
            ],
            [
              "$a^n\\cdot b^n=(a\\cdot b)^n$",
              "$2^3\\cdot 5^3=10^3=1000$",
              "Gleicher Exponent: Basen zusammenfassen."
            ],
            [
              "$a^0=1$",
              "$7^0=1$",
              "Jede Zahl außer 0 hoch 0 ist 1."
            ],
            [
              "$a^{-n}=\\dfrac{1}{a^n}$",
              "$2^{-3}=\\dfrac{1}{8}$",
              "Ein negativer Exponent bedeutet: Kehrwert."
            ],
            [
              "$a^{\\frac{1}{n}}=\\sqrt[n]{a}$",
              "$25^{\\frac12}=\\sqrt{25}=5$",
              "Ein Bruch im Exponenten (Nenner 2: Quadratwurzel) ist eine Wurzel."
            ],
            [
              "$a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m$",
              "$8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4$",
              "Erst die Wurzel ziehen (Nenner), dann potenzieren (Zähler)."
            ]
          ],
          "caption": "Dabei ist $a\\neq 0$ und $b\\neq 0$, wo durch sie geteilt wird. Bei Wurzeln muss $a\\ge 0$ sein."
        },
        {
          "t": "h",
          "text": "Wurzelregeln"
        },
        {
          "t": "table",
          "head": [
            "Regel",
            "Beispiel",
            "In Worten"
          ],
          "rows": [
            [
              "$\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{a\\cdot b}$",
              "$\\sqrt{2}\\cdot\\sqrt{8}=\\sqrt{16}=4$",
              "Wurzeln mit dem gleichen Wurzelexponenten darf man unter einer Wurzel zusammenfassen."
            ],
            [
              "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}$",
              "$\\dfrac{\\sqrt{18}}{\\sqrt{2}}=\\sqrt{9}=3$",
              "Das gilt auch beim Teilen (mit $b>0$)."
            ],
            [
              "$(\\sqrt{a})^2=a$",
              "$(\\sqrt{7})^2=7$",
              "Quadrieren hebt die Wurzel auf (mit $a\\ge 0$)."
            ],
            [
              "$\\sqrt{a^2}=|a|$",
              "$\\sqrt{(-5)^2}=\\sqrt{25}=5$",
              "Das Ergebnis ist nie negativ. Für $a\\ge 0$ ist es einfach $a$."
            ],
            [
              "$\\sqrt[n]{a}=a^{\\frac1n}$",
              "$\\sqrt[3]{27}=3$",
              "Die $n$-te Wurzel fragt: Welche Zahl hoch $n$ ergibt $a$?"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Wurzeln vereinfachen und zusammenfassen"
        },
        {
          "t": "steps",
          "items": [
            "Zerlege den Radikanden so, dass ein Faktor eine Quadratzahl ist (am besten die größte).",
            "Ziehe aus dieser Quadratzahl die Wurzel und schreibe sie vor die Wurzel.",
            "Gleichartige Wurzeln (gleicher Radikand) darfst du addieren, wie $3x+5x=8x$."
          ]
        },
        {
          "t": "math",
          "tex": "\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}\\qquad \\sqrt{18}+\\sqrt{8}=3\\sqrt{2}+2\\sqrt{2}=5\\sqrt{2}"
        },
        {
          "t": "h",
          "text": "Den Nenner rational machen"
        },
        {
          "t": "p",
          "text": "Steht im Nenner eine Wurzel, erweitere den Bruch so, dass sie verschwindet. Bei einer einzelnen Wurzel erweiterst du mit ihr selbst, bei $3+\\sqrt{2}$ mit $3-\\sqrt{2}$ (dritte binomische Formel)."
        },
        {
          "t": "math",
          "tex": "\\frac{6}{\\sqrt{3}}=\\frac{6\\sqrt{3}}{\\sqrt{3}\\cdot\\sqrt{3}}=\\frac{6\\sqrt{3}}{3}=2\\sqrt{3}\\qquad \\frac{1}{3+\\sqrt{2}}=\\frac{3-\\sqrt{2}}{(3+\\sqrt{2})(3-\\sqrt{2})}=\\frac{3-\\sqrt{2}}{9-2}=\\frac{3-\\sqrt{2}}{7}"
        },
        {
          "t": "h",
          "text": "Logarithmen"
        },
        {
          "t": "p",
          "text": "Der **Logarithmus** fragt nach dem Exponenten: $\\log_b a$ ist die Zahl, mit der du $b$ potenzieren musst, um $a$ zu bekommen."
        },
        {
          "t": "math",
          "tex": "\\log_b a = x \\iff b^x = a \\qquad (b>0,\\ b\\neq 1,\\ a>0)"
        },
        {
          "t": "p",
          "text": "Beispiel: $\\log_2 8 = 3$, denn $2^3 = 8$. Immer gilt $\\log_b b = 1$ und $\\log_b 1 = 0$."
        },
        {
          "t": "table",
          "head": [
            "Gesetz",
            "Beispiel",
            "In Worten"
          ],
          "rows": [
            [
              "$\\log_b(x\\cdot y)=\\log_b x+\\log_b y$",
              "$\\log_2 4+\\log_2 8=2+3=5=\\log_2 32$",
              "Produkt wird zur Summe."
            ],
            [
              "$\\log_b\\dfrac{x}{y}=\\log_b x-\\log_b y$",
              "$\\log_3 81-\\log_3 3=4-1=3=\\log_3 27$",
              "Quotient wird zur Differenz."
            ],
            [
              "$\\log_b(x^k)=k\\cdot\\log_b x$",
              "$\\log_2(4^3)=3\\cdot 2=6$",
              "Der Exponent rutscht nach vorn."
            ]
          ],
          "caption": "Dabei müssen $x$ und $y$ größer als 0 sein."
        },
        {
          "t": "h",
          "text": "Häufige Logarithmen"
        },
        {
          "t": "table",
          "head": [
            "$k$",
            "$2^k$",
            "$3^k$",
            "$10^k$"
          ],
          "rows": [
            [
              "0",
              "1",
              "1",
              "1"
            ],
            [
              "1",
              "2",
              "3",
              "10"
            ],
            [
              "2",
              "4",
              "9",
              "100"
            ],
            [
              "3",
              "8",
              "27",
              "1000"
            ],
            [
              "4",
              "16",
              "81",
              "10 000"
            ],
            [
              "5",
              "32",
              "243",
              "100 000"
            ],
            [
              "6",
              "64",
              "729",
              "1 000 000"
            ]
          ],
          "caption": "Lies von links nach rechts: $\\log_2 64=6$, $\\log_3 81$ steht in der Zeile $k=4$ ($3^4=81$) und gleich 4, $\\log_{10} 1000=3$."
        },
        {
          "t": "fig",
          "id": "expLog",
          "args": {
            "base": 2
          },
          "caption": "Die Kurven von $2^x$ und $\\log_2 x$ sind Spiegelbilder an der gestrichelten Linie $y=x$: Logarithmus und Potenz sind Umkehrungen."
        },
        {
          "t": "list",
          "items": [
            "Die Zahl in der Tabelle ist das Argument, die Zeile $k$ ist der Logarithmus: $\\log_b(b^k)=k$.",
            "Auch kleine Zahlen gehen: $\\log_2\\frac12=-1$, $\\log_{10}0{,}01=-2$.",
            "$\\lg$ bedeutet $\\log_{10}$, $\\ln$ bedeutet den Logarithmus zur Basis $e\\approx 2{,}718$."
          ]
        },
        {
          "t": "h",
          "text": "Das geht nicht"
        },
        {
          "t": "pitfalls",
          "items": [
            "$(a+b)^2 \\neq a^2+b^2$. Mit $a=3$, $b=4$: $(3+4)^2=49$, aber $3^2+4^2=25$. Richtig ist $(a+b)^2=a^2+2ab+b^2$.",
            "$\\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$. $\\sqrt{9+16}=\\sqrt{25}=5$, aber $\\sqrt9+\\sqrt{16}=7$.",
            "$\\log_b(x+y) \\neq \\log_b x+\\log_b y$. $\\log_2(4+4)=\\log_2 8=3$, aber $\\log_2 4+\\log_2 4=4$. Die Summe der Logarithmen gehört zum **Produkt**: $\\log_2 4+\\log_2 4=\\log_2 16$.",
            "$a^m+a^n \\neq a^{m+n}$. $2^2+2^3=12$, aber $2^5=32$. Die Regel gilt nur beim **Malnehmen**.",
            "$(a^m)^n \\neq a^{m+n}$. Hier wird **multipliziert**: $(2^3)^4=2^{12}$, nicht $2^7$. Und $a^m\\cdot a^n=a^{m+n}$ heißt nicht $a^{m\\cdot n}$: $2^3\\cdot 2^4=2^7$, nicht $2^{12}$.",
            "Verschiedene Basen **und** verschiedene Exponenten lassen sich nicht zusammenfassen: $2^3\\cdot 3^2=72$, nicht $6^5=7776$.",
            "$-3^2 \\neq (-3)^2$. Ohne Klammer gilt die Potenz zuerst: $-3^2=-9$, aber $(-3)^2=9$.",
            "$a^{-n} \\neq -a^n$. $2^{-3}=\\frac18$, nicht $-8$."
          ]
        },
        {
          "t": "try",
          "items": [
            "$2^5\\cdot 2^3 = 2^?$ Und welche Zahl ist das?",
            "$\\sqrt{48}$ vereinfachen",
            "$\\log_3 81-\\log_3 9$"
          ],
          "solution": "$2^8=256$ · $4\\sqrt{3}$ · 2"
        }
      ],
      "en": [
        {
          "t": "lead",
          "text": "Powers, roots and logarithms follow a few rules. Here they all are on one page, with examples and the list of what is **not** allowed."
        },
        {
          "t": "h",
          "text": "Powers of 2, 3, 5 and 10"
        },
        {
          "t": "table",
          "head": [
            "$n$",
            "$2^n$",
            "$3^n$",
            "$5^n$",
            "$10^n$"
          ],
          "rows": [
            [
              "0",
              "1",
              "1",
              "1",
              "1"
            ],
            [
              "1",
              "2",
              "3",
              "5",
              "10"
            ],
            [
              "2",
              "4",
              "9",
              "25",
              "100"
            ],
            [
              "3",
              "8",
              "27",
              "125",
              "1000"
            ],
            [
              "4",
              "16",
              "81",
              "625",
              "10,000"
            ],
            [
              "5",
              "32",
              "243",
              "3125",
              "100,000"
            ],
            [
              "6",
              "64",
              "729",
              "15,625",
              "1,000,000"
            ],
            [
              "7",
              "128",
              "–",
              "–",
              "–"
            ],
            [
              "8",
              "256",
              "–",
              "–",
              "–"
            ],
            [
              "9",
              "512",
              "–",
              "–",
              "–"
            ],
            [
              "10",
              "1024",
              "–",
              "–",
              "–"
            ]
          ],
          "caption": "Each row belongs to the exponent $n$. The powers of 2 go up to $2^{10}=1024$."
        },
        {
          "t": "fig",
          "id": "powerBars",
          "args": {
            "base": 2,
            "upTo": 6
          },
          "caption": "Each bar is twice as long as the one before: powers grow faster and faster ($2^6=64$)."
        },
        {
          "t": "h",
          "text": "The laws of exponents"
        },
        {
          "t": "table",
          "head": [
            "Law",
            "Example",
            "In words"
          ],
          "rows": [
            [
              "$a^m\\cdot a^n=a^{m+n}$",
              "$2^3\\cdot 2^4=2^7=128$",
              "Same base, multiplying: add the exponents."
            ],
            [
              "$\\dfrac{a^m}{a^n}=a^{m-n}$",
              "$\\dfrac{5^6}{5^4}=5^2=25$",
              "Same base, dividing: subtract the exponents."
            ],
            [
              "$(a^m)^n=a^{m\\cdot n}$",
              "$(3^2)^3=3^6=729$",
              "Power of a power: multiply the exponents."
            ],
            [
              "$a^n\\cdot b^n=(a\\cdot b)^n$",
              "$2^3\\cdot 5^3=10^3=1000$",
              "Same exponent: combine the bases."
            ],
            [
              "$a^0=1$",
              "$7^0=1$",
              "Any number except 0 to the power 0 is 1."
            ],
            [
              "$a^{-n}=\\dfrac{1}{a^n}$",
              "$2^{-3}=\\dfrac{1}{8}$",
              "A negative exponent means: reciprocal."
            ],
            [
              "$a^{\\frac{1}{n}}=\\sqrt[n]{a}$",
              "$25^{\\frac12}=\\sqrt{25}=5$",
              "A fraction in the exponent (denominator 2: square root) is a root."
            ],
            [
              "$a^{\\frac{m}{n}}=\\left(\\sqrt[n]{a}\\right)^m$",
              "$8^{\\frac23}=\\left(\\sqrt[3]{8}\\right)^2=2^2=4$",
              "Take the root first (denominator), then the power (numerator)."
            ]
          ],
          "caption": "Here $a\\neq 0$ and $b\\neq 0$ wherever we divide by them. For roots, $a\\ge 0$."
        },
        {
          "t": "h",
          "text": "Rules for roots"
        },
        {
          "t": "table",
          "head": [
            "Rule",
            "Example",
            "In words"
          ],
          "rows": [
            [
              "$\\sqrt{a}\\cdot\\sqrt{b}=\\sqrt{a\\cdot b}$",
              "$\\sqrt{2}\\cdot\\sqrt{8}=\\sqrt{16}=4$",
              "Roots of the same degree can be combined under one root."
            ],
            [
              "$\\dfrac{\\sqrt{a}}{\\sqrt{b}}=\\sqrt{\\dfrac{a}{b}}$",
              "$\\dfrac{\\sqrt{18}}{\\sqrt{2}}=\\sqrt{9}=3$",
              "The same works for division (with $b>0$)."
            ],
            [
              "$(\\sqrt{a})^2=a$",
              "$(\\sqrt{7})^2=7$",
              "Squaring cancels the root (with $a\\ge 0$)."
            ],
            [
              "$\\sqrt{a^2}=|a|$",
              "$\\sqrt{(-5)^2}=\\sqrt{25}=5$",
              "The result is never negative. For $a\\ge 0$ it is simply $a$."
            ],
            [
              "$\\sqrt[n]{a}=a^{\\frac1n}$",
              "$\\sqrt[3]{27}=3$",
              "The $n$-th root asks: which number to the power $n$ gives $a$?"
            ]
          ]
        },
        {
          "t": "h",
          "text": "Simplifying and combining radicals"
        },
        {
          "t": "steps",
          "items": [
            "Split the radicand so that one factor is a square number (the largest one is best).",
            "Take the root of that square and write it in front of the radical sign.",
            "Like radicals (same radicand) can be added, just like $3x+5x=8x$."
          ]
        },
        {
          "t": "math",
          "tex": "\\sqrt{72}=\\sqrt{36\\cdot 2}=6\\sqrt{2}\\qquad \\sqrt{18}+\\sqrt{8}=3\\sqrt{2}+2\\sqrt{2}=5\\sqrt{2}"
        },
        {
          "t": "h",
          "text": "Rationalising the denominator"
        },
        {
          "t": "p",
          "text": "If there is a root in the denominator, multiply top and bottom so that it disappears. For a single root, multiply by the root itself; for $3+\\sqrt{2}$, multiply by $3-\\sqrt{2}$ (difference of squares)."
        },
        {
          "t": "math",
          "tex": "\\frac{6}{\\sqrt{3}}=\\frac{6\\sqrt{3}}{\\sqrt{3}\\cdot\\sqrt{3}}=\\frac{6\\sqrt{3}}{3}=2\\sqrt{3}\\qquad \\frac{1}{3+\\sqrt{2}}=\\frac{3-\\sqrt{2}}{(3+\\sqrt{2})(3-\\sqrt{2})}=\\frac{3-\\sqrt{2}}{9-2}=\\frac{3-\\sqrt{2}}{7}"
        },
        {
          "t": "h",
          "text": "Logarithms"
        },
        {
          "t": "p",
          "text": "The **logarithm** asks for the exponent: $\\log_b a$ is the power to which you raise $b$ to get $a$."
        },
        {
          "t": "math",
          "tex": "\\log_b a = x \\iff b^x = a \\qquad (b>0,\\ b\\neq 1,\\ a>0)"
        },
        {
          "t": "p",
          "text": "Example: $\\log_2 8 = 3$, because $2^3 = 8$. Always $\\log_b b = 1$ and $\\log_b 1 = 0$."
        },
        {
          "t": "table",
          "head": [
            "Law",
            "Example",
            "In words"
          ],
          "rows": [
            [
              "$\\log_b(x\\cdot y)=\\log_b x+\\log_b y$",
              "$\\log_2 4+\\log_2 8=2+3=5=\\log_2 32$",
              "A product becomes a sum."
            ],
            [
              "$\\log_b\\dfrac{x}{y}=\\log_b x-\\log_b y$",
              "$\\log_3 81-\\log_3 3=4-1=3=\\log_3 27$",
              "A quotient becomes a difference."
            ],
            [
              "$\\log_b(x^k)=k\\cdot\\log_b x$",
              "$\\log_2(4^3)=3\\cdot 2=6$",
              "The exponent moves to the front."
            ]
          ],
          "caption": "Here $x$ and $y$ must be greater than 0."
        },
        {
          "t": "h",
          "text": "Common logarithms"
        },
        {
          "t": "table",
          "head": [
            "$k$",
            "$2^k$",
            "$3^k$",
            "$10^k$"
          ],
          "rows": [
            [
              "0",
              "1",
              "1",
              "1"
            ],
            [
              "1",
              "2",
              "3",
              "10"
            ],
            [
              "2",
              "4",
              "9",
              "100"
            ],
            [
              "3",
              "8",
              "27",
              "1000"
            ],
            [
              "4",
              "16",
              "81",
              "10,000"
            ],
            [
              "5",
              "32",
              "243",
              "100,000"
            ],
            [
              "6",
              "64",
              "729",
              "1,000,000"
            ]
          ],
          "caption": "Read it from the left: $\\log_2 64=6$, $\\log_3 81$ is in row $k=4$ ($3^4=81$) and equals 4, $\\log_{10} 1000=3$."
        },
        {
          "t": "fig",
          "id": "expLog",
          "args": {
            "base": 2
          },
          "caption": "The curves of $2^x$ and $\\log_2 x$ are mirror images in the dashed line $y=x$: logarithm and power undo each other."
        },
        {
          "t": "list",
          "items": [
            "The number in the table is the argument, the row $k$ is the logarithm: $\\log_b(b^k)=k$.",
            "Small numbers work too: $\\log_2\\frac12=-1$, $\\log_{10}0.01=-2$.",
            "$\\lg$ means $\\log_{10}$, $\\ln$ means the logarithm to base $e\\approx 2.718$."
          ]
        },
        {
          "t": "h",
          "text": "What does not work"
        },
        {
          "t": "pitfalls",
          "items": [
            "$(a+b)^2 \\neq a^2+b^2$. With $a=3$, $b=4$: $(3+4)^2=49$, but $3^2+4^2=25$. The correct rule is $(a+b)^2=a^2+2ab+b^2$.",
            "$\\sqrt{a+b} \\neq \\sqrt{a}+\\sqrt{b}$. $\\sqrt{9+16}=\\sqrt{25}=5$, but $\\sqrt9+\\sqrt{16}=7$.",
            "$\\log_b(x+y) \\neq \\log_b x+\\log_b y$. $\\log_2(4+4)=\\log_2 8=3$, but $\\log_2 4+\\log_2 4=4$. A sum of logarithms belongs to a **product**: $\\log_2 4+\\log_2 4=\\log_2 16$.",
            "$a^m+a^n \\neq a^{m+n}$. $2^2+2^3=12$, but $2^5=32$. The rule only works for **multiplying**.",
            "$(a^m)^n \\neq a^{m+n}$. Here you **multiply**: $(2^3)^4=2^{12}$, not $2^7$. And $a^m\\cdot a^n=a^{m+n}$ does not mean $a^{m\\cdot n}$: $2^3\\cdot 2^4=2^7$, not $2^{12}$.",
            "Different bases **and** different exponents cannot be combined: $2^3\\cdot 3^2=72$, not $6^5=7776$.",
            "$-3^2 \\neq (-3)^2$. Without parentheses the power comes first: $-3^2=-9$, but $(-3)^2=9$.",
            "$a^{-n} \\neq -a^n$. $2^{-3}=\\frac18$, not $-8$."
          ]
        },
        {
          "t": "try",
          "items": [
            "$2^5\\cdot 2^3 = 2^?$ And which number is that?",
            "Simplify $\\sqrt{48}$",
            "$\\log_3 81-\\log_3 9$"
          ],
          "solution": "$2^8=256$ · $4\\sqrt{3}$ · 2"
        }
      ]
    }
  },
  {
    "id": "c0-spickzettel-trigonometrie",
    "keywords": {
      "de": [
        "winkel",
        "winkelarten",
        "winkelsumme",
        "dreieck",
        "außenwinkel",
        "pythagoras",
        "sinus",
        "kosinus",
        "tangens",
        "exakte werte",
        "bogenmaß",
        "radiant",
        "quadranten",
        "einheitskreis",
        "referenzwinkel",
        "spickzettel"
      ],
      "en": [
        "angles",
        "angle sum",
        "triangle",
        "exterior angle",
        "pythagoras",
        "sine",
        "cosine",
        "tangent",
        "soh cah toa",
        "exact values",
        "radians",
        "quadrants",
        "unit circle",
        "reference angle",
        "cheat sheet"
      ]
    },
    "related": [
      "c3-ergaenzung-nebenwinkel",
      "c3-dreieckswinkel",
      "c3-rechtwinkliges-dreieck",
      "c3-sin-cos-tan",
      "c3-spezielle-winkel",
      "c3-bogenmass",
      "c3-einheitskreis"
    ],
    "body": {
      "de": [
        {
          "t": "lead",
          "text": "Winkelnamen, Winkelsummen, Pythagoras, Sinus, Kosinus und Tangens, die exakten Werte, das Bogenmaß und die Vorzeichen in den vier Quadranten: das Wichtigste auf einer Seite."
        },
        {
          "t": "h",
          "text": "Winkel benennen"
        },
        {
          "t": "table",
          "head": [
            "Name",
            "Größe"
          ],
          "rows": [
            [
              "spitzer Winkel",
              "zwischen 0° und 90°"
            ],
            [
              "rechter Winkel",
              "genau 90°"
            ],
            [
              "stumpfer Winkel",
              "zwischen 90° und 180°"
            ],
            [
              "gestreckter Winkel",
              "genau 180°"
            ],
            [
              "überstumpfer Winkel",
              "zwischen 180° und 360°"
            ],
            [
              "Vollwinkel",
              "genau 360°"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Ergänzungswinkel** zu $\\alpha$ (ergänzt zum rechten Winkel): $90^\\circ-\\alpha$. Zu $35^\\circ$ gehört $55^\\circ$.",
            "**Nebenwinkel** von $\\alpha$ (ergänzt zur Geraden): $180^\\circ-\\alpha$. Zu $35^\\circ$ gehört $145^\\circ$.",
            "**Scheitelwinkel** (zwei sich kreuzende Geraden, gegenüberliegende Winkel) sind gleich groß."
          ]
        },
        {
          "t": "h",
          "text": "Winkel im Dreieck"
        },
        {
          "t": "list",
          "items": [
            "Winkelsumme im Dreieck: $\\alpha+\\beta+\\gamma=180^\\circ$.",
            "**Außenwinkel** = Summe der beiden Innenwinkel, die nicht an ihm anliegen. Beim Winkel von $70^\\circ$ ist der Außenwinkel $180^\\circ-70^\\circ=110^\\circ=50^\\circ+60^\\circ$.",
            "Im gleichschenkligen Dreieck sind die beiden Basiswinkel gleich groß. Im gleichseitigen Dreieck ist jeder Winkel $60^\\circ$.",
            "Im rechtwinkligen Dreieck ergeben die beiden spitzen Winkel zusammen $90^\\circ$."
          ]
        },
        {
          "t": "h",
          "text": "Seitennamen und Pythagoras"
        },
        {
          "t": "fig",
          "id": "rightTriangle",
          "args": {
            "opposite": "a",
            "adjacent": "b",
            "hypotenuse": "c",
            "angleText": "α"
          },
          "caption": "Die **Hypotenuse** $c$ liegt dem rechten Winkel gegenüber und ist die längste Seite. Vom Winkel $\\alpha$ aus gesehen ist $a$ die **Gegenkathete** und $b$ die **Ankathete**."
        },
        {
          "t": "math",
          "tex": "a^2+b^2=c^2"
        },
        {
          "t": "fig",
          "id": "pythagoras",
          "args": {
            "a": 3,
            "b": 4,
            "areas": true
          },
          "caption": "Die Quadrate über den Katheten haben die Flächen 9 und 16, das Quadrat über der Hypotenuse 25: $9+16=25$."
        },
        {
          "t": "p",
          "text": "Gilt nur im rechtwinkligen Dreieck. Bekannte Zahlentripel $(a,b,c)$: $(3,4,5)$, $(6,8,10)$, $(5,12,13)$, $(8,15,17)$."
        },
        {
          "t": "h",
          "text": "Sinus, Kosinus, Tangens"
        },
        {
          "t": "math",
          "tex": "\\sin\\alpha=\\frac{a}{c}\\qquad \\cos\\alpha=\\frac{b}{c}\\qquad \\tan\\alpha=\\frac{a}{b}=\\frac{\\sin\\alpha}{\\cos\\alpha}"
        },
        {
          "t": "p",
          "text": "Mit den Seitennamen von oben: Sinus = Gegenkathete durch Hypotenuse, Kosinus = Ankathete durch Hypotenuse, Tangens = Gegenkathete durch Ankathete. Außerdem gilt immer $\\sin^2\\alpha+\\cos^2\\alpha=1$."
        },
        {
          "t": "h",
          "text": "Exakte Werte"
        },
        {
          "t": "table",
          "head": [
            "$\\alpha$",
            "$\\sin\\alpha$",
            "$\\cos\\alpha$",
            "$\\tan\\alpha$"
          ],
          "rows": [
            [
              "0°",
              "0",
              "1",
              "0"
            ],
            [
              "30°",
              "$\\frac12$",
              "$\\frac{\\sqrt3}{2}$",
              "$\\frac{\\sqrt3}{3}$"
            ],
            [
              "45°",
              "$\\frac{\\sqrt2}{2}$",
              "$\\frac{\\sqrt2}{2}$",
              "1"
            ],
            [
              "60°",
              "$\\frac{\\sqrt3}{2}$",
              "$\\frac12$",
              "$\\sqrt3$"
            ],
            [
              "90°",
              "1",
              "0",
              "nicht definiert"
            ]
          ],
          "caption": "Beim Tangens für $30^\\circ$ gilt auch $\\frac{\\sqrt3}{3}=\\frac{1}{\\sqrt3}$."
        },
        {
          "t": "fig",
          "id": "specialTriangle",
          "args": {
            "kind": 45
          },
          "caption": "Das halbe Quadrat mit Seite 1 hat die Diagonale $\\sqrt2$: daraus folgen die Werte für $45^\\circ$ ($\\sin 45^\\circ=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$)."
        },
        {
          "t": "fig",
          "id": "specialTriangle",
          "args": {
            "kind": 30
          },
          "caption": "Das halbe gleichseitige Dreieck mit Seite 2 hat die Seiten 1, $\\sqrt3$ und 2: daraus folgen die Werte für $30^\\circ$ und $60^\\circ$."
        },
        {
          "t": "p",
          "text": "**Merkhilfe für den Sinus:** Für $0^\\circ$, $30^\\circ$, $45^\\circ$, $60^\\circ$, $90^\\circ$ ist er $\\frac{\\sqrt0}{2}$, $\\frac{\\sqrt1}{2}$, $\\frac{\\sqrt2}{2}$, $\\frac{\\sqrt3}{2}$, $\\frac{\\sqrt4}{2}$. Der Kosinus hat dieselben Zahlen in umgekehrter Reihenfolge."
        },
        {
          "t": "h",
          "text": "Gradmaß und Bogenmaß"
        },
        {
          "t": "table",
          "head": [
            "Grad",
            "Bogenmaß"
          ],
          "rows": [
            [
              "0°",
              "0"
            ],
            [
              "30°",
              "$\\frac{\\pi}{6}$"
            ],
            [
              "45°",
              "$\\frac{\\pi}{4}$"
            ],
            [
              "60°",
              "$\\frac{\\pi}{3}$"
            ],
            [
              "90°",
              "$\\frac{\\pi}{2}$"
            ],
            [
              "120°",
              "$\\frac{2\\pi}{3}$"
            ],
            [
              "135°",
              "$\\frac{3\\pi}{4}$"
            ],
            [
              "150°",
              "$\\frac{5\\pi}{6}$"
            ],
            [
              "180°",
              "$\\pi$"
            ],
            [
              "270°",
              "$\\frac{3\\pi}{2}$"
            ],
            [
              "360°",
              "$2\\pi$"
            ]
          ],
          "caption": "Umrechnen: Bogenmaß $=$ Grad $\\cdot\\frac{\\pi}{180}$. Ein Radiant ist etwa $57{,}3^\\circ$."
        },
        {
          "t": "h",
          "text": "Vorzeichen in den Quadranten"
        },
        {
          "t": "table",
          "head": [
            "Quadrant",
            "Winkel",
            "$\\sin$",
            "$\\cos$",
            "$\\tan$"
          ],
          "rows": [
            [
              "I",
              "von 0° bis 90°",
              "+",
              "+",
              "+"
            ],
            [
              "II",
              "von 90° bis 180°",
              "+",
              "−",
              "−"
            ],
            [
              "III",
              "von 180° bis 270°",
              "−",
              "−",
              "+"
            ],
            [
              "IV",
              "von 270° bis 360°",
              "−",
              "+",
              "−"
            ]
          ],
          "caption": "Auf dem Einheitskreis ist $\\cos$ die x-Koordinate und $\\sin$ die y-Koordinate des Punktes."
        },
        {
          "t": "fig",
          "id": "unitCircle",
          "args": {
            "deg": 150,
            "cosText": "−√3/2",
            "sinText": "1/2",
            "quadrants": true,
            "ref": true
          },
          "caption": "Der Punkt für $150^\\circ$ liegt im II. Quadranten, der Referenzwinkel (grün) ist $30^\\circ$: der Kosinus ist negativ, der Sinus positiv."
        },
        {
          "t": "h",
          "text": "Der Referenzwinkel"
        },
        {
          "t": "p",
          "text": "Der **Referenzwinkel** ist der spitze Winkel zwischen dem Strahl und der x-Achse: im II. Quadranten $180^\\circ-\\alpha$, im III. $\\alpha-180^\\circ$, im IV. $360^\\circ-\\alpha$. Der Wert von $\\sin$, $\\cos$ oder $\\tan$ ist der des Referenzwinkels, das Vorzeichen kommt vom Quadranten."
        },
        {
          "t": "list",
          "items": [
            "$\\sin 150^\\circ$: Referenzwinkel $30^\\circ$, II. Quadrant, Sinus positiv, also $\\frac12$.",
            "$\\cos 120^\\circ$: Referenzwinkel $60^\\circ$, II. Quadrant, Kosinus negativ, also $-\\frac12$.",
            "$\\tan 225^\\circ$: Referenzwinkel $45^\\circ$, III. Quadrant, Tangens positiv, also $1$.",
            "$\\cos 330^\\circ$: Referenzwinkel $30^\\circ$, IV. Quadrant, Kosinus positiv, also $\\frac{\\sqrt3}{2}$."
          ]
        },
        {
          "t": "try",
          "items": [
            "Ein Dreieck hat die Winkel $48^\\circ$ und $67^\\circ$. Wie groß ist der dritte Winkel?",
            "$\\cos 120^\\circ$ (exakt)",
            "$135^\\circ$ im Bogenmaß"
          ],
          "solution": "$65^\\circ$ · $-\\frac12$ · $\\frac{3\\pi}{4}$"
        }
      ],
      "en": [
        {
          "t": "lead",
          "text": "Angle names, angle sums, Pythagoras, sine, cosine and tangent, the exact values, radians and the signs in the four quadrants: the essentials on one page."
        },
        {
          "t": "h",
          "text": "Naming angles"
        },
        {
          "t": "table",
          "head": [
            "Name",
            "Size"
          ],
          "rows": [
            [
              "acute angle",
              "between 0° and 90°"
            ],
            [
              "right angle",
              "exactly 90°"
            ],
            [
              "obtuse angle",
              "between 90° and 180°"
            ],
            [
              "straight angle",
              "exactly 180°"
            ],
            [
              "reflex angle",
              "between 180° and 360°"
            ],
            [
              "full angle",
              "exactly 360°"
            ]
          ]
        },
        {
          "t": "list",
          "items": [
            "**Complementary angle** to $\\alpha$ (completes a right angle): $90^\\circ-\\alpha$. The partner of $35^\\circ$ is $55^\\circ$.",
            "**Supplementary angle** of $\\alpha$ (completes a straight line): $180^\\circ-\\alpha$. The partner of $35^\\circ$ is $145^\\circ$.",
            "**Vertical angles** (opposite angles where two lines cross) are equal."
          ]
        },
        {
          "t": "h",
          "text": "Angles in a triangle"
        },
        {
          "t": "list",
          "items": [
            "Angle sum in a triangle: $\\alpha+\\beta+\\gamma=180^\\circ$.",
            "**Exterior angle** = sum of the two interior angles that are not next to it. At the angle of $70^\\circ$ the exterior angle is $180^\\circ-70^\\circ=110^\\circ=50^\\circ+60^\\circ$.",
            "In an isosceles triangle the two base angles are equal. In an equilateral triangle every angle is $60^\\circ$.",
            "In a right triangle the two acute angles add up to $90^\\circ$."
          ]
        },
        {
          "t": "h",
          "text": "Side names and Pythagoras"
        },
        {
          "t": "fig",
          "id": "rightTriangle",
          "args": {
            "opposite": "a",
            "adjacent": "b",
            "hypotenuse": "c",
            "angleText": "α"
          },
          "caption": "The **hypotenuse** $c$ is opposite the right angle and is the longest side. Seen from the angle $\\alpha$, $a$ is the **opposite** side and $b$ the **adjacent** side."
        },
        {
          "t": "math",
          "tex": "a^2+b^2=c^2"
        },
        {
          "t": "fig",
          "id": "pythagoras",
          "args": {
            "a": 3,
            "b": 4,
            "areas": true
          },
          "caption": "The squares on the legs have areas 9 and 16, the square on the hypotenuse 25: $9+16=25$."
        },
        {
          "t": "p",
          "text": "Only for right triangles. Well-known triples $(a,b,c)$: $(3,4,5)$, $(6,8,10)$, $(5,12,13)$, $(8,15,17)$."
        },
        {
          "t": "h",
          "text": "Sine, cosine, tangent"
        },
        {
          "t": "math",
          "tex": "\\sin\\alpha=\\frac{a}{c}\\qquad \\cos\\alpha=\\frac{b}{c}\\qquad \\tan\\alpha=\\frac{a}{b}=\\frac{\\sin\\alpha}{\\cos\\alpha}"
        },
        {
          "t": "p",
          "text": "With the side names above: sine = opposite over hypotenuse, cosine = adjacent over hypotenuse, tangent = opposite over adjacent (SOH-CAH-TOA). Also, always $\\sin^2\\alpha+\\cos^2\\alpha=1$."
        },
        {
          "t": "h",
          "text": "Exact values"
        },
        {
          "t": "table",
          "head": [
            "$\\alpha$",
            "$\\sin\\alpha$",
            "$\\cos\\alpha$",
            "$\\tan\\alpha$"
          ],
          "rows": [
            [
              "0°",
              "0",
              "1",
              "0"
            ],
            [
              "30°",
              "$\\frac12$",
              "$\\frac{\\sqrt3}{2}$",
              "$\\frac{\\sqrt3}{3}$"
            ],
            [
              "45°",
              "$\\frac{\\sqrt2}{2}$",
              "$\\frac{\\sqrt2}{2}$",
              "1"
            ],
            [
              "60°",
              "$\\frac{\\sqrt3}{2}$",
              "$\\frac12$",
              "$\\sqrt3$"
            ],
            [
              "90°",
              "1",
              "0",
              "undefined"
            ]
          ],
          "caption": "For the tangent of $30^\\circ$, $\\frac{\\sqrt3}{3}=\\frac{1}{\\sqrt3}$ as well."
        },
        {
          "t": "fig",
          "id": "specialTriangle",
          "args": {
            "kind": 45
          },
          "caption": "Half a square of side 1 has the diagonal $\\sqrt2$: this gives the values for $45^\\circ$ ($\\sin 45^\\circ=\\frac{1}{\\sqrt2}=\\frac{\\sqrt2}{2}$)."
        },
        {
          "t": "fig",
          "id": "specialTriangle",
          "args": {
            "kind": 30
          },
          "caption": "Half an equilateral triangle of side 2 has sides 1, $\\sqrt3$ and 2: this gives the values for $30^\\circ$ and $60^\\circ$."
        },
        {
          "t": "p",
          "text": "**Memory aid for the sine:** for $0^\\circ$, $30^\\circ$, $45^\\circ$, $60^\\circ$, $90^\\circ$ it is $\\frac{\\sqrt0}{2}$, $\\frac{\\sqrt1}{2}$, $\\frac{\\sqrt2}{2}$, $\\frac{\\sqrt3}{2}$, $\\frac{\\sqrt4}{2}$. The cosine has the same numbers in reverse order."
        },
        {
          "t": "h",
          "text": "Degrees and radians"
        },
        {
          "t": "table",
          "head": [
            "Degrees",
            "Radians"
          ],
          "rows": [
            [
              "0°",
              "0"
            ],
            [
              "30°",
              "$\\frac{\\pi}{6}$"
            ],
            [
              "45°",
              "$\\frac{\\pi}{4}$"
            ],
            [
              "60°",
              "$\\frac{\\pi}{3}$"
            ],
            [
              "90°",
              "$\\frac{\\pi}{2}$"
            ],
            [
              "120°",
              "$\\frac{2\\pi}{3}$"
            ],
            [
              "135°",
              "$\\frac{3\\pi}{4}$"
            ],
            [
              "150°",
              "$\\frac{5\\pi}{6}$"
            ],
            [
              "180°",
              "$\\pi$"
            ],
            [
              "270°",
              "$\\frac{3\\pi}{2}$"
            ],
            [
              "360°",
              "$2\\pi$"
            ]
          ],
          "caption": "Converting: radians $=$ degrees $\\cdot\\frac{\\pi}{180}$. One radian is about $57.3^\\circ$."
        },
        {
          "t": "h",
          "text": "Signs in the quadrants"
        },
        {
          "t": "table",
          "head": [
            "Quadrant",
            "Angle",
            "$\\sin$",
            "$\\cos$",
            "$\\tan$"
          ],
          "rows": [
            [
              "I",
              "0° to 90°",
              "+",
              "+",
              "+"
            ],
            [
              "II",
              "90° to 180°",
              "+",
              "−",
              "−"
            ],
            [
              "III",
              "180° to 270°",
              "−",
              "−",
              "+"
            ],
            [
              "IV",
              "270° to 360°",
              "−",
              "+",
              "−"
            ]
          ],
          "caption": "On the unit circle, $\\cos$ is the x-coordinate and $\\sin$ the y-coordinate of the point."
        },
        {
          "t": "fig",
          "id": "unitCircle",
          "args": {
            "deg": 150,
            "cosText": "−√3/2",
            "sinText": "1/2",
            "quadrants": true,
            "ref": true
          },
          "caption": "The point for $150^\\circ$ is in quadrant II and the reference angle (green) is $30^\\circ$: the cosine is negative, the sine positive."
        },
        {
          "t": "h",
          "text": "The reference angle"
        },
        {
          "t": "p",
          "text": "The **reference angle** is the acute angle between the ray and the x-axis: in quadrant II $180^\\circ-\\alpha$, in III $\\alpha-180^\\circ$, in IV $360^\\circ-\\alpha$. The value of $\\sin$, $\\cos$ or $\\tan$ is that of the reference angle; the sign comes from the quadrant."
        },
        {
          "t": "list",
          "items": [
            "$\\sin 150^\\circ$: reference angle $30^\\circ$, quadrant II, sine positive, so $\\frac12$.",
            "$\\cos 120^\\circ$: reference angle $60^\\circ$, quadrant II, cosine negative, so $-\\frac12$.",
            "$\\tan 225^\\circ$: reference angle $45^\\circ$, quadrant III, tangent positive, so $1$.",
            "$\\cos 330^\\circ$: reference angle $30^\\circ$, quadrant IV, cosine positive, so $\\frac{\\sqrt3}{2}$."
          ]
        },
        {
          "t": "try",
          "items": [
            "A triangle has angles of $48^\\circ$ and $67^\\circ$. How big is the third angle?",
            "$\\cos 120^\\circ$ (exact)",
            "$135^\\circ$ in radians"
          ],
          "solution": "$65^\\circ$ · $-\\frac12$ · $\\frac{3\\pi}{4}$"
        }
      ]
    }
  },
  {
    "id": "c0-glossar",
    "keywords": {
      "de": [
        "glossar",
        "wörterbuch",
        "fachbegriffe",
        "englisch",
        "übersetzung",
        "was heißt",
        "begriffe",
        "wortliste",
        "vokabeln",
        "mathe englisch",
        "bruch",
        "winkel",
        "zähler nenner",
        "hypotenuse"
      ],
      "en": [
        "glossary",
        "dictionary",
        "vocabulary",
        "german",
        "translation",
        "what does it mean",
        "terms",
        "word list",
        "math words",
        "numerator",
        "denominator",
        "hypotenuse"
      ]
    },
    "related": [
      "c0-spickzettel-zahlen",
      "c0-spickzettel-algebra",
      "c0-spickzettel-trigonometrie"
    ],
    "body": {
      "de": [
        {
          "t": "lead",
          "text": "Hier stehen 79 Wörter aus dem Rechnen, den Brüchen, den Potenzen, Wurzeln und Logarithmen, den Winkeln und der Trigonometrie auf Deutsch und Englisch, jeweils mit einer kurzen Erklärung."
        },
        {
          "t": "h",
          "text": "Die Begriffe von A bis Z"
        },
        {
          "t": "table",
          "head": [
            "Deutsch",
            "English",
            "Erklärung"
          ],
          "rows": [
            [
              "Addition",
              "addition",
              "Plus rechnen: Zahlen zusammenzählen."
            ],
            [
              "Ankathete",
              "adjacent side",
              "Die Kathete, die am betrachteten Winkel anliegt."
            ],
            [
              "Argument",
              "argument",
              "Die Zahl, von der man den Logarithmus bildet: in $\\log_2 8$ ist es die 8."
            ],
            [
              "Außenwinkel",
              "exterior angle",
              "Der Winkel außen an einer Ecke, wenn man eine Dreiecksseite verlängert."
            ],
            [
              "Basis",
              "base",
              "Die Zahl, die potenziert wird: in $2^5$ ist 2 die Basis."
            ],
            [
              "Betrag",
              "absolute value",
              "Der Abstand einer Zahl von 0, nie negativ: $|-5|=5$."
            ],
            [
              "Bogenmaß",
              "radian measure",
              "Winkel als Länge des Kreisbogens im Einheitskreis: $180^\\circ=\\pi$."
            ],
            [
              "Bruchstrich",
              "fraction bar",
              "Der Strich zwischen Zähler und Nenner. Er bedeutet „geteilt durch“."
            ],
            [
              "Differenz",
              "difference",
              "Das Ergebnis einer Subtraktion."
            ],
            [
              "Dividend",
              "dividend",
              "Die Zahl, die geteilt wird: in $12:3$ ist es die 12."
            ],
            [
              "Division",
              "division",
              "Geteilt rechnen."
            ],
            [
              "Divisor",
              "divisor",
              "Die Zahl, durch die geteilt wird: in $12:3$ ist es die 3."
            ],
            [
              "Dreieck",
              "triangle",
              "Eine Figur mit drei Ecken und drei Seiten."
            ],
            [
              "Einheitskreis",
              "unit circle",
              "Ein Kreis mit Radius 1 um den Nullpunkt."
            ],
            [
              "Ergänzungswinkel",
              "complementary angle",
              "Ein Winkel, der einen anderen zu $90^\\circ$ ergänzt."
            ],
            [
              "erweitern",
              "expand (an equivalent fraction)",
              "Zähler und Nenner mit derselben Zahl malnehmen. Der Wert bleibt gleich."
            ],
            [
              "Exponent",
              "exponent",
              "Die kleine Hochzahl: in $2^5$ ist 5 der Exponent. Sie sagt, wie oft die Basis mit sich selbst multipliziert wird."
            ],
            [
              "Faktor",
              "factor",
              "Eine Zahl, die man malnimmt: in $3\\cdot4$ sind 3 und 4 Faktoren."
            ],
            [
              "Gegenkathete",
              "opposite side",
              "Die Kathete, die dem betrachteten Winkel gegenüberliegt."
            ],
            [
              "gemischte Zahl",
              "mixed number",
              "Eine ganze Zahl mit einem Bruch: $1\\frac12$."
            ],
            [
              "gerade Zahl",
              "even number",
              "Eine Zahl, die durch 2 teilbar ist."
            ],
            [
              "gestreckter Winkel",
              "straight angle",
              "Ein Winkel von $180^\\circ$."
            ],
            [
              "gleichnamig",
              "with a common denominator",
              "Brüche mit demselben Nenner heißen gleichnamig."
            ],
            [
              "gleichschenkliges Dreieck",
              "isosceles triangle",
              "Ein Dreieck mit zwei gleich langen Seiten und zwei gleichen Basiswinkeln."
            ],
            [
              "gleichseitiges Dreieck",
              "equilateral triangle",
              "Ein Dreieck mit drei gleich langen Seiten. Jeder Winkel ist $60^\\circ$."
            ],
            [
              "Gleichung",
              "equation",
              "Zwei Terme mit einem Gleichheitszeichen dazwischen."
            ],
            [
              "Gradmaß",
              "degree measure",
              "Winkel in Grad: ein voller Kreis hat $360^\\circ$."
            ],
            [
              "Hauptnenner",
              "lowest common denominator",
              "Der kleinste gemeinsame Nenner mehrerer Brüche."
            ],
            [
              "Hypotenuse",
              "hypotenuse",
              "Die längste Seite im rechtwinkligen Dreieck, gegenüber dem rechten Winkel."
            ],
            [
              "Innenwinkel",
              "interior angle",
              "Ein Winkel im Inneren einer Figur."
            ],
            [
              "Kathete",
              "leg (of a right triangle)",
              "Eine der beiden Seiten, die am rechten Winkel liegen."
            ],
            [
              "Kehrwert",
              "reciprocal",
              "Zähler und Nenner vertauscht: der Kehrwert von $\\frac23$ ist $\\frac32$."
            ],
            [
              "Klammer",
              "parentheses",
              "Was in der Klammer steht, rechnest du zuerst."
            ],
            [
              "Kosinus",
              "cosine",
              "Ankathete geteilt durch Hypotenuse."
            ],
            [
              "Kubikwurzel",
              "cube root",
              "Die Zahl, die dreimal mit sich malgenommen die gegebene Zahl ergibt: $\\sqrt[3]{27}=3$."
            ],
            [
              "kürzen",
              "reduce (to lowest terms)",
              "Zähler und Nenner durch dieselbe Zahl teilen. Der Wert bleibt gleich."
            ],
            [
              "Logarithmus",
              "logarithm",
              "Der Exponent, mit dem man die Basis potenzieren muss: $\\log_2 8=3$."
            ],
            [
              "Minuend",
              "minuend",
              "Die Zahl, von der abgezogen wird: in $8-3$ ist es die 8."
            ],
            [
              "Multiplikation",
              "multiplication",
              "Mal rechnen."
            ],
            [
              "Nebenwinkel",
              "supplementary angle",
              "Ein Winkel, der einen anderen zu $180^\\circ$ ergänzt."
            ],
            [
              "Nenner",
              "denominator",
              "Die Zahl unter dem Bruchstrich. Sie sagt, in wie viele gleiche Teile das Ganze geteilt ist."
            ],
            [
              "Nenner rational machen",
              "rationalising the denominator",
              "Den Bruch so erweitern, dass im Nenner keine Wurzel mehr steht."
            ],
            [
              "Potenz",
              "power",
              "Eine Zahl in der Form $a^n$, zum Beispiel $2^5=32$."
            ],
            [
              "Primzahl",
              "prime number",
              "Eine Zahl mit genau zwei Teilern: 1 und sich selbst."
            ],
            [
              "Produkt",
              "product",
              "Das Ergebnis einer Multiplikation."
            ],
            [
              "Punkt vor Strich",
              "order of operations",
              "Mal und geteilt werden vor plus und minus gerechnet."
            ],
            [
              "Quadrant",
              "quadrant",
              "Eines der vier Viertel der Koordinatenebene."
            ],
            [
              "Quadratwurzel",
              "square root",
              "Die nicht negative Zahl, die mit sich selbst malgenommen die gegebene Zahl ergibt: $\\sqrt{49}=7$."
            ],
            [
              "Quadratzahl",
              "square number",
              "Eine Zahl, die man als $n\\cdot n$ schreiben kann: 1, 4, 9, 16, ..."
            ],
            [
              "Quersumme",
              "digit sum",
              "Die Summe aller Ziffern einer Zahl."
            ],
            [
              "Quotient",
              "quotient",
              "Das Ergebnis einer Division."
            ],
            [
              "Radikand",
              "radicand",
              "Die Zahl unter dem Wurzelzeichen: in $\\sqrt{49}$ ist es die 49."
            ],
            [
              "rechter Winkel",
              "right angle",
              "Ein Winkel von $90^\\circ$."
            ],
            [
              "Referenzwinkel",
              "reference angle",
              "Der spitze Winkel zwischen dem Strahl und der x-Achse."
            ],
            [
              "Rest",
              "remainder",
              "Das, was beim Teilen übrig bleibt: $14:4=3$ Rest 2."
            ],
            [
              "Satz des Pythagoras",
              "Pythagorean theorem",
              "Im rechtwinkligen Dreieck gilt $a^2+b^2=c^2$."
            ],
            [
              "Scheitelwinkel",
              "vertical angles",
              "Gegenüberliegende Winkel an zwei sich kreuzenden Geraden. Sie sind gleich groß."
            ],
            [
              "Sinus",
              "sine",
              "Gegenkathete geteilt durch Hypotenuse."
            ],
            [
              "spitzer Winkel",
              "acute angle",
              "Ein Winkel kleiner als $90^\\circ$."
            ],
            [
              "Stammbruch",
              "unit fraction",
              "Ein Bruch mit dem Zähler 1, zum Beispiel $\\frac15$."
            ],
            [
              "stumpfer Winkel",
              "obtuse angle",
              "Ein Winkel zwischen $90^\\circ$ und $180^\\circ$."
            ],
            [
              "Subtrahend",
              "subtrahend",
              "Die Zahl, die abgezogen wird: in $8-3$ ist es die 3."
            ],
            [
              "Subtraktion",
              "subtraction",
              "Minus rechnen: etwas wegnehmen."
            ],
            [
              "Summand",
              "addend",
              "Eine Zahl, die man addiert: in $3+5$ sind 3 und 5 Summanden."
            ],
            [
              "Summe",
              "sum",
              "Das Ergebnis einer Addition."
            ],
            [
              "Tangens",
              "tangent",
              "Gegenkathete geteilt durch Ankathete."
            ],
            [
              "Teiler",
              "factor of a number",
              "Eine Zahl, durch die sich eine andere ohne Rest teilen lässt: 3 ist ein Teiler von 12."
            ],
            [
              "Term",
              "expression",
              "Ein Rechenausdruck ohne Gleichheitszeichen, zum Beispiel $3\\cdot(4+2)$."
            ],
            [
              "überstumpfer Winkel",
              "reflex angle",
              "Ein Winkel zwischen $180^\\circ$ und $360^\\circ$."
            ],
            [
              "Umkehraufgabe",
              "inverse operation",
              "Die Aufgabe, die rückwärts rechnet: Plus und Minus gehören zusammen."
            ],
            [
              "unechter Bruch",
              "improper fraction",
              "Ein Bruch, dessen Zähler nicht kleiner als der Nenner ist: $\\frac75$."
            ],
            [
              "ungerade Zahl",
              "odd number",
              "Eine Zahl, die nicht durch 2 teilbar ist."
            ],
            [
              "Vielfaches",
              "multiple",
              "Ein Ergebnis aus der Reihe einer Zahl: 12 ist ein Vielfaches von 3."
            ],
            [
              "Vollwinkel",
              "full angle",
              "Ein Winkel von $360^\\circ$."
            ],
            [
              "Winkel",
              "angle",
              "Die Drehung zwischen zwei Strahlen, die im selben Punkt beginnen."
            ],
            [
              "Wurzel",
              "root",
              "Die Umkehrung des Potenzierens: $\\sqrt{49}=7$, weil $7^2=49$."
            ],
            [
              "Wurzelexponent",
              "degree of a root",
              "Die kleine Zahl am Wurzelzeichen: in $\\sqrt[3]{8}$ ist es die 3. Bei der Quadratwurzel steht sie nicht dabei."
            ],
            [
              "Zahlenstrahl",
              "number line",
              "Ein Strahl, auf dem die Zahlen der Größe nach stehen."
            ],
            [
              "Zähler",
              "numerator",
              "Die Zahl über dem Bruchstrich. Sie sagt, wie viele Teile genommen werden."
            ]
          ],
          "caption": "Nach dem deutschen Wort geordnet."
        },
        {
          "t": "p",
          "text": "Manche Wörter sind in den beiden Sprachen nicht ganz gleich: „Teiler“ ist im Englischen *factor* (der Divisor ist die Zahl, durch die man teilt), und im englischen Rechnen heißt das Zeichen $\\cdot$ meist $\\times$."
        },
        {
          "t": "try",
          "items": [
            "Was heißt „Kehrwert“ auf Englisch?",
            "Wie heißt *adjacent side* auf Deutsch?",
            "Wie heißt die Zahl über dem Bruchstrich?"
          ],
          "solution": "reciprocal · Ankathete · Zähler"
        }
      ],
      "en": [
        {
          "t": "lead",
          "text": "Here are 79 words from arithmetic, fractions, powers, roots and logarithms, angles and trigonometry in German and English, each with a short explanation."
        },
        {
          "t": "h",
          "text": "The terms from A to Z"
        },
        {
          "t": "table",
          "head": [
            "Deutsch",
            "English",
            "Explanation"
          ],
          "rows": [
            [
              "Betrag",
              "absolute value",
              "The distance of a number from 0, never negative: $|-5|=5$."
            ],
            [
              "spitzer Winkel",
              "acute angle",
              "An angle smaller than $90^\\circ$."
            ],
            [
              "Summand",
              "addend",
              "A number you add: in $3+5$, 3 and 5 are addends."
            ],
            [
              "Addition",
              "addition",
              "Adding numbers together."
            ],
            [
              "Ankathete",
              "adjacent side",
              "The leg of a right triangle that touches the angle in question."
            ],
            [
              "Winkel",
              "angle",
              "The turn between two rays that start at the same point."
            ],
            [
              "Argument",
              "argument",
              "The number the logarithm is taken of: in $\\log_2 8$ it is 8."
            ],
            [
              "Basis",
              "base",
              "The number that is raised to a power: in $2^5$, 2 is the base."
            ],
            [
              "Ergänzungswinkel",
              "complementary angle",
              "An angle that completes another one to $90^\\circ$."
            ],
            [
              "Kosinus",
              "cosine",
              "Adjacent side divided by hypotenuse."
            ],
            [
              "Kubikwurzel",
              "cube root",
              "The number that gives the given number when multiplied by itself three times: $\\sqrt[3]{27}=3$."
            ],
            [
              "Gradmaß",
              "degree measure",
              "An angle in degrees: a full circle has $360^\\circ$."
            ],
            [
              "Wurzelexponent",
              "degree of a root",
              "The small number on the root sign: in $\\sqrt[3]{8}$ it is 3. For a square root it is left out."
            ],
            [
              "Nenner",
              "denominator",
              "The number under the fraction bar. It says into how many equal parts the whole is cut."
            ],
            [
              "Differenz",
              "difference",
              "The result of a subtraction."
            ],
            [
              "Quersumme",
              "digit sum",
              "The sum of all the digits of a number."
            ],
            [
              "Dividend",
              "dividend",
              "The number that is divided: in $12:3$ it is 12."
            ],
            [
              "Division",
              "division",
              "Sharing or grouping: dividing one number by another."
            ],
            [
              "Divisor",
              "divisor",
              "The number you divide by: in $12:3$ it is 3."
            ],
            [
              "Gleichung",
              "equation",
              "Two expressions with an equals sign between them."
            ],
            [
              "gleichseitiges Dreieck",
              "equilateral triangle",
              "A triangle with three equal sides. Every angle is $60^\\circ$."
            ],
            [
              "gerade Zahl",
              "even number",
              "A number that is divisible by 2."
            ],
            [
              "erweitern",
              "expand (an equivalent fraction)",
              "Multiply numerator and denominator by the same number. The value stays the same."
            ],
            [
              "Exponent",
              "exponent",
              "The small raised number: in $2^5$, 5 is the exponent. It says how many times the base is multiplied."
            ],
            [
              "Term",
              "expression",
              "A mathematical phrase without an equals sign, for example $3\\cdot(4+2)$."
            ],
            [
              "Außenwinkel",
              "exterior angle",
              "The angle outside a corner when one side of the triangle is extended."
            ],
            [
              "Faktor",
              "factor",
              "A number you multiply: in $3\\cdot4$, 3 and 4 are factors."
            ],
            [
              "Teiler",
              "factor of a number",
              "A number that divides another one without a remainder: 3 is a factor of 12."
            ],
            [
              "Bruchstrich",
              "fraction bar",
              "The line between numerator and denominator. It means “divided by”."
            ],
            [
              "Vollwinkel",
              "full angle",
              "An angle of $360^\\circ$."
            ],
            [
              "Hypotenuse",
              "hypotenuse",
              "The longest side of a right triangle, opposite the right angle."
            ],
            [
              "unechter Bruch",
              "improper fraction",
              "A fraction whose numerator is not smaller than the denominator: $\\frac75$."
            ],
            [
              "Innenwinkel",
              "interior angle",
              "An angle inside a shape."
            ],
            [
              "Umkehraufgabe",
              "inverse operation",
              "The calculation that works backwards: addition and subtraction belong together."
            ],
            [
              "gleichschenkliges Dreieck",
              "isosceles triangle",
              "A triangle with two equal sides and two equal base angles."
            ],
            [
              "Kathete",
              "leg (of a right triangle)",
              "One of the two sides that meet at the right angle."
            ],
            [
              "Logarithmus",
              "logarithm",
              "The exponent you need on the base: $\\log_2 8=3$."
            ],
            [
              "Hauptnenner",
              "lowest common denominator",
              "The smallest denominator that all the fractions can share."
            ],
            [
              "Minuend",
              "minuend",
              "The number you subtract from: in $8-3$ it is 8."
            ],
            [
              "gemischte Zahl",
              "mixed number",
              "A whole number with a fraction: $1\\frac12$."
            ],
            [
              "Vielfaches",
              "multiple",
              "A number from the times table of another: 12 is a multiple of 3."
            ],
            [
              "Multiplikation",
              "multiplication",
              "Times: repeated adding of the same number."
            ],
            [
              "Zahlenstrahl",
              "number line",
              "A line on which numbers are placed in order."
            ],
            [
              "Zähler",
              "numerator",
              "The number above the fraction bar. It says how many parts are taken."
            ],
            [
              "stumpfer Winkel",
              "obtuse angle",
              "An angle between $90^\\circ$ and $180^\\circ$."
            ],
            [
              "ungerade Zahl",
              "odd number",
              "A number that is not divisible by 2."
            ],
            [
              "Gegenkathete",
              "opposite side",
              "The leg of a right triangle across from the angle in question."
            ],
            [
              "Punkt vor Strich",
              "order of operations",
              "Multiplication and division are done before addition and subtraction."
            ],
            [
              "Klammer",
              "parentheses",
              "What is inside the parentheses is worked out first."
            ],
            [
              "Potenz",
              "power",
              "A number written as $a^n$, for example $2^5=32$."
            ],
            [
              "Primzahl",
              "prime number",
              "A number with exactly two factors: 1 and itself."
            ],
            [
              "Produkt",
              "product",
              "The result of a multiplication."
            ],
            [
              "Satz des Pythagoras",
              "Pythagorean theorem",
              "In a right triangle, $a^2+b^2=c^2$."
            ],
            [
              "Quadrant",
              "quadrant",
              "One of the four quarters of the coordinate plane."
            ],
            [
              "Quotient",
              "quotient",
              "The result of a division."
            ],
            [
              "Bogenmaß",
              "radian measure",
              "An angle as the length of the arc on the unit circle: $180^\\circ=\\pi$."
            ],
            [
              "Radikand",
              "radicand",
              "The number under the root sign: in $\\sqrt{49}$ it is 49."
            ],
            [
              "Nenner rational machen",
              "rationalising the denominator",
              "Multiplying top and bottom so that no root is left in the denominator."
            ],
            [
              "Kehrwert",
              "reciprocal",
              "Numerator and denominator swapped: the reciprocal of $\\frac23$ is $\\frac32$."
            ],
            [
              "kürzen",
              "reduce (to lowest terms)",
              "Divide numerator and denominator by the same number. The value stays the same."
            ],
            [
              "Referenzwinkel",
              "reference angle",
              "The acute angle between the ray and the x-axis."
            ],
            [
              "überstumpfer Winkel",
              "reflex angle",
              "An angle between $180^\\circ$ and $360^\\circ$."
            ],
            [
              "Rest",
              "remainder",
              "What is left over when you divide: $14:4=3$ remainder 2."
            ],
            [
              "rechter Winkel",
              "right angle",
              "An angle of $90^\\circ$."
            ],
            [
              "Wurzel",
              "root",
              "The reverse of raising to a power: $\\sqrt{49}=7$, because $7^2=49$."
            ],
            [
              "Sinus",
              "sine",
              "Opposite side divided by hypotenuse."
            ],
            [
              "Quadratzahl",
              "square number",
              "A number that can be written as $n\\cdot n$: 1, 4, 9, 16, ..."
            ],
            [
              "Quadratwurzel",
              "square root",
              "The non-negative number that gives the given number when multiplied by itself: $\\sqrt{49}=7$."
            ],
            [
              "gestreckter Winkel",
              "straight angle",
              "An angle of $180^\\circ$."
            ],
            [
              "Subtraktion",
              "subtraction",
              "Taking away."
            ],
            [
              "Subtrahend",
              "subtrahend",
              "The number that is taken away: in $8-3$ it is 3."
            ],
            [
              "Summe",
              "sum",
              "The result of an addition."
            ],
            [
              "Nebenwinkel",
              "supplementary angle",
              "An angle that completes another one to $180^\\circ$."
            ],
            [
              "Tangens",
              "tangent",
              "Opposite side divided by adjacent side."
            ],
            [
              "Dreieck",
              "triangle",
              "A shape with three corners and three sides."
            ],
            [
              "Einheitskreis",
              "unit circle",
              "A circle of radius 1 around the origin."
            ],
            [
              "Stammbruch",
              "unit fraction",
              "A fraction with numerator 1, for example $\\frac15$."
            ],
            [
              "Scheitelwinkel",
              "vertical angles",
              "Opposite angles where two lines cross. They are equal."
            ],
            [
              "gleichnamig",
              "with a common denominator",
              "Fractions that have the same denominator."
            ]
          ],
          "caption": "Sorted by the English word."
        },
        {
          "t": "p",
          "text": "A few words do not match exactly: the German *Teiler* is *factor* in English (the divisor is the number you divide by), and in English-speaking schools the multiplication sign is usually $\\times$ rather than $\\cdot$."
        },
        {
          "t": "try",
          "items": [
            "What is the German word for “reciprocal”?",
            "What is the English word for “Ankathete”?",
            "What is the number above the fraction bar called?"
          ],
          "solution": "Kehrwert · adjacent side · numerator"
        }
      ]
    }
  },
  {
    "id": "c0-fehlerindex",
    "keywords": {
      "de": [
        "fehler",
        "häufige fehler",
        "typische fehler",
        "rechenfehler",
        "falsch gerechnet",
        "warum falsch",
        "falsche antwort",
        "fehlerliste",
        "verrechnet",
        "flüchtigkeitsfehler",
        "bruchrechnen fehler",
        "potenzen fehler",
        "vorzeichen fehler"
      ],
      "en": [
        "mistakes",
        "common mistakes",
        "typical errors",
        "wrong answer",
        "why is it wrong",
        "calculation errors",
        "slips",
        "fraction mistakes",
        "power mistakes",
        "sign errors"
      ]
    },
    "related": [
      "c2-bruch-fehler",
      "c2-potenz-fehler",
      "c1-rechenarten-mischen",
      "c2-brueche-addieren",
      "c2-potenzgesetze"
    ],
    "body": {
      "de": [
        {
          "t": "lead",
          "text": "Diese Rechenfehler passieren am häufigsten, und genau diese Fehler bieten dir die falschen Antworten im Spiel an. Rechts steht, wo du die Erklärung findest."
        },
        {
          "t": "table",
          "head": [
            "Falsch",
            "Richtig",
            "Erklärt in"
          ],
          "rows": [
            [
              "$8-3=11$ (Minus wie Plus gelesen)",
              "$8-3=5$",
              "Minus rechnen: Subtraktion"
            ],
            [
              "$10-?=6$ und dann 16 genommen (Zahlen zusammengezählt)",
              "$10-4=6$, die fehlende Zahl ist 4",
              "Wenn eine Zahl fehlt"
            ],
            [
              "$6\\cdot7=13$ (Plus statt Mal)",
              "$6\\cdot7=42$",
              "Das kleine Einmaleins"
            ],
            [
              "$2+3\\cdot4=20$ (von links nach rechts)",
              "$2+3\\cdot4=14$ (Punkt vor Strich)",
              "Rechenarten mischen und Punkt vor Strich"
            ],
            [
              "$\\frac12+\\frac13=\\frac25$ (Zähler und Nenner einzeln addiert)",
              "$\\frac12+\\frac13=\\frac56$",
              "Brüche addieren und subtrahieren"
            ],
            [
              "$\\frac13\\cdot\\frac13=\\frac26$ (Nenner addiert)",
              "$\\frac13\\cdot\\frac13=\\frac19$",
              "Brüche multiplizieren und dividieren"
            ],
            [
              "$\\frac23:\\frac45=\\frac32\\cdot\\frac45=\\frac65$ (den falschen Bruch umgedreht)",
              "$\\frac23:\\frac45=\\frac23\\cdot\\frac54=\\frac56$",
              "Brüche multiplizieren und dividieren"
            ],
            [
              "$\\frac{6}{12}$ als Ergebnis stehen lassen (nicht gekürzt)",
              "$\\frac{6}{12}=\\frac12$",
              "Brüche erweitern und kürzen"
            ],
            [
              "$2^3=6$ (Basis mal Exponent)",
              "$2^3=2\\cdot2\\cdot2=8$",
              "Potenzen"
            ],
            [
              "$(-3)^2=-9$ (Vorzeichen vergessen)",
              "$(-3)^2=9$, aber $-3^2=-9$",
              "Potenzen"
            ],
            [
              "$2^{-3}=-8$ (negativer Exponent als Minus)",
              "$2^{-3}=\\frac18$",
              "Negative und gebrochene Exponenten"
            ],
            [
              "$2^3\\cdot2^4=2^{12}$ (Exponenten malgenommen)",
              "$2^3\\cdot2^4=2^7$",
              "Potenzgesetze"
            ],
            [
              "$\\sqrt{9+16}=3+4=7$ (Wurzel aus einer Summe zerlegt)",
              "$\\sqrt{9+16}=\\sqrt{25}=5$",
              "Wurzeln"
            ],
            [
              "$\\sqrt{72}=36\\sqrt2$ (Wurzel der Quadratzahl nicht gezogen)",
              "$\\sqrt{72}=6\\sqrt2$",
              "Wurzeln vereinfachen und zusammenfassen"
            ],
            [
              "$\\log_2 4+\\log_2 8=2\\cdot3=6$ (Logarithmen malgenommen)",
              "$\\log_2 4+\\log_2 8=2+3=5$",
              "Logarithmengesetze"
            ]
          ]
        },
        {
          "t": "h",
          "text": "So findest du deinen Fehler selbst"
        },
        {
          "t": "list",
          "items": [
            "Schätze zuerst, wie groß das Ergebnis ungefähr sein muss.",
            "Rechne die Umkehraufgabe: Plus gegen Minus, Mal gegen Geteilt.",
            "Mach die Probe mit der Endziffer oder der Quersumme (Spickzettel Zahlen).",
            "Schau, ob dein Fehler in dieser Tabelle steht."
          ]
        },
        {
          "t": "try",
          "items": [
            "Welcher Fehler steckt in $\\frac12+\\frac14=\\frac26$?",
            "Wo steckt der Fehler in $4+2\\cdot5=30$?",
            "Was ist falsch an $(-4)^2=-16$?"
          ],
          "solution": "Zähler und Nenner einzeln addiert (richtig $\\frac34$) · von links nach rechts gerechnet (richtig 14) · das Vorzeichen: richtig 16"
        }
      ],
      "en": [
        {
          "t": "lead",
          "text": "These are the mistakes that happen most often, and they are exactly the ones the wrong answers in the game are built from. The right-hand column says where to read the explanation."
        },
        {
          "t": "table",
          "head": [
            "Wrong",
            "Right",
            "Explained in"
          ],
          "rows": [
            [
              "$8-3=11$ (read minus as plus)",
              "$8-3=5$",
              "Subtraction"
            ],
            [
              "$10-?=6$ and then taking 16 (adding the numbers)",
              "$10-4=6$, the missing number is 4",
              "When a number is missing"
            ],
            [
              "$6\\cdot7=13$ (plus instead of times)",
              "$6\\cdot7=42$",
              "The small times table"
            ],
            [
              "$2+3\\cdot4=20$ (left to right)",
              "$2+3\\cdot4=14$ (multiplication first)",
              "Mixing operations and the order of operations"
            ],
            [
              "$\\frac12+\\frac13=\\frac25$ (numerators and denominators added separately)",
              "$\\frac12+\\frac13=\\frac56$",
              "Adding and subtracting fractions"
            ],
            [
              "$\\frac13\\cdot\\frac13=\\frac26$ (denominators added)",
              "$\\frac13\\cdot\\frac13=\\frac19$",
              "Multiplying and dividing fractions"
            ],
            [
              "$\\frac23:\\frac45=\\frac32\\cdot\\frac45=\\frac65$ (flipped the wrong fraction)",
              "$\\frac23:\\frac45=\\frac23\\cdot\\frac54=\\frac56$",
              "Multiplying and dividing fractions"
            ],
            [
              "leaving $\\frac{6}{12}$ as the answer (not reduced)",
              "$\\frac{6}{12}=\\frac12$",
              "Equivalent fractions: expanding and reducing"
            ],
            [
              "$2^3=6$ (base times exponent)",
              "$2^3=2\\cdot2\\cdot2=8$",
              "Powers"
            ],
            [
              "$(-3)^2=-9$ (sign mixed up)",
              "$(-3)^2=9$, but $-3^2=-9$",
              "Powers"
            ],
            [
              "$2^{-3}=-8$ (negative exponent read as a minus sign)",
              "$2^{-3}=\\frac18$",
              "Negative and fractional exponents"
            ],
            [
              "$2^3\\cdot2^4=2^{12}$ (exponents multiplied)",
              "$2^3\\cdot2^4=2^7$",
              "Laws of exponents"
            ],
            [
              "$\\sqrt{9+16}=3+4=7$ (root split over a sum)",
              "$\\sqrt{9+16}=\\sqrt{25}=5$",
              "Roots"
            ],
            [
              "$\\sqrt{72}=36\\sqrt2$ (forgot to take the root of the square)",
              "$\\sqrt{72}=6\\sqrt2$",
              "Simplifying roots and combining like radicals"
            ],
            [
              "$\\log_2 4+\\log_2 8=2\\cdot3=6$ (logarithms multiplied)",
              "$\\log_2 4+\\log_2 8=2+3=5$",
              "Laws of logarithms"
            ]
          ]
        },
        {
          "t": "h",
          "text": "How to catch a mistake yourself"
        },
        {
          "t": "list",
          "items": [
            "Estimate first how big the result should roughly be.",
            "Do the inverse operation: plus against minus, times against divide.",
            "Check with the last digit or the digit sum (cheat sheet: numbers).",
            "See whether your slip is in this table."
          ]
        },
        {
          "t": "try",
          "items": [
            "Which mistake is in $\\frac12+\\frac14=\\frac26$?",
            "Where is the mistake in $4+2\\cdot5=30$?",
            "What is wrong with $(-4)^2=-16$?"
          ],
          "solution": "Numerators and denominators added separately (correct $\\frac34$) · worked from left to right (correct 14) · the sign: correct 16"
        }
      ]
    }
  }
];
