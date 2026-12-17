# Campaign pennants: provenance

Three pennants (crimson I "Arithmetic", violet II "Genius", teal III "Angles") for the campaign switch and the
title-screen picture. They replace the young and ancient dragon pairs of the first switch. The dragon files stay because the promo page's
Campaign I and II sections still show them; the apps no longer bundle them.
They are the promo page's flags (`static/promo/art/ui/flag-*.webp`, generated with `fal-ai/nano-banana-pro`, see
`static/promo/art/PROVENANCE.md`) resized to 120 px wide with Lanczos, lossless WebP. The numerals are live text.

| File | Size | SHA-256 prefix |
| --- | --- | --- |
| `campaign-flag-1.webp` | 120x198 | `39ab2fc2eae9` |
| `campaign-flag-2.webp` | 120x185 | `7c03b5f54804` |
| `campaign-flag-3.webp` | 120x186 | `3aa0a6ebc2d7` |

Wired into the campaign switch and the title picture (`static/index.html`, `styles.css`); the apps ship all three files (`mobile/scripts/bundle-check.mjs`).

The text below describes how the retired dragon art was made; it is kept for the record.

## Generation

- Model: `fal-ai/gpt-image-1.5/edit` through `tools/fal_image.py:generate()`, `image_size: 1024x1536`,
  `quality: high`, `background: transparent`. The model returns a real alpha channel, so no chroma key or
  background-removal step was needed. It reports no seed.
- Reference image: `static/game/intro-replay.webp`, the dragon ring the campaign switch uses today, scaled to 512 px
  on magenta. It sets the style: painted emblem, forest green, brass and gold trim.
- 13 images in total: 6 in a first model comparison (gpt-image-1.5/edit, nano-banana-pro/edit, flux-pro/kontext; the
  gpt model alone matched the crescent shape and the ring's style), then 4 and 3 refinements with gpt-image-1.5.
- Picks: young from round 2, ancient from round 3. The ancient prompt was rewritten in round 3 because the round 2
  heads were too small to read at button size.

Shared prompt tail (both dragons):

> The dragon's body curls into a tall crescent shape like a left round bracket '(' : its head at the top, turned to
> the right and looking right, its neck and body arching down along the left side, and its tail curling back to the
> right at the bottom. The right side of the crescent is open and empty, because the dragon will hug the left end of a
> wide rectangular button. Whole dragon visible, nothing cropped, centred, small margin. Same art style as the
> reference image: a polished painted fantasy game emblem with crisp dark outlines, forest green scales with brass and
> gold trim, metallic gold highlights, rich shading, mobile game UI ornament. Friendly for a children's game, no
> blood, no gore. No text, no letters, no button, no frame, no ground, no shadow. Transparent background.

Young (prefix):

> A young baby dragon, small, bright and friendly: light fresh spring-green scales, pale golden belly plates, very big
> round sparkling eyes, a happy open smile, two tiny stubby brass horns, little leaf-like wings, chubby cute
> proportions, soft rounded spikes along the back.

Ancient (prefix; the round 3 prompt also adds "Head large and readable even when the picture is shown very small."
before "Whole dragon visible"):

> An ancient elder dragon, enormous, wise and majestic. Its LARGE head is the focus and fills the top third of the
> picture: a broad noble head in three-quarter view, two very long, ridged, swept-back golden horns, brow ridges, a
> long flowing beard of golden whiskers, eyes glowing bright warm amber-gold with a soft light, calm dignified knowing
> expression, mouth closed, kind not scary. Thick powerful body of dark bronze and antique gold scales with deep
> forest-green shadows, darker and older than a young dragon, a few old healed scars and chipped scales on the body
> and a notch in one horn.

## Encoding

1. Alpha below 16 set to 0. The model leaves faint alpha noise across the canvas, and without this the crop is not
   tight. RGB under fully transparent pixels is zeroed, so no hidden glow colour bleeds in when the browser scales.
2. Crop to the alpha bounding box plus 6 px, resize to 480 px high (Lanczos). That is about 3x the expected display
   height on a phone.
3. Right piece = horizontal mirror of the left piece.
4. WebP, `quality=88`, `alpha_quality=95`, `method=6`: about 72 to 74 KB each.

Edges were checked on forest green, near-black and parchment backgrounds: no halo.


# Angles drawing pad: provenance

Pixel art, to match the gold dragons that line the spell bar (`static/game/assets/ability-ornament.webp`).

| File | Size | SHA-256 prefix |
| --- | --- | --- |
| `pad-corner.webp` | 200x203, alpha, lossless | `a4cbd9db25d2` |
| `pad-scales.webp` | 176x176, lossless | `dcaedaa97569` |

The soft drop shadow under the corner dragon is baked into `pad-corner.webp` (it was a runtime CSS `drop-shadow`,
which a phone has to redraw whenever the pad repaints). `pad-scales.webp` fills the pad's disc; `pad-corner.webp` is the top-left corner dragon, mirrored by CSS into the
other three corners (`styles.css`, `#angle-pad .pad-dragon`; markup in `campaign3/angle-pad.js`). Both are drawn with
`image-rendering: pixelated`. Both ship in the apps (`mobile/scripts/bundle-check.mjs`).

## Generation

- Model: `fal-ai/nano-banana-pro/edit` (`fal-ai/gpt-image-1.5/edit`, used for the campaign dragons above, was no longer
  served), `aspect_ratio: 1:1`, 2 images per prompt, 4 images in total, one round. The images were fetched inline
  (`sync_mode: true`). Of the two corner renders, one was painted and smooth, the other pixel art like the spell
  dragons; the pixel one is used.
- Reference image: `static/game/assets/ability-ornament.webp`, scaled 4x with nearest neighbour on magenta. It sets
  the style: engraved metallic gold, fine scale detail.
- Corner prompt: a slender golden dragon with detailed scales, a small crested head and delicate whiskers curling along
  an L-shaped bracket (along the top edge and down the left edge, tail in a spiral), a small round gold jewel in the
  corner; same art style as the reference; friendly, no blood, no text, no frame, no ground, no shadow; plain flat
  magenta background (this model has no transparent background).
- Scales prompt: a square texture of overlapping dragon scales in deep forest green with a subtle gold-bronze rim and
  engraved ridge lines, darker towards the edges, no creature, calm and dark so bright lines stay readable. The first
  render was used as is, then pixelated (below).

## Encoding

1. Corner: magenta key with a hard edge (distance from `#ff00ff` above 110, eroded by one pixel, no soft alpha, as in
   pixel art); blue capped at green and red at 1.55 x green plus 10 (gold has no more blue than green), which removes
   the magenta cast; crop to the alpha box plus 4 px.
2. Pixelate: box-filter down to 200 px wide (corner) or 176 px (scales), quantise to 40 (corner) or 32 (scales)
   colours without dithering; the corner's alpha is thresholded at 50%.
3. Lossless WebP (`method=6`): 7 KB and 17 KB.

Checked on the pad's dark green: no pink halo.

## whats-new-angles.webp

A screenshot of the Angles pad (the real game, headless, 390x844, level 1) scaled to 260 px wide for the app's
"What is new" notice. No generated art; it shows the pad art above.

## whats-new-trophies.webp

A screenshot of the trophy shelf (the real game, headless, 390x844, seeded demo profile with about a fifth of the
trophies earned, a level trophy selected) cropped to the shelf card and scaled to 260 px wide for the 1.2.1
"What is new" notice. No generated art beyond the trophy emblems documented above.

## ../practice-medals/*.webp

Ten painted brass medals, one per practice badge (`practice-<id>.webp`, 96x96, RGBA, about 8 KB each), shown in the
Practice menu's badge row (`practice-badge-medals.js`).

- Model: `fal-ai/nano-banana-pro` (text to image), `aspect_ratio: 1:1`, `resolution: 1K`, 2 images per badge, one round,
  fetched inline (`sync_mode: true`). No reference image.
- Shared prompt: a single small round fantasy game medal, coin-shaped, seen straight on, polished painted fantasy emblem
  with crisp dark outlines, ornate antique brass and gold rim, rich shading and metallic highlights, a raised engraved
  symbol in the middle; mobile fantasy RPG trophy-icon style; friendly for children; no text, ribbon, frame, ground or
  shadow; plain solid pure black background. Per badge, only the symbol and a gem colour differ (target, shapes,
  equals, cross with bronze rim, cross with silver rim, square root, plus, minus, cross, division sign).
- Picks: one of the two renders per badge (the cleanest on black; some renders came back on white and were not used).
  Each pick was cropped to the disc (bounding box of the non-black pixels), cut with a circular alpha mask and scaled to
  96 px with Lanczos, WebP quality 88.
