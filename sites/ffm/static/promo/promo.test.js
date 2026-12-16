// promo.test.js — regression tests for the /promo/ landing page.
//
// Run with: node --test sites/ffm/static/promo/promo.test.js
//
// The page ships under a strict CSP and has to stay a single static German
// document with one external script, so these tests fail loudly when any of
// that drifts. No dependencies beyond node builtins.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, normalize } from 'node:path';

import { DICTIONARY, SUPPORTED_LOCALES, DEFAULT_LOCALE, STORAGE_KEY, splitRanges } from './promo.js';
import { setLocale as setGameLocale, t as gameT } from '../game/i18n.js';

const here = dirname(fileURLToPath(import.meta.url));
// sites/ffm/static is the web root, so "/game/…" resolves below it.
const webRoot = normalize(join(here, '..'));

const read = (name) => readFileSync(join(here, name), 'utf8');
const html = read('index.html');
const css = read('promo.css');
const js = read('promo.js');

// Escapes every regex metacharacter, backslash included, so a path can be
// matched literally. Escaping only the dot (the obvious case for asset paths)
// is incomplete sanitization: a backslash or any other metacharacter would
// still change the pattern's meaning.
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&apos;': "'",
  '&nbsp;': '\u00a0',
  '&ndash;': '–',
  '&mdash;': '—',
  '&shy;': '\u00ad',
  '&#39;': "'",
};

function decodeEntities(value) {
  return value
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp|ndash|mdash|shy|#39);/g, (match) => ENTITIES[match])
    .replace(/\s+/g, ' ')
    .trim();
}

/** `<span class="nb">1–2</span>` is a line-break guard, not content. */
function stripNoBreak(value) {
  return value.replace(/<span class="nb">|<\/span>/g, '');
}

/** Every i18n key referenced from the markup, by attribute flavour. */
function collectI18nKeys() {
  const keys = { text: [], ariaLabel: [], title: [], placeholder: [] };
  const pattern = /\bdata-i18n(-aria-label|-title|-placeholder)?="([^"]*)"/g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const flavour = match[1];
    const key = match[2];
    if (!key) continue;
    if (flavour === '-aria-label') keys.ariaLabel.push(key);
    else if (flavour === '-title') keys.title.push(key);
    else if (flavour === '-placeholder') keys.placeholder.push(key);
    else keys.text.push(key);
  }
  return keys;
}

const i18nKeys = collectI18nKeys();
const referencedKeys = new Set([
  ...i18nKeys.text,
  ...i18nKeys.ariaLabel,
  ...i18nKeys.title,
  ...i18nKeys.placeholder,
]);

// --- dictionary ---------------------------------------------------------

test('dictionary defines exactly the two supported locales', () => {
  assert.deepEqual(SUPPORTED_LOCALES, ['de', 'en']);
  assert.equal(DEFAULT_LOCALE, 'de');
  // Shared with the game (game/i18n.js) and the only key the privacy policy lists.
  assert.equal(STORAGE_KEY, 'ffm_locale');

  for (const [key, entry] of Object.entries(DICTIONARY)) {
    const locales = Object.keys(entry).sort();
    assert.deepEqual(locales, ['de', 'en'], `key "${key}" must define exactly de and en`);
    for (const locale of locales) {
      const value = entry[locale];
      assert.equal(typeof value, 'string', `${key}.${locale} must be a string`);
      assert.ok(value.trim().length > 0, `${key}.${locale} must not be empty`);
    }
  }
});

test('every data-i18n key in index.html exists in the dictionary', () => {
  const missing = [...referencedKeys].filter((key) => !(key in DICTIONARY));
  assert.deepEqual(missing, [], `markup uses keys missing from promo.js: ${missing.join(', ')}`);
});

test('no dictionary key is unused', () => {
  const unused = Object.keys(DICTIONARY).filter((key) => !referencedKeys.has(key));
  assert.deepEqual(unused, [], `dictionary keys not used in index.html: ${unused.join(', ')}`);
});

test('markup carries the German copy verbatim, so no-JS visitors see German', () => {
  const pattern = /<([a-z][a-z0-9]*)\b([^>]*\bdata-i18n="([^"]+)"[^>]*)>((?:[^<]|<span class="nb">|<\/span>)*)<\/\1>/g;
  const checked = new Set();
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const [, , , key, text] = match;
    const expected = DICTIONARY[key].de;
    const actual = decodeEntities(stripNoBreak(text));
    assert.equal(actual, expected, `markup text for "${key}" drifts from the de dictionary value`);
    checked.add(key);
  }
  // Leaf-element coverage: the big text blocks must all have been compared.
  for (const key of referencedKeys) {
    if (i18nKeys.text.includes(key)) {
      assert.ok(checked.has(key), `"${key}" is not a leaf element that the test can verify`);
    }
  }
});

test('German uses comma decimals, English uses dot decimals', () => {
  assert.ok(html.includes('1,99 EUR'), 'German markup must show 1,99 EUR');
  assert.ok(html.includes('2,99 EUR'), 'German markup must show 2,99 EUR');
  assert.equal(DICTIONARY['prices.web.price'].en, 'EUR 1.99');
  assert.equal(DICTIONARY['prices.app.price'].en, 'EUR 2.99');

  const offenders = [];
  for (const [key, entry] of Object.entries(DICTIONARY)) {
    if (key === 'prices.web.price' || key === 'prices.app.price') continue;
    if (/1[.,]99(?!\d)/.test(entry.de) || /2[.,]99(?!\d)/.test(entry.de)) {
      if (!/1,99|2,99/.test(entry.de)) offenders.push(`${key}.de`);
    }
    if (/1,99|2,99/.test(entry.en)) offenders.push(`${key}.en`);
  }
  assert.deepEqual(offenders, [], `wrong decimal separator in: ${offenders.join(', ')}`);
});

// --- CSP / scripting ----------------------------------------------------

test('exactly one script tag, external, and no inline handlers or javascript: URLs', () => {
  const scriptTags = html.match(/<script\b[^>]*>/gi) || [];
  assert.equal(scriptTags.length, 2, 'the page must ship exactly two <script> tags: promo.js and Umami');
  assert.match(scriptTags[0], /\bsrc="\/promo\/promo\.js"/, 'the first script must load /promo/promo.js');
  assert.match(scriptTags[0], /\btype="module"/, 'promo.js is an ES module and must load as one');

  assert.deepEqual(html.match(/<script(?![^>]*\bsrc=)[^>]*>/gi) || [], [], 'no inline <script> blocks allowed');
  assert.deepEqual(html.match(/\son[a-z]+\s*=/gi) || [], [], 'no inline event handlers allowed');
  assert.ok(!/javascript:/i.test(html), 'no javascript: URLs allowed');
  assert.ok(!/<style\b/i.test(html), 'styles belong in promo.css, not a <style> block');
  assert.ok(!/style="/i.test(html), 'no inline style attributes');
});

test('the Facebook follow call to action links to the Page, safely, with the logo inline', () => {
  const FB = 'https://www.facebook.com/profile.php?id=61596637234356';
  const links = [...html.matchAll(/<a\b[^>]*href="(https:\/\/www\.facebook\.com\/[^"]*)"[^>]*>/g)];
  assert.ok(links.length >= 2, 'the follow section and the footer both link to the Page');
  for (const [tag, href] of links) {
    assert.equal(href, FB, 'every Facebook link goes to the one public Page');
    assert.match(tag, /\btarget="_blank"/);
    assert.match(tag, /\brel="noopener noreferrer"/, 'external links must not hand over window.opener');
  }
  const section = html.match(/<section[^>]*id="folgen"[\s\S]*?<\/section>/)[0];
  assert.match(section, /data-i18n="follow\.title"/);
  assert.match(section, /data-i18n="follow\.cta"/);
  assert.match(section, /data-i18n-aria-label="follow\.aria"/);
  assert.match(section, /<svg class="btn-logo"[^>]*aria-hidden="true"/, 'the logo is decorative; the button text names the action');
  // Inline SVG on purpose: a hosted logo or the Facebook plugin would be a third-party request (privacy, GDPR).
  assert.ok(!/<img[^>]+facebook/i.test(html) && !/connect\.facebook\.net|facebook\.com\/tr|fbcdn/.test(html), 'no Facebook plugin, pixel or hosted asset');
});

test('every asset reference is root-absolute, allow-listed or an anchor', () => {
  // The page is served at "/" and at "/promo" (CloudFront viewer-request
  // rewrite keeps the browser URL), so a bare relative "promo.css" resolves to
  // "/promo.css" or "/promo/promo.css" depending on the entry point — one of
  // them always 403s. Every reference therefore has to be root-absolute.
  const urls = new Set();
  for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) urls.add(match[1]);
  for (const match of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) urls.add(match[1]);
  for (const match of html.matchAll(/<link\b[^>]*\bhref="([^"]+)"/g)) urls.add(match[1]);

  const allowedAbsolute = /^(?:https:\/\/arithmoslayer\.de\/|https:\/\/apps\.apple\.com\/|https:\/\/cloud\.umami\.is\/script\.js$|https:\/\/www\.facebook\.com\/profile\.php\?id=61596637234356$)/;
  const bad = [];
  for (const url of urls) {
    if (url.startsWith('#') || url.startsWith('mailto:')) continue;
    if (url.startsWith('/')) continue;
    if (allowedAbsolute.test(url)) continue;
    bad.push(url);
  }
  assert.deepEqual(bad, [], `bare relative URLs break at / and /promo: ${bad.join(', ')}`);
});

test('Umami visitor statistics: one allowed external script, restricted to the live domains', () => {
  const tag = html.match(/<script\b[^>]*cloud\.umami\.is[^>]*>/i)?.[0];
  assert.ok(tag, 'the Umami script tag is missing');
  assert.match(tag, /\bsrc="https:\/\/cloud\.umami\.is\/script\.js"/);
  assert.match(tag, /\bdefer\b/);
  assert.match(tag, /\bdata-website-id="[0-9a-f-]{36}"/);
  assert.match(tag, /\bdata-domains="arithmoslayer\.de,www\.arithmoslayer\.de"/,
    'without data-domains, localhost and the dev site would count as visitors');
});

test('the page loads its own CSS and JS from /promo/', () => {
  assert.match(html, /<link rel="stylesheet" href="\/promo\/promo\.css">/);
  assert.match(html, /<script src="\/promo\/promo\.js" type="module"><\/script>/);
  assert.ok(existsSync(join(here, 'promo.css')), '/promo/promo.css must exist');
  assert.ok(existsSync(join(here, 'promo.js')), '/promo/promo.js must exist');
});

test('every root-relative asset actually exists in the bucket', () => {
  const urls = new Set();
  for (const match of html.matchAll(/\b(?:src|href)="(\/[^"]*)"/g)) urls.add(match[1]);

  // /play is a server route (same handler as the game page), not a static file.
  const routes = new Set(['/play']);
  const missing = [];
  for (const url of urls) {
    if (routes.has(url)) continue;
    const clean = decodeURIComponent(url.split(/[?#]/)[0]);
    if (!existsSync(join(webRoot, clean))) missing.push(url);
  }
  assert.deepEqual(missing, [], `root-relative assets missing from sites/ffm/static: ${missing.join(', ')}`);
});

test('every <img> declares intrinsic size to avoid layout shift', () => {
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  assert.ok(imgs.length > 0, 'the page should use game art');
  const bad = imgs.filter((tag) => !/\bwidth="\d+"/.test(tag) || !/\bheight="\d+"/.test(tag));
  assert.deepEqual(bad, [], `images without width/height: ${bad.join('\n')}`);
  const badAlt = imgs.filter((tag) => !/\balt="/.test(tag));
  assert.deepEqual(badAlt, [], `images without alt: ${badAlt.join('\n')}`);
});

// --- structure ----------------------------------------------------------

test('required section anchors and navigation exist', () => {
  for (const id of ['hero', 'generationen', 'kunst', 'spiel', 'training', 'preise', 'familie', 'faq']) {
    assert.match(html, new RegExp(`id="${id}"`), `missing section #${id}`);
  }
  for (const anchor of ['#spiel', '#training', '#kunst', '#preise', '#familie', '#faq']) {
    assert.match(html, new RegExp(`href="${anchor}"`), `missing nav/anchor link to ${anchor}`);
  }
  assert.match(html, /href="\/play"/, 'a link to /play must exist');
  assert.match(html, /id="promo-lang-toggle"/, 'language toggle button is required');
  assert.match(html, /href="#main"/, 'skip link target is required');
});

test('document shell: one h1, German default, required meta', () => {
  assert.match(html, /<html lang="de" class="no-js">/, 'static HTML must declare German and no-js');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'exactly one h1');
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<meta name="description" content="[^"]{60,}"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/arithmoslayer\.de\/">/);
  assert.match(html, /<meta name="robots" content="index,follow">/);
  assert.match(html, /<meta name="theme-color" content="#0d1b2a">/);
  assert.match(html, /<link rel="icon" href="\/favicon\.png"/);
  assert.match(html, /<link rel="apple-touch-icon" href="\/apple-touch-icon\.png"/);
  assert.match(html, /<meta property="og:title"/);
  assert.match(html, /<meta property="og:description"/);
  assert.match(html, /<meta property="og:url" content="https:\/\/arithmoslayer\.de\/">/);
  assert.match(html, /<meta property="og:type" content="website">/);
  assert.match(html, /<meta property="og:locale" content="de_DE">/);
  assert.match(html, /<meta property="og:image" content="https:\/\/arithmoslayer\.de\/promo\/og-image\.png">/);
  assert.match(html, /<meta property="og:image:width" content="1200">/);
  assert.match(html, /<meta property="og:image:height" content="630">/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
  assert.match(html, /<meta name="twitter:image" content="https:\/\/arithmoslayer\.de\/promo\/og-image\.png">/);
  // Every og-image reference must carry the /promo/ directory.
  assert.equal(
    (html.match(/og-image\.png/g) || []).length,
    (html.match(/\/promo\/og-image\.png/g) || []).length,
    'og-image.png must be referenced as /promo/og-image.png',
  );
});

test('a patrol of walking fiends separates every two sections', () => {
  const sectionCloses = (html.match(/^    <\/section>$/gm) || []).length;
  const bands = [...html.matchAll(/<div class="patrol" aria-hidden="true">([\s\S]*?)<\/div>/g)];
  assert.equal(bands.length, sectionCloses - 1, 'one patrol band between every two sections');
  for (const [, body] of bands) {
    const fiends = [...body.matchAll(/class="patrol-fiend patrol-fiend--([a-e])"/g)];
    assert.ok(fiends.length >= 5, 'a patrol needs a visible row of fiends');
  }

  // Each fiend plays the game's eight-frame walk strip, mirrored to face right.
  assert.match(css, /\.patrol-fiend::before \{[^}]*background-size: 800% auto;/s);
  assert.match(css, /\.patrol-fiend::before \{[^}]*transform: scaleX\(-1\)/s);
  assert.match(css, /animation: patrol-walk 0\.88s linear infinite;/);
  assert.match(css, /@keyframes patrol-walk \{[\s\S]*?87\.5%,\s*100% \{\s*background-position-x: 100%;/);
  for (const sprite of ['set1-01', 'set1-08', 'set2-05', 'set3-04', 'set3-11']) {
    assert.match(css, new RegExp(`background-image: url\\('/game/fiend-walk/${sprite}\\.webp'\\)`));
  }

  // Reduced motion parks the patrol on frame one instead of emptying the band.
  assert.match(css,
    /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.patrol-fiend::before \{[^}]*animation: none !important/s);
});

test('body carries id="promo-root" for the production smoke test', () => {
  // deploy.yml greps the served "/" document for this marker.
  assert.match(html, /<body id="promo-root">/);
});

test('numeric ranges are kept together', () => {
  // German breaks "1–2" after the en dash, which is how "Level 1–/2" appears
  // at 320 px. Every range in the page body must sit in a .nb wrapper.
  const body = html.slice(html.indexOf('<body'));
  const ranges = [...body.matchAll(/\d+–\d+/g)];
  assert.ok(ranges.length > 5, 'the page should still state level ranges');
  const unwrapped = [];
  for (const match of ranges) {
    const before = body.slice(Math.max(0, match.index - 18), match.index);
    const after = body.slice(match.index + match[0].length, match.index + match[0].length + 8);
    if (!before.endsWith('<span class="nb">') || !after.startsWith('</span>')) unwrapped.push(match[0]);
  }
  assert.deepEqual(unwrapped, [], `ranges without <span class="nb">: ${unwrapped.join(', ')}`);
});

test('language toggle is an action, and hidden without JS', () => {
  assert.match(html, /id="promo-lang-toggle"/);
  const toggle = html.match(/<button id="promo-lang-toggle"[^>]*>/)[0];
  assert.ok(!/aria-pressed/.test(toggle), 'a language switch is not a toggle button state');
  assert.match(toggle, /aria-label="/, 'the toggle needs an accessible name');
  assert.match(css, /html\.no-js #promo-lang-toggle|(?<=\n)\.no-js #promo-lang-toggle/);
  assert.match(js, /classList\.remove\('no-js'\)/);
});

test('the comparison table is a reachable, announced scroll region', () => {
  const wrap = html.match(/<div class="table-wrap[^"]*"[^>]*>/)[0];
  assert.match(wrap, /tabindex="0"/);
  assert.match(wrap, /role="region"/);
  assert.match(wrap, /aria-label="[^"]+"/);
});

test('the skip link is fixed so it appears where focus is', () => {
  const block = css.match(/\.skip-link \{[^}]*\}/)[0];
  assert.match(block, /position: fixed/);
});

test('legal, support and pricing facts are present', () => {
  for (const href of [
    '/impressum.html',
    '/datenschutz.html',
    '/terms.html',
    '/cancel.html',
    '/widerruf.html',
    '/impressum.en.html',
    '/datenschutz.en.html',
    '/terms.en.html',
    // The app has its own policy and terms; the landing page sells the app, so
    // both are reachable from here without going through the web policy.
    '/datenschutz-app.html',
    '/agb-app.html',
    'mailto:info@derschweigert.de',
  ]) {
    assert.ok(html.includes(`href="${href}"`), `missing footer link ${href}`);
  }
  assert.ok(html.includes('arithmoslayer_full_unlock') === false, 'internal product id must not leak into copy');
  // The iOS app is live, so the one store URL on this page is the real
  // listing; Google Play stays a coming-soon marker until Android ships.
  assert.match(html, /href="https:\/\/apps\.apple\.com\/de\/app\/arithmo-slayer\/id6832570305"/);
  assert.ok(!/play\.google\.com/.test(html), 'no Play Store URL before the Android release');
  assert.match(html, /prices\.app\.iosBadge/);
  assert.match(html, /prices\.app\.androidBadge/);
});

// --- module + og image --------------------------------------------------

test('promo.js exports the dictionary and never touches the DOM at import time', () => {
  assert.equal(typeof DICTIONARY, 'object');
  assert.ok(Object.keys(DICTIONARY).length > 40, 'the dictionary should cover the whole page');
  assert.match(js, /export function setLocale/);
  assert.match(js, /localStorage/);
  assert.match(js, /prefers-reduced-motion/);
});

test('og-image.png exists at exactly 1200x630 (PNG IHDR)', () => {
  const file = join(here, 'og-image.png');
  assert.ok(existsSync(file), 'og-image.png is missing');
  const buffer = readFileSync(file);
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.ok(buffer.subarray(0, 8).equals(signature), 'og-image.png is not a PNG');
  assert.equal(buffer.subarray(12, 16).toString('ascii'), 'IHDR');
  assert.equal(buffer.readUInt32BE(16), 1200, 'og-image width must be 1200');
  assert.equal(buffer.readUInt32BE(20), 630, 'og-image height must be 630');
  assert.ok(buffer.length < 1_500_000, `og-image.png is too heavy: ${buffer.length} bytes`);
});

test('reduced-motion and no-scroll regressions are handled in CSS', () => {
  assert.match(css, /prefers-reduced-motion: reduce/);
  assert.match(css, /scroll-margin-top/);
  assert.match(css, /overflow-x: clip/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /min-height: 44px/);
});

// --- redesign (owner review) --------------------------------------------
// These lock in the 2026 rework: centred poster hero, age cards with staged
// heroes, the six act dioramas, action stills instead of the sprite demo,
// difficulty iconography, and the phone mockup with the real screenshot.

/** Markup of one section, from its `id="…"` up to the next <section> tag. */
function sectionMarkup(id) {
  const start = html.indexOf(`id="${id}"`);
  assert.ok(start > -1, `section #${id} must exist`);
  const next = html.indexOf('<section', start);
  return html.slice(start, next === -1 ? html.length : next);
}

test('the hero keeps the landscape layers and no character sprites', () => {
  const hero = sectionMarkup('hero');

  assert.ok(!/\/game\/fiend-sprites\//.test(hero), 'the hero stage must not show fiend sprites');
  assert.ok(!/hero-sprites-transparent/.test(hero), 'the hero stage must not show the animated sprite');
  assert.ok(!/data-sprite=/.test(hero), 'no sprite-cycling hooks may be left in the hero');

  // Not vacuous: the parallax landscape must still be there.
  assert.match(hero, /class="layer layer-sky"[^>]*data-parallax="0\.16"/);
  assert.match(hero, /class="layer layer-sunrise"/);
  assert.match(hero, /class="layer layer-village"[^>]*data-parallax="0\.06"/);
  assert.match(hero, /src="\/story\/scenes\/act-1\/backdrop\.webp"/);
  assert.match(hero, /src="\/story\/scenes\/intro\/village\.webp"/);
  assert.match(hero, /fetchpriority="high"/, 'the hero backdrop stays the high-priority image');

  // ... and nothing anywhere still drives sprite frames.
  assert.ok(!/data-sprite/.test(js), 'the sprite cycling code must be gone from promo.js');
  assert.ok(!/hero-sprites-transparent/.test(js), 'promo.js must not preload hero sprite frames');
});

test('the hero is a centred poster, not a left column', () => {
  const copy = css.match(/\.hero-copy \{[\s\S]*?\n\}/)[0];
  assert.match(copy, /text-align: center/, 'the hero copy block must be centred');
  // The hero is a two-column grid now, so the centring comes from the grid:
  // both tracks centre their own content on a shared centre line.
  assert.match(css, /\.hero-inner \{[\s\S]*?align-items: center/, 'the hero grid centres both columns');
  const logo = css.match(/\.hero-logo-wrap \{[\s\S]*?\n\}/)[0];
  assert.match(logo, /margin-inline: auto/, 'the title art must be centred on its own too');
  const ctas = css.match(/\.hero-ctas \{[\s\S]*?\n\}/)[0];
  assert.match(ctas, /justify-content: center/);
});

test('the age cards pair one hero with one growing stage each', () => {
  const gen = sectionMarkup('generationen');
  const cards = gen.split('<li class="gen-card').slice(1);
  assert.equal(cards.length, 3, 'exactly three age cards');

  const pairs = [
    ['hero-child', 'stage-small'],
    ['hero-teen', 'stage-mid'],
    ['hero-adult', 'stage-grand'],
  ];
  pairs.forEach(([heroName, stageName], index) => {
    const hero = `/promo/art/heroes/${heroName}.webp`;
    const stage = `/promo/art/stages/${stageName}.webp`;
    assert.equal((gen.match(new RegExp(escapeRegExp(hero), 'g')) || []).length, 1, `${hero} must appear once`);
    assert.equal((gen.match(new RegExp(escapeRegExp(stage), 'g')) || []).length, 1, `${stage} must appear once`);
    assert.ok(cards[index].includes(hero), `card ${index + 1} must show ${heroName}`);
    assert.ok(cards[index].includes(stage), `card ${index + 1} must stage ${stageName}`);
    assert.ok(existsSync(join(webRoot, stage)), `${stage} must exist`);
    assert.ok(existsSync(join(webRoot, hero)), `${hero} must exist`);
  });

  for (const key of ['gen.kindergarten.title', 'gen.primary.title', 'gen.adults.title']) {
    assert.ok(gen.includes(`data-i18n="${key}"`), `missing card heading ${key}`);
  }

  // The stage names must not read as an age recommendation, so the note below
  // them names the content-based store rating and says what the stages are.
  assert.match(gen, /data-i18n="gen\.note"/, 'the age cards need the rating note');
  assert.match(DICTIONARY['gen.note'].de, /9\+/);
  assert.match(DICTIONARY['gen.note'].de, /keine Altersempfehlung/);
  assert.match(DICTIONARY['gen.note'].en, /not an age recommendation/);
});

// The page tells the story the game tells: the act titles come from the story scenes, so a
// rewrite of the story cannot leave the page behind (the Nov 10 draft did, until Nov 19).
test('act titles, teasers and the story follow the game\'s story scenes', () => {
  const scene = (id) => JSON.parse(readFileSync(join(webRoot, 'story/scenes', id, 'scene.json'), 'utf8'));
  for (let act = 1; act <= 6; act += 1) {
    const { title } = scene(`act-${act}`);
    assert.equal(DICTIONARY[`art.act${act}`].de, `Akt ${act} · ${title.de.replace(/^Akt [IVX]+: /, '')}`);
    assert.equal(DICTIONARY[`art.act${act}`].en, `Act ${act} · ${title.en.replace(/^Act [IVX]+: /, '')}`);
    assert.ok(html.includes(`data-i18n="art.act${act}Teaser"`), `act ${act} needs a teaser`);
    assert.equal((html.match(new RegExp(`data-i18n="art.act${act}Teaser"`, 'g')) || []).length, 2,
      'the teaser sits in the frame and in its loop clone');
    for (const locale of SUPPORTED_LOCALES) {
      const teaser = DICTIONARY[`art.act${act}Teaser`][locale];
      assert.ok(teaser.length > 20 && teaser.length <= 130, `${locale} act ${act} teaser is one sentence`);
    }
  }
  assert.match(DICTIONARY['art.story'].de, /gestohlen/);
  assert.match(DICTIONARY['art.story'].en, /Crown of Balance/);
  for (const stale of ['Zehn Runen', 'Ten wards', 'geliehener Klinge', 'borrowed blade', 'Nachtmarkt', 'Night Market']) {
    const all = Object.values(DICTIONARY).flatMap(entry => [entry.de, entry.en]).join('\n') + html;
    assert.ok(!all.includes(stale), `the old story draft ("${stale}") must be gone`);
  }
});

test('the fiend copy states the real sprite count', () => {
  const fiends = readdirSync(join(webRoot, 'game/fiend-sprites')).filter((f) => /^set\d+-\d+\.webp$/.test(f));
  assert.equal(fiends.length, 54, 'three sets of 18; update the copy if this changes');
  assert.match(DICTIONARY['art.fiendsTitle'].de, /^54 Feinde/);
  assert.match(DICTIONARY['art.fiendsTitle'].en, /^54 fiends/);
  const parade = [...html.matchAll(/<ul class="fiend-parade"[\s\S]*?<\/ul>/g)][0][0];
  for (const [, src] of parade.matchAll(/src="([^"]+)"/g)) {
    assert.ok(existsSync(join(webRoot, src)), `${src} is missing on disk`);
  }
});

test('all six act dioramas are shown with their real titles', () => {
  for (let act = 1; act <= 6; act += 1) {
    const url = `/promo/art/acts/act-${act}.webp`;
    assert.ok(html.includes(`src="${url}"`), `missing ${url} in the markup`);
    assert.ok(existsSync(join(webRoot, url)), `missing ${url} on disk`);
    assert.ok(html.includes(`data-i18n="art.act${act}"`), `act ${act} needs its own caption key`);
    assert.match(DICTIONARY[`art.act${act}`].de, new RegExp(`^Akt ${act} · \\S`));
    assert.match(DICTIONARY[`art.act${act}`].en, new RegExp(`^Act ${act} · \\S`));
  }
  const frame = html.match(/<img[^>]*\/promo\/art\/acts\/act-1\.webp[^>]*>/)[0];
  assert.match(frame, /width="1920"/);
  assert.match(frame, /height="1080"/);
  assert.match(frame, /loading="lazy"/);
  assert.match(frame, /decoding="async"/);
  // The acts loop in a focusable, announced and pannable scroll region.
  assert.match(html, /<div class="act-band-viewport" data-pannable-band tabindex="0" role="region"/);
  assert.equal((html.match(/<figure class="frame">/g) || []).length, 6,
    'one primary frame per act');
  assert.equal((html.match(/<figure class="frame frame-clone">/g) || []).length, 6,
    'the loop needs a duplicated, aria-hidden set');
  assert.match(html, /<div class="act-band-set" aria-hidden="true">/);
  assert.match(css, /\[data-pannable-band\] \{[\s\S]*?overflow-x: auto/);
  assert.ok(!html.includes('strip-hint'), 'the bands carry no disclaimer hint');
  assert.match(css, /flex: 0 0 clamp\(300px, 43vw, 570px\)/, 'the acts are 30 % larger than the old filmstrip');
  assert.match(js, /function initPannableBands/);
  assert.match(js, /data-pannable-band/);
});

test('three action stills replace the sprite demo', () => {
  const stills = [
    ['fight', 'art.actionFight'],
    ['fireball', 'art.actionFireball'],
    ['lightning', 'art.actionLightning'],
  ];
  for (const [name, key] of stills) {
    const ext = ['.webp', '.png'].find((candidate) => existsSync(join(here, 'art/action', `${name}${candidate}`)));
    assert.ok(ext, `action art for "${name}" is missing on disk`);
    const url = `/promo/art/action/${name}${ext}`;
    assert.ok(html.includes(`src="${url}"`), `missing ${url} in the markup`);
    const tag = html.match(new RegExp(`<img[^>]*${escapeRegExp(url)}[^>]*>`))[0];
    assert.match(tag, /width="1600"/);
    assert.match(tag, /height="900"/);
    assert.match(tag, /loading="lazy"/);
    assert.ok(html.includes(`data-i18n="${key}"`), `missing caption ${key}`);
  }
  assert.ok(!/data-pose/.test(html), 'the pose chips must be gone from the markup');
  assert.ok(!/data-pose/.test(js), 'the pose chip behaviour must be gone from promo.js');
  assert.ok(!/sprite-stage/.test(html) && !/sprite-stage/.test(css), 'the sprite stage is gone');
  // The crafted-sprite selling point stays.
  assert.match(html, /data-i18n="art.fiendsTitle"/);
  assert.match(html, /src="\/game\/dragon\.webp"/);
});

test('the gameplay gallery shows five full portrait app captures above the generations', () => {
  const band = sectionMarkup('screenshots');
  const shots = [
    ['level-01-strike', 'shots.strike'],
    ['level-10-fireball', 'shots.fireball'],
    ['level-20-blitz', 'shots.blitz'],
    ['level-30-dragon', 'shots.dragon'],
    ['level-40-healing', 'shots.heal'],
  ];

  assert.equal((band.match(/<figure class="shot-frame">/g) || []).length, 5,
    'one shot frame per action');
  assert.equal((band.match(/<div class="phone">/g) || []).length, 5,
    'every screenshot sits in the CSS phone body');

  for (const [name, key] of shots) {
    const url = `/promo/art/shots/${name}.webp`;
    assert.ok(band.includes(`src="${url}"`), `missing ${url} in the markup`);
    assert.ok(existsSync(join(webRoot, url)), `missing ${url} on disk`);
    const tag = band.match(new RegExp(`<img[^>]*${escapeRegExp(name)}\\.webp[^>]*>`))[0];
    assert.match(tag, /width="1170"/, `${name} must declare its capture width`);
    assert.match(tag, /height="2532"/, `${name} must declare its capture height`);
    assert.match(tag, /loading="lazy"/);
    assert.match(tag, /decoding="async"/);
    assert.match(tag, /alt="[^"]+"/, `${name} needs a meaningful alt text`);
    assert.ok(band.includes(`data-i18n="${key}"`), `missing caption ${key}`);
    assert.match(DICTIONARY[key].de, /^Level \d+ · \S/);
    assert.match(DICTIONARY[key].en, /^Level \d+ · \S/);
  }

  // A still gallery: no duplicated set, no self-advancing ribbon.
  assert.equal((band.match(/shot-clone/g) || []).length, 0,
    'a static gallery needs no duplicated set');
  assert.ok(!band.includes('data-pannable-band'), 'the gallery must not be a looping band');
  assert.ok(!band.includes('shot-band-track'), 'the track wrapper only existed for the loop');
  assert.match(band, /<div class="shot-band-viewport" tabindex="0" role="region"/);
  assert.match(band, /<div class="shot-band-set">/);
  assert.match(css, /\.shot-band-set \{[\s\S]*?width: max-content/,
    'portrait rows keep their natural width and scroll');
  assert.match(css, /@media \(min-width: 900px\) and \(min-height: 560px\) \{[\s\S]*?\.shot-frame \{\s*flex: 1 1 0/,
    'the row fills the section column from landscape up');
  assert.match(css, /\.shot-frame:hover \.phone \{[\s\S]*?box-shadow:/,
    'a hovered capture gets the glow highlight');
  assert.ok(html.indexOf('id="screenshots"') < html.indexOf('id="generationen"'),
    'the band sits right above the generations section');
});

test('difficulty cards carry matching iconography and a text equivalent', () => {
  const cards = html.split('<li class="diff-card').slice(1);
  assert.equal(cards.length, 4, 'four difficulty cards');

  const byName = new Map();
  for (const card of cards) {
    const match = card.match(/data-difficulty="([a-z]+)"/);
    assert.ok(match, 'every difficulty card needs a data-difficulty marker');
    byName.set(match[1], card);
  }

  const countIcons = (marker, card) => (card.match(new RegExp(`data-icon="${marker}"`, 'g')) || []).length;

  assert.equal(countIcons('shape', byName.get('shapes')), 3, 'Shapes shows a square, a triangle and a circle');
  assert.equal(countIcons('sword', byName.get('shapes')), 0, 'Shapes is not a sword difficulty');
  assert.equal(countIcons('sword', byName.get('easy')), 1, 'Easy is one sword');
  assert.equal(countIcons('sword', byName.get('medium')), 2, 'Medium is two swords');
  assert.equal(countIcons('sword', byName.get('hard')), 3, 'Hard is three swords');
  assert.equal(countIcons('sword', cards.join('')), 6, 'no stray swords outside the three difficulties');

  const shapeIcons = byName.get('shapes').match(/<span class="diff-icons"[\s\S]*?<\/span>/)[0];
  assert.match(shapeIcons, /<rect/, 'the shape trio needs a square');
  assert.match(shapeIcons, /<path/, 'the shape trio needs a triangle');
  assert.match(shapeIcons, /<circle/, 'the shape trio needs a circle');

  for (const [name, card] of byName) {
    assert.match(card, /<span class="sr-only" data-i18n="play\.\w+\.icons">/, `${name} needs a text equivalent`);
  }
  // Icons are inline SVG, decorative, and inherit the text colour.
  const svgs = html.match(/<svg data-icon="[a-z]+"[^>]*>/g) || [];
  assert.equal(svgs.length, 9, 'three shape icons plus six swords');
  for (const tag of svgs) {
    assert.match(tag, /aria-hidden="true"/);
    assert.match(tag, /fill="currentColor"/);
  }
  for (const key of ['play.shapes.icons', 'play.easy.icons', 'play.medium.icons', 'play.hard.icons']) {
    assert.ok(key in DICTIONARY, `${key} must be translatable`);
  }
});

test('the hero carries the app screenshot in a CSS phone mockup', () => {
  const hero = sectionMarkup('hero');
  assert.match(hero, /class="phone"/, 'the phone chrome is built in CSS');
  assert.match(hero, /src="\/promo\/art\/ui\/title-screen\.webp"/);
  assert.ok(!/title-screen\.png/.test(html), 'the 2.79 MB PNG must never be referenced');

  const shot = hero.match(/<img[^>]*title-screen\.webp[^>]*>/)[0];
  assert.match(shot, /width="1170"/);
  assert.match(shot, /height="2532"/);
  assert.match(shot, /decoding="async"/);

  const webp = join(webRoot, '/promo/art/ui/title-screen.webp');
  assert.ok(existsSync(webp), 'the webp screenshot must exist');
  assert.ok(readFileSync(webp).length < 600_000, 'the webp must stay the light-weight asset');

  // The mockup lives in the hero only; leaving a copy in the family section
  // would show the same screenshot twice.
  const family = sectionMarkup('familie');
  assert.ok(!/title-screen\.webp/.test(family), 'the phone must not be duplicated in the family section');
});

test('the family section shows distinct profile portraits', () => {
  const family = sectionMarkup('familie');
  // Distinct hero portraits replace the letter avatars: all three must read as
  // different people, so each family member maps to its own avatar file.
  for (const avatar of ['avatar-1', 'avatar-2', 'avatar-3']) {
    assert.ok(family.includes(`/promo/art/avatars/${avatar}.webp`), `missing ${avatar} portrait`);
  }
  assert.ok(!/<span class="avatar" aria-hidden="true">[MJR]<\/span>/.test(html), 'letter avatars must be gone');
  assert.match(family, /data-i18n="family.demoNote"/, 'the example-profiles disclaimer stays');
});

test('the hero leads with the open beta, then the store badges, then the browser', () => {
  const ctas = html.match(/<div class="hero-ctas">[\s\S]*?\n        <\/div>/)[0];
  const beta = ctas.match(/<a class="hero-beta" href="\/beta\/">[\s\S]*?<\/a>/);
  assert.ok(beta, 'the hero needs the beta pill linking to /beta/');

  // Order matters: the live offer leads, the store entry points follow (the
  // App Store badge first), and the browser game closes the block as the
  // secondary action.
  const betaAt = ctas.indexOf('class="hero-beta"');
  const storeAt = ctas.indexOf('data-store-cta="appstore"');
  const browserAt = ctas.indexOf('class="btn btn-ghost" href="/play"');
  assert.ok(betaAt > -1 && storeAt > betaAt, 'the beta pill comes first, above the store badges');
  assert.ok(browserAt > storeAt, 'the browser button comes last, after the store badges');
  assert.ok(!/btn-primary/.test(ctas), 'the beta pill owns the primary styling; no other primary button in the row');

  assert.match(beta[0], /data-i18n="hero.betaLabel"/);
  assert.match(beta[0], /data-i18n="hero.betaText"/);
  assert.ok(existsSync(join(webRoot, 'beta', 'index.html')), '/beta/ must exist');

  // The pill is filled like the primary button, not merely outlined.
  const pill = css.match(/\.hero-beta \{[\s\S]*?\n\}/)[0];
  assert.match(pill, /background-image: linear-gradient\(180deg, var\(--brass-light\)/, 'the beta pill carries the brass fill');
  assert.match(pill, /color: #14170e/, 'dark ink on brass keeps the label readable');

  // The glow is an animation, so the reduced-motion block has to switch it off.
  assert.match(css, /\.hero-beta \{[\s\S]*?animation: hero-beta-glow/);
  assert.match(css, /@keyframes hero-beta-glow/);
  assert.match(css, /prefers-reduced-motion[\s\S]*?\.hero-beta,[\s\S]*?animation: none !important/);
});

test('the App Store badge links to the live listing, Google Play stays a marker', () => {
  const ctas = html.match(/<div class="hero-ctas">[\s\S]*?\n        <\/div>/)[0];
  assert.match(ctas, /class="btn btn-ghost" href="\/play"/, 'the browser button is the secondary action');
  assert.ok(ctas.includes('data-store-cta="appstore"'), 'App Store badge in the CTA row');
  assert.ok(ctas.includes('data-store-cta="playstore"'), 'Google Play badge in the CTA row');

  // iOS shipped: the hero carries Apple's official badge, linked to the store.
  const appStore = ctas.match(/<a\b[^>]*data-store-cta="appstore"[^>]*>[\s\S]*?<\/a>/)[0];
  assert.match(appStore, /href="https:\/\/apps\.apple\.com\/de\/app\/arithmo-slayer\/id6832570305"/);
  assert.match(appStore, /target="_blank"/);
  assert.match(appStore, /rel="noopener"/);
  assert.match(appStore, /data-i18n-aria-label="hero\.appStoreLink"/, 'the badge image needs a translated name');
  assert.match(appStore, /src="\/promo\/art\/ui\/app-store-badge\.png"/, 'the official badge artwork');
  assert.ok(!/badge-appstore\.svg/.test(appStore), 'the hand-drawn stand-in must not stand in for the real badge');

  const buttons = [...html.matchAll(/<button[^>]*data-store-cta="[a-z]+"[^>]*>/g)].map((match) => match[0]);
  assert.equal(buttons.length, 1);
  assert.match(buttons[0], /data-store-cta="playstore"/);
  assert.match(buttons[0], /\btype="button"/);
  assert.match(buttons[0], /\bdisabled\b/, 'Android is unreleased, so the button is disabled');
  assert.ok(!/\bhref=/.test(buttons[0]), 'store buttons must not navigate anywhere');
  assert.match(html, /src="\/promo\/art\/ui\/badge-playstore\.svg"/);
  // The "coming soon" marker has to be visible in the label itself.
  assert.ok(DICTIONARY['hero.ctaPlayStore'].de.includes('Bald'));
  assert.ok(DICTIONARY['hero.ctaPlayStore'].en.includes('Coming soon'));
});

test('the pricing and family cards link the iOS chip, never the Android one', () => {
  const chips = [...html.matchAll(/<div class="store-badges">[\s\S]*?<\/div>/g)].map((match) => match[0]);
  assert.equal(chips.length, 2, 'pricing card and family CTA each carry one store row');
  for (const chip of chips) {
    const ios = chip.match(/<a\b[^>]*>\s*<img[^>]*badge-appstore\.svg[\s\S]*?<\/a>/);
    assert.ok(ios, 'the iOS chip is a link');
    assert.match(ios[0], /href="https:\/\/apps\.apple\.com\/de\/app\/arithmo-slayer\/id6832570305"/);
    assert.match(ios[0], /target="_blank"/);
    assert.match(ios[0], /rel="noopener"/);
    assert.match(ios[0], /data-i18n="prices\.app\.iosBadge"/, 'the chip keeps its translatable label');
    assert.ok(!/<a\b[^>]*androidBadge/.test(chip), 'Android has no store page yet, so it stays text');
  }
});

test('the hero splits two to one and stacks the phone below the copy', () => {
  const wide = css.match(/\.hero-inner \{[\s\S]*?\n\}/)[0];
  assert.match(wide, /grid-template-columns: minmax\(0, 2fr\) minmax\(0, 1fr\)/, 'art two thirds, phone one third');
  assert.match(wide, /align-items: center/, 'art and phone are aligned on their own centre lines');

  const stack = css.match(/@media \(max-width: 900px\) \{[\s\S]*?\n\}\n/)[0];
  assert.match(stack, /\.hero-inner \{\s*grid-template-columns: minmax\(0, 1fr\);/, 'one column below 900px');

  const phone = css.match(/\.hero-phone \{[\s\S]*?\n\}/)[0];
  assert.match(phone, /max-width: min\(100%, 300px\)/, 'the mockup is bounded, never sized by the 1170 px screenshot');
  assert.match(phone, /justify-self: center/, 'the device is centred in its own column');
});

test('translations keep numeric ranges on one line', () => {
  assert.deepEqual(splitRanges('Level 1–2 gratis'), [
    { text: 'Level ', nb: false },
    { text: '1–2', nb: true },
    { text: ' gratis', nb: false },
  ]);
  assert.deepEqual(splitRanges('Levels 1–2 free, premium unlocks 3–60'), [
    { text: 'Levels ', nb: false },
    { text: '1–2', nb: true },
    { text: ' free, premium unlocks ', nb: false },
    { text: '3–60', nb: true },
  ]);
  assert.deepEqual(splitRanges('No ranges here'), [{ text: 'No ranges here', nb: false }]);
  // translateDom must rebuild the .nb wrapper instead of flattening it.
  assert.match(js, /span\.className = 'nb'/);
  assert.match(js, /setTranslatableText\(el, t\(/);
  // Every dictionary value with a range is covered by the guard.
  const ranged = Object.entries(DICTIONARY).filter(([, entry]) => /\d+–\d+/.test(entry.de + entry.en));
  assert.ok(ranged.length >= 4, 'the page still states several ranges');
  for (const [key, entry] of ranged) {
    for (const locale of ['de', 'en']) {
      assert.ok(splitRanges(entry[locale]).some((run) => run.nb), `${key}.${locale} range must be wrapped`);
    }
  }
});

// The page sells the game, so it names things the way the game does: the difficulty labels,
// "Abenteuer"/"Campaign" with Campaign II "Genie"/"Genius", and the dragon as the combo-21
// ability. It also states that the iPhone app is already in the App Store.
test('promo copy uses the game\'s own names and current facts', () => {
  for (const locale of SUPPORTED_LOCALES) {
    setGameLocale(locale, { persist: false });
    for (const level of ['shapes', 'easy', 'medium', 'hard']) {
      assert.equal(DICTIONARY[`play.${level}.name`][locale], gameT(`difficulty.${level}.label`),
        `${locale} ${level} card matches the game's button`);
    }
    const campaign2 = `${gameT('campaign.switch.eyebrow2')}: ${gameT('campaign.switch.title2')}`;
    for (const key of ['prices.compare.row10', 'faq.q8', 'prices.web.f1', 'prices.footnote']) {
      assert.ok(DICTIONARY[key][locale].includes(campaign2), `${locale} ${key} names "${campaign2}"`);
    }
  }
  const all = Object.values(DICTIONARY).flatMap(entry => [entry.de, entry.en]).join('\n');
  assert.doesNotMatch(all, /Feldzug/, 'the game says Abenteuer, not Feldzug');
  assert.doesNotMatch(all, /Drache als Boss|dragon as the boss|am Ende des Feldzugs/, 'the dragon is a combo ability, not a boss');
  assert.doesNotMatch(all, /Die Apps erscheinen später|apps will arrive in the stores later/,
    'the iPhone app is already live');
  // Campaign II is independent of Campaign I (owner decision after #586): no level-40 gate,
  // no full unlock needed in the app, and the web switch is in the profile.
  assert.doesNotMatch(DICTIONARY['faq.a8'].de + DICTIONARY['faq.a8'].en, /Level 40|level 40|Startbildschirm|title screen/);
  assert.match(DICTIONARY['faq.a8'].en, /need neither own nor have played Campaign I/);
  assert.match(DICTIONARY['faq.a8'].de, /Abenteuer I weder besitzen noch gespielt/);
  assert.match(DICTIONARY['faq.a8'].en, /in your profile on the web/);
  assert.match(DICTIONARY['prices.compare.r10app'].en, /Campaign I not needed/);
});

// Campaign II gets its own section, built from the game's own curriculum so the page cannot
// promise more (or fewer) levels than the campaign has.
test('the Campaign II section matches the campaign\'s curriculum', async () => {
  const { ACTS, TOTAL_LEVELS_2, OPTION_COUNT_2, BOSS_ROUND_LEVELS_2 } = await import('../game/campaign2/campaign2-levels.js');
  assert.match(html, /<section class="section section-genie" id="genie"/);
  const topics = [...html.matchAll(/data-i18n="genie\.t(\d+)\.name"/g)];
  assert.equal(topics.length, ACTS.length, 'one card per act');
  ACTS.forEach((act, i) => {
    const to = i + 1 < ACTS.length ? ACTS[i + 1].from - 1 : TOTAL_LEVELS_2;
    assert.ok(html.includes(`data-i18n="genie.t${act.act}.lv">Level <span class="nb">${act.from}–${to}</span>`), `act ${act.act} card shows levels ${act.from}–${to}`);
  });
  for (const locale of SUPPORTED_LOCALES) {
    assert.match(DICTIONARY['genie.lead'][locale], new RegExp(`${TOTAL_LEVELS_2}`));
    assert.match(DICTIONARY['genie.f1.text'][locale], new RegExp(OPTION_COUNT_2 === 4 ? '(vier|four)' : 'x'));
    for (const level of BOSS_ROUND_LEVELS_2) {
      assert.ok(DICTIONARY['genie.f2.text'][locale].includes(String(level)), `${locale} names boss level ${level}`);
    }
    assert.ok(DICTIONARY['genie.title'][locale].length > 5);
  }
  for (const side of ['left', 'right']) {
    assert.ok(existsSync(join(webRoot, `game/art/ui/campaign-dragon-ancient-${side}.webp`)));
  }
});

// Campaign III gets its own section too, built from the campaign's own tables: the act starts,
// the boss rounds, the level count and the stretched timer, so the page cannot drift from the game.
test('the Campaign III section matches the campaign\'s curriculum', async () => {
  const { ACTS_3, TOTAL_LEVELS_3, BOSS_ROUND_LEVELS_3 } = await import('../game/campaign3/levels.js');
  const { timerScale3, WAVE_SIZE_3 } = await import('../game/campaign3/config.js');
  const { FREE_LEVELS_3 } = await import('../game/campaign3/access.js');
  assert.match(html, /<section class="section section-angles" id="winkel"/);
  const topics = [...html.matchAll(/data-i18n="angles\.t(\d+)\.name"/g)];
  assert.equal(topics.length, ACTS_3.length, 'one card per act');
  ACTS_3.forEach((act, i) => {
    const to = i + 1 < ACTS_3.length ? ACTS_3[i + 1].from - 1 : TOTAL_LEVELS_3;
    assert.ok(html.includes(`data-i18n="angles.t${act.act}.lv">Level <span class="nb">${act.from}–${to}</span>`), `act ${act.act} card shows levels ${act.from}–${to}`);
  });
  const stretch = timerScale3(1) === 1.4 && timerScale3(TOTAL_LEVELS_3) === 2;
  assert.ok(stretch, 'the copy says 40 percent up to double');
  assert.ok(WAVE_SIZE_3 > 0);
  for (const locale of SUPPORTED_LOCALES) {
    assert.match(DICTIONARY['angles.lead'][locale], new RegExp(`${TOTAL_LEVELS_3}`));
    for (const level of BOSS_ROUND_LEVELS_3) {
      assert.ok(DICTIONARY['angles.f3.text'][locale].includes(String(level)), `${locale} names boss level ${level}`);
    }
    assert.match(DICTIONARY['angles.f3.text'][locale], /(40 Prozent|40 percent)/);
    assert.match(DICTIONARY['angles.f4.text'][locale], new RegExp(`${FREE_LEVELS_3}`), 'the free levels');
    assert.match(DICTIONARY['angles.f4.text'][locale], /(Web-Abo|web subscription)/);
    assert.match(DICTIONARY['angles.f2.text'][locale], /11/, 'radians start at level 11');
    for (const key of ['faq.q9', 'prices.web.f1', 'prices.footnote', 'prices.compare.row11']) {
      assert.match(DICTIONARY[key][locale], /(Abenteuer III|Campaign III)/, `${locale} ${key} names Campaign III`);
    }
  }
  assert.ok(existsSync(join(webRoot, 'promo/art/ui/angles-emblem.webp')));
  assert.match(html, /data-i18n="faq\.q9"/);
  assert.match(html, /data-i18n="prices\.compare\.row11"/);
});

// Campaign I's description is derived from the real curve: the stage starts are the levels
// where an operation first appears, the boss rounds and the missing-operand start come
// from levels.js.
test('the Campaign I section matches the level curve', async () => {
  const data = JSON.parse(readFileSync(join(webRoot, '../app/level_data.json'), 'utf8'));
  const levels = Array.isArray(data) ? data : data.levels;
  const { BOSS_ROUND_LEVELS, MISSING_OPERAND_FROM_LEVEL, MISSING_OPERAND_BONUS, TOTAL_LEVELS } = await import('../game/levels.js');
  const first = (op) => levels.find((l) => l.operations.includes(op)).level;
  assert.deepEqual(['+', '-', '*', '/'].map(first), [1, 10, 20, 30], 'the unlock levels the cards start at');
  assert.ok(levels.filter((l) => l.level >= 40).every((l) => ['+', '-', '*', '/'].every((op) => l.operations.includes(op))),
    'all four operations from level 40');
  assert.equal(Math.max(...levels.map((l) => l.operandRange.b[1])), 30, 'numbers up to 30');
  assert.equal(TOTAL_LEVELS, 60);
  const starts = [1, 10, 20, 30, 40, 50];
  starts.forEach((from, i) => {
    const to = i + 1 < starts.length ? starts[i + 1] - 1 : TOTAL_LEVELS;
    assert.ok(html.includes(`data-i18n="camp1.t${i + 1}.lv">Level <span class="nb">${from}–${to}</span>`), `card ${i + 1}`);
  });
  for (const locale of SUPPORTED_LOCALES) {
    for (const level of BOSS_ROUND_LEVELS) {
      assert.ok(DICTIONARY['camp1.f1.text'][locale].includes(String(level)), `${locale} names boss level ${level}`);
    }
    assert.ok(DICTIONARY['camp1.f2.text'][locale].includes(String(MISSING_OPERAND_FROM_LEVEL)));
    assert.ok(DICTIONARY['camp1.f2.text'][locale].includes(String(MISSING_OPERAND_BONUS)));
  }
  for (const side of ['left', 'right']) {
    assert.ok(existsSync(join(webRoot, `game/art/ui/campaign-dragon-young-${side}.webp`)));
  }
});

// The prices list Campaign II as its own purchase: in the apps a separate one-time product,
// in the web subscription already included (game/campaign2/access.js).
test('the price grid offers Campaign II as its own card', () => {
  const grid = html.match(/<div class="price-grid">[\s\S]*?<div class="table-wrap/)[0];
  assert.equal((grid.match(/<article class="price-card/g) || []).length, 6, 'web, app, Campaign II, Campaign III and the two bundles');
  assert.match(grid, /data-i18n="prices\.c2\.name"/);
  assert.match(grid, /href="#genie"/);
  for (const locale of SUPPORTED_LOCALES) {
    setGameLocale(locale, { persist: false });
    assert.ok(DICTIONARY['prices.c2.name'][locale].includes(`${gameT('campaign.switch.eyebrow2')}: ${gameT('campaign.switch.title2')}`));
    assert.match(DICTIONARY['prices.c2.note'][locale], /(Abo|subscription)/);
    assert.match(DICTIONARY['prices.c2.f3'][locale], /(Web-Abo|web subscription)/);
  }
});

// The campaigns are separate in-app purchases (owner, 2026-11-19; all three EUR 2.99 from 2026-12-16):
// Campaign I, II and III each 2,99 EUR in Germany, and Campaign II needs no Campaign I.
test('prices: each campaign is 2,99 EUR and its own purchase', () => {
  assert.equal(DICTIONARY['prices.app.price'].de, '2,99 EUR');
  assert.equal(DICTIONARY['prices.c2.price'].de, '2,99 EUR');
  assert.equal(DICTIONARY['prices.c2.price'].en, 'EUR 2.99');
  for (const locale of SUPPORTED_LOCALES) {
    const campaign1 = `${gameT('campaign.switch.eyebrow1')}: ${gameT('campaign.switch.title1')}`;
    setGameLocale(locale, { persist: false });
    assert.equal(DICTIONARY['prices.app.name'][locale], `${gameT('campaign.switch.eyebrow1')}: ${gameT('campaign.switch.title1')}`, `${locale} app card is ${campaign1}`);
    assert.match(DICTIONARY['prices.compare.r2app'][locale], /2[.,]99.*2[.,]99.*2[.,]99/, 'Campaign I, II and III prices');
    assert.match(DICTIONARY['prices.c2.note'][locale], /(Abenteuer I ist nicht nötig|Campaign I is not needed)/);
    assert.match(DICTIONARY['prices.app.f1'][locale], /1–6/, 'the free levels belong to Campaign I');
  }
  assert.doesNotMatch(DICTIONARY['prices.c2.period'].de, /Store/, 'the price is stated, not deferred to the store');
  // Campaign III: one-time EUR 2.99 in the apps like Campaign II, part of the web subscription, first 3
  // levels free, and no Campaign I needed.
  assert.equal(DICTIONARY['prices.c3.price'].de, '2,99 EUR');
  assert.equal(DICTIONARY['prices.c3.price'].en, 'EUR 2.99');
  for (const locale of SUPPORTED_LOCALES) {
    setGameLocale(locale, { persist: false });
    assert.equal(DICTIONARY['prices.c3.period'][locale], DICTIONARY['prices.c2.period'][locale]);
    assert.match(DICTIONARY['prices.c3.note'][locale], /(Abenteuer I ist nicht nötig|Campaign I is not needed)/);
    assert.match(DICTIONARY['prices.c3.f1'][locale], /(30)/);
    assert.match(DICTIONARY['prices.c3.f1'][locale], /3 (gratis|free)|first 3|ersten 3/);
    assert.match(DICTIONARY['prices.c3.f3'][locale], /(Web-Abo|web subscription)/);
    assert.match(DICTIONARY['faq.a9'][locale], /2[.,]99/, `${locale} the FAQ states the price`);
    assert.ok(DICTIONARY['prices.c3.name'][locale].includes(`${gameT('campaign.switch.eyebrow3')}: ${gameT('campaign.switch.title3')}`), `${locale} card is named like the game`);
  }
  assert.match(html, /data-i18n="prices\.c3\.name"/);
  assert.match(html, /href="#winkel"/);
});

test('the hero phone carries three translated adventure flags that link to their sections', () => {
  const hero = html.match(/<figure class="hero-phone">[\s\S]*?<\/figure>/)[0];
  for (const [cls, target, key] of [['arith', '#abenteuer1', 'flags.arith'], ['genius', '#genie', 'flags.genius'], ['angles', '#winkel', 'flags.angles']]) {
    assert.match(hero, new RegExp(`<a class="flag flag--${cls}" href="${target}"`), cls);
    assert.match(hero, new RegExp(`data-i18n="${key}"`), `${key} is translated`);
    assert.ok(existsSync(join(webRoot, `/promo/art/ui/flag-${cls}.webp`)), `${cls} flag art ships`);
    assert.ok(html.includes(`id="${target.slice(1)}"`), `${target} exists`);
  }
  assert.match(hero, /data-i18n-aria-label="flags\.label"/);
  for (const key of ['flags.label', 'flags.arith', 'flags.genius', 'flags.angles']) {
    assert.match(js, new RegExp(`'${key.replace('.', '\\.')}': \\{ de: '[^']+', en: '[^']+' \\}`), key);
  }
});

// The two bundles are in the app code but not yet in the stores: the cards say "coming soon" next to the price the
// owner set (2026-12-16: All adventures 5,99 EUR, Complete your collection 3,99 EUR).
test('the bundle cards are labelled coming soon and carry the owner prices', () => {
  const grid = html.match(/<div class="price-grid">[\s\S]*?<div class="table-wrap/)[0];
  const cards = grid.match(/<article class="price-card price-card--soon[\s\S]*?<\/article>/g) || [];
  assert.equal(cards.length, 2, 'bundle and completion');
  for (const card of cards) assert.match(card, /<p class="price-tag" data-i18n="prices\.soon">/);
  assert.match(cards[0], /prices\.bundle\.name/);
  assert.match(cards[1], /prices\.completion\.name/);
  assert.equal(DICTIONARY['prices.soon'].de, 'Bald verfügbar');
  assert.equal(DICTIONARY['prices.soon'].en, 'Coming soon');
  assert.equal(DICTIONARY['prices.bundle.price'].de, '5,99 EUR');
  assert.equal(DICTIONARY['prices.bundle.price'].en, 'EUR 5.99');
  assert.equal(DICTIONARY['prices.completion.price'].de, '3,99 EUR');
  assert.equal(DICTIONARY['prices.completion.price'].en, 'EUR 3.99');
  assert.equal(DICTIONARY['prices.bundle.period'].de, DICTIONARY['prices.c2.period'].de);
});
