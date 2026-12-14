**[PPT 组员入口 · 最新逐页说明、截图、图解及取图指南](team/README.md)**

**[新版黑白讲稿与 PPT 交接](print/README.md)**　演示使用预览 B。以下 A 版为历史资料。

# D14 · Pitch handoff / 13 December 2026

**Use this set for slides 8–15.** Jiaying 01–03 / 7 min → Tony 04–06 / 7 min. No changes to the product or deployment. Older Tony notes and D12–13 results are historical. The selected demo is [Preview A](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit?q=grip), source 90d02df, deployment f99c2c9. Preselect 001. Local snapshot verified. Check public reachability before presenting.

| Who | Open first | Supporting material |
|---|---|---|
| Tony + Jiaying | [Bilingual script](Script.md) · [Word](Tony-Pitch-EN-ZH.docx) | [Timed read](Timing.md) · [Synthetic pacing audio](Rehearsal.mp3) |
| Yichen + Yiran | [Eight slides](Strategy.md) | [Image files](assets) · [Three-way exchange](Exchange.svg) · [Local adaptation](Loop.svg) · [Accessibility](Access.svg) |
| Team | [Feedback](Feedback.md) · [Word](Tony-Feedback.docx) | [35-page book](Tony-Pitch-Book.pdf) · [Decision history](Evidence.md) |

## Screenshot index

JPEG exports preserve the original viewport or full page. Standard capture width 1440, height 960 before full-page expansion. Chromium with reduced motion. These are prototype data. Mobile evidence is separately sourced.

| Topic | Filenames in assets | State |
|---|---|---|
| Visual history | early, b3b3767, 12d048d, illus | Local builds of 0609898, b3b3767, 12d048d, 0e70625 respectively |
| Alternate directions | v2, v3 | gh-pages /v2/ Nouveau, /v3/ Glasgow |
| Current home | preview-a11y | Preview A home |
| 08 / 15 | art, partners | Showcase, first work and full page |
| 09 | post, privacy | community/new?type=need, pseudonym selected before privacy still |
| 10 | needs, project | co-create?board=needs and co-create/projects/pr-1 |
| 11 | library, search, find, directory, hub, adapt, private | grip results, 001 action, resources, return, unsent dialog |
| 12 | pre-toolkit2-detail, preview-a11y-detail, grip, making, guide, simple | Old and new first screen, 001 full and Making, 005, Simple View |
| 13 | manage, editor | toolkit/manage, toolkit/r-1/manage |
| 14 | before, after | 320 My space reflow from 90d02df docs/claude/screens/d12, distinct from 390 accessible name check |

## Evidence and scope

[Root log](audit.jsonl) and [Preview A log](preview-a11yaudit.jsonl) come from [audit.cjs](../audit.cjs) against a local static copy of gh-pages, 13 Dec. In separate sessions pass the root URL or the URL ending in /preview-a11y/ to the script with Playwright, axe-core 4.14.1 and CHROMIUM_PATH available. The root is expected to flag issues. The two passing journey lines per file cover scripted tasks only.

Sources include the supplied pitch fgtdd, course brief, Claude draft, [meeting notes](../../../meeting-decisions.md), [visual log](../../../design-process.md), [review](../../../peer-review-round-1.md) and linked commits. Original private attachments are excluded. The student pitch is a proposal. Keep funding, local partnerships, licences and actual user outcomes conditional.
