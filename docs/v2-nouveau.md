# v2 Nouveau UI

A parallel version of the hi-fi site. It does not replace the version at the GitHub Pages root.

- **Live (parallel):** GitHub Pages `/v2/`. The root keeps the previous version.
- **Built on:** peer review round 1 (PR 23, which includes James's PRs 6–22) and the Nouveau icon set with the Mackintosh layer (PR 24).
- **Tone source:** the Midjourney round and the reference board. The mockups set the tone only. They are not a layout to copy.

## Principle: restrained, with room to breathe

Ornament sits only at edges and thresholds: page heads, dialogs and the footer. Content areas stay plain, so reading and tasks come first. The site never fills empty space for the sake of it.

## What changed (all in `src/styles/v2-nouveau.css`, loaded last)

| Element | v2 treatment |
|---|---|
| Surfaces | Warm paper (`--paper #fbfaf5`) for cards, dialogs and inputs, on the existing grey-blue page. Smaller radii (6 / 10 / 14). |
| Frames | Double hairline: an outer border plus a thin inner frame, like leaded glass. The selected card gets an olive double ring. |
| Buttons, chips, tabs | Pill shapes with an inner double ring. Primary stays olive-700. |
| Navigation and page tabs | Active item underlined with a 3px double rule. |
| Page head | Federo title with the Mackintosh rule. One section frieze (vine, three stems, Glasgow roses) sits at the right on wide screens. It is hidden where the head carries filters. |
| Status pills | A growth glyph replaces the dot: seed (concept), bud (review pending), opening (professional review), bloom (reviewed). The text still carries the meaning. |
| Notices | A left double rule instead of a full box. |
| Dialogs and drawer | Double frame, with a lily crest above the title. |
| Create a post | Numbered seals (circles with a ring). |
| Co-create progress | Hairline bars, with a square marker at the current step. |
| Side lists | A vertical hairline, with a 2×2 square marker on the active item. |
| Home | Arched image windows on the hero and the section tiles. |
| Scenery | The photo wash is lighter, and the PNG plants are removed outside Home. The frieze now marks the section. |
| Simple View | All ornament and inner rings are removed. Plain shapes, with the same functions. |

## Assets

`scripts/ornaments.py` writes the SVGs in `src/assets/ornaments/`: section friezes, the dialog crest, the 2×2 squares and the status masks. The status masks are drawn from the growth glyphs in `src/icons/glyphs.ts`. Vite inlines all of these at build time. Run `python3 scripts/ornaments.py` after you change a glyph or a colour.

## Code touched outside CSS

- `Layout.tsx`: `data-section` on `<main>`, which chooses the frieze.
- `CreatePost.tsx`: the step numbers become seals. A screen-reader label "Step n:" is kept.
- `glyphs.ts`: four growth glyphs (`seed`, `bud`, `opening`, `bloom`).
