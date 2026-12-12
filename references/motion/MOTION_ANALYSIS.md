# Motion analysis: REF-01 and REF-02

The two screen recordings are the source of truth for the EB motion system. This file records what each one does, frame by frame, before any component is written.

Every statement is tagged:
- **[O] Observed**: visible in the extracted frames.
- **[I] Inferred**: a reasonable reading of what the frames show, not directly visible. Treat it as a hypothesis to tune in the playground.

## Source files

| | REF-01 | REF-02 |
|---|---|---|
| Original | `ScreenRecording_12-12-2026 20-18-02_1.mp4` | `ScreenRecording_12-12-2026 20-49-34_1.mp4` |
| In this folder | `REF-01_full.mp4` (re-encoded, same frames) | `REF-02_full.mp4` |
| Length, size | 66.8 s, 512×1108, 30 fps | 26.9 s, 512×1108, 30 fps |
| Website area | crop `512:270:0:380` (phone recording of a desktop site, letterboxed) | crop `512:330:0:310` |

The originals (20 MB and 9 MB) are kept in the project files (`eb-hifi/motion-refs/`) rather than in git.

### How the frames were made

```bash
# overview, 1 frame per second, 6x4 contact sheets
ffmpeg -i ref01.mp4 -vf "fps=1,crop=512:270:0:380,scale=256:-1,tile=6x4" ref01-sheet-%02d.png
# continuous segments at 12 fps (seq-*/ folders hold the raw PNG frames)
ffmpeg -ss 53.5 -t 2 -i ref01.mp4 -vf "fps=12,crop=512:270:0:380" seq-r1c/%03d.png
# key moments at native 30 fps or 24 fps
ffmpeg -ss 53.7 -t 1 -i ref01.mp4 -vf "crop=512:270:0:380,scale=256:-1,tile=6x5" r1-matrix-30fps-53.7s.png
```

### Folder contents

| File | What it shows |
|---|---|
| `ref-01-frames/ref01-sheet-{00,24,48}.png` | Whole of REF-01, 1 fps |
| `ref-01-frames/r1a-sheet*.png` | 9.5–13.5 s, 12 fps: layered work cards |
| `ref-01-frames/r1-fan-15fps-10.0s.png` | 10.0–11.6 s, 15 fps: card fan in detail |
| `ref-01-frames/r1b-sheet*.png`, `seq-r1b/` | 37–41 s: page exit, matrix reveal, "About©" type reveal |
| `ref-01-frames/r1c-sheet*.png`, `seq-r1c/` | 53–60.5 s: matrix page transition, "Contact©", image reveal |
| `ref-01-frames/r1-matrix-30fps-53.7s.png` | 53.7–54.7 s at 30 fps: the matrix wave frame by frame |
| `ref-01-frames/r1d-sheet0.png` | 63.5–66 s: image de-pixelation |
| `ref-02-frames/ref02-sheet-{00,24}.png` | Whole of REF-02, 1 fps |
| `ref-02-frames/r2a-sheet*.png`, `seq-r2a/` | 1.5–5.5 s: focus transfer between cards |
| `ref-02-frames/r2b-sheet*.png` | 12–16 s: fast drag across many cards |
| `ref-02-frames/r2-focus-24fps-1.62s.png` | 1.62–2.12 s at 24 fps: one focus transfer |
| `clips/*.mp4` | Short cropped clips used by the playground for side-by-side comparison |

---

## REF-01: layered portfolio with matrix transitions

A light, white portfolio site. Its motion language is built from four mechanisms that repeat.

### R1-M1. Layered work cards (9.5–13.5 s)

**Start state [O]:** a single landscape image card, about 45% of the viewport wide, project name top-left, tags top-right.

**Middle frames [O]:**
- Two secondary cards (other images from the same project) sit behind the main card.
- While the page scrolls they fan out to left and right, rotated outward about ±10–14°, shifted about 35–40% of the card width, scaled about 0.85, and slightly lower than the main card.
- The main card occludes the inner half of each secondary card.
- At high scroll speed the frames show motion blur on all three cards.

**End state [O]:** when scrolling stops with the card near the centre (frames 13–18 of `r1-fan-15fps`), both secondaries have slid back fully behind the main card. Only one card is visible.

**Trigger and order [I]:**
- The spread follows scroll **velocity**, with smoothing, not only position. The fan opens while the user scrolls and closes about 0.4–0.5 s after the scroll settles.
- Both secondaries move together, with no visible stagger.
- The main card's horizontal position alternates per project (left, right, centre). This is layout, not animation.

**Easing [I]:** the close looks like a critically damped spring, fast at first and settling without overshoot.

### R1-M2. Page exit and entry (37–41 s)

Four phases, in order.

1. **Text erase [O].** Body text disappears right to left, like reverse typing. The big wordmark's letters drop out one by one. About 0.4 s.
2. **Blank [O].** About 0.4–0.5 s of near-black screen.
3. **Matrix reveal of the new hero image [O].**
   - The image appears as a grid of about 6×4 tiles in random order.
   - While appearing, tiles have different exposure: some are brighter, some darker, then they settle to the true image.
   - About 0.6 s.
4. **Masked title [O].**
   - "About©" rises from below an invisible baseline. Each letter is clipped by its own line box.
   - Letters are staggered left to right, about 25–35 ms apart.
   - Each letter takes about 0.3–0.4 s.
   - Then the subline types in character by character.

**Inferred [I]:**
- The erase is the inverse of the type-in. Both are character-level.
- The title uses a cubic ease-out, with no overshoot.

### R1-M3. Matrix page transition (53–55 s, see the 30 fps sheet)

This is the signature transition.

**Frames 1–12 [O]:** the old page (logos, footer) scrolls up normally.

**Frames 13–18 [O]:**
- A field of square tiles enters from the bottom edge.
- The field is 8 columns across the viewport, so each tile is about 1/8 of the viewport width.
- It moves up as a wave front, covering the page row by row from the bottom.
- Above the wave front the old page is still visible.

**Frames 19–30 [O]:**
- Behind the front, each tile flickers through dark (≈#141414), mid-greys and white.
- Tiles change state independently, several times, every 1–3 frames at 30 fps.
- Over time more tiles land on white, the new page's background, and stay there.

**After about 0.75 s [O]:**
- The whole field is white, and the "Contact©" page is shown.
- The title rises through a baseline mask with a slight slant, staggered per letter. The subline follows about 0.2 s later.

**Inferred [I]:**
- Each tile has a start delay of (row position from the bottom × waveSpeed) + random jitter.
- Each tile cycles through 2–4 random grey levels before it settles.
- Settling is weighted toward the end of the wave, so the screen does not empty in a single frame.
- Total duration is about 0.75–0.9 s for an 8×5 grid.

### R1-M4. Section image reveal (55–58 s)

- **[O]** A grey block grows from the image's top-left corner to full size.
- **[O]** The image then appears inside it at about 1.1× scale and settles to 1.0× over about 0.6 s. This is a clip-path expansion followed by an inner scale.
- **[I]** The settle uses ease-out (cubic or expo).

### R1-M5. Image de-pixelation (58–60 s and 64–66 s)

**[O]** The sequence:
1. The image starts as dark tiles.
2. Coarse pixel blocks of the real image appear in random order.
3. The mosaic gets finer in steps: block size about 16 → 8 → 4 → 2 → full resolution.
4. Edges sharpen at the end, and the image scales slightly down to rest.

**[O]** The steps are discrete. The frames show visible jumps, not a smooth blur.

**[I]** Each step lasts about 0.12–0.2 s, so the whole reveal takes about 1.2–1.7 s.

---

## REF-02: spatial card shelf with focus transfer

A dark poster archive laid out like books on a shelf.

### R2-M1. Layout at rest [O]

- One **active** card is open: face on, tall portrait, full colour.
- All other cards are **spines**:
  - about 25–35% of the active width;
  - their own content shown at about 20–30% brightness and strongly desaturated;
  - each with a slightly different height and vertical offset, like books of different sizes.
- Spines overlap the next card slightly. Spines nearer the active card are drawn on top of those further away.
- A caption under the shelf shows the active card's name and its number (`Archive → 001`).
- A "Full screen" button sits below the caption.

### R2-M2. Focus transfer (1.62–2.12 s at 24 fps, `seq-r2a`)

**[O]**
- The next spine widens while the current card narrows. Widths change together, so the total width of the shelf stays nearly constant.
- Midway, both cards are half open and both are dimmed. No card is fully bright at that moment.
- Colour and brightness fade in on the incoming card, and fade out on the outgoing one.
- The caption dims during the transfer, then updates to the new name and number and brightens again.
- The whole shelf shifts sideways so that the active card stays near the same position.
- No strong 3D perspective is visible: spines are flat rectangles, compressed in width, not trapezoids.
- One step takes about 0.4–0.5 s and settles without overshoot.

**[I]**
- State is one continuous number, the shelf position (for example 3.4 means 40% of the way from card 3 to card 4). Every visual property is a function of each card's distance from that number. This is why a fast drag (R2-M3) passes smoothly through every card in between.
- Brightness curve: about `0.25 + 0.75 × openness²`. This explains why both cards look dim at the midpoint.

### R2-M3. Fast scrubbing (12–16 s, `r2b`)

- **[O]** A drag cursor moves across the shelf. Cards open one after another in quick succession (Archive → Typography → Ticker → Curve → Statement → Spread → Swell → Reel).
- **[O]** In mid-scrub frames several cards are partly open at once.
- **[I]** The position follows the pointer with a short smoothing lag of about 80–120 ms. On release it snaps to the nearest card.
- **[O]** At slow speeds the caption flickers only briefly; at high speed it stays dim until the shelf settles.

### R2-M4. Input [O]

- A drag cursor (a white dot or hand) is visible.
- Keyboard and click input cannot be seen in the recording.
- **[I]** The playground adds click on a spine, arrow keys and a static list, because the brief says drag must never be the only way.

---

## Measured values that feed the tokens

| Token | Value from reference | Source |
|---|---|---|
| `matrix.cols` | 8 across the viewport | R1-M3, 30 fps sheet |
| `matrix.duration` | 750–900 ms | R1-M3 |
| `matrix.flicker` | 2–4 grey steps per tile, 33–100 ms each | R1-M3 |
| `matrix.wave` | bottom → top, about 60% of the duration is wave travel | R1-M3 |
| `type.letterDuration` | 350 ms | R1-M2, R1-M3 |
| `type.letterStagger` | 30 ms | R1-M2 |
| `type.ease` | `cubic-bezier(0.2, 0.7, 0.1, 1)` | [I] ease out, no overshoot |
| `depixel.steps` | 32 → 16 → 8 → 4 → 2 → 1 px blocks | R1-M5 |
| `depixel.stepDuration` | 150 ms | R1-M5 |
| `fan.rotate` | ±12° | R1-M1 |
| `fan.offset` | 38% of card width | R1-M1 |
| `fan.scale` | 0.85 | R1-M1 |
| `fan.settle` | 450 ms | R1-M1 |
| `shelf.spineRatio` | 0.3 of the open width | R2-M1 |
| `shelf.dimBrightness` | 0.25 | R2-M1 |
| `shelf.step` | 450 ms, critically damped | R2-M2 |
| `shelf.dragLag` | 100 ms | R2-M3 [I] |
| `shelf.perspective` | none (0°) in the reference | R2-M2 |
| `reveal.clipDuration` | 500 ms, then a 1.1 → 1.0 scale over 600 ms | R1-M4 |

## What the EB adaptation changes, and why

The mechanisms stay. The surface changes, so the motion reads as "A Living Archive" rather than a fashion portfolio.

- **Matrix tiles:** use the EB palette (deep green `#2a472f`, sage, paper `#f1f4f7`) instead of black and white. Lower contrast between flicker states, and fewer flicker steps (2 instead of 4). This keeps the effect without strobing (WCAG 2.3.1: no more than 3 flashes a second over a large area).
- **Shelf:** inactive spines fade to a paper tone with low saturation, not to black. Cards are toolkit resources and community stories, using the existing botanical illustrations.
- **Type reveal:** same mask mechanism, set in Newsreader, with a gentler stagger.
- **Fan:** secondary cards are the "versions" of a resource (v0.1, v0.2), so the motion explains real content.
- **Accessible minimal (C):** each mechanism falls back to a short opacity or clip change, with no flicker and no movement over 8 px. Under `prefers-reduced-motion` all of them become instant.
