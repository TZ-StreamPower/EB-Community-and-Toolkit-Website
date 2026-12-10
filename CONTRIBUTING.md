# Contributing

## Before you start

- Read [docs/TASKS.md](docs/TASKS.md) and pick a task you own.
- The visual base is v0.2 (light grey-blue, olive accent, deep green headlines) with Tony's illustrations. Don't change colours in page files; ask Tony for a token.
- Owners: **Tony (Shenkang) Zhang** for the shell, styles, illustrations, Home, Community, Create a Post and Showcase; **James (Jinwen Liu)** for data, Co-create, Workspace, Toolkit and Resource Hub. The file-by-file table is in the [shared plan](https://claude.ai/artifact/J8SqmbBuDyyvwnr4ZcfuyL).
- Illustrations: images live in `public/illustrations/` and the slot mapping in `src/data/illustrations.ts` (Tony). Page owners choose which image a slot uses with `sceneUrl()` or `sceneFor()`.
- The page structure follows the latest low-fi (Pages 2–3). Don't change it without the team agreeing.

## Order of work

1. Start each day with `git pull origin main`; say in the 10:00 sync which files you will touch.
2. James's Toolkit and Co-create styles go in `src/styles/cocreate-toolkit.css` (prefix `tk-` or `cc-`), not in `app.css`.
3. Pages are built on top of the shared shell and components. Don't make one-off copies of a shared component; extend the shared one.
4. Merge windows are 13:00 and 20:00 London time. Nothing is merged after Sunday 22:00.

## Branches and pull requests

- One branch per task, named `owner/short-task`, for example `tony/app-shell` or `james/toolkit-detail`.
- Keep pull requests short: one page or one component at a time.
- The other person reviews every pull request before it is merged into `main`.
- In the description, say what changed, how to try it, and any screenshot of a new page.

## Rules every page follows

- All people, organisations, reviews and contact details are mock data and are labelled as prototype.
- No medical advice, no real payments, no real partners.
- Maker collaboration is off by default. Only an explicit opt-in moves a post into Co-create.
- A toolkit draft never overwrites the public version until it is reviewed and the authors confirm publication.
- Works with keyboard only, in Simple View and at the largest text size. Text contrast ≥ 4.5:1, targets ≥ 44 px.

## Development log

Add one line to the log in [docs/design-process.md](docs/design-process.md) when you finish something notable.
