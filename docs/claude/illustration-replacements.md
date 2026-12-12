# Toolkit 插画替换清单 · 供 Tony 用 Midjourney 生成

Claude Code，2026-12-12，基线 main 3dcac6c。依据 [Toolkit 交接](../../handoff/CLAUDE-TOOLKIT.md) 与 M6 九张原图（PR #28）。

## 共同要求

- **风格**：细墨线、平涂、暖纸色底、低饱和矿物绿，局部一处橙色焦点（参考 sail）。只借 M6 的构图、线条和用色，场景是当代 EB 社群生活。
- **连续角色**：Maya（二十出头，画画的人，手部有绷带或软护套但不特写伤口）、她的笔、厨房餐桌或工作台；Alex（志愿 maker）。每张同一套服装和道具。
- **纯场景**：图里不要任何文字、字母、标题框或画框。正文全部由 HTML 排版，"文字留白"只要求那块区域画面安静（低对比、无人物、无细节），不要画出空白纸块。
- **交付**：WebP，长边 2400 px，质量 80 左右，用下表新文件名放进 `public/illustrations/story/` 或 `scenes/`。由 Tony 在 `src/data/illustrations.ts` 加 key，页面通过 `sceneUrl()` 接入。图未到时保持现有占位。
- **无障碍**：下表 alt 描述动作；纯装饰图 alt 为空。Simple View 隐藏所有插画，页面不依赖它们传达信息。
- 原书扫描只作参考，不进仓库成品。

## A · 故事版（新增，首轮优先）

位置：Toolkit 001 详情页 `#/toolkit/r-1`，标签页区域之后的 "How Maya kept drawing"（`src/components/ToolkitStory.tsx`）。

| # | 新文件名 / 建议 key | 对应 M6 | 比例与导出 | 构图与主体位置 | 文字留白 | alt |
| --- | --- | --- | --- | --- | --- | --- |
| A1 | `story/maya-everyday.webp` · `storyMaya` | p48 | 4:3，2400×1800。网页按 3:2 至 4:3 裁切，窄屏 3:2 | 傍晚厨房餐桌。Maya 坐在**左下三分之一**，侧身，手握加了握套的细笔在速写本上画。上半部是窗、植物或灯，竖向线条（p48 的白桦）。 | 图片本身不放字，文字在右侧 40% 独立栏。**右边缘约 8% 保持安静**，与文字栏的分隔线衔接。对象位置 `left bottom`，所以左下必须完整。 | Maya at her kitchen table in the evening, drawing in a sketchbook with a pen in a padded holder. |
| A2 | `story/making-it-hers.webp` · `storyMakingHers` | p34 | 2:1，2400×1200。宽屏整幅铺满；窄屏裁成 3:2，保留左侧 60% | 一张连续画面。Maya 和 Alex 在社区工作台，**主体全在左侧 45%**：Maya 试握套、调角度，Alex 拿着打印出的套筒。远景可有 3D 打印机。 | **右下约 55% 宽 × 下 60% 高**会被两块阶梯形纸色文字块盖住：这块区域只画低对比的墙面、桌面或水纹肌理，不放人物、手、工具。上方 20% 可留天空或窗光。 | 装饰性，alt 为空（同一节文字已讲完动作）。若改成信息图再补 alt。 |

## B · 后续故事节（第二轮，按 M6 表）

尚未接入页面，先备图。每节一个决定，文字仍由 HTML 排版。

| # | 文件名 | 对应 M6 | 比例 | 构图 | 文字留白 |
| --- | --- | --- | --- | --- | --- |
| B1 | `story/what-gets-in-the-way.webp` | p13 | 3:2，2400×1600 | 动作在**上半部**：胶带缠笔、换笔、停下来揉手 | **下方 40%** 安静，放纸色矩形 |
| B2 | `story/talking-with-a-maker.webp` | p31 | 3:2 | 两人对话在**左下**，中间是一张手写目标纸 | **右上 40%×45%** 安静 |
| B3 | `story/making-together.webp` | p26 | 21:9，2400×1030 | 横向动作带：三个原型从左到右排开，两双手在比较 | 上下两条各约 20% 高安静，夹住画面 |
| B4 | `story/sharing-back.webp` | p36 | 2:1 | 连续群像：社群聚会，有人举起画作 | **中部横向约 25% 高**的安静带，让文字带穿过 |
| B5 | `story/quote-frame.webp` | p24 | 4:5，1920×2400 | 两侧植物或窗框形成框景 | **中间约 45% 宽竖向窄栏**完全安静，放一句短引语 |
| B6 | `story/chapter-break.webp` | bridge | 21:9 | 水面排线、桥、远近层次，无人物 | 无文字，装饰性，alt 空 |
| B7 | 配色参考 | sail | — | 社群集会的一处橙色焦点（如一面旗或一块布） | 用作 B4 配色，不单独出图 |

## C · 现有 Toolkit 图位替换

现有 `scenes/*-a/-b.webp` 多为约 500×250 的小图，放大后发糊，而且 001 的 "Parts" 用的是共同画草图，内容不符。

| # | 新文件名 | 替换 | 页面位置 | 比例 | 构图 | alt |
| --- | --- | --- | --- | --- | --- | --- |
| C1 | `scenes/grip-side.webp` | `grip` | 工具库 001 缩略图（1:1 裁切）；001 详情图集 "Side view"；首页案例 | 4:3，主体居中，**能被 1:1 中心裁切** | 握套与笔的侧视，速写本作背景，暖纸色 | A pen in the adjustable holder, seen from the side, on a sketchbook. |
| C2 | `scenes/grip-in-use.webp` | `gripAlt` | 001 图集 "In use"；首页 "tested at home" | 4:3 | 手握笔画画，手部只露手背与握套 | A hand drawing with a pen held in the padded holder. |
| C3 | `scenes/grip-parts.webp` | 001 图集中的 `sketch` | 001 图集 "Parts" | 4:3 | 平铺分解：套筒、可拆软包、两根松紧带、三支不同粗细的笔 | The holder's parts laid out: sleeve, removable soft wrap, two elastic bands and three pens. |
| C4 | `scenes/guide-illustrated.webp` | `sketch`（r-5） | 工具库 005 缩略图；005 详情 | 4:3，可 1:1 裁切 | 打开的图解说明书，旁边是大字版和读屏图标 | An open illustrated guide next to a large-print copy. |
| C5 | `scenes/adaptation-worksheet.webp` | `sketchAlt`（r-4） | 工具库 004 缩略图；Adapt 里的“独立工作表”卡 | 4:3，可 1:1 裁切 | 填了一半的目标表格和一支笔，强调这是一张纸，不是产品 | A half-filled goals worksheet with a pen. |
| C6 | `scenes/maker-studio.webp` | `ramp` / `rampAlt` | Resource Hub 本地制作方列表与详情（16:9） | 16:9 | 无台阶入口的社区工作室，门内可见 3D 打印机 | 保持现有：说明无台阶入口 |

## D · 制作步骤图（可选）

Making 标签页三步目前是文字占位。属于技术说明，用平实线稿，不用 Jugendstil 装饰。4:3。

| # | 文件名 | 步骤 | 内容 |
| --- | --- | --- | --- |
| D1 | `steps/001-measure.webp` | Measure your pen | 笔平放在打印的尺寸卡上 |
| D2 | `steps/001-print.webp` | Print the sleeve | 打印床上的套筒 |
| D3 | `steps/001-fit.webp` | Fit the pen | 笔插入套筒，用松紧带固定 |

## 接入顺序

1. A1、A2 到位后，Tony 在 `illustrations.ts` 加 `storyMaya`、`storyMakingHers`，Claude 把 `ToolkitStory.tsx` 里的 `plate` 换成两个 key（各一行）。
2. C1–C5 用新文件替换 `seededScene` 和 001 图集映射（`src/components/toolkit.tsx`、`ToolkitDetail.tsx`），alt 同步更新 `sceneAlt`。
3. B、D 随第二轮故事节一起接入。
