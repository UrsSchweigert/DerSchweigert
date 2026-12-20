// The compendium's entries: the canonical metadata (entries/spec.js) joined by id to the content the writers
// keep in entries/part-*.js. German is the authoring language and every entry has an English body too; the
// reader's language picks which one shows. AUTHORING.md says how an entry is written.
//
// Content fields (per id):  keywords {de, en}, related [ids], body {de, en} (block lists, see render.js)
// Blocks: lead, h, p, math, list, steps, pitfalls, fig, table, try, note. Text may hold `$tex$` (KaTeX),
// `**bold**` and `*italic*`.
import { SPEC } from './entries/spec.js';
import { CONTENT_A } from './entries/part-a.js';
import { CONTENT_B } from './entries/part-b.js';
import { CONTENT_C } from './entries/part-c.js';
import { CONTENT_D } from './entries/part-d.js';
import { CONTENT_E } from './entries/part-e.js';
import { CONTENT_F } from './entries/part-f.js';
import { CONTENT_G } from './entries/part-g.js';
import { CONTENT_H } from './entries/part-h.js';

export const CONTENT = Object.freeze([
  ...CONTENT_A, ...CONTENT_B, ...CONTENT_C, ...CONTENT_D, ...CONTENT_E, ...CONTENT_F, ...CONTENT_G, ...CONTENT_H,
]);

const BY_CONTENT = new Map(CONTENT.map(c => [c.id, c]));

/** The entries that have content so far, in the order of the spec. (Every spec entry must have content: a test says so.) */
export const ENTRIES = Object.freeze(SPEC.filter(s => BY_CONTENT.has(s.id)).map(s => {
  const c = BY_CONTENT.get(s.id);
  return Object.freeze({
    ...s,
    keywords: c.keywords,
    related: Object.freeze((c.related ?? []).map(id => ({ id }))),
    body: c.body,
  });
}));

const BY_ID = new Map(ENTRIES.map(entry => [entry.id, entry]));
export const entryById = id => BY_ID.get(id) ?? null;

// The two pages that belong to the whole book rather than to a school year close the index.
const LAST = ['c0-glossar', 'c0-fehlerindex'];

/**
 * The index order: by the school year an entry first matters in, then the glossary and the mistakes overview at the very
 * end. Array.sort is stable, so entries of the same year keep the spec's order; within a year the reference pages
 * (campaign 0) come after the campaign entries.
 */
export const byFirstYear = entries => [...entries].sort((a, b) => (LAST.includes(a.id) - LAST.includes(b.id))
  || a.grade[0] - b.grade[0] || (a.campaign === 0) - (b.campaign === 0));
