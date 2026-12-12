# Toolkit round 2 · status against the review

Claude Code, 2026-12-12. Base: main 3dcac6c. Source: [peer-review-round-2-toolkit.md](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/docs/peer-review-round-2-toolkit.md) (PR #28).
Legend: **Done** in this branch · **Partly** · **Open** (not done) · **Blocked** (needs another owner).

## P0.1 Library

| Item | Status | Where |
| --- | --- | --- |
| Search, activity and Saved visible; type in one place; review in Refine | Done | `ToolkitLibrary.tsx`. Duplicate type chips removed. |
| Empty choices disabled with a count | Done | Activity chips, type and review options. |
| Simple View collapses secondary controls | Done | Refine starts closed in Simple View (`cocreate-toolkit.css`). |
| 001 title links directly; "Explore the drawing grip" | Done | Title is a link; 001 also gets the labelled button. |
| Separate Quick preview; inline next to the trigger on narrow screens | Done | Rail at ≥1100 px, inline `aria-expanded` panel below. |
| Card click no longer selects; Save only saves | Done | |
| Selection announced | Done | Live status in the rail. |
| 005 under 001 as "Read the illustrated guide", explicit ID, own review state | Done | `Resource.guideFor` (r-5 → r-1). Back link on 005. |
| Four steps before the results | Done | Short one-line list under the page tabs. |
| Back restores query, filters, selection and focus | Done | All in the URL; focus returns to the opening link. |
| "drawing", "005", empty, clear | Done | Checked in Playwright, see PR. |

## P0.2 Detail

| Item | Status | Where |
| --- | --- | --- |
| Purpose, limits, review status together, then "What would you like to do?" | Done | `DecisionActions` in `toolkit.tsx`, also in the preview. |
| Pending material review beside the decision | Done | `PendingReviewNote`. |
| Files labelled "Demo file · unavailable" before interaction | Done | Moved to Making; download toast removed. |
| Overview no longer leads with CAD/STL; tabs Overview · Adapt · Making · History | Done | Old `?tab=` links still work. |
| Tab in URL, refresh and Back | Done | |
| Template shown as a separate worksheet; no self-link on r-4 | Done | |
| Draft preview cannot lead to a request | Done | Actions replaced by a notice in preview. |

## P0.3 Local handoff

| Item | Status | Where |
| --- | --- | --- |
| Link carries public ID and version | Done | `localMakerLink(c, res)`. |
| "Finding help for … · v0.1", region, Back to this design | Done | `ResourceHub.tsx` banner; heading says "all regions" until one is chosen. |
| Stale version explained | Done | |
| Zero matches: broaden region or skill, design stays attached | Done | |
| No personal text in URLs; browsing sends nothing | Done | |
| Who sees a request, demo storage, cancel creates nothing | Done | Dialog rewrite. |
| After sending, land on request status under Adapt; reopen shows status first | Done | |

## P1

| Item | Status | Note |
| --- | --- | --- |
| Price subtotals £4.50 / £1.20 / £0.20, unit rate secondary, unknown quantities | Done | `lineCost`, `materialsEstimate`. Manage keeps `materialsTotal` unchanged. |
| Contribution: start new above lists; three routes with audiences | Done | `ToolkitManageList.tsx`. |
| Show original shared goal (consent) | Done | Overview links to Maya's post. |
| "Share what worked" with visibility preview | Partly | Link to Create post with type experience. Create post itself (Tony) does not yet show a preview of the record link. |
| Home wording "What would you like to do?", Co-design → Co-create | Blocked | `Home.tsx` is Tony's and is being changed for the motion system. Hand over after PR 27 merges. |

## Not done here

- Real first-time reviewer sessions (the two prompts). Needs people.
- Story chapters B1–B6 wait for illustrations, see [illustration-replacements.md](illustration-replacements.md).
