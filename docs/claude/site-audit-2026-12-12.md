# 线上站点自检 · 2026-12-12

基线：main `3e30f56`（PR 27 动效系统），即 gh-pages `2a60003` 部署在根目录的版本。负责人：Claude Code，分支 `claude/project-thread-o266ml`。
范围按 [AGENTS.md](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/codex/toolkit-editorial-handoff/AGENTS.md)：只改 Tony 负责的外壳、首页、Showcase 和共享样式；PR 29 认领的 Toolkit、Resource Hub、seed/types 文件一律未动。
方法：1280×800 与 390×844 两个尺寸逐页截图，自动检查横向溢出、图片 alt、重复 id、点击区尺寸、控制台错误；再手动走首页搜索、导航转场、Simple View、锚点链接。

## 本 PR 已修

| # | 问题 | 改法 | 文件 |
|---|---|---|---|
| 1 | 所有页面的标签页标题都是同一个 “EB Community · Prototype”，读屏和浏览历史分不出页面 | 每页独立标题，如 “Showcase & Support · EB Community (prototype)” | Layout.tsx |
| 2 | 首页 “06 Help people with EB” 和页脚 “Become a partner” 指向 `/showcase#partner`，但转场后统一滚到页顶，看不到合作区 | 换页后有锚点就滚到该区块并把焦点放上去，没有才回页顶 | Layout.tsx |
| 3 | Simple View 下 “A living archive” 仍是图片书架，书脊文字竖排 | Simple View 默认显示为列表，仍可切回书架（SpineShelf 新增 `startAsList`，默认 false，Motion Playground 不受影响） | SpineShelf.tsx, Home.tsx |
| 4 | Simple View 隐藏图片后，“Community updates” 左半屏空白 | Simple View 下改单栏 | Home.tsx, app.css |
| 5 | 手机首页 6 张入口卡都是整宽大图，首页长 5582px | ≤600px 时缩略图在左、文字在右，首页降到 4192px | Home.tsx, app.css |
| 6 | 手机顶部原型提示条三行，占 118px | 手机上用短句 “Prototype · mock data, not medical advice” | Layout.tsx, app.css |
| 7 | 页脚链接点击区只有 20px（CONTRIBUTING 要求 ≥44px）；“Community guidelines” 跳到社区信息流，“Privacy & consent” 打开标题为 “About this demo” 的弹窗 | 页脚链接与按钮 44px；两项都打开同一说明弹窗，标题改为 “About this demo, privacy and consent” | Layout.tsx, app.css |
| 8 | 首页文案：“Which session do you want to explore first?”（应为 section）；三条 “For users, you can…” 语法别扭；搜索框写 “Search for anything”，实际只搜 Toolkit | 改为 “Where would you like to start?”，三条按角色重写，搜索提示如实写 “Search solutions and making guides” | Home.tsx |
| 9 | Showcase 4 张卡放三列，最后一张孤立成行；第 1、3 张是同一场景的镜像版；kicker 换行两次 | 四列一行；按类别各用一张不同场景；kicker 缩为 “Artwork · Example” | Showcase.tsx |

## 未改，需要负责人决定或在别的 PR 处理

| # | 发现 | 建议 | 归属 |
|---|---|---|---|
| A | 首页搜 “grip” 返回 0 条，而 Toolkit 001 正是握套。`searchText` 不含 tags 或同义词 | 把 tags 和常用词（grip、holder、pen、organiser）加进搜索文本；零结果时给 “Did you mean” 或回到全部 | 已在 PR 29 `aeee448` 修复：按记录加关键词，“grip” 返回 001 和 005 |
| B | 同一版块三种叫法：导航 “Toolkit”、页脚 “Solutions & Toolkit”、页面 h1 “Solutions Library”；`/toolkit/manage` 的 h1 也是 “Solutions Library” | 统一为一个名字，manage 页 h1 改为 “Manage toolkits” | Tony 定名 Solutions Library：导航、页脚、首页入口、My space 已统一（本 PR）；manage 页 h1 在 PR 29 改为 “Contribute & manage” |
| C | 页面转场：每次点顶层导航都整屏方块覆盖，约 0.5 秒后才换页，总长约 1 秒。来回切换时偏重，对手部操作成本高的用户尤其明显 | Tony 采纳：本 PR 改为每次访问中首次进入某版块才播放，总时长约 0.4 秒；之后切换为即时 | 已修 |
| D | Showcase 的 4 个 “Meet the creator / View project” 都只弹 “prototype placeholder” 提示，是死胡同 | 链到对应的社区帖或 Co-create 项目 | Tony |
| E | 插画库只有 8 个场景 × 2 版，同一张图在首页、社区、Showcase 反复出现（hang-artwork 共 4 次） | 见下方补图清单 | Tony 出图，Claude 接入 |
| F | Standard 视图下原型条按钮 32px、筛选 chip 36–38px、Create a post 单选 20px，低于 44px（Simple View 已放大） | 统一在 tokens 里定一个最小点击高度 | Tony |
| G | 书架 `anchor 0.36` 让首张卡左边留约 280px 空白；书脊竖排标题被截断 | 首张时 anchor 靠左，或书脊只显示编号、标题放在说明里 | Tony（动效） |

## Midjourney 补图清单 · 非 Toolkit 页面

与 Codex 的 [EB-Midjourney-v2.md](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/codex/toolkit-editorial-handoff/docs/codex/EB-Midjourney-v2.md) 分工：那份管故事版和 Toolkit（A/B/C 编号），本清单只管站点其他位置（M 编号），不重复。
**风格（Tony 12 Dec 已确认）**：交接文档写明 “新艺术运动语言集中在故事插画”，站点其余位置保留现有灰蓝、橄榄绿。所以这里的后缀贴合现有 `scenes/*.webp` 的画风，而不是 Jugendstil 石版画。若 Tony 希望全站统一成 Jugendstil，把后缀换成 v2 那份的即可。
交付：WebP，质量约 80，放 `public/illustrations/scenes/`，Tony 在 `illustrations.ts` 加 key 后由 Claude 接入，旧图保留作后备。

通用后缀：

```text
Contemporary editorial illustration, flat gouache with fine dark contours, muted grey-blue and sage with olive and warm terracotta accents, soft paper grain, calm natural light, full bleed --ar 4:3 --no lettering, typography, watermark, logo, border
```

| 编号 | 新文件 | 替换位置 | 画面 |
|---|---|---|---|
| M1 | `scenes/handmade-objects.webp` | Showcase “Small objects, personal stories”（现用 share-kit-b） | `Two hands with soft protective wraps arrange small handmade objects, a stitched fabric pouch, a tiny ceramic dish and a woven bracelet, on a sunny windowsill shelf. Objects centred, hands enter from lower left.` |
| M2 | `scenes/writing-guide.webp` | Showcase “Access at uni: a guide”（现用 sofa-chat-b） | `A young adult student writes notes in a notebook at a quiet university library desk, a laptop and a soft wrist rest beside them, tall windows behind. Person on the left third, desk surface clear on the right.` |
| M3 | `scenes/carer-break.webp` | 社区帖 “Carers: how do you get a break?” | `A parent sits alone on a garden bench with a mug of tea in late afternoon light, eyes closed for a moment, a child's backpack resting nearby. Figure centred low, open sky above.` |
| M4 | `scenes/new-class.webp` | 社区帖 “What helps you settle into a new class?” | `A teenager with a light bandage on one hand takes a seat by the window in a bright classroom while a classmate slides a chair over in welcome. Both figures in the middle band.` |
| M5 | `scenes/partner-support.webp` | Showcase 合作区 “Help the next idea take shape”（目前无图） | `A small community workshop table where a volunteer, a maker and a person with EB look at a spool of filament, a fabric sample and a sketch together. Three figures spread evenly, faces visible, warm practical mood.` |

保持人物连续性：Maya 出场时沿用 v2 的设定（低发髻、鼠尾草色开衫、柔软护手）；本表 M1–M5 均不用 Maya，避免与故事版冲突。

## 截图

- [手机首页 390px](screens/site-audit/home-390.jpg)
- [Simple View 首页 1280px](screens/site-audit/simple-home-1280.jpg)
- [Showcase 1280px](screens/site-audit/showcase-1280.jpg)
