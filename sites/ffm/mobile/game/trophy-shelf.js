// trophy-shelf.js — the Players-page summary and the shelf screen. DOM only; the engine decides what is
// earned. Everything is quiet: no sound, no badge counts shouting for attention, nothing locked behind a price.
import {
  CLUSTERS, TROPHIES, MILESTONES, HIDDEN, trophyById, sanitizeRecord, clusterProgress, totals, SHOWCASE_LIMIT,
} from './trophies.js';
import { trophyName, trophyDescription } from './trophy-text.js';
import { medallionSvg, kindOf } from './trophy-art.js';

const STRINGS = {
  'trophy.shelf.title': 'Trophies',
  'trophy.shelf.open': 'Open trophy shelf',
  'trophy.shelf.close': 'Close',
  'trophy.shelf.milestones': 'Milestones',
  'trophy.shelf.surprises': 'Surprises',
  'trophy.shelf.surprisesLeft': '{n} surprises left to find',
  'trophy.shelf.moreShelves': 'More shelves wait further on.',
  'trophy.shelf.count': '{earned} / {total}',
  'trophy.shelf.progress': '{have} / {need} correct answers',
  'trophy.shelf.earnedOn': 'Earned {date}',
  'trophy.shelf.found': 'Found on your shelf',
  'trophy.shelf.pick': 'Show on title screen',
  'trophy.shelf.unpick': 'Remove from title screen',
  'trophy.shelf.pickFull': 'Three trophies are on the title screen already.',
  'trophy.shelf.hint': 'Tap a medallion to read what it is for.',
  'trophy.shelf.hiddenName': 'Surprise',
  'trophy.shelf.hiddenDesc': 'Keep playing to find it.',
  'trophy.shelf.item': '{name}, {state}',
  'trophy.shelf.state.earned': 'earned',
  'trophy.shelf.state.locked': 'not yet earned',
  'trophy.title.aria': 'Trophies on show',
};
const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
const dateText = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(); };

export function mountTrophyShelf({
  doc = globalThis.document, root, adapter, translate = null, getCleared = () => ({}), isOpen = async () => ({}),
  onShowcaseChange = () => {}, onClose = () => {},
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

  const load = async () => {
    const profileId = (await adapter.getActiveProfile())?.id;
    return { profileId, record: sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null) };
  };

  function medallion(trophy, record, { onPick } = {}) {
    const earned = Boolean(record.earned[trophy.id]);
    const hiddenLocked = trophy.hidden && !earned;
    const name = hiddenLocked ? t('trophy.shelf.hiddenName') : trophyName(trophy, (k, v) => t(k, v));
    const button = node('button', `trophy-medallion${selected === trophy.id ? ' is-selected' : ''}`);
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
      const inShowcase = record.showcase.includes(trophy.id);
      const full = !inShowcase && record.showcase.length >= SHOWCASE_LIMIT;
      const pick = node('button', 'diff-btn trophy-pick', t(inShowcase ? 'trophy.shelf.unpick' : 'trophy.shelf.pick'));
      pick.type = 'button';
      pick.disabled = full;
      if (full) box.append(node('p', 'trophy-detail-meta', t('trophy.shelf.pickFull')));
      pick.addEventListener('click', async () => {
        const next = inShowcase ? record.showcase.filter((id) => id !== trophy.id) : [...record.showcase, trophy.id];
        await adapter.setTrophyShowcase(profileId, next);
        onShowcaseChange();
        await render();
      });
      box.append(pick);
    } else if (trophy.group === 'cluster' && trophy.tier !== 'cap') {
      const progress = clusterProgress(record, trophy.cluster);
      if (progress) box.append(node('p', 'trophy-detail-meta', t('trophy.shelf.progress', { have: progress.have, need: trophy.need })));
    }
    return box;
  }

  async function render() {
    if (!overlay) return;
    const [{ profileId, record }, open] = await Promise.all([load(), Promise.resolve(isOpen()).catch(() => ({}))]);
    const card = node('div', 'overlay-card trophy-shelf-card');
    const head = node('div', 'trophy-shelf-head');
    const count = totals(record);
    head.append(node('h2', '', t('trophy.shelf.title')), node('span', 'trophy-count', t('trophy.shelf.count', { earned: count.earned, total: count.total })));
    const close = node('button', 'diff-btn trophy-close', t('trophy.shelf.close'));
    close.type = 'button';
    close.addEventListener('click', hide);
    head.append(close);
    card.append(head, detail(record, profileId));
    const pick = (trophy) => { selected = trophy.id; void render(); };
    const section = (title) => { const s = node('section', 'trophy-section'); s.append(node('h3', '', title)); return s; };

    const milestones = section(t('trophy.shelf.milestones'));
    const row = node('div', 'trophy-row');
    for (const m of MILESTONES) row.append(medallion(trophyById(m.id), record, { onPick: pick }));
    milestones.append(row);
    card.append(milestones);

    let hiddenShelves = false;
    for (const cluster of CLUSTERS) {
      const started = record.counters[cluster.id] > 0 || TROPHIES.some((tr) => tr.cluster === cluster.id && record.earned[tr.id]);
      if (open[cluster.id] === false && !started) { hiddenShelves = true; continue; }
      const sec = section(t(`trophy.cluster.${cluster.id}`));
      const line = node('div', 'trophy-row');
      for (const trophy of TROPHIES.filter((tr) => tr.cluster === cluster.id)) line.append(medallion(trophy, record, { onPick: pick }));
      sec.append(line);
      const progress = clusterProgress(record, cluster.id);
      if (progress) sec.append(node('p', 'trophy-progress', `${t(`trophy.tier.${progress.next}`)}: ${progress.have} / ${progress.need}`));
      card.append(sec);
    }
    if (hiddenShelves) card.append(node('p', 'trophy-more', t('trophy.shelf.moreShelves')));

    const surprises = section(t('trophy.shelf.surprises'));
    const earnedHidden = HIDDEN.filter((h) => record.earned[h.id]);
    if (earnedHidden.length) {
      const line = node('div', 'trophy-row');
      for (const h of earnedHidden) line.append(medallion(trophyById(h.id), record, { onPick: pick }));
      surprises.append(line);
    }
    if (count.hiddenLeft > 0) surprises.append(node('p', 'trophy-progress', t('trophy.shelf.surprisesLeft', { n: count.hiddenLeft })));
    card.append(surprises);

    overlay.replaceChildren(card);
    if (profileId) void adapter.markTrophiesSeen(profileId).catch(() => {});
  }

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
    overlay.remove();
    overlay = null;
    onClose();
  }

  return { show, hide, isOpen: () => Boolean(overlay), refresh: render };
}

const WEIGHT = { hidden: 5, milestone: 4, cap: 3, gold: 2, silver: 1, bronze: 0 };

/**
 * The trophies to show for one player: the ones they chose, else their own best three (surprises and milestones
 * first, then capstones and Gold, newest first). Every player gets a showcase of their own; nobody sees someone
 * else's, and a player with nothing earned yet sees nothing.
 */
export function effectiveShowcase(record) {
  const chosen = record.showcase.filter((id) => record.earned[id] && trophyById(id));
  if (chosen.length) return chosen;
  return Object.keys(record.earned)
    .map((id) => trophyById(id)).filter(Boolean)
    .sort((a, b) => (WEIGHT[kindOf(b)] - WEIGHT[kindOf(a)]) || String(record.earned[b.id].at ?? '').localeCompare(String(record.earned[a.id].at ?? '')))
    .slice(0, SHOWCASE_LIMIT).map((tr) => tr.id);
}

/** The Players-page line: the total, the showcase medallions and the button that opens the shelf. */
export async function renderTrophySummary({ doc = globalThis.document, root, adapter, translate = null, onOpen }) {
  if (!root) return;
  const t = (key, vars) => {
    const translated = typeof translate === 'function' ? translate(key, vars) : key;
    return translated && translated !== key ? translated : fill(STRINGS[key] ?? key, vars);
  };
  const profileId = (await adapter.getActiveProfile())?.id;
  const record = sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null);
  const { earned, total } = totals(record);
  const box = doc.createElement('div');
  box.className = 'trophy-summary';
  const label = doc.createElement('span');
  label.className = 'trophy-summary-label';
  label.textContent = `${t('trophy.shelf.title')} ${t('trophy.shelf.count', { earned, total })}`;
  box.append(label);
  const shown = doc.createElement('span');
  shown.className = 'trophy-summary-showcase';
  for (const id of effectiveShowcase(record)) {
    const trophy = trophyById(id);
    if (!trophy) continue;
    const item = doc.createElement('span');
    item.className = 'trophy-pip';
    item.innerHTML = medallionSvg({ glyph: trophy.glyph, kind: kindOf(trophy), earned: true, label: trophyName(trophy, (k, v) => t(k, v)) });
    shown.append(item);
  }
  box.append(shown);
  const open = doc.createElement('button');
  open.type = 'button';
  open.className = 'diff-btn trophy-open';
  open.textContent = t('trophy.shelf.open');
  open.addEventListener('click', onOpen);
  box.append(open);
  root.replaceChildren(box);
}

/** The title-screen showcase: up to three small medallions right of the hero portrait (CSS shows one on a portrait phone). */
export async function renderTitleTrophies({ doc = globalThis.document, root, adapter, translate = null }) {
  if (!root) return;
  const t = (key, vars) => {
    const translated = typeof translate === 'function' ? translate(key, vars) : key;
    return translated && translated !== key ? translated : fill(STRINGS[key] ?? key, vars);
  };
  const profileId = (await adapter.getActiveProfile())?.id;
  const record = sanitizeRecord(profileId ? await adapter.getTrophies(profileId) : null);
  const items = effectiveShowcase(record).map((id) => trophyById(id)).filter(Boolean).map((trophy) => {
    const item = doc.createElement('span');
    item.className = 'trophy-pip';
    item.innerHTML = medallionSvg({ glyph: trophy.glyph, kind: kindOf(trophy), earned: true });
    return item;
  });
  root.replaceChildren(...items);
  root.hidden = items.length === 0;
  root.setAttribute('aria-label', t('trophy.title.aria'));
}

export { STRINGS as TROPHY_SHELF_STRINGS };
