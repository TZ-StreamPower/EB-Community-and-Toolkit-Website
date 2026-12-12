# Nouveau icon set

Owner: Tony. One icon set for the whole site, drawn after Mucha's 1902 *Documents décoratifs* plates and coloured from the site's Monet palette (tokens in `src/styles/tokens.css`).

## Where things live

| What | Path |
|---|---|
| Glyph and emblem drawings | `src/icons/glyphs.ts` |
| `NouveauIcon`, `Emblem` components | `src/icons/index.tsx` |
| Icon styles (tint, filled state, Simple View) | `src/icons/icons.css` |
| Standalone SVGs for Figma and slides | `public/icons/nouveau/glyphs/*.svg`, `public/icons/nouveau/emblems/*.svg` |

`<Icon name="…">` in `src/components/ui.tsx` now draws the Nouveau glyph when one exists, and falls back to the old line icon otherwise. No page needs editing to pick up the new set.

## Using them

- Functional icon: `<Icon name="heart" />`. Active state (liked, saved): `<Icon name="heart" filled />`.
- Section emblem: `<Emblem name="toolkit" size={64} />`. Names: `community`, `cocreate`, `toolkit`, `resources`, `showcase`, `support`.
- Icons take the text colour (`currentColor`). Don't hard-code a colour on an icon; set `color` on the parent.

## Drawing rules (for new icons)

1. 24 × 24 grid, 1.6 stroke, round caps and joins. Must read at 16px.
2. Whiplash line: strokes end in a leaf, bud or curl where the shape allows; no hard square ends.
3. Arched frames: containers use the horseshoe arch, not a square.
4. One tint layer: `class="t"` (16% of the line colour). Solid dots: `class="f"`. Inner detail that should turn light when filled: `class="o"`.
5. Simple View drops the tint, so the line alone must carry the meaning.

## Emblem palette

| Tone | Background | Line | Fills | Accent |
|---|---|---|---|---|
| green | olive-50 | green-900 | green-400, olive-100 | olive-500 |
| olive | olive-50 | green-800 | green-400, blue-200 | olive-500 |
| blue | blue-50 | blue-900 | blue-200, olive-100 | blue-400 |
| sand | base-100 | green-900 | olive-100, green-400 | blue-400 |
| rose | olive-50 | green-800 | green-400, poppy `#ECD3C9` / `#E2B9AD` | olive-500 |

After changing `glyphs.ts`, regenerate the standalone SVGs so Figma and slides stay in step.

## Mackintosh layer: lettering and line skeleton

Mucha supplies the ornament (icons, emblems). Charles Rennie Mackintosh supplies the structure: tall verticals, thin double rules, the 2×2 square cluster and the Glasgow rose. All of it lives in `src/styles/mackintosh.css`, imported once in `src/main.tsx`, so it can be switched off in one line.

- **Lettering:** headings (h1–h3), the brand and kickers use **Federo** (OFL, `@fontsource/federo`), the closest open web font to Glasgow Style lettering. Body text stays Atkinson Hyperlegible for readability. The commercial *Rennie Mackintosh* fonts (CRM Font Co) can replace Federo by changing `--font-letter` only, once a webfont licence is bought.
- **Lines:**
  - Section headings end in a long rule and the square cluster.
  - The header has a thin double rule.
  - Cards have an inner hairline frame, like leaded glass.
  - On wide screens the hero has three rose-topped stems.
  - The footer has a lattice band.
- **New glyph:** `rose` (Glasgow rose).
- **Simple View:** headings switch back to Atkinson Hyperlegible, and all line ornament is hidden.
