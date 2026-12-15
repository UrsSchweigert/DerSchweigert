// Which campaign a player has chosen (1: the 60-level campaign, 2: the Genius
// Campaign, 3 and up once released: see campaigns/registry.js), remembered per player on the device like the Campaign 2 progress
// (./progress.js). A family shares one device, so the choice belongs to the
// player: switching to a sibling must not drop them into fractions. Storage
// failures read as Campaign 1, the campaign every player can always play.
export const SELECTION_KEY_PREFIX = 'arithmoslayer:campaign:';

export function createCampaignSelection({ storage = globalThis.localStorage, playerId = 'default', allowed = [1, 2] } = {}) {
  const key = `${SELECTION_KEY_PREFIX}${playerId}`;
  return {
    /** The chosen campaign: the stored id only while it is allowed (released), otherwise 1. */
    get() {
      try {
        const id = Number(storage.getItem(key));
        return id !== 1 && allowed.includes(id) ? id : 1;
      } catch { return 1; }
    },
    /** Remember the choice; Campaign 1 is the default, so it clears the record. */
    set(campaign) {
      try {
        if (campaign === 1) storage.removeItem(key);
        else if (allowed.includes(campaign)) storage.setItem(key, String(campaign));   // an unreleased id is ignored
      } catch { /* the choice then lasts only for this session */ }
    },
  };
}
