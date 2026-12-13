# WCAG 2.2 AA 逐项评估记录 · Accessibility Record

EB Community prototype · 13 Dec 2026 · commit `b9388bb` (PR 33) · motion version B

## 结论 · Result

- 55 条 A / AA 准则 · 55 A/AA criteria
  - 41 达标（其中 12 条经修正）· 41 met (12 after fixes)
  - 3 已修正，待辅助技术确认 · 3 fixed, to confirm with screen reader / voice control
  - 11 不适用 · 11 not applicable (no audio, video, sign-in…)
  - 0 已知不达标 · 0 known failures
- 保留原有设计：文案、插画、字体、配色不变 · Design kept: copy, illustrations, fonts, palette unchanged

## 检查范围 · What we checked

- 107 个页面状态自动扫描 · 107 page states scanned (axe-core 4.14.1): 20 pages × 5 set-ups + 7 dialogs/menus
- 40 次键盘走查 · 40 keyboard walks: 20 pages × desktop / phone
- 237 处插画背景文字逐像素对比度 · 237 text-over-illustration contrast checks (darkest pixel)
- 39 组回流测试 · 39 reflow tests: 320 px, text spacing, 200% text
- 20 项修正 · 20 refinements

## 前后对比 · Before → After

- 自动扫描失败状态 · Page states with automated failures: 15 / 26 → 0 / 107
- 插画上文字对比不足 · Text too faint over illustrations: 45 → 0 / 237
- 窄屏横向滚动 · Sideways scrolling: 27 → 0 / 39
- 跳过导航链接 · Skip link: broken → works on every page
- 转场 · Motion: instant navigation; heading reveal once per page, never in Simple View or Reduce motion

## 局限 · Limits

- 尚未用读屏、语音控制、真机测试 · Not yet tested with NVDA, VoiceOver, voice control, real phones
- 尚未与 EB 用户测试 · Not yet tested with people living with EB
- 对外表述 · Public wording: “Reviewed against WCAG 2.2 AA; automated and manual checks pass; assistive-technology testing pending.”

## 逐项 · Per criterion

| SC | Criterion | Level | Result | Evidence |
|---|---|---|---|---|
| 1.1.1 | Non-text content | A | Pass | axe image/name rules 0 in 107 states; decorative scenery `alt=""`, spine images hidden, toolkit pictures described; icon buttons named |
| 1.2.1 | Audio/video-only | A | N/A | no audio or video files |
| 1.2.2 | Captions (prerecorded) | A | N/A | no video |
| 1.2.3 | Audio description or alternative | A | N/A | no video |
| 1.2.4 | Captions (live) | AA | N/A | no live media |
| 1.2.5 | Audio description | AA | N/A | no video |
| 1.3.1 | Info and relationships | A | Fix applied · AT pending | heading levels, labelled forms, table headers, lists, landmarks (main, named navs, footer nav); screen-reader listing still to do |
| 1.3.2 | Meaningful sequence | A | Pass | DOM order = reading order; shelf, fan and story keep text in order; no positive tabindex |
| 1.3.3 | Sensory characteristics | A | Pass | instructions name controls ("Find someone nearby", "Show as list"), never only position or colour |
| 1.3.4 | Orientation | AA | Pass | no orientation lock; 390 × 844 and 844 × 390 both usable |
| 1.3.5 | Identify input purpose | AA | N/A | no fields collect the user's own personal data (name, email, address); partner sign-up is a single demo button |
| 1.4.1 | Use of colour | A | Pass | links underlined; states carry words, a tick or weight as well as colour (Simple View, filters, tabs, review status) |
| 1.4.2 | Audio control | A | N/A | no audio |
| 1.4.3 | Contrast (minimum) | AA | Fix applied | axe 0 violations; 237 text-over-picture boxes ≥ 4.5:1 on their darkest pixel (#12–14) |
| 1.4.4 | Resize text | AA | Fix applied | 200% root and the site's Largest (150%): no loss, no sideways scroll |
| 1.4.5 | Images of text | AA | Pass | all text is live text; the logo is exempt; story captions are HTML |
| 1.4.10 | Reflow | AA | Fix applied | 320 CSS px: 0/13 routes scroll sideways; the materials cost table is the only 2-D content and also fits |
| 1.4.11 | Non-text contrast | AA | Fix applied | field edges, switch, tab marker (#15–17); focus ring blue-800 3 px is 6.3:1 |
| 1.4.12 | Text spacing | AA | Fix applied | WCAG override at 320 px: no clipping or sideways scroll |
| 1.4.13 | Content on hover or focus | AA | Pass | no custom tooltips; only the browser's own `title` on the prototype tag (exempt). Fan cards enlarge on hover/focus without hiding other content |
| 2.1.1 | Keyboard | A | Pass | 40 keyboard walks; all six Codex journeys pass by role/keyboard; shelf: arrows, Home/End, Enter, buttons |
| 2.1.2 | No keyboard trap | A | Fix applied | dialogs trap on purpose and release with Esc / Close; no other traps |
| 2.1.4 | Character key shortcuts | A | N/A | no single-key shortcuts (arrows only inside the focused shelf and tabs) |
| 2.2.1 | Timing adjustable | A | Fix applied | no session or form time limits; notices held while read |
| 2.2.2 | Pause, stop, hide | A | Pass | nothing moves automatically for more than 5 s; heading reveal < 1 s, once, and off with Simple / Reduce |
| 2.3.1 | Three flashes | A | Pass | no flashing; matrix transition removed from the site (PR 32) |
| 2.4.1 | Bypass blocks | A | Fix applied | skip link and landmarks |
| 2.4.2 | Page titled | A | Fix applied | every route has a unique, specific title |
| 2.4.3 | Focus order | A | Fix applied | focus moves to main on page change, into and back out of dialogs, menu Esc returns |
| 2.4.4 | Link purpose (in context) | A | Pass | repeated actions carry the record name (e.g. "Open Adjustable drawing-tool holder", "Remove … from saved") |
| 2.4.5 | Multiple ways | AA | Pass | main nav, footer nav, home shelf, Toolkit search and filters, My space |
| 2.4.6 | Headings and labels | AA | Fix applied | h1 on every page; labels say what the control does (Ask the design team for a change vs Give public feedback) |
| 2.4.7 | Focus visible | AA | Pass | 3 px focus ring on every stop in 40 keyboard walks; forced-colours fallback added |
| 2.4.11 | Focus not obscured (minimum) | AA | Fix applied | 0 stops covered by the sticky header in 40 walks |
| 2.5.1 | Pointer gestures | A | Pass | swipe on the shelf also has Previous / Next / Show as list buttons; no multi-finger gestures |
| 2.5.2 | Pointer cancellation | A | Pass | actions fire on click (pointer up); shelf drag can be abandoned |
| 2.5.3 | Label in name | A | Fix applied · AT pending | 0 axe findings; confirm with Voice Control / Dragon |
| 2.5.4 | Motion actuation | A | N/A | no device-motion input |
| 2.5.7 | Dragging movements | AA | Pass | every drag (shelf, fan) has a single-tap alternative |
| 2.5.8 | Target size (minimum) | AA | Pass | axe target-size 0 findings; project standard 44 px (52 px in Simple); prototype strip 32–36 px, above the 24 px minimum |
| 3.1.1 | Language of page | A | Pass | `<html lang="en">` |
| 3.1.2 | Language of parts | AA | N/A | no passages in another language |
| 3.2.1 | On focus | A | Pass | focus never navigates or submits; the shelf only previews |
| 3.2.2 | On input | A | Pass | changing a filter or option updates results in place; Simple View is a button, not a hidden side effect |
| 3.2.3 | Consistent navigation | AA | Pass | same header, nav order and footer on every page |
| 3.2.4 | Consistent identification | AA | Pass | same icon and name for Save, Close, Simple View, Accessibility across pages |
| 3.2.6 | Consistent help | A | Pass | Accessibility and Professional support in the same places on every page (account menu, drawer, footer) |
| 3.3.1 | Error identification | A | Pass | Create a post and toolkit publish name the field and the problem in text (`aria-invalid`, `aria-describedby`) and keep what was typed |
| 3.3.2 | Labels or instructions | A | Pass | visible labels on forms; search fields have a search icon, a label for AT and an example in the placeholder |
| 3.3.3 | Error suggestion | AA | Pass | errors say what to do ("Please give your post a title.", "Describe the risk or limit first.", "Tick the box to confirm consent. Nothing is published without it.") and focus moves to the field |
| 3.3.4 | Error prevention (legal, financial, data) | AA | Pass | publishing a toolkit needs explicit author consent; drafts never overwrite the public version until confirmed; Reset demo is labelled |
| 3.3.7 | Redundant entry | A | Pass | design, version and skill carry through grip → maker → back (`for=r-1&v=v0.1`) |
| 3.3.8 | Accessible authentication (minimum) | AA | N/A | no sign-in in the prototype (demo account) |
| 4.1.2 | Name, role, value | A | Fix applied · AT pending | 0 axe findings in 107 states; toggles expose `aria-pressed`, menus `aria-expanded`/`aria-controls`, tabs `aria-selected` |
| 4.1.3 | Status messages | AA | Pass | result counts, notices and the shelf position use `role="status"` / polite live regions without moving focus |

Full record and raw data · 完整记录与原始数据: `docs/claude/wcag-2.2-aa-evaluation.md`, `docs/claude/wcag-eval/` (branch `claude/project-thread-dto35u`)
