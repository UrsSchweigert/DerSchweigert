// Names and descriptions of trophies, from the i18n table. `t` is passed in so this file has no
// import path to the game's i18n (the app bundle and the tests resolve it differently).
import { CLUSTERS } from './trophies.js';

const CAMPAIGN_OF_CAP = Object.fromEntries(CLUSTERS.filter((c) => c.capstone.type === 'clear').map((c) => [c.id, c.capstone]));

export function trophyName(trophy, t) {
  if (!trophy) return '';
  if (trophy.group === 'cluster') {
    return trophy.tier === 'cap'
      ? t(`trophy.cap.${trophy.cluster}`)
      : `${t(`trophy.cluster.${trophy.cluster}`)} · ${t(`trophy.tier.${trophy.tier}`)}`;
  }
  return t(`trophy.m.${trophy.id}`);
}

export function trophyDescription(trophy, t) {
  if (!trophy) return '';
  if (trophy.group !== 'cluster') return t(`trophy.m.${trophy.id}.d`);
  const cluster = t(`trophy.cluster.${trophy.cluster}`);
  if (trophy.tier !== 'cap') return t('trophy.d.volume', { n: trophy.need, cluster });
  const clear = CAMPAIGN_OF_CAP[trophy.cluster];
  return clear
    ? t('trophy.d.capClear', { campaign: t(`trophy.campaign.${clear.campaign}`), n: clear.level })
    : t('trophy.d.capFlawless', { cluster });
}
