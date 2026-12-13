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
| 07:14 | PR 34 opened (this branch) | Auto mode blocked the merge of a PR that was not on the original list; asked Tony on a decision card. P2 build deployed to `/preview-final/` (root untouched). | gh-pages `6e0430f` |
| 07:20 | P1 slide 11 walk on the root build (version B) | Reset demo works (toast "Demo data reset", storage back to seed). grip → 1 result → open 001 → Find someone nearby → directory keeps design, v0.1 and 3D printing, "contacts no one", "No region chosen yet" → Back to this design (Adapt) → private change dialog opens, Esc closes. Each click answers in under 60 ms; the whole path with 1 s pauses takes about 9 s. Heading reveals: first visits by link only; Back and Forward play none. No page errors. | `final/slide11-walk-root.jsonl`, `final/scripts/walk.cjs` |
| 07:22 | P1 screenshots vs version B | `git diff b9388bb cda9ca3 -- src` is empty, so the pitch stills (taken on Preview B `b9388bb`) show exactly what the root serves. Fresh captures of S11-1…S11-6 differ only by scroll position (≤0.6% pixels where the scroll matched). Stills kept; index now points at the root URL. | pixel diff |
| 07:25 | P1 three AT-pending WCAG rows (1.3.1, 4.1.2, 2.5.3) | Automated proxy on the root build, 13 routes × 1280/390: Chromium accessibility tree saved per page (what a screen reader receives); 1,130 visible controls, 0 without a name; 0 label-in-name mismatches (the only hits are textarea values, which 2.5.3 does not cover); exactly one h1 and no skipped heading level in every main; landmarks banner, main, named navs, footer on every page; 276 controls expose a state (pressed / expanded / selected / checked). **Still needs a person:** NVDA or VoiceOver reading order and announcements on the full flows, and Voice Control / Dragon saying the visible labels. | `final/at-check/`, `final/scripts/atcheck.cjs` |
| 07:30 | P0 offline backup | Single-file build of `cda9ca3` (JS, CSS, fonts inlined; pictures in `illustrations/`), opens from disk with no server. `audit.cjs` route scans 26/26 clean from `file://`; slide 11 walk identical. (The script's journey step uses URL globs written for http, so it stops on `file://`; the walk script covers the same path.) | `/mnt/project-files/eb-hifi/demo-offline/`, `final/scripts/vite.offline.config.ts` |

Note 1. The container cannot open `*.github.io` (network policy), so the "live" audit ran on an exact copy
of the pushed `gh-pages` commit (`git archive origin/gh-pages`) served over HTTP. That is byte-for-byte
what GitHub Pages serves. Someone with a browser should still open the public URL once before the pitch.
