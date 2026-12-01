/**
 * Hints shown around a word in word training: the definite article above a
 * noun and a typical usage ("etwas bauen") below a verb. A word that is both
 * ("book") gets both. Pure data lookup; the DOM layer renders it.
 */
import * as de from "./word-hints/de.mjs";
import * as en from "./word-hints/en.mjs";

/** word -> hint, keeping case: "Essen" and "essen" are different words. */
function indexOf({ ARTICLES, USAGE }) {
  const hints = new Map();
  const add = (words, key, value) => {
    for (const word of words.split(/\s+/).filter(Boolean)) {
      hints.set(word, { article: "", usage: "", ...hints.get(word), [key]: value });
    }
  };
  for (const [article, words] of Object.entries(ARTICLES)) add(words, "article", article);
  for (const [usage, words] of Object.entries(USAGE)) add(words, "usage", usage);
  return hints;
}

const HINTS = { de: indexOf(de), en: indexOf(en) };

/**
 * @param {string} word word exactly as the word list spells it
 * @param {string} [lang] language code ('de' or 'en')
 * @returns {{article: string, usage: string}} empty strings when there is no hint
 */
export function wordHint(word, lang = "de") {
  return (HINTS[lang] || HINTS.de).get(word) || { article: "", usage: "" };
}
