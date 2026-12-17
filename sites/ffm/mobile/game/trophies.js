// trophies.js — the trophy engine for the apps. Pure: no DOM, no storage. It decides which trophy a
// player has earned from (a) counters that accumulate over played levels and (b) facts that can be
// read from progress (cleared levels, practice badges). The profile store keeps the record
// (profile-store.js), main.js feeds it one run summary per cleared level, and the shelf draws it.
//
// Trophies are grouped into clusters by the skill they train. A volume tier counts correct answers
// given on the first try in a normal level (retries after a miss, practice and Shapes never count),
// so a slower child is not penalised and a miss is never "punished" twice.

export const RECORD_VERSION = 1;

/** Clusters in shelf order. `from` = where the cluster is first met (campaign, level). */
export const CLUSTERS = Object.freeze([
  { id: 'add', glyph: 'plus', tiers: [50, 250, 1000], capstone: { type: 'flawless' } },
  { id: 'sub', glyph: 'minus', tiers: [50, 250, 1000], capstone: { type: 'flawless' } },
  { id: 'mul', glyph: 'times', tiers: [50, 250, 1000], capstone: { type: 'flawless' } },
  { id: 'div', glyph: 'divide', tiers: [50, 250, 1000], capstone: { type: 'flawless' } },
  { id: 'miss', glyph: 'blank', tiers: [20, 100, 300], capstone: { type: 'clear', campaign: 1, level: 40 } },
  { id: 'frac', glyph: 'fraction', tiers: [30, 150, 500], capstone: { type: 'clear', campaign: 2, level: 10 } },
  { id: 'pow', glyph: 'power', tiers: [30, 150, 500], capstone: { type: 'clear', campaign: 2, level: 40 } },
  { id: 'ang', glyph: 'angle', tiers: [30, 150, 500], capstone: { type: 'clear', campaign: 3, level: 20 } },
  { id: 'trig', glyph: 'wave', tiers: [30, 150, 500], capstone: { type: 'clear', campaign: 3, level: 30 } },
]);
export const CLUSTER_IDS = Object.freeze(CLUSTERS.map((c) => c.id));
export const TIERS = Object.freeze(['bronze', 'silver', 'gold']);
export const MIN_FLAWLESS_QUESTIONS = 8;
const BOSS_LEVELS = Object.freeze([20, 30, 40, 50, 60]);
export const SHOWCASE_LIMIT = 3;

/** Milestones across clusters. `rule` is evaluated by `facts()` below. */
export const MILESTONES = Object.freeze([
  { id: 'firstClear', glyph: 'star', rule: { type: 'cleared', count: 1 } },
  { id: 'fiveDown', glyph: 'star', rule: { type: 'cleared', count: 5 } },
  { id: 'tenDown', glyph: 'star', rule: { type: 'cleared', count: 10 } },
  { id: 'halfway', glyph: 'star', rule: { type: 'cleared', count: 30 } },
  { id: 'arithMaster', glyph: 'crown', rule: { type: 'all', campaign: 1, total: 60 } },
  { id: 'genius', glyph: 'crown', rule: { type: 'all', campaign: 2, total: 40 } },
  { id: 'angleAce', glyph: 'crown', rule: { type: 'all', campaign: 3, total: 30 } },
  { id: 'warden', glyph: 'shield', rule: { type: 'levels', campaign: 1, levels: BOSS_LEVELS } },
  { id: 'flawless', glyph: 'gem', rule: { type: 'counter', key: 'flawlessLevels', min: 1 } },
  { id: 'tenFlawless', glyph: 'gem', rule: { type: 'counter', key: 'flawlessLevels', min: 10 } },
  { id: 'fireball', glyph: 'flame', rule: { type: 'counter', key: 'peakCombo', min: 6 } },
  { id: 'lightning', glyph: 'bolt', rule: { type: 'counter', key: 'peakCombo', min: 11 } },
  { id: 'dragon', glyph: 'dragon', rule: { type: 'counter', key: 'peakCombo', min: 21 } },
  { id: 'trainingDay', glyph: 'book', rule: { type: 'practice' } },
]);

/** Surprises: shown only as a count until earned. */
export const HIDDEN = Object.freeze([
  { id: 'lastHeart', glyph: 'heart', rule: { type: 'event', key: 'lastHeart' } },
  { id: 'quickDraw', glyph: 'bolt', rule: { type: 'event', key: 'quickDraw' } },
  { id: 'lessonLearned', glyph: 'book', rule: { type: 'event', key: 'lessonLearned' } },
  { id: 'comeback', glyph: 'flag', rule: { type: 'event', key: 'comeback' } },
  { id: 'fullSet', glyph: 'crown', rule: { type: 'allCampaigns' } },
]);

/** Every trophy as { id, group, cluster?, tier?, glyph, hidden } in shelf order. */
export const TROPHIES = Object.freeze([
  ...MILESTONES.map((m) => ({ id: m.id, group: 'milestone', glyph: m.glyph, hidden: false })),
  ...CLUSTERS.flatMap((c) => [
    ...TIERS.map((tier, i) => ({ id: `${c.id}.${tier}`, group: 'cluster', cluster: c.id, tier, glyph: c.glyph, need: c.tiers[i], hidden: false })),
    { id: `${c.id}.cap`, group: 'cluster', cluster: c.id, tier: 'cap', glyph: c.glyph, hidden: false },
  ]),
  ...HIDDEN.map((h) => ({ id: h.id, group: 'hidden', glyph: h.glyph, hidden: true })),
]);
export const TROPHY_IDS = Object.freeze(TROPHIES.map((t) => t.id));
const BY_ID = new Map(TROPHIES.map((t) => [t.id, t]));
export const trophyById = (id) => BY_ID.get(id) ?? null;

// Campaign II acts 3-8 (powers, roots, laws, logarithms ...) are the "pow" cluster; the fraction acts
// 1-2 are "frac". Kept equal to LATE_KINDS in static/game/campaign2/kinds.js (tests/trophies.test.mjs).
export const POW_KINDS = Object.freeze(new Set([
  'fracExp', 'lawDiv', 'lawMul', 'lawPow', 'logBasic', 'logDiff', 'logFrac', 'logPow', 'logProd', 'logQuot',
  'logSum', 'negExp', 'negExpFrac', 'pwCube', 'pwExpr', 'pwNeg', 'pwSpecial', 'pwSq', 'pwTwo', 'rationalise',
  'rtCube', 'rtFrac', 'rtPyth', 'rtSq', 'surdAdd', 'surdCoef', 'surdMul', 'surdSimplify',
  'combo', 'comboExp', 'comboLog', 'synth', 'synth3',
]));
const TRIG_KINDS = new Set(['side', 'ratio', 'solve', 'special', 'inverse', 'circle', 'locate']);
const OP_CLUSTER = { '+': 'add', '-': 'sub', '*': 'mul', '/': 'div' };

/**
 * The clusters one answered problem counts for. A Campaign I missing-number question counts for its
 * operation and for "miss". `campaign` is 1, 2 or 3 (a problem carries it for II and III).
 */
export function clustersOf(problem, campaign = problem?.campaign ?? 1) {
  if (!problem || typeof problem !== 'object') return [];
  if (campaign === 3) return [TRIG_KINDS.has(problem.kind) ? 'trig' : 'ang'];
  if (campaign === 2) return [POW_KINDS.has(problem.kind) ? 'pow' : 'frac'];
  const op = OP_CLUSTER[problem.operation];
  if (!op) return [];
  return problem.hidden ? [op, 'miss'] : [op];
}

const zeroCounters = () => Object.fromEntries(CLUSTER_IDS.map((id) => [id, 0]));

export function emptyRecord() {
  return {
    v: RECORD_VERSION,
    counters: zeroCounters(),
    flawlessLevels: 0,
    clusterFlawless: {},
    peakCombo: 0,
    events: {},
    campaigns: {},
    applied: [],
    earned: {},
    showcase: [],
    seen: [],
    shown: [],
    retroDone: false,
  };
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const count = (v) => (Number.isInteger(v) && v >= 0 && v < 1e9 ? v : 0);

/** Reads any stored value into a clean record: a corrupt or foreign field is dropped, never thrown. */
export function sanitizeRecord(raw) {
  const base = emptyRecord();
  if (!isObject(raw) || raw.v !== RECORD_VERSION) return base;
  const counters = isObject(raw.counters) ? raw.counters : {};
  for (const id of CLUSTER_IDS) base.counters[id] = count(counters[id]);
  base.flawlessLevels = count(raw.flawlessLevels);
  base.peakCombo = count(raw.peakCombo);
  if (isObject(raw.clusterFlawless)) for (const id of CLUSTER_IDS) if (raw.clusterFlawless[id] === true) base.clusterFlawless[id] = true;
  if (isObject(raw.events)) for (const h of HIDDEN) if (raw.events[h.rule.key] === true) base.events[h.rule.key] = true;
  if (isObject(raw.campaigns)) for (const c of ['1', '2', '3']) if (raw.campaigns[c] === true) base.campaigns[c] = true;
  if (Array.isArray(raw.applied)) base.applied = raw.applied.filter((x) => typeof x === 'string' && x.length <= 80).slice(-40);
  if (isObject(raw.earned)) {
    for (const [id, info] of Object.entries(raw.earned)) {
      if (!BY_ID.has(id) || !isObject(info) || typeof info.at !== 'string') continue;
      base.earned[id] = { at: info.at, src: info.src === 'retro' ? 'retro' : 'live' };
    }
  }
  if (Array.isArray(raw.showcase)) {
    base.showcase = [...new Set(raw.showcase)].filter((id) => base.earned[id]).slice(0, SHOWCASE_LIMIT);
  }
  if (Array.isArray(raw.seen)) base.seen = [...new Set(raw.seen)].filter((id) => base.earned[id]);
  // `seen` is what the shelf has shown; `shown` is what the title screen has. A record from before `shown` existed
  // starts from what the shelf already showed, so nothing the player has already looked at pops in again.
  base.shown = Array.isArray(raw.shown) ? [...new Set(raw.shown)].filter((id) => base.earned[id]) : [...base.seen];
  base.retroDone = raw.retroDone === true;
  return base;
}

/** One tracker per level attempt: tallies first-try answers by cluster and what a level said about the play. */
export function createRunTracker({ campaign = 1, level = 1, maxHearts = 3, comeback = false } = {}) {
  const tally = zeroCounters();
  let questions = 0;
  let misses = 0;
  let quick = 0;
  let peakCombo = 0;
  let lesson = false;
  const flags = { comeback: Boolean(comeback) };
  return {
    /** `requeued`: a retry after an earlier miss. `timerRatio`: share of the timer left, 0..1. */
    answer(problem, { correct, requeued = false, timerRatio = 0 } = {}) {
      if (!requeued) questions += 1;
      if (!correct) { misses += 1; return; }
      if (requeued) return;
      for (const id of clustersOf(problem, campaign)) tally[id] += 1;
      if (timerRatio >= 0.9) quick += 1;
    },
    combo(value) { if (Number.isInteger(value) && value > peakCombo) peakCombo = value; },
    lessonLearned() { lesson = true; },
    markComeback() { flags.comeback = true; },
    finish({ heartsLeft = 0, cleared = true } = {}) {
      const flawless = cleared && misses === 0 && questions >= MIN_FLAWLESS_QUESTIONS;
      return {
        campaign, level, cleared, flawless, questions,
        counts: { ...tally }, peakCombo,
        quickDraw: quick >= 10,
        lastHeart: cleared && maxHearts > 1 && heartsLeft === 1,
        lesson, comeback: flags.comeback && cleared,
      };
    },
  };
}

/** Adds one run to the record. `id` makes it idempotent. Returns a new record (the input is untouched). */
export function applyRun(record, run, id) {
  const next = sanitizeRecord(record);
  if (typeof id === 'string' && id) {
    if (next.applied.includes(id)) return next;
    next.applied = [...next.applied, id].slice(-40);
  }
  if (!run || typeof run !== 'object') return next;
  for (const cluster of CLUSTER_IDS) next.counters[cluster] += count(run.counts?.[cluster]);
  if (run.flawless === true) {
    next.flawlessLevels += 1;
    for (const cluster of CLUSTER_IDS) {
      if (CLUSTERS.find((c) => c.id === cluster).capstone.type === 'flawless' && count(run.counts?.[cluster]) >= MIN_FLAWLESS_QUESTIONS) {
        next.clusterFlawless[cluster] = true;
      }
    }
  }
  next.peakCombo = Math.max(next.peakCombo, count(run.peakCombo));
  if (run.lastHeart === true) next.events.lastHeart = true;
  if (run.quickDraw === true) next.events.quickDraw = true;
  if (run.lesson === true) next.events.lessonLearned = true;
  if (run.comeback === true) next.events.comeback = true;
  if (run.cleared === true && [1, 2, 3].includes(run.campaign)) next.campaigns[String(run.campaign)] = true;
  return next;
}

const clearedSet = (cleared, campaign) => new Set(Array.isArray(cleared?.[campaign]) ? cleared[campaign] : []);

/** Every trophy id the record, the cleared levels and the practice badges say is earned right now. */
export function evaluate(record, { cleared = {}, practiceBadges = 0 } = {}) {
  const rec = sanitizeRecord(record);
  const out = new Set();
  const all = [1, 2, 3].reduce((sum, c) => sum + clearedSet(cleared, c).size, 0);
  const campaignsStarted = [1, 2, 3].filter((c) => rec.campaigns[String(c)] || clearedSet(cleared, c).size > 0);
  for (const m of MILESTONES) {
    const r = m.rule;
    if (r.type === 'cleared' && all >= r.count) out.add(m.id);
    else if (r.type === 'all' && clearedSet(cleared, r.campaign).size >= r.total) out.add(m.id);
    else if (r.type === 'levels' && r.levels.every((l) => clearedSet(cleared, r.campaign).has(l))) out.add(m.id);
    else if (r.type === 'counter' && rec[r.key] >= r.min) out.add(m.id);
    else if (r.type === 'practice' && practiceBadges > 0) out.add(m.id);
  }
  for (const c of CLUSTERS) {
    c.tiers.forEach((need, i) => { if (rec.counters[c.id] >= need) out.add(`${c.id}.${TIERS[i]}`); });
    const cap = c.capstone;
    if (cap.type === 'flawless' ? rec.clusterFlawless[c.id] === true : clearedSet(cleared, cap.campaign).has(cap.level)) out.add(`${c.id}.cap`);
  }
  for (const h of HIDDEN) {
    if (h.rule.type === 'event' && rec.events[h.rule.key]) out.add(h.id);
    if (h.rule.type === 'allCampaigns' && campaignsStarted.length === 3) out.add(h.id);
  }
  return [...out];
}

/** Adds what `evaluate` finds and returns { record, fresh } where fresh lists the new ids in shelf order. */
export function award(record, facts, at, src = 'live') {
  const next = sanitizeRecord(record);
  const fresh = [];
  const have = new Set(evaluate(next, facts));
  for (const t of TROPHIES) {
    if (have.has(t.id) && !next.earned[t.id]) { next.earned[t.id] = { at, src }; fresh.push(t.id); }
  }
  return { record: next, fresh };
}

// Levels a player must have cleared (at or after the cluster's first level) for the one-time Bronze
// grant to existing players, whose earlier answers were never counted.
const RETRO_WINDOWS = {
  add: [1, 1, 9], sub: [1, 10, 60], mul: [1, 20, 60], div: [1, 30, 60], miss: [1, 40, 60],
  frac: [2, 1, 10], pow: [2, 11, 40], ang: [3, 1, 20], trig: [3, 21, 30],
};
const RETRO_MIN_LEVELS = 3;

/** One-time pass for a player who already has progress: Bronze for clusters they have clearly played. */
export function retroAward(record, facts, at) {
  const rec = sanitizeRecord(record);
  if (rec.retroDone) return { record: rec, fresh: [] };
  const first = award(rec, facts, at, 'retro');
  const next = first.record;
  const fresh = [...first.fresh];
  for (const [cluster, [campaign, lo, hi]] of Object.entries(RETRO_WINDOWS)) {
    const played = [...clearedSet(facts.cleared, campaign)].filter((l) => l >= lo && l <= hi).length;
    const id = `${cluster}.bronze`;
    if (played >= RETRO_MIN_LEVELS && !next.earned[id]) { next.earned[id] = { at, src: 'retro' }; fresh.push(id); }
  }
  next.retroDone = true;
  return { record: next, fresh };
}

/** Progress toward a cluster's next volume tier: { next: 'silver', have, need } or null when all are earned. */
export function clusterProgress(record, clusterId) {
  const rec = sanitizeRecord(record);
  const c = CLUSTERS.find((item) => item.id === clusterId);
  if (!c) return null;
  const have = rec.counters[clusterId];
  for (let i = 0; i < TIERS.length; i++) if (!rec.earned[`${clusterId}.${TIERS[i]}`]) return { next: TIERS[i], have, need: c.tiers[i] };
  return null;
}

/** Total earned and total possible. Surprises count towards both only once earned (the total stays honest). */
export function totals(record) {
  const rec = sanitizeRecord(record);
  const visible = TROPHIES.filter((t) => !t.hidden);
  const earnedHidden = HIDDEN.filter((h) => rec.earned[h.id]).length;
  return {
    earned: visible.filter((t) => rec.earned[t.id]).length + earnedHidden,
    total: visible.length + earnedHidden,
    hiddenLeft: HIDDEN.length - earnedHidden,
  };
}
