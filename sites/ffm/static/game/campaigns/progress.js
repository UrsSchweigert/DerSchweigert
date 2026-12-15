// Device-local progress for a client-side campaign: which levels the player has cleared.
// One record per player and campaign in the browser's localStorage (the app's WebView
// storage in the apps). Storage failures never break play: they read as "nothing cleared"
// and a write that fails is dropped. Campaign II keeps its own key prefix (see
// campaign2/progress.js); a new campaign passes its own.

export function createCampaignProgress({
  storage = globalThis.localStorage, playerId = 'default', total, keyPrefix, label = 'campaign',
}) {
  if (!Number.isInteger(total) || total < 1) throw new RangeError('A campaign progress store needs total levels');
  if (!keyPrefix) throw new RangeError('A campaign progress store needs a key prefix');
  const key = `${keyPrefix}${playerId}`;
  const clean = list => [...new Set((Array.isArray(list) ? list : [])
    .filter(l => Number.isInteger(l) && l >= 1 && l <= total))].sort((a, b) => a - b);
  const read = () => {
    try {
      const parsed = JSON.parse(storage.getItem(key));
      return parsed?.version === 1 ? clean(parsed.cleared) : [];
    } catch { return []; }
  };
  return {
    cleared: read,
    /** The first level not cleared yet, or null when all are. */
    next() {
      const done = read();
      for (let level = 1; level <= total; level++) if (!done.includes(level)) return level;
      return null;
    },
    /** Shaped like Campaign I's getCampaignProgress, so the Levels page reads any of them. */
    progress() {
      const cleared = read();
      const nextLevel = this.next();
      return { cleared, nextLevel, complete: nextLevel === null };
    },
    markCleared(level) {
      if (!Number.isInteger(level) || level < 1 || level > total) throw new RangeError(`Invalid ${label} level`);
      const cleared = clean([...read(), level]);
      try { storage.setItem(key, JSON.stringify({ version: 1, cleared })); } catch { /* storage full or blocked */ }
      return cleared;
    },
  };
}
