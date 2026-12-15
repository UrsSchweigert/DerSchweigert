// What a player scored on each level of a client-side campaign (II, III), kept on this device so the
// Practice page can list it and chart it the way it does for Campaign I. One record per player and
// campaign: the best score of every level, and a history of each time one of them improved.
// The rule that matters, as in best-score.js: a stored level best is never lowered, whatever is
// reported later. Storage failures never break play: unreadable or corrupt storage reads as empty
// and a write that fails is dropped.

const HISTORY_CAP = 300;

export function createCampaignLevelScores({ storage = globalThis.localStorage, playerId = 'default', campaign }) {
  if (!Number.isInteger(campaign) || campaign < 2) throw new RangeError('Level scores need a client-side campaign id');
  const key = `ffm.campaign${campaign}.levels.${playerId}`;
  const read = () => {
    try {
      const parsed = JSON.parse(storage.getItem(key));
      if (parsed?.version !== 1 || typeof parsed.levels !== 'object' || parsed.levels === null) return { levels: {}, history: [] };
      const levels = {};
      for (const [level, entry] of Object.entries(parsed.levels)) {
        if (Number.isInteger(Number(level)) && Number(level) > 0 && Number.isInteger(entry?.score) && entry.score > 0) {
          levels[level] = { score: entry.score, achieved_at: typeof entry.achieved_at === 'string' ? entry.achieved_at : null };
        }
      }
      const history = (Array.isArray(parsed.history) ? parsed.history : [])
        .filter((h) => Number.isInteger(h?.level) && h.level > 0 && Number.isInteger(h?.score) && h.score > 0)
        .map((h) => ({ level: h.level, score: h.score, achieved_at: typeof h.achieved_at === 'string' ? h.achieved_at : null }));
      return { levels, history };
    } catch { return { levels: {}, history: [] }; }
  };
  return {
    /**
     * Stores `score` as the level's best when it beats the stored one (history gets an entry then).
     * Returns whether it did.
     */
    record(level, score, now = new Date()) {
      if (!Number.isInteger(level) || level < 1 || !Number.isInteger(score) || score <= 0) return false;
      const data = read();
      const stored = data.levels[String(level)];
      if (stored && score <= stored.score) return false;
      const achieved_at = now.toISOString();
      data.levels[String(level)] = { score, achieved_at };
      data.history.push({ level, score, achieved_at });
      try {
        storage.setItem(key, JSON.stringify({ version: 1, levels: data.levels, history: data.history.slice(-HISTORY_CAP) }));
        return true;
      } catch { return false; }
    },
    /** `best` (by level, ascending) and `history` (oldest first), in the shape the Practice page draws. */
    state() {
      const { levels, history } = read();
      const best = Object.entries(levels)
        .map(([level, entry]) => ({ level: Number(level), score: entry.score, achieved_at: entry.achieved_at }))
        .sort((a, b) => a.level - b.level);
      return { best, history };
    },
  };
}
