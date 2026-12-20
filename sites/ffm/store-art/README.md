# `/store-art/` — Arithmo Slayer store graphics

The source masters for the App Store and Play Store graphics, plus the compositor
that turns them into uploadable files. Nothing in this folder is served by the
website or bundled into the Capacitor app, so it must stay out of
`sites/ffm/static/`.

**Only the masters and the compositor are checked in.** The store-sized
deliverables are generated on demand — they are large, and one of them is
reproducible from the other nine only by running the recipe below. Regenerate
before uploading.

The one deliverable that *is* committed is `app-store/icon-1024x1024.png`,
because it is also the source for the app's launcher icons:
`sites/ffm/mobile/scripts/render-icons.py` renders the Android mipmaps and the
iOS `AppIcon` from it, so the installed app and both store listings show one
artwork. See `sites/ffm/mobile/README.md`, "Launcher icons".

## Inputs

| File | Size | Note |
| --- | --- | --- |
| `source/header-master.png` | 1536×1024 | Text-free key art. Feeds every wide creative. |
| `source/icon-master.png` | 1024×1024 | Text-free icon art. Feeds both store icons. |
| `source/screenshot-gameplay.png` | 1410×3060 | Real portrait gameplay, captured from the running game. The phone mockup in every wide creative shows the top of this. |

The two icons are square, full-bleed and **not** rounded: Play and iOS both apply
their own corner mask, and a baked-in mask would show up as a double-rounded or
letterboxed tile.

`icon-master.png` and `header-master.png` carry no text and no wordmark. The
wordmark is composited on from `static/game/title-logo.webp`, so a logo change
does not mean regenerating the art.

## Regenerate

```sh
python3 sites/ffm/store-art/tools/compose.py            # every deliverable
python3 sites/ffm/store-art/tools/compose.py --preview  # + 50 % preview copies
```

The script needs Pillow. It is deterministic: same masters in, byte-comparable
art out. For each wide creative it crops the master to the target aspect at full
width, trims sky and foreground vertically, upsamples with LANCZOS plus one
unsharp pass whose strength scales with the enlargement factor, sinks the edges
into the app's forest green, draws the brass frame, and composites the phone on
the right so it exits over the bottom border.

Re-running it must leave `app-store/icon-1024x1024.png` byte-identical, because
the launcher icons are rendered from that exact file. If the icon changes, run
`python3 sites/ffm/mobile/scripts/render-icons.py --check` before committing.

## App Store Connect — "creative assets"

App Store Connect's *Customize your app's product page and how it appears in App
Store search results using creative assets* panel has two tabs, each accepting
**one** asset ("0 of 1 Header Asset", "0 of 1 Search Results Asset"). The upload
dialog lists these sizes:

| Tab | Offered sizes |
| --- | --- |
| **Header** | 5244 × 2950 (16:9) · 3840 × 1646 (2.33:1) |
| **Search Results** | 5244 × 2950 (16:9) · 3840 × 2560 (3:2) · 1920 × 1280 (3:2) |

`5244 × 2950` is the only size valid in **both** tabs, so it is the one to upload
if you want a single file for both. If no Search Results asset is added, App
Store Connect falls back to your app previews and screenshots.

The wide creatives carry no text at all. No wordmark, no tagline — the app's
identity comes from the phone on the right showing the real title screen, and the
composition puts the clash in the middle. Because there is nothing to translate,
one file per size serves every store language.

| File | Size | Format | Upload to |
| --- | --- | --- | --- |
| `app-store/header-5244x2950.png` | 5244×2950 | PNG, no alpha | **Header** tab — and also valid in **Search Results**. Primary deliverable. |
| `app-store/header-3840x1646.png` | 3840×1646 | PNG, no alpha | **Header** tab, ultrawide alternative. |
| `app-store/search-results-1920x1280.png` | 1920×1280 | PNG, no alpha | **Search Results**. Native 3:2 crop, only a 1.25× upscale, so the sharpest of the set. |
| `app-store/search-results-3840x2560.png` | 3840×2560 | PNG, no alpha | **Search Results**, high-resolution 3:2 alternative. |
| `app-store/icon-1024x1024.png` | 1024×1024 | 24-bit PNG, no alpha | App icon. **Committed** — see above. |

## Google Play Console

| File | Size | Format | Upload to |
| --- | --- | --- | --- |
| `google-play/icon-512x512.png` | 512×512 | **32-bit** PNG, alpha opaque | Store listing → App icon. Play uses it on the listing, in search results and in top charts. |
| `google-play/feature-graphic-1024x500.png` | 1024×500 | PNG, no alpha | Store listing → Feature graphic, i.e. the header banner. Same treatment: art, brass frame, phone. |

## Explainer screenshots

Three screenshots that explain the game, in German and English, at the two
landscape screenshot sizes the marketing pack (`../marketing/`) uploads:

| Card | Says |
| --- | --- |
| `01-combat` | Solve the fiend's problem; right answer: the hero strikes; wrong or too slow: lose a heart; hold the left edge to heal. |
| `02-combos` | Right answers in a row: fireball at 6, lightning at 11 (defeats any fiend), dragon at 21 (clears the level); one mistake resets the combo. |
| `03-levels` | 60 levels: + from level 1, − and missing-number questions from 10, × from 20, ÷ from 30, all four mixed from 40; numbers grow from 3 to 30; boss rounds at 20, 30, 40, 50, 60. |

| File | Size | Upload to |
| --- | --- | --- |
| `explainers/<locale>/app-store-6.1-landscape/0N-*.png` | 2556×1179 | App Store Connect → iPhone 6.1"/6.3" screenshots, next to the gameplay captures |
| `explainers/<locale>/app-store-ipad-13-landscape/0N-*.png` | 2732×2048 | App Store Connect → iPad 13" screenshots |
| `explainers/<locale>/google-play-16x9/0N-*.png` | 1920×1080 | Play Console → Phone screenshots |

Cards 04 and 05 are the compendium: two to three real captures of compendium entries, overlapping, with the
numbered points on the right. `04-compendium` has the division tricks in front, `05-compendium-graphics` the
Pythagoras squares (a picture-rich screen); upload whichever reads better. The captures
(`promo-shots/compendium-*-<locale>.png`) come from `node sites/ffm/store-art/tools/capture-compendium.mjs`.

`compose.py` renders them along with everything else; `tools/explainers.py` renders
only these (`--locale`, `--preview`). The text lives in `copy/explainers.json`, and
`sites/ffm/tests/test_store_art_explainers.py` checks each number against the game
(`combo-abilities.js`, `main.js`, `levels.js`, `app/level_data.json`). The text is set
in Courier Bold, the face the game's CSS `monospace` resolves to on Apple devices,
on the app's overlay-card panels; the gameplay frames are crops of the committed
captures in `../promo-shots/` (German HUD). The renderer raises instead of shrinking
text below a legible size, so a longer translation means shorter copy, not smaller type.

## Not a store slot

| File | Size | Format | Use |
| --- | --- | --- | --- |
| `press/header-1920x1080.png` | 1920×1080 | 24-bit PNG | **Do not upload as a store asset** — 1920×1080 is not an offered size on either platform. It is a banner for the website, social previews and press kits. |

## In-app purchase review screenshots

`review/` holds the screenshots for the App Review / Play review of the second in-app
product, Campaign II (`arithmoslayer_genius_unlock`). They are committed because they are
small JPEGs and cannot be regenerated by `compose.py`. Each is a real capture of the app
bundle (`mobile/www`, Capacitor Preferences shim, Chromium at 414×896 with a 3× scale) at
1242×2688, the 6.5" iPhone size, in English and German:

| File | Shows |
| --- | --- |
| `review/campaign2-players-{en,de}-1242x2688.jpg` | Where it is offered: the Players page of a fresh install, with the campaign switch ("Campaign I · Arithmetic · Unlock Genius") and the purchase panel listing the full unlock (Campaign I) and Campaign II side by side, each with its own buy button, and one Restore purchase for both |
| `review/campaign2-paywall-{en,de}-1242x2688.jpg` | What it unlocks: the "Unlock Campaign II" sheet that a tap on the switch opens |

The two bundles (`arithmoslayer_angles_bundle`, `arithmoslayer_angles_completion`) have their
own captures and notes, written for the App Review fields:

| File | Shows |
| --- | --- |
| `review/bundle-players-en-1242x2688.jpg` | Players page of a fresh install, ending in the "All adventures" offer above Restore purchase |
| `review/completion-players-en-1242x2688.jpg` | Same page with the full unlock owned: the "Complete your collection" offer |
| `review/bundles-review-notes-en.md` | Product IDs, names, descriptions and the review notes to paste |

The captured install is fresh: no level cleared and nothing bought. Campaign II is
independent of Campaign I, so it is offered from the first launch, with no level to beat
and no need for the full unlock. The fake store reports no price, so the buy buttons read
"Buy full unlock" and "Buy Campaign II"; on a device they show the store's localised
prices. Recapture after any change to the Players page or the paywall with
`tools/capture-review.py`.

## Provenance

Every master must be traceable to an approved generator — see
[PROVENANCE.md](./PROVENANCE.md) and `static/story/ART-BIBLE.md`, "Approved
generators (licensing)". FLUX.1 [dev] is never allowed on this paid product.

## Compendium images (portrait set, iPhone and iPad)

Method: `tools/compendium_cards.py` draws the portrait store images in the style of the "final set"
(Inter ExtraBold cream headline with a dark outline, small blue kicker, pill at top right, overlapping
framed app screens, 2x2 dark cards with blue borders on a pixelated, teal-tinted crop of
`static/game/title-art.webp`). The screens come from `tools/capture-compendium.mjs`
(`NODE_PATH=$(npm root -g) node tools/capture-compendium.mjs` -> `promo-shots/compendium-*.png`, 1170x2532).
Run `python3 tools/compendium_cards.py`; output goes to `compendium-set/`.

| Size | Slot |
| --- | --- |
| 1206 x 2622 | iPhone 6.3" portrait |
| 2048 x 2732 | iPad 13" portrait |

Two variants per language (DE, EN): `tricks` (division tricks in front of the unit circle and fractions) and
`graphics` (right triangle and Pythagoras in front). The wording is a draft for the teacher's review.
