# PR review 02 · Make Toolkit 001 usable from a first visit

**Request changes · PR #23 at 1debf15 · 12 Dec 2026**
For Claude Code and the Toolkit team. Desktop walkthrough of Library → 001 → Adapt → local makers and Contribute & manage. Source review for draft, cost and feedback behaviour. These are reviewer observations and proposed acceptance tests. No participant results or real service delivery are claimed.

## Decision

A visitor who wants to draw again must understand the difference between a solution, its guide, a template, a request and a directory. We already know how these fit together. Put that knowledge into the interface. A successful visit ends when the person can explain what fits, what remains uncertain and who can help, even if they choose to stop.

Keep the existing routes, illustrations, Simple View, saving, opt-in collaboration and review controls. Start with 001 as a worked example. Use existing data and components. Avoid a new wizard, an extra dashboard or a compulsory role selection.

## P0 · First implementation pass

### 1. Lead with the activity and make the destination predictable

In ToolkitLibrary.tsx, five examples get two sets of type filters. “Daily living” has zero. Toolkit 005 is a guide for 001 yet competes with it as a separate answer. Clicking a card selects a preview. “View toolkit” opens a page. “View full toolkit” repeats that decision. The four-step explanation comes after the results.

- Keep search, activity and Saved visible. Put type in one place and move review filters into Refine. Disable empty choices with a count. In Simple View collapse secondary controls by default.
- Give the 001 title a direct link labelled “Explore the drawing grip”. Keep a separate “Quick preview” button on wide screens. On narrow screens expand it adjacent to the trigger. Save must only toggle Save. Retain visible keyboard focus and announce selection.
- Link 005 under 001 as “Read the illustrated guide”. Keep 005 independently searchable and link it back to its parent. Use an explicit optional related ID. Do not infer relationships from titles or merge their review states.
- Test “drawing” and “005”, empty results, clearing filters and Back. Restore query, selection and focus. A keyboard user can open the grip without finding the preview rail.

### 2. Make the first decision about fit

In ToolkitDetail.tsx the suitability section is useful. Immediately afterwards Overview leads with CAD/STL and prices. The first action promised by the Library is checking fit. The next action it describes is Adapt, yet Making appears first in the tabs.

- Keep purpose, limitations and review status together. Follow with “What would you like to do?” Route “Ask the design team for a change” to the existing private request, “Find someone nearby” to the directory and “See how it’s made” to Making. Give each one line explaining the outcome. Put technical files in Making, retaining existing deep links and history. Use the same actions in the preview.
- For 001 surface the pending material review beside the decision. Label placeholders “Demo file · unavailable” before interaction. The existing Download toast arrives too late. A reviewed worksheet must never confer approval on the grip.
- In Adapt, identify the template as a separate worksheet. Preserve a route back to the source. Suppress the self-link when the current record is r-4. Keep the selected tab in the URL and support refresh and Back.
- Pass when a visitor can find the limitation and request help without opening a file, and a maker can still reach files directly. A draft preview must not lead to a request for an unpublished version.

### 3. Preserve the object across the local handoff

The tested link opens #/resources?type=maker&q=3D%20printing. Two examples appear across all countries. The skill survives. The grip identity and version disappear. “Local” overpromises before a region is chosen.

- Extend localMakerLink in src/components/toolkit.tsx and ResourceHub.tsx. Carry public record ID and version alongside skill. Resolve against public data only. Show “Finding help for Adjustable drawing-tool holder · v0.1”, an optional region selector and “Back to this design”. Keep standalone directory visits working. If the version is stale, explain and link to the current public record.
- At zero matches let the user broaden region or change skill independently. Keep the design attached. Do not put personal notes in URLs. Browsing sends nothing. Explain who sees a private request before submission and label demo storage. After submission land on the existing request status under Adapt. Reopening should show that status before another send.
- Pass when Back restores Adapt, a copied public link contains no private text, and cancelling a request creates nothing. Test with no region, a matching region and zero results.

## P1 · Remove misleading cues and make contribution legible

1. **Price transparency.** Overview’s “Est.” shows £0.30, £1.20 and £0.10 against a £5.90 total. Reuse ToolkitManage’s line calculation. Show £4.50, £1.20, £0.20 as subtotals, with unit rates in secondary text. Label this a materials estimate. Test fractional and unknown quantities before relying on parseFloat. Show unknown totals explicitly.
2. **Contribution.** ToolkitManageList.tsx puts “Start a new record” after maintenance lists. Move it above them. Explain “New designs start in Co-create” and identify the goal owner’s approval step. Link eligible projects to their workspace. Keep feedback on an existing solution in its detail page. Name the audience for public feedback and private requests separately. Check a first-time user with no records and a returning editor with v0.2. Editing must leave public v0.1 intact until review and consent.
3. **Community return.** On the solution show the original shared goal when consent allows. Offer “Share what worked” with a visibility preview. Do not copy private adaptation notes into a post. Use a single vocabulary across Home and the destination. Replace “Which session do you want to explore first?” with “What would you like to do?” and align Co-design with Co-create.

## What to show in the next PR

Run npm run build. Capture the same task at 390 and 1280 px, Standard and Simple, keyboard and touch. Include one zero-result recovery and one cancelled request. Check at 200% zoom. Report any unresolved failures.

Give a first-time reviewer this prompt without naming tabs. “You want to draw with your own pens. You have no printer. Find out what is still uncertain, who could help nearby and how to ask for a change privately.” Record first click, backtracks, assistance, expected recipient and whether they think anyone was contacted. Repeat with “You have improved the grip and want to propose a change without replacing the published design.” A wrong recipient or unintended publication blocks sign-off.

Basis: docs/meeting-decisions.md (03:15–08:15 and 29:00–35:30), docs/peer-review-round-1.md items 15–21, src/pages/Toolkit*.tsx, src/components/toolkit.tsx and src/data/seed.ts. Treat this as a proposed second round, not a new team decision.
