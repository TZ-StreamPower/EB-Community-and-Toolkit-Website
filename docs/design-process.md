# Visual design process (before hi-fi)

The visual exploration lives on a shared design canvas: **EB Community: visual design exploration** : https://claude.ai/artifact/2xtK5AhnkMEcvBqzJWv2fn (private to Tony until shared).

| Page on the canvas | What it holds |
|---|---|
| 01 Thinking & research | Design process, design brief (research principles → visual rules), meeting decisions that affect visuals, the fixed low-fi framework, scoring criteria |
| 02 Materials & assets | Moodboard analysis of the 8 references, material and texture board, palette, type, illustration layers, components |
| 03 Storyboard | Flow A and Flow B as Maya's two journeys |
| 04 Style tests | Three directions applied to the homepage, for the team to choose |

## Directions under test

- **A. Greenhouse Window**: warm paper, slate-ink outlines, arched windows and frames. Storybook and calm.
- **B. Garden Room**: flat, lush greens and light blue, simple outlines, airy and playful.
- **C. Botanical Editorial**: pale sky ground, restrained flowers at the edges, editorial serif type, lots of white space.

## Development log

- 2026-12-09: Meeting recording reviewed. Repository set up. Visual exploration started. Code build paused until a direction is chosen.
- 2026-12-09: Canvas filled: design process and brief, moodboard, material board, design assets, storyboard, and three homepage directions (A Greenhouse Window, B Garden Room, C Botanical Editorial).

### 2026-12-09 · Framework build

- Tony's feedback: keep the extracted materials-board elements as later accents; drop the A/B/C directions; no texture.
- New direction **Soft coast** from reference image 4: sand #fbf8f1 base; anchors #2a472f (deep green) and #1f3f63 (deep blue); transitions #92ab76, #e8e9c0, #77aad7, #b4d3ec as light fills and soft gradients only.
- Rule: if a visual competes with a core feature, the visual steps back. Text never sits on the light transition colours below 4.5:1.
- Built all pages on the grey low-fi structure. Image areas are labelled gradient placeholders ("Image · prototype") until real imagery is chosen.

## Iteration 3 · Zen minimal with a touch of matcha (branch `tony/zen-matcha`, 9 Dec, late)

Brief from Tony: stop working on illustrations, keep the framework, make the whole site simpler, with a hint of matcha green as the accent, more whitespace and less visual pressure, a zen feel. Icons after a thin-line icon set; line-art illustrations after a hand-drawn product-sketch layout, as placeholders until Tony draws them.

What changed (no page structure or flow logic changed):
- **Tokens** (`src/styles/tokens.css`): warm off-white page `#f9f8f4`, near-black type `#1d1d1b`, matcha accent `#93a66c` (marks) / `#5c6f3a` (text) / `#d6dcc4` (blobs) / `#e7ebdc` (selected). Primary buttons are ink, not green; matcha only marks state. Radii 2–6px, no shadows, more spacing.
- **Type**: Figtree for everything (replaces Newsreader + Atkinson Hyperlegible). Uppercase, letter-spaced nav, footer links and kickers.
- **Icons** (`Icon` in `src/components/ui.tsx`): redrawn as thin single-weight lines with flat ends; new `BlobIcon` puts a line icon on a soft matcha blob (used on the homepage).
- **Sketch placeholders** (`src/components/lineart.tsx`): 12 line drawings of everyday objects (pencil holder, teapot, hands with a cup, houses, bottles, paper bundle, plant, sketchbook, soft roll, speech bubbles, map, desk). `Placeholder` picks one from the label, or takes `art=`. All marked "Sketch placeholder".
- **Homepage**: split intro, wide sketch panel, underline search, the six entry points as numbered `[01]`–`[06]` blob-icon tiers.
- **Footer**: circular manifesto badge; side filter panels lose their grey boxes.

Checks: build passes; Flow A and Flow B click-through script passes with no console errors; Simple View hides sketches and blobs.
