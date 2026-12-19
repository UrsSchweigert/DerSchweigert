// The compendium overlay: a searchable list of entries and one entry's page. The page markup lives in
// index.html (#compendium); this wires it. Entries and search are pure modules; KaTeX (self-hosted,
// vendor/katex) is imported the first time an entry with maths is opened, so players who never open
// the book never download it.
import { ENTRIES, entryById } from './entries.js';
import { buildIndex, search } from './search.js';
import { renderBlocks } from './render.js';

const KATEX_CSS = new URL('./vendor/katex/katex.min.css', import.meta.url).href;
let katexPromise = null;

/** KaTeX, loaded once; resolves null when it cannot load (offline web, blocked), so entries still read. */
export function loadKatex() {
  if (!katexPromise) {
    katexPromise = import('./vendor/katex/katex.esm.js')
      .then(mod => {
        if (!document.querySelector('link[data-katex]')) {
          const link = document.createElement('link');
          link.rel = 'stylesheet'; link.href = KATEX_CSS; link.dataset.katex = '';
          document.head.append(link);
        }
        return mod.default ?? mod;
      })
      .catch(() => { katexPromise = null; return null; });   // allow a retry on the next open
  }
  return katexPromise;
}

/**
 * @param {{doc?: Document, t: Function, getLocale: () => string, getAccess: () => Promise<{granted: boolean}>,
 *          entries?: readonly object[], onOpen?: () => void, onClose?: () => void}} deps
 */
export function createCompendium({ doc = document, t, getLocale, getAccess, entries = ENTRIES, onOpen, onClose }) {
  const root = doc.getElementById('compendium');
  const body = doc.getElementById('compendium-body');
  const input = doc.getElementById('compendium-search');
  const back = doc.getElementById('compendium-back');
  const close = doc.getElementById('compendium-close');
  const title = doc.getElementById('compendium-title');
  const searchRow = doc.getElementById('compendium-search-row');
  if (!root || !body || !input) return null;

  const index = buildIndex(entries);
  let opener = null;
  let view = { kind: 'list' };
  let token = 0;                     // a slow KaTeX load must not paint over a newer view

  const lang = () => (getLocale() === 'de' ? 'de' : 'en');
  const titleOf = e => e.title[lang()] ?? e.title.de;
  const gradeOf = e => (e.grade[0] === e.grade[1]
    ? t('compendium.gradeOne', { n: e.grade[0] }) : t('compendium.gradeRange', { from: e.grade[0], to: e.grade[1] }));
  const make = (tag, cls, text) => { const n = doc.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };

  function entryButton(entry) {
    const b = make('button', 'c-item');
    b.type = 'button';
    b.append(make('span', 'c-item-title', titleOf(entry)), make('span', 'c-item-meta', `${gradeOf(entry)} · ${t(`compendium.campaign.${entry.campaign}`)}`));
    b.addEventListener('click', () => showEntry(entry.id));
    return b;
  }

  function showList(query = '', locked = false) {
    view = { kind: 'list' };
    token++;
    title.textContent = t('compendium.title');
    back.hidden = true;
    searchRow.hidden = locked;
    body.replaceChildren();
    if (locked) {
      body.append(make('p', 'c-note', t('compendium.locked')));
    }
    const found = query.trim() ? search(index, query) : entries;
    if (!found.length) { body.append(make('p', 'c-empty', t('compendium.noResults'))); return; }
    const list = make('div', 'c-list');
    for (const entry of found) {
      if (locked) {                     // a teaser: the titles are public, the pages are not
        const row = make('div', 'c-item c-item-locked');
        row.append(make('span', 'c-item-title', titleOf(entry)), make('span', 'c-item-meta', `${gradeOf(entry)} · ${t(`compendium.campaign.${entry.campaign}`)}`));
        list.append(row);
      } else list.append(entryButton(entry));
    }
    body.append(list);
  }

  async function showEntry(id) {
    const entry = entryById(id);
    if (!entry) return showList(input.value);
    view = { kind: 'entry', id };
    const mine = ++token;
    title.textContent = titleOf(entry);
    back.hidden = false;
    searchRow.hidden = true;
    const hasMath = JSON.stringify(entry.body).includes('"tex"') || JSON.stringify(entry.body).includes('$');
    const katex = hasMath ? await loadKatex() : null;
    if (mine !== token) return;
    const blocks = entry.body[lang()] ?? entry.body.de;
    const page = make('article', 'c-page');
    page.append(make('p', 'c-grade', gradeOf(entry)));
    if (!entry.body[lang()]) page.append(make('p', 'c-note', t('compendium.germanOnly')));
    const content = make('div', 'c-content');
    renderBlocks(doc, content, blocks, { katex, labels: { tryIt: t('compendium.tryIt'), solution: t('compendium.showSolution') } });
    page.append(content);
    const related = (entry.related ?? []);
    if (related.length) {
      const wrap = make('div', 'c-related');
      wrap.append(make('h3', 'c-h', t('compendium.related')));
      const row = make('div', 'c-chips');
      for (const r of related) {
        const target = r.id ? entryById(r.id) : null;
        if (target) {
          const chip = make('button', 'c-chip', titleOf(target)); chip.type = 'button';
          chip.addEventListener('click', () => showEntry(target.id));
          row.append(chip);
        } else row.append(make('span', 'c-chip c-chip-soon', `${r.de} (${t('compendium.soon')})`));
      }
      wrap.append(row);
      page.append(wrap);
    }
    body.replaceChildren(page);
    body.scrollTop = 0;
  }

  async function open({ entryId = null, query = '' } = {}) {
    opener = doc.activeElement;
    onOpen?.();
    let granted = false;
    try { granted = (await getAccess())?.granted === true; } catch { granted = false; }
    input.value = query;
    root.style.display = 'flex';
    root.classList.toggle('is-locked', !granted);
    if (!granted) showList('', true);
    else if (entryId) await showEntry(entryId);
    else showList(query);
    title.focus();
  }

  function closeIt() {
    token++;
    root.style.display = 'none';
    onClose?.();
    if (opener?.isConnected && typeof opener.focus === 'function') opener.focus();
    opener = null;
  }

  input.addEventListener('input', () => showList(input.value));
  back.addEventListener('click', () => (view.kind === 'entry' ? showList(input.value) : closeIt()));
  close.addEventListener('click', closeIt);
  root.addEventListener('click', e => { if (e.target === root) closeIt(); });
  doc.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.style.display !== 'none') { e.preventDefault(); closeIt(); }
  });

  /** Redraws the current page, e.g. after a language switch. */
  function refresh() {
    if (root.style.display === 'none') return;
    if (view.kind === 'entry') showEntry(view.id); else showList(input.value, root.classList.contains('is-locked'));
  }

  return Object.freeze({ open, close: closeIt, refresh, isOpen: () => root.style.display !== 'none' });
}
