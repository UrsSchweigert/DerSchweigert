// Search over the compendium: pure, no DOM. A query is split into words and an entry matches when
// every word is found, as a word start, in its title, keywords, headings or text. Accents and case
// are ignored (ä = a, ß = ss) so a child typing "bruche" or "Brueche"-style guesses still lands, and
// a word of five letters or more tolerates one typo in a title or keyword.

/** Lower-case, accents stripped, ß as ss: the form words are compared in. */
export function fold(text) {
  return String(text).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function words(text) {
  return fold(text).split(/[^a-z0-9]+/).filter(Boolean);
}

/** The readable text of a block list: headings, paragraphs and list items, with `$math$` and markup dropped. */
export function blockText(blocks) {
  const plain = s => String(s).replace(/\$[^$]*\$/g, ' ').replace(/\*+/g, '');
  const out = { headings: [], body: [] };
  for (const b of blocks ?? []) {
    if (b.t === 'h') out.headings.push(plain(b.text));
    else if (b.t === 'table') out.body.push(...(b.head ?? []).map(plain), ...(b.rows ?? []).flat().map(plain));
    else if (typeof b.text === 'string') out.body.push(plain(b.text));
    else if (Array.isArray(b.items)) out.body.push(...b.items.map(plain));
    if (typeof b.caption === 'string') out.body.push(plain(b.caption));
  }
  return out;
}

const WEIGHT = { title: 8, keyword: 6, heading: 3, body: 1 };

function withinOne(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

/** Builds the index once: one record per entry holding the folded words of every searchable field. */
export function buildIndex(entries) {
  return entries.map(entry => {
    const fields = { title: [], keyword: [], heading: [], body: [] };
    for (const lang of Object.keys(entry.title)) fields.title.push(...words(entry.title[lang]));
    for (const list of Object.values(entry.keywords ?? {})) for (const k of list) fields.keyword.push(...words(k));
    for (const blocks of Object.values(entry.body ?? {})) {
      const text = blockText(blocks);
      text.headings.forEach(h => fields.heading.push(...words(h)));
      text.body.forEach(b => fields.body.push(...words(b)));
    }
    for (const k of Object.keys(fields)) fields[k] = [...new Set(fields[k])];
    return { entry, fields };
  });
}

function scoreWord(word, fields) {
  let best = 0;
  for (const [field, list] of Object.entries(fields)) {
    for (const w of list) {
      let hit = w === word ? 1 : w.startsWith(word) ? 0.8 : 0;
      if (!hit && word.length >= 5 && (field === 'title' || field === 'keyword') && withinOne(word, w)) hit = 0.5;
      best = Math.max(best, hit * WEIGHT[field]);
    }
  }
  return best;
}

/** Entries matching every word of `query`, best first (ties keep the entry order). Empty query: no results. */
export function search(index, query) {
  const terms = words(query);
  if (!terms.length) return [];
  const hits = [];
  index.forEach(({ entry, fields }, order) => {
    let total = 0;
    for (const term of terms) {
      const s = scoreWord(term, fields);
      if (s === 0) return;
      total += s;
    }
    hits.push({ entry, score: total, order });
  });
  return hits.sort((a, b) => b.score - a.score || a.order - b.order).map(h => h.entry);
}
