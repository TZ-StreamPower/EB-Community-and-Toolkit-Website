# EB Community · WCAG 2.2 AA evaluation and refinements

13 Dec 2026 · Claude Code, for Tony Zhang · branch `claude/project-thread-dto35u` (PR 33)
Version evaluated: **motion version B** (Tony's choice, 13 Dec): navigation is instant; a masked
heading plays only on a page's first visit by link, in Standard View, never with Simple View or
Reduce motion. Checklist used: Codex's 55-row matrix, `docs/codex/living/wcag/criteria.md` (PR 31).

## Why

The site is for people living with EB, which is a disability. Fragile skin and blistering on the
hands make fine pointer work, long typing and repeated taps costly; some people also have low
vision or use voice input or switch access. WCAG 2.2 AA is the international baseline for that
audience. The work below keeps the existing design (copy, illustrations, fonts, palette, layout,
motion) and refines containers, semantics, states and contrast inside it.

## Result in one paragraph

Against the 55 A/AA success criteria, **41 are met on the evidence we collected (12 of them only
after this round's fixes), 3 are met on automated and code checks but still need a person with
assistive technology to confirm** (screen-reader output for 1.3.1 and 4.1.2, voice control for
2.5.3), **and 11 do not apply to this prototype** (no audio, video, live media, sign-in, personal-data
forms, shortcuts or motion sensors). No criterion is known to fail. 20 issues were found and fixed in two
rounds. Automated and pixel checks are evidence, not a conformance certificate: until NVDA,
VoiceOver and a real phone have been used on the full flows, the accurate public wording is
**"Reviewed against WCAG 2.2 AA; automated and manual checks pass; assistive-technology testing pending."**

## How it was checked

| Method | Scope | Tool |
|---|---|---|
| Automated rules (WCAG 2.0–2.2 A/AA tags) | 20 routes × 5 set-ups = 100 page states (Standard 1280 / 390, Simple 390, Largest text 1280, Simple + Largest 390), plus 7 open overlays (menu, account menu, Accessibility drawer, About, Saved drawer, Become a partner, Ask for a change) | axe-core 4.14.1, Chromium |
| Codex regression script, unchanged | 13 routes × 390 / 1280, plus 6 user journeys (grip → maker → back, save, maker offer, pseudonym, partner, Simple View story) | `docs/codex/living/audit.cjs` |
| Reflow and text spacing | 13 routes at 320 × 800, 320 + WCAG text-spacing override, 1280 at 200% root size | Playwright, `scrollWidth − innerWidth` |
| Keyboard walk | 20 routes × 1280 / 390: Tab through every stop, check the focus ring is drawn and the focused control is not covered by the sticky header | Playwright |
| Contrast of text over illustrations | 237 text boxes that axe cannot judge (text on pictures/gradients), both widths: hide the text, screenshot its content box, compare text colour with the **darkest** background pixel | Playwright + canvas |
| Token contrast for control edges and states | inputs, switch, tabs, focus ring, selected states | WCAG relative-luminance formula |
| Motion | grip → detail → maker list → Back → Forward in Standard, Simple and OS reduce, observing every heading reveal | MutationObserver |
| Code review | forms, errors, live regions, dialogs, shortcuts, timers, gestures, language | source |

## What was found and fixed

| # | Issue (before) | SC | Fix (design kept) | After |
|---|---|---|---|---|
| 1 | Simple View button had no name on phones (13/13 pages at 390 px) | 4.1.2 A | Stable name "Simple View" + `aria-pressed`; phone shows "Simple", tick when on | 0 pages |
| 2 | "Skip to main content" opened "This page is not part of the prototype" | 2.4.1 A | Link focuses `<main>` without touching the hash route | 4/4 start pages OK |
| 3 | Shelf spine names did not contain the visible words (6 nodes) | 2.5.3 A | Name = visible title + number; type and position in the description | 0 |
| 4 | Focus could Tab out of open dialogs | 2.1.2 A / 2.4.3 A | One focus manager for all dialogs and drawers: trap, Esc, return to trigger | stays inside, returns |
| 5 | Narrow menu had no Esc, no `aria-controls` | 2.1.1 A / 4.1.2 A | Added both; focus returns to Menu | OK |
| 6 | Page scrolled sideways at 320 px (13/13 pages, up to 50 px) | 1.4.10 AA | Header wraps, pills and row items may shrink | 0/13 |
| 7 | With WCAG text spacing, 13/13 pages scrolled sideways (up to 146 px) | 1.4.12 AA | Same, plus the cost table's notes may wrap | 0/13 |
| 8 | At 200% text, Toolkit scrolled sideways (46 px) | 1.4.4 AA | Status pills wrap inside themselves | 0/13 |
| 9 | Side-panel headings skipped levels (h2 → h4) in Workspace, editor, post page; filter groups | 1.3.1 A | Re-levelled to match grouping; same visual size | — |
| 10 | Community post page had no h1 | 1.3.1 A / 2.4.6 AA | The post title is the page's h1 (card's size kept) | — |
| 11 | All record pages had the same tab title ("Toolkit · …") | 2.4.2 A | Record pages lead with the record's name | e.g. "Adjustable drawing-tool holder · Toolkit · …" |
| 12 | Spine titles and numbers on pictures: 1.2–3.4:1 | 1.4.3 AA | Pale backing behind just the words | ≥ 4.5:1 on darkest pixel |
| 13 | Lede, breadcrumb, eyebrow and inactive page tabs over scenery: 4.1–4.5:1 on the darkest picture spot | 1.4.3 AA | Over scenery use the next darker ink of the same palette | ≥ 4.5:1 |
| 14 | "Prototype data" tag had no fill over pictures | 1.4.3 AA | Near-white fill | ≥ 4.5:1 |
| 15 | Text-field edges 1.8:1 | 1.4.11 AA | Border one step darker in the same grey-blue (#7d8a96) | 3.0–3.4:1 |
| 16 | Reduce-motion switch, off state: knob vs track 1.8:1 | 1.4.11 AA | Same darker track | 3.4:1 |
| 17 | Current page-tab underline 2.8:1 | 1.4.11 AA | olive-700 instead of olive-500 | 4.7:1 |
| 18 | Notices vanished after 4.2 s, even while being read | 2.2.1 A | About 8 s, and held while pointer or focus is on it | — |
| 19 | Heading reveal replayed on every visit, Back/Forward and in Simple View | 2.2.2 A (and project comfort) | Version B rules; switching Simple or Reduce on finishes a running reveal | Simple/reduce: 0 reveals |
| 20 | Sticky header could cover anchor targets | 2.4.11 AA | `scroll-padding-top` | 0 covered stops in keyboard walk |

Status counts: 29 Pass, 15 Fixed (3 of them still to confirm with assistive technology), 11 N/A.

Before-and-after counts: text over pictures failing 4.5:1 went from **45 boxes to 0 of 237**;
axe violations from **15 page states to 0 of 107**; sideways scroll from **27 route-conditions to 0 of 39**.

## All 55 criteria

Status: **Pass** = checked and met on the evidence above · **Fixed** = failed, now met · **N/A** = the
prototype has no content of that kind (re-open if it is added) · **AT** = met by automated and code
checks; needs confirmation with a screen reader or voice control.

### Perceivable

| SC | Level | Status | Evidence / note |
|---|---|---|---|
| 1.1.1 Non-text content | A | Pass | axe image/name rules 0 in 107 states; decorative scenery `alt=""`, spine images hidden, toolkit pictures described; icon buttons named |
| 1.2.1 Audio/video-only | A | N/A | no audio or video files |
| 1.2.2 Captions (prerecorded) | A | N/A | no video |
| 1.2.3 Audio description or alternative | A | N/A | no video |
| 1.2.4 Captions (live) | AA | N/A | no live media |
| 1.2.5 Audio description | AA | N/A | no video |
| 1.3.1 Info and relationships | A | Fixed · AT | heading levels (#9, #10), labelled forms, table headers, lists, landmarks (main, named navs, footer nav); screen-reader listing still to do |
| 1.3.2 Meaningful sequence | A | Pass | DOM order = reading order; shelf, fan and story keep text in order; no positive tabindex |
| 1.3.3 Sensory characteristics | A | Pass | instructions name controls ("Find someone nearby", "Show as list"), never only position or colour |
| 1.3.4 Orientation | AA | Pass | no orientation lock; 390 × 844 and 844 × 390 both usable |
| 1.3.5 Identify input purpose | AA | N/A | no fields collect the user's own personal data (name, email, address); partner sign-up is a single demo button |
| 1.4.1 Use of colour | A | Pass | links underlined; states carry words, a tick or weight as well as colour (Simple View, filters, tabs, review status) |
| 1.4.2 Audio control | A | N/A | no audio |
| 1.4.3 Contrast (minimum) | AA | Fixed | axe 0 violations; 237 text-over-picture boxes ≥ 4.5:1 on their darkest pixel (#12–14) |
| 1.4.4 Resize text | AA | Fixed | 200% root and the site's Largest (150%): no loss, no sideways scroll (#8) |
| 1.4.5 Images of text | AA | Pass | all text is live text; the logo is exempt; story captions are HTML |
| 1.4.10 Reflow | AA | Fixed | 320 CSS px: 0/13 routes scroll sideways (#6); the materials cost table is the only 2-D content and also fits |
| 1.4.11 Non-text contrast | AA | Fixed | field edges, switch, tab marker (#15–17); focus ring blue-800 3 px is 6.3:1 |
| 1.4.12 Text spacing | AA | Fixed | WCAG override at 320 px: no clipping or sideways scroll (#7) |
| 1.4.13 Content on hover or focus | AA | Pass | no custom tooltips; only the browser's own `title` on the prototype tag (exempt). Fan cards enlarge on hover/focus without hiding other content |

### Operable

| SC | Level | Status | Evidence / note |
|---|---|---|---|
| 2.1.1 Keyboard | A | Pass | 40 keyboard walks; all six Codex journeys pass by role/keyboard; shelf: arrows, Home/End, Enter, buttons |
| 2.1.2 No keyboard trap | A | Fixed | dialogs trap on purpose and release with Esc / Close (#4); no other traps |
| 2.1.4 Character key shortcuts | A | N/A | no single-key shortcuts (arrows only inside the focused shelf and tabs) |
| 2.2.1 Timing adjustable | A | Fixed | no session or form time limits; notices held while read (#18) |
| 2.2.2 Pause, stop, hide | A | Pass | nothing moves automatically for more than 5 s; heading reveal < 1 s, once, and off with Simple / Reduce (#19) |
| 2.3.1 Three flashes | A | Pass | no flashing; matrix transition removed from the site (PR 32) |
| 2.4.1 Bypass blocks | A | Fixed | skip link (#2) and landmarks |
| 2.4.2 Page titled | A | Fixed | every route has a unique, specific title (#11) |
| 2.4.3 Focus order | A | Fixed | focus moves to main on page change, into and back out of dialogs, menu Esc returns (#4, #5) |
| 2.4.4 Link purpose (in context) | A | Pass | repeated actions carry the record name (e.g. "Open Adjustable drawing-tool holder", "Remove … from saved") |
| 2.4.5 Multiple ways | AA | Pass | main nav, footer nav, home shelf, Toolkit search and filters, My space |
| 2.4.6 Headings and labels | AA | Fixed | h1 on every page (#10); labels say what the control does (Ask the design team for a change vs Give public feedback) |
| 2.4.7 Focus visible | AA | Pass | 3 px focus ring on every stop in 40 keyboard walks; forced-colours fallback added |
| 2.4.11 Focus not obscured (minimum) | AA | Fixed | 0 stops covered by the sticky header in 40 walks (#20) |
| 2.5.1 Pointer gestures | A | Pass | swipe on the shelf also has Previous / Next / Show as list buttons; no multi-finger gestures |
| 2.5.2 Pointer cancellation | A | Pass | actions fire on click (pointer up); shelf drag can be abandoned |
| 2.5.3 Label in name | A | Fixed · AT | 0 axe findings (#1, #3); confirm with Voice Control / Dragon |
| 2.5.4 Motion actuation | A | N/A | no device-motion input |
| 2.5.7 Dragging movements | AA | Pass | every drag (shelf, fan) has a single-tap alternative |
| 2.5.8 Target size (minimum) | AA | Pass | axe target-size 0 findings; project standard 44 px (52 px in Simple); prototype strip 32–36 px, above the 24 px minimum |

### Understandable

| SC | Level | Status | Evidence / note |
|---|---|---|---|
| 3.1.1 Language of page | A | Pass | `<html lang="en">` |
| 3.1.2 Language of parts | AA | N/A | no passages in another language |
| 3.2.1 On focus | A | Pass | focus never navigates or submits; the shelf only previews |
| 3.2.2 On input | A | Pass | changing a filter or option updates results in place; Simple View is a button, not a hidden side effect |
| 3.2.3 Consistent navigation | AA | Pass | same header, nav order and footer on every page |
| 3.2.4 Consistent identification | AA | Pass | same icon and name for Save, Close, Simple View, Accessibility across pages |
| 3.2.6 Consistent help | A | Pass | Accessibility and Professional support in the same places on every page (account menu, drawer, footer) |
| 3.3.1 Error identification | A | Pass | Create a post and toolkit publish name the field and the problem in text (`aria-invalid`, `aria-describedby`) and keep what was typed |
| 3.3.2 Labels or instructions | A | Pass | visible labels on forms; search fields have a search icon, a label for AT and an example in the placeholder |
| 3.3.3 Error suggestion | AA | Pass | errors say what to do ("Please give your post a title.", "Describe the risk or limit first.", "Tick the box to confirm consent. Nothing is published without it.") and focus moves to the field |
| 3.3.4 Error prevention (legal, financial, data) | AA | Pass | publishing a toolkit needs explicit author consent; drafts never overwrite the public version until confirmed; Reset demo is labelled |
| 3.3.7 Redundant entry | A | Pass | design, version and skill carry through grip → maker → back (`for=r-1&v=v0.1`) |
| 3.3.8 Accessible authentication (minimum) | AA | N/A | no sign-in in the prototype (demo account) |

### Robust

| SC | Level | Status | Evidence / note |
|---|---|---|---|
| 4.1.2 Name, role, value | A | Fixed · AT | 0 axe findings in 107 states; toggles expose `aria-pressed`, menus `aria-expanded`/`aria-controls`, tabs `aria-selected` (#1, #5) |
| 4.1.3 Status messages | AA | Pass | result counts, notices and the shelf position use `role="status"` / polite live regions without moving focus |

## Limits — what this does not show

- No screen reader (NVDA + Firefox, VoiceOver + Safari), no voice control, no switch access, no
  real phone. These are the "AT" rows and should be done before any public conformance claim.
- No testing with people living with EB. The project's own aims (fewer taps, pauses, less hand
  strain) go beyond WCAG and need participants and carers.
- Mock data only. Any real sign-in, uploads, video or downloadable guides re-open the N/A rows.
- Pixel contrast takes the darkest pixel behind each line, which is stricter than needed; it does not
  cover hover states over pictures.

## For the presentation (suggested lines)

- "Accessibility is a requirement, not a layer: we reviewed every page against all 55 WCAG 2.2 A and AA criteria."
- "We kept the design and refined it: 20 fixes, none changed copy, illustrations or fonts."
- "Before: 15 page states with automated failures and 45 text blocks too faint over illustrations. After: 0 and 0."
- "Next: screen-reader and voice-control sessions, and testing with people living with EB."

## Reproduce

`npm ci && npm run build`, serve `dist/`. Codex: `node docs/codex/living/audit.cjs http://127.0.0.1:8771/`
(PR 31). Raw outputs of this round: `docs/claude/wcag-eval/`.
