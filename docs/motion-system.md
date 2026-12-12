# EB Motion Design System

Status: **second pass, preview only** (Tony, 12 Dec 23:31). Tony found the matrix page transition odd on the site and asked for the other mechanisms to be part of the pages instead.

What the preview build does:
- **No matrix page transition** on the site. Pages change at once. The matrix stays in the playground.
- **Masked typography** (`src/motion/site.tsx`, `maskReveal`). On every page the main heading rises letter by letter from its own line mask. Section headings below the first screen do the same the first time they scroll into view. The letters are drawn on a copy laid over the real heading, which is hidden from screen readers, so no page's markup changes. The work flows get no heading motion: create a post, the project workspace, and toolkit editing.
- **Toolkit as "A living archive"** (`ToolkitLibrary.tsx`). The results are the REF-02 shelf, and the open card is the previewed record. The preview sits in the right rail on wide screens and under the shelf on narrow ones. Search, filters and the selected record stay in the address. Back from a record returns focus to its card. Simple View starts as a list.
- **Layered cards on scroll** (`Showcase.tsx`). Each piece is a main card with process and story pictures behind it. They fan out while you scroll and on hover or focus.
- **Home** keeps the archive shelf.
- **Name:** the section is called "Toolkit" again, in the navigation, footer, home, My space and page headings.

## Where things are

| What | Path |
|---|---|
| Frame-by-frame analysis of the two recordings | `references/motion/MOTION_ANALYSIS.md` |
| Key frames, contact sheets, 12 fps sequences | `references/motion/ref-01-frames/`, `ref-02-frames/` |
| Re-encoded recordings and short comparison clips | `references/motion/REF-0*_full.mp4`, `references/motion/clips/` |
| Tokens (A, B, C, reduced motion) | `src/motion/tokens.ts` |
| Shared clock and spring | `src/motion/core/` |
| Reusable components | `src/motion/components/` |
| Component styles | `src/motion/motion.css` |
| Playground | `motion-lab.html` → `src/motion/lab/` |
| Accessibility and performance check | `scripts/motion-check.cjs`, last results in `references/motion/test-results.json` |

Run the playground with `npm run dev`, then open `/motion-lab.html`. The production build has two entries (`index.html` and `motion-lab.html`); they share no page code.

## The four layers

| Layer | Reference | Component | Notes |
|---|---|---|---|
| L1 Global transition | REF-01 37–41 s, 53–55 s | `MatrixOverlay` | A tile field rises from the bottom, flickers, the page underneath is swapped while fully covered, then tiles open onto the new page. `settle="colour"` reproduces the reference (tiles land on the new background). `settle="content"` opens each tile onto the real new page. |
| L1/L3 Image reveal | REF-01 58–60 s, 64–66 s | `Depixelate` | Dark tiles, coarse blocks in random order with uneven exposure, then block sizes step down, then the sharp image settles from a slight zoom. |
| L2 Spatial navigation | REF-02 | `SpineShelf` | One continuous position drives every card's width, height, offset, layer order, colour and brightness. Drag, swipe, horizontal wheel, click a spine, arrow keys, Home/End, Previous/Next buttons, or a static list. Interruptible at any moment. |
| L3 Component choreography | REF-01 9.5–13.5 s, 39–41 s | `FanStack`, `MaskedText` | Cards fan out from behind the main card while scrolling (spread follows scroll speed). Letters rise from a baseline mask, sublines type in, pages erase right to left. |
| L4 Functional feedback | — | existing `--motion` token | Unchanged on purpose. The Toolkit Design flow keeps its short, plain feedback. |

## Tokens

All motion values live in `src/motion/tokens.ts`. Each group follows the brief: `duration`, `easing`, `stagger`, `distance`, `depth`, `perspective`, `rotation`, `scale`, `colourFalloff`, `gridDensity`, `intensity`, `reducedMotion`, plus `shelf` and `matrixPalette`. `applyTokens(el, tokens)` writes them as `--m-*` custom properties for the CSS side.

| | A · Reference faithful | B · EB adaptation | C · Accessible minimal |
|---|---|---|---|
| Matrix | 850 ms, 8 columns, 4 flicker steps, black to white | 900 ms, 8 columns, 2 flicker steps, EB greens to paper | 420 ms, 6 columns, no flicker, paper tones only |
| Type | 350 ms per letter, 30 ms stagger, 6° slant | 420 ms, 24 ms, no slant | 220 ms, no stagger, short rise with fade |
| De-pixelation | 32 → 16 → 8 → 4 → 2 px, 150 ms steps | 24 → 12 → 6 → 3 px, 170 ms steps | one 8 px step, 90 ms |
| Fan | ±12°, 38% offset, 0.85 scale | ±8°, 30% × 0.85 intensity | no rotation, 12% × 0.5 |
| Shelf | spines 30% wide, 25% brightness, dark | spines 30% wide, fade to paper | spines 42% wide, 82% brightness, 240 ms |

The playground's sliders change these values live, per variation. "Copy tokens" copies the current set as JSON.

## Accessibility rules built into the components

- **Reduced motion.** `prefersReducedMotion()` reads both the OS setting and the site's own `html[data-motion='reduced']`. With it, the matrix and de-pixelation are skipped, letters appear at once, the shelf jumps, and the fan stays closed. Content and controls are identical.
- **No autoplay.** Every component waits for a play counter, a scroll, a drag or a key press.
- **Drag is never the only way.** The shelf has click, keys, Previous/Next buttons at 44 px, and "Show as list". The fan opens on hover and keyboard focus as well as on scroll.
- **Stable targets.** Only the visible part of a spine takes clicks (`pointer-events` on the scaled button only). The narrowest spine measured 90 × 358 px on desktop.
- **Focus.** The shelf is one Tab stop with a roving tabindex. Focus moves only on the user's own action: opening a record moves focus to its heading, and Back returns it to the same card.
- **Announcements.** The shelf announces "Title, 3 of 11" once it settles, not on every frame.
- **Flashing.** B keeps each tile to at most two changes of tone inside one sub-second transition, all within the EB palette. A copies the reference's black-and-white flicker and is labelled as comparison only.
- **Screen readers** get each animated heading once, as plain text; the letter spans are hidden from them.

## Performance

Everything that moves per frame is a transform or an opacity, or a canvas of at most a few dozen rectangles. The shelf crops cards with an outer scale and an inner counter-scale, so focus transfer never triggers layout. Dimming is the opacity of a pre-filtered grey layer, so no filter is animated. All timing runs off one shared clock, which is also how the playground pauses and slows everything down.

Measured in headless Chromium at 1360 × 900 (details in `references/motion/test-results.json`):

| Demo | Normal CPU | CPU slowed 4× |
|---|---|---|
| Matrix transition | 60 fps, worst frame 17 ms | lowest second 54 fps, worst frame 50 ms (the page swap) |
| De-pixelation | 60 fps, 17 ms | 59 fps, 33 ms |
| Shelf drag | 60 fps, 17 ms | 59 fps, 33 ms |
| Fan on scroll | 60 fps, 17 ms | 59 fps, 33 ms |

Headless frame timing is a guide, not a guarantee. Before production, check the same demos on a real phone with the playground's frame counter.

## How it was put on the site, and what comes next

Steps 1 to 3 and the home page part of step 4 are done:

1. Import `motion.css` once in `src/main.tsx`.
2. Use `variants.B` (or the tuned values) with `reducedMotion: prefersReducedMotion()`.
3. Start with P1, the global page transition: put one `MatrixOverlay` in `Layout.tsx` and run it on route change, swapping the outlet inside `onCovered`.
4. Then P2 (Toolkit Library or the archive as a shelf, with the list view kept), P3 (community stories), P4 (components).
5. Keep the Toolkit Design flow (`ToolkitManage`, `Workspace`) on the plain `--motion` feedback.
