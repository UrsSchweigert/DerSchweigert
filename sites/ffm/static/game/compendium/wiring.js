// Glue between the game and the compendium, kept out of main.js: the book button, the access check, the
// tally of what went wrong this attempt, and the offer on the level-clear and game-over cards.
import { ENTRIES } from './entries.js';
import { createCompendium } from './compendium.js';
import { compendiumAccess } from './access.js';
import { suggestEntries } from './suggest.js';

const BOOK = new URL('./book.webp', import.meta.url).href;

/**
 * @param {{doc?: Document, t: Function, getLocale: () => string, onLocaleChange: (fn: Function) => void,
 *          platform: {isApp: boolean, getBillingStatus: Function, getOwnedProductIds?: Function},
 *          registerOverlay?: (overlay: Element) => Function}} deps
 *   `registerOverlay` joins the game's modal trap (modal-focus.js). Without it the book opened over the
 *   level-clear or game-over card would sit under that card's `inert` background rule and take no clicks.
 */
export function createCompendiumWiring({ doc = document, t, getLocale, onLocaleChange, platform, registerOverlay }) {
  async function access() {
    let premiumAccess = false;
    let ownedProductIds = [];
    try { premiumAccess = (await platform.getBillingStatus())?.premium_access === true; } catch { /* treated as not owned */ }
    if (platform.isApp) {
      try { ownedProductIds = (await platform.getOwnedProductIds?.()) ?? []; } catch { ownedProductIds = []; }
    }
    return compendiumAccess({ premiumAccess, ownedProductIds });
  }

  const book = createCompendium({ doc, t, getLocale, getAccess: access });
  if (!book) return null;
  registerOverlay?.(doc.getElementById('compendium'));
  doc.getElementById('btn-compendium')?.addEventListener('click', () => book.open());

  // What was answered wrongly since the level began: the game-over card points at the most-missed topic.
  let missed = new Map();
  const titleOf = entry => entry.title[getLocale() === 'de' ? 'de' : 'en'] ?? entry.title.de;

  function renderOffer(id, entries) {
    const box = doc.getElementById(id);
    if (!box) return;
    shown.set(id, entries);
    box.replaceChildren();
    box.hidden = entries.length === 0;
    if (!entries.length) return;
    const heading = doc.createElement('p');
    heading.className = 'compendium-offer-title';
    heading.textContent = t('compendium.offerTitle');
    const row = doc.createElement('div');
    row.className = 'compendium-offer-row';
    for (const entry of entries) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'compendium-offer-btn';
      const icon = doc.createElement('img');
      icon.src = BOOK; icon.alt = ''; icon.width = 28; icon.height = 28;
      b.append(icon, titleOf(entry));
      b.addEventListener('click', () => book.open({ entryId: entry.id }));
      row.append(b);
    }
    box.append(heading, row);
  }

  // The language switch stays reachable on both cards, so a shown offer is drawn again in the new language.
  const shown = new Map();
  onLocaleChange(() => {
    book.refresh();
    for (const [id, entries] of shown) if (!doc.getElementById(id)?.hidden) renderOffer(id, entries);
  });

  return Object.freeze({
    open: opts => book.open(opts),
    /** A wrong answer: remember which kind of question it was. */
    noteMiss(problem) {
      for (const key of new Set([problem?.kind, problem?.base, problem?.operation].filter(k => typeof k === 'string'))) {
        missed.set(key, (missed.get(key) ?? 0) + 1);
      }
    },
    resetMisses() { missed = new Map(); },
    /**
     * Fills a card's offer with up to three entries, or hides it. Only players who own the compendium are
     * offered it here (the book in the title bar stays visible to everyone and shows what is inside).
     */
    async offer(id, { campaign, level, nextLevel = false }) {
      const box = doc.getElementById(id);
      if (box) box.hidden = true;
      let granted = false;
      try { granted = (await access()).granted; } catch { granted = false; }
      if (!granted) return;
      const byMisses = [...missed.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k);
      renderOffer(id, suggestEntries(ENTRIES, { campaign, level, missed: byMisses, nextLevel }));
    },
  });
}
