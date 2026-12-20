// i18n.js — Lightweight English/German locale support for the Arithmo
// Slayer game UI.
//
// Scope: translates user-visible chrome (splash screen, auth/account
// modals, billing, gameplay overlays, HUD labels, common errors). It does
// NOT translate: brand/product names ("Arithmo Slayer"), code
// identifiers/API values, equation/problem content, the legal pages
// (terms*.html, datenschutz*.html, impressum*.html, cancel.html — these are
// already offered as separate German/English documents), or the Cloudflare
// Turnstile security widget (embedded third-party UI).
//
// Locale is auto-detected from the browser (German for de* locales, English
// otherwise), remembered across visits via localStorage, and can be
// switched at any time with a visible toggle without reloading the page —
// see setLocale()/toggleLocale() and onLocaleChange().
//
// This module is written defensively around `window`/`document`/
// `localStorage`/`navigator` so it can be imported from plain Node
// (node:test) without a DOM: every browser API access is guarded.

export const SUPPORTED_LOCALES = ['en', 'de'];
export const DEFAULT_LOCALE = 'en';
const STORAGE_KEY = 'ffm_locale';

const listeners = new Set();
let currentLocale = null;

// --- Dictionary -------------------------------------------------------
// key -> { en, de }. Keys are grouped by UI area for readability. Values
// may contain `{placeholders}` substituted via t(key, { placeholder: value
// }). Keys ending in `Html` are trusted static markup (never user content)
// used with data-i18n-html.
const DICTIONARY = {
  // Splash screen
  'splash.intro': {
    en: 'Math training for young and old: sharpen your mental arithmetic, beat the clock and climb the rankings.',
    de: 'Kopfrechentraining für Jung und Alt: schärfe dein Kopfrechnen, schlage die Uhr und klettere in der Rangliste nach oben.',
  },
  'splash.replayIntro': { en: 'Replay the intro', de: 'Intro erneut ansehen' },
  // The compendium (game/compendium/): a book of rules and tricks for the maths the campaigns ask.
  'compendium.title': { en: 'Compendium', de: 'Kompendium' },
  'compendium.open': { en: 'Open the compendium', de: 'Kompendium öffnen' },
  'compendium.close': { en: 'Close', de: 'Schließen' },
  'compendium.back': { en: 'Back', de: 'Zurück' },
  'compendium.searchLabel': { en: 'Search the compendium', de: 'Im Kompendium suchen' },
  'compendium.searchPlaceholder': { en: 'Search, e.g. minus or fractions', de: 'Suchen, z. B. minus oder Brüche' },
  'compendium.noResults': { en: 'Nothing found. Try another word.', de: 'Nichts gefunden. Probier ein anderes Wort.' },
  'compendium.trialBanner': {
    en: 'Anyone can look things up here for a short while. The compendium comes with any campaign or bundle.',
    de: 'Kurzes Nachschlagen ist für alle kostenlos. Das Kompendium gehört zu jeder Kampagne und jedem Paket.',
  },
  'compendium.trialOverTitle': { en: 'Preview over', de: 'Vorschau beendet' },
  'compendium.trialOver': {
    en: 'Your free look-up time is over. With any campaign or bundle the compendium is yours to read as long as you like. You can open it again any time for another short look-up.',
    de: 'Die Zeit zum kostenlosen Nachschlagen ist um. Mit jeder Kampagne oder jedem Paket kannst du im Kompendium so lange lesen, wie du willst. Du kannst es jederzeit für ein weiteres kurzes Nachschlagen öffnen.',
  },
  'compendium.gradeOne': { en: 'Grade {n}', de: 'Klasse {n}' },
  'compendium.gradeRange': { en: 'Grades {from}–{to}', de: 'Klasse {from}–{to}' },
  'compendium.campaign.0': { en: 'Reference', de: 'Nachschlagen' },
  'compendium.campaign.1': { en: 'Arithmetic', de: 'Rechnen' },
  'compendium.campaign.2': { en: 'Genius', de: 'Genius' },
  'compendium.campaign.3': { en: 'Angles', de: 'Winkel' },
  'compendium.germanOnly': { en: 'This entry is not translated yet and is shown in German.', de: 'Dieser Eintrag ist noch nicht übersetzt.' },
  'compendium.tryIt': { en: 'Try it', de: 'Probier’s aus' },
  'compendium.showSolution': { en: 'Show the solution', de: 'Lösung zeigen' },
  'compendium.related': { en: 'See also', de: 'Passt dazu' },
  'compendium.soon': { en: 'coming soon', de: 'bald' },
  'compendium.offerTitle': { en: 'Look it up in the compendium', de: 'Nachschlagen im Kompendium' },
  'compendium.offerOpen': { en: 'Open the compendium', de: 'Kompendium öffnen' },
  'splash.loginRegister': { en: 'Login / Register', de: 'Anmelden / Registrieren' },
  'splash.logout': { en: 'Logout', de: 'Abmelden' },
  'splash.greeting': { en: 'Welcome, {username}!', de: 'Willkommen, {username}!' },
  'splash.chooseDifficulty': { en: 'Choose your difficulty:', de: 'Wähle deinen Schwierigkeitsgrad:' },
  // Web only: the title screen advertises the two apps that are in the stores'
  // review pipelines. They are announced, not linked, until each listing is
  // live (the app bundle omits this block entirely).
  'splash.storesLabel': { en: 'The app for iPhone and Android', de: 'Die App für iPhone und Android' },
  'splash.storeAppStore': { en: 'Soon in the App Store', de: 'Bald im App Store' },
  'splash.storePlayStore': { en: 'Soon on Google Play', de: 'Bald bei Google Play' },
  // Speedrun: the run clock is opt-in (see speedrun-ui.js) and the records
  // card is reached by three taps on the title's intro line.
  'speedrun.readout': { en: 'Run', de: 'Lauf' },
  'speedrun.title': { en: 'Speedrun', de: 'Speedrun' },
  'speedrun.enable': { en: 'Show the run clock while I play', de: 'Laufuhr beim Spielen anzeigen' },
  'speedrun.bestRun': { en: 'Best run: {time}', de: 'Beste Zeit: {time}' },
  'speedrun.noRun': {
    en: 'No finished run yet — clear all 60 levels in one go to set one.',
    de: 'Noch kein Lauf beendet – schaffe alle 60 Level in einem Durchgang.',
  },
  'speedrun.levelsHeading': { en: 'Best time per level', de: 'Bestzeit pro Level' },
  'speedrun.empty': { en: 'No level times recorded yet.', de: 'Noch keine Level-Zeiten.' },
  'speedrun.levelSplit': { en: 'Level {level}: {time}', de: 'Level {level}: {time}' },
  'speedrun.close': { en: 'Close', de: 'Schließen' },
  'speedrun.boardTitle': { en: 'Speedrun records', de: 'Speedrun-Rekorde' },
  'speedrun.boardPersonal': { en: 'Your best run: {time}', de: 'Deine beste Zeit: {time}' },
  'speedrun.boardNoRun': {
    en: 'No finished run on the server yet.',
    de: 'Noch kein beendeter Lauf auf dem Server.',
  },
  'speedrun.boardSignIn': {
    en: 'Sign in to keep your run records on the server.',
    de: 'Melde dich an, um deine Laufzeiten auf dem Server zu speichern.',
  },
  'speedrun.boardDevice': { en: 'On this device: {time}', de: 'Auf diesem Gerät: {time}' },
  'speedrun.boardEmpty': {
    en: 'No finished runs yet — the first one takes the top.',
    de: 'Noch kein beendeter Lauf – der erste steht ganz oben.',
  },
  'speedrun.boardLevels': { en: 'Fastest time per level', de: 'Bestzeit pro Level' },
  'speedrun.boardLevel': { en: 'Level {level}', de: 'Level {level}' },
  'speedrun.boardLoading': { en: 'Loading speedrun records…', de: 'Speedrun-Rekorde werden geladen…' },
  'speedrun.boardFailed': {
    en: 'Speedrun records are unavailable right now.',
    de: 'Speedrun-Rekorde sind gerade nicht verfügbar.',
  },
  'leaderboard.title': { en: 'Leaderboard', de: 'Bestenliste' },
  'leaderboard.allYears': { en: 'All years', de: 'Alle Jahrgänge' },
  'leaderboard.unclassified': { en: 'Unclassified', de: 'Nicht eingeordnet' },
  'leaderboard.note': { en: 'Showing high scores set in the last 2 weeks.', de: 'Zeigt Highscores der letzten 2 Wochen.' },
  'leaderboard.loading': { en: 'Loading leaderboard…', de: 'Bestenliste wird geladen…' },
  'leaderboard.empty': { en: 'No high scores yet.', de: 'Noch keine Highscores.' },
  'leaderboard.completeProfile': { en: 'Complete profile', de: 'Profil vervollständigen' },
  'leaderboard.profilePrompt': {
    en: 'Add your first grade year in profile to join year groups.',
    de: 'Trage dein Einschulungsjahr im Profil ein, um an Jahrgangsgruppen teilzunehmen.',
  },
  'leaderboard.yearPromptInvalid': { en: 'Please enter a valid year.', de: 'Bitte gib ein gültiges Jahr ein.' },
  'leaderboard.yearPromptMessage': { en: 'Enter your first grade year (e.g. 2012):', de: 'Gib dein Einschulungsjahr ein (z. B. 2012):' },
  'leaderboard.personalBest': { en: "Your high score: {score} ({date})", de: 'Dein Highscore: {score} ({date})' },
  'leaderboard.jumpLabel': { en: "Jump to a level you've already cleared:", de: 'Springe zu einem bereits geschafften Level:' },
  'levels.startFromOne': { en: 'Start from Level 1', de: 'Ab Level 1 starten' },
  'levels.level': { en: 'Level {level}', de: 'Level {level}' },
  'levels.locked': { en: 'Level {level} (locked)', de: 'Level {level} (gesperrt)' },
  'scoreHistory.ariaLabel': { en: 'Score development chart', de: 'Diagramm zur Punkteentwicklung' },
  'scoreHistory.empty': {
    en: 'Finish a scored level to see your training history here.',
    de: 'Schließe ein Level mit Punkten ab, um deinen Verlauf hier zu sehen.',
  },
  'scoreHistory.highScore': {
    en: 'High score: {score} · Saved results: {count} · best of each day, oldest first',
    de: 'Highscore: {score} · Gespeicherte Ergebnisse: {count} · Bestwert je Tag, älteste zuerst',
  },
  'scoreHistory.totalHighScore': {
    en: 'Total high score (sum of your level bests): {score} · Saved results: {count} (oldest to newest)',
    de: 'Gesamt-Highscore (Summe deiner Level-Bestwerte): {score} · Gespeicherte Ergebnisse: {count} (älteste zuerst)',
  },
  'scoreHistory.back': { en: 'Back to practice', de: 'Zurück zum Training' },
  'scoreHistory.unfinishedNote': {
    en: 'Includes unfinished attempts that did not clear the level.',
    de: 'Enthält unfertige Versuche, die das Level nicht geschafft haben.',
  },
  'scoreHistory.loginRequired': {
    en: 'Log in to save your scores and see your score history here.',
    de: 'Melde dich an, um deine Punkte zu speichern und deinen Punkteverlauf hier zu sehen.',
  },
  'personalDevelopment.title': { en: 'Practice', de: 'Training' },
  'personalDevelopment.perLevelBest': { en: 'Level {level}: {score} points', de: 'Level {level}: {score} Punkte' },
  // Only ever shown for a level that has not been cleared: a cleared level's
  // best is always a cleared run (see the profile store's ranking rule).
  'personalDevelopment.perLevelBestUnfinished': {
    en: 'Level {level}: {score} points (best reached, level not yet cleared)',
    de: 'Level {level}: {score} Punkte (bester Stand, Level noch nicht geschafft)',
  },
  'personalDevelopment.completed': { en: '{completed} of {total} levels completed', de: '{completed} von {total} Leveln geschafft' },
  'personalDevelopment.campaignBest': {
    en: 'Best score: {score} points (reached in level {level})',
    de: 'Bestwert: {score} Punkte (erreicht in Level {level})',
  },
  'personalDevelopment.noProgress': {
    en: 'Nothing here yet — clear a level to start your history.',
    de: 'Noch kein Eintrag – schaffe ein Level, um deinen Verlauf zu starten.',
  },
  'common.close': { en: 'Close', de: 'Schließen' },
  'common.page': { en: '{page} / {pages}', de: '{page} / {pages}' },
  'common.previous': { en: 'Previous', de: 'Zurück' },
  'common.next': { en: 'Next', de: 'Weiter' },
  'personalDevelopment.loadFailed': {
    en: 'Could not load your training data. Please try again.',
    de: 'Deine Trainingsdaten konnten nicht geladen werden. Bitte versuche es erneut.',
  },
  'profiles.defaultName': { en: 'Player 1', de: 'Spieler 1' },
  'profiles.title': { en: 'Family players', de: 'Spieler der Familie' },
  'profiles.playingAsLabel': { en: 'Playing as', de: 'Spieler' },
  'profiles.progressForLabel': { en: 'Practice for', de: 'Training für' },
  'profiles.switchPlayer': { en: 'Switch player', de: 'Spieler wechseln' },
  'hud.status': { en: 'Game status', de: 'Spielstatus' },
  'hud.hearts': { en: 'Hearts', de: 'Herzen' },
  'hud.time': { en: 'Time', de: 'Zeit' },
  'hud.timeRemaining': { en: 'Time remaining', de: 'Verbleibende Zeit' },
  'hud.combo': { en: 'Combo', de: 'Serie' },
  'hud.score': { en: 'Score', de: 'Punkte' },
  'hud.countShapes': { en: 'Count the shapes', de: 'Zähle die Formen' },
  'hud.incorrect': { en: 'Not quite', de: 'Noch nicht ganz' },
  'hud.timeout': { en: 'Time ran out', de: 'Zeit abgelaufen' },
  'nav.play': { en: 'Play', de: 'Spielen' },
  // The tab is the training hub (practice sessions plus personal bests), so it
  // is named for what the player does there, not for the stored results.
  'nav.progress': { en: 'Practice', de: 'Training' },
  'nav.players': { en: 'Players', de: 'Spieler' },
  'nav.levels': { en: 'Levels', de: 'Level' },
  'levels.select': { en: 'Select', de: 'Auswählen' },
  'levels.cancel': { en: 'Cancel', de: 'Abbrechen' },
  'nav.leaderboard': { en: 'Ranking', de: 'Rangliste' },
  // First-open thank-you notice (app build): thanks, purpose, a short plea to
  // try, then the one-time unlock. Kept to four kind sentences on purpose.
  // Arithmo Slayer is a brain exercise, not a game, so the copy avoids game
  // words and describes training instead.
  'notice.title': { en: 'Thank you!', de: 'Danke!' },
  'notice.thanks': {
    en: 'Thank you for trying Arithmo Slayer – mental arithmetic as brain training, at your own pace.',
    de: 'Danke, dass du Arithmo Slayer ausprobierst – Kopfrechnen als Gehirntraining, im eigenen Tempo.',
  },
  // What changed in this release; bump NOTICE_RELEASE (mobile/game/first-open-notice.js) with the copy.
  'notice.new.title': { en: 'New in version {version}', de: 'Neu in Version {version}' },
  'notice.new.angles': {
    en: 'A new campaign: Angles and Trigonometry. Draw each angle with your finger – 30 levels.',
    de: 'Ein neues Abenteuer: Winkel und Trigonometrie. Zeichne jeden Winkel mit dem Finger – 30 Level.',
  },
  'notice.new.trophies': {
    en: 'Trophies! Earn them for clearing levels and campaigns. Tap the trophies on the title screen to open your shelf.',
    de: 'Abzeichen! Verdiene sie für geschaffte Level und Abenteuer. Tippe auf die Abzeichen im Titelbild, um dein Regal zu öffnen.',
  },
  'notice.new.trophiesPractice': {
    en: 'There are small badges to collect in the training sessions, too! Finish a session in Practice to earn one.',
    de: 'Auch in den Übungseinheiten warten kleine Abzeichen zum Sammeln! Schließe eine Einheit im Training ab, um eins zu verdienen.',
  },
  'notice.new.variety': {
    en: 'Fixed: the same few sums kept coming back in the later levels. Fiends now bring a much wider variety of questions.',
    de: 'Behoben: In den späteren Leveln kamen immer wieder dieselben Aufgaben. Die Gegner bringen jetzt viel mehr Abwechslung.',
  },
  'notice.new.shotAltAngles': {
    en: 'The drawing pad of the Angles campaign',
    de: 'Das Zeichenfeld des Abenteuers Winkel',
  },
  'notice.new.shotAlt': {
    en: 'The trophy shelf, partly filled',
    de: 'Das Abzeichen-Regal, zum Teil gefüllt',
  },
  'notice.continue': { en: 'Continue', de: 'Weiter' },
  'notice.reopen': { en: 'What is free?', de: 'Was ist kostenlos?' },
  // Second card after "What is new" and the Levels page entry: find a fitting starting level.
  'notice.placement.title': { en: 'Not sure where to start?', de: 'Unsicher, wo du anfangen sollst?' },
  'notice.placement.text': {
    en: 'A few quick questions can find a good starting level in each campaign. If it is too easy to begin at level 1, the levels below your starting level are opened for you.',
    de: 'Ein paar kurze Fragen finden einen passenden Startlevel in jedem Abenteuer. Ist Level 1 zu leicht, werden die Level unter deinem Startlevel für dich geöffnet.',
  },
  'notice.placement.note': {
    en: 'A parent or guardian confirms this step. You can find it later on the Levels page.',
    de: 'Ein Elternteil bestätigt diesen Schritt. Du findest ihn später auch auf der Seite Level.',
  },
  'notice.placement.go': { en: 'Find my starting level', de: 'Startlevel finden' },
  'notice.placement.skip': { en: 'Not now', de: 'Jetzt nicht' },
  'placement.open': { en: 'Find my starting level', de: 'Startlevel finden' },
  'placement.title': { en: 'Find my starting level', de: 'Startlevel finden' },
  'placement.intro': {
    en: 'A few questions show where a good place to start is. Nothing is scored and there is no timer.',
    de: 'Ein paar Fragen zeigen, wo ein guter Start ist. Nichts wird gewertet und es gibt keine Zeitvorgabe.',
  },
  'placement.introHelp': {
    en: 'Let the player answer alone and at a steady pace. If a question is too hard, tap "I do not know".',
    de: 'Lass die Spielerin oder den Spieler allein und in gleichmäßigem Tempo antworten. Ist eine Frage zu schwer, tippe auf "Weiß ich nicht".',
  },
  'placement.start': { en: 'Start', de: 'Los' },
  'placement.cancel': { en: 'Cancel', de: 'Abbrechen' },
  'placement.close': { en: 'Done', de: 'Fertig' },
  'placement.questionNumber': { en: 'Question {n}', de: 'Frage {n}' },
  'placement.dontKnow': { en: 'I do not know', de: 'Weiß ich nicht' },
  'placement.resultTitle': { en: 'A good starting level', de: 'Ein guter Startlevel' },
  'placement.levelOutput': { en: 'Level {level}', de: 'Level {level}' },
  'placement.lower': { en: 'One level lower', de: 'Ein Level tiefer' },
  'placement.higher': { en: 'One level higher', de: 'Ein Level höher' },
  'placement.confirmText': {
    en: 'Start at level {level}? Every level below it opens, so it can be played or replayed straight away.',
    de: 'Bei Level {level} starten? Alle Level darunter werden geöffnet und können sofort gespielt oder wiederholt werden.',
  },
  'placement.fineprint': {
    en: 'The opened levels do not count towards trophies. Playing them does.',
    de: 'Die geöffneten Level zählen nicht für Abzeichen. Sie zu spielen schon.',
  },
  'placement.alreadyPast': {
    en: 'This game is already at level {level} or further, so there is nothing to open. Tap + for a higher start.',
    de: 'Dieses Spiel ist schon bei Level {level} oder weiter, es gibt also nichts zu öffnen. Tippe auf +, um höher zu starten.',
  },
  'placement.capped': {
    en: 'The answers point to level {suggested}, but only levels up to {level} are open without the full unlock. We start at level {level} and open everything below it.',
    de: 'Die Antworten zeigen auf Level {suggested}, aber ohne die Vollversion sind nur Level bis {level} offen. Wir starten bei Level {level} und öffnen alles darunter.',
  },
  'placement.confirm': { en: 'Start at level {level}', de: 'Bei Level {level} starten' },
  'placement.doneTitle': { en: 'All set', de: 'Alles bereit' },
  'placement.doneText': {
    en: 'Level {level} is the next level to play. The levels below it are open.',
    de: 'Level {level} ist der nächste Level. Die Level darunter sind geöffnet.',
  },
  'placement.a.acute': { en: 'acute', de: 'spitz' },
  'placement.a.right': { en: 'right', de: 'rechter Winkel' },
  'placement.a.obtuse': { en: 'obtuse', de: 'stumpf' },
  'placement.a.straight': { en: 'straight', de: 'gestreckt' },
  'placement.a.reflex': { en: 'reflex', de: 'überstumpf' },
  'placement.q.angleName': { en: 'What kind of angle is {value}?', de: 'Was für ein Winkel ist {value}?' },
  'placement.q.fraction.half': { en: 'Half of a right angle is…', de: 'Ein halber rechter Winkel ist…' },
  'placement.q.fraction.oneAndHalf': { en: 'One and a half right angles are…', de: 'Anderthalb rechte Winkel sind…' },
  'placement.q.fraction.two': { en: 'Two right angles are…', de: 'Zwei rechte Winkel sind…' },
  'placement.q.fraction.third': { en: 'A third of a right angle is…', de: 'Ein Drittel eines rechten Winkels ist…' },
  'placement.q.ratio': {
    en: 'A right triangle has the sides {opp}, {adj} and {c} (the longest). The angle faces the side {opp}. What is its {fn}?',
    de: 'Ein rechtwinkliges Dreieck hat die Seiten {opp}, {adj} und {c} (die längste). Der Winkel liegt der Seite {opp} gegenüber. Wie groß ist sein {fn}?',
  },
  'placement.q.quadrant': { en: 'In which quarter of the circle is {value}?', de: 'In welchem Viertel des Kreises liegt {value}?' },
  'placement.q.reference': { en: 'What is the reference angle of {value}?', de: 'Wie groß ist der Bezugswinkel von {value}?' },
  // Contextual help (app build)
  'help.open': { en: 'Help', de: 'Hilfe' },
  'help.openAria': { en: 'Open help for this screen', de: 'Hilfe zu diesem Bildschirm öffnen' },
  'help.close': { en: 'Close help', de: 'Hilfe schließen' },
  'help.manual': { en: 'Read the full manual', de: 'Ganzes Handbuch lesen' },
  // The manual is a real page: following the link leaves the game, so a live
  // run cannot survive it. The help card shows this warning whenever a run is
  // still unsaved.
  'help.manualWarning': {
    en: 'Opening the full manual ends this level: the progress of this run is lost.',
    de: 'Das ganze Handbuch beendet dieses Level: Der Fortschritt dieses Durchgangs geht verloren.',
  },
  'help.title.title': { en: 'Title screen', de: 'Startbildschirm' },
  'help.title.summary': { en: 'Choose a difficulty, then start a campaign level or a training session.', de: 'Wähle einen Schwierigkeitsgrad und starte dann ein Abenteuerlevel oder eine Übungseinheit.' },
  'help.title.tip1': { en: 'Levels 1–6 are free; one purchase unlocks levels 7–60, all hero themes and more players.', de: 'Level 1–6 sind kostenlos; ein Kauf schaltet Level 7–60, alle Heldenfarben und weitere Spieler frei.' },
  'help.title.tip2': { en: 'Play continues at your first unfinished level.', de: 'Das Spiel geht beim ersten ungeschafften Level weiter.' },
  'help.title.tip3': { en: 'Language and sound are in the title bar; during a level, the pause card has its own speaker button.', de: 'Sprache und Ton findest du in der Titelleiste; im Level hat die Pausenkarte eine eigene Lautsprechertaste.' },
  'help.play.title': { en: 'Playing a level', de: 'Ein Level spielen' },
  'help.play.summary': { en: 'Answer each problem before its timer runs out to defeat the fiend and protect your hearts.', de: 'Beantworte jede Aufgabe, bevor die Zeit abläuft, um den Feind zu besiegen und deine Herzen zu schützen.' },
  'help.play.tip1': { en: 'Tap or click an answer; with a keyboard, Enter or Space activates the focused answer.', de: 'Tippe oder klicke eine Antwort an; mit Tastatur aktivieren Enter oder Leertaste die fokussierte Antwort.' },
  'help.play.tip2': { en: 'In multiple-choice levels, hold the left quarter of the playfield for nine seconds to heal one heart.', de: 'Halte in Multiple-Choice-Leveln das linke Viertel des Spielfelds neun Sekunden lang, um ein Herz zu heilen.' },
  'help.play.tip3': { en: 'Correct answers build combo: fireball at 6, lightning at 11 and the dragon at 21.', de: 'Richtige Antworten bauen die Serie auf: Feuerball bei 6, Blitz bei 11 und Drache bei 21.' },
  'help.practice.title': { en: '{mode}', de: '{mode}' },
  'help.practice.summary': { en: 'Training is unscored: it never completes a campaign level, never unlocks content and never changes your scores.', de: 'Training ist unbewertet: Es schließt kein Abenteuerlevel ab, schaltet nichts frei und verändert deine Punkte nicht.' },
  'help.practice.tip1': { en: 'Each mode ends after its fixed number of encounters; Endless Shapes keeps going.', de: 'Jede Übungsart endet nach ihrer festen Anzahl an Begegnungen; Endlos-Formen läuft weiter.' },
  'help.practice.tip2': { en: 'Combo abilities are not available in training or Shapes.', de: 'Serien-Fähigkeiten gibt es im Training und bei Formen nicht.' },
  'help.practice.tip3': { en: 'Practice badges describe activity, not mastery.', de: 'Übungsabzeichen zeigen Aktivität, nicht Meisterschaft.' },
  'help.pause.title': { en: 'Paused', de: 'Pausiert' },
  'help.pause.summary': { en: 'The timer and gameplay are frozen while this menu is open.', de: 'Zeit und Spielablauf sind eingefroren, solange dieses Menü offen ist.' },
  'help.pause.tip1': { en: 'Back to game resumes exactly where you stopped.', de: 'Zurück zum Spiel macht genau dort weiter, wo du aufgehört hast.' },
  'help.pause.tip2': { en: 'Return to Title asks whether to save the reached score or discard it.', de: 'Zum Titel fragt, ob die erreichten Punkte gespeichert oder verworfen werden.' },
  'help.pause.tip3': { en: 'Save keeps the level unfinished; Discard records nothing.', de: 'Speichern lässt das Level unfertig; Verwerfen zeichnet nichts auf.' },
  'help.progress.title': { en: 'Your training', de: 'Dein Training' },
  'help.progress.summary': { en: 'Per-level bests and how the total high score developed over time for the active player.', de: 'Level-Bestwerte und die Entwicklung des Gesamt-Highscores des aktiven Spielers.' },
  'help.progress.tip1': { en: 'Unfinished attempts are labelled and do not mark a level cleared.', de: 'Unfertige Versuche sind gekennzeichnet und schließen kein Level ab.' },
  'help.progress.tip2': { en: 'Only cleared levels unlock the next level.', de: 'Nur geschaffte Level schalten das nächste Level frei.' },
  'help.progress.tip3': { en: 'Switch players on the Players tab.', de: 'Spieler wechselst du im Spieler-Tab.' },
  'help.levels.title': { en: 'Level select', de: 'Level-Auswahl' },
  'help.levels.summary': { en: 'Tap a level number to start there next. Dimmed numbers are not unlocked yet.', de: 'Tippe auf eine Levelnummer, um dort als Nächstes zu starten. Blasse Nummern sind noch nicht freigeschaltet.' },
  'help.levels.tip1': { en: 'Replaying a cleared level never erases its checkpoint.', de: 'Ein geschafftes Level erneut zu spielen löscht seinen Fortschritt nie.' },
  'help.levels.tip2': { en: 'When all 60 levels are cleared, play restarts at level 1.', de: 'Wenn alle 60 Level geschafft sind, beginnt das Spiel wieder bei Level 1.' },
  'help.levels.tip3': { en: 'Training modes never unlock campaign levels.', de: 'Übungsarten schalten nie Abenteuerlevel frei.' },
  'help.players.title': { en: 'Family players', de: 'Familien-Spieler' },
  'help.players.summary': { en: 'Rename, switch or delete the local players on this device, choose each player’s campaign, buy the full unlock or Campaign II and restore purchases.', de: 'Lokale Spieler auf diesem Gerät umbenennen, wechseln oder löschen, das Abenteuer jedes Spielers wählen, die Vollversion oder Abenteuer II kaufen und Käufe wiederherstellen.' },
  'help.players.tip1': { en: 'Each player keeps separate progress, scores, practice badges, hero and campaign choice.', de: 'Jeder Spieler hat eigenen Fortschritt, eigene Punkte, Übungsabzeichen, Helden und eigene Abenteuer-Wahl.' },
  'help.players.tip2': { en: 'Adding players comes with the full unlock; at least one player must remain.', de: 'Weitere Spieler gibt es mit der Vollversion; mindestens ein Spieler muss bleiben.' },
  'help.players.tip3': { en: 'Deleting a player removes that player’s data.', de: 'Beim Löschen eines Spielers werden seine Daten entfernt.' },
  'help.ranks.title': { en: 'Rankings', de: 'Rangliste' },
  'help.ranks.summary': { en: 'High scores from the last two weeks and your personal bests.', de: 'Highscores der letzten zwei Wochen und deine persönlichen Bestwerte.' },
  'help.ranks.tip1': { en: 'The app stores scores locally on this device.', de: 'Die App speichert Punkte lokal auf diesem Gerät.' },
  'help.ranks.tip2': { en: 'Each player’s scores stay separate.', de: 'Die Punkte jedes Spielers bleiben getrennt.' },
  'help.ranks.tip3': { en: 'Training and Shapes never record scores.', de: 'Training und Formen zeichnen nie Punkte auf.' },
  'help.terms.title': { en: 'Legal and manual', de: 'Rechtliches und Handbuch' },
  'help.terms.summary': { en: 'The app bundles its privacy, imprint, terms, licence and manual pages offline.', de: 'Die App enthält Datenschutz, Impressum, AGB, Lizenz und Handbuch offline.' },
  'help.terms.tip1': { en: 'The manual is available in German and English.', de: 'Das Handbuch gibt es auf Deutsch und Englisch.' },
  'help.terms.tip2': { en: 'The app has no accounts, advertising, analytics or tracking.', de: 'Die App hat keine Konten, Werbung, Analyse oder Tracking.' },
  'help.terms.tip3': { en: 'External links ask an adult first.', de: 'Externe Links fragen zuerst einen Erwachsenen.' },
  'practice.title': { en: 'Practice sessions', de: 'Übungseinheiten' },
  'practice.sessionType': { en: 'Session type', de: 'Übungsart' },
  'practice.kind.targeted': { en: 'Targeted practice', de: 'Gezieltes Üben' },
  'practice.kind.short': { en: 'Short practice', de: 'Kurzes Training' },
  'practice.kind.assisted': { en: 'Assisted practice', de: 'Unterstütztes Training' },
  'practice.kind.elite': { en: 'Elite practice', de: 'Elite-Training' },
  'practice.kind.recovery': { en: 'Recovery practice', de: 'Aufholtraining' },
  'practice.kind.shapes': { en: 'Shape counting', de: 'Formen zählen' },
  'practice.kind.basics': { en: 'Basics math', de: 'Grundrechnen' },
  // Basics Math teaches tables, not a level, so it swaps the level selector for
  // an exercise set. The small tables are the Campaign I unlock; the big tables
  // and the squares/roots are Campaign II (see basics-math.js).
  'practice.set': { en: 'Exercise set', de: 'Übungssatz' },
  'practice.set.tables-1-10': { en: 'Small times tables 1–10', de: 'Kleines 1×1 (1–10)' },
  'practice.set.tables-1-15': { en: 'Big times tables 1–15', de: 'Großes 1×1 (1–15)' },
  'practice.set.squares-roots': { en: 'Squares and square roots', de: 'Quadratzahlen und Wurzeln' },
  'practice.setUnlock.campaign1': { en: '· full unlock', de: '· Vollversion' },
  'practice.setUnlock.campaign2': { en: '· Campaign II', de: '· Abenteuer II' },
  // The same two gates as a sentence object ("unlocks with the full unlock"),
  // where the option's leading bullet would read like a typo.
  'practice.setGate.campaign1': { en: 'the full unlock', de: 'der Vollversion' },
  'practice.setGate.campaign2': { en: 'Campaign II', de: 'Abenteuer II' },
  'practice.setHint': {
    en: 'Problems keep coming for {minutes} minutes from {set}, unscored.',
    de: '{minutes} Minuten lang Aufgaben aus {set}, ohne Punkte.',
  },
  'practice.duration': { en: 'Run length', de: 'Rundenlänge' },
  'practice.durationMinutes': { en: '{minutes} min', de: '{minutes} Min.' },
  // Which tables a mixed run asks; every chip is one times table.
  'practice.tables': { en: 'Times tables', de: 'Einmaleins-Reihen' },
  'practice.setHintTables': {
    en: 'Problems from the {tables} times tables for {minutes} minutes, unscored.',
    de: '{minutes} Minuten lang Aufgaben aus den Reihen {tables}, ohne Punkte.',
  },
  // The live run readout: problems solved so far and the clock still to go.
  'practice.basicsProgress': {
    en: 'Solved {solved} · {time}',
    de: 'Gelöst {solved} · {time}',
  },
  // The local history of finished Basics runs. Practice stays unscored, so the
  // list is a personal record, never a ranking.
  'practice.resultsHeading': { en: 'Finished runs', de: 'Beendete Runden' },
  'practice.resultLine': {
    en: '{when} · {set} · {solved} solved · {minutes} min',
    de: '{when} · {set} · {solved} gelöst · {minutes} Min.',
  },
  'practice.resultTables': { en: 'tables {tables}', de: 'Reihen {tables}' },
  'practice.resultLineStopped': {
    en: '{when} · {set} · {solved} solved · stopped after {minutes} min',
    de: '{when} · {set} · {solved} gelöst · nach {minutes} Min. beendet',
  },
  'practice.recordedAt': { en: 'Recorded {when}', de: 'Erfasst {when}' },
  'practice.timedComplete': {
    en: 'Time! {solved} problems solved in {minutes} minutes.',
    de: 'Zeit! {solved} Aufgaben in {minutes} Minuten gelöst.',
  },
  'practice.timedStopped': {
    en: 'Run ended early: {solved} problems solved.',
    de: 'Runde vorzeitig beendet: {solved} Aufgaben gelöst.',
  },
  'practice.setLockedHint': {
    en: 'Locked: included in {gate}.',
    de: 'Gesperrt: In {gate} enthalten.',
  },
  'practice.level': { en: 'Source level', de: 'Ausgangslevel' },
  // Small explanation of the selected level, built from the same authorized
  // level config the session runs on (operations, result ceiling, answer
  // choices), so it cannot drift from the curriculum.
  'practice.levelHint': {
    en: 'Level {level}: {operations}, results up to {maxResult} · {choices} answer choices',
    de: 'Level {level}: {operations}, Ergebnisse bis {maxResult} · {choices} Antworten',
  },
  'practice.levelHintShapes': {
    en: 'Shape counting: 1–10 shapes per question, four answers, no timer.',
    de: 'Formen zählen: 1–10 Formen pro Aufgabe, vier Antworten, kein Timer.',
  },
  'practice.levelHintLocked': {
    en: 'Locked level: its details appear once the level is unlocked.',
    de: 'Gesperrtes Level: Die Details erscheinen nach dem Freischalten.',
  },
  'practice.operation.add': { en: 'addition', de: 'Plus' },
  'practice.operation.subtract': { en: 'subtraction', de: 'Minus' },
  'practice.operation.multiply': { en: 'multiplication', de: 'Mal' },
  'practice.operation.divide': { en: 'division', de: 'Geteilt' },
  'practice.listSeparator': { en: ', ', de: ', ' },
  'practice.listAnd': { en: ' and ', de: ' und ' },
  'practice.badges': { en: 'Practice badges', de: 'Übungsabzeichen' },
  'practice.start': { en: 'Start practice', de: 'Training starten' },
  // The panel is a submenu of the Training tab, so it needs its own way back.
  'practice.back': { en: 'Back', de: 'Zurück' },
  'practice.unscoredNotice': {
    en: 'Practice is unscored and does not change campaign progress.',
    de: 'Training ist unbewertet und verändert den Abenteuerfortschritt nicht.',
  },
  'practice.retry': { en: 'Try this practice again', de: 'Dieses Training wiederholen' },
  'practice.resultsTitle': { en: 'Practice complete', de: 'Training abgeschlossen' },
  'practice.completed': {
    en: 'Practice complete — {correct} correct answers.',
    de: 'Training abgeschlossen – {correct} richtige Antworten.',
  },
  'practice.questionProgress': {
    en: 'Questions resolved: {resolved} / {total}',
    de: 'Aufgaben bearbeitet: {resolved} / {total}',
  },
  'practice.invalidMode': { en: 'Choose a valid practice type.', de: 'Wähle eine gültige Übungsart.' },
  'practice.noMissedProblems': {
    en: 'No missed questions from Level {level} are available yet. Play that level first.',
    de: 'Für Level {level} gibt es noch keine falsch beantworteten Aufgaben. Spiele zuerst dieses Level.',
  },
  'practice.startFailed': {
    en: 'Practice for Level {level} could not start. Check access and try again.',
    de: 'Das Training für Level {level} konnte nicht starten. Prüfe den Zugriff und versuche es erneut.',
  },
  'practice.badgesLoadFailed': {
    en: 'Practice badges could not be loaded.',
    de: 'Übungsabzeichen konnten nicht geladen werden.',
  },
  'practice.badgesSaveFailed': {
    en: 'Practice finished, but its badge could not be saved. Retry saving below.',
    de: 'Das Training ist beendet, aber das Abzeichen konnte nicht gespeichert werden. Versuche es unten erneut.',
  },
  'practice.retryBadgeSave': { en: 'Retry badge save', de: 'Abzeichen erneut speichern' },
  'practice.badge.practice-targeted': { en: 'Targeted practice', de: 'Gezieltes Üben' },
  'practice.badge.practice-shapes': { en: 'Shape practice', de: 'Formen-Training' },
  'practice.badge.practice-basics': { en: 'Basics math', de: 'Grundrechnen' },
  'practice.badge.practice-basics-tables-1-10': { en: 'Small times tables', de: 'Kleines 1×1' },
  'practice.badge.practice-basics-tables-1-15': { en: 'Big times tables', de: 'Großes 1×1' },
  'practice.badge.practice-basics-squares-roots': { en: 'Squares and roots', de: 'Quadratzahlen und Wurzeln' },
  'practice.badge.practice-addition': { en: 'Addition practice', de: 'Additionstraining' },
  'practice.badge.practice-subtraction': { en: 'Subtraction practice', de: 'Subtraktionstraining' },
  'practice.badge.practice-multiplication': { en: 'Multiplication practice', de: 'Multiplikationstraining' },
  'practice.badge.practice-division': { en: 'Division practice', de: 'Divisionstraining' },
  // What a badge asks for, shown when its greyed-out medal is tapped.
  'practice.badgeLocked': { en: 'not earned yet', de: 'noch nicht verdient' },
  'practice.badgeNeed.practice-addition': {
    en: 'Finish a short, assisted, elite or recovery session on a level with addition.',
    de: 'Schließe eine Einheit (kurz, unterstützt, Elite oder Aufholen) in einem Level mit Addition ab.',
  },
  'practice.badgeNeed.practice-subtraction': {
    en: 'Finish a short, assisted, elite or recovery session on a level with subtraction.',
    de: 'Schließe eine Einheit (kurz, unterstützt, Elite oder Aufholen) in einem Level mit Subtraktion ab.',
  },
  'practice.badgeNeed.practice-multiplication': {
    en: 'Finish a short, assisted, elite or recovery session on a level with multiplication.',
    de: 'Schließe eine Einheit (kurz, unterstützt, Elite oder Aufholen) in einem Level mit Multiplikation ab.',
  },
  'practice.badgeNeed.practice-division': {
    en: 'Finish a short, assisted, elite or recovery session on a level with division.',
    de: 'Schließe eine Einheit (kurz, unterstützt, Elite oder Aufholen) in einem Level mit Division ab.',
  },
  'practice.badgeNeed.practice-basics-tables-1-10': {
    en: 'Play Basics math with the small times tables (1–10) until the clock runs out.',
    de: 'Spiele Grundrechnen mit dem kleinen 1×1 (1–10), bis die Zeit abgelaufen ist.',
  },
  'practice.badgeNeed.practice-basics-tables-1-15': {
    en: 'Play Basics math with the big times tables (1–15) until the clock runs out.',
    de: 'Spiele Grundrechnen mit dem großen 1×1 (1–15), bis die Zeit abgelaufen ist.',
  },
  'practice.badgeNeed.practice-basics-squares-roots': {
    en: 'Play Basics math with squares and roots until the clock runs out.',
    de: 'Spiele Grundrechnen mit Quadratzahlen und Wurzeln, bis die Zeit abgelaufen ist.',
  },
  'practice.badgeNeed.practice-targeted': {
    en: 'Finish a targeted practice: replay your recent mistakes from a level.',
    de: 'Schließe ein Gezieltes Üben ab: wiederhole deine letzten Fehler aus einem Level.',
  },
  'practice.badgeNeed.practice-shapes': {
    en: 'Finish a round of shape practice (10 questions).',
    de: 'Schließe eine Runde Formen-Training ab (10 Fragen).',
  },
  'practice.intro.title': { en: 'Level {level}: a new skill', de: 'Level {level}: eine neue Fähigkeit' },
  'practice.intro.body': {
    en: 'Review the idea and a worked example before the practice begins.',
    de: 'Sieh dir die Erklärung und ein Beispiel an, bevor das Training beginnt.',
  },
  'practice.intro.example': { en: 'Worked example', de: 'Beispiel mit Rechenweg' },
  'practice.intro.continue': { en: 'Continue', de: 'Weiter' },
  'practice.intro.skip': { en: 'Skip example', de: 'Beispiel überspringen' },
  'skillIntro.subtraction.explanation': {
    en: 'Subtraction finds the difference. Start at {a} and take away {b}.',
    de: 'Bei der Subtraktion findest du den Unterschied. Starte bei {a} und ziehe {b} ab.',
  },
  'skillIntro.subtraction.workedExample': {
    en: '{a} − {b} = {answer}. Count back {b} steps from {a}.',
    de: '{a} − {b} = {answer}. Zähle von {a} {b} Schritte zurück.',
  },
  'skillIntro.multiplication.explanation': {
    en: 'Multiplication counts equal groups. {a} groups of {b} make the total.',
    de: 'Multiplikation zählt gleich große Gruppen. {a} Gruppen mit je {b} ergeben zusammen.',
  },
  'skillIntro.multiplication.workedExample': {
    en: '{a} × {b} means {a} groups of {b}: {answer}.',
    de: '{a} × {b} bedeutet {a} Gruppen mit je {b}: {answer}.',
  },
  'skillIntro.division.explanation': {
    en: 'Division shares a total into equal groups. Split {a} fairly into {b} groups.',
    de: 'Bei der Division wird eine Gesamtmenge gleich verteilt. Teile {a} gerecht in {b} Gruppen.',
  },
  'skillIntro.division.workedExample': {
    en: '{a} ÷ {b} = {answer}. Since {b} × {answer} = {a}, the division is exact.',
    de: '{a} ÷ {b} = {answer}. Weil {b} × {answer} = {a}, geht die Division ohne Rest auf.',
  },
  'audio.settings': { en: 'Audio settings', de: 'Toneinstellungen' },
  'practice.unscoredDescription': {
    en: 'All training is unscored and does not advance the campaign or unlock levels.',
    de: 'Training ist immer ohne Punkte und schaltet weder Kampagnenfortschritt noch Level frei.',
  },
  'practice.description.targeted': {
    en: 'Revisit up to five recent mistakes from the selected level, without a timer. Play that level first to collect mistakes.',
    de: 'Wiederhole bis zu fünf kürzlich falsch gelöste Aufgaben aus dem gewählten Level, ohne Zeitlimit. Spiele das Level zuerst, um Fehler zu sammeln.',
  },
  'practice.description.short': {
    en: 'A timed session of 100 encounters from the selected level.',
    de: 'Eine Runde mit 100 Gegnerbegegnungen aus dem gewählten Level, mit Zeitlimit.',
  },
  'practice.description.assisted': {
    en: '100 encounters from the selected level, without a timer. Take as much time as you need.',
    de: '100 Gegnerbegegnungen aus dem gewählten Level, ohne Zeitlimit. Nimm dir so viel Zeit, wie du brauchst.',
  },
  'practice.description.elite': {
    en: '100 encounters against enemies with at least three hearts. Each new question restarts the timer.',
    de: '100 Begegnungen mit Gegnern, die mindestens drei Herzen haben. Jede neue Frage startet den Timer neu.',
  },
  'practice.description.recovery': {
    en: '100 encounters. Five distinct correct answers restore one missing heart, up to twice per session.',
    de: '100 Gegnerbegegnungen. Fünf verschiedene richtige Antworten geben ein fehlendes Herz zurück, höchstens zweimal pro Runde.',
  },
  'practice.description.basics': {
    en: 'A timed drill from one exercise set: the small times tables (1–10), the big times tables (1–15), or squares and square roots. Problems keep coming until the run clock is up.',
    de: 'Ein Zeittraining aus einem Übungssatz: kleines 1×1 (1–10), großes 1×1 (1–15) oder Quadratzahlen und Wurzeln. Die Aufgaben laufen, bis die Rundenzeit um ist.',
  },
  'practice.description.shapes': {
    en: 'Count the shapes in ten questions. The Shapes button on the Play screen instead starts an endless session.',
    de: 'Zähle die Formen in zehn Fragen. Die Formen-Taste auf der Spielen-Seite startet dagegen eine endlose Runde.',
  },
  'audio.musicVolume': { en: 'Music volume', de: 'Musiklautstärke' },
  'audio.musicVolumeUnavailable': {
    en: 'Music volume control is not available on this device. Use the device volume buttons.',
    de: 'Die Musiklautstärke ist auf diesem Gerät nicht einstellbar. Nutze die Lautstärketasten des Geräts.',
  },
  'audio.silentSwitchHint': { en: 'Sound is on. Still silent? Check the silent switch (silent mode) on your device.', de: 'Ton ist an. Trotzdem still? Prüfe den Stummschalter (Lautlos-Modus) am Gerät.' },
  'audio.musicVolumeReady': { en: 'Music volume control is available.', de: 'Die Musiklautstärke kann angepasst werden.' },
  'audio.effectsVolume': { en: 'Effects volume', de: 'Effektlautstärke' },
  'audio.haptics': { en: 'Vibration', de: 'Vibration' },
  'audio.preferencesSaveFailed': {
    en: 'Audio changed, but this device could not save the preference.',
    de: 'Der Ton wurde geändert, aber die Einstellung konnte auf diesem Gerät nicht gespeichert werden.',
  },
  'audio.preferencesLoadFailed': {
    en: 'Saved audio settings could not be read; current device defaults remain in use.',
    de: 'Gespeicherte Toneinstellungen konnten nicht gelesen werden; die aktuellen Gerätevorgaben bleiben aktiv.',
  },
  'nav.terms': { en: 'Terms', de: 'AGB' },
  'overlay.pause': { en: 'Pause', de: 'Pause' },
  'campaign.continueAt': { en: 'Continue at Level {level}', de: 'Weiter bei Level {level}' },
  'campaign.replay': { en: 'Replay Level {level}', de: 'Level {level} wiederholen' },
  'campaign.complete': { en: 'Campaign complete — replay your favourites', de: 'Abenteuer geschafft — spiele deine Lieblingslevel erneut' },
  'campaign.victory': { en: 'Adventure complete!', de: 'Abenteuer geschafft!' },
  'campaign.chooseLevel': { en: 'Continue or replay a cleared level:', de: 'Weiterspielen oder ein geschafftes Level wiederholen:' },
  // The campaign switch (the Players page in the app, the account profile on the web) names
  // the campaign being played and offers the other one. Campaign II needs no Campaign I.
  'campaign.switch.eyebrow1': { en: 'Campaign I', de: 'Abenteuer I' },
  'campaign.switch.eyebrow2': { en: 'Campaign II', de: 'Abenteuer II' },
  'campaign.switch.title1': { en: 'Arithmetic', de: 'Rechnen' },
  'campaign.switch.title2': { en: 'Genius', de: 'Genie' },
  'angle.class.acute': { en: 'Acute', de: 'Spitz' },
  'angle.class.right': { en: 'Right', de: 'Recht' },
  'angle.class.obtuse': { en: 'Obtuse', de: 'Stumpf' },
  'angle.class.straight': { en: 'Straight', de: 'Gestreckt' },
  'angle.class.reflex': { en: 'Reflex', de: 'Überstumpf' },
  'trig.side.opposite': { en: 'Opposite', de: 'Gegenkathete' },
  'trig.side.adjacent': { en: 'Adjacent', de: 'Ankathete' },
  'trig.side.hypotenuse': { en: 'Hypotenuse', de: 'Hypotenuse' },
  // Campaign III question text (the fiend's speech bubble; drawn in the pixel font, so keep to its glyphs).
  'c3.q.cut': { en: 'Cut {n}', de: 'Schneide {n}' },
  'c3.q.complement': { en: 'Complement of {n}', de: 'Ergänzung von {n}' },
  'c3.q.supplement': { en: 'Supplement of {n}', de: 'Nebenwinkel von {n}' },
  'c3.q.reference': { en: 'Reference of {n}', de: 'Bezugswinkel von {n}' },
  'c3.q.quadrant': { en: 'Quadrant of {n}', de: 'Quadrant von {n}' },
  'c3.q.compare': { en: 'Which is bigger?', de: 'Was ist größer?' },
  'c3.q.name': { en: 'What kind?', de: 'Welche Art?' },
  'c3.q.side': { en: 'Gold side?', de: 'Goldene Seite?' },
  'c3.q.measure': { en: 'How wide?', de: 'Wie weit?' },
  'c3.q.baseApex': { en: 'Base angle for apex {a}°', de: 'Basiswinkel bei Spitze {a}°' },
  'c3.q.third': { en: 'Third of {a}° and {b}°', de: 'Dritter Winkel zu {a}° und {b}°' },
  'c3.q.outside': { en: 'Outside of {a}° and {b}°', de: 'Außenwinkel zu {a}° und {b}°' },
  'c3.q.ratioSides': { en: '{fn}: {want} {x}, {have} {h}', de: '{fn}: {want} {x}, {have} {h}' },
  'c3.q.ratioOf': { en: '{fn} of sides {sides}', de: '{fn} der Seiten {sides}' },
  'c3.q.solve': { en: '{want} at {a}° {have} {h}', de: '{want} bei {a}°, {have} {h}' },
  'c3.q.isValue': { en: '{fn} is {v}', de: '{fn} ist {v}' },
  'c3.q.locate': { en: '{fn} is {v} in quadrant {q}', de: '{fn} ist {v} in Quadrant {q}' },
  'c3.s.opp': { en: 'opp', de: 'Gegenk.' },
  'c3.s.adj': { en: 'adj', de: 'Ankath.' },
  'c3.s.hyp': { en: 'hyp', de: 'Hyp.' },
  'angle.pad.label': { en: 'Draw a cut of', de: 'Zeichne einen Schnitt von' },
  'angle.pad.short': { en: 'Draw a longer line', de: 'Zieh eine längere Linie' },
  'angle.pad.curved': { en: 'Keep the line straight', de: 'Halte die Linie gerade' },
  'angle.pad.negative': { en: 'Minus means turn clockwise', de: 'Minus heißt im Uhrzeigersinn drehen' },
  'c3.hint.construct.t': { en: "Drawing a cut", de: "Einen Schnitt zeichnen" },
  'c3.hint.construct.b': {
    en: "Start in the middle and draw a straight line to the angle you are asked for, measured counter-clockwise from the gold base line. 90° is a quarter turn, 180° a half turn, 270° three quarters.",
    de: "Starte in der Mitte und zieh eine gerade Linie zum gefragten Winkel, gemessen gegen den Uhrzeigersinn von der goldenen Grundlinie aus. 90° ist eine Vierteldrehung, 180° eine halbe, 270° drei Viertel.",
  },
  'c3.hint.measure.t': { en: "Reading an angle", de: "Einen Winkel ablesen" },
  'c3.hint.measure.b': {
    en: "Look at how far the second arm has turned counter-clockwise from the gold base arm. A quarter turn is 90°, a half turn 180°. Compare the arm with those two landmarks first.",
    de: "Sieh nach, wie weit sich der zweite Schenkel gegen den Uhrzeigersinn vom goldenen Grundschenkel gedreht hat. Eine Vierteldrehung sind 90°, eine halbe 180°. Vergleiche den Schenkel zuerst mit diesen beiden Marken.",
  },
  'c3.hint.name.t': { en: "Kinds of angle", de: "Winkelarten" },
  'c3.hint.name.b': {
    en: "Acute: less than 90°. Right: exactly 90°. Obtuse: between 90° and 180°. Straight: exactly 180°. Reflex: between 180° and 360°.",
    de: "Spitz: kleiner als 90°. Rechter: genau 90°. Stumpf: zwischen 90° und 180°. Gestreckt: genau 180°. Überstumpf: zwischen 180° und 360°.",
  },
  'c3.hint.complement.t': { en: "Complementary angles", de: "Ergänzungswinkel" },
  'c3.hint.complement.b': {
    en: "Two angles that make a right angle are complements: they add up to 90°. The complement of 30° is 90° − 30° = 60°. Draw the cut from the base arm.",
    de: "Zwei Winkel, die zusammen einen rechten Winkel ergeben, ergänzen sich: Sie ergeben zusammen 90°. Die Ergänzung von 30° ist 90° − 30° = 60°. Zeichne den Schnitt vom Grundschenkel aus.",
  },
  'c3.hint.supplement.t': { en: "Supplementary angles", de: "Nebenwinkel" },
  'c3.hint.supplement.b': {
    en: "Two angles that make a straight line are supplements: they add up to 180°. The supplement of 50° is 180° − 50° = 130°.",
    de: "Zwei Winkel, die zusammen eine Gerade ergeben, sind Nebenwinkel: Sie ergeben zusammen 180°. Der Nebenwinkel von 50° ist 180° − 50° = 130°.",
  },
  'c3.hint.clockwise.t': { en: "Negative angles", de: "Negative Winkel" },
  'c3.hint.clockwise.b': {
    en: "A minus sign means turning clockwise, the way a clock hand moves. −40° is a cut of 40° the other way round. Positive angles turn counter-clockwise.",
    de: "Ein Minus heißt: im Uhrzeigersinn drehen, so wie ein Uhrzeiger läuft. −40° ist ein Schnitt von 40° in die andere Richtung. Positive Winkel drehen gegen den Uhrzeigersinn.",
  },
  'c3.hint.triangle.t': { en: "Angles of a triangle", de: "Winkel im Dreieck" },
  'c3.hint.triangle.b': {
    en: "The three angles of a triangle always add up to 180°. The third angle is 180° minus the other two.",
    de: "Die drei Winkel eines Dreiecks ergeben immer zusammen 180°. Der dritte Winkel ist 180° minus die beiden anderen.",
  },
  'c3.hint.isosceles.t': { en: "Isosceles triangles", de: "Gleichschenklige Dreiecke" },
  'c3.hint.isosceles.b': {
    en: "In an isosceles triangle the two base angles are equal. Take the apex angle away from 180° and halve what is left: base angle = (180° − apex) ÷ 2.",
    de: "Im gleichschenkligen Dreieck sind die beiden Basiswinkel gleich. Zieh den Winkel an der Spitze von 180° ab und halbiere den Rest: Basiswinkel = (180° − Spitze) ÷ 2.",
  },
  'c3.hint.exterior.t': { en: "Exterior angles", de: "Außenwinkel" },
  'c3.hint.exterior.b': {
    en: "An exterior angle equals the sum of the two inner angles that are not next to it. Add those two; you do not need the third.",
    de: "Ein Außenwinkel ist so groß wie die Summe der beiden Innenwinkel, die nicht neben ihm liegen. Addiere diese beiden; den dritten brauchst du nicht.",
  },
  'c3.hint.reference.t': { en: "Reference angles", de: "Bezugswinkel" },
  'c3.hint.reference.b': {
    en: "The reference angle is the acute angle between the arm and the horizontal axis. In quadrant II it is 180° − θ, in III θ − 180°, in IV 360° − θ. Subtract whole turns (360°) first.",
    de: "Der Bezugswinkel ist der spitze Winkel zwischen dem Schenkel und der waagerechten Achse. In Quadrant II ist er 180° − θ, in III θ − 180°, in IV 360° − θ. Zieh vorher ganze Umdrehungen (360°) ab.",
  },
  'c3.hint.quadrant.t': { en: "Quadrants", de: "Quadranten" },
  'c3.hint.quadrant.b': {
    en: "Quadrants count counter-clockwise from the top right: I is 0°–90°, II 90°–180°, III 180°–270°, IV 270°–360°. An angle on an axis belongs to none. A full turn is 360° = 2π and leads back to the same place; π is a half turn.",
    de: "Quadranten zählen gegen den Uhrzeigersinn ab oben rechts: I ist 0°–90°, II 90°–180°, III 180°–270°, IV 270°–360°. Ein Winkel auf einer Achse gehört zu keinem. Eine volle Drehung ist 360° = 2π und führt an dieselbe Stelle zurück; π ist eine halbe Drehung.",
  },
  'c3.hint.circle.t': { en: "The unit circle", de: "Der Einheitskreis" },
  'c3.hint.circle.b': {
    en: "On the unit circle the point at angle θ is (cos θ, sin θ): cos is the horizontal, sin the vertical position. Find the reference angle, then give the sign by the quadrant: sin is positive in I and II, cos in I and IV, tan in I and III.",
    de: "Am Einheitskreis hat der Punkt beim Winkel θ die Koordinaten (cos θ, sin θ): cos ist die waagerechte, sin die senkrechte Lage. Finde den Bezugswinkel und bestimme das Vorzeichen nach dem Quadranten: sin ist in I und II positiv, cos in I und IV, tan in I und III.",
  },
  'c3.hint.special.t': { en: "Special values", de: "Besondere Werte" },
  'c3.hint.special.b': {
    en: "Learn the special angles: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. cos runs the other way (cos 60° = 1/2), and tan 45° = 1. Sin and cos swap when the angle is mirrored in 45°.",
    de: "Lerne die besonderen Winkel: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. cos läuft umgekehrt (cos 60° = 1/2), und tan 45° = 1. Sin und cos tauschen, wenn man den Winkel an 45° spiegelt.",
  },
  'c3.hint.inverse.t': { en: "Inverse functions", de: "Umkehrfunktionen" },
  'c3.hint.inverse.b': {
    en: "An inverse function goes from the value back to the angle: if sin x = 1/2, then x = 30°. Use the special values (30°, 45°, 60°) and draw the angle from the base arm.",
    de: "Eine Umkehrfunktion führt vom Wert zurück zum Winkel: Wenn sin x = 1/2 ist, dann ist x = 30°. Nutze die besonderen Werte (30°, 45°, 60°) und zeichne den Winkel vom Grundschenkel aus.",
  },
  'c3.hint.locate.t': { en: "Finding the angle from its value", de: "Winkel aus dem Wert finden" },
  'c3.hint.locate.b': {
    en: "Use the sign to find the quadrant: sin is positive in I and II, cos in I and IV, tan in I and III. Find the reference angle for the value, then place it in that quadrant.",
    de: "Das Vorzeichen verrät den Quadranten: sin ist in I und II positiv, cos in I und IV, tan in I und III. Finde den Bezugswinkel zum Wert und lege ihn in diesen Quadranten.",
  },
  'c3.hint.side.t': { en: "Names of the sides", de: "Namen der Seiten" },
  'c3.hint.side.b': {
    en: "Opposite is across from the angle, adjacent touches the angle, and the hypotenuse is the longest side, across from the right angle.",
    de: "Die Gegenkathete liegt dem Winkel gegenüber, die Ankathete liegt am Winkel an, und die Hypotenuse ist die längste Seite, gegenüber dem rechten Winkel.",
  },
  'c3.hint.ratio.t': { en: "Sine, cosine, tangent", de: "Sinus, Kosinus, Tangens" },
  'c3.hint.ratio.b': {
    en: "sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent. First name the sides, then divide.",
    de: "sin = Gegenkathete ÷ Hypotenuse, cos = Ankathete ÷ Hypotenuse, tan = Gegenkathete ÷ Ankathete. Benenne zuerst die Seiten, dann teile.",
  },
  'c3.hint.solve.t': { en: "Finding a side", de: "Eine Seite berechnen" },
  'c3.hint.solve.b': {
    en: "Pick the ratio that holds the side you know and the side you want. Then rearrange: for example sin = opposite ÷ hypotenuse gives opposite = sin × hypotenuse.",
    de: "Wähle das Verhältnis, in dem die bekannte und die gesuchte Seite vorkommen. Dann stelle um: Aus sin = Gegenkathete ÷ Hypotenuse wird zum Beispiel Gegenkathete = sin × Hypotenuse.",
  },
  'c3.hint.compare.t': { en: "Comparing angles", de: "Winkel vergleichen" },
  'c3.hint.compare.b': {
    en: "Put both angles in the same unit first: π = 180°, so π/2 = 90°, π/3 = 60°, π/4 = 45° and π/6 = 30°. Then compare the sizes.",
    de: "Bringe beide Winkel zuerst in dieselbe Einheit: π = 180°, also π/2 = 90°, π/3 = 60°, π/4 = 45° und π/6 = 30°. Dann vergleiche die Größen.",
  },
  'c3.hint.lead': { en: 'Let us look at this again', de: 'Schauen wir uns das noch einmal an' },
  // Trophies (apps): names, descriptions and the few strings around them. German calls them Abzeichen.
  'trophy.cluster.add': { en: "Addition", de: "Addition" },
  'trophy.cluster.sub': { en: "Subtraction", de: "Subtraktion" },
  'trophy.cluster.mul': { en: "Multiplication", de: "Multiplikation" },
  'trophy.cluster.div': { en: "Division", de: "Division" },
  'trophy.cluster.miss': { en: "Missing numbers", de: "Fehlende Zahlen" },
  'trophy.cluster.frac': { en: "Fractions", de: "Brüche" },
  'trophy.cluster.pow': { en: "Powers & roots", de: "Potenz & Wurzel" },
  'trophy.cluster.ang': { en: "Angles", de: "Winkel" },
  'trophy.cluster.trig': { en: "Trigonometry", de: "Trigonometrie" },
  'trophy.tier.bronze': { en: "Bronze", de: "Bronze" },
  'trophy.tier.silver': { en: "Silver", de: "Silber" },
  'trophy.tier.gold': { en: "Gold", de: "Gold" },
  'trophy.cap.add': { en: "Flawless Addition", de: "Fehlerfreie Addition" },
  'trophy.cap.sub': { en: "Flawless Subtraction", de: "Fehlerfreie Subtraktion" },
  'trophy.cap.mul': { en: "Flawless Multiplication", de: "Fehlerfreie Multiplikation" },
  'trophy.cap.div': { en: "Flawless Division", de: "Fehlerfreie Division" },
  'trophy.cap.miss': { en: "Number Detective", de: "Zahlendetektiv" },
  'trophy.cap.frac': { en: "Fraction Fixer", de: "Bruchprofi" },
  'trophy.cap.pow': { en: "Power Master", de: "Potenzmeister" },
  'trophy.cap.ang': { en: "Angle Artist", de: "Winkelkünstler" },
  'trophy.cap.trig': { en: "Trig Titan", de: "Trigonometrie-Titan" },
  'trophy.d.volume': { en: "Answer {n} {cluster} questions correctly on the first try.", de: "Beantworte {n} Aufgaben ({cluster}) gleich beim ersten Versuch richtig." },
  'trophy.d.capFlawless': { en: "Clear a level without a single miss and answer at least 8 {cluster} questions in it.", de: "Schließe ein Level ohne einen einzigen Fehler ab und beantworte darin mindestens 8 Aufgaben ({cluster})." },
  'trophy.d.capClear': { en: "Clear {campaign} level {n}.", de: "Schließe {campaign} Level {n} ab." },
  'trophy.campaign.1': { en: "Campaign I", de: "Abenteuer I" },
  'trophy.campaign.2': { en: "Campaign II", de: "Abenteuer II" },
  'trophy.campaign.3': { en: "Campaign III", de: "Abenteuer III" },
  'trophy.m.firstClear': { en: "First Victory", de: "Erster Sieg" },
  'trophy.m.firstClear.d': { en: "Clear your first level.", de: "Schließe dein erstes Level ab." },
  'trophy.m.fiveDown': { en: "Five Down", de: "Fünf geschafft" },
  'trophy.m.fiveDown.d': { en: "Clear 5 levels.", de: "Schließe 5 Level ab." },
  'trophy.m.tenDown': { en: "Ten Down", de: "Zehn geschafft" },
  'trophy.m.tenDown.d': { en: "Clear 10 levels.", de: "Schließe 10 Level ab." },
  'trophy.m.halfway': { en: "Halfway Hero", de: "Held der Halbzeit" },
  'trophy.m.halfway.d': { en: "Clear 30 levels.", de: "Schließe 30 Level ab." },
  'trophy.m.arithMaster': { en: "Arithmetic Master", de: "Rechenmeister" },
  'trophy.m.arithMaster.d': { en: "Clear all 60 levels of Campaign I.", de: "Schließe alle 60 Level von Abenteuer I ab." },
  'trophy.m.genius': { en: "Genius", de: "Genie" },
  'trophy.m.genius.d': { en: "Clear all 40 levels of Campaign II.", de: "Schließe alle 40 Level von Abenteuer II ab." },
  'trophy.m.angleAce': { en: "Angle Ace", de: "Winkel-Ass" },
  'trophy.m.angleAce.d': { en: "Clear all 30 levels of Campaign III.", de: "Schließe alle 30 Level von Abenteuer III ab." },
  'trophy.m.warden': { en: "Warden Breaker", de: "Wächterbezwinger" },
  'trophy.m.warden.d': { en: "Clear the boss levels 20, 30, 40, 50 and 60 of Campaign I.", de: "Schließe die Boss-Level 20, 30, 40, 50 und 60 von Abenteuer I ab." },
  'trophy.m.flawless': { en: "Flawless", de: "Makellos" },
  'trophy.m.flawless.d': { en: "Clear a level without a single miss (at least 8 questions).", de: "Schließe ein Level ohne einen einzigen Fehler ab (mindestens 8 Aufgaben)." },
  'trophy.m.tenFlawless': { en: "Ten Flawless", de: "Zehnmal makellos" },
  'trophy.m.tenFlawless.d': { en: "Clear 10 levels without a single miss.", de: "Schließe 10 Level ohne einen einzigen Fehler ab." },
  'trophy.m.fireball': { en: "Fireball", de: "Feuerball" },
  'trophy.m.fireball.d': { en: "Get 6 right answers in a row.", de: "Beantworte 6 Aufgaben nacheinander richtig." },
  'trophy.m.lightning': { en: "Lightning", de: "Blitz" },
  'trophy.m.lightning.d': { en: "Get 11 right answers in a row.", de: "Beantworte 11 Aufgaben nacheinander richtig." },
  'trophy.m.dragon': { en: "Dragon", de: "Drache" },
  'trophy.m.dragon.d': { en: "Get 21 right answers in a row.", de: "Beantworte 21 Aufgaben nacheinander richtig." },
  'trophy.m.trainingDay': { en: "Training Day", de: "Trainingstag" },
  'trophy.m.trainingDay.d': { en: "Earn your first practice badge.", de: "Verdiene dein erstes Übungsabzeichen." },
  'trophy.m.lastHeart': { en: "Last Heart", de: "Das letzte Herz" },
  'trophy.m.lastHeart.d': { en: "Clear a level with exactly one heart left.", de: "Schließe ein Level mit genau einem Herz ab." },
  'trophy.m.quickDraw': { en: "Quick Draw", de: "Schnellzieher" },
  'trophy.m.quickDraw.d': { en: "Answer 10 questions in one level with 90% or more of the time left.", de: "Beantworte in einem Level 10 Aufgaben mit mindestens 90 % der Zeit übrig." },
  'trophy.m.lessonLearned': { en: "Lesson Learned", de: "Gelernt ist gelernt" },
  'trophy.m.lessonLearned.d': { en: "Answer a question type correctly right after its explanation.", de: "Beantworte eine Aufgabenart richtig, nachdem du ihre Erklärung gelesen hast." },
  'trophy.m.comeback': { en: "Comeback", de: "Comeback" },
  'trophy.m.comeback.d': { en: "Clear a level you left unfinished before.", de: "Schließe ein Level ab, das du früher abgebrochen hattest." },
  'trophy.m.fullSet': { en: "Full Set", de: "Volles Set" },
  'trophy.m.fullSet.d': { en: "Clear a level in all three campaigns.", de: "Schließe in allen drei Abenteuern ein Level ab." },
  'trophy.new': { en: "New trophy: {names}", de: "Neues Abzeichen: {names}" },
  'trophy.more': { en: "+{n} more on your shelf", de: "+{n} weitere im Regal" },
  'trophy.found': { en: "Found on your shelf: {n} trophies", de: "Im Regal gefunden: {n} Abzeichen" },
  'trophy.foundOne': { en: "Found on your shelf: 1 trophy", de: "Im Regal gefunden: 1 Abzeichen" },
  'trophy.shelf.title': { en: "Trophies", de: "Abzeichen" },
  'trophy.shelf.close': { en: "Close", de: "Schließen" },
  'trophy.shelf.milestones': { en: "Milestones", de: "Meilensteine" },
  'trophy.shelf.surprises': { en: "Surprises", de: "Überraschungen" },
  'trophy.shelf.surprisesLeft': { en: "{n} surprises left to find", de: "Noch {n} Überraschungen zu finden" },
  'trophy.shelf.moreShelves': { en: "More shelves wait further on.", de: "Weitere Regale warten weiter vorn." },
  'trophy.shelf.count': { en: "{earned} / {total}", de: "{earned} / {total}" },
  'trophy.shelf.progress': { en: "{have} / {need} correct answers", de: "{have} / {need} richtige Antworten" },
  'trophy.shelf.earnedOn': { en: "Earned {date}", de: "Verdient am {date}" },
  'trophy.shelf.found': { en: "Found on your shelf", de: "Im Regal gefunden" },
  'trophy.shelf.hint': { en: "Tap any trophy to see what it is for, and when you earned it.", de: "Tippe auf ein Abzeichen: Du siehst, wofür es ist und wann du es bekommen hast." },
  'trophy.shelf.notYet': { en: "Not earned yet.", de: "Noch nicht erreicht." },
  'trophy.shelf.hiddenName': { en: "Surprise", de: "Überraschung" },
  'trophy.shelf.hiddenDesc': { en: "Keep playing to find it.", de: "Spiele weiter, um es zu finden." },
  'trophy.shelf.item': { en: "{name}, {state}", de: "{name}, {state}" },
  'trophy.shelf.state.earned': { en: "earned", de: "verdient" },
  'trophy.shelf.state.locked': { en: "not yet earned", de: "noch nicht verdient" },
  'trophy.title.aria': { en: 'Trophies on show', de: 'Abzeichen auf dem Titelbild' },
  'angle.pad.answer': { en: 'Right answer: {a}', de: 'Richtig: {a}' },
  'angle.pad.far': { en: 'Start in the middle', de: 'Starte in der Mitte' },
  'angle.rotate': { en: 'Turn your phone upright to draw', de: 'Dreh dein Handy aufrecht, um zu zeichnen' },
  'thanks.title': { en: "Thank you for playing!", de: "Danke fürs Spielen!" },
  'thanks.body': { en: "You have finished all {levels} levels. Every answer you gave was part of the journey. We hope you had fun.", de: "Du hast alle {levels} Level geschafft. Jede Antwort, die du gegeben hast, war Teil der Reise. Wir hoffen, es hat dir Spaß gemacht." },
  'thanks.continue': { en: "Continue", de: "Weiter" },
  'campaign.list.label': { en: 'Campaigns', de: 'Abenteuer' },
  'campaign.page.practiceNote': {
    en: 'Practice sessions always use Campaign I.',
    de: 'Übungseinheiten nutzen immer Abenteuer I.',
  },
  'campaign.switch.eyebrow3': { en: 'Campaign III', de: 'Abenteuer III' },
  'campaign.switch.title3': { en: 'Angles', de: 'Winkel' },
  'campaign.switch.toAngles': { en: 'Switch to Angles', de: 'Zu Winkel wechseln' },
  'campaign.switch.toGenius': { en: 'Switch to Genius', de: 'Zu Genie wechseln' },
  'campaign.switch.toArithmetic': { en: 'Switch to Arithmetic', de: 'Zu Rechnen wechseln' },
  'campaign.switch.try': { en: 'Try Genius: 3 levels free', de: 'Genie testen: 3 Level gratis' },
  'campaign.emblem1': { en: 'Campaign I: Arithmetic. Change it on the Players page.', de: 'Abenteuer I: Rechnen. Wechsle es auf der Spieler-Seite.' },
  'campaign.emblem1.web': { en: 'Campaign I: Arithmetic. Change it in your profile.', de: 'Abenteuer I: Rechnen. Wechsle es in deinem Profil.' },
  'campaign.emblem': { en: 'Campaign II: Genius. Change it on the Players page.', de: 'Abenteuer II: Genie. Wechsle es auf der Spieler-Seite.' },
  'campaign.emblem3': { en: 'Campaign III: Angles. Change it on the Players page.', de: 'Abenteuer III: Winkel. Wechsle es auf der Spieler-Seite.' },
  'campaign.emblem3.web': { en: 'Campaign III: Angles. Change it in your profile.', de: 'Abenteuer III: Winkel. Wechsle es in deinem Profil.' },
  'campaign.emblem.web': { en: 'Campaign II: Genius. Change it in your profile.', de: 'Abenteuer II: Genie. Wechsle es in deinem Profil.' },
  'campaign2.continueAt': { en: 'Campaign II: continue at Level {level}', de: 'Abenteuer II: weiter bei Level {level}' },
  'campaign2.complete': { en: 'Campaign II complete — replay from the start', de: 'Abenteuer II geschafft — spiele von vorn' },
  'campaign3.continueAt': { en: 'Campaign III: continue at Level {level}', de: 'Abenteuer III: weiter bei Level {level}' },
  'campaign3.complete': { en: 'Campaign III complete — replay from the start', de: 'Abenteuer III geschafft — spiele von vorn' },
  'campaign2.note.web': {
    en: 'Campaign II (fractions, powers, roots and logarithms): levels 1–3 are free. The rest is included with a subscription.',
    de: 'Abenteuer II (Brüche, Potenzen, Wurzeln und Logarithmen): Level 1–3 sind gratis. Der Rest ist im Abo enthalten.',
  },
  'campaign2.note.app': {
    en: 'Campaign II (fractions, powers, roots and logarithms): levels 1–3 are free. The rest is a separate in-app purchase, listed below next to the full unlock. It does not need the full unlock.',
    de: 'Abenteuer II (Brüche, Potenzen, Wurzeln und Logarithmen): Level 1–3 sind gratis. Der Rest ist ein separater In-App-Kauf, unten neben der Vollversion. Die Vollversion ist dafür nicht nötig.',
  },
  'campaign.startAt': { en: 'Start at level {level}', de: 'Beginne bei Level {level}' },
  'title.levelNumerals': { en: 'Starting level {level}', de: 'Startlevel {level}' },
  'profiles.navigation': { en: 'Players', de: 'Spieler' },
  'splash.play': { en: 'Play', de: 'Spielen' },
  'splash.levels': { en: 'Levels', de: 'Level' },
  'scoreHistory.title': { en: 'High score development', de: 'Highscore-Entwicklung' },
  'scoreHistory.label': { en: 'Personal progression', de: 'Persönlicher Fortschritt' },
  'profiles.create': { en: 'Add player', de: 'Spieler hinzufügen' },
  'profiles.rename': { en: 'Rename', de: 'Umbenennen' },
  'profiles.delete': { en: 'Delete player', de: 'Spieler löschen' },
  'profiles.name': { en: 'Player name', de: 'Spielername' },
  'profiles.save': { en: 'Save', de: 'Speichern' },
  'profiles.cancel': { en: 'Cancel', de: 'Abbrechen' },
  'profiles.previous': { en: 'Previous', de: 'Zurück' },
  'profiles.next': { en: 'Next', de: 'Weiter' },
  'profiles.page': { en: '{page} / {pages}', de: '{page} / {pages}' },
  'profiles.confirmDelete': {
    en: 'Delete {name} and all their progress?',
    de: '{name} und den gesamten Fortschritt löschen?',
  },
  'profiles.confirm': { en: 'Confirm deletion', de: 'Löschen bestätigen' },
  'profiles.gateQuestion': { en: 'Ask an adult: what is {question}?', de: 'Frag einen Erwachsenen: Was ist {question}?' },
  'profiles.gateAnswer': { en: 'Type the result', de: 'Ergebnis eingeben' },
  'profiles.gateWrong': { en: 'That is not right. Ask an adult to help.', de: 'Das stimmt nicht. Bitte einen Erwachsenen um Hilfe.' },
  'profiles.switchBlocked': {
    en: 'Return to the title screen before changing players.',
    de: 'Kehre zum Titel zurück, bevor du den Spieler wechselst.',
  },
  'profiles.invalidName': { en: 'Enter a valid player name.', de: 'Gib einen gültigen Spielernamen ein.' },
  'profiles.lastProfile': { en: 'Keep at least one player.', de: 'Mindestens ein Spieler muss bleiben.' },
  'profiles.storageError': {
    en: 'Player data could not be saved or loaded. Please try again.',
    de: 'Spielerdaten konnten nicht gespeichert oder geladen werden. Bitte versuche es erneut.',
  },
  'overlay.finishGame': { en: 'Finish game', de: 'Spiel abschließen' },
  'overlay.unfinishedSaveNotice': {
    en: 'This level stays unfinished: only the reached score is saved to your progress.',
    de: 'Dieses Level bleibt unfertig: Nur die erreichte Punktzahl wird in deinem Fortschritt gespeichert.',
  },
  'attempt.firstReplies': { en: 'First answers: {correct}/{total} correct', de: 'Erste Antworten: {correct}/{total} richtig' },
  'attempt.bestStreak': { en: 'Best streak: {streak}', de: 'Beste Serie: {streak}' },
  'attempt.accuracyImproved': { en: 'More accurate than your last clear at this difficulty!', de: 'Genauer als beim letzten Abschluss auf dieser Schwierigkeit!' },
  'attempt.streakImproved': { en: 'Your best streak grew by {improvement}!', de: 'Deine beste Serie ist um {improvement} gewachsen!' },
  'attempt.personalBest': { en: 'New personal score best!', de: 'Neue persönliche Bestpunktzahl!' },
  'attempt.replayGoal': { en: 'Next goal: one more correct first answer.', de: 'Nächstes Ziel: eine erste Antwort mehr richtig.' },
  'attempt.keepAccuracy': { en: 'Next goal: keep that accuracy on your next attempt.', de: 'Nächstes Ziel: auch beim nächsten Versuch so genau bleiben.' },
  'reward.fireball': { en: 'Fireball', de: 'Feuerball' },
  'reward.lightning': { en: 'Lightning', de: 'Blitz' },
  'reward.dragon': { en: 'Dragon', de: 'Drache' },
  'reward.cast': { en: '{ability}!', de: '{ability}!' },
  'reward.upcoming': { en: '{ability} in {count}', de: '{ability} in {count}' },
  'reward.upcomingChance': { en: '{ability} {chance}% in {count}', de: '{ability} {chance}% in {count}' },
  'reward.activeChance': { en: '{ability}: {chance}% per hit', de: '{ability}: {chance}% pro Treffer' },
  // The narrow app header (see header-labels.js): name plus countdown only.
  'reward.upcomingCompact': { en: '{ability} {count}', de: '{ability} {count}' },
  'reward.active': { en: '{ability}', de: '{ability}' },
  // Three-slot ability circles (wind, storm, earth) under the portrait sword row.
  'ability.barLabel': { en: 'Abilities', de: 'Fähigkeiten' },
  'ability.wind.name': { en: 'Wind', de: 'Wind' },
  'ability.wind.description': {
    en: 'Removes the active enemy from the encounter.',
    de: 'Entfernt den aktiven Gegner aus dem Kampf.',
  },
  'ability.storm.name': { en: 'Storm', de: 'Sturm' },
  'ability.storm.description': {
    en: 'Removes enemies from the level.',
    de: 'Entfernt Gegner aus dem Level.',
  },
  'ability.earth.name': { en: 'Earth', de: 'Erde' },
  'ability.earth.description': {
    en: 'Spikes slow the active fiend and the next spawns.',
    de: 'Erdstacheln verlangsamen den aktiven Feind und die nächsten Gegner.',
  },
  // Second line of each slot: the cooldown reads out in whole seconds or
  // "Ready", and the storm and earth slots spell out the bonus they earned.
  'ability.slot.ready': { en: 'Ready', de: 'Bereit' },
  'ability.storm.readout': { en: 'Removes {count}', de: 'Entfernt {count}' },
  'ability.earth.readout': {
    en: 'Slow {percent}% · ×{targets}',
    de: 'Langsam {percent}% · ×{targets}',
  },
  // One notice per level from 2 upward: the bonus type names the affected
  // ability and its value, e.g. "Bonus: Wind cooldown -6s".
  'bonus.cooldown.notice': {
    en: 'Bonus: {ability} cooldown −{value}s',
    de: 'Bonus: {ability}-Abklingzeit −{value}s',
  },
  'bonus.storm.notice': {
    en: 'Bonus: {ability} +{value} rank',
    de: 'Bonus: {ability} +{value} Rang',
  },
  'bonus.slowSpeed.notice': {
    en: 'Bonus: {ability} slows fiends by {value}',
    de: 'Bonus: {ability} verlangsamt Feinde um {value}',
  },
  'bonus.slowTargets.notice': {
    en: 'Bonus: {ability} +{value} spike target',
    de: 'Bonus: {ability} +{value} Erdstachel-Ziel',
  },
  'feedback.shapesAnswer': { en: 'There are {count} shapes.', de: 'Es sind {count} Formen.' },
  // The gameplay header's correction row: same answer, short enough to fit the
  // question column next to the help and pause buttons.
  'feedback.shapesAnswerShort': { en: '{count} shapes', de: '{count} Formen' },
  'gameplay.encounters': { en: 'Defeated {defeated}/{total}', de: 'Besiegt {defeated}/{total}' },
  'gameplay.encountersCompact': { en: 'Defeated {defeated}', de: 'Besiegt {defeated}' },
  'gameplay.healProgress': { en: 'Heal {percent}%', de: 'Heilen {percent}%' },

  // Difficulty buttons
  'difficulty.shapes.label': { en: 'Shapes', de: 'Formen' },
  'difficulty.shapes.detail': { en: 'Count the shapes · no score, no end', de: 'Formen zählen · keine Punkte, kein Ende' },
  'difficulty.easy.label': { en: 'Easy', de: 'Leicht' },
  'difficulty.easy.detail': { en: '15 seconds · 7 hearts', de: '15 Sekunden · 7 Herzen' },
  'difficulty.medium.label': { en: 'Medium', de: 'Mittel' },
  'difficulty.medium.detail': { en: '10 seconds · 5 hearts', de: '10 Sekunden · 5 Herzen' },
  'difficulty.hard.label': { en: 'Hard', de: 'Schwer' },
  'difficulty.hard.detail': { en: '5 seconds · 3 hearts', de: '5 Sekunden · 3 Herzen' },
  // Title buttons while the player is in Campaign II (Genius): same timers and hearts, clearer names.
  'difficulty.easy.labelGenius': { en: 'Genius Easy', de: 'Genie Leicht' },
  'difficulty.medium.labelGenius': { en: 'Genius Medium', de: 'Genie Mittel' },
  'difficulty.hard.labelGenius': { en: 'Genius Hard', de: 'Genie Schwer' },

  'legal.impressum': { en: 'Impressum', de: 'Impressum' },
  'legal.privacy': { en: 'Privacy', de: 'Datenschutz' },
  'legal.cancellation': { en: 'Cancellation', de: 'Kündigung' },
  'legal.withdrawal': { en: 'Withdraw contract', de: 'Vertrag widerrufen' },
  'legal.terms': { en: 'Terms', de: 'AGB' },
  'legal.termsEnglish': { en: 'Terms (English)', de: 'AGB (Englisch)' },
  'legal.privacyEn': { en: 'Privacy (EN)', de: 'Datenschutz (EN)' },

  // Top bar
  'topbar.login': { en: 'Login', de: 'Anmelden' },
  'topbar.logout': { en: 'Logout', de: 'Abmelden' },
  'topbar.muteAriaLabel': { en: 'Mute sound', de: 'Ton stummschalten' },
  'topbar.unmuteAriaLabel': { en: 'Unmute sound', de: 'Ton einschalten' },
  'lang.toggleAriaLabel': { en: 'Switch to German', de: 'Auf Englisch umschalten' },
  'lang.toggleLabel': { en: 'DE', de: 'EN' },

  // Cookie banner
  'cookie.notice': { en: 'This site uses a security widget that requires your consent.', de: 'Diese Seite verwendet ein Sicherheits-Widget, das deine Zustimmung erfordert.' },
  'cookie.privacyLink': { en: 'Privacy Policy', de: 'Datenschutzerklärung' },
  'cookie.accept': { en: 'Accept', de: 'Akzeptieren' },
  'cookie.decline': { en: 'Decline', de: 'Ablehnen' },
  'cookie.turnstileBlocked': {
    en: 'This feature requires the security check script. Please accept cookies in the banner to continue.',
    de: 'Diese Funktion benötigt das Sicherheits-Skript. Bitte akzeptiere die Cookies im Banner, um fortzufahren.',
  },
  'cookie.settingsLink': { en: 'Cookie settings', de: 'Cookie-Einstellungen' },

  // Auth modal — login
  'auth.tabLogin': { en: 'Login', de: 'Anmelden' },
  'auth.tabRegister': { en: 'Register', de: 'Registrieren' },
  'auth.usernamePlaceholder': { en: 'Username', de: 'Benutzername' },
  'auth.passwordPlaceholder': { en: 'Password', de: 'Passwort' },
  'auth.loginSubmit': { en: 'Login', de: 'Anmelden' },
  'auth.forgotPassword': { en: 'Forgot password?', de: 'Passwort vergessen?' },
  'auth.resendEmailPlaceholder': { en: 'Your email', de: 'Deine E-Mail-Adresse' },
  'auth.resendVerification': { en: 'Resend verification email', de: 'Bestätigungs-E-Mail erneut senden' },
  'auth.verifyBeforeLogin': {
    en: 'Please verify your email before logging in.',
    de: 'Bitte bestätige deine E-Mail-Adresse, bevor du dich anmeldest.',
  },
  'auth.enterEmailToResend': {
    en: 'Enter your email to resend the verification link.',
    de: 'Gib deine E-Mail-Adresse ein, um den Bestätigungslink erneut zu senden.',
  },
  'auth.verificationResent': {
    en: 'Verification email sent. Please check your inbox.',
    de: 'Bestätigungs-E-Mail gesendet. Bitte prüfe dein Postfach.',
  },

  // Auth modal — register
  'auth.regUsernamePlaceholder': { en: 'Username (3-20 chars)', de: 'Benutzername (3–20 Zeichen)' },
  'auth.emailPlaceholder': { en: 'Email', de: 'E-Mail-Adresse' },
  'auth.regPasswordPlaceholder': { en: 'Password (8+ chars)', de: 'Passwort (mind. 8 Zeichen)' },
  'auth.firstGradeYearPlaceholder': { en: 'First grade year (optional)', de: 'Einschulungsjahr (optional)' },
  'auth.consentAdultOrGuardian': {
    en: "I confirm I am at least 18 years old. If this account will be used by a child, I confirm I am that child's parent/legal guardian and consent to their use of this service.",
    de: 'Ich bestätige, dass ich mindestens 18 Jahre alt bin. Falls dieses Konto von einem Kind genutzt wird, bestätige ich, dass ich der Elternteil/Erziehungsberechtigte dieses Kindes bin und der Nutzung dieses Dienstes zustimme.',
  },
  'auth.registerSubmit': { en: 'Register', de: 'Registrieren' },
  'auth.mustConfirmTerms': {
    en: 'You must confirm the terms and age requirements to register.',
    de: 'Du musst die Bedingungen und Altersanforderungen bestätigen, um dich zu registrieren.',
  },
  'auth.registrationSuccessful': {
    en: 'Registration successful! Check your email to verify your account before logging in.',
    de: 'Registrierung erfolgreich! Prüfe deine E-Mails, um dein Konto zu bestätigen, bevor du dich anmeldest.',
  },

  // Auth modal — forgot/reset password
  'auth.forgotEmailPlaceholder': { en: 'Your email', de: 'Deine E-Mail-Adresse' },
  'auth.sendResetLink': { en: 'Send reset link', de: 'Link zum Zurücksetzen senden' },
  'auth.backToLogin': { en: 'Back to login', de: 'Zurück zum Login' },
  'auth.resetLinkSent': {
    en: 'If that email is registered, a reset link has been sent.',
    de: 'Falls diese E-Mail-Adresse registriert ist, wurde ein Link zum Zurücksetzen gesendet.',
  },
  'auth.newPasswordPlaceholder': { en: 'New password (8+ chars)', de: 'Neues Passwort (mind. 8 Zeichen)' },
  'auth.confirmNewPasswordPlaceholder': { en: 'Confirm new password', de: 'Neues Passwort bestätigen' },
  'auth.resetPasswordSubmit': { en: 'Reset Password', de: 'Passwort zurücksetzen' },
  'auth.passwordsDoNotMatch': { en: 'Passwords do not match.', de: 'Die Passwörter stimmen nicht überein.' },
  'auth.missingOrExpiredResetLink': {
    en: 'Missing or expired reset link.',
    de: 'Fehlender oder abgelaufener Link zum Zurücksetzen.',
  },
  'auth.passwordResetDone': { en: 'Password reset! You can now log in.', de: 'Passwort zurückgesetzt! Du kannst dich jetzt anmelden.' },
  'auth.accountDeleted': { en: 'Your account has been deleted.', de: 'Dein Konto wurde gelöscht.' },

  // Account modal
  'account.tabProfile': { en: 'Profile', de: 'Profil' },
  'account.tabPassword': { en: 'Password', de: 'Passwort' },
  'account.tabScores': { en: 'High Scores', de: 'Highscores' },
  'account.tabBilling': { en: 'Billing', de: 'Abo & Zahlung' },
  'account.tabDanger': { en: 'Delete Account', de: 'Konto löschen' },
  'account.currentEmailLabel': { en: 'Current email:', de: 'Aktuelle E-Mail-Adresse:' },
  'account.newEmailPlaceholder': { en: 'New email (optional)', de: 'Neue E-Mail-Adresse (optional)' },
  'account.currentPasswordForEmailPlaceholder': {
    en: 'Current password (required to change email)',
    de: 'Aktuelles Passwort (erforderlich für E-Mail-Änderung)',
  },
  'account.save': { en: 'Save', de: 'Speichern' },
  'account.pendingEmailNote': {
    en: 'Verification pending for {email}. Check that inbox to confirm the change.',
    de: 'Bestätigung ausstehend für {email}. Prüfe dieses Postfach, um die Änderung zu bestätigen.',
  },
  'account.loadProfileFailed': { en: 'Failed to load profile.', de: 'Profil konnte nicht geladen werden.' },
  'account.validYearRequired': { en: 'Please enter a valid year.', de: 'Bitte gib ein gültiges Jahr ein.' },
  'account.currentPasswordRequiredForEmail': {
    en: 'Enter your current password to change your email.',
    de: 'Gib dein aktuelles Passwort ein, um deine E-Mail-Adresse zu ändern.',
  },
  'account.saved': { en: 'Saved.', de: 'Gespeichert.' },
  'account.currentPasswordPlaceholder': { en: 'Current password', de: 'Aktuelles Passwort' },
  'account.newPasswordPlaceholder': { en: 'New password (8+ chars)', de: 'Neues Passwort (mind. 8 Zeichen)' },
  'account.confirmNewPasswordPlaceholder': { en: 'Confirm new password', de: 'Neues Passwort bestätigen' },
  'account.changePassword': { en: 'Change Password', de: 'Passwort ändern' },
  'account.newPasswordsDoNotMatch': { en: 'New passwords do not match.', de: 'Die neuen Passwörter stimmen nicht überein.' },
  'account.passwordChanged': { en: 'Password changed.', de: 'Passwort geändert.' },
  'auth.passwordChangedPleaseLogIn': {
    en: 'Password changed. For your security, please log in again.',
    de: 'Passwort geändert. Bitte melde dich aus Sicherheitsgründen erneut an.',
  },

  // Billing
  'billing.loading': { en: 'Loading billing status...', de: 'Abrechnungsstatus wird geladen...' },
  'billing.loadingShort': { en: 'Loading...', de: 'Wird geladen...' },
  'billing.loadFailed': { en: 'Failed to load billing status', de: 'Abrechnungsstatus konnte nicht geladen werden' },
  'billing.managePortal': { en: 'Manage Subscription', de: 'Abo verwalten' },
  'billing.openingPortal': { en: 'Opening subscription management...', de: 'Abo-Verwaltung wird geöffnet...' },
  'billing.subscribe': { en: 'Subscribe (€3/3 months)', de: 'Abonnieren (3 €/3 Monate)' },
  'billing.cancelRenewals': { en: 'Cancel future renewals', de: 'Zukünftige Verlängerungen kündigen' },
  'billing.refreshStatus': { en: 'Refresh access status', de: 'Zugriffsstatus aktualisieren' },
  'billing.retryCodeGrant': { en: 'Retry pending code grant', de: 'Ausstehende Code-Einlösung erneut versuchen' },
  'billing.redeemCodePlaceholder': { en: 'Enter code', de: 'Code eingeben' },
  'billing.redeem': { en: 'Redeem', de: 'Einlösen' },
  'billing.pleaseEnterCode': { en: 'Please enter a code.', de: 'Bitte gib einen Code ein.' },
  'billing.codeRedeemed': { en: 'Code redeemed! Access granted.', de: 'Code eingelöst! Zugriff gewährt.' },
  'billing.redeemFailed': { en: 'Failed to redeem code.', de: 'Code konnte nicht eingelöst werden.' },
  'billing.invalidPortalUrl': { en: 'Invalid portal URL. Please try again.', de: 'Ungültige Portal-URL. Bitte versuche es erneut.' },
  'billing.openPortalFailed': { en: 'Failed to open billing portal.', de: 'Abo-Verwaltung konnte nicht geöffnet werden.' },
  'billing.foundingPlayer': {
    en: 'Founding player: free access while the service operates.',
    de: 'Gründungsspieler: kostenloser Zugriff, solange der Dienst betrieben wird.',
  },
  'billing.accessUntil': { en: 'Access until {date}.', de: 'Zugriff bis {date}.' },
  'billing.prelaunch': { en: 'Paid access has not launched yet.', de: 'Der kostenpflichtige Zugriff ist noch nicht verfügbar.' },
  'billing.freeLevelsNotice': {
    en: 'Levels 1–6 are free. Later levels require a subscription or a code.',
    de: 'Level 1–6 sind kostenlos. Spätere Level benötigen ein Abo oder einen Code.',
  },
  'billing.nextPayment': { en: 'Next payment: €3 on {date}.', de: 'Nächste Zahlung: 3 € am {date}.' },
  'billing.noFurtherPaymentScheduled': {
    en: 'No further payment is currently scheduled.',
    de: 'Derzeit ist keine weitere Zahlung geplant.',
  },
  'billing.disclosure': {
    en: 'Premium subscription unlocks levels 7-60 and all hero themes. Free players can enjoy levels 1-6 anytime.',
    de: 'Das Premium-Abo schaltet die Level 7–60 und alle Heldenfarben frei. Kostenlose Spieler können Level 1–6 jederzeit spielen.',
  },
  'billing.confirmCancelRenewals': {
    en: 'Stop future renewals? Already-paid and gifted access will remain available.',
    de: 'Zukünftige Verlängerungen stoppen? Bereits bezahlter und geschenkter Zugriff bleibt erhalten.',
  },

  // Account danger zone
  'account.dangerWarning': {
    en: 'Deleting your account is permanent and cannot be undone. All your scores and profile data will be erased immediately.',
    de: 'Das Löschen deines Kontos ist endgültig und kann nicht rückgängig gemacht werden. Alle deine Highscores und Profildaten werden sofort gelöscht.',
  },
  'account.deletePasswordPlaceholder': { en: 'Current password', de: 'Aktuelles Passwort' },
  'account.deleteConfirmCheck': { en: 'I understand this cannot be undone.', de: 'Ich verstehe, dass dies nicht rückgängig gemacht werden kann.' },
  'account.deleteSubmit': { en: 'Delete my account permanently', de: 'Mein Konto endgültig löschen' },
  'account.deleteConfirmNeeded': {
    en: 'Please confirm you understand this cannot be undone.',
    de: 'Bitte bestätige, dass du verstehst, dass dies nicht rückgängig gemacht werden kann.',
  },
  'account.enterCurrentPassword': { en: 'Enter your current password.', de: 'Gib dein aktuelles Passwort ein.' },
  'account.confirmDeleteDialog': {
    en: 'This will permanently delete your account and all your scores. This cannot be undone. Continue?',
    de: 'Dadurch werden dein Konto und alle deine Highscores endgültig gelöscht. Dies kann nicht rückgängig gemacht werden. Fortfahren?',
  },

  // Auth status modal
  'auth.working': { en: 'Working...', de: 'Wird bearbeitet...' },
  'auth.verifyingEmail': { en: 'Verifying your email...', de: 'E-Mail-Adresse wird bestätigt...' },
  'auth.emailVerified': { en: 'Your email has been verified! You can now log in.', de: 'Deine E-Mail-Adresse wurde bestätigt! Du kannst dich jetzt anmelden.' },
  'auth.verificationFailed': { en: 'Verification failed: {message}', de: 'Bestätigung fehlgeschlagen: {message}' },
  'auth.confirmingEmailChange': { en: 'Confirming your new email address...', de: 'Neue E-Mail-Adresse wird bestätigt...' },
  'auth.emailChangeConfirmed': { en: 'Your new email address has been confirmed!', de: 'Deine neue E-Mail-Adresse wurde bestätigt!' },
  'auth.emailChangeConfirmFailed': { en: 'Could not confirm email change: {message}', de: 'E-Mail-Änderung konnte nicht bestätigt werden: {message}' },
  'auth.paymentConfirmPending': {
    en: 'Payment confirmation pending. Use Refresh access status after confirmation.',
    de: 'Zahlungsbestätigung ausstehend. Nutze „Zugriffsstatus aktualisieren“ nach der Bestätigung.',
  },
  'auth.paymentConfirmFailed': { en: 'Could not confirm payment: {message}', de: 'Zahlung konnte nicht bestätigt werden: {message}' },
  'auth.loginRequiredForPremium': { en: 'Please log in to play premium levels', de: 'Bitte melde dich an, um Premium-Level zu spielen' },
  'auth.subscriptionRequired': { en: 'Premium subscription required', de: 'Premium-Abo erforderlich' },
  'auth.accessDenied': { en: 'Access denied', de: 'Zugriff verweigert' },
  'auth.failedToLoadLevel': { en: 'Failed to load level {level}', de: 'Level {level} konnte nicht geladen werden' },

  // Checkout modal
  'checkout.title': { en: 'Subscribe to Arithmo Slayer Premium', de: 'Arithmo Slayer Premium abonnieren' },
  'checkout.priceLine': {
    en: '€3 every 3 months (€1/month equivalent), including applicable VAT. Renews automatically. Cancel future renewals at any time; access continues until the paid period ends.',
    de: '3 € alle 3 Monate (entspricht 1 €/Monat), inkl. anfallender Mehrwertsteuer. Verlängert sich automatisch. Zukünftige Verlängerungen können jederzeit gekündigt werden; der Zugriff bleibt bis zum Ende des bezahlten Zeitraums bestehen.',
  },
  'checkout.audienceNote': {
    en: 'Subscriptions are for adult purchasers in Germany. Children may play with a parent or guardian\'s permission.',
    de: 'Abos richten sich an erwachsene Käufer in Deutschland. Kinder dürfen mit Erlaubnis eines Elternteils oder Erziehungsberechtigten spielen.',
  },
  'checkout.discontinuationNote': {
    en: 'The service may eventually be discontinued. We will inform subscribers in advance about closure and subscription handling. Statutory rights remain unaffected.',
    de: 'Der Dienst könnte irgendwann eingestellt werden. Abonnenten werden im Voraus über die Einstellung und den Umgang mit Abos informiert. Gesetzliche Rechte bleiben unberührt.',
  },
  'checkout.consentAdult': {
    en: "I confirm I am at least 18 years old. Children can play this game with a parent's account.",
    de: 'Ich bestätige, dass ich mindestens 18 Jahre alt bin. Kinder können dieses Spiel mit dem Konto eines Elternteils spielen.',
  },
  'checkout.consentTermsHtml': {
    en: 'I accept the <a href="/terms.en.html" target="_blank">terms of service</a> and <a href="/datenschutz.en.html" target="_blank">privacy policy</a>',
    de: 'Ich akzeptiere die <a href="/terms.html" target="_blank">Nutzungsbedingungen</a> und die <a href="/datenschutz.html" target="_blank">Datenschutzerklärung</a>',
  },
  // Verbatim, operator-approved digital-content declarations (Sec. 356
  // BGB) -- the German wording is authoritative and must match
  // app/legal_texts.py IMMEDIATE_ACCESS_DECLARATION/WITHDRAWAL_WAIVER_DECLARATION
  // exactly; the English text is a non-binding translation only.
  'checkout.consentImmediateAccess': {
    de: 'Ich stimme ausdrücklich zu, dass Urs Schweigert vor Ablauf der Widerrufsfrist mit der Bereitstellung der kostenpflichtigen digitalen Inhalte beginnt.',
    en: 'I expressly agree that Urs Schweigert begins providing the paid digital content before the withdrawal period has expired. (Non-binding translation; the German wording is authoritative.)',
  },
  'checkout.consentWithdrawalWaiver': {
    de: 'Mir ist bekannt, dass ich durch meine Zustimmung mit Beginn der Bereitstellung mein Widerrufsrecht verliere.',
    en: 'I am aware that by giving this consent, I lose my right of withdrawal once provision of the content begins. (Non-binding translation; the German wording is authoritative.)',
  },
  'checkout.proceed': { en: 'Proceed to Checkout', de: 'Weiter zur Kasse' },
  'checkout.confirmAdultAndTerms': {
    en: 'Please confirm you are 18+ and accept the terms.',
    de: 'Bitte bestätige, dass du 18+ bist, und akzeptiere die Bedingungen.',
  },
  'checkout.confirmDigitalContentDeclarations': {
    en: 'Please confirm both digital-content declarations above.',
    de: 'Bitte bestätige beide Erklärungen zu den digitalen Inhalten oben.',
  },
  'checkout.invalidUrl': { en: 'Invalid checkout URL. Please try again.', de: 'Ungültige Checkout-URL. Bitte versuche es erneut.' },
  'checkout.failed': { en: 'Checkout failed.', de: 'Checkout fehlgeschlagen.' },

  // Gameplay overlays
  'overlay.levelClearTitle': { en: 'Level {level} Clear!', de: 'Level {level} geschafft!' },
  'overlay.scoreLine': { en: 'Score: {score}', de: 'Punkte: {score}' },
  'overlay.nextSceneTitle': { en: 'Next: Level {level}', de: 'Weiter: Level {level}' },
  'overlay.nextSceneAlt': { en: 'Preview of level {level}', de: 'Vorschau auf Level {level}' },
  'overlay.finaleTitle': { en: 'The Finale', de: 'Das Finale' },
  'overlay.nextLevel': { en: 'Next Level', de: 'Nächstes Level' },
  'overlay.replayLevel': { en: 'Play Same Level Again', de: 'Level erneut spielen' },
  'overlay.saveScoreReturnTitleHtml': { en: 'Save Score &amp; Return to Title', de: 'Punkte speichern &amp; zurück zum Titel' },
  'overlay.saveScoreFailed': { en: 'Could not save score. Please try again.', de: 'Punkte konnten nicht gespeichert werden. Bitte versuche es erneut.' },
  'overlay.gameOverTitle': { en: 'Game Over', de: 'Spiel vorbei' },
  'overlay.shapesTryAgain': { en: 'Take a breath, then try again!', de: 'Atme kurz durch und versuch es noch einmal!' },
  'overlay.retryLevel': { en: 'Try This Level Again', de: 'Level erneut versuchen' },
  'overlay.returnTitle': { en: 'Return to Title', de: 'Zurück zum Titel' },
  'overlay.pausedTitle': { en: 'Paused', de: 'Pausiert' },
  'overlay.resume': { en: 'Resume', de: 'Weiterspielen' },
  'overlay.backToGame': { en: 'Back to game', de: 'Zurück zum Spiel' },
  'overlay.quitScorePrompt': { en: 'Save your score before leaving?', de: 'Punkte vor dem Verlassen speichern?' },
  'overlay.discardScore': { en: 'Discard Score & Return to Title', de: 'Punkte verwerfen & zurück zum Titel' },
  'overlay.backToPause': { en: 'Back', de: 'Zurück' },
  'overlay.guestScoreNotice': { en: 'Only signed-in players can save scores.', de: 'Nur angemeldete Spieler können Punkte speichern.' },
  'overlay.shapesScoreNotice': { en: 'Shapes practice does not record scores.', de: 'Beim Formen-Training werden keine Punkte gespeichert.' },
  'overlay.healTipTitle': { en: 'Low on Hearts!', de: 'Wenig Herzen!' },
  'overlay.healTipBodyHtml': {
    en: 'On multiple-choice levels, hold your finger on the <strong>left edge</strong> of the screen while you play to slowly heal your hearts — no tapping required! It only works while you solve problems in your head, so try not to count on your fingers.',
    de: 'Halte in Multiple-Choice-Leveln deinen Finger auf den <strong>linken Rand</strong> des Bildschirms, während du spielst, um langsam deine Herzen zu heilen – ohne zu tippen! Das funktioniert nur, solange du die Aufgaben im Kopf löst, also versuche, nicht an den Fingern zu zählen.',
  },
  'overlay.healTipBody': {
    en: 'Hold the left quarter of the playfield for nine seconds to restore one heart. Keep holding while choosing answers with another finger. Getting hurt interrupts healing.',
    de: 'Halte das linke Viertel des Spielfelds neun Sekunden lang, um ein Herz zu heilen. Halte weiter, während du mit einem anderen Finger antwortest. Verletzungen unterbrechen das Heilen.',
  },
  'overlay.healTipConfirm': { en: 'Got it!', de: 'Verstanden!' },

  // Gameplay input
  'input.answerPlaceholder': { en: '...', de: '...' },
  'input.strike': { en: 'Strike!', de: 'Angriff!' },

  // Footer
  'footer.cancellation': { en: 'Cancellation', de: 'Kündigung' },
  'footer.withdrawal': { en: 'Withdraw contract', de: 'Vertrag widerrufen' },
  'footer.terms': { en: 'Terms', de: 'AGB' },
  'footer.privacyEn': { en: 'Privacy (EN)', de: 'Datenschutz (EN)' },
  'errors.unknownServerError': {
    en: 'Something went wrong. Please try again.',
    de: 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',
  },

  // HUD (canvas-drawn, not DOM)
  'hud.shapes': { en: 'Shapes', de: 'Formen' },
  'hud.level': { en: 'Level {level}', de: 'Level {level}' },

  // Wardens (act bosses)
  'boss.title': { en: 'Wardens', de: 'Wächter' },
  'boss.intro': {
    en: 'One Warden guards each act. Break its seal to open the next act.',
    de: 'Ein Wächter bewacht jeden Akt. Brich sein Siegel, um den nächsten Akt zu öffnen.',
  },
  'boss.actLabel': { en: 'Act {act}', de: 'Akt {act}' },
  'boss.finalLabel': { en: 'The Empty Throne', de: 'Der leere Thron' },
  'boss.locked': {
    en: 'Clear all ten levels of this act first',
    de: 'Schaffe zuerst alle zehn Level dieses Akts',
  },
  'boss.lockedFinal': {
    en: 'Clear all sixty levels and every Warden first',
    de: 'Schaffe zuerst alle sechzig Level und jeden Wächter',
  },
  'boss.opening': { en: 'The ward is opening…', de: 'Das Siegel öffnet sich…' },
  'boss.loadError': {
    en: 'This Warden could not be opened. Try again later.',
    de: 'Dieser Wächter konnte nicht geöffnet werden. Versuche es später erneut.',
  },
  'boss.phaseLabel': { en: 'Phase {index} of {total} · {name}', de: 'Phase {index} von {total} · {name}' },
  'boss.clock': { en: 'Ward Clock', de: 'Siegeluhr' },
  'boss.leave': { en: 'Leave', de: 'Verlassen' },
  'boss.done': { en: 'Done', de: 'Fertig' },
  'boss.fightAgain': { en: 'Fight again', de: 'Nochmal kämpfen' },
  'boss.retryPhase': { en: 'Retry this phase', de: 'Diese Phase wiederholen' },
  'boss.phaseClear': { en: '{name} broken!', de: '{name} gebrochen!' },
  'boss.defeated': {
    en: 'The Warden holds. Its phase will start again.',
    de: 'Der Wächter hält. Seine Phase beginnt von vorn.',
  },
  'boss.ruleHidden': { en: 'Remember the rule…', de: 'Erinnere dich an die Regel…' },
  'boss.rule.ascending': {
    en: 'Strike them from smallest to largest.',
    de: 'Triff sie von der kleinsten zur größten Zahl.',
  },
  'boss.rule.descending': {
    en: 'Strike them from largest to smallest.',
    de: 'Triff sie von der größten zur kleinsten Zahl.',
  },
  'boss.rule.pairSum': {
    en: 'Strike the two orbs that make {target}.',
    de: 'Triff die zwei Kugeln, die zusammen {target} ergeben.',
  },
  'boss.rule.factorChain': {
    en: 'Strike them so each one is {factor} times the one before.',
    de: 'Triff sie so, dass jede {factor}-mal so groß ist wie die davor.',
  },
  'boss.rule.oddOneOut': {
    en: 'Strike the one orb that is not a multiple of {factor}.',
    de: 'Triff die eine Kugel, die kein Vielfaches von {factor} ist.',
  },
  'boss.rule.equalShare': {
    en: 'Strike the one orb that splits {pile} evenly.',
    de: 'Triff die eine Kugel, die {pile} ohne Rest teilt.',
  },
  'boss.rule.composeTarget': {
    en: 'Strike the two parts, then the whole they make.',
    de: 'Triff die zwei Teile und dann das Ganze, das sie ergeben.',
  },
  'boss.hint.restate': {
    en: 'Look at the rule again and try once more.',
    de: 'Lies die Regel noch einmal und versuche es erneut.',
  },
  'boss.hint.reveal': {
    en: 'The glowing orb comes next.',
    de: 'Die leuchtende Kugel kommt als Nächstes.',
  },
  'boss.hint.repeat': { en: 'That one is already struck.', de: 'Die ist schon getroffen.' },
  'boss.resultWon': { en: 'The {name} is unsealed!', de: 'Der {name} ist entriegelt!' },
  'boss.resultFinal': { en: 'The Hollow Crown is broken!', de: 'Die hohle Krone ist zerbrochen!' },
  'boss.resultBody': {
    en: 'Score {score} · {solved} right, {misses} missed · {accuracy}% clean',
    de: 'Punkte {score} · {solved} richtig, {misses} daneben · {accuracy}% sauber',
  },
  'boss.dawn.name': { en: 'Warden of Dawn', de: 'Wächter der Dämmerung' },
  'boss.dawn.hinges': { en: 'Rusty Hinges', de: 'Rostige Angeln' },
  'boss.dawn.sunrise': { en: 'Sunrise Order', de: 'Ordnung der Sonne' },
  'boss.dawn.keyhole': { en: 'The Keyhole', de: 'Das Schlüsselloch' },
  'boss.harvest.name': { en: 'Warden of the Harvest', de: 'Wächter der Ernte' },
  'boss.harvest.field': { en: 'Golden Field', de: 'Goldenes Feld' },
  'boss.harvest.scale': { en: 'The Tilting Scale', de: 'Die kippende Waage' },
  'boss.harvest.tithe': { en: 'The Tithe', de: 'Der Zehnt' },
  'boss.memory.name': { en: 'Warden of Memory', de: 'Wächter der Erinnerung' },
  'boss.memory.echo': { en: 'Echoes', de: 'Echos' },
  'boss.memory.runes': { en: 'Rune Stones', de: 'Runensteine' },
  'boss.memory.forgetful': { en: 'The Forgetting', de: 'Das Vergessen' },
  'boss.keep.name': { en: 'Warden of the Keep', de: 'Wächter der Burg' },
  'boss.keep.oath': { en: 'The Oath', de: 'Der Schwur' },
  'boss.keep.shares': { en: 'Equal Shares', de: 'Gleiche Anteile' },
  'boss.keep.ledger': { en: 'The Ledger', de: 'Das Buch' },
  'boss.market.name': { en: 'Warden of the Market', de: 'Wächter des Marktes' },
  'boss.market.stalls': { en: 'Lantern Stalls', de: 'Laternengassen' },
  'boss.market.change': { en: 'Making Change', de: 'Wechselgeld' },
  'boss.market.price': { en: 'The Price', de: 'Der Preis' },
  'boss.throne.name': { en: 'Warden of the Throne', de: 'Wächter des Throns' },
  'boss.throne.crown': { en: 'The Crown', de: 'Die Krone' },
  'boss.throne.lock': { en: 'The Sixfold Lock', de: 'Das sechsfache Schloss' },
  'boss.throne.silence': { en: 'Silence', de: 'Stille' },
  'boss.hollowKing.name': { en: 'The Hollow King', de: 'Der hohle König' },
  'boss.hollowKing.recollection': { en: 'Recollection', de: 'Rückblick' },
  'boss.hollowKing.silence': { en: 'Silence', de: 'Stille' },
  'boss.hollowKing.unmaking': { en: 'The Unmaking', de: 'Das Entmachen' },
  'boss.hollowKing.mastery': { en: 'The Last Lesson', de: 'Die letzte Lektion' },

  // Hero picker, identity portrait and web account picker. Locked heroes use
  // neutral wording: no price, no urgency. Pack sheet strings live in its module.
  'heroes.name.adventurer': { en: 'Ari', de: 'Ari' },
  'heroes.name.wood': { en: 'Wood', de: 'Wood' },
  'heroes.name.flint': { en: 'Flint', de: 'Flint' },
  'heroes.name.carl': { en: 'Carl', de: 'Carl' },
  'heroes.name.ori': { en: 'Ori', de: 'Ori' },
  'heroes.name.quirl': { en: 'Quirl', de: 'Quirl' },
  'heroes.title': { en: 'Choose your hero', de: 'Wähle deinen Helden' },
  'heroes.change': { en: 'Change hero', de: 'Helden ändern' },
  'heroes.selected': { en: 'Selected', de: 'Ausgewählt' },
  'heroes.locked': { en: 'Locked', de: 'Gesperrt' },
  'heroes.portraitAlt': { en: 'Portrait of {name}', de: 'Porträt von {name}' },
  'heroes.placeholderAlt': { en: 'Hero portrait placeholder', de: 'Platzhalter für das Heldenporträt' },
  'heroes.blockedWhilePlaying': { en: 'Heroes can be changed between games.', de: 'Helden lassen sich zwischen den Spielen wechseln.' },
  'heroes.saved': { en: 'Hero saved.', de: 'Held gespeichert.' },
  'heroes.saveFailed': { en: 'Could not save the hero. Please try again.', de: 'Der Held konnte nicht gespeichert werden. Bitte versuche es erneut.' },
  'heroes.close': { en: 'Close', de: 'Schließen' },
  'heroes.confirm': { en: 'Change hero', de: 'Held wechseln' },
  'heroes.cancel': { en: 'Cancel', de: 'Abbrechen' },
  'heroes.webLocked': { en: 'Available with a Premium subscription.', de: 'Mit einem Premium-Abo verfügbar.' },
};

// --- Known server/error identifiers --------------------------------------
// Backend responses mix machine identifiers (snake_case, e.g.
// "email_not_verified") with plain English sentences. We only translate
// messages we recognize exactly; anything else (arbitrary user/server
// content) is shown as-is so we never mistranslate or mangle content we
// don't control.
const SERVER_MESSAGES = {
  // auth.py identifiers
  captcha_verification_failed: { en: 'Security check failed. Please try again.', de: 'Sicherheitsüberprüfung fehlgeschlagen. Bitte versuche es erneut.' },
  email_not_verified: { en: 'Please verify your email before logging in.', de: 'Bitte bestätige deine E-Mail-Adresse, bevor du dich anmeldest.' },
  invalid_or_expired_token: { en: 'This link is invalid or has expired.', de: 'Dieser Link ist ungültig oder abgelaufen.' },
  'Invalid request': { en: 'Invalid request.', de: 'Ungültige Anfrage.' },
  'Invalid input': { en: 'Invalid input.', de: 'Ungültige Eingabe.' },
  'Invalid credentials': { en: 'Invalid credentials.', de: 'Ungültige Zugangsdaten.' },
  'Invalid current password': { en: 'Invalid current password.', de: 'Falsches aktuelles Passwort.' },
  'Username must be 3-20 alphanumeric characters': {
    en: 'Username must be 3-20 alphanumeric characters.',
    de: 'Der Benutzername muss 3–20 alphanumerische Zeichen enthalten.',
  },
  'Valid email required': { en: 'A valid email address is required.', de: 'Eine gültige E-Mail-Adresse ist erforderlich.' },
  'Password must be 8-128 characters': { en: 'Password must be 8-128 characters.', de: 'Das Passwort muss 8–128 Zeichen lang sein.' },
  'Username or email already taken': { en: 'Username or email already taken.', de: 'Benutzername oder E-Mail-Adresse bereits vergeben.' },
  'Email address already in use': { en: 'Email address already in use.', de: 'E-Mail-Adresse wird bereits verwendet.' },
  'New email must be different from current email': {
    en: 'New email must be different from current email.',
    de: 'Die neue E-Mail-Adresse muss sich von der aktuellen unterscheiden.',
  },
  'No refresh token': { en: 'Not logged in.', de: 'Nicht angemeldet.' },
  'Refresh token expired or invalid': { en: 'Your session has expired. Please log in again.', de: 'Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.' },

  // Fallback messages thrown by api.js when the server gives no error detail
  'Registration failed': { en: 'Registration failed.', de: 'Registrierung fehlgeschlagen.' },
  'Login failed': { en: 'Login failed.', de: 'Anmeldung fehlgeschlagen.' },
  'Session changed during login. Please try again.': {
    en: 'Session changed during login. Please try again.',
    de: 'Die Sitzung hat sich während der Anmeldung geändert. Bitte versuche es erneut.',
  },
  'Failed to resend verification email': { en: 'Failed to resend verification email.', de: 'Bestätigungs-E-Mail konnte nicht erneut gesendet werden.' },
  'Verification failed': { en: 'Verification failed.', de: 'Bestätigung fehlgeschlagen.' },
  'Failed to send reset email': { en: 'Failed to send reset email.', de: 'E-Mail zum Zurücksetzen konnte nicht gesendet werden.' },
  'Password reset failed': { en: 'Password reset failed.', de: 'Passwort-Zurücksetzung fehlgeschlagen.' },
  'Could not confirm email change': { en: 'Could not confirm email change.', de: 'E-Mail-Änderung konnte nicht bestätigt werden.' },
  'Failed to change password': { en: 'Failed to change password.', de: 'Passwort konnte nicht geändert werden.' },
  'Failed to update email': { en: 'Failed to update email.', de: 'E-Mail-Adresse konnte nicht aktualisiert werden.' },
  'Failed to delete account': { en: 'Failed to delete account.', de: 'Konto konnte nicht gelöscht werden.' },
  'Failed to fetch level': { en: 'Failed to fetch level.', de: 'Level konnte nicht geladen werden.' },
  'Failed to fetch level config': { en: 'Failed to fetch level.', de: 'Level konnte nicht geladen werden.' },
  'Failed to fetch billing status': { en: 'Failed to fetch billing status.', de: 'Abrechnungsstatus konnte nicht geladen werden.' },
  'Checkout failed': { en: 'Checkout failed.', de: 'Checkout fehlgeschlagen.' },
  'Failed to open billing portal': { en: 'Failed to open billing portal.', de: 'Abo-Verwaltung konnte nicht geöffnet werden.' },
  'Failed to redeem code': { en: 'Failed to redeem code.', de: 'Code konnte nicht eingelöst werden.' },
  'Failed to cancel subscription': { en: 'Failed to cancel subscription.', de: 'Abo konnte nicht gekündigt werden.' },

  // access-flow.js identifiers/messages
  'Authentication required': { en: 'Authentication required.', de: 'Anmeldung erforderlich.' },
  payment_required: { en: 'Payment required.', de: 'Zahlung erforderlich.' },
  'Access denied': { en: 'Access denied.', de: 'Zugriff verweigert.' },

  // app/__init__.py's JSON 429, and access-flow.js readApiJson's stand-ins for a non-JSON body
  rate_limited: {
    en: 'Too many requests from this network. Please wait a few minutes and try again.',
    de: 'Zu viele Anfragen aus diesem Netzwerk. Bitte warte ein paar Minuten und versuche es erneut.',
  },
  server_unavailable: {
    en: 'The server is not answering right now. Please try again shortly.',
    de: 'Der Server antwortet gerade nicht. Bitte versuche es gleich noch einmal.',
  },

  // billing.py identifiers
  account_not_found: { en: 'Account not found.', de: 'Konto nicht gefunden.' },
  verification_required: { en: 'Please verify your email first.', de: 'Bitte bestätige zuerst deine E-Mail-Adresse.' },
  billing_provider_unavailable: {
    en: 'Billing is temporarily unavailable. Please retry — no access grant was assumed.',
    de: 'Die Abrechnung ist vorübergehend nicht verfügbar. Bitte versuche es erneut — es wurde kein Zugriff gewährt.',
  },
  sales_unavailable: { en: 'Sales are currently unavailable.', de: 'Der Verkauf ist derzeit nicht verfügbar.' },
  subscription_not_needed: { en: 'A subscription is not needed right now.', de: 'Ein Abo wird derzeit nicht benötigt.' },
  adult_and_terms_confirmation_required: {
    en: 'Please confirm you are 18+ and accept the terms.',
    de: 'Bitte bestätige, dass du 18+ bist, und akzeptiere die Bedingungen.',
  },
  invalid_declarations_language: {
    en: 'Could not determine the checkout language. Please reload the page and try again.',
    de: 'Die Checkout-Sprache konnte nicht ermittelt werden. Bitte lade die Seite neu und versuche es erneut.',
  },
  declarations_version_mismatch: {
    en: 'The checkout terms were updated. Please reload the page and try again.',
    de: 'Die Checkout-Bedingungen wurden aktualisiert. Bitte lade die Seite neu und versuche es erneut.',
  },
  digital_content_declarations_required: {
    en: 'Please confirm both digital-content declarations above.',
    de: 'Bitte bestätige beide Erklärungen zu den digitalen Inhalten oben.',
  },
  payment_confirmation_pending: {
    en: 'Payment confirmation pending. Use Refresh access status after confirmation.',
    de: 'Zahlungsbestätigung ausstehend. Nutze „Zugriffsstatus aktualisieren“ nach der Bestätigung.',
  },
  no_billing_account: { en: 'No billing account found.', de: 'Kein Abrechnungskonto gefunden.' },
  portal_unavailable: {
    en: 'Subscription management is temporarily unavailable. Please retry later.',
    de: 'Die Abo-Verwaltung ist vorübergehend nicht verfügbar. Bitte versuche es später erneut.',
  },
  code_not_needed: { en: 'A code is not needed right now.', de: 'Ein Code wird derzeit nicht benötigt.' },
  invalid_code: { en: 'Invalid code.', de: 'Ungültiger Code.' },
  invalid_webhook_signature: { en: 'The payment confirmation could not be verified.', de: 'Die Zahlungsbestätigung konnte nicht überprüft werden.' },
  billing_retry_required: { en: 'Billing is temporarily unavailable. Please retry.', de: 'Die Abrechnung ist vorübergehend nicht verfügbar. Bitte versuche es erneut.' },
  subscription_mismatch: { en: 'The subscription could not be verified for this account.', de: 'Das Abo konnte diesem Konto nicht zugeordnet werden.' },
  invalid_subscription: { en: 'The subscription could not be verified.', de: 'Das Abo konnte nicht überprüft werden.' },
  invalid_invoice: { en: 'The payment could not be verified.', de: 'Die Zahlung konnte nicht überprüft werden.' },
  account_deleted: { en: 'This account has been deleted.', de: 'Dieses Konto wurde gelöscht.' },
  billing_conflict: { en: 'Your billing information changed. Please refresh and try again.', de: 'Deine Abrechnungsdaten haben sich geändert. Bitte aktualisiere die Seite und versuche es erneut.' },
  invalid_price: { en: 'The subscription price is unavailable.', de: 'Der Abo-Preis ist nicht verfügbar.' },
  gift_period_too_short_for_checkout: { en: 'Your existing access period is too short to start checkout.', de: 'Dein bestehender Zugriffszeitraum ist zu kurz, um den Bezahlvorgang zu starten.' },
  billing_busy: {
    en: 'Resolve the pending code redemption before deleting your account.',
    de: 'Löse die ausstehende Code-Einlösung, bevor du dein Konto löschst.',
  },

  // main.py identifiers
  level_not_found: { en: 'Level not found.', de: 'Level nicht gefunden.' },
  registration_required: { en: 'Please log in to play premium levels.', de: 'Bitte melde dich an, um Premium-Level zu spielen.' },
  premium_access_required: { en: 'Premium subscription required.', de: 'Premium-Abo erforderlich.' },
  level_required: { en: 'A level is required.', de: 'Ein Level ist erforderlich.' },
  'Invalid first_grade_year filter': { en: 'Invalid year filter.', de: 'Ungültiger Jahrgangsfilter.' },

  // cancel_requests.py identifiers
  invalid_request: { en: 'Invalid request.', de: 'Ungültige Anfrage.' },
  invalid_idempotency_key: { en: 'Invalid request. Please try again.', de: 'Ungültige Anfrage. Bitte versuche es erneut.' },
  valid_contact_email_required: { en: 'A valid contact email is required.', de: 'Eine gültige Kontakt-E-Mail-Adresse ist erforderlich.' },
  invalid_account_email: { en: 'Invalid account email.', de: 'Ungültige Konto-E-Mail-Adresse.' },
  invalid_username: { en: 'Invalid username.', de: 'Ungültiger Benutzername.' },
  identifying_info_required: { en: 'Identifying information is required.', de: 'Identifizierende Angaben sind erforderlich.' },
  invalid_cancellation_type: { en: 'Invalid cancellation type.', de: 'Ungültiger Kündigungstyp.' },
  reason_too_long: { en: 'Reason is too long.', de: 'Begründung ist zu lang.' },
  idempotency_conflict: { en: 'This request was already submitted differently.', de: 'Diese Anfrage wurde bereits anders übermittelt.' },
  requested_date_must_be_future: { en: 'The requested date must be in the future.', de: 'Das gewünschte Datum muss in der Zukunft liegen.' },
  requested_date_not_allowed: { en: 'The requested date is not allowed.', de: 'Das gewünschte Datum ist nicht zulässig.' },
  requested_date_too_far: { en: 'The requested date is too far in the future.', de: 'Das gewünschte Datum liegt zu weit in der Zukunft.' },
  invalid_requested_date: { en: 'The requested date is invalid.', de: 'Das gewünschte Datum ist ungültig.' },
  stripe_reference_too_long: { en: 'The payment reference is too long.', de: 'Die Zahlungsreferenz ist zu lang.' },
  invalid_status: { en: 'This status is invalid.', de: 'Dieser Status ist ungültig.' },
  not_found: { en: 'The requested item was not found.', de: 'Der angeforderte Eintrag wurde nicht gefunden.' },
  cannot_process: { en: 'This request cannot be processed.', de: 'Diese Anfrage kann nicht bearbeitet werden.' },
  invalid_outcome: { en: 'The selected outcome is invalid.', de: 'Das ausgewählte Ergebnis ist ungültig.' },
  already_exists: { en: 'This account already exists.', de: 'Dieses Konto existiert bereits.' },
  wrong_identity: { en: 'This code belongs to a different account.', de: 'Dieser Code gehört zu einem anderen Konto.' },
  expired: { en: 'This code has expired.', de: 'Dieser Code ist abgelaufen.' },
  already_redeemed: { en: 'This code has already been redeemed.', de: 'Dieser Code wurde bereits eingelöst.' },
  invalid_months: { en: 'The access period is invalid.', de: 'Der Zugriffszeitraum ist ungültig.' },
  version_mismatch: { en: 'Your data changed. Please refresh and try again.', de: 'Deine Daten haben sich geändert. Bitte aktualisiere die Seite und versuche es erneut.' },
};

// --- Locale persistence/detection ----------------------------------------

function hasLocalStorage() {
  try {
    return typeof localStorage !== 'undefined' && localStorage !== null;
  } catch {
    return false;
  }
}

function readStoredLocale() {
  if (!hasLocalStorage()) return null;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED_LOCALES.includes(value) ? value : null;
  } catch {
    return null;
  }
}

function writeStoredLocale(locale) {
  if (!hasLocalStorage()) return;
  try {
    localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Quota exceeded or storage disabled: locale just won't persist.
  }
}

function detectBrowserLocale() {
  try {
    const nav = typeof navigator !== 'undefined' ? navigator : null;
    const langs = (nav && Array.isArray(nav.languages) && nav.languages.length)
      ? nav.languages
      : (nav && nav.language ? [nav.language] : []);
    for (const lang of langs) {
      if (typeof lang !== 'string') continue;
      const baseLanguage = lang.toLowerCase().split('-')[0];
      if (SUPPORTED_LOCALES.includes(baseLanguage)) return baseLanguage;
    }
  } catch {
    // ignore and fall through to default
  }
  return DEFAULT_LOCALE;
}

// Auth-action emails (verify/reset-password/confirm-email-change) carry a
// `?lang=` query param on their link, set server-side from the locale the
// user had selected when they *triggered* the email (see app/auth.py,
// app/main.py), so opening the emailed link reopens the page in that same
// language even if this browser's stored/detected locale differs (e.g. a
// different device, or the user toggled languages again since). This is
// deliberately a one-time, non-persisted override for this page load only
// — it never overwrites the user's own stored `ffm_locale` preference —
// so clicking an old email link can't silently and permanently flip the
// language on a shared/returning device.
function readUrlLocale() {
  try {
    if (typeof window === 'undefined' || !window.location) return null;
    const value = new URLSearchParams(window.location.search).get('lang');
    return SUPPORTED_LOCALES.includes(value) ? value : null;
  } catch {
    return null;
  }
}

/** Returns the active locale ('en' or 'de'), resolving it on first access. */
export function getLocale() {
  if (!currentLocale) {
    currentLocale = readUrlLocale() || readStoredLocale() || detectBrowserLocale();
  }
  return currentLocale;
}

/** Registers a callback invoked with the new locale whenever it changes. */
export function onLocaleChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyListeners(locale) {
  const errors = [];
  for (const listener of listeners) {
    try {
      listener(locale);
    } catch (error) {
      errors.push(error);
    }
  }
  if (errors.length > 0) {
    throw new AggregateError(errors, 'One or more locale-change listeners failed.');
  }
}

function applyDocumentLang(locale) {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.lang = locale;
  }
}

/**
 * Sets the active locale, persists it (unless `persist: false`), updates
 * `<html lang>`, re-translates the DOM (if present), and notifies
 * listeners. Does not reload the page, so gameplay state is preserved.
 */
export function setLocale(locale, { persist = true } = {}) {
  if (!SUPPORTED_LOCALES.includes(locale)) {
    throw new RangeError(`Unsupported locale: ${locale}`);
  }
  currentLocale = locale;
  if (persist) writeStoredLocale(locale);
  applyDocumentLang(locale);
  translateDom();
  notifyListeners(locale);
  return locale;
}

/** Switches between 'en' and 'de'. */
export function toggleLocale() {
  return setLocale(getLocale() === 'de' ? 'en' : 'de');
}

/** Translates `key` into the active locale, substituting `{name}` vars. */
export function t(key, vars) {
  const entry = DICTIONARY[key];
  if (!entry) return key;
  const locale = getLocale();
  let text = entry[locale] ?? entry.en ?? key;
  if (vars) {
    for (const name of Object.keys(vars)) {
      text = text.split(`{${name}}`).join(String(vars[name]));
    }
  }
  return text;
}

/**
 * Translates a known backend error identifier/sentence. Unknown content
 * (arbitrary user/server text) is returned unchanged — we never guess at
 * content we don't control.
 */
export function translateServerMessage(message) {
  if (typeof message !== 'string') return message;
  const entry = SERVER_MESSAGES[message];
  if (!entry) {
    return /^[a-z][a-z0-9_]*$/.test(message) ? t('errors.unknownServerError') : message;
  }
  const locale = getLocale();
  return entry[locale] ?? entry.en ?? message;
}

/**
 * Applies translations to every element under `root` (defaults to
 * `document`) carrying a `data-i18n*` attribute. Safe to call repeatedly
 * (e.g. after dynamically inserting markup) and a no-op outside a DOM.
 */
export function translateDom(root) {
  const scope = root || (typeof document !== 'undefined' ? document : null);
  if (!scope || typeof scope.querySelectorAll !== 'function') return;

  scope.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  scope.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  });
  scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  scope.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
  });
  scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  });
}

/** Initializes locale on page load: resolves locale, sets `<html lang>`, translates DOM. */
export function initI18n() {
  const locale = getLocale();
  applyDocumentLang(locale);
  translateDom();
  return locale;
}

// Test-only helper: resets module-level locale cache so unrelated tests
// that run in the same process don't leak locale state into one another.
export function _resetForTests() {
  currentLocale = null;
  listeners.clear();
}
