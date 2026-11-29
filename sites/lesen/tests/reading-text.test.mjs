import test from "node:test";
import assert from "node:assert/strict";

import { splitSyllables, buildReadingText } from "../static/reading-text.mjs";

test("splitSyllables: German words split at readable syllable boundaries", () => {
  for (const [word, expected] of [
    ["Mama", ["Ma", "ma"]],
    ["lesen", ["le", "sen"]],
    ["kommen", ["kom", "men"]],
    ["Fenster", ["Fens", "ter"]],
    ["Kinder", ["Kin", "der"]],
    ["Bauer", ["Bau", "er"]],
    ["Straße", ["Stra", "ße"]],
  ]) {
    assert.deepEqual(splitSyllables(word, "de"), expected, word);
  }
});

test("splitSyllables: English words split at readable syllable boundaries", () => {
  assert.deepEqual(splitSyllables("rabbit", "en"), ["rab", "bit"]);
  assert.deepEqual(splitSyllables("elephant", "en"), ["e", "le", "phant"]);
  assert.deepEqual(splitSyllables("football", "en"), ["foot", "ball"]);
});

test("splitSyllables: joining the syllables always returns the original word", () => {
  const words = ["Drache", "Quelle", "Yoga", "Hokuspokus", "Xenia", "Abenteuer", "school", "bicycle"];
  for (const word of words) {
    assert.equal(splitSyllables(word, "de").join(""), word);
    assert.equal(splitSyllables(word, "en").join(""), word);
  }
});

test("splitSyllables: a word with one vowel group stays whole", () => {
  assert.deepEqual(splitSyllables("Eis", "de"), ["Eis"]);
  assert.deepEqual(splitSyllables("Quarz", "de"), ["Quarz"]);
});

test("buildReadingText: syllable indexes alternate per word, not across the text", () => {
  const tokens = buildReadingText("Mama malt.", { lang: "de", syllableColors: true });
  const words = tokens.filter((token) => token.type === "word");

  assert.deepEqual(words[0].syllables.map((syllable) => syllable.index), [0, 1]);
  // "malt" has one syllable, and its first syllable is index 0 again.
  assert.deepEqual(words[1].syllables.map((syllable) => syllable.index), [0]);
  assert.equal(tokens.at(-1).text, ".");
});

test("buildReadingText: without the toggle each word is one syllable", () => {
  const tokens = buildReadingText("Mama malt.", { lang: "de" });
  const words = tokens.filter((token) => token.type === "word");

  assert.equal(words[0].syllables.length, 1);
  assert.equal(words[0].syllables[0].text, "Mama");
  assert.ok(words[0].syllables[0].units.every((unit) => unit.unknown === false));
});

test("buildReadingText: unknown sounds are flagged only when the selection lacks them", () => {
  const known = buildReadingText("Mama", {
    lang: "de",
    selection: { consonants: ["m"], vowels: ["a"], specials: [] },
    markUnknown: true,
  });
  assert.ok(known[0].syllables.every((syllable) => syllable.units.every((unit) => !unit.unknown)));

  const partial = buildReadingText("Mama", {
    lang: "de",
    selection: { consonants: ["m"], vowels: [], specials: [] },
    markUnknown: true,
  });
  const flagged = partial[0].syllables.flatMap((syllable) => syllable.units)
    .filter((unit) => unit.unknown)
    .map((unit) => unit.text);
  assert.deepEqual(flagged, ["a", "a"]);
});

test("buildReadingText: a missing digraph is underlined as one unit", () => {
  const [word] = buildReadingText("Schule", {
    lang: "de",
    selection: { consonants: ["u"], vowels: ["e"], specials: [] },
    markUnknown: true,
  });
  const units = word.syllables.flatMap((syllable) => syllable.units);
  assert.ok(units.some((unit) => unit.text.toLowerCase() === "sch" && unit.unknown));
});
