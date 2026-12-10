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

## Iteration 4 · Back to v0.2 grey-blue, filled with Tony's illustrations (branch `tony/gpt-illustrations`, 9 Dec, late)

Tony found the zen version (iteration 3, `tony/zen-matcha`, PR 2) less readable, so development continues from v0.2 (grey-blue + olive).

He supplied illustrations generated with GPT. The composite sheets were split into single panels (`public/illustrations/`, see its README).
- **Scenes** fill the empty image slots: the home hero and entry tiles, community post images, Co-create cards, the Workspace concept, Toolkit library thumbnails and detail views, Resource Hub listings and Showcase.
- **Landscapes and plants** were pushed into the background, as Tony asked. Each section has a landscape behind the page top at low opacity, fading out, with one small plant at reduced opacity. Simple View hides all of them.

Slots without a fitting image keep the labelled placeholder (making-step images, some resources).
