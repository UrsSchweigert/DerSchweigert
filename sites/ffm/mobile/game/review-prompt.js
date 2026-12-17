// review-prompt.js — App-only request for an App Store rating and review.
//
// Two entry points share one flow:
//   * a pop-up card on the level-clear screen, offered at most a few times
//     and only after the player has really played (REVIEW_AFTER_LEVEL);
//   * a "Rate Arithmo Slayer" button on the title screen's legal page, which
//     is always available and ignores the pop-up's spacing rules.
//
// Both go through the parental gate first: the players are children, and the
// review sheet belongs to the parent's Apple account. Passing the gate and
// calling the system review request counts as "rated". Apple never says
// whether a review was actually written, so that is the only signal there is.
// A rated install is never offered the pop-up again; the settings button
// stays, because asking for it again was the parent's own choice.
//
// Apple also caps the system sheet (three a year per app) and may skip it, so
// the pop-up is a polite pre-ask: "Not now" snoozes it for SNOOZE_DAYS, and
// the whole offer retires after MAX_ASKS appearances.
//
// The module is DOM-free and native-free: the Capacitor plugin, the key-value
// backend, the gate and its UI are injected, so node:test drives it all.

import {
  DEFAULT_LOCALE, gate as parentalGate, resolveLocale,
} from './parental-gate.js';

/** Device-wide key holding the review state; never per player. */
export const REVIEW_KEY = 'arithmoslayer:review-prompt';

/** The only schema version this module understands. */
export const REVIEW_SCHEMA_VERSION = 1;

/** Levels cleared before the pop-up may appear, per campaign. */
export const REVIEW_AFTER_LEVEL = Object.freeze({ 1: 4, 2: 2 });

/** Days "Not now" keeps the pop-up away. */
export const SNOOZE_DAYS = 120;

/** The pop-up retires for good after this many appearances. */
export const MAX_ASKS = 3;

/** The App Store listing (Mental math: Arithmo Slayer). */
export const APP_STORE_ID = '6832570305';

/** Opens the App Store's own review page, which Apple never suppresses. */
export const WRITE_REVIEW_URL = `itms-apps://apps.apple.com/app/id${APP_STORE_ID}?action=write-review`;

const DAY_MS = 24 * 60 * 60 * 1000;

export const STRINGS = Object.freeze({
  'review.title': { en: 'Enjoying Arithmo Slayer?', de: 'Gefällt dir Arithmo Slayer?' },
  'review.body': {
    en: 'A short rating or review from a parent helps other families find the game.',
    de: 'Eine kurze Bewertung von einem Elternteil hilft anderen Familien, das Spiel zu finden.',
  },
  'review.rate': { en: 'Rate (parents)', de: 'Bewerten (Eltern)' },
  'review.later': { en: 'Not now', de: 'Jetzt nicht' },
  'review.settings': { en: 'Rate Arithmo Slayer', de: 'Arithmo Slayer bewerten' },
});

/** Look up a string in the requested locale (falls back to English). */
export function reviewText(key, locale = DEFAULT_LOCALE) {
  const entry = STRINGS[key];
  if (!entry) return key;
  return entry[resolveLocale(locale)] ?? entry.en;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

const EMPTY = Object.freeze({ rated: false, asks: 0, lastAskedAt: null });

/**
 * Review state on an injectable key-value backend. A missing, corrupt or
 * unknown-version document reads as "never asked, not rated"; a storage
 * failure reads the same way and a failed write reports false. Failing open
 * is deliberate: the worst case is one extra polite ask, and the asks cap and
 * the snooze live in the same document, so they reset together.
 */
export function createReviewStore(backend) {
  const available = () => Boolean(
    backend
    && typeof backend.get === 'function'
    && typeof backend.set === 'function'
    && (typeof backend.isAvailable !== 'function' || backend.isAvailable()),
  );
  const read = async () => {
    if (!available()) return { ...EMPTY };
    try {
      const raw = await backend.get(REVIEW_KEY);
      if (typeof raw !== 'string' || raw === '') return { ...EMPTY };
      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed) || parsed.version !== REVIEW_SCHEMA_VERSION) return { ...EMPTY };
      return {
        rated: parsed.rated === true,
        asks: Number.isInteger(parsed.asks) && parsed.asks > 0 ? parsed.asks : 0,
        lastAskedAt: typeof parsed.lastAskedAt === 'string' ? parsed.lastAskedAt : null,
      };
    } catch {
      return { ...EMPTY };
    }
  };
  const write = async (state) => {
    if (!available()) return false;
    try {
      await backend.set(REVIEW_KEY, JSON.stringify({ version: REVIEW_SCHEMA_VERSION, ...state }));
      return true;
    } catch {
      return false;
    }
  };
  return { read, write };
}

/**
 * Whether the pop-up may be offered now. Pure: the caller passes the stored
 * state, the level just cleared and the clock.
 * @param {{rated: boolean, asks: number, lastAskedAt: string|null}} state
 * @param {{campaign: number, level: number, now?: number}} progress
 */
export function shouldOffer(state, { campaign, level, now = Date.now() } = {}) {
  if (state.rated) return false;
  if (state.asks >= MAX_ASKS) return false;
  const threshold = REVIEW_AFTER_LEVEL[campaign];
  if (!Number.isInteger(level) || !threshold || level < threshold) return false;
  if (state.lastAskedAt) {
    const last = Date.parse(state.lastAskedAt);
    if (Number.isFinite(last) && now - last < SNOOZE_DAYS * DAY_MS) return false;
  }
  return true;
}

/** Accessible markup for the pop-up card. */
export function buildReviewMarkup({ locale = DEFAULT_LOCALE } = {}) {
  const loc = resolveLocale(locale);
  return [
    '<div class="overlay-card review-prompt-card">',
    `  <h2 id="review-prompt-title">${escapeHtml(reviewText('review.title', loc))}</h2>`,
    `  <p id="review-prompt-body">${escapeHtml(reviewText('review.body', loc))}</p>`,
    `  <button type="button" class="diff-btn action-primary" data-review-action="rate">${escapeHtml(reviewText('review.rate', loc))}</button>`,
    `  <button type="button" class="diff-btn" data-review-action="later">${escapeHtml(reviewText('review.later', loc))}</button>`,
    '</div>',
  ].join('\n');
}

/** Read the InAppReview plugin lazily from the injected Capacitor scope. */
export function createReviewPlugin(scope = globalThis) {
  const native = () => scope?.Capacitor?.Plugins?.InAppReview ?? null;
  return {
    isAvailable: () => typeof native()?.requestReview === 'function',
    requestReview: () => native().requestReview(),
  };
}

/**
 * Create the review controller.
 * @param {{backend: object, plugin: object, gateUi: object, getLocale?: Function,
 *   gate?: Function, doc?: Document, now?: () => number}} options
 */
export function createReviewPrompt({
  backend,
  plugin = createReviewPlugin(),
  gateUi,
  getLocale = () => DEFAULT_LOCALE,
  gate = parentalGate,
  doc = globalThis.document,
  registerOverlay = null,
  now = () => Date.now(),
  openUrl = (url) => { globalThis.location.href = url; },
} = {}) {
  const store = createReviewStore(backend);
  let open = false;

  /**
   * Gate, then ask. The pop-up uses Apple's system sheet, which may be skipped
   * (it is capped per year); the settings button passes { viaStore: true } and
   * opens the App Store review page instead, because a parent who chose to rate
   * must always land somewhere. Resolves true once the request was made.
   */
  async function rate({ viaStore = false } = {}) {
    if (!viaStore && !plugin?.isAvailable?.()) return false;
    let allowed = false;
    try {
      allowed = await gate({ ui: gateUi, action: 'review', locale: resolveLocale(getLocale()) });
    } catch {
      allowed = false;
    }
    if (!allowed) return false;
    // Recorded before the request: the sheet may resolve late or never, and a
    // parent who got this far must not be asked again on the next level.
    const state = await store.read();
    await store.write({ ...state, rated: true });
    try {
      if (viaStore) openUrl(WRITE_REVIEW_URL);
      else await plugin.requestReview();
    } catch {
      // The sheet is Apple's to show or skip; nothing to recover.
    }
    return true;
  }

  /**
   * Offer the pop-up after a campaign level was cleared. Resolves true when
   * the card was shown. It never stacks on itself or on an open dialog.
   */
  async function maybeOffer({ campaign, level } = {}) {
    if (open || !doc?.body || !plugin?.isAvailable?.()) return false;
    const state = await store.read();
    if (!shouldOffer(state, { campaign, level, now: now() })) return false;
    // Counted when shown, not when answered: closing the app on the card must
    // still spend the ask, or a dismissed-by-force-quit card would return at once.
    await store.write({ ...state, asks: state.asks + 1, lastAskedAt: new Date(now()).toISOString() });
    open = true;
    const host = doc.createElement('div');
    host.className = 'overlay review-prompt-overlay';
    host.style.display = 'flex';
    host.setAttribute('role', 'dialog');
    host.setAttribute('aria-modal', 'true');
    host.setAttribute('aria-labelledby', 'review-prompt-title');
    host.setAttribute('aria-describedby', 'review-prompt-body');
    host.innerHTML = buildReviewMarkup({ locale: getLocale() });
    doc.body.appendChild(host);
    // The card opens over the level-clear dialog, whose focus trap sets every
    // other body child inert; without joining it the card cannot be tapped.
    const unregister = typeof registerOverlay === 'function' ? registerOverlay(host) : null;
    const close = () => { open = false; unregister?.(); host.remove(); };
    host.querySelector('[data-review-action="later"]')?.addEventListener('click', close);
    host.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
    host.querySelector('[data-review-action="rate"]')?.addEventListener('click', async () => {
      // A wrong answer or a cancelled gate leaves the card up, so the parent
      // can try again or choose Not now.
      if (await rate()) close();
    });
    host.querySelector('[data-review-action="rate"]')?.focus();
    return true;
  }

  /**
   * Wire a title-screen button. It is revealed only where the plugin exists
   * (so only in the app) and always starts the gated flow to the App Store
   * review page, whatever the pop-up's state. Returns
   * the relabel function for a locale change, or null when nothing was wired.
   */
  function bindSettingsButton(button) {
    if (!button || !plugin?.isAvailable?.()) return null;
    const render = () => { button.textContent = reviewText('review.settings', getLocale()); };
    render();
    button.hidden = false;
    button.addEventListener('click', () => { rate({ viaStore: true }); });
    return render;
  }

  return { rate, maybeOffer, bindSettingsButton, store };
}
