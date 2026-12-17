// trophy-shelf.js — the Players-page summary and the shelf screen. DOM only; the engine decides what is
// earned. Everything is quiet: no sound, no badge counts shouting for attention, nothing locked behind a price.
import {
  CLUSTERS, TROPHIES, MILESTONES, HIDDEN, trophyById, sanitizeRecord, clusterProgress, SHOWCASE_LIMIT,
} from './trophies.js';
import { trophyName, trophyDescription } from './trophy-text.js';
import { medallionSvg, kindOf } from './trophy-art.js';

const STRINGS = {
  'trophy.shelf.title': 'Trophies',
  'trophy.shelf.close': 'Close',
  'trophy.shelf.milestones': 'Milestones',
  'trophy.shelf.surprises': 'Surprises',
  'trophy.shelf.surprisesLeft': '{n} surprises left to find',
  'trophy.shelf.moreShelves': 'More shelves wait further on.',
  'trophy.shelf.count': '{earned} / {total}',
  'trophy.shelf.progress': '{have} / {need} correct answers',
  'trophy.shelf.earnedOn': 'Earned {date}',
  'trophy.shelf.notYet': 'Not earned yet.',
  'trophy.shelf.found': 'Found on your shelf',
  'trophy.shelf.hint': 'Tap any trophy to see what it is for, and when you earned it.',
  'trophy.shelf.hiddenName': 'Surprise',
  'trophy.shelf.hiddenDesc': 'Keep playing to find it.',
  'trophy.shelf.item': '{name}, {state}',
  'trophy.shelf.state.earned': 'earned',
  'trophy.shelf.state.locked': 'not yet earned',
  'trophy.title.aria': 'Trophies on show',
};
// A trophy that pops in is one found while playing, not the quiet grant an existing player gets once.
// The sparks come from the game's HUD burst (dom-burst.js), handed in as `burst`; without one the trophy still pops.
const freshIds = (record, seenList) => Object.keys(record.earned)
  .filter((id) => trophyById(id) && !seenList.includes(id) && record.earned[id].src !== 'retro');

const countOf = (record) => ({ earned: Object.keys(record.earned).filter((id) => trophyById(id)).length, total: TROPHIES.length });
const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
const dateText = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(); };

export function mountTrophyShelf({
  doc = globalThis.document, root, adapter, translate = null, getCleared = () => ({}),
  onShowcaseChange = () => {}, onClose = () => {}, burst = null,
} = {}) {
  const t = (key, vars) => {
    const translated = typeof translate === 'function' ? translate(key, vars) : key;
    return translated && translated !== key ? translated : fill(STRINGS[key] ?? key, vars);
  };
  const node = (tag, className = '', text = '') => {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  let overlay = null;
  let selected = null;
  const popped = new Set();

  const load = async () => {
    const profileId = (await adapter.getActiveProfile())?.id;
    return { profileId, record: sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null) };
  };

  function medallion(trophy, record, { onPick } = {}) {
    const earned = Boolean(record.earned[trophy.id]);
    const hiddenLocked = trophy.hidden && !earned;
    const name = hiddenLocked ? t('trophy.shelf.hiddenName') : trophyName(trophy, (k, v) => t(k, v));
    const button = node('button', `trophy-medallion${selected === trophy.id ? ' is-selected' : ''}`);
    button.dataset.trophy = trophy.id;
    button.type = 'button';
    button.setAttribute('aria-label', t('trophy.shelf.item', { name, state: t(earned ? 'trophy.shelf.state.earned' : 'trophy.shelf.state.locked') }));
    button.setAttribute('aria-pressed', String(selected === trophy.id));
    button.innerHTML = medallionSvg({ glyph: hiddenLocked ? 'star' : trophy.glyph, kind: kindOf(trophy), earned });
    if (typeof onPick === 'function') button.addEventListener('click', () => onPick(trophy));
    return button;
  }

  function detail(record, profileId) {
    const box = node('div', 'trophy-detail');
    box.setAttribute('role', 'status');
    const trophy = selected ? trophyById(selected) : null;
    if (!trophy) { box.append(node('p', 'trophy-hint', t('trophy.shelf.hint'))); return box; }
    const earned = record.earned[trophy.id];
    const hiddenLocked = trophy.hidden && !earned;
    box.append(node('strong', 'trophy-detail-name', hiddenLocked ? t('trophy.shelf.hiddenName') : trophyName(trophy, (k, v) => t(k, v))));
    box.append(node('p', 'trophy-detail-desc', hiddenLocked ? t('trophy.shelf.hiddenDesc') : trophyDescription(trophy, (k, v) => t(k, v))));
    if (earned) {
      const when = dateText(earned.at);
      box.append(node('p', 'trophy-detail-meta', earned.src === 'retro' ? t('trophy.shelf.found') : t('trophy.shelf.earnedOn', { date: when })));
    } else {
      box.append(node('p', 'trophy-detail-meta', t('trophy.shelf.notYet')));
      const progress = trophy.group === 'cluster' && trophy.tier !== 'cap' ? clusterProgress(record, trophy.cluster) : null;
      if (progress) box.append(node('p', 'trophy-detail-meta', t('trophy.shelf.progress', { have: Math.min(progress.have, trophy.need), need: trophy.need })));
    }
    return box;
  }

  async function render() {
    if (!overlay) return;
    const { profileId, record } = await load();
    const card = node('div', 'overlay-card trophy-shelf-card');
    const head = node('div', 'trophy-shelf-head');
    head.append(node('h2', '', t('trophy.shelf.title')), node('span', 'trophy-count', t('trophy.shelf.count', countOf(record))));
    const close = node('button', 'diff-btn trophy-close', t('trophy.shelf.close'));
    close.type = 'button';
    close.addEventListener('click', hide);
    head.append(close);
    card.append(head, detail(record, profileId));
    const pick = (trophy) => { selected = trophy.id; void render(); };
    const section = (title) => { const sec = node('section', 'trophy-section'); sec.append(node('h3', '', title)); return sec; };

    // One screen, no scrolling: every trophy has its slot, earned ones in colour, the rest as outlines.
    const milestones = section(t('trophy.shelf.milestones'));
    const row = node('div', 'trophy-row trophy-row-milestones');
    for (const m of MILESTONES) row.append(medallion(trophyById(m.id), record, { onPick: pick }));
    milestones.append(row);
    card.append(milestones);

    const grid = node('div', 'trophy-clusters');
    for (const cluster of CLUSTERS) {
      const block = node('section', 'trophy-block');
      block.append(node('h3', '', t(`trophy.cluster.${cluster.id}`)));
      const line = node('div', 'trophy-row trophy-row-cluster');
      for (const trophy of TROPHIES.filter((tr) => tr.cluster === cluster.id)) line.append(medallion(trophy, record, { onPick: pick }));
      block.append(line);
      grid.append(block);
    }
    card.append(grid);

    const surprises = section(t('trophy.shelf.surprises'));
    const line = node('div', 'trophy-row trophy-row-surprises');
    for (const h of HIDDEN) line.append(medallion(trophyById(h.id), record, { onPick: pick }));
    surprises.append(line);
    card.append(surprises);

    overlay.replaceChildren(card);
    fitShelf();
    // The first visit after a trophy was earned: it pops in with a few sparks, once.
    for (const id of freshIds(record, record.seen)) {
      if (popped.has(id)) continue;
      popped.add(id);
      const target = overlay.querySelector(`[data-trophy="${id}"]`);
      if (!target) continue;
      target.classList.add('trophy-pop');
      burst?.burst?.(target, 'trophy', 12);
    }
    if (profileId) void adapter.markTrophiesSeen(profileId).catch(() => {});
  }

  // One screen, no scrolling: the largest medallion size at which the whole card fits the window, found by trying
  // sizes (labels, the detail panel and the safe areas all differ per device, so a formula would only guess).
  function fitShelf() {
    if (!overlay) return;
    const cardBox = () => overlay.firstElementChild?.getBoundingClientRect();
    const fits = () => {
      const box = cardBox();
      if (!box) return true;
      const card = overlay.firstElementChild;
      return box.bottom + 8 <= overlay.clientHeight && box.right <= overlay.clientWidth
        && card.scrollWidth <= card.clientWidth + 1
        && [...overlay.querySelectorAll('.trophy-row')].every((row) => row.scrollWidth <= row.clientWidth + 1);
    };
    let lo = 28;
    let hi = 56;
    overlay.style.setProperty('--cell', `${hi}px`);
    overlay.style.overflowY = 'hidden';
    if (fits()) return;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      overlay.style.setProperty('--cell', `${mid}px`);
      if (fits()) lo = mid; else hi = mid;
    }
    overlay.style.setProperty('--cell', `${lo}px`);
    // Smaller than this is too small to tap: a very short window may scroll instead.
    if (!fits()) overlay.style.overflowY = 'auto';
  }
  const onResize = () => fitShelf();

  function onKey(event) { if (event.key === 'Escape') hide(); }
  async function show() {
    if (overlay) return;
    overlay = node('div', 'overlay trophy-shelf');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', t('trophy.shelf.title'));
    overlay.style.display = 'flex';
    selected = null;
    (root ?? doc.body).append(overlay);
    doc.addEventListener('keydown', onKey);
    globalThis.addEventListener?.('resize', onResize);
    const sync = adapter.syncTrophies ? Promise.resolve(getCleared()).then(async (cleared) => {
      const profileId = (await adapter.getActiveProfile())?.id;
      if (profileId) await adapter.syncTrophies({ profileId, cleared });
    }).catch(() => {}) : Promise.resolve();
    await sync;
    await render();
    overlay?.querySelector('.trophy-close')?.focus?.();
  }
  function hide() {
    if (!overlay) return;
    doc.removeEventListener('keydown', onKey);
    globalThis.removeEventListener?.('resize', onResize);
    overlay.remove();
    overlay = null;
    onClose();
  }

  return { show, hide, isOpen: () => Boolean(overlay), refresh: render };
}

const WEIGHT = { hidden: 5, milestone: 4, cap: 3, gold: 2, silver: 1, bronze: 0 };

/**
 * The trophies shown for one player: their three freshest, newest first. Always their own record, never chosen by
 * hand, so the title screen keeps telling what they just won. Trophies found in one run share a time; among
 * those the rarer shows first.
 */
export function effectiveShowcase(record) {
  return Object.keys(record.earned)
    .map((id) => trophyById(id)).filter(Boolean)
    .sort((a, b) => String(record.earned[b.id].at ?? '').localeCompare(String(record.earned[a.id].at ?? ''))
      || (WEIGHT[kindOf(b)] - WEIGHT[kindOf(a)]) || a.id.localeCompare(b.id))
    .slice(0, SHOWCASE_LIMIT).map((tr) => tr.id);
}

/** The player's freshest trophy as a medallion (SVG text) with its name, for the row on the Players page; null when none. */
export async function latestTrophy({ adapter, profileId, translate = null }) {
  const t = (key, vars) => {
    const translated = typeof translate === 'function' ? translate(key, vars) : key;
    return translated && translated !== key ? translated : fill(STRINGS[key] ?? key, vars);
  };
  const record = sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null);
  const trophy = trophyById(effectiveShowcase(record)[0]);
  if (!trophy) return null;
  const label = trophyName(trophy, (k, v) => t(k, v));
  return { html: medallionSvg({ glyph: trophy.glyph, kind: kindOf(trophy), earned: true, label }), label };
}

/** The title-screen showcase: up to three small medallions right of the hero portrait (CSS shows one on a portrait phone). */
export async function renderTitleTrophies({ doc = globalThis.document, root, adapter, translate = null, burst = null }) {
  if (!root) return;
  const t = (key, vars) => {
    const translated = typeof translate === 'function' ? translate(key, vars) : key;
    return translated && translated !== key ? translated : fill(STRINGS[key] ?? key, vars);
  };
  const profileId = (await adapter.getActiveProfile())?.id;
  const record = sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null);
  const trophies = effectiveShowcase(record);
  const items = trophies.map((id) => trophyById(id)).filter(Boolean).map((trophy) => {
    const item = doc.createElement('span');
    item.className = 'trophy-pip';
    item.innerHTML = medallionSvg({ glyph: trophy.glyph, kind: kindOf(trophy), earned: true });
    return item;
  });
  items.forEach((item, index) => { item.dataset.trophy = trophies[index]; });
  root.replaceChildren(...items);
  root.hidden = items.length === 0;
  root.setAttribute('aria-label', t('trophy.title.aria'));
  await popFreshOnTitle({ doc, root, adapter, record, burst });
}

const visible = (el) => Boolean(el && !el.hidden && (el.getClientRects?.().length ?? 1) > 0);

/**
 * Pops in the title-screen trophies the player has not yet seen there, with sparks, once. It only runs while the
 * strip is actually on screen: after a level the title is hidden, so the pop waits for the player's return.
 */
export async function popFreshOnTitle({ root, adapter, record = null, burst = null }) {
  if (!root || !visible(root)) return [];
  const profileId = (await adapter.getActiveProfile())?.id;
  if (!profileId) return [];
  const rec = record ?? sanitizeRecord(await adapter.getTrophies(profileId));
  const shownList = [...root.querySelectorAll('[data-trophy]')].map((el) => el.dataset.trophy);
  const fresh = freshIds(rec, rec.shown).filter((id) => shownList.includes(id));
  if (fresh.length === 0) return [];
  fresh.forEach((id, index) => {
    const pip = root.querySelector(`[data-trophy="${id}"]`);
    if (!pip) return;
    pip.style.setProperty('--pop-delay', `${index * 120}ms`);
    pip.classList.add('trophy-pop');
    burst?.burst?.(pip, 'trophy', 10);
  });
  await adapter.markTrophiesShown(profileId, fresh).catch(() => {});
  return fresh;
}

export { STRINGS as TROPHY_SHELF_STRINGS };
