// The campaigns the game knows, described once. main.js used to ask `campaign === 2` in
// dozens of places; each of those questions is now a lookup here, so adding a campaign is
// one entry (plus its own folder) and not a hunt through main.js.
//
// An entry says what a campaign IS, not how it renders:
//   id            1, 2, 3 ... : stored in configs (cfg.campaign) and in state.campaign
//   totalLevels   how many levels it has
//   clientSide    questions are generated in the browser (no server config, no server score)
//   problemFor    (cfg, seed, kind) -> problem; absent for Campaign I, whose generator lives in main.js
//   bossRound     (level) -> boolean;  bossKinds (level) -> question kinds for a boss fiend
//   skillIntro    (level) -> intro text
//   exactAnswers  answers are compared as text keys ("7/12") instead of integers
//   abilityLevel  fixed hero ability level, or null when abilities are earned by level
//   flag          (opts) -> boolean: whether the campaign may be offered at all
// Client-side campaigns (clientSide: true) also say how a player gets in and where they are:
//   config        (level) -> the level config, shaped like Campaign I's
//   freeLevels    how many levels open without access
//   access        ({platform, premiumAccess, ownedProductIds}) -> {granted, reason}
//   progress      ({playerId}) -> the device-local progress store (campaigns/progress.js)
//   i18nPrefix    'campaign2': the title line keys `<prefix>.continueAt` and `<prefix>.complete`
//   switchName    the name in the switch button's `campaign.switch.to<Name>` key
//   optionsHtml   (problem, t) -> the HTML of each answer button, when a campaign draws its answers
//
// Campaigns register themselves with registerCampaign (campaigns/register-*.js); the lookups
// below fall back to Campaign I, the campaign every player can always play.
const campaigns = new Map();

export const DEFAULT_CAMPAIGN = 1;

export function registerCampaign(entry) {
  if (!Number.isInteger(entry?.id) || entry.id < 1) throw new RangeError('A campaign needs an integer id >= 1');
  if (!Number.isInteger(entry.totalLevels) || entry.totalLevels < 1) throw new RangeError('A campaign needs totalLevels');
  if (campaigns.has(entry.id)) throw new Error(`Campaign ${entry.id} is already registered`);
  campaigns.set(entry.id, Object.freeze({ clientSide: false, exactAnswers: false, abilityLevel: null, freeLevels: 0, flag: () => true, ...entry }));
}

/** The entry for an id, or Campaign I for anything unknown (a stale stored choice, a bad cfg). */
export function campaignEntry(id) {
  return campaigns.get(id) ?? campaigns.get(DEFAULT_CAMPAIGN);
}

/** The campaign id a config, problem or state carries; anything but a known id is Campaign I. */
export function campaignIdOf(carrier) {
  const id = typeof carrier === 'number' ? carrier : carrier?.campaign;
  return campaigns.has(id) ? id : DEFAULT_CAMPAIGN;
}

/** Ids a player may choose now, ascending: registered and not held back by a release flag. */
export function enabledCampaignIds(flagOptions = {}) {
  return [...campaigns.values()].filter(c => c.flag(flagOptions)).map(c => c.id).sort((a, b) => a - b);
}

/** Whether a campaign other than Campaign I plays on client-side generators (no server record). */
export const isClientSide = carrier => campaignEntry(campaignIdOf(carrier)).clientSide;
export const totalLevelsOf = carrier => campaignEntry(campaignIdOf(carrier)).totalLevels;
export const usesExactAnswers = carrier => campaignEntry(campaignIdOf(carrier)).exactAnswers;
export const abilityLevelOf = carrier => campaignEntry(campaignIdOf(carrier)).abilityLevel;
