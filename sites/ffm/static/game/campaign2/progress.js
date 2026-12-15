// Campaign 2 progress: which levels the player has cleared. Stored on the device only (a
// browser's localStorage on the web, the app's WebView storage in the apps), one record
// per player. The web has no server record of Campaign 2 yet, so progress does not follow
// an account to another device. The store itself is shared with the other client-side
// campaigns (campaigns/progress.js); only the key and the level count are Campaign 2's.
import { TOTAL_LEVELS_2 } from './campaign2-levels.js';
import { createCampaignProgress } from '../campaigns/progress.js';

export const PROGRESS_KEY_PREFIX = 'arithmoslayer:campaign2:';

export function createCampaign2Progress({ storage = globalThis.localStorage, playerId = 'default' } = {}) {
  return createCampaignProgress({
    storage, playerId, total: TOTAL_LEVELS_2, keyPrefix: PROGRESS_KEY_PREFIX, label: 'Campaign 2',
  });
}
