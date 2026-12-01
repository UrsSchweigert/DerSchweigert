/**
 * Syllable splitting and reading-text layout for the practice card.
 *
 * Syllables come from the hand-set dictionaries in ./syllables/. The rules
 * below only cover words those do not list (pattern cards, for instance).
 *
 * The reading card can show words in alternating syllable colours and can
 * underline sounds the current letter selection does not cover yet (used by
 * the story mode). Both behaviours need the same word segmentation, so this
 * module stays pure and returns a small token tree the DOM layer renders:
 *
 *   [{ type: "text", text: " " },
 *    { type: "word", text: "Mama", syllables: [
 *        { index: 0, text: "Ma", units: [{ text: "M", unknown: false }, …] },
 *        { index: 1, text: "ma", units: […] }] }]
 *
 * No DOM or storage access lives here; `node:test` exercises it directly.
 */
import { getSoundsForLanguage, tokenizeWord } from "./sounds.mjs";
import { isUnitAllowed } from "./coverage.mjs";
import syllablesDe from "./syllables/de.mjs";
import syllablesEn from "./syllables/en.mjs";

/** lowercase word -> its hand-set syllables. */
const dictionaryOf = (entries) => new Map(entries.trim().split(/\s+/)
  .map((entry) => [entry.replaceAll("-", ""), entry.split("-")]));
const DICTIONARIES = { de: dictionaryOf(syllablesDe), en: dictionaryOf(syllablesEn) };

/** Letters counted as word characters; mirrors coverage.mjs. */
const WORD_PATTERN = /[A-Za-zÀ-ÖØ-öø-ÿĀ-ž]+/g;

/**
 * Vowels (with umlauts) that form a syllable nucleus. "y" is left out on
 * purpose: treating it as a vowel splits "Yoga" into "Y-o-ga" while treating
 * it as a consonant still gives "Yo-ga" and "Yan-nis". A "y" inside a word is
 * a vowel though ("Xy-los", "bi-cy-cle", "hap-py"), so it is handled in
 * {@link nucleiOf}.
 */
const NUCLEUS_LETTERS = new Set([..."aeiouäöüéèêáàâíìîóòôúùû"]);

/**
 * Multi-letter consonant units that must stay together at the start of the
 * next syllable. German "sch" and "ch" are the important ones; without this
 * rule "Zauberschule" would split as "Zau-bersc-hu-le" instead of
 * "Zau-ber-schu-le". English gets the same treatment for its digraphs.
 */
const INSEPARABLE_ONSETS = {
  de: ["sch", "ch", "ph", "th", "rh"],
  en: ["sh", "ch", "th"],
};

/**
 * Vowel groups that stay together as one nucleus, longest first. Adjacent
 * single vowels that are not a known group start a new syllable ("Bau-er").
 */
const VOWEL_GROUPS = {
  de: ["äu", "au", "ei", "eu", "ai", "ie", "aa", "ee", "oo", "ia", "io"],
  en: ["eau", "ee", "oo", "ea", "ai", "ay", "ou", "ow", "oa", "oi", "oy", "ie", "ue", "ui", "aw", "ew", "ey", "au", "eu"],
};

/**
 * Consonant clusters that can open a syllable. German and English differ, so
 * each language carries its own list. Single consonants are added below.
 */
const ONSETS = {
  de: ["sch", "ch", "ph", "th", "rh", "st", "sp", "pf", "qu", "ck", "kl", "kn", "kr", "bl", "br", "dr", "fl", "fr", "gl", "gr", "pl", "pr", "tr", "zw"],
  en: ["sch", "scr", "shr", "spl", "spr", "str", "thr", "sh", "ch", "th", "wh", "ph", "bl", "br", "cl", "cr", "dr", "fl", "fr", "gl", "gr", "pl", "pr", "sc", "sk", "sl", "sm", "sn", "sp", "st", "sw", "tr", "tw", "wr"],
};

/**
 * The onset list of a language including every single consonant.
 * @param {string} lang language code ('de' or 'en')
 * @returns {Set<string>} valid syllable onsets
 */
function onsetSet(lang) {
  const single = lang === "en" ? [..."bcdfghjklmnpqrstvwxyz"] : [..."bcdfghjklmnpqrstvwxyzß"];
  return new Set([...single, ...(ONSETS[lang] || ONSETS.de)]);
}

/**
 * Find the vowel nuclei of a word. Known vowel groups stay together ("Miete",
 * "Bauer"), adjacent single vowels do not ("Bau-er").
 * @param {string} lower lowercased word
 * @param {string} lang language code ('de' or 'en')
 * @returns {Array<{start: number, end: number}>} nucleus ranges
 */
function nucleiOf(lower, lang) {
  const groups = VOWEL_GROUPS[lang] || VOWEL_GROUPS.de;
  const nuclei = [];
  for (let index = 0; index < lower.length; index++) {
    // A "y" inside a word is a vowel; at the start it is the consonant in
    // "Yoga" and "Yannis".
    const isVowel = NUCLEUS_LETTERS.has(lower[index])
      || (lower[index] === "y" && index > 0);
    if (!isVowel) continue;
    // The "u" in "qu" is part of the consonant, not a syllable nucleus.
    if (lower[index] === "u" && lower[index - 1] === "q") continue;
    let length = 1;
    for (const group of groups) {
      if (lower.startsWith(group, index)) {
        length = group.length;
        break;
      }
    }
    nuclei.push({ start: index, end: index + length });
    index += length - 1;
  }
  return nuclei;
}

/**
 * Split a word into readable syllables: from the dictionary when it lists the
 * word, otherwise with a deterministic rule set:
 * - a single consonant between vowels opens the next syllable ("le-sen"),
 * - a doubled consonant is halved ("kom-men"),
 * - a consonant cluster that is a valid onset moves as a whole ("Stra-ße"),
 * - otherwise only the last consonant opens the next syllable ("Fens-ter").
 *
 * Words with fewer than two vowel groups stay whole. Joining the result always
 * reproduces the input word exactly.
 *
 * @param {string} word word in any casing; punctuation is handled by the caller
 * @param {string} [lang] language code ('de' or 'en')
 * @returns {string[]} syllables in order, at least one for a non-empty word
 */
export function splitSyllables(word, lang = "de") {
  const source = String(word ?? "");
  if (!source) return [];
  const lower = source.toLowerCase();
  const listed = (DICTIONARIES[lang] || DICTIONARIES.de).get(lower);
  if (listed) {
    // The dictionary is lowercase; slice the source so casing survives.
    let offset = 0;
    return listed.map((syllable) => source.slice(offset, offset += syllable.length));
  }
  const nuclei = nucleiOf(lower, lang);
  if (nuclei.length < 2) return [source];

  const onsets = onsetSet(lang);
  const cuts = [];
  for (let index = 0; index < nuclei.length - 1; index++) {
    const clusterStart = nuclei[index].end;
    const cluster = lower.slice(clusterStart, nuclei[index + 1].start);
    if (!cluster) {
      // Two nuclei with no consonant between them are two syllables ("Bau-er").
      cuts.push(clusterStart);
      continue;
    }
    let cut;
    const doubled = [...cluster].every((letter) => letter === cluster[0]);
    if (cluster.length === 1) {
      cut = clusterStart;
    } else if (doubled) {
      cut = clusterStart + Math.floor(cluster.length / 2);
    } else if (lang === "en" && (cluster === "ck" || cluster.endsWith("tch"))) {
      // English keeps these endings in the previous syllable:
      // "watch-ing", "kitch-en", "chick-en".
      cut = clusterStart + cluster.length;
    } else if (onsets.has(cluster)) {
      cut = clusterStart;
    } else {
      const inseparable = INSEPARABLE_ONSETS[lang] || INSEPARABLE_ONSETS.de;
      const suffix = inseparable.find((unit) => cluster.length > unit.length && cluster.endsWith(unit));
      // Move a trailing digraph as a unit ("Zauberschule" -> "Zau-ber-schu-le",
      // "Mädchen" -> "Mäd-chen"). Otherwise only the last consonant opens the
      // next syllable, so "nst" keeps the "s" in the first syllable
      // ("Fens-ter") instead of forming "Fen-ster".
      cut = suffix
        ? clusterStart + cluster.length - suffix.length
        : clusterStart + cluster.length - 1;
    }
    cuts.push(cut);
  }

  const syllables = [];
  let start = 0;
  for (const cut of cuts) {
    if (cut <= start) continue;
    syllables.push(source.slice(start, cut));
    start = cut;
  }
  syllables.push(source.slice(start));
  return syllables.filter((syllable) => syllable.length > 0);
}

/**
 * Tokenize one syllable into sound units, preserving the original spelling.
 * Each syllable is tokenized on its own so a digraph never spans a syllable
 * boundary that the splitter chose.
 * @param {string} syllable syllable text
 * @param {string[]} specials multi-character sounds of the language
 * @param {{consonants: Iterable<string>, vowels: Iterable<string>, specials: Iterable<string>}} selection
 * @param {boolean} markUnknown whether missing units get the unknown flag
 * @returns {Array<{text: string, unknown: boolean}>} units
 */
function unitsOfSyllable(syllable, specials, selection, markUnknown) {
  const units = tokenizeWord(syllable.toLowerCase(), specials);
  const result = [];
  let offset = 0;
  for (const unit of units) {
    const text = syllable.slice(offset, offset + unit.length);
    result.push({
      text,
      unknown: markUnknown && !isUnitAllowed(unit, selection),
    });
    offset += unit.length;
  }
  return result;
}

/**
 * Build the render tree for one reading text.
 *
 * Words are split into syllables when `syllableColors` is on; every syllable
 * carries its index so the renderer can alternate colours. With
 * `markUnknown`, every sound unit the selection does not allow is flagged so
 * the story renderer can underline it. Text without word characters (spaces,
 * punctuation) is returned verbatim.
 *
 * @param {string} text raw text
 * @param {object} [options]
 * @param {string} [options.lang] language code ('de' or 'en')
 * @param {{consonants?: Iterable<string>, vowels?: Iterable<string>, specials?: Iterable<string>}} [options.selection]
 * @param {boolean} [options.syllableColors] split words into syllables
 * @param {boolean} [options.markUnknown] flag units the selection lacks
 * @returns {Array<{type: 'text', text: string}|{type: 'word', text: string, syllables: Array<{index: number, text: string, units: Array<{text: string, unknown: boolean}>}>}>} tokens
 */
export function buildReadingText(text, { lang = "de", selection = {}, syllableColors = false, markUnknown = false } = {}) {
  const source = String(text ?? "");
  const tokens = [];
  let last = 0;

  const pushText = (value) => {
    if (value) tokens.push({ type: "text", text: value });
  };

  for (const match of source.matchAll(WORD_PATTERN)) {
    pushText(source.slice(last, match.index));
    const word = match[0];
    const syllables = syllableColors ? splitSyllables(word, lang) : [word];
    const { specials } = getSoundsForLanguage(lang);
    tokens.push({
      type: "word",
      text: word,
      syllables: syllables.map((syllable, index) => ({
        index,
        text: syllable,
        units: unitsOfSyllable(syllable, specials, selection, markUnknown),
      })),
    });
    last = match.index + word.length;
  }
  pushText(source.slice(last));
  return tokens;
}
