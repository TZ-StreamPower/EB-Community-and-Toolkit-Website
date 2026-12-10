# Handoff · where to pick up on Thursday 10 Dec

Written 10 Dec, 00:20 London time.

## State of the repo

- `main` is the version to demo: the v0.2 base (light grey-blue, olive accent, deep green headlines) with Tony's illustrations. Live preview of the same build: https://claude.ai/artifact/DZ8L56MDn5W88M7RK3eyZy
- Snapshots for rollback: `snapshot/v0.1-framework`, `snapshot/v0.2-greyblue-olive`, `snapshot/v0.3-illustrations` (= `main` today). Tony can turn each into a GitHub Release.
- Closed or archived side branches, kept only as a record and never to be merged:
  - `tony/illustration-assets`: the procedural line-art library, rejected.
  - `tony/zen-matcha` (PR 2, closed): the minimal matcha version, rejected because it was less readable.
  - `tony/greyblue-olive-theme`: merged as v0.2.
- `handoff/` (from PR 1) holds every prompt Tony gave and every reference image, for any other designer or model.
- Run: `npm install && npm run dev`. Build: `npm run build`. Reset demo data with the button in the top strip.

## Plan

- The final split and timetable is the shared doc: [EB 网站并行开发需求文档与执行甘特图](https://claude.ai/artifact/J8SqmbBuDyyvwnr4ZcfuyL).
- The short checklist is in [TASKS.md](TASKS.md).
- Owners: Tony (Shenkang) Zhang, and James (Jinwen Liu).

## First things on Thursday

1. Tony: add `.github/CODEOWNERS` with James's GitHub username, and protect `main` (Settings → Branches: require a pull request, no force push).
2. James: pull `main` at 09:30. `src/styles/cocreate-toolkit.css` is already created and imported for you. Start B1.
3. Tony: start T1 (Home bitmap check).
4. 10:00 sync: each person says which files they will touch today.

## Open questions

- Making-step images on Toolkit Detail and Manage still use placeholders until Tony draws them.
- `care-at-home` and `codesign-video-call` are drawn in a different style from the other scenes. They are used only where professional input is needed. Tony to decide whether to keep them.
- Deployment target (Vercel or Netlify) to decide on Sunday morning.
