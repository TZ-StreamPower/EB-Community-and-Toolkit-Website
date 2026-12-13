# D12 · WCAG 2.2 AA batch 1 (Claude, 13 Dec 2026)

> Update 13 Dec 01:40: Tony chose version B; it is now the only behaviour (no build flag). The full 55-criterion evaluation and the second round of fixes are in [wcag-2.2-aa-evaluation.md](wcag-2.2-aa-evaluation.md).

Implements the first batches of `docs/codex/living/wcag/README.md` and the P0 transition request in
`docs/codex/living/Claude-brief-review.md` (both on `codex/eb-design-log`, PR 31).
Baseline: PR 32 head `b44b9e6` (main `0766151` + motion second pass). Branch `claude/project-thread-dto35u`.
Copy, colours, fonts and illustrations are unchanged. New rules live in `src/styles/a11y.css`.

## What changed, by batch

| Batch | SC | Change | Files |
|---|---|---|---|
| P0 transition | 2.2.2, 2.3.3 (project choice) | **Version A (default):** every navigation is instant, no heading reveal anywhere (first visit, Back/Forward, search, grip → maker). Motion stays only in components the person drives (shelf, fan). **Version B** (`VITE_MOTION=B`): A + masked heading on a page's first visit, by link only, Standard View only. Simple View, site Reduce motion and OS reduce each switch reveals off, and switching one on mid-reveal finishes it. | `src/motion/site.tsx`, `Layout.tsx` |
| P0a skip link | 2.4.1, 2.4.3 | The link no longer goes through HashRouter: it focuses `<main>` and scrolls to it. URL, H1 and history length unchanged; next Tab lands inside main. `scroll-padding-top` keeps the target clear of the sticky header. | `Layout.tsx`, `a11y.css` |
| P0a Simple View toggle | 4.1.2, 2.5.3 | Stable name "Simple View" + `aria-pressed`; on phones the words are visually hidden (still the name) and the button shows "Simple"; 361–440 px icon only so the header stays one row. On state shows a tick and filled colour, not colour alone. | `Layout.tsx`, `a11y.css` |
| P0a menu | 2.1.1, 2.4.3 | Menu button has `aria-controls`; Esc closes and returns focus; links leave the Tab order when closed (unchanged). Footer links are a named `nav`. | `Layout.tsx` |
| P0b reflow | 1.4.4, 1.4.10, 1.4.12 | Codex trial 2, narrowed: header wraps below 38rem, footer items may shrink, tags/status/tab labels wrap inside their pill, `.row` children may shrink with `overflow-wrap: break-word` (no `anywhere` except the cost table below). The remaining 21 px on `/toolkit/r-1` and `/r-5` was the materials cost table in Overview: its cells now use 6 px side padding and may break long price notes below 38rem. No `overflow-x: hidden`, no smaller text. | `a11y.css` |
| P1 shelf names | 2.5.3 | Spine name = the words on the spine, title then number ("Care supplies organiser 002"); type, position and the Enter hint moved to `aria-describedby`. The visible title and number were adjacent spans with no space, so axe read "organiser002"; a space was added. | `SpineShelf.tsx` |
| P1 headings | 1.3.1, 2.4.6 | Workspace side panels and toolkit editor side panels h4 → h2 (siblings of the main column); Toolkit filter groups h4 → h3 (under "Refine"). Same visual size via `.as-h4`. | `Workspace.tsx`, `ToolkitManage.tsx`, `ToolkitLibrary.tsx` |
| P1 modal focus | 2.1.2, 2.4.3 | One `useModalFocus` for Dialog, Accessibility drawer and Saved drawer: focus moves in, Tab/Shift+Tab stay inside, Esc closes, focus returns to the trigger. | `ui.tsx`, `Layout.tsx`, `toolkit.tsx` |

## Evidence (local production build, Chromium headless, Playwright 1.6x, axe-core 4.14.1)

| Check | Before (`b44b9e6`) | After |
|---|---|---|
| Codex `audit.cjs`, 13 routes × 390/1280, reduce | exit 1: `button-name` on 13/13 at 390; `label-content-name-mismatch` home 1/5, Toolkit 1/3 nodes | **exit 0**: 26/26 states no axe A/AA violations, no overflow, no broken images, both journeys pass ([after](d12-audit-after.jsonl), [before](d12-audit-before.jsonl)) |
| 320 × 800 overflow | 13/13 routes, max 50 px | **0/13** |
| 320 × 800 + text spacing | 13/13, max 146 px | **0/13** |
| 1280 + root 200% | 1/13 (Toolkit, 46 px) | **0/13** ([after](d12-reflow-after.jsonl), [before](d12-reflow-before.jsonl)) |
| Skip link from `/`, `/toolkit?skill=3d`, `/toolkit/r-1`, `/toolkit/manage` | lands on "This page is not part of the prototype", URL `#main` | 4/4: URL, H1, history unchanged; focus on main; next Tab inside main |
| Heading reveal, grip → r-1 → Find someone nearby → Back → Forward | Standard and Simple: 1 reveal on every step, Back and Forward included; OS reduce 0 | A: 0 reveals in Standard, Simple, OS reduce. B: 1 per first push in Standard, 0 on Back/Forward, 0 in Simple/reduce |
| Dialog (Showcase › Become a partner): 25 × Tab, 25 × Shift+Tab, Esc | Tab left the dialog (measured) | stays inside; focus returns to "Become a partner" |
| 390 menu: Enter, Esc | no Esc handler (from the code) | closes, focus back on Menu |

Screenshots: [`screens/d12/`](screens/d12/) (`*-before.png` / `*-after.png`: 320 My space header, 390 header with Simple View on, skip link result).
Scripts used: Codex `docs/codex/living/audit.cjs` unchanged; the reflow / skip-link / motion checks are reproductions of README §5 steps 1–2.

## Not done, and not claimed

- No screen reader run (NVDA + Firefox, VoiceOver + Safari), no real device, no forced-colours check beyond the outline rule, no 400% browser zoom pass. Automated results are leads, not conformance. Public wording stays "Reviewed against selected WCAG 2.2 AA criteria".
- Not in this batch: Toolkit filter `fieldset`/`legend`, Toolkit detail H2 restructure, focus return to the catalogue card after Back (already uses `tk-open-<id>`; not re-tested), story page layout (p31/p34/p36), contrast on translucent layers and textures, target sizes on the prototype strip (32–36 px, above the 24 px AA minimum, below the project's 44 px).
- Version B is a build flag, not a site setting; Tony picks A or B, then the other path is removed.
