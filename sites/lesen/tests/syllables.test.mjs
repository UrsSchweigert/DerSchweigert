import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import syllablesDe from "../static/syllables/de.mjs";
import syllablesEn from "../static/syllables/en.mjs";
import { splitSyllables } from "../static/reading-text.mjs";
import { getStories } from "../static/stories.mjs";

const json = (path) => JSON.parse(readFileSync(new URL(`../static/${path}`, import.meta.url), "utf8"));
const WORD = /[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+/g;
const dictionaries = { de: syllablesDe, en: syllablesEn };

for (const [lang, entries] of Object.entries(dictionaries)) {
  test(`syllables ${lang}: every word the app can show has a hand-set entry`, () => {
    const listed = new Set(entries.trim().split(/\s+/).map((entry) => entry.replaceAll("-", "")));
    const texts = [
      ...json(`words-${lang}.json`).words,
      ...json(`sentences/${lang}.json`).sentences.map((sentence) => sentence.text),
      ...getStories(lang).flatMap((story) => [story.title, ...story.sentences]),
    ];
    const missing = new Set(texts.flatMap((text) => text.match(WORD) ?? [])
      .map((word) => word.toLowerCase())
      .filter((word) => !listed.has(word)));
    assert.deepEqual([...missing], []);
  });

  test(`syllables ${lang}: no duplicate or empty syllables`, () => {
    const all = entries.trim().split(/\s+/);
    assert.equal(new Set(all.map((entry) => entry.replaceAll("-", ""))).size, all.length);
    assert.deepEqual(all.filter((entry) => entry.split("-").includes("")), []);
  });
}

test("syllables: words the rules split wrongly now come from the dictionary", () => {
  for (const [lang, word, expected] of [
    ["de", "Abend", ["A", "bend"]],
    ["de", "beobachten", ["be", "ob", "ach", "ten"]],
    ["de", "Geburtstag", ["Ge", "burts", "tag"]],
    ["de", "Familie", ["Fa", "mi", "lie"]],
    ["en", "came", ["came"]],
    ["en", "something", ["some", "thing"]],
    ["en", "river", ["riv", "er"]],
  ]) {
    assert.deepEqual(splitSyllables(word, lang), expected, word);
  }
});

test("syllables: consonant pairs spoken together open the next syllable", () => {
  for (const [lang, word, expected] of [
    ["de", "Zebra", ["Ze", "bra"]],
    ["de", "Problem", ["Pro", "blem"]],
    ["de", "Astronautin", ["As", "tro", "nau", "tin"]],
    ["en", "banana", ["ba", "na", "na"]],
  ]) {
    assert.deepEqual(splitSyllables(word, lang), expected, word);
  }
});
