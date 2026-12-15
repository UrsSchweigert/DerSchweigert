// Who may play Campaign 3. PLACEHOLDER: the owner has not decided how Angles is sold (web
// subscription, an app product, a bundle with Genius). Until then every player is granted,
// which is safe only because the campaign is unreachable while ANGLES_ENABLED is false
// (campaigns/flags.js). campaigns.test.js fails if the flag is flipped while this is a
// placeholder, so the decision cannot be skipped.
export const CAMPAIGN3_ACCESS_IS_PLACEHOLDER = true;

export const campaign3Access = () => ({ granted: true, reason: 'preview' });
