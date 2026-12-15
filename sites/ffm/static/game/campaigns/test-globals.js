// Tests that run main.js functions in a bare vm context have no imports, so they pass the
// campaign lookups main.js uses as globals. Spread this into the context.
import './index.js';
import { campaignEntry, campaignIdOf, enabledCampaignIds, isClientSide, totalLevelsOf, usesExactAnswers } from './registry.js';

export const campaignGlobals = { campaignEntry, campaignIdOf, enabledCampaignIds, isClientSide, totalLevelsOf, usesExactAnswers };
