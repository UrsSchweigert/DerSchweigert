import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import katex from './vendor/katex/katex.esm.js';
import { ENTRIES, entryById, CONTENT, byFirstYear } from './entries.js';
import { SPEC, SPEC_IDS } from './entries/spec.js';
import { FIGURES, figureSvg } from './figures.js';
import { buildIndex, search, fold, blockText } from './search.js';
import { suggestEntries } from './suggest.js';
import { compendiumAccess } from './access.js';
import { createTrial, TRIAL_MS } from './trial.js';
import { renderBlocks, richText } from './render.js';

const read = rel => readFileSync(new URL(rel, import.meta.url), 'utf8');
const LANGS = ['de', 'en'];

// ---- the entries themselves -------------------------------------------------------------------

function* textsOf(entry) {
  for (const lang of Object.keys(entry.body)) {
    for (const b of entry.body[lang]) {
      if (typeof b.text === 'string') yield b.text;
      if (typeof b.caption === 'string') yield b.caption;
      if (typeof b.solution === 'string') yield b.solution;
      for (const item of b.items ?? []) yield item;
      for (const cell of (b.rows ?? []).flat()) yield cell;
      // A table's corner header cell is empty on purpose, so only non-empty headers are texts.
      for (const cell of b.head ?? []) if (cell !== '') yield cell;
    }
  }
}

test('entries are well formed and their ids are unique', () => {
  assert.equal(new Set(ENTRIES.map(e => e.id)).size, ENTRIES.length);
  assert.equal(new Set(SPEC_IDS).size, SPEC_IDS.length);
  for (const e of ENTRIES) {
    assert.match(e.id, /^c[0-3]-[a-z0-9-]+$/, e.id);
    assert.ok(e.grade[0] >= 1 && e.grade[1] >= e.grade[0] && e.grade[1] <= 13, `${e.id} grade`);
    assert.ok([0, 1, 2, 3].includes(e.campaign), `${e.id} campaign`);
    assert.ok(e.title.de && e.title.en, `${e.id} has a title in both languages`);
    for (const lang of LANGS) {
      assert.ok(e.keywords[lang]?.length >= 8, `${e.id} needs at least 8 ${lang} search words`);
      assert.ok(e.body[lang]?.length > 4, `${e.id} has a ${lang} body`);
    }
    assert.ok(e.related.length >= 2, `${e.id} links to at least two other entries`);
    for (const r of e.related) assert.ok(SPEC_IDS.includes(r.id), `${e.id} links to unknown ${r.id}`);
    assert.ok(!e.related.some(r => r.id === e.id), `${e.id} links to itself`);
  }
});

test('every entry of the spec has content, and no content lacks a spec', () => {
  assert.deepEqual(ENTRIES.map(e => e.id), SPEC_IDS, 'missing: ' + SPEC_IDS.filter(id => !entryById(id)).join(', '));
  for (const c of CONTENT) assert.ok(SPEC_IDS.includes(c.id), `${c.id} is not in entries/spec.js`);
  assert.equal(new Set(CONTENT.map(c => c.id)).size, CONTENT.length, 'an id has content twice');
});

test('German and English tell the same story: same blocks, same figures, same tasks', () => {
  const shape = blocks => blocks.map(b => b.t === 'fig' ? `fig:${b.id}:${JSON.stringify(b.args, (k, v) => typeof v === 'string' && k !== 'kind' && /[a-zäöüß]{3}/i.test(v) ? '' : v)}`  // label words are translated, numbers are not
    : b.t === 'math' ? `math:${b.tex.replace(/\\text\{[^}]*\}/g, '\\text{}').replace(/\{,\}/g, '.')}`  // words inside \text{} and the decimal comma are translated
      : b.t === 'table' ? `table:${b.head.length}x${b.rows.length}`
      : b.t === 'try' ? `try:${b.items.length}` : b.t);
  for (const e of ENTRIES) {
    assert.deepEqual(shape(e.body.en), shape(e.body.de), `${e.id}: the English body differs in structure from the German`);
    const tries = e.body.de.filter(b => b.t === 'try');
    assert.equal(tries.length, 1, `${e.id} has exactly one try block`);
    assert.equal(tries[0].items.length, 3, `${e.id} has three try tasks`);
    assert.equal(e.body.de[0].t, 'lead', `${e.id} starts with a lead`);
    assert.equal(e.body.en[0].t, 'lead');
  }
});

test('no text is left empty or unfinished', () => {
  for (const e of ENTRIES) for (const text of textsOf(e)) {
    assert.ok(text.trim().length > 0, `${e.id}: empty text`);
    assert.doesNotMatch(text, /TODO|FIXME|XXX|lorem|\?\?\?/i, `${e.id}: unfinished text "${text}"`);
    assert.doesNotMatch(text, /<[a-z/][^>]*>/i, `${e.id}: HTML in text "${text}"`);
  }
});

test('every formula parses with the real KaTeX', () => {
  let checked = 0;
  for (const e of ENTRIES) {
    for (const b of Object.values(e.body).flat()) {
      if (b.t === 'math') { katex.renderToString(b.tex, { throwOnError: true, displayMode: true }); checked++; }
    }
    for (const text of textsOf(e)) {
      const dollars = text.split('$').length - 1;
      assert.equal(dollars % 2, 0, `${e.id}: unbalanced $ in "${text}"`);
      for (const m of text.matchAll(/\$([^$]+)\$/g)) { katex.renderToString(m[1], { throwOnError: true }); checked++; }
    }
  }
  assert.ok(checked > 10);
});

test('every figure an entry asks for exists and draws', () => {
  for (const e of ENTRIES) {
    for (const b of Object.values(e.body).flat().filter(x => x.t === 'fig')) {
      const svg = figureSvg(b.id, b.args);
      assert.ok(svg, `${e.id}: unknown figure ${b.id}`);
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
      assert.match(svg, /role="img" aria-label="[^"]+"/, 'a figure carries a description');
    }
  }
});

test('the sums in the first entry are right', () => {
  // The worked numbers are the content; a typo there teaches a child something wrong.
  const text = [...textsOf(entryById('c1-subtraktion'))].join(' ');
  for (const [a, b, r] of [[8, 3, 5], [15, 7, 8], [9, 4, 5], [13, 6, 7], [12, 7, 5], [10, 4, 6]]) {
    assert.equal(a - b, r);
  }
  assert.match(text, /8 − 3 = \*\*5\*\*/);
  assert.match(text, /15 − 7 = \*\*8\*\*/);
  assert.match(text, /5 · 7 · 7/);
});

// ---- figures ----------------------------------------------------------------------------------

test('figures refuse non-numbers instead of building markup from them', () => {
  assert.throws(() => FIGURES.apples({ total: '8"><script>', crossed: 1 }), RangeError);
  assert.throws(() => FIGURES.numberLine({ min: 0, max: NaN }), RangeError);
  assert.equal(figureSvg('nope', {}), null);
  assert.equal(figureSvg('constructor', {}), null);
});

test('the newer figures draw, stay inside their picture and refuse bad numbers', () => {
  const samples = [
    ['hundredChart', { upTo: 60, step: 5 }], ['placeValue', { counts: [2, 4, 7] }], ['balance', { left: '?+4', right: '10', tilt: 0 }],
    ['areaSplit', { a: 13, b: 14, cutA: 10 }], ['areaSplit', { a: 7, b: 6, cutA: 5, cutB: 3 }], ['fractionLine', { d: 4, max: 2, marks: [1, 3, 6] }],
    ['improper', { parts: 4, filled: 5 }], ['fractionProduct', { n1: 2, d1: 3, n2: 3, d2: 4 }], ['pythagoras', { a: 3, b: 4 }],
    ['pythagoras', { a: 5, b: 12, areas: true }], ['cube', { n: 3 }], ['powerBars', { base: 2, upTo: 8 }], ['specialTriangle', { kind: 45 }],
    ['specialTriangle', { kind: 30, labels: { short: 'a', long: 'a√3', hyp: '2a' } }], ['protractor', { deg: 50 }], ['exteriorAngle', { a: 50, c: 60 }],
    ['rotation', { deg: -90 }], ['rotation', { deg: 270 }], ['expLog', { base: 2 }], ['expLog', { base: 3 }],
    ['unitCircle', { deg: 150, ref: true, arc: true }], ['rightTriangle', { opposite: 'a', adjacent: 'b', hypotenuse: 'c', highlight: 'opposite', known: 'hypotenuse' }],
  ];
  for (const [id, args] of samples) {
    const svg = figureSvg(id, args);
    assert.ok(svg, `${id} exists`);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|<script|onerror/, id);
    assert.match(svg, /role="img" aria-label="[^"]+"/, id);
  }
  assert.throws(() => FIGURES.pythagoras({ a: 'x', b: 4 }), RangeError);
  assert.throws(() => FIGURES.exteriorAngle({ a: 100, c: 90 }), RangeError);
  assert.throws(() => FIGURES.expLog({ base: 10 }), RangeError);
  assert.doesNotMatch(FIGURES.balance({ left: '<img onerror=x>', right: '1' }), /<img/);   // the brackets are stripped, what is left is plain text
});

test('hop labels cannot carry markup', () => {
  const svg = FIGURES.numberLine({ min: 0, max: 10, hops: [{ from: 8, to: 5, label: '<img onerror=x>' }] });
  assert.doesNotMatch(svg, /<img|onerror/);
});

// ---- search -----------------------------------------------------------------------------------

const index = buildIndex(ENTRIES);
const ids = q => search(index, q).map(e => e.id);

test('search finds entries by title, keyword and body, in either language', () => {
  assert.ok(ids('minus').includes('c1-subtraktion'));
  assert.ok(ids('Kehrwert').includes('c2-brueche-mal-geteilt'));
  assert.ok(ids('reciprocal').includes('c2-brueche-mal-geteilt'));
  assert.ok(ids('subtraction').includes('c1-subtraktion'));
  assert.ok(ids('umkehraufgabe').includes('c1-subtraktion'));
});

test('search ignores case, accents and ß, and takes word beginnings', () => {
  assert.equal(fold('Brüche ÄÖÜ Straße'), 'bruche aou strasse');
  assert.ok(ids('BRUCHE').includes('c2-brueche-mal-geteilt'));
  assert.deepEqual(ids('brüche'), ids('BRUCHE'));
  assert.ok(ids('subtrak').includes('c1-subtraktion'));
});

test('search needs every word, tolerates one typo, and an empty query finds nothing', () => {
  assert.ok(!ids('minus kehrwert').includes('c1-subtraktion'));
  assert.ok(ids('subtraktin').includes('c1-subtraktion'));
  assert.deepEqual(ids(''), []);
  assert.deepEqual(ids('   '), []);
  assert.deepEqual(ids('qqqqq'), []);
});

test('maths and markup are not searchable text', () => {
  const [line] = blockText([{ t: 'p', text: 'Der Kehrwert von $\\frac45$ ist **gleich**.' }]).body;
  assert.doesNotMatch(line, /[$*]|frac/);
  assert.match(line, /Kehrwert/);
  assert.match(line, /gleich/);
  assert.deepEqual(ids('cdot'), []);          // TeX commands are not words a reader could look for
});

// ---- suggestions ------------------------------------------------------------------------------

test('the level-clear screen offers what the level teaches, and looks one level ahead', () => {
  assert.ok(suggestEntries(ENTRIES, { campaign: 1, level: 12 }).map(e => e.id).includes('c1-subtraktion'));
  assert.ok(!suggestEntries(ENTRIES, { campaign: 1, level: 9 }).map(e => e.id).includes('c1-subtraktion'));
  assert.ok(suggestEntries(ENTRIES, { campaign: 1, level: 9, nextLevel: true }).map(e => e.id).includes('c1-subtraktion'));
  assert.ok(suggestEntries(ENTRIES, { campaign: 2, level: 8 }).length > 0);
});

test('what was missed outranks where the player is, and a campaign never offers another one\'s entries', () => {
  const rank = suggestEntries(ENTRIES, { campaign: 2, level: 30, missed: ['div'] });
  assert.equal(rank[0].id, 'c2-brueche-mal-geteilt');
  assert.ok(suggestEntries(ENTRIES, { campaign: 3, level: 12, missed: ['-', 'mul'] }).every(e => e.campaign === 3));
  assert.equal(suggestEntries(ENTRIES, { campaign: 1, level: 5, missed: ['-'] })[0].id, 'c1-subtraktion');
  assert.equal(suggestEntries(ENTRIES, { campaign: 1, level: 12, limit: 0 }).length, 0);
});

test('review levels still offer an entry, but behind the level\'s own', () => {
  const fake = [
    { id: 'a', campaign: 1, levels: [[1, 5]], review: [[20, 30]] },
    { id: 'b', campaign: 1, levels: [[20, 25]], review: [] },
  ];
  assert.deepEqual(suggestEntries(fake, { campaign: 1, level: 22 }).map(e => e.id), ['b', 'a']);
});

// ---- access -----------------------------------------------------------------------------------

test('any purchase opens the compendium; the free levels alone do not', () => {
  assert.equal(compendiumAccess().granted, false);
  assert.equal(compendiumAccess({ premiumAccess: false, ownedProductIds: [] }).granted, false);
  assert.equal(compendiumAccess({ premiumAccess: true }).granted, true);                 // web subscription, or the app's full unlock
  assert.equal(compendiumAccess({ ownedProductIds: ['arithmoslayer_genius_unlock'] }).granted, true);
  assert.equal(compendiumAccess({ ownedProductIds: ['arithmoslayer_angles_unlock'] }).granted, true);
  assert.equal(compendiumAccess({ premiumAccess: 'yes' }).granted, false);               // only a real true counts
  assert.equal(compendiumAccess({ ownedProductIds: 'x' }).granted, false);
});

// ---- rendering (a small fake DOM: the build has no jsdom) --------------------------------------

function fakeDoc() {
  const node = (tag) => ({
    tag, className: '', children: [], innerHTML: '', _text: '',
    classList: { add(c) { this.owner.className += ` ${c}`; } },
    set textContent(v) { this._text = v; this.children = []; }, get textContent() { return this._text + this.children.map(c => c.textContent ?? c).join(''); },
    append(...xs) { this.children.push(...xs); }, appendChild(x) { this.children.push(x); return x; },
    replaceChildren() { this.children = []; },
  });
  return { createElement(tag) { const n = node(tag); n.classList.owner = n; return n; } };
}
const walk = (n, f) => { f(n); (n.children ?? []).forEach(c => typeof c === 'object' && walk(c, f)); };

test('text becomes text nodes: markup in an entry cannot become elements', () => {
  const doc = fakeDoc();
  const p = doc.createElement('p');
  richText(doc, p, 'a <img src=x onerror=alert(1)> **b** *c*', null);
  const tags = []; walk(p, n => tags.push(n.tag));
  assert.deepEqual(tags.filter(Boolean), ['p', 'strong', 'em']);
  assert.ok(p.children.some(c => typeof c === 'string' && c.includes('<img src=x')), 'the angle brackets stay literal text');
});

test('maths falls back to its source when KaTeX is missing or throws', () => {
  const doc = fakeDoc();
  const p = doc.createElement('p');
  richText(doc, p, 'so $\\frac12$ ist', null);
  assert.equal(p.children[1].textContent, '\\frac12');
  const q = doc.createElement('p');
  richText(doc, q, 'so $\\frac12$ ist', { render() { throw new Error('bad'); } });
  assert.equal(q.children[1].textContent, '\\frac12');
  const ok = doc.createElement('p');
  let seen = null;
  richText(doc, ok, '$x$', { render(tex, target, opts) { seen = { tex, opts }; } });
  assert.equal(seen.tex, 'x');
  assert.equal(seen.opts.trust, false);
});

test('a whole entry renders; unknown blocks and figures are skipped, not shown broken', () => {
  const doc = fakeDoc();
  const into = doc.createElement('div');
  const entry = entryById('c1-subtraktion');
  renderBlocks(doc, into, [...entry.body.de, { t: 'wat' }, { t: 'fig', id: 'nope' }], { katex: null, labels: { tryIt: 'T', solution: 'S' } });
  const tags = []; walk(into, n => tags.push(n.tag));
  assert.ok(tags.includes('figure') && tags.includes('details') && tags.includes('ol'));
  assert.equal(tags.filter(t => t === 'figure').length, entry.body.de.filter(b => b.t === 'fig').length);
});

// ---- markup, strings, placement -----------------------------------------------------------------

test('the book sits left of the story button, and the end screens carry an offer slot', () => {
  const html = read('../../index.html');
  const top = html.slice(html.indexOf('<div id="top-bar">'));
  assert.ok(top.indexOf('id="btn-compendium"') > -1 && top.indexOf('id="btn-compendium"') < top.indexOf('id="btn-replay-intro"'));
  for (const id of ['compendium', 'compendium-body', 'compendium-search', 'compendium-search-row', 'compendium-back',
    'compendium-close', 'compendium-title', 'compendium-trial', 'level-clear-compendium', 'game-over-compendium']) {
    assert.equal(html.split(`id="${id}"`).length - 1, 1, `#${id} appears once`);
  }
  assert.match(html, /<link rel="stylesheet" href="game\/compendium\/compendium\.css">/);
});

test('the book button has the story button\'s frame, so the two sit side by side', () => {
  const rule = read('compendium.css').match(/^#top-bar #btn-compendium \{([^}]*)\}/m)?.[1];
  assert.ok(rule, 'the book button rule is missing');
  assert.match(rule, /width:\s*44px;/);
  assert.match(rule, /height:\s*44px;/);
  assert.match(rule, /border-radius:\s*50%;/);
});

test('every compendium string exists in both languages', () => {
  const src = read('../i18n.js');
  const keys = [...src.matchAll(/'(compendium\.[\w.]+)':\s*\{([\s\S]*?)\},\s*\n/g)];
  assert.ok(keys.length >= 20);
  for (const [, key, body] of keys) for (const lang of LANGS) assert.match(body, new RegExp(`${lang}:\\s*'[^']+'`), `${key} (${lang})`);
  const used = new Set([...read('compendium.js').matchAll(/t\(`?'?(compendium\.[a-zA-Z0-9.${}]+)/g)].map(m => m[1]));
  for (const key of used) {
    if (key.includes('${')) continue;
    assert.ok(keys.some(k => k[1] === key), `${key} is used but not defined`);
  }
});

test('KaTeX is self-hosted: no remote URL in the loader, the stylesheet or the markup', () => {
  for (const f of ['compendium.js', 'wiring.js', 'compendium.css', 'vendor/katex/katex.min.css']) {
    assert.doesNotMatch(read(f), /https?:\/\/(?!www\.w3\.org)/, f);
  }
  assert.match(read('compendium.js'), /import\('\.\/vendor\/katex\/katex\.esm\.js'\)/);
});

test('the book joins the game\'s modal trap, or it would sit under a level-clear card\'s inert rule and take no clicks', () => {
  assert.match(read('../main.js'), /createCompendiumWiring\(\{[^}]*registerOverlay:\s*gameplayModalFocus\.registerOverlay/);
  assert.match(read('wiring.js'), /registerOverlay\?\.\(doc\.getElementById\('compendium'\)\)/);
});

// ---- the free minute ----------------------------------------------------------------------------

test('the preview is one minute, and a fresh one starts each time the book opens', () => {
  assert.equal(TRIAL_MS, 60_000);
  const timers = [];
  let expired = 0;
  const trial = createTrial({ onExpire: () => { expired++; },
    setTimer: (fn, ms) => { timers.push({ fn, ms, live: true }); return timers.length - 1; },
    clearTimer: id => { timers[id].live = false; } });
  trial.start();
  assert.equal(timers[0].ms, 60_000);
  assert.ok(trial.isRunning() && !trial.isExpired());
  timers[0].fn();                                   // the free time runs out
  assert.equal(expired, 1);
  assert.ok(!trial.isRunning() && trial.isExpired());
  trial.start();                                    // opened again: a new short spell, no longer expired
  assert.ok(trial.isRunning() && !trial.isExpired());
  assert.equal(timers.length, 2);
});

test('closing the book stops the clock without a notice, and restarting never leaves two clocks', () => {
  const timers = [];
  let expired = 0;
  const trial = createTrial({ onExpire: () => { expired++; },
    setTimer: fn => { timers.push({ fn, live: true }); return timers.length - 1; },
    clearTimer: id => { timers[id].live = false; } });
  trial.start(); trial.start();
  assert.deepEqual(timers.map(t => t.live), [false, true]);
  trial.stop();
  assert.ok(!timers[1].live && !trial.isRunning());
  assert.equal(expired, 0);
  trial.stop();                                     // stopping twice is harmless
});

test('the offer on the end screens no longer waits for a purchase', () => {
  const src = read('wiring.js');
  assert.doesNotMatch(src.slice(src.indexOf('async offer(')), /access\(\)/);
});

test('the index lists entries by the school year they first matter in', () => {
  const order = byFirstYear(ENTRIES);
  assert.equal(order.length, ENTRIES.length);
  for (let i = 1; i < order.length; i++) assert.ok(order[i - 1].grade[0] <= order[i].grade[0], `${order[i - 1].id} before ${order[i].id}`);
  // Same year: campaign entries keep the spec's order and the reference pages follow them.
  const year1 = order.filter(e => e.grade[0] === 1).map(e => e.id);
  assert.deepEqual(year1.slice(-2), ['c0-glossar', 'c0-fehlerindex']);
  assert.deepEqual(year1.slice(0, 3), ['c1-zahlen', 'c1-addition', 'c1-subtraktion']);
});
