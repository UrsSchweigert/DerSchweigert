// Registers the shipped campaigns. Import this (not registry.js) wherever the campaigns
// must exist; a new campaign adds its own register call here, behind its release flag.
import { registerCampaign } from './registry.js';
import { TOTAL_LEVELS, isBossRoundLevel, bossRoundKinds } from '../levels.js';
import { getSkillIntro } from '../skill-intro.js';
import { generateGameProblem2 } from '../campaign2/problem.js';
import { bossRoundKinds2, isBossRoundLevel2, TOTAL_LEVELS_2 } from '../campaign2/campaign2-levels.js';
import { getSkillIntro2 } from '../campaign2/intro-text.js';
import { ABILITY_LEVEL, getCampaign2LevelConfig } from '../campaign2/config.js';
import { FREE_LEVELS_2 } from '../levels.js';
import { campaign2Access } from '../campaign2/access.js';
import { createCampaign2Progress } from '../campaign2/progress.js';
import { generateGameProblem3 } from '../campaign3/problem.js';
import { bossRoundKinds3, isBossRoundLevel3, PAD_KINDS_3, TAP_KINDS_3, TOTAL_LEVELS_3 } from '../campaign3/levels.js';
import { getCampaign3LevelConfig, ABILITY_LEVEL_3 } from '../campaign3/config.js';
import { campaign3Access, FREE_LEVELS_3 } from '../campaign3/access.js';
import { angleOptionsHtml } from '../campaign3/angle-draw.js';
import { getSkillIntro3 } from '../campaign3/intro-text.js';
import { createCampaignProgress } from './progress.js';
import { anglesEnabled } from './flags.js';

// The angle asked last, so the same one never comes up twice in a row (a wave asks a dozen questions
// from as few as four angles). Module state on purpose: the generator itself stays a pure function of
// its seed. A new level forgets it, since the first question of a level has nothing before it.
let lastTarget3 = null;
let lastLevel3 = null;
function nextProblem3(cfg, seed, kind) {
  if (cfg.level !== lastLevel3) { lastLevel3 = cfg.level; lastTarget3 = null; }
  // Every question is drawn or tapped (name and measure have no drawn answer yet). A boss fiend's own kinds
  // narrow that; kinds the campaign does not ask are dropped, and nothing left means anything it asks.
  const asked = (kind?.kinds ?? []).filter(k => PAD_KINDS_3.includes(k) || TAP_KINDS_3.includes(k));
  const kinds = asked.length ? asked : [...PAD_KINDS_3, ...TAP_KINDS_3];
  const problem = generateGameProblem3(cfg.level, seed, { ...kind, kinds, avoidTarget: lastTarget3 });
  if (typeof problem.target === 'number') lastTarget3 = problem.target;
  return problem;
}

// Campaign I (Arithmetic): configs and questions come from the server-backed level list.
registerCampaign({
  id: 1,
  totalLevels: TOTAL_LEVELS,
  bossRound: isBossRoundLevel,
  bossKinds: bossRoundKinds,
  skillIntro: getSkillIntro,
});

// Campaign II (Genius): client-side generators, exact-key answers, every ability from level 1.
registerCampaign({
  id: 2,
  totalLevels: TOTAL_LEVELS_2,
  clientSide: true,
  exactAnswers: true,
  abilityLevel: ABILITY_LEVEL,
  problemFor: (cfg, seed, kind) => generateGameProblem2(cfg.level, seed, kind),
  bossRound: isBossRoundLevel2,
  bossKinds: bossRoundKinds2,
  skillIntro: getSkillIntro2,
  config: getCampaign2LevelConfig,
  freeLevels: FREE_LEVELS_2,
  access: campaign2Access,
  progress: createCampaign2Progress,
  i18nPrefix: 'campaign2',
  switchName: 'Genius',
});

// Campaign III (Angles): client-side like Genius. Offered only while ANGLES_ENABLED or ?angles=1.
// Its access is a placeholder until the owner decides how it is sold (campaign3/access.js), and
// it has no skill intros yet.
registerCampaign({
  id: 3,
  totalLevels: TOTAL_LEVELS_3,
  clientSide: true,
  exactAnswers: true,
  abilityLevel: ABILITY_LEVEL_3,
  // Every Angles question is a drawn cut: the pad is the only answer surface (see campaign3/angle-pad.js).
  problemFor: (cfg, seed, kind) => nextProblem3(cfg, seed, kind),
  bossRound: isBossRoundLevel3,
  bossKinds: bossRoundKinds3,
  skillIntro: getSkillIntro3,
  config: getCampaign3LevelConfig,
  freeLevels: FREE_LEVELS_3,
  access: campaign3Access,
  progress: ({ playerId }) => createCampaignProgress({
    playerId, total: TOTAL_LEVELS_3, keyPrefix: 'arithmoslayer:campaign3:', label: 'Campaign 3',
  }),
  i18nPrefix: 'campaign3',
  switchName: 'Angles',
  optionsHtml: angleOptionsHtml,
  flag: anglesEnabled,
});

export { campaignEntry, campaignIdOf, enabledCampaignIds, isClientSide, totalLevelsOf,
  usesExactAnswers, abilityLevelOf, DEFAULT_CAMPAIGN } from './registry.js';
