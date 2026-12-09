# Illustration library (iteration 4)

Source: illustrations Tony supplied on 9 Dec (generated with GPT). Composite sheets were split into single panels and everything was compressed to WebP.

- `scenes/`: two renders (`-a`, `-b`) of seven community moments: `table` (wide), `sofa-chat`, `sketch-together`, `grip-on-desk`, `ramp-entrance`, `hang-artwork`, `share-kit`. Plus `care-at-home` and `codesign-video-call`, which are drawn in a different style.
- `backgrounds/`: `coast`, `canopy`, `water`, `meadow`, `clouds`, `tiles`. They sit behind the top of each page at 16–34% opacity, fading out downwards.
- `botanicals/`: `deer`, `bird`, `bouquet`, `vine`, `blossom`, `tree` (transparent). They are small decorations at about 40–50% opacity, hidden on narrow screens and in Simple View.

Where each image is used is mapped in `src/data/illustrations.ts` (`sceneFor`) and in `src/components/Layout.tsx` (`scenery`).
