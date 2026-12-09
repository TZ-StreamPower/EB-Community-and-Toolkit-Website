# Contributing

## Before you start

- Read [docs/TASKS.md](docs/TASKS.md) and pick a task you own.
- **No site code until the team has chosen a visual direction.** The design canvas is listed in [docs/design-process.md](docs/design-process.md).
- The page structure follows the latest low-fi (Pages 2–3). Don't change it without the team agreeing.

## Order of work

1. Tony pushes the app shell, design tokens and shared components first.
2. Both agree the mock data shapes in TASKS.md before building pages that use them.
3. Pages are built on top of the shared shell and components. Don't make one-off copies of a shared component; extend the shared one.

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
