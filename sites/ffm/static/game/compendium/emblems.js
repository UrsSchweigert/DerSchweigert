// emblems.js — the painted emblem each compendium entry wears, taken from art the game already has (the
// practice medals and the trophy icons, plus the campaign pennants), so the book looks like the rest of the game.
//
// The markup is built only from this fixed table: an entry id is looked up, never written into the markup,
// so an unknown id gets the campaign's fallback emblem and cannot inject anything.

const MEDAL = n => `../practice-medals/practice-${n}.webp`;
const TROPHY = n => `../trophies/${n}.webp`;

const BY_ID = Object.freeze({
  'c1-zahlen': TROPHY('star'),
  'c1-addition': MEDAL('addition'),
  'c1-subtraktion': MEDAL('subtraction'),
  'c1-fehlende-zahl': MEDAL('targeted'),
  'c1-einmaleins': MEDAL('multiplication'),
  'c1-division': MEDAL('division'),
  'c1-rechenarten-mischen': MEDAL('basics'),
  'c1-schaetzen-pruefen': MEDAL('shapes'),
  'c2-einmaleins-gross': MEDAL('basics-tables-1-15'),
  'c2-quadratzahlen': TROPHY('power'),
  'c2-bruch-begriff': TROPHY('divide'),
  'c2-erweitern-kuerzen': TROPHY('divide'),
  'c2-brueche-addieren': TROPHY('divide'),
  'c2-brueche-mal-geteilt': TROPHY('divide'),
  'c2-bruch-fehler': TROPHY('heart'),
  'c2-potenzen': TROPHY('power'),
  'c2-wurzeln': MEDAL('basics-squares-roots'),
  'c2-potenzgesetze': TROPHY('power'),
  'c2-negative-gebrochene-exponenten': TROPHY('power'),
  'c2-potenz-fehler': TROPHY('heart'),
  'c2-wurzeln-vereinfachen': MEDAL('basics-squares-roots'),
  'c2-nenner-rational': MEDAL('basics-squares-roots'),
  'c2-logarithmen': TROPHY('gem'),
  'c2-logarithmengesetze': TROPHY('gem'),
  'c2-gemischte-terme': TROPHY('crown'),
  'c3-winkel-erkennen': TROPHY('angle'),
  'c3-ergaenzung-nebenwinkel': TROPHY('angle'),
  'c3-dreieckswinkel': TROPHY('angle'),
  'c3-rechtwinkliges-dreieck': TROPHY('shield'),
  'c3-sin-cos-tan': TROPHY('wave'),
  'c3-spezielle-winkel': TROPHY('angle'),
  'c3-seiten-winkel-berechnen': TROPHY('bolt'),
  'c3-bogenmass': TROPHY('wave'),
  'c3-einheitskreis': TROPHY('wave'),
  'c0-spickzettel-zahlen': TROPHY('book'),
  'c0-spickzettel-algebra': TROPHY('book'),
  'c0-spickzettel-trigonometrie': TROPHY('book'),
  'c0-glossar': TROPHY('book'),
  'c0-fehlerindex': TROPHY('heart'),
});
const BY_CAMPAIGN = Object.freeze({ 0: TROPHY('book'), 1: TROPHY('star'), 2: TROPHY('gem'), 3: TROPHY('angle') });
const FLAG = Object.freeze({ 1: '../art/ui/campaign-flag-1.webp', 2: '../art/ui/campaign-flag-2.webp', 3: '../art/ui/campaign-flag-3.webp' });

const href = rel => new URL(rel, import.meta.url).href;

/** The emblem image path for an entry (absolute URL). */
export function emblemOf(entry) {
  return href(BY_ID[entry.id] ?? BY_CAMPAIGN[entry.campaign] ?? BY_CAMPAIGN[0]);
}

// The campaigns a reference page is useful in (campaign entries belong to their own campaign).
const REFERENCE_CAMPAIGNS = Object.freeze({
  'c0-spickzettel-zahlen': [1, 2], 'c0-spickzettel-algebra': [2], 'c0-spickzettel-trigonometrie': [3],
  'c0-glossar': [1, 2, 3], 'c0-fehlerindex': [1, 2, 3],
});

/** The campaigns an entry is relevant in: its own, or for a reference page the ones that table names. */
export function campaignsOf(entry) {
  if (entry.campaign > 0) return [entry.campaign];
  return REFERENCE_CAMPAIGNS[entry.id] ?? [];
}

/** The pennant image paths (absolute URLs) for the campaigns an entry is relevant in, in campaign order. */
export function flagsOf(entry) {
  return campaignsOf(entry).map(n => href(FLAG[n]));
}

/** All image paths this table can return, relative to this folder (tests and the bundle check use it). */
export const EMBLEM_FILES = Object.freeze([...new Set([...Object.values(BY_ID), ...Object.values(BY_CAMPAIGN), ...Object.values(FLAG)])]);
