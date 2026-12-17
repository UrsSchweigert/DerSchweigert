// thank-you.js — the card after the last level of a campaign. It replaces the story scenes while those are switched
// off (see STORY_SCENES_ENABLED in story-intro.js): a picture of the campaign's pennant, a thank-you and one button.

const FLAGS = { 1: 'game/art/ui/campaign-flag-1.webp', 2: 'game/art/ui/campaign-flag-2.webp', 3: 'game/art/ui/campaign-flag-3.webp' };

/**
 * Shows the card and resolves when the player closes it. `t` is the game's translate function; `campaign` is 1, 2 or 3.
 * Never throws: a card that cannot be built simply resolves, so it can never hold back the victory screen.
 */
export function showThankYou({ doc = globalThis.document, t, campaign, levels }) {
  return new Promise((resolve) => {
    try {
      const overlay = doc.createElement('div');
      overlay.className = 'overlay thank-you';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      const card = doc.createElement('div');
      card.className = 'overlay-card thank-you-card';
      const flagBox = doc.createElement('div');
      flagBox.className = 'thank-you-flagbox';
      const flag = doc.createElement('img');
      flag.className = 'thank-you-flag';
      flag.alt = '';
      flag.src = FLAGS[campaign] ?? FLAGS[1];
      const numeral = doc.createElement('span');
      numeral.className = 'thank-you-numeral';
      numeral.textContent = ['', 'I', 'II', 'III'][campaign] ?? '';
      flagBox.append(flag, numeral);
      const title = doc.createElement('h2');
      title.textContent = t('thanks.title');
      const name = doc.createElement('p');
      name.className = 'thank-you-campaign';
      name.textContent = `${t(`campaign.switch.eyebrow${campaign}`)}: ${t(`campaign.switch.title${campaign}`)}`;
      const body = doc.createElement('p');
      body.className = 'thank-you-body';
      body.textContent = t('thanks.body', { levels });
      const close = doc.createElement('button');
      close.type = 'button';
      close.className = 'diff-btn thank-you-close';
      close.textContent = t('thanks.continue');
      overlay.setAttribute('aria-label', t('thanks.title'));
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        doc.removeEventListener('keydown', onKey);
        overlay.remove();
        resolve();
      };
      const onKey = (event) => { if (event.key === 'Escape' || event.key === 'Enter') finish(); };
      close.addEventListener('click', finish);
      doc.addEventListener('keydown', onKey);
      card.append(flagBox, title, name, body, close);
      overlay.append(card);
      doc.body.append(overlay);
      close.focus?.();
    } catch (error) {
      console.error('Unable to show the thank-you card', error);
      resolve();
    }
  });
}
