import { SCORE_HISTORY_LIMIT } from './progress-store.js';

import { sanitizeRecord, applyRun, award, retroAward, SHOWCASE_LIMIT } from './trophies.js';

export const PROFILE_KEY = 'arithmoslayer:profiles';
export const PROFILE_SCHEMA_VERSION = 1;
export const PROFILE_NAME_LIMIT = 40;
export const HERO_ID_PATTERN = /^[a-z][a-z0-9-]{0,31}$/;
export const PRACTICE_BADGE_IDS = Object.freeze([
  'practice-targeted', 'practice-addition', 'practice-subtraction',
  'practice-multiplication', 'practice-division', 'practice-shapes',
  // Basics Math names the practised set (basics-math.js basicsBadgeIds). These were
  // missing, so finishing a Basics run was rejected as invalid and never saved.
  'practice-basics', 'practice-basics-tables-1-10', 'practice-basics-tables-1-15',
  'practice-basics-squares-roots',
]);

const clone = (value) => JSON.parse(JSON.stringify(value));
const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const levelValid = (level) => Number.isInteger(level) && level >= 1;
const scoreValid = (score) => typeof score === 'number' && Number.isFinite(score) && score >= 0;
const heroValid = (hero) => typeof hero === 'string' && HERO_ID_PATTERN.test(hero);
const attemptFields = ['firstAttemptCorrect', 'firstAttemptTotal', 'correctAnswers',
  'incorrectAnswers', 'timeouts', 'bestStreak'];

function validAttempt(value) {
  if (!object(value) || Object.keys(value).length !== attemptFields.length
      || !attemptFields.every((key) => own(value, key) && Number.isSafeInteger(value[key]) && value[key] >= 0)) return false;
  const { firstAttemptCorrect: first, firstAttemptTotal: total, correctAnswers: correct,
    incorrectAnswers: incorrect, timeouts, bestStreak } = value;
  const failures = incorrect + timeouts;
  return Number.isSafeInteger(correct + failures) && first <= total && first <= correct
    && total <= correct + failures && total - first <= failures && bestStreak <= correct
    && (total > 0 || correct + failures === 0)
    && (correct === 0 ? bestStreak === 0 : bestStreak > 0);
}

const optionalAttemptValid = (value) => !own(value, 'attemptSummary') || validAttempt(value.attemptSummary);
const validBadges = (value) => Array.isArray(value) && value.length <= PRACTICE_BADGE_IDS.length
  && value.every((badge) => PRACTICE_BADGE_IDS.includes(badge)) && new Set(value).size === value.length;

// Levels a placement check opened without the player clearing them, per campaign. They count as
// cleared for access, but never for trophies (see trophyFacts).
const PLACEMENT_TOTALS = { 1: Infinity, 2: 40, 3: 30 };
function validPlaced(placed) {
  return object(placed) && Object.entries(placed).every(([campaign, levels]) =>
    own(PLACEMENT_TOTALS, campaign) && Array.isArray(levels)
    && levels.every((level) => levelValid(level) && level <= PLACEMENT_TOTALS[campaign]));
}

function validPractice(profile) {
  const hasBadges = own(profile, 'practiceBadges');
  const hasReceipts = own(profile, 'practiceReceipts');
  if (!hasBadges && !hasReceipts) return true;
  if (!hasBadges || !hasReceipts || !validBadges(profile.practiceBadges)
      || !object(profile.practiceReceipts)) return false;
  const earned = new Set();
  for (const [id, receipt] of Object.entries(profile.practiceReceipts)) {
    if (!id || !object(receipt) || Object.keys(receipt).length !== 2
        || !own(receipt, 'badgeIds') || !own(receipt, 'badges')
        || !validBadges(receipt.badgeIds) || !validBadges(receipt.badges)
        || receipt.badgeIds.some((badge) => !profile.practiceBadges.includes(badge))
        || receipt.badges.some((badge) => !receipt.badgeIds.includes(badge) || earned.has(badge))) return false;
    receipt.badges.forEach((badge) => earned.add(badge));
  }
  return earned.size === profile.practiceBadges.length && profile.practiceBadges.every((badge) => earned.has(badge));
}

function error(code, message, cause) {
  return Object.assign(new Error(message, { cause }), { code });
}

function nameValue(name) {
  if (typeof name !== 'string' || !name.trim() || name.trim().length > PROFILE_NAME_LIMIT) {
    throw error('invalid_profile_name', 'Enter a name of 1–40 characters');
  }
  return name.trim();
}

function validEntry(entry) {
  return object(entry) && levelValid(entry.level) && scoreValid(entry.score)
    && (entry.difficulty === null || typeof entry.difficulty === 'string')
    && typeof entry.achieved_at === 'string' && optionalAttemptValid(entry)
    && (!own(entry, 'unfinished') || entry.unfinished === true);
}

function validPartialReceipt(receipt) {
  return object(receipt) && Object.keys(receipt).length === 4
    && levelValid(receipt.level) && scoreValid(receipt.score)
    && (receipt.difficulty === null || typeof receipt.difficulty === 'string')
    && typeof receipt.bestImproved === 'boolean';
}

function validateDocument(doc) {
  if (!object(doc) || doc.version !== PROFILE_SCHEMA_VERSION || !Array.isArray(doc.profiles)
      || !doc.profiles.length || typeof doc.activeProfileId !== 'string') return false;
  const ids = new Set();
  for (const profile of doc.profiles) {
    if (!object(profile) || typeof profile.id !== 'string' || !profile.id || ids.has(profile.id)
        || typeof profile.name !== 'string' || !profile.name.trim()
        || !Array.isArray(profile.best) || !profile.best.every(validEntry)
        || !Array.isArray(profile.history) || profile.history.length > SCORE_HISTORY_LIMIT
        || !profile.history.every(validEntry)
        || !Array.isArray(profile.completed) || !profile.completed.every(levelValid)
        || !object(profile.completions) || !validPractice(profile)) return false;
    if (own(profile, 'placed') && !validPlaced(profile.placed)) return false;
    if (own(profile, 'partialAttempts')
        && (!object(profile.partialAttempts)
          || !Object.values(profile.partialAttempts).every(validPartialReceipt))) return false;
    if (own(profile, 'attemptLast')) {
      if (!Array.isArray(profile.attemptLast)) return false;
      const keys = new Set();
      for (const entry of profile.attemptLast) {
        if (!object(entry) || !levelValid(entry.level)
            || (entry.difficulty !== null && typeof entry.difficulty !== 'string')
            || !validAttempt(entry.attemptSummary)) return false;
        const key = JSON.stringify([entry.level, entry.difficulty]);
        if (keys.has(key)) return false;
        keys.add(key);
      }
    }
    for (const receipt of Object.values(profile.completions)) {
      if (!object(receipt) || !levelValid(receipt.level) || !scoreValid(receipt.score)
          || (receipt.difficulty !== null && typeof receipt.difficulty !== 'string')
          || typeof receipt.bestImproved !== 'boolean' || !optionalAttemptValid(receipt)
          || (own(receipt, 'attemptSummary') && (!own(receipt, 'previousAttemptSummary')
            || (receipt.previousAttemptSummary !== null && !validAttempt(receipt.previousAttemptSummary))))
          || (!own(receipt, 'attemptSummary') && own(receipt, 'previousAttemptSummary'))) return false;
    }
    ids.add(profile.id);
  }
  return ids.has(doc.activeProfileId);
}

/**
 * The cache is committed only after the single document write resolves.
 * All operations queue behind pending writes, including reads and retries.
 */
export function createProfileStore(backend, {
  makeId = () => globalThis.crypto.randomUUID(),
  now = () => new Date().toISOString(),
} = {}) {
  let document = null;
  let queue = Promise.resolve();
  const serialize = (operation) => {
    const result = queue.then(operation);
    queue = result.catch(() => {});
    return result;
  };
  const available = () => backend && typeof backend.get === 'function'
    && typeof backend.set === 'function'
    && (typeof backend.isAvailable !== 'function' || backend.isAvailable());
  const storage = async (operation) => {
    try {
      if (!available()) throw new Error('Preferences is unavailable');
      return await operation();
    } catch (cause) {
      throw error('storage_unavailable', 'Profile storage is unavailable', cause);
    }
  };
  const requireDocument = () => {
    if (!document) throw error('storage_unavailable', 'Initialize profile storage first');
    return document;
  };
  const find = (doc, id) => {
    const profile = doc.profiles.find((item) => item.id === id);
    if (!profile) throw error('profile_not_found', 'Profile does not exist');
    return profile;
  };
  // A malformed stored hero reads as absent; the document itself stays valid.
  const summary = (profile) => ({
    id: profile.id, name: profile.name, ...(heroValid(profile.hero) ? { hero: profile.hero } : {}),
  });
  const fresh = (name, doc) => {
    const id = makeId();
    if (typeof id !== 'string' || !id || doc?.profiles.some((item) => item.id === id)) {
      throw error('invalid_profile_id', 'A unique profile ID is required');
    }
    return { id, name: nameValue(name), best: [], history: [], completed: [], completions: {} };
  };
  const commit = async (next) => {
    await storage(() => backend.set(PROFILE_KEY, JSON.stringify(next)));
    document = next;
  };
  const stamp = () => {
    const at = now();
    return at instanceof Date ? at.toISOString() : String(at);
  };
  // Campaign I's cleared levels live in the profile; II and III keep theirs next to it.
  const played = (profile, campaign, levels) => {
    const skipped = new Set(profile.placed?.[campaign] ?? []);
    return (Array.isArray(levels) ? levels : []).filter((level) => !skipped.has(level));
  };
  const trophyFacts = (profile, cleared) => ({
    cleared: {
      1: played(profile, 1, profile.completed),
      2: played(profile, 2, cleared?.[2]),
      3: played(profile, 3, cleared?.[3]),
    },
    practiceBadges: Array.isArray(profile.practiceBadges) ? profile.practiceBadges.length : 0,
  });
  const read = (operation) => serialize(() => clone(operation(requireDocument())));
  const mutate = (operation) => serialize(async () => {
    const next = clone(requireDocument());
    const result = operation(next);
    await commit(next);
    return clone(result);
  });

  // A cleared run outranks an unfinished one (see recordPartialAttempt and
  // recordLevel), but a document written before that rule can still hold a
  // partial in the best slot of a level the player has since cleared — and then
  // no completion could ever displace it. The completion receipts are the
  // authority: one per cleared attempt, written once and never pruned, so the
  // best cleared score is recomputed from them. Idempotent, and it only ever
  // touches levels that are actually in `completed`.
  const repairBestEntries = (doc) => {
    let changed = false;
    for (const profile of doc.profiles) {
      if (!Array.isArray(profile.best) || !Array.isArray(profile.completed)) continue;
      for (const level of profile.completed) {
        const slot = profile.best.find((entry) => entry.level === level);
        if (!slot || slot.unfinished !== true) continue;
        let winner = null;
        for (const receipt of Object.values(profile.completions ?? {})) {
          if (!receipt || receipt.level !== level || !Number.isFinite(receipt.score)) continue;
          if (!winner || receipt.score > winner.score) winner = receipt;
        }
        if (!winner) continue;
        profile.best = profile.best.filter((entry) => entry.level !== level);
        profile.best.push({
          level,
          score: winner.score,
          difficulty: winner.difficulty ?? null,
          achieved_at: slot.achieved_at,
        });
        profile.best.sort((a, b) => a.level - b.level);
        changed = true;
      }
    }
    return changed;
  };

  return {
    initialize({ defaultName = 'Player 1' } = {}) {
      return serialize(async () => {
        if (document) return summary(find(document, document.activeProfileId));
        const raw = await storage(() => backend.get(PROFILE_KEY));
        if (raw !== null && raw !== undefined) {
          const loaded = await storage(() => {
            const parsed = JSON.parse(raw);
            if (!validateDocument(parsed)) throw new Error('Invalid or unsupported profile document');
            return parsed;
          });
          document = loaded;
          if (repairBestEntries(document)) await commit(document);
        } else {
          const profile = fresh(defaultName);
          await commit({ version: PROFILE_SCHEMA_VERSION, activeProfileId: profile.id, profiles: [profile] });
        }
        return summary(find(document, document.activeProfileId));
      });
    },
    listProfiles: () => read((doc) => doc.profiles.map(summary)),
    getActiveProfile() {
      const doc = requireDocument();
      return summary(find(doc, doc.activeProfileId));
    },
    createProfile: (name) => mutate((doc) => {
      const profile = fresh(name, doc);
      doc.profiles.push(profile);
      doc.activeProfileId = profile.id;
      return summary(profile);
    }),
    selectProfile: (id) => mutate((doc) => {
      const profile = find(doc, id);
      doc.activeProfileId = profile.id;
      return summary(profile);
    }),
    renameProfile: (id, name) => mutate((doc) => {
      const profile = find(doc, id);
      profile.name = nameValue(name);
      return summary(profile);
    }),
    // null clears the choice; an invalid id throws before the single write.
    setHero: (id, hero) => mutate((doc) => {
      const profile = find(doc, id);
      if (hero === null) {
        delete profile.hero;
      } else if (heroValid(hero)) {
        profile.hero = hero;
      } else {
        throw error('invalid_hero', 'Choose a valid hero ID or clear the choice');
      }
      return summary(profile);
    }),
    deleteProfile: (id, { confirmed = false } = {}) => mutate((doc) => {
      find(doc, id);
      if (!confirmed) throw error('confirmation_required', 'Confirm profile deletion');
      if (doc.profiles.length === 1) throw error('last_profile', 'Keep at least one profile');
      doc.profiles = doc.profiles.filter((profile) => profile.id !== id);
      if (doc.activeProfileId === id) doc.activeProfileId = doc.profiles[0].id;
      return summary(find(doc, doc.activeProfileId));
    }),
    getBestScores: (id) => read((doc) => ({ best: find(doc, id).best })),
    getScoreHistory: (id) => read((doc) => ({ history: find(doc, id).history })),
    getCompletedLevels: (id) => read((doc) => ({ completed: find(doc, id).completed })),
    // "Find my starting level": opens every level below `level` in a campaign without playing it.
    // Campaign I's cleared list lives here; II and III keep theirs beside the profile, so the
    // caller passes what it already holds in `cleared` and writes the returned `opened` levels
    // there. Levels never close again, and the opened ones stay out of the trophy facts.
    placeAt(input) {
      const { profileId, campaign, level, cleared = [] } = input ?? {};
      const total = PLACEMENT_TOTALS[campaign] === Infinity ? 60 : PLACEMENT_TOTALS[campaign];
      if (typeof profileId !== 'string' || !profileId || !Number.isInteger(level) || !total
          || level < 1 || level > total || !Array.isArray(cleared)) {
        return Promise.reject(error('invalid_placement', 'A profile, campaign and starting level are required'));
      }
      return serialize(async () => {
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        const have = new Set(campaign === 1 ? profile.completed : cleared);
        const opened = [];
        for (let item = 1; item < level; item++) if (!have.has(item)) opened.push(item);
        if (opened.length) {
          if (campaign === 1) {
            profile.completed = [...new Set([...profile.completed, ...opened])].sort((a, b) => a - b);
          }
          profile.placed ??= {};
          profile.placed[campaign] = [...new Set([...(profile.placed[campaign] ?? []), ...opened])].sort((a, b) => a - b);
          await commit(next);
        }
        return { opened, startLevel: level };
      });
    },
    // Trophies (trophies.js). The record is kept in the profile, validated on every read, and a corrupt
    // one reads as empty: it can never make the profile document unreadable.
    getTrophies: (id) => read((doc) => sanitizeRecord(find(doc, id).trophies)),
    // One cleared level's run summary. `runId` makes a retried save count once. `cleared` carries the
    // Campaign II/III levels the player has cleared (they live outside the profile document).
    recordTrophies(input) {
      const { profileId, runId, run, cleared, clearedLevel } = input ?? {};
      if (typeof profileId !== 'string' || !profileId || typeof runId !== 'string' || !runId) {
        return Promise.reject(error('invalid_trophies', 'A profile and run ID are required'));
      }
      return serialize(async () => {
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        // A Campaign II or III level really played after a placement check counts from now on.
        const playedNow = clearedLevel?.campaign;
        if ((playedNow === 2 || playedNow === 3) && profile.placed?.[playedNow]) {
          profile.placed[playedNow] = profile.placed[playedNow].filter((item) => item !== clearedLevel.level);
        }
        const before = sanitizeRecord(profile.trophies);
        const applied = applyRun(before, run, runId);
        if (applied.applied.length === before.applied.length && before.applied.includes(runId)) {
          return { fresh: [], record: before };
        }
        const result = award(applied, trophyFacts(profile, cleared), stamp());
        profile.trophies = result.record;
        await commit(next);
        return { fresh: result.fresh, record: result.record };
      });
    },
    // Re-reads progress: awards milestones that follow from cleared levels and practice badges, and on the
    // first call for a player with progress hands out the one-time Bronze for clusters they have played.
    syncTrophies(input) {
      const { profileId, cleared } = input ?? {};
      if (typeof profileId !== 'string' || !profileId) {
        return Promise.reject(error('invalid_trophies', 'A profile is required'));
      }
      return serialize(async () => {
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        const before = sanitizeRecord(profile.trophies);
        const facts = trophyFacts(profile, cleared);
        const hasProgress = Object.values(facts.cleared).some((levels) => levels.length > 0);
        const result = hasProgress && !before.retroDone
          ? retroAward(before, facts, stamp())
          : award(before, facts, stamp());
        if (!result.fresh.length && result.record.retroDone === before.retroDone) return { fresh: [], record: before, retro: false };
        profile.trophies = result.record;
        await commit(next);
        return { fresh: result.fresh, record: result.record, retro: !before.retroDone && result.record.retroDone };
      });
    },
    setTrophyShowcase: (id, ids) => mutate((doc) => {
      const profile = find(doc, id);
      const record = sanitizeRecord(profile.trophies);
      if (!Array.isArray(ids)) throw error('invalid_trophies', 'A list of trophy IDs is required');
      record.showcase = [...new Set(ids)].filter((trophy) => record.earned[trophy]).slice(0, SHOWCASE_LIMIT);
      profile.trophies = record;
      return { showcase: record.showcase };
    }),
    markTrophiesSeen: (id, ids = null) => mutate((doc) => {
      const profile = find(doc, id);
      const record = sanitizeRecord(profile.trophies);
      const list = Array.isArray(ids) ? ids : Object.keys(record.earned);
      record.seen = [...new Set([...record.seen, ...list.filter((trophy) => record.earned[trophy])])];
      profile.trophies = record;
      return { seen: record.seen.length };
    }),
    markTrophiesShown: (id, ids = null) => mutate((doc) => {
      const profile = find(doc, id);
      const record = sanitizeRecord(profile.trophies);
      const list = Array.isArray(ids) ? ids : Object.keys(record.earned);
      record.shown = [...new Set([...record.shown, ...list.filter((trophy) => record.earned[trophy])])];
      profile.trophies = record;
      return { shown: record.shown.length };
    }),
    getPracticeBadges: (id) => read((doc) => ({ badges: find(doc, id).practiceBadges ?? [] })),
    recordPractice(input) {
      const { profileId, sessionId } = input ?? {};
      const supplied = input?.badgeIds;
      if (typeof profileId !== 'string' || !profileId || typeof sessionId !== 'string' || !sessionId
          || !validBadges(supplied)) {
        return Promise.reject(error('invalid_practice', 'A profile, session ID and valid badge IDs are required'));
      }
      // Canonicalize the set and capture it before entering the write queue.
      const badgeIds = [...supplied].sort();
      return serialize(async () => {
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        if (own(profile.practiceReceipts ?? {}, sessionId)) {
          const receipt = profile.practiceReceipts[sessionId];
          if (receipt.badgeIds.length !== badgeIds.length
              || !badgeIds.every((badge) => receipt.badgeIds.includes(badge))) {
            throw error('practice_conflict', 'Practice session ID was already used for different badges');
          }
          return { persisted: true, badges: clone(receipt.badges) };
        }
        const badges = badgeIds.filter((badge) => !(profile.practiceBadges ?? []).includes(badge));
        profile.practiceBadges = [...(profile.practiceBadges ?? []), ...badges];
        profile.practiceReceipts ??= {};
        Object.defineProperty(profile.practiceReceipts, sessionId, {
          value: { badgeIds, badges }, enumerable: true,
        });
        await commit(next);
        return { persisted: true, badges: clone(badges) };
      });
    },
    // Only the same level/difficulty's previous completed attempt is compared;
    // legacy completions have no summary, never inferred statistics.
    getAttemptSummary: (id, level, difficulty = null) => read((doc) => {
      if (!levelValid(level) || (difficulty !== null && typeof difficulty !== 'string')) {
        throw error('invalid_completion', 'A level and valid difficulty are required');
      }
      return find(doc, id).attemptLast?.find((entry) =>
        entry.level === level && entry.difficulty === difficulty)?.attemptSummary ?? null;
    }),
    // A pause-exit save banks the reached score without clearing the level:
    // best and history gain an `unfinished` entry, completed never changes.
    recordPartialAttempt(input) {
      const { profileId, completionId, level, score, difficulty = null } = input ?? {};
      if (typeof profileId !== 'string' || !profileId || typeof completionId !== 'string'
          || !completionId || !levelValid(level) || !scoreValid(score)
          || (difficulty !== null && typeof difficulty !== 'string')) {
        return Promise.reject(error('invalid_partial', 'A profile, partial ID, level and valid score are required'));
      }
      const resultFor = (receipt) => ({ persisted: true, bestImproved: receipt.bestImproved });
      return serialize(async () => {
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        if (own(profile.partialAttempts ?? {}, completionId)) {
          const receipt = profile.partialAttempts[completionId];
          if (receipt.level !== level || receipt.score !== score || receipt.difficulty !== difficulty) {
            throw error('partial_conflict', 'Partial attempt ID was already used for a different result');
          }
          return resultFor(receipt);
        }
        const best = profile.best.find((entry) => entry.level === level);
        // A cleared run outranks an unfinished one: a partial only takes the
        // best slot of a level that is still uncleared, or beats another
        // partial. Letting it outrank a completion would leave the level
        // advertising an unfinished score that no clear could ever replace.
        const cleared = (profile.completed ?? []).includes(level);
        const bestImproved = best
          ? best.unfinished === true && score > best.score
          : !cleared;
        const timestamp = now();
        const entry = { level, score, difficulty, achieved_at: timestamp instanceof Date ? timestamp.toISOString() : timestamp,
          unfinished: true };
        if (!validEntry(entry)) throw error('invalid_partial', 'A valid timestamp is required');
        if (bestImproved) {
          profile.best = profile.best.filter((item) => item.level !== level);
          profile.best.push(entry);
          profile.best.sort((a, b) => a.level - b.level);
        }
        profile.history.push(entry);
        profile.history = profile.history.slice(-SCORE_HISTORY_LIMIT);
        profile.partialAttempts ??= {};
        Object.defineProperty(profile.partialAttempts, completionId, {
          value: { level, score, difficulty, bestImproved }, enumerable: true,
        });
        await commit(next);
        return resultFor({ bestImproved });
      });
    },
    recordLevel(input) {
      // Capture nested counters as well as the owner before waiting on writes.
      const { profileId, completionId, level, score, difficulty = null } = input ?? {};
      const hasAttempt = input != null && own(input, 'attemptSummary');
      let attemptSummary;
      if (hasAttempt) {
        const supplied = input.attemptSummary;
        if (!validAttempt(supplied)) {
          return Promise.reject(error('invalid_completion', 'A valid attempt summary is required'));
        }
        attemptSummary = Object.freeze(Object.fromEntries(attemptFields.map((key) => [key, supplied[key]])));
        if (!validAttempt(attemptSummary)) {
          return Promise.reject(error('invalid_completion', 'A valid attempt summary is required'));
        }
      }
      const resultFor = (receipt) => ({
        persisted: true, bestImproved: receipt.bestImproved,
        ...(own(receipt, 'attemptSummary') ? { previousAttemptSummary: clone(receipt.previousAttemptSummary) } : {}),
      });
      return serialize(async () => {
        if (typeof completionId !== 'string' || !completionId || !levelValid(level)
            || !scoreValid(score) || (difficulty !== null && typeof difficulty !== 'string')) {
          throw error('invalid_completion', 'A completion ID, level and valid score are required');
        }
        const next = clone(requireDocument());
        const profile = find(next, profileId);
        if (own(profile.completions, completionId)) {
          const receipt = profile.completions[completionId];
          if (receipt.level !== level || receipt.score !== score || receipt.difficulty !== difficulty
              || own(receipt, 'attemptSummary') !== hasAttempt
              || (hasAttempt && !attemptFields.every((key) => receipt.attemptSummary[key] === attemptSummary[key]))) {
            throw error('completion_conflict', 'Completion ID was already used for a different result');
          }
          return resultFor(receipt);
        }
        const best = profile.best.find((entry) => entry.level === level);
        // Cleared outranks unfinished: the completion takes the slot even when
        // the partial it replaces reached a higher score.
        // `score > 0` keeps the long-standing rule that a cleared level with no
        // points does not invent a best entry.
        const bestImproved = best ? (best.unfinished === true || score > best.score) : score > 0;
        const timestamp = now();
        const entry = { level, score, difficulty, achieved_at: timestamp instanceof Date ? timestamp.toISOString() : timestamp,
          ...(hasAttempt ? { attemptSummary } : {}) };
        if (!validEntry(entry)) throw error('invalid_completion', 'A valid timestamp is required');
        if (bestImproved) {
          profile.best = profile.best.filter((item) => item.level !== level);
          profile.best.push(entry);
          profile.best.sort((a, b) => a.level - b.level);
        }
        profile.history.push(entry);
        profile.history = profile.history.slice(-SCORE_HISTORY_LIMIT);
        profile.completed = [...new Set([...profile.completed, level])].sort((a, b) => a - b);
        // Really playing a level a placement check had opened makes it count like any other.
        if (profile.placed?.[1]) profile.placed[1] = profile.placed[1].filter((item) => item !== level);
        const previousAttemptSummary = profile.attemptLast?.find((item) =>
          item.level === level && item.difficulty === difficulty)?.attemptSummary ?? null;
        if (hasAttempt || profile.attemptLast) {
          profile.attemptLast = (profile.attemptLast ?? []).filter((item) =>
            item.level !== level || item.difficulty !== difficulty);
          if (hasAttempt) profile.attemptLast.push({ level, difficulty, attemptSummary });
        }
        const receipt = { level, score, difficulty, bestImproved,
          ...(hasAttempt ? { attemptSummary, previousAttemptSummary } : {}) };
        Object.defineProperty(profile.completions, completionId, {
          value: receipt, enumerable: true,
        });
        await commit(next);
        return resultFor(receipt);
      });
    },
  };
}
