// first-open-notice.js — App-only thank-you notice shown on the first launch.
//
// The app is paid for once, so a first launch shows a short thank-you: thanks,
// the purpose in one line, a plea to try (the practice modes are free) and the
// one-time unlock of the remaining levels. Nothing here sells anything: there
// is no purchase prompt and no gating change, and dismissing only records an
// acknowledgement.
//
// The free-level sentence comes from the real gating probe in
// ./entitlement-panel.js (the same rule the Players panel uses) and the unlock
// range starts right after it, so the notice cannot drift from what the game
// actually serves. The practice-mode line only appears when the shared practice
// session module offers modes (PRACTICE_KINDS), so it cannot drift either.
//
// The acknowledgement lives in the Capacitor Preferences store under its own
// device-wide key, never in per-player progress, so it survives profile
// switches and app restarts and reappears only on a fresh install. When the
// store is unavailable the notice is still shown and the continue button
// still closes it. A dismiss opens a short cool-down (REOPEN_GUARD_MS) so the
// activation that closed the notice cannot immediately re-open the same
// dialog, and Escape closes it like the continue button.

import { DEFAULT_LOCALE, resolveLocale } from './parental-gate.js';
import { probeFreeLevels } from './entitlement-panel.js';
import { createPreferencesBackend } from './progress-store.js';

/** Device-wide key holding the acknowledgement; never per player. */
export const NOTICE_KEY = 'arithmoslayer:first-open-notice';

/** The only acknowledgement schema version this module understands. */
export const NOTICE_SCHEMA_VERSION = 1;

/**
 * The release whose "What is new" this notice carries. An acknowledgement made for an earlier
 * release (or before releases were recorded) no longer counts, so an upgrade shows the notice
 * once more; bump it with the copy (`notice.new.*`) for the next release.
 */
export const NOTICE_RELEASE = '1.2.1';

/** Cool-down after a dismiss during which a reopen request is ignored. */
export const REOPEN_GUARD_MS = 700;

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/**
 * Device-wide acknowledgement store around an injectable key-value backend.
 * A missing, corrupt or unknown-version document reads as not acknowledged; a
 * storage failure reads as not acknowledged and a failed write reports false.
 * @param {{get: Function, set: Function, isAvailable?: Function}} backend
 * @returns {object} acknowledgement API
 */
export function createNoticeStore(backend) {
  const available = () => Boolean(
    backend
    && typeof backend.get === 'function'
    && typeof backend.set === 'function'
    && (typeof backend.isAvailable !== 'function' || backend.isAvailable()),
  );

  return {
    isAvailable: available,

    /** Whether this install already acknowledged the notice. */
    async isAcknowledged() {
      if (!available()) return false;
      try {
        const raw = await backend.get(NOTICE_KEY);
        if (typeof raw !== 'string' || raw === '') return false;
        const parsed = JSON.parse(raw);
        return isPlainObject(parsed)
          && parsed.version === NOTICE_SCHEMA_VERSION
          && parsed.acknowledged === true
          && parsed.release === NOTICE_RELEASE;
      } catch {
        return false;
      }
    },

    /** Record the acknowledgement; false when the device store refused it. */
    async acknowledge(now = () => new Date().toISOString()) {
      if (!available()) return false;
      try {
        await backend.set(NOTICE_KEY, JSON.stringify({
          version: NOTICE_SCHEMA_VERSION,
          acknowledged: true,
          release: NOTICE_RELEASE,
          acknowledged_at: now(),
        }));
        return true;
      } catch {
        return false;
      }
    },
  };
}

/**
 * Accessible notice markup: thanks, then what is new in this release. It
 * deliberately carries no purchase or free-level copy (that lives in the
 * entitlement panel). All copy comes from the i18n dictionary through `translate`.
 * @param {{locale?: string, translate: Function, freeCount?: number,
 *   totalLevels?: number|null, practiceKinds?: string[]}} options
 * @returns {string} dialog markup for the caller to insert
 */
export function buildNoticeMarkup({
  locale = DEFAULT_LOCALE,
  translate,
  freeCount = 0,
  totalLevels = null,
  practiceKinds = [],
} = {}) {
  const loc = resolveLocale(locale);
  const tr = typeof translate === 'function' ? translate : (key) => key;
  const lines = [
    '<div class="overlay-card first-open-notice-card">',
    `  <h2 id="first-open-notice-title">${escapeHtml(tr('notice.title'))}</h2>`,
    `  <p class="notice-thanks">${escapeHtml(tr('notice.thanks'))}</p>`,
  ];
  lines.push(
    '  <section class="notice-new" aria-labelledby="first-open-notice-new">',
    `    <h3 id="first-open-notice-new">${escapeHtml(tr('notice.new.title', { version: NOTICE_RELEASE }))}</h3>`,
    '    <div class="notice-new-body">',
    '      <ul>',
    `        <li>${escapeHtml(tr('notice.new.angles'))}</li>`,
    `        <li>${escapeHtml(tr('notice.new.trophies'))}</li>`,
    `        <li class="notice-new-highlight">${escapeHtml(tr('notice.new.trophiesPractice'))}</li>`,
    `        <li>${escapeHtml(tr('notice.new.variety'))}</li>`,
    '      </ul>',
    '      <div class="notice-new-shots">',
    `        <img src="game/art/ui/whats-new-angles.webp" alt="${escapeHtml(tr('notice.new.shotAltAngles'))}" width="90" height="195" decoding="async">`,
    `        <img src="game/art/ui/whats-new-trophies.webp" alt="${escapeHtml(tr('notice.new.shotAlt'))}" width="90" height="171" decoding="async">`,
    '      </div>',
    '    </div>',
    '  </section>',
  );
  lines.push(`  <button type="button" class="diff-btn action-primary" data-notice-action="continue">${escapeHtml(tr('notice.continue'))}</button>`);
  lines.push('</div>');
  return lines.join('\n');
}

/**
 * The second card, shown right after "What is new": it points to the starting-level check on the
 * Levels page. The check itself sits behind the parental gate, so this card only offers the way in.
 */
export function buildPlacementCardMarkup({ locale = DEFAULT_LOCALE, translate } = {}) {
  resolveLocale(locale);
  const tr = typeof translate === 'function' ? translate : (key) => key;
  return [
    '<div class="overlay-card first-open-notice-card notice-placement-card">',
    `  <h2 id="first-open-notice-title">${escapeHtml(tr('notice.placement.title'))}</h2>`,
    `  <p>${escapeHtml(tr('notice.placement.text'))}</p>`,
    `  <p class="notice-placement-note">${escapeHtml(tr('notice.placement.note'))}</p>`,
    `  <button type="button" class="diff-btn action-primary" data-notice-action="place">${escapeHtml(tr('notice.placement.go'))}</button>`,
    `  <button type="button" class="diff-btn" data-notice-action="later">${escapeHtml(tr('notice.placement.skip'))}</button>`,
    '</div>',
  ].join('\n');
}

/** Default view: renders the notice into a hidden overlay shell. */
export function createNoticeView({ root } = {}) {
  if (!root) throw new TypeError('A first-open notice root is required');
  return {
    render(markup, handlers = {}) {
      root.innerHTML = markup;
      // One shot per button: a duplicate activation (a second click from the same tap,
      // a ghost click, or a stray Enter) must not re-open the notice.
      for (const button of root.querySelectorAll('[data-notice-action]')) {
        const action = handlers[button.dataset.noticeAction];
        if (typeof action === 'function') button.addEventListener('click', action, { once: true });
      }
      root.setAttribute('role', 'dialog');
      root.setAttribute('aria-modal', 'true');
      root.setAttribute('aria-labelledby', 'first-open-notice-title');
      if (!root.hasAttribute('tabindex')) root.setAttribute('tabindex', '-1');
    },
    show() {
      root.hidden = false;
      root.style.display = 'flex';
    },
    hide() {
      root.style.display = 'none';
    },
    focusContinue() {
      root.querySelector('[data-notice-action="continue"], [data-notice-action="place"]')?.focus();
    },
  };
}

/**
 * Create the first-open notice controller.
 *
 * `probe` and `view` are injectable for tests. The notice only shows when the
 * device has not acknowledged it yet; dismissing records the acknowledgement
 * and hides it even when the device store is unavailable.
 * @param {object} options
 * @returns {object} notice API
 */
export function createFirstOpenNotice({
  platform,
  translate,
  getLocale = () => DEFAULT_LOCALE,
  totalLevels = null,
  practiceKinds = [],
  backend,
  view,
  root,
  doc = globalThis.document,
  probe = probeFreeLevels,
  onAcknowledged = () => {},
  // Opens the starting-level check. Without it the notice is a single card.
  onPlacement = null,
  now = () => Date.now(),
} = {}) {
  const store = createNoticeStore(backend ?? createPreferencesBackend());
  const host = root ?? doc?.getElementById?.('first-open-notice') ?? null;
  const screen = view ?? createNoticeView({ root: host });

  let freeCount = 0;
  let visible = false;
  // 1 = thank-you and what is new, 2 = the starting-level card that follows it.
  let step = 1;
  let offerPlacement = false;
  let destroyed = false;
  // A dismiss is followed by a short cool-down: the tap that closed the notice
  // can deliver a second activation (ghost click, double tap, a reopening
  // button under the finger) and must not bring the same dialog back.
  let dismissedAt = -Infinity;

  async function computeFreeCount() {
    const max = Number.isInteger(totalLevels) && totalLevels > 0 ? totalLevels : undefined;
    try {
      freeCount = await probe(platform, max === undefined ? {} : { max });
    } catch {
      freeCount = 0;
    }
    if (!Number.isInteger(freeCount) || freeCount < 0) freeCount = 0;
  }

  function render() {
    if (destroyed) return;
    if (step === 2) {
      screen.render(buildPlacementCardMarkup({ locale: getLocale(), translate }), { place, later });
      return;
    }
    screen.render(buildNoticeMarkup({
      locale: getLocale(),
      translate,
      freeCount,
      totalLevels,
      practiceKinds,
    }), { continue: dismiss });
  }

  async function open({ urgent = false, placement = false } = {}) {
    if (destroyed) return false;
    // Already on screen: re-rendering it would only restart the dialog.
    if (visible) return false;
    if (!urgent && now() - dismissedAt < REOPEN_GUARD_MS) return false;
    visible = true;
    step = 1;
    offerPlacement = placement && typeof onPlacement === 'function';
    await computeFreeCount();
    if (destroyed) return false;
    render();
    screen.show();
    screen.focusContinue?.();
    return true;
  }

  async function dismiss() {
    if (!visible) return false;
    // Card 2 stays up behind card 1's continue button; only the acknowledgement is recorded now.
    const toPlacement = step === 1 && offerPlacement;
    if (toPlacement) {
      step = 2;
      render();
      screen.focusContinue?.();
    } else {
      visible = false;
      dismissedAt = now();
      // Hide first so a slow or unavailable device store can never block the
      // continue action; the acknowledgement is best effort.
      screen.hide();
    }
    const saved = await store.acknowledge();
    if (saved) onAcknowledged();
    return saved;
  }

  /** Card 2, "Find my starting level": close the notice, then open the check. */
  function place() {
    if (!visible || step !== 2) return false;
    visible = false;
    dismissedAt = now();
    screen.hide();
    onPlacement?.();
    return true;
  }

  /** Card 2, "Not now". */
  function later() {
    if (!visible || step !== 2) return false;
    visible = false;
    dismissedAt = now();
    screen.hide();
    return true;
  }

  /** Show only on a device that has not acknowledged the notice yet. */
  async function maybeShow() {
    if (destroyed) return false;
    if (await store.isAcknowledged()) return false;
    return open({ urgent: true, placement: true });
  }

  // Escape closes the notice like the continue button, so a dialog that fills
  // a small screen always has a way out.
  function keydown(event) {
    if (event?.key !== 'Escape' || !visible) return;
    if (step === 2) later(); else void dismiss();
  }
  doc?.addEventListener?.('keydown', keydown);

  function destroy() {
    destroyed = true;
    visible = false;
    doc?.removeEventListener?.('keydown', keydown);
    screen.hide?.();
  }

  return {
    maybeShow,
    open,
    dismiss,
    place,
    later,
    render,
    destroy,
    isOpen: () => visible,
    getFreeCount: () => freeCount,
    store,
  };
}

/** Create the controller and show it when this install has not seen it yet. */
export function mountFirstOpenNotice(options = {}) {
  const notice = createFirstOpenNotice(options);
  void notice.maybeShow();
  return notice;
}
