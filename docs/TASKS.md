# Task list

Two-person split agreed by Tony on 2026-12-09. Owner B is probably Jinwen Liu (James). **To be confirmed.**

Status key: ☐ not started · ◐ in progress · ☑ done

## Gate 0: before any site code

- ☐ Team picks a visual direction (A Greenhouse Window, B Garden Room or C Botanical Editorial) on the design canvas. Owner: whole team.
- ☐ Agree the mock data shapes below (post, need, project, resource, version). Owners: Tony and Owner B.
- ☐ Confirm Owner B.

## Tony (Co-concept & Presentation Lead): visual system and community side

1. ☐ Turn the chosen style into design tokens (colour, type, spacing, status colours, illustration layers)
2. ☐ App shell: global nav, prototype banner, footer, Simple / Standard View, text size, reduced motion, skip link, focus styles
3. ☐ Shared components: button, card, tag, status badge, notice, tabs, dialog, toast, form fields, voice-input entry
4. ☐ Page 01 Homepage
5. ☐ Page 02 Community (browse, search, filter, comment, save, report)
6. ☐ Page 03 Create a Post (four post types, privacy, pseudonym, **maker collaboration off by default**)
7. ☐ Page 09 Showcase & Support
8. ☐ Presentation polish: final illustrations, copy, demo script

## Owner B (probably James): Co-create, Toolkit and data

1. ☐ Shared mock data store behind Flow A and Flow B (one record per need, project and resource, shared by every page)
2. ☐ Page 04 Co-create: Needs Board and Ideas Board with filters
3. ☐ Page 05 Project Workspace: patient-defined goal, Needs / Design / Review / Share, concept versions, feedback, review status
4. ☐ Page 06A Toolkit Library (Find & Use)
5. ☐ Page 07 Toolkit Detail (Overview / Making / Adapt, version history, request adaptation, find a local maker)
6. ☐ Page 06B Contribute & Manage: six record sections, **Public v0.1 kept separate from Draft v0.2**, preview, submit for review, publication consent
7. ☐ Page 08 Resource Hub (filters by country, region and type; mock listings clearly labelled)

## Together, at the end

- ☐ End-to-end test of Flow A: Home → Community → Create a Post → consent → Needs Board → Workspace → feedback and revision → Toolkit record
- ☐ End-to-end test of Flow B: Home → Toolkit Library → Detail → suitability and review status → adaptation request or local maker → Contribute & Manage → preview → submit for review
- ☐ Accessibility pass: keyboard only, Simple View, largest text size, contrast check
- ☐ Responsive check and deployment

## Mock data shapes (to agree in Gate 0)

| Record | Key fields |
|---|---|
| Post | id, type (experience / ask / need / idea), category, title, body, authorId, displayName, visibility, makerConsent (default false), consentScope, highRisk, comments, needId |
| Need | id, postId, title, summary, ownerId, activity, region, skills, status (open / matching / in-project / paused), highRisk, interestedMakerIds, projectId |
| Project | id, needId, goal (patient's own words), goalOwnerId, members (with responsibility, decisionMaker), stage, concepts (versions), feedback, review state, resourceId |
| Resource | id, title, type, activity, authors, projectId, public (published content or null), draft (working content), draftState, publishConsent, history, feedback, related |
| Version (resource content) | version, summary, suitableFor, notSuitableFor, files, materials, steps, risks, review state, reviewNote, changeSummary |

Review states used everywhere: Concept · Review pending · Professional review · Reviewed. All simulated in the prototype.
