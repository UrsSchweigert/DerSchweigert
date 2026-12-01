import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { wordHint } from "../static/word-hints.mjs";

const words = (lang) => JSON.parse(readFileSync(new URL(`../static/words-${lang}.json`, import.meta.url), "utf8")).words;

test("wordHint: German nouns carry an article, verbs a usage", () => {
  assert.deepEqual(wordHint("Haus", "de"), { article: "das", usage: "" });
  assert.deepEqual(wordHint("Häuser", "de"), { article: "die", usage: "" });
  assert.deepEqual(wordHint("Leiter", "de"), { article: "der/die", usage: "" });
  assert.deepEqual(wordHint("baut", "de"), { article: "", usage: "ein Haus bauen" });
  assert.deepEqual(wordHint("blau", "de"), { article: "", usage: "" });
});

test("wordHint: English words can be both noun and verb", () => {
  assert.deepEqual(wordHint("tree", "en"), { article: "the", usage: "" });
  assert.deepEqual(wordHint("went", "en"), { article: "", usage: "to go somewhere" });
  assert.deepEqual(wordHint("walk", "en"), { article: "the", usage: "to walk somewhere" });
});

test("wordHint: every German noun in the word list has an article", () => {
  // "Gassi" and "Verlaub" only occur in set phrases without one.
  const missing = words("de").filter((word) => /^[A-ZÄÖÜ]/.test(word) && !wordHint(word, "de").article);
  assert.deepEqual(missing, ["Gassi", "Verlaub"]);
});

test("the practice card renders the hints around the word", () => {
  const html = readFileSync(new URL("../static/index.html", import.meta.url), "utf8");
  assert.match(html, /id="word-article"[\s\S]*id="syllable"[\s\S]*id="word-usage"/);
  assert.match(html, /renderWordHint\(queue\[0\]\)/);
});
