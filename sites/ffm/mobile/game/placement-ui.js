// placement-ui.js — App-only dialog for "Find my starting level".
//
// Flow: parental gate -> intro -> a handful of questions (placement.js) -> a suggested level the
// parent can nudge with - / + and must confirm -> every level below it opens. Nothing is scored,
// nothing is timed and nothing is saved until the parent confirms the result. All copy comes from
// the i18n dictionary through `translate`; the markup builders are pure so node:test can pin them.

import { DEFAULT_LOCALE, resolveLocale } from './parental-gate.js';
import { createPlacementSession, TOTAL_LEVELS } from './placement.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const tr = (translate) => (typeof translate === 'function' ? translate : (key) => key);

/** Text of a question's prompt: literal, or a translated template. */
export function promptText(question, translate) {
  if (question.prompt) return question.prompt;
  return tr(translate)(question.promptKey, question.vars ?? {});
}

export function buildIntroMarkup({ translate, campaignName }) {
  const t = tr(translate);
  return [
    '<div class="overlay-card placement-card">',
    `  <h2 id="placement-title">${escapeHtml(t('placement.title'))}</h2>`,
    `  <p class="placement-campaign">${escapeHtml(campaignName)}</p>`,
    `  <p>${escapeHtml(t('placement.intro'))}</p>`,
    `  <p>${escapeHtml(t('placement.introHelp'))}</p>`,
    `  <button type="button" class="diff-btn action-primary" data-placement-action="start">${escapeHtml(t('placement.start'))}</button>`,
    `  <button type="button" class="diff-btn" data-placement-action="cancel">${escapeHtml(t('placement.cancel'))}</button>`,
    '</div>',
  ].join('\n');
}

export function buildQuestionMarkup({ translate, question, number }) {
  const t = tr(translate);
  const buttons = question.options.map((option) => {
    const label = option.labelKey ? t(option.labelKey) : option.key;
    const inner = option.html ?? escapeHtml(label);
    return `    <button type="button" class="diff-btn placement-option" data-placement-option="${escapeHtml(option.key)}">${inner}</button>`;
  });
  return [
    '<div class="overlay-card placement-card">',
    `  <h2 id="placement-title">${escapeHtml(t('placement.questionNumber', { n: number }))}</h2>`,
    `  <p class="placement-question" id="placement-question">${question.promptHtml ?? escapeHtml(promptText(question, translate))}</p>`,
    '  <div class="placement-options" role="group" aria-labelledby="placement-question">',
    ...buttons,
    '  </div>',
    `  <button type="button" class="placement-skip" data-placement-option="">${escapeHtml(t('placement.dontKnow'))}</button>`,
    `  <button type="button" class="placement-skip" data-placement-action="cancel">${escapeHtml(t('placement.cancel'))}</button>`,
    '</div>',
  ].join('\n');
}

export function buildResultMarkup({ translate, campaignName, level, total, nextLevel, limit = total, suggested = level }) {
  const t = tr(translate);
  const nothingToOpen = level <= nextLevel;
  const lines = [
    '<div class="overlay-card placement-card">',
    `  <h2 id="placement-title">${escapeHtml(t('placement.resultTitle'))}</h2>`,
    `  <p class="placement-campaign">${escapeHtml(campaignName)}</p>`,
    '  <div class="placement-stepper" role="group">',
    `    <button type="button" class="diff-btn" data-placement-action="down" aria-label="${escapeHtml(t('placement.lower'))}"${level <= 1 ? ' disabled' : ''}>−</button>`,
    `    <output class="placement-level" id="placement-level" aria-live="polite">${escapeHtml(t('placement.levelOutput', { level }))}</output>`,
    `    <button type="button" class="diff-btn" data-placement-action="up" aria-label="${escapeHtml(t('placement.higher'))}"${level >= Math.min(total, limit) ? ' disabled' : ''}>+</button>`,
    '  </div>',
  ];
  // The answers pointed past what this player can open without the unlock: say so, and start at the highest level that is open.
  if (suggested > limit) lines.push(`  <p class="placement-capped">${escapeHtml(t('placement.capped', { suggested, level: limit }))}</p>`);
  if (nothingToOpen) {
    lines.push(`  <p>${escapeHtml(t('placement.alreadyPast', { level: nextLevel }))}</p>`);
  } else {
    lines.push(
      `  <p>${escapeHtml(t('placement.confirmText', { level }))}</p>`,
      `  <p class="placement-fine">${escapeHtml(t('placement.fineprint'))}</p>`,
    );
  }
  lines.push(
    `  <button type="button" class="diff-btn action-primary" data-placement-action="confirm"${nothingToOpen ? ' disabled' : ''}>${escapeHtml(t('placement.confirm', { level }))}</button>`,
    `  <button type="button" class="diff-btn" data-placement-action="cancel">${escapeHtml(t('placement.cancel'))}</button>`,
    '</div>',
  );
  return lines.join('\n');
}

export function buildDoneMarkup({ translate, level }) {
  const t = tr(translate);
  return [
    '<div class="overlay-card placement-card">',
    `  <h2 id="placement-title">${escapeHtml(t('placement.doneTitle'))}</h2>`,
    `  <p>${escapeHtml(t('placement.doneText', { level }))}</p>`,
    `  <button type="button" class="diff-btn action-primary" data-placement-action="close">${escapeHtml(t('placement.close'))}</button>`,
    '</div>',
  ].join('\n');
}

/**
 * The flow controller. `getContext(campaign)` returns { name, nextLevel, reachable } (reachable: the highest
 * level this player can open, the free ones unless the campaign is unlocked) for the campaign on
 * screen; `apply({campaign, level})` opens the levels below and resolves { opened, startLevel };
 * `questionFor` supplies Campaign II's own questions.
 */
export function createPlacementFlow({
  doc = globalThis.document,
  translate,
  getLocale = () => DEFAULT_LOCALE,
  gate,
  gateUi,
  questionFor = null,
  getContext,
  apply,
  registerOverlay = null,
  onApplied = () => {},
  seed = () => Date.now(),
  now = () => Date.now(),
} = {}) {
  if (typeof getContext !== 'function' || typeof apply !== 'function') {
    throw new TypeError('A placement flow needs getContext and apply');
  }
  let host = null;
  let unregister = null;

  function close() {
    unregister?.();
    unregister = null;
    host?.remove();
    host = null;
  }

  function mount() {
    host = doc.createElement('div');
    host.className = 'overlay placement-overlay';
    host.style.display = 'flex';
    host.setAttribute('role', 'dialog');
    host.setAttribute('aria-modal', 'true');
    host.setAttribute('aria-labelledby', 'placement-title');
    doc.body.appendChild(host);
    unregister = typeof registerOverlay === 'function' ? registerOverlay(host) : null;
    host.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  }

  function show(markup, handlers) {
    host.innerHTML = markup;
    for (const button of host.querySelectorAll('[data-placement-action]')) {
      const run = handlers[button.dataset.placementAction];
      if (run) button.addEventListener('click', run);
    }
    for (const button of host.querySelectorAll('[data-placement-option]')) {
      if (handlers.option) button.addEventListener('click', () => handlers.option(button.dataset.placementOption));
    }
    (host.querySelector('.action-primary, .placement-option') ?? host).focus?.();
  }

  async function open({ campaign } = {}) {
    if (host) return false;
    if (!TOTAL_LEVELS[campaign]) return false;
    let allowed = false;
    try {
      allowed = await gate({ ui: gateUi, action: 'placement', locale: resolveLocale(getLocale()) });
    } catch {
      allowed = false;
    }
    if (!allowed || host) return false;
    const context = await getContext(campaign);
    if (host) return false;
    const total = TOTAL_LEVELS[campaign];
    const limit = Math.max(1, Math.min(total, context.reachable ?? total));
    const session = createPlacementSession({ campaign, seed: seed(), questionFor });
    mount();

    let shownAt = now();
    const showQuestion = () => {
      shownAt = now();
      if (session.done) { suggested = session.result().level; showResult(Math.min(suggested, limit)); return; }
      show(buildQuestionMarkup({ translate, question: session.question(), number: session.asked + 1 }), {
        cancel: close,
        option: (key) => { session.answer(key, now() - shownAt); showQuestion(); },
      });
    };
    let suggested = 1;
    const showResult = (level) => {
      show(buildResultMarkup({ translate, campaignName: context.name, level, total, nextLevel: context.nextLevel, limit, suggested }), {
        cancel: close,
        down: () => showResult(Math.max(1, level - 1)),
        up: () => showResult(Math.min(limit, level + 1)),
        confirm: async () => {
          for (const button of host.querySelectorAll('button')) button.disabled = true;
          try {
            const result = await apply({ campaign, level });
            show(buildDoneMarkup({ translate, level }), { close });
            onApplied({ campaign, level, ...result });
          } catch (error) {
            console.error('Unable to set the starting level', error);
            showResult(level);
          }
        },
      });
    };
    show(buildIntroMarkup({ translate, campaignName: context.name }), { cancel: close, start: showQuestion });
    return true;
  }

  return { open, close, isOpen: () => Boolean(host) };
}
