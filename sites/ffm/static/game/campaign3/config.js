// The level config of a Campaign 3 (Angles) level, shaped like the other campaigns' configs
// so level start, the fiend factory and the HUD read it unchanged. Campaign 3 has no art of
// its own: it plays on the scenes of levels 31-60 (`artLevel`), and the player arrives with
// every hero ability (`abilityLevel`). A cut needs more time than a tap, so `timerScale`
// stretches the chosen difficulty's timer.
import { actForLevel3, TOTAL_LEVELS_3 } from './levels.js';
import { chapterForLevel } from '../levels.js';

export const WAVE_SIZE_3 = 12;
export const ART_LEVEL_OFFSET_3 = 30;
export const ABILITY_LEVEL_3 = 60;

export const timerScale3 = level => Math.round((1.4 + (0.6 * (level - 1)) / (TOTAL_LEVELS_3 - 1)) * 100) / 100;

export function getCampaign3LevelConfig(level) {
  const act = actForLevel3(level);
  return {
    campaign: 3,
    level,
    chapter: chapterForLevel(ART_LEVEL_OFFSET_3 + level),
    act: act.act,
    chapterName: act.name,
    fiendType: 'slimeling',
    fiendHP: 1,
    waveSize: WAVE_SIZE_3,
    inputMode: 'multiple-choice',
    artLevel: ART_LEVEL_OFFSET_3 + level,
    abilityLevel: ABILITY_LEVEL_3,
    timerScale: timerScale3(level),
    baseline_score: 0,
  };
}
