# EB Community & Toolkit Website

High-fidelity website prototype for the UCL MSc Disability, Design and Innovation group project
**An Inclusive Global–Local Maker Community for People Living with Epidermolysis Bullosa (EB)**
(Future Global Technologies for Disability & Development, FGTDD).

> Share globally. Adapt locally. Innovate collectively.

## Status

| Stage | State |
|---|---|
| Research & concept synthesis, IA, low-fi prototype | Done (team) |
| Meeting review: decisions and open questions | Done: [docs/meeting-decisions.md](docs/meeting-decisions.md) |
| Visual design process: moodboard, material board, assets, storyboard, style tests | Done: [docs/design-process.md](docs/design-process.md) |
| Visual direction | **Soft coast**: light sand base, deep green and deep blue anchors, light blue and green transitions. No texture. |
| Hi-fi framework: all 11 pages, following the grey low-fi (mindmap pages 10–19) | **Built**. Flow A and Flow B click through end to end. |
| Visual polish, real imagery, accent elements from the materials board | Next |

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
```

The app uses hash routing and relative paths, so `dist/` works on any static host (GitHub Pages, Netlify, Vercel).
Demo data is stored in your browser. Use **Reset demo** in the top strip to start again.

## Pages

| # | Page | Route |
|---|---|---|
| 01 | Home | `#/` |
| 02 | Community (+ post detail) | `#/community`, `#/community/:id` |
| 03 | Create a post | `#/community/new` |
| 04 | Co-create: Needs Board / Ideas Board | `#/co-create`, `#/co-create?board=ideas` |
| 05 | Project workspace | `#/co-create/projects/pr-1` |
| 06A | Toolkit: Solutions Library (Find & use) | `#/toolkit` |
| 06B | Toolkit: Contribute & manage (all records in progress, then one record's editor) | `#/toolkit/manage`, `#/toolkit/r-1/manage` |
| 07 | Toolkit detail (public record, `?preview=draft` for the draft) | `#/toolkit/r-1` |
| 08 | Resource Hub | `#/resources` |
| 09 | Showcase & Support | `#/showcase` |
| 10 | My space (saved, liked & supported, co-design projects, my posts; opened from the avatar menu) | `#/me` |

## Demo flows

- **Flow A** (need-led): Community → Create a post (switch on maker collaboration) → Needs Board → Offer help → Workspace → Concept → Review → Document to Toolkit → Submit, approve, consent, publish → Library → Find a local maker.
- **Flow B** (maker-led): Ideas Board → Join as co-designer → Workspace → Prototype concept → Document to Toolkit.
- **Versioning**: Toolkit 001 has public v0.1 and a private working draft v0.2. The draft never replaces the public record until it is reviewed, consent is given, and it is published.

## Ground rules

- The page structure follows the latest grey low-fi (mindmap pages 10–19); the black frames (pages 1–9) are the core structure. The visual layer is added on top. The structure is not redesigned.
- All people, organisations, reviews and contact details in the demo are **mock data, labelled as prototype**. No real medical advice, payments or partners.
- Maker collaboration is **off by default** on every post. Only an explicit opt-in moves a need into Co-create.
- Accessibility is built in: Standard and Simple View, adjustable text size, keyboard navigation, visible focus, ≥4.5:1 text contrast, ≥44 px targets, reduced motion.

## Working together

See [CONTRIBUTING.md](CONTRIBUTING.md) and the task split in [docs/TASKS.md](docs/TASKS.md).

## Team

Jiaying Qiu (Selina) · Tony (Shenkang) Zhang · Yichen Xu (Evelyn) · Yiran Jin (Harper) · Jinwen Liu (James), Co-create, Toolkit and data on the website
