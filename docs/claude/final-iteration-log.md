# Final iteration log · website and demo (13 Dec 2026)

Running log for the "Finalize website and final demo" thread. Newest entries at the bottom.
Every deploy keeps the previous site root in a `/pre-*/` folder on `gh-pages`; nothing is overwritten.

| Time (UTC) | Step | Result | Evidence |
|---|---|---|---|
| 04:07 | Merge PR 32 (motion second pass) | merged as `5ebf917` | GitHub PR 32 |
| 04:07 | Merge PR 33 (WCAG 2.2 AA, motion version B) | merged as `cda9ca3` | GitHub PR 33 |
| 04:08 | Build `cda9ca3`, run Codex `audit.cjs` locally | exit 0, 26/26 route × width clean, journeys pass | `docs/codex/living/audit.cjs` (unchanged) |
| 04:09 | Deploy `cda9ca3` to the site root | `gh-pages` `b80e36a`; previous root (main `0766151`, Toolkit round 2) kept in `/pre-final/` | gh-pages log |
| 04:10 | `audit.cjs` on the deployed tree | exit 0, 26/26 clean, journeys pass. `/pre-final/` for comparison: exit 1, 16 findings (expected: pre-WCAG build) | see note 1 |
| 07:05 | P2 naming | Site already says "Toolkit" in nav, footer, home, page titles and headings (PR 32). Script and PPT handoff say "Toolkit". README table fixed (last "Solutions Library"). `handoff/PROMPTS.md` left as a historical record. | grep |
| 07:10 | P2 reciprocity / next workshop | New Showcase section `#next-workshop` "What comes back, and the next workshop": give / get back for members and carers, makers, local partners; proposed next workshop built from Toolkit 001 feedback. Footer link "Next workshop"; partner dialog links to it. Copy matches the script (slides 13 and 15). | `src/pages/Showcase.tsx`, `src/components/Layout.tsx` |
| 07:12 | Checks after P2 | build, oxlint pass; `audit.cjs` exit 0 (26/26 clean); no overflow at 1280/390/320 | |

Note 1. The container cannot open `*.github.io` (network policy), so the "live" audit ran on an exact copy
of the pushed `gh-pages` commit (`git archive origin/gh-pages`) served over HTTP. That is byte-for-byte
what GitHub Pages serves. Someone with a browser should still open the public URL once before the pitch.
