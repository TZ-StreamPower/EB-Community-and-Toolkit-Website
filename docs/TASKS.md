# Task list (final plan, 10–14 Dec)

Two-person split, confirmed by Tony on 10 Dec:
- **Tony (Shenkang) Zhang**: visual system, illustrations, community side.
- **James (Jinwen Liu)**: data, Co-create and Toolkit.

The full plan, in Chinese, is the shared doc: [EB 网站并行开发需求文档与执行甘特图](https://claude.ai/artifact/J8SqmbBuDyyvwnr4ZcfuyL). It has the file ownership, the bitmap slot list, every task's time slot and done criteria, and the Gantt chart. This file is the short checklist. Times are London time.

Status key: ☐ not started · ◐ in progress · ☑ done

## Base

- ☑ Visual direction: v0.2 light grey-blue base, olive accent, deep green headlines, no gradients (`snapshot/v0.2-greyblue-olive`)
- ☑ Illustrations from Tony filled in; landscapes and plants as faded background (PR 3, `snapshot/v0.3-illustrations`)
- ☑ Mock data shapes agreed (see the table at the end)
- ☑ Owner B confirmed: James (Jinwen Liu)

## Tony

| # | Task | Files | When |
|---|---|---|---|
| ☑ T0 | Merge illustrations (PR 3), create James's style file `src/styles/cocreate-toolkit.css` | `src/main.tsx`, `src/styles/cocreate-toolkit.css` | done 10 Dec 00:20 |
| ☑ T0b | `.github/CODEOWNERS` (James = `@liujinwen38-jpg`); protect `main` in Settings → Branches | `.github/CODEOWNERS` | done 10 Dec |
| ☐ T1 | Home bitmaps: hero focus, six entry cards, community updates image, scenery not covering search | `Home.tsx`, `app.css` | Thu 09:30–11:00 |
| ☐ T2 | Community post images checked one by one; large image on post detail | `Community.tsx`, `PostDetail.tsx` | Thu 11:00–13:00 |
| ☐ T3 | Create a Post: type cards, image upload preview, voice entry, privacy (maker collaboration off by default), draft saved | `CreatePost.tsx` | Thu 14:00–17:00 |
| ☐ T4 | Scenery layer: opacity, fade, plant positions, hidden in Simple View and on narrow screens, AA contrast | `Layout.tsx`, `app.css` | Thu 17:00–19:00 |
| ☐ T5 | Showcase: card images, creator profile, support types, "concept only, no transactions" | `Showcase.tsx` | Fri 09:30–12:30 |
| ☐ T6 | Shell: nav state, footer, accessibility drawer, 404 | `Layout.tsx`, `NotFound.tsx` | Fri 13:30–15:30 |
| ☐ T7 | Review James's pages (comments in PRs only), add tokens he asks for | `tokens.css` | Fri 15:30–18:00 |
| ☐ T8 | Midpoint merge, snapshot `v0.4-midpoint` | — | Fri 20:00 |
| ☐ T9 | Responsive and accessibility pass on Tony's pages | own pages, `app.css` | Sat 10:00–13:00 |
| ☐ T10 | Demo script and slides screenshots | — | Sat 14:00–18:00 |
| ☐ T11 | Feature freeze, snapshot `v0.5-freeze` | — | Sat 20:00 |
| ☐ T12 | Deploy (Vercel or Netlify), test the live link | `vite.config.ts` if needed | Sun 10:00–13:00 |
| ☐ T13 | Rehearsal, backup screen recording | — | Sun 14:00–18:00 |
| ☐ T14 | Final, snapshot `v1.0-presentation` | — | Sun 20:00 |

## James

Toolkit is the key design feature, so it is split screen by screen. Toolkit-only styles go in `src/styles/cocreate-toolkit.css` with a `tk-` or `cc-` prefix.

| # | Task | Files | When |
|---|---|---|---|
| ☐ B0 | Pull `main`, learn `src/data/illustrations.ts` | — | Thu 09:30–10:00 |
| ☐ B1 | Co-create card images checked; high-risk card keeps the "DIY paused" note | `CoCreate.tsx` | Thu 10:00–11:30 |
| ☐ B2 | Workspace: concept banner, v0.1/v0.2 thumbnails, professional review image, state after patient feedback | `Workspace.tsx` | Thu 11:30–15:00 |
| ☐ B3 | 06A Library: combined filters with counts, empty state | `ToolkitLibrary.tsx`, `cocreate-toolkit.css` | Thu 15:00–17:00 |
| ☐ B4 | 06A Library: selected-resource rail, saved resources | `ToolkitLibrary.tsx`, `toolkit.tsx` | Thu 17:00–19:00 |
| ☐ B5 | 07 Detail: image views (keyboard), review status, suitability lists | `ToolkitDetail.tsx` | Fri 09:30–11:00 |
| ☐ B6 | 07 Detail: Making and Adapt tabs, adaptation request state, "find a local maker" with filter | `ToolkitDetail.tsx`, `toolkit.tsx` | Fri 11:00–13:00 |
| ☐ B7 | 07 Detail: version history, feedback dialog | `ToolkitDetail.tsx`, `toolkit.tsx` | Fri 14:00–15:00 |
| ☐ B8 | 06B Manage sections 01–03: validation, files with versions, materials with auto total | `ToolkitManage.tsx` | Fri 15:00–18:00 |
| ☐ B9 | 06B Manage sections 04–06: steps add/move/delete, risk and review state, feedback and revision requests | `ToolkitManage.tsx` | Sat 09:30–11:30 |
| ☐ B10 | Public v0.1 vs draft v0.2: action bar, preview banner, change summary, publish dialog with consent | `ToolkitManage.tsx`, `ToolkitDetail.tsx`, `store/demo.ts` | Sat 11:30–13:30 |
| ☐ B11 | Resource Hub: country empty state, images, safety note on professional support | `ResourceHub.tsx` | Sat 14:00–15:30 |
| ☐ B12 | Data wrap-up: seed copy, both flows' state; bump the storage key if the seed shape changes | `src/data/*`, `store/demo.ts` | Sat 15:30–17:30 |
| ☐ B13 | Joint test of both flows with Tony | — | Sat 17:30–19:30 |
| ☐ B14 | Fixes and rehearsal | own files | Sun 10:00–18:00 |

## Motion Design System (Tony, from 12 Dec)

Playground first, then the live site after Tony's go-ahead (12 Dec). See `docs/motion-system.md`.

| # | Task | Files | Status |
|---|---|---|---|
| ☑ M0 | Frame-by-frame analysis of REF-01 and REF-02, observed vs inferred | `references/motion/` | done 12 Dec |
| ☑ M1 | Motion tokens: A reference, B EB, C accessible, reduced motion | `src/motion/tokens.ts` | done 12 Dec |
| ☑ M2 | Components: matrix transition, de-pixelation, masked type, fan cards, spine shelf | `src/motion/components/` | done 12 Dec |
| ☑ M3 | Motion Playground with replay, pause, slow motion, tuning, device preview, reference clips | `motion-lab.html`, `src/motion/lab/` | done 12 Dec |
| ☑ M4 | Accessibility and performance check | `scripts/motion-check.cjs` | done 12 Dec |
| ☑ M5 | Tony reviews the playground and approves deployment | — | done 12 Dec |
| ☑ M6 | P1 global page transition on the site (not in the work flows) | `Layout.tsx`, `src/motion/site.tsx` | done 12 Dec |
| ◐ M7 | P2 archive shelf on Home done; P3 community stories, P4 components need page owners' agreement | page files | in progress |

## Mock data shapes (agreed)

| Record | Key fields |
|---|---|
| Post | id, type (experience / ask / need / idea), category, title, body, authorId, displayName, visibility, makerConsent (default false), consentScope, highRisk, comments, needId |
| Need | id, postId, title, summary, ownerId, activity, region, skills, status (open / matching / in-project / paused), highRisk, interestedMakerIds, projectId |
| Project | id, needId, goal (patient's own words), goalOwnerId, members (with responsibility, decisionMaker), stage, concepts (versions), feedback, review state, resourceId |
| Resource | id, title, type, activity, authors, projectId, public (published content or null), draft (working content), draftState, publishConsent, history, feedback, related |
| Version (resource content) | version, summary, suitableFor, notSuitableFor, files, materials, steps, risks, review state, reviewNote, changeSummary |

Review states used everywhere: Concept · Review pending · Professional review · Reviewed. All simulated in the prototype.
