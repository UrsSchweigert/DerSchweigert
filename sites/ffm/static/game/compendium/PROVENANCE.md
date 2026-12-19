# Compendium: provenance

## `book.webp` (the book button)

- Model: `fal-ai/nano-banana-pro/edit` through the `fal.run` proxy, `aspect_ratio: 1:1`, `output_format: png`,
  `sync_mode: true`, 3 candidates in the run that was used (a first run of 3 was lost: its result host is not
  reachable from the build sandbox, so the request was repeated with inline results).
- Reference image: `static/game/intro-replay.webp` (the dragon ring the story button uses), scaled to 512 px on magenta,
  so the book matches its painted style: forest green, brass and gold trim, dark outlines.
- Prompt, in short: a closed ancient spellbook seen from the front at a slight angle, forest-green leather cover with brass
  corner guards and a gold clasp, a small embossed star on the cover, cream page edge; same art style as the reference;
  friendly for children; whole book visible and readable when small; no text, letters or numbers; flat magenta #FF00FF
  background.
- Pick: the first of three (the boldest cover emblem, the one that still reads at 44 px).
- Post-processing: magenta keyed out with a soft edge and despilled, cropped to the book, centred with 4 % padding on a
  transparent square, resized to 176x176 with Lanczos, lossless WebP (the same size as `intro-replay.webp`).
- Generated 2026-12-19.

## KaTeX

See `mobile/THIRD-PARTY-LICENSES.md` and `docs/file-map.md` ("Change or add a compendium entry").
