// Which entries to offer on the level-clear and game-over screens. Pure: the caller says where the
// player is and which question kinds went wrong; this ranks the entries. An entry whose `kinds` match
// a missed kind outranks one that merely belongs to the level.

const inRanges = (ranges, level) => (ranges ?? []).some(([from, to]) => level >= from && level <= to);

/**
 * @param {readonly object[]} entries
 * @param {{campaign: number, level: number, missed?: Iterable<string>, limit?: number, nextLevel?: boolean}} where
 *   `missed`: question kinds or operations the player got wrong, most-missed first.
 *   `nextLevel`: also weigh the level after this one (the level-clear screen looks ahead).
 */
export function suggestEntries(entries, { campaign, level, missed = [], limit = 3, nextLevel = false }) {
  const miss = [...missed];
  const scored = [];
  entries.forEach((entry, order) => {
    if (entry.campaign !== campaign) return;
    let score = 0;
    const rank = miss.findIndex(k => (entry.kinds ?? []).includes(k));
    if (rank !== -1) score += 10 - Math.min(rank, 4);
    if (inRanges(entry.levels, level)) score += 5;
    else if (nextLevel && inRanges(entry.levels, level + 1)) score += 4;
    else if (inRanges(entry.review, level)) score += 2;
    if (score > 0) scored.push({ entry, score, order });
  });
  return scored.sort((a, b) => b.score - a.score || a.order - b.order).slice(0, limit).map(s => s.entry);
}
