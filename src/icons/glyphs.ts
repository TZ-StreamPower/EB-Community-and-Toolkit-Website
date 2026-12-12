/* Nouveau glyphs: the site's functional icon set, redrawn after Mucha's 1902
   "Documents décoratifs" plates. 24 × 24 grid, 1.6 stroke, round ends.

   Rules (see docs/icons.md):
   - Lines end in a leaf, bud or curl where the shape allows; no hard square ends.
   - Frames are arched (horseshoe) rather than square.
   - One soft tint layer (class "t") at 16% of the text colour, so an icon reads
     as a small drawing on any background and stays one colour for contrast.
   - class "f" = small solid dots (seeds, pupils, the dot of "i").
   - class "o" = inner detail that turns light when the icon is filled (active).

   Each value is the inner SVG markup. Names match the old set in ui.tsx so
   every existing <Icon name="…"> picks up the new drawing with no page edits. */

export const glyphs: Record<string, string> = {
  /* ---- navigation & actions ---- */
  search:
    '<circle class="t" cx="10.5" cy="10.5" r="6.5"/><path d="M7.4 10.2a3.2 3.2 0 0 1 3-3.1"/><path d="M15.3 15.3c1.6 1 2.9 2.4 4.2 4.4"/><path d="M19.5 19.7c.5-1.7-.3-3-1.9-3.4"/>',
  plus:
    '<path d="M12 4.5v15M4.5 12h15"/><path d="M12 4.5c1.1.5 1.6 1.4 1.4 2.6"/>',
  close:
    '<path d="M6.5 6.5c3.5 3 7.5 7.5 11 11M17.5 6.5c-3.5 3-7.5 7.5-11 11"/><circle class="f" cx="12" cy="12" r=".9"/>',
  menu:
    '<path d="M4 7h16M4 12h10.5M4 17h16"/><path d="M14.5 12c1.8 0 3-1 3-2.4 0-.9-.6-1.5-1.4-1.5"/>',
  arrow:
    '<path d="M4 12h15"/><path d="M14 7.2c.6 2.4 2.3 4 5 4.8-2.7.8-4.4 2.4-5 4.8"/><path d="M4 12c.9-1.9 2.5-2.7 4.4-2.4"/>',
  chevron:
    '<path d="M6.5 9.5c2.4 1 4.2 2.8 5.5 5.5 1.3-2.7 3.1-4.5 5.5-5.5"/>',
  back:
    '<path d="M20 12H5"/><path d="M10 7.2c-.6 2.4-2.3 4-5 4.8 2.7.8 4.4 2.4 5 4.8"/><path d="M20 12c-.9 1.9-2.5 2.7-4.4 2.4"/>',
  upload:
    '<path d="M12 18V5"/><path d="M7.5 9.5c2-.6 3.6-2.2 4.5-4.5.9 2.3 2.5 3.9 4.5 4.5"/><path d="M12 15c-1.9-.1-3.2-1.1-3.7-2.8M12 15c1.9-.1 3.2-1.1 3.7-2.8"/><path d="M4.5 20.5c2.5-1 5-1 7.5 0s5 1 7.5 0"/>',
  download:
    '<path d="M12 4v12"/><path d="M7.5 11.5c2 .6 3.6 2.2 4.5 4.5.9-2.3 2.5-3.9 4.5-4.5"/><path d="M4.5 20.5c2.5-1 5-1 7.5 0s5 1 7.5 0"/>',
  edit:
    '<path class="t" d="M19.8 4.2C13.2 5 8.6 9.6 6.4 16.6l1 1c7-2.2 11.6-6.8 12.4-13.4z"/><path d="M7 17 14.8 9.2"/><path d="M4 20l2.4-2.4"/><path class="o" d="M10.6 13.4l2.4.1M12.6 11.4l2.3.2"/>',
  trash:
    '<path d="M4.5 7h15"/><path d="M9.5 7c0-1.8 1.1-3 2.5-3s2.5 1.2 2.5 3"/><path class="t" d="M6.5 7l1 12.2c.1.8.7 1.3 1.5 1.3h6c.8 0 1.4-.5 1.5-1.3L17.5 7"/><path class="o" d="M12 10.5v6.5M12 13c-1.2-.2-1.9-.9-2.1-2M12 13c1.2-.2 1.9-.9 2.1-2"/>',
  settings:
    '<path class="t" d="M12 8.3 Q14.2 5.6 12 2.7 Q9.8 5.6 12 8.3M14.6 9.4 Q18.1 9 18.6 5.4 Q15 5.9 14.6 9.4M15.7 12 Q18.4 14.2 21.3 12 Q18.4 9.8 15.7 12M14.6 14.6 Q15 18.1 18.6 18.6 Q18.1 15 14.6 14.6M12 15.7 Q9.8 18.4 12 21.3 Q14.2 18.4 12 15.7M9.4 14.6 Q5.9 15 5.4 18.6 Q9 18.1 9.4 14.6M8.3 12 Q5.6 9.8 2.7 12 Q5.6 14.2 8.3 12M9.4 9.4 Q9 5.9 5.4 5.4 Q5.9 9 9.4 9.4"/><circle cx="12" cy="12" r="2.9"/><circle class="f" cx="12" cy="12" r="1"/>',
  filter:
    '<path class="t" d="M4 5.5c5.3-1.3 10.7-1.3 16 0-2.8 2.6-4.8 5.4-5.8 8.5V19l-4.4 1.5V14c-1-3.1-3-5.9-5.8-8.5z"/><path class="o" d="M12 8.5v3"/>',
  share:
    '<circle class="t" cx="6.5" cy="12" r="2.3"/><circle class="t" cx="17.5" cy="6" r="2.3"/><circle class="t" cx="17.5" cy="18" r="2.3"/><path d="M8.6 11c2.4-.6 4.4-2 6.8-4M8.6 13c2.4.6 4.4 2 6.8 4"/>',
  link:
    '<path d="M10.5 13.5c-1.6-1.6-1.6-3.6 0-5.2l2.3-2.3c1.6-1.6 3.6-1.6 5.2 0s1.6 3.6 0 5.2l-1.4 1.4"/><path d="M13.5 10.5c1.6 1.6 1.6 3.6 0 5.2l-2.3 2.3c-1.6 1.6-3.6 1.6-5.2 0s-1.6-3.6 0-5.2l1.4-1.4"/>',
  external:
    '<path d="M18.5 13.5v4.2c0 1-.8 1.8-1.8 1.8H6.3c-1 0-1.8-.8-1.8-1.8V7.3c0-1 .8-1.8 1.8-1.8h4.2"/><path d="M11 13 19.5 4.5"/><path d="M14.5 4.5h5v5"/>',

  /* ---- social & content ---- */
  heart:
    '<path class="t" d="M12 19.8C6.6 16.3 4 13 4 9.7 4 7.4 5.8 5.6 8 5.6c1.6 0 3 .9 4 2.4 1-1.5 2.4-2.4 4-2.4 2.2 0 4 1.8 4 4.1 0 3.3-2.6 6.6-8 10.1z"/><path class="o" d="M12 8c.4-1.8 1.5-3.1 3.1-3.7"/>',
  bookmark:
    '<path class="t" d="M6.8 20.5V8a5.2 5.2 0 0 1 10.4 0v12.5L12 16.8z"/><circle class="o" cx="12" cy="8.6" r="1.6"/><path class="o" d="M12 10.2v2.6"/>',
  comment:
    '<path class="t" d="M6 16C4.7 14.7 4 13.1 4 11.3 4 7.3 7.6 4.5 12 4.5s8 2.8 8 6.8-3.6 6.8-8 6.8c-1.3 0-2.5-.2-3.6-.6-1.2 1.4-2.9 2.2-4.6 2.3 1.2-1 1.9-2.2 2.2-3.8z"/><path class="o" d="M8.5 11.6c1.2-1.4 2.3-1.4 3.5 0s2.3 1.4 3.5 0"/>',
  flag:
    '<path d="M6 21V5"/><circle class="f" cx="6" cy="3.6" r="1.1"/><path class="t" d="M6 5.6c2.8-1.6 5 1.4 7.8 0 2-1 3.6-1 5.2.2-1.1 2.3-1.1 4.5 0 6.8-1.6-1.2-3.2-1.2-5.2-.2-2.8 1.4-5-1.6-7.8 0"/>',
  star:
    '<path class="t" d="M12 3c.8 4.6 4.4 8.2 9 9-4.6.8-8.2 4.4-9 9-.8-4.6-4.4-8.2-9-9 4.6-.8 8.2-4.4 9-9z"/>',
  spark:
    '<path class="t" d="M12 3c.8 4.6 4.4 8.2 9 9-4.6.8-8.2 4.4-9 9-.8-4.6-4.4-8.2-9-9 4.6-.8 8.2-4.4 9-9z"/><circle class="f" cx="18.6" cy="5.4" r="1"/><circle class="f" cx="5.4" cy="18.6" r=".8"/>',
  image:
    '<path class="t" d="M4.5 20V9.5a7.5 7.5 0 0 1 15 0V20z"/><path class="o" d="M4.5 17c2.8-2.6 5-2.6 7.5-.6 1.6-1.6 4.4-2.6 7.5-.4"/><circle class="o" cx="14.5" cy="9.5" r="1.6"/>',
  file:
    '<path class="t" d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M14 3.5v4h4"/><path class="o" d="M9 12.6c1.2-1 2.5-1 3.7 0s2.5 1 3.3.3M9 16.2h6"/>',
  text:
    '<path d="M4.5 7.5c0-1.4.8-2.2 2-2.2h11c1.2 0 2 .8 2 2.2"/><path d="M12 5.3v13.4"/><path d="M9 19c1-.6 2-.8 3-.3 1-.5 2-.3 3 .3"/>',
  mic:
    '<rect class="t" x="9" y="3" width="6" height="11" rx="3"/><path class="o" d="M12 6v5"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><path d="M12 18v2.5"/><path d="M8.5 21c1.2-.7 2.3-.9 3.5-.5 1.2-.4 2.3-.2 3.5.5"/>',
  phone:
    '<path class="t" d="M5.5 4h3.6l2 5-2.6 1.6a11 11 0 0 0 5 5l1.6-2.6 5 2v3.6a2 2 0 0 1-2 2C10.4 20.6 3.4 13.6 3.4 6a2 2 0 0 1 2.1-2z"/>',
  bell:
    '<path class="t" d="M6 16.5c1-1.2 1.5-2.4 1.5-4.2V10a4.5 4.5 0 0 1 9 0v2.3c0 1.8.5 3 1.5 4.2z"/><path d="M12 5.5V4c0-.9.4-1.5 1.2-1.6"/><path d="M10.2 19.2c.5.8 1.1 1.2 1.8 1.2s1.3-.4 1.8-1.2"/>',
  calendar:
    '<path class="t" d="M4.5 9a4.5 4.5 0 0 1 4.5-4.5h6A4.5 4.5 0 0 1 19.5 9v11h-15z"/><path d="M4.5 10h15M9 3v3M15 3v3"/><circle class="o f" cx="12" cy="15" r="1.4"/>',

  /* ---- people ---- */
  user:
    '<circle class="t" cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c.6-4 3.6-6.6 7.5-6.6s6.9 2.6 7.5 6.6"/><path d="M12 4.7c.7-1.2 1.8-1.8 3.1-1.6"/>',
  users:
    '<circle class="t" cx="9" cy="8.5" r="3.4"/><path d="M2.8 20.2c.5-3.6 3-5.9 6.2-5.9s5.7 2.3 6.2 5.9"/><path d="M15.4 5.3a3.4 3.4 0 0 1 .6 6.6"/><path d="M17.6 14.6c2 .8 3.3 2.7 3.6 5.4"/>',
  logout:
    '<path class="t" d="M13.5 4.5H8a3.5 3.5 0 0 0-3.5 3.5v8A3.5 3.5 0 0 0 8 19.5h5.5"/><path d="M10 12h10"/><path d="M16.5 8.2c.4 1.7 1.6 3 3.5 3.8-1.9.8-3.1 2.1-3.5 3.8"/>',
  home:
    '<path class="t" d="M4.5 20.5V11c0-4.2 3.4-7.5 7.5-7.5s7.5 3.3 7.5 7.5v9.5z"/><path class="o" d="M10 20.5v-4.3a2 2 0 0 1 4 0v4.3"/><circle class="o f" cx="12" cy="10" r="1.2"/>',

  /* ---- states & safety ---- */
  check:
    '<path d="M4.5 12.6 9 17c3-6 6.3-9.4 10.5-11.5"/><path d="M19.5 5.5c-.2 1.8-1.3 2.9-3 3.2"/>',
  info:
    '<circle class="t" cx="12" cy="12" r="8.5"/><path class="o" d="M11.5 10.8h.5v5.4c0 .8.5 1.3 1.3 1.3"/><circle class="o f" cx="12" cy="7.8" r="1.05"/>',
  alert:
    '<path class="t" d="M12 3.5c-2.8 5.6-5.6 10.7-8.4 15.4-.4.8.1 1.6 1 1.6h14.8c.9 0 1.4-.8 1-1.6C17.6 14.2 14.8 9.1 12 3.5z"/><path class="o" d="M12 9.5v5"/><circle class="o f" cx="12" cy="17.2" r="1.05"/>',
  shield:
    '<path class="t" d="M12 3C9.6 4.6 7 5.4 4.5 5.5v6.3c0 4.4 3 7.8 7.5 9.2 4.5-1.4 7.5-4.8 7.5-9.2V5.5C17 5.4 14.4 4.6 12 3z"/><path class="o" d="M12 8.5V16M12 11.5c-1.5-.4-2.5-1.4-2.8-2.9M12 11.5c1.5-.4 2.5-1.4 2.8-2.9"/>',
  lock:
    '<rect class="t" x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle class="o f" cx="12" cy="14.5" r="1.3"/><path class="o" d="M12 15.5v2.3"/>',
  eye:
    '<path class="t" d="M2.5 12C5 7.6 8.3 5.5 12 5.5s7 2.1 9.5 6.5c-2.5 4.4-5.8 6.5-9.5 6.5S5 16.4 2.5 12z"/><circle class="o" cx="12" cy="12" r="3"/><circle class="o f" cx="12" cy="12" r="1.1"/>',
  history:
    '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.8v4h4"/><path d="M12 7.5V12l3 2"/><circle class="f" cx="12" cy="12" r=".9"/>',
  clock:
    '<circle class="t" cx="12" cy="12" r="8.5"/><path class="o" d="M12 7v5l3.2 2"/><circle class="o f" cx="12" cy="12" r=".9"/>',

  /* ---- making & places ---- */
  tool:
    '<path class="t" d="M14.2 5.8a4.2 4.2 0 0 0 4.9 5L10.3 19.6a2.1 2.1 0 0 1-3-3L16.2 7.7a4.2 4.2 0 0 1-2-1.9z"/><path d="M14.2 5.8c.7-1.6 2-2.5 3.7-2.6-.3 1.4.2 2.4 1.3 2.9 1.1-.3 1.8-1.2 2-2.4"/>',
  leaf:
    '<path class="t" d="M5 19C5 10.5 10.5 5 19.5 4.5 19.5 13 14 19 5 19z"/><path class="o" d="M5 19 14.5 9.5M9 15h3.6M11.6 12.4V8.9"/>',
  sprout:
    '<path d="M12 20.5V11"/><path class="t" d="M12 12.5c0-4-2.5-6.5-7-6.5 0 4 2.5 6.5 7 6.5zM12 10.5c0-3.5 2.2-5.8 6.5-6 0 3.6-2.2 6-6.5 6z"/><path d="M7 20.5c1.7-.8 3.3-.8 5 0 1.7-.8 3.3-.8 5 0"/>',
  /* growth stages: review status (seed → bud → opening → bloom) */
  seed:
    '<path class="t" d="M12 19.5c-3.2 0-5-2.4-5-5.2C7 10.5 9.6 7 12 5.2c2.4 1.8 5 5.3 5 9.1 0 2.8-1.8 5.2-5 5.2z"/><path class="o" d="M12 19.5v-5.5"/>',
  bud:
    '<path d="M12 21v-8"/><path class="t" d="M12 13c-2.4 0-3.8-1.8-3.8-4C8.2 6.6 10 4.6 12 3.5c2 1.1 3.8 3.1 3.8 5.5 0 2.2-1.4 4-3.8 4z"/><path d="M12 17.5c-1.8-.2-3.2-1.2-4-2.8M12 18.5c1.8-.2 3.2-1.2 4-2.8"/>',
  opening:
    '<path d="M12 21v-7"/><path class="t" d="M6.5 6.5c0 4.5 2.3 7.5 5.5 7.5s5.5-3 5.5-7.5c-1.8.6-3 1.8-3.6 3.2C13.4 7.6 12.8 5.6 12 4c-.8 1.6-1.4 3.6-1.9 5.7-.6-1.4-1.8-2.6-3.6-3.2z"/><path d="M12 18.5c-1.6-.2-2.8-1-3.5-2.3"/>',
  bloom:
    '<path d="M12 21v-5.5"/><path class="t" d="M12 3.8c1.6 0 2.6 1.4 2.4 2.9 1.4-.6 3 .1 3.4 1.6.5 1.5-.4 2.9-1.8 3.2 1 1.1 1 2.8-.3 3.7-1.3.9-2.9.4-3.7-.8-.8 1.2-2.4 1.7-3.7.8-1.3-.9-1.3-2.6-.3-3.7-1.4-.3-2.3-1.7-1.8-3.2.4-1.5 2-2.2 3.4-1.6C9.4 5.2 10.4 3.8 12 3.8z"/><circle class="f" cx="12" cy="10.2" r="1.7"/>',
  map:
    '<path class="t" d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5z"/><path class="o" d="M9 4.5v13M15 6.5v13"/>',
  pin:
    '<path class="t" d="M12 21c-3.6-4-5.8-7.4-5.8-10.6a5.8 5.8 0 0 1 11.6 0C17.8 13.6 15.6 17 12 21z"/><circle class="o" cx="12" cy="10.2" r="2.1"/>',
  globe:
    '<circle class="t" cx="12" cy="12" r="8.5"/><path class="o" d="M3.5 12h17M12 3.5c-2.6 2.4-3.8 5.2-3.8 8.5s1.2 6.1 3.8 8.5c2.6-2.4 3.8-5.2 3.8-8.5S14.6 5.9 12 3.5z"/>',
  rose:
    '<circle class="t" cx="12" cy="10" r="7"/><path d="M7.6 11.2a4.4 4.4 0 0 1 8.8 0M9.4 8.6a2.6 2.6 0 0 1 5.2 0M11 6.5h2"/><path d="M10.5 17v4.5M13.5 17v4.5"/><rect class="f" x="18" y="17.5" width="1.8" height="1.8"/><rect class="f" x="18" y="20" width="1.8" height="1.8"/>',
  butterfly:
    '<path class="t" d="M11.2 11.5C9.6 6.6 6.4 4.2 4.2 5.2c-1.9 1 .2 5.8 7 6.3zM12.8 11.5c1.6-4.9 4.8-7.3 7-6.3 1.9 1-.2 5.8-7 6.3zM11.2 12.8c-4.6.8-6.4 3.8-5.2 5.6 1.2 1.6 4.2.2 5.2-5.6zM12.8 12.8c4.6.8 6.4 3.8 5.2 5.6-1.2 1.6-4.2.2-5.2-5.6z"/><path d="M12 9.5v8.5M12 9.5c-.4-1.6-1.3-2.7-2.5-3.2M12 9.5c.4-1.6 1.3-2.7 2.5-3.2"/>',
};

export type GlyphName = keyof typeof glyphs;

/* Section emblems: larger medallions for section entries and empty states.
   64 × 64, an arched or round frame, a whiplash motif and the Monet palette.
   Colours are theme tokens so they follow the site (and Simple View). */
const frame =
  '<path d="M32 4.5c-11 0-19.5 8.6-19.5 19.6V59.5h39V24.1C51.5 13.1 43 4.5 32 4.5z" fill="var(--ne-bg)" stroke="var(--ne-line)" stroke-width="1.4"/>' +
  '<path d="M32 8.3c-8.9 0-15.8 7-15.8 15.9v31.5h31.6V24.2C47.8 15.3 40.9 8.3 32 8.3z" fill="none" stroke="var(--ne-line)" stroke-width=".8" stroke-opacity=".55"/>';

export const emblems: Record<string, { title: string; tone: 'green' | 'olive' | 'blue' | 'sand' | 'rose'; art: string }> = {
  community: {
    title: 'Community',
    tone: 'blue',
    art:
      frame +
      // two figures under the arch, shoulders joined by a vine
      '<circle cx="25" cy="27" r="5" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1.4"/>' +
      '<circle cx="39" cy="27" r="5" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.4"/>' +
      '<path d="M15.5 50c1.2-8 5-12 9.5-12s7 3 7 6c0-3 2.5-6 7-6s8.3 4 9.5 12" fill="none" stroke="var(--ne-line)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M18 55.5c4.6-2.8 9.3-2.8 14 0 4.7-2.8 9.4-2.8 14 0" fill="none" stroke="var(--ne-accent)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M32 44c0-4 1.6-7 4.6-9" fill="none" stroke="var(--ne-accent)" stroke-width="1.2" stroke-linecap="round"/>' +
      '<path d="M36.6 35c-.4 2 .4 3.4 2.3 4-.1-2-1-3.4-2.3-4z" fill="var(--ne-accent)"/>' +
      '<circle cx="32" cy="15" r="1.4" fill="var(--ne-accent)"/>',
  },
  cocreate: {
    title: 'Co-create',
    tone: 'olive',
    art:
      frame +
      // two stems spiral into one bud
      '<path d="M22 56c0-9 4-14 10-18M42 56c0-9-4-14-10-18" fill="none" stroke="var(--ne-line)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M32 38c-6.5-1.5-9.5-6-9-12 5.8.8 8.8 4.8 9 12z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M32 38c6.5-1.5 9.5-6 9-12-5.8.8-8.8 4.8-9 12z" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.3" stroke-linejoin="round"/>' +
      '<path d="M32 26c-2.6-3-2.6-7.4 0-11.5 2.6 4.1 2.6 8.5 0 11.5z" fill="var(--ne-accent)" stroke="var(--ne-line)" stroke-width="1.2"/>' +
      '<path d="M22 47c-3.2-.4-5-2.3-5.2-5.4 3 .3 4.8 2.2 5.2 5.4zM42 47c3.2-.4 5-2.3 5.2-5.4-3 .3-4.8 2.2-5.2 5.4z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1"/>',
  },
  toolkit: {
    title: 'Toolkit',
    tone: 'green',
    art:
      frame +
      // a wrench with a climbing vine, after plate 39's seed stems
      '<g transform="translate(5.4 9) scale(1.9)"><path d="M14.2 5.8a4.2 4.2 0 0 0 4.9 5L10.3 19.6a2.1 2.1 0 0 1-3-3L16.2 7.7a4.2 4.2 0 0 1-2-1.9z" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></g>' +
      '<path d="M19 55c2.5-3 6-4 8.5-7.5s1-7 4.5-9.5 6-1.5 8-5" fill="none" stroke="var(--ne-accent)" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M26 49c-4 .6-6.6-1-7.6-4.4 3.8-.4 6.4 1 7.6 4.4zM33 38.5c.4-3.6 2.6-5.8 6.2-6.4-.2 3.6-2.4 5.8-6.2 6.4z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1"/>' +
      '<circle cx="40" cy="33" r="1.6" fill="var(--ne-accent)"/><circle cx="32" cy="14.5" r="1.4" fill="var(--ne-accent)"/>',
  },
  resources: {
    title: 'Resources',
    tone: 'sand',
    art:
      frame +
      // a lily-bud map pin over a winding path
      '<path d="M17 54c5-3.5 9-3 12-1s7 2.5 10 0 6-3 8-2" fill="none" stroke="var(--ne-accent)" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="2.2 2.6"/>' +
      '<path d="M32 47c-6.5-7-10-12.6-10-17.6a10 10 0 0 1 20 0c0 5-3.5 10.6-10 17.6z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1.4"/>' +
      '<path d="M32 36c-3.4-1.6-4.8-4.4-4-8 3 1 4.4 3.8 4 8zM32 36c3.4-1.6 4.8-4.4 4-8-3 1-4.4 3.8-4 8z" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.1"/>' +
      '<path d="M32 36c-1.6-3-1.6-6.4 0-9.6 1.6 3.2 1.6 6.6 0 9.6z" fill="var(--ne-accent)"/>' +
      '<circle cx="32" cy="14.5" r="1.4" fill="var(--ne-accent)"/>',
  },
  showcase: {
    title: 'Showcase',
    tone: 'rose',
    art:
      frame +
      // a poppy on a whiplash stem, after plate 29
      '<path d="M32 56c0-5-3.5-8-1.5-13.5S34 36 32 31" fill="none" stroke="var(--ne-line)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M32 32c-7.5 0-11.5-4.4-11.5-10.4 0-3 2-5.2 4.5-5.2 3.2 0 5.4 3 7 6.4zM32 32c7.5 0 11.5-4.4 11.5-10.4 0-3-2-5.2-4.5-5.2-3.2 0-5.4 3-7 6.4z" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M32 32.5c-3-3-4.2-7-4.2-11 0-3.2 1.8-5.4 4.2-5.4s4.2 2.2 4.2 5.4c0 4-1.2 8-4.2 11z" fill="var(--ne-petal)" stroke="var(--ne-line)" stroke-width="1.3"/>' +
      '<circle cx="32" cy="25" r="2" fill="var(--ne-accent)" stroke="var(--ne-line)" stroke-width="1"/>' +
      '<path d="M31 47c-4.4-.6-7-3-7.4-6.8 4 .4 6.6 2.8 7.4 6.8zM32.6 41c3.8-1.2 5.6-3.8 5.4-7.4-3.4 1-5.2 3.6-5.4 7.4z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1"/>',
  },
  support: {
    title: 'Support',
    tone: 'green',
    art:
      frame +
      // a heart held by a ribbon, two leaves below
      '<path d="M32 44c-8.6-5.4-12.5-10.4-12.5-15.4 0-3.6 2.8-6.4 6.2-6.4 2.6 0 4.8 1.4 6.3 3.8 1.5-2.4 3.7-3.8 6.3-3.8 3.4 0 6.2 2.8 6.2 6.4 0 5-3.9 10-12.5 15.4z" fill="var(--ne-fill2)" stroke="var(--ne-line)" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M17 36c5 1.4 9 .6 12-2.4M47 36c-5 1.4-9 .6-12-2.4" fill="none" stroke="var(--ne-accent)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M32 44v9" fill="none" stroke="var(--ne-line)" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M32 50c-4.4.2-7-1.6-8-5 4.2-.2 6.8 1.6 8 5zM32 50c4.4.2 7-1.6 8-5-4.2-.2-6.8 1.6-8 5z" fill="var(--ne-fill)" stroke="var(--ne-line)" stroke-width="1"/>' +
      '<circle cx="32" cy="15" r="1.4" fill="var(--ne-accent)"/>',
  },
};

export type EmblemName = keyof typeof emblems;

/* Tone → token set used by the emblem layers. */
export const emblemTones: Record<string, Record<string, string>> = {
  green: { bg: 'var(--olive-50)', line: 'var(--green-900)', fill: 'var(--green-400)', fill2: 'var(--olive-100)', accent: 'var(--olive-500)' },
  olive: { bg: 'var(--olive-50)', line: 'var(--green-800)', fill: 'var(--green-400)', fill2: 'var(--blue-200)', accent: 'var(--olive-500)' },
  blue: { bg: 'var(--blue-50)', line: 'var(--blue-900)', fill: 'var(--blue-200)', fill2: 'var(--olive-100)', accent: 'var(--blue-400)' },
  rose: { bg: 'var(--olive-50)', line: 'var(--green-800)', fill: 'var(--green-400)', fill2: '#ecd3c9', petal: '#e2b9ad', accent: 'var(--olive-500)' },
  sand: { bg: 'var(--base-100)', line: 'var(--green-900)', fill: 'var(--olive-100)', fill2: 'var(--green-400)', accent: 'var(--blue-400)' },
};
