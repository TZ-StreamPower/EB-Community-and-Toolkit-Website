# v3 Glasgow: the radical Art Nouveau version

This is a parallel version of the site. GitHub Pages serves it at `/v3/`, while the root (v1) and `/v2/` stay as they were.

v3 keeps the UX from peer review round 1, including James's changes. Every colour and surface from v1 and v2 is replaced.

## Direction (Tony, 12 Dec)
The style is strong Art Nouveau plus the Glasgow School. The frame is the whole page. Decoration comes first and gets cut back later.
- **Ground:** steady warm yellow.
- **Accents:** Mackintosh deep red, deep purple-grey and ink green.
- **Plants:** used freely throughout.

## Lettering
- **Smythe** (OFL) is used for page titles, the brand, navigation and tabs. It has the tall, narrow capitals and raised crossbars closest to Mackintosh's Glasgow lettering.
- **Federant** (OFL) is used for card titles and poster lines. It is drawn from Jugend-period poster lettering.
- **Atkinson Hyperlegible** stays for body text, because the people this site serves include many with low vision.

The authentic fonts (CRM Font Co's Rennie Mackintosh family, P22 Morris) are commercial. A licensed copy can replace Smythe in `--font-letter` with no other change.

## Pieces
- **Frame:** a fixed double frame round the viewport, with corner pieces. On wide screens, woven stem pillars with Glasgow roses run down both sides.
- **Page heads:** a framed Mucha-plate frieze, one flower per section: rose, tulip, sunflower, poppy, sweet pea and lily. The title sits under a vine rule.
- **Home:** a lily frieze sits over the hero. The hero picture is a triple-ringed arched window. The section tiles carry Tony's Midjourney botanical icons.
- **Cards:** leaded panels, each a green frame with a red inner line and a 2×2 square stud. Hovering lifts and tilts the card.
- **Buttons:** red pills with a gold inner ring and a hard offset shadow.
- **Notices:** use the leaf cluster from the Midjourney banner set.
- **Empty states:** use the sprout-arch emblem.
- **Dialogs:** arched windows that unfurl.
- **Footer:** a rose frieze, with the lily window and the two-friends window.

## Motion
- **Page change:** two cabinet doors open on every new page.
- **Titles:** set from wide letter-spacing into place.
- **Cards and tiles:** rise one after another.
- **Below the fold:** sections reveal through an arch as they scroll in (CSS scroll timeline).
- **Small touches:** a rose blooms over the active nav item, friezes drift slowly, and the progress rose pulses.
- **Reduce motion** (in the Accessibility settings, or the system setting) turns all of this off, doors included.
- **Simple View** removes the frame, the pillars and every ornament.

## Files
- **Styles:** `src/styles/glasgow.css`, loaded last. `mackintosh.css` and `v2-nouveau.css` are no longer imported.
- **Ornaments:** `scripts/glasgow_ornaments.py` writes the SVGs in `src/assets/glasgow/`.
- **Midjourney images:** `scripts/glasgow_assets.py <uploads>` cuts Tony's images into `src/assets/glasgow/img/` (icons, windows, sprout arch, leaf cluster).
- **Layout:** `Layout.tsx` adds the frame, the doors and a keyed page wrapper.
