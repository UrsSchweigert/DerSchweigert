// The best score a player has reached in a client-side campaign, kept on this device.
// Campaign I's best lives in the server record or the app's profile store and is not touched
// here. One record per player and campaign. The rule that matters: a stored best is never
// lowered, whatever is reported later (a replay that ends lower, a late or repeated save).
// Storage failures never break play: unreadable or corrupt storage reads as "no best yet"
// and a write that fails is dropped.

export function createCampaignBest({ storage = globalThis.localStorage, playerId = 'default', campaign }) {
  if (!Number.isInteger(campaign) || campaign < 2) throw new RangeError('A campaign best needs a client-side campaign id');
  const key = `ffm.campaign${campaign}.best.${playerId}`;
  const read = () => {
    try {
      const parsed = JSON.parse(storage.getItem(key));
      if (parsed?.version !== 1 || !Number.isInteger(parsed.score) || parsed.score < 0) return null;
      return {
        score: parsed.score,
        level: Number.isInteger(parsed.level) ? parsed.level : null,
        achievedAt: typeof parsed.achievedAt === 'string' ? parsed.achievedAt : null,
      };
    } catch { return null; }
  };
  return {
    get: read,
    /** Stores the score when it beats the stored best; returns whether it did. */
    record(score, level, now = new Date()) {
      if (!Number.isInteger(score) || score <= 0) return false;
      const best = read();
      if (best && score <= best.score) return false;
      try {
        storage.setItem(key, JSON.stringify({
          version: 1, score, level: Number.isInteger(level) ? level : null, achievedAt: now.toISOString(),
        }));
        return true;
      } catch { return false; }
    },
  };
}
