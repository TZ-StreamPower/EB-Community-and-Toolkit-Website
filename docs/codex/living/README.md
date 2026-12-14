**[PPT 组员入口 · 最新逐页说明、截图、图解及取图指南](pitch/team/README.md)**

**[新版讲稿与 PPT 交接](pitch/print/README.md)**　预览已更新为 B 版。

# EB · Living Design Documentation

**14 Dec · 当前产品基线 main `33e676f` · 部署 `e7d5f0d` · [答辩英文讲稿与切页](Tony-04-06.md) · [D14 答辩交付](pitch/README.md) · [双语讲稿](pitch/Script.md) · [八页叙事](pitch/Strategy.md) · [证据册](pitch/Tony-Pitch-Book.pdf)**　根站未变；#35 已前进到 `9ce340b`，新增 v3–v8 讲稿迭代、运行表和 Q&A Playbook，仍未合并且不改产品代码。#36 仍是未合并的最终验证记录。D01–D18 及旧讲稿保留为历史，当前答辩口径见 D19。

**2026-12-12 · D01–D12 · [D12 无障碍执行规范](wcag/README.md) · [Claude 最新交接](Claude-brief-review.md)**　[英文讲稿与切页提示](Tony-04-06.md) · [任务、服务与资产](Delivery.md) · [回归脚本](audit.cjs)

当前可演示版本为根站 main `33e676f`。本轮重新构建并复跑 `audit.cjs`：13 路由 × 390/1280、26/26 扫描无 axe 命中、横向溢出、坏图或页面异常，两组 journeys 通过。仍未完成 EB 当事人、照护者、读屏/语音控制使用者的真实试用，未完成制造复现、许可确认或真实联系。PPT 使用 #35 的视频时保留根站和静态截图作备用。

## 按决定追溯

| ID / 版本 | 为什么改 | 改动和取舍 | 验证、遗留问题 |
|---|---|---|---|
| D01 · 12/09 · 0609898 | 社群成员应控制谁能接触自己的需求 | 低保真框架分开社区需求和 maker 创意，发帖默认关闭协作 | [会议 29:00–35:30](../../meeting-decisions.md)，当前组合版验证选择化名后协作仍关闭。未验证真实权限 |
| D02 · b3b3767 → e162aad → 3a3b53d | 全站装饰与快速检索争夺注意力 | 灰蓝与橄榄色框架，插画独立映射，留出后续替图空间 | [设计日志](../../design-process.md) 和交接快照。属于设计取舍，缺少用户偏好数据 |
| D03 · #6–22 / #23 · 1debf15 | 预览、维护与找回入口难区分 | 卡片预览、管理列表、My space、隐私表单顺序 | [第一轮 21 项](../../peer-review-round-1.md)。001 当时跳转只传技能，见 D05 |
| D04 · #27 · 3e30f56 | 首页需要可探索的内容入口 | 动效与书架进入 main，增加运动及键盘操作成本 | [动效说明](../../motion-system.md)。本轮仅测 reduced motion，常规动效仍需实机复查 |
| D05 · #28 · 0dc6c13 | 找人时丢失方案，访客要自己猜收件人 | [第二轮评审](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/0dc6c1332e3e9c2a10ff519792667ab27de37062/docs/peer-review-round-2-toolkit.md) 定义适用性、私下求助、找人和制作三条路径 | 文档 PR，执行证据见 D06–D09 |
| D06 · #29 · 1e820f5 | 先判断是否适合，保留自主选择 | 关联 005、三种行动、地区目录带公开版本，故事独立可跳过 | 初次走查两宽度均到达带 r-1 和 v0.1 的目录。两幅共用占位图。分享前记录链接预览待补 |
| D07 · #29 · aeee448 | 输入 grip 找不到握柄，管理页标题混淆 | 加日常词，标题改为 Contribute & manage | [原分支运行记录](aeee448.jsonl) 两宽度通过 grip 查找及下方路径。定位名称仍待修 |
| D08 · #30 · 63114b4 | 页面标题重复、合作锚点错位、简易模式保留装饰 | [Claude 自检](../../claude/site-audit-2026-12-12.md) 涉及页面标题、锚点、列表和页脚 | 已合入 main。Claude 自检和本轮独立测试分开记录。进入合作弹窗已复核，锚点焦点另测 |
| D09 · 12/12 23:18 · 本地组合 | 确认并行开发可一起演示 | 以 aeee448 为底叠加 main 的外壳，和 63114b4 相比仅有 #29 的九个 src 文件差异 | [组合运行记录](integrated.jsonl)。构建通过，任务通过，扫描退出码 1。未部署 |
| D10 · 23:20 · #29 b31a830 | Claude 已合入 #30，需要确认演示基线 | 切页说明更新到 b31a830，保留早期备用截图 | git diff 对比实测工作区，差异仅 4 个 Claude 文档及截图。应用代码、依赖和资源相同。沿用 D09 结果，未重复计数 |
| D11 · main 0766151 | Tony 认为转场出现的场景奇怪 | 复测握柄到目录，建议普通导航即时切换，画册局部动效单独比较 | 默认与 Simple 均出现矩阵，系统 reduce 未显示。三次保留 ID 和版本。[复现与优先级](Claude-brief-review.md)，待 Claude 修改 |
| D12 · 2026-12-12 · main 0766151 | 让 EB 用户能少操作、放大阅读、从故事进入具体方案，保留现有插画与内容 | Codex 新增 [AA 规范](wcag/README.md)、[逐项验收](wcag/criteria.md)、[39 组数据](wcag/measurements.csv) 和 Slide 6A。Claude 下一轮先改共享导航与排版 | 跳转误入缺页。320px 溢出 13/13，临时试验二常规 0/13，增距仍 2/13。未改产品，待独立复验 |

## A · 无障碍结果与复测

每个版本独立运行 13 条路由 × 390/1280 × 900 CSS px，标准视图、减少动态效果。axe-core 4.14.1 的 WCAG A/AA 标签规则，非完整符合性审查。每次扫描 26 个状态，未发现根页面横向溢出、已加载坏图或未捕获页面异常。未加载的懒加载图片、手部疲劳、读屏体验及常规动画需另测。

1. **优先修复 · Tony / Layout.tsx**。390 px 的 13 个页面均报 button-name。Header 隐藏 .label-text 后眼睛图标按钮失去名称。加稳定的 Simple View 可访问名称，保留 aria-pressed，避免用纯图标作为唯一视觉提示。分别用键盘和 VoiceOver 切换两次，确认名称与状态，复跑所有窄屏页面。
2. **需人工确认 · SpineShelf.tsx**。首页 label-content-name-mismatch 在 390 有 1 个节点、1280 有 5 个。书脊可见编号和 aria-label 的顺序与补零方式不同。先比对读屏与语音选择，统一可见标题和编号，将说明移到描述。检查方向键与回车。以上共 19 个节点命中，归纳为两类，不能当作 19 个独立缺陷。
3. **演示前手测**。200% 缩放，Tab 进入与退出弹窗，关闭后回到触发点。检查 Simple View、正常动画和减少动态效果，响应用键盘、触控及读屏。Claude 的截图可作视觉依据，不能替代实际辅助技术测试。

## E · 复跑与更新

在含 #29 的检出目录执行 npm ci、npm run build，再用本地静态服务器打开 dist。单独安装 playwright 1.62.1、axe-core 4.14.1 和 Chromium，使用 NODE_PATH 指向其 node_modules。运行 node /path/to/audit.cjs http://127.0.0.1:8771/ 并将 stdout 重定向到新 SHA.jsonl。可用 CHROMIUM_PATH 指定 Chromium。本轮用 @sparticuz/chromium 158。含问题时脚本返回 1。确认每宽度有 13 条记录和 journeys pass，超时视为运行中断。首轮 maker 误选已进入工作区的需求，改用开放的 desk 需求后通过。

每轮拉取 main、已合并与开放 PR。按提交 SHA 去重，逐项追加 D 编号、日期、证据链接、设计依据、改动、验证环境和结果、遗留项与负责人。修复另开一行引用原 ID。截图与结果按 SHA 保留，正文只更新顶端摘要。追查旧讲稿可用 git log --follow -- docs/codex/living/Tony-04-06.md。修改演讲结论时同步登记对应 D 编号和时间变化。只写 Codex 目录，检查并行分支路径。无运行凭据时写“待验证”。

## D13 · 2026-12-12 · [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) · b44b9e6

沿用 main 0766151 答辩。独立[动效预览](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview/#/toolkit?q=grip)回应 D11，取消整页矩阵，改为标题局部揭示，Solutions Library 改回 Toolkit。以下结果只属于预览构建。

| 工作与负责人 | 依据、变更、验证及下一步 |
|---|---|
| A · Tony / James | 书架扩展到检索页，需核对可见文字与名称。390 下 13 页按钮无名称，首页书脊两宽度分别 1/5 处不匹配，Toolkit 新增 1/3 处。共 23 次节点命中。与作者两页自测范围不同，待核对规则、读屏和语音选择。 |
| B · James / Tony | 为减少来回跳转，选中书脊联动预览，简易模式默认列表。两宽度脚本均通过，包括查找、收藏、maker、化名、合作及纯文本故事。键盘返回焦点待独立验证。 |
| C · James | 避免换入口丢失方案。grip → 001 → 目录仍带 r-1 和 v0.1，返回 adapt 可打开私下修改弹窗。真实联系待验证。 |
| D · Tony | Showcase 用扇形叠卡呈现作品。核对 12 文件差异，无插画资产变更。扫描未见已加载坏图，常规动效遮挡和裁切待验证。 |
| E · Codex | npm run build 通过。[audit.cjs 原始输出](b44b9e6.jsonl) 为 Chromium、axe 4.14.1、减少动态、390/1280 × 900，各 13 页，未见横溢或页面异常。两组 journeys pass，因 A 退出 1。gh-pages 4f71544 的 preview 主 JS 与本地 blob e6a25e6 一致，线上可达性待验证。 |
| F · Tony | 为让听众看懂检索词，4D 改为先说 grip，预置结果及超时切页。04/05/06 仍为 3:30、2:00、1:30，待计时彩排。仅支持内部路径可运行的结论。 |

### 同日补索引 · 按提交归属去重

- Tony 视觉备选，按各 PR 相对上一版查提交。[#24](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/24) 07d63d0 统一图标，fee1a1b 增加字体和玫瑰。为比较装饰强度，[#25](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/25) 8cb47aa 加纸面双框，[#26](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/26) 3b1c8d7 加暖色框架与柜门转场。均未合入，阅读与动态负担待验证。
- [#28](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/28) Codex 23aad5f 为避免并行覆盖补交接、九张参考和范围检查，0dc6c13 对齐裁切见 D05，最终替图待 Tony 验收。
- [#29](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/29) James 负责的 D06 实现源为 80f61ed，1e820f5 为同步点。核对提交图，[#30](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/30) e6cfde1 自检、0113de2 标注 A/B 修复、248564e 缩短转场并改名归 D08。验证及未决项见 D07–D12，合并节点不重复计数。
- [#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) Codex 2d6c150 建档与讲稿、d155a63 动效反馈、7ef4c54 无障碍规范分别对应 D01–10、D11、D12，均为文档。

## D15 · 2026-12-13 · #32 / #33 合并与 WCAG 2.2 AA 基线

[#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) 以 `b44b9e6` 合并为 `5ebf917`；[#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33) 以 `b9388bb` 合并为 `cda9ca3`。`b80e36a` 随后把组合树部署到根站并将旧根站保留在 `/pre-final/`。D13 已记录 #32 的预览，以下只补此前未进入 living log 的 #33 执行与合并结果。

| 工作 | 日期与负责人 | 设计依据 | 实际改动 | 验证方法与结果 | 遗留项 | PR / SHA |
|---|---|---|---|---|---|---|
| A · 无障碍 | 13 Dec · Tony 定方向；Claude 执行 | D12 的共享导航、重排、名称、焦点和 motion version B 验收；不以自动扫描代替真实辅助技术 | `90d02df` 完成第一批；`b9388bb` 把 B 设为唯一行为并补插画上文字对比、控件边界、标题、记录名及提示时长 | Claude 记录为 55 条：41 met、3 fixed pending AT、11 N/A、0 known fail；Preview B 为 `7b7c80d`。本轮 Codex 在最终 main 又独立复跑，见 D18 | NVDA / VoiceOver 完整顺序和状态播报、Voice Control / Dragon 可见标签、真实设备 400% 仍需人工 | [#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33) · `90d02df` · `b9388bb` |
| B · 信息架构与动态 | 13 Dec · Tony / James | 全页矩阵妨碍任务连续性；动态应说明层级而非抢占操作 | #32 取消站内矩阵，保留首次访问标题揭示；Toolkit 使用 archive shelf，Simple View 默认列表；全站回到 Toolkit 命名 | #32 的 build、oxlint、两页 axe 和 reduced-motion 检查通过；合并后与 #33 一起纳入 26 状态审计 | 常规动画仍需低性能手机和前庭敏感使用者评价 | [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) · `b44b9e6` · `5ebf917` |
| C · 核心旅程 | 13 Dec · James / Claude | 方案、版本、技能和使用者选择不能在跨页时丢失 | 保留 grip → 001 → 找附近帮助 → 返回 Adapt → 私下修改；URL 与返回焦点逻辑随 #32/#33 进入 main | #32 作者检查和 #33 合并后 `audit.cjs` journeys 通过；D18 再次通过 | 无真实目录、联系或服务响应；权限仅为前端原型 | [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) · [#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33) |
| D · Showcase | 13 Dec · Tony / James | 作品展示需可被键盘和减少动态设置使用 | 扇形卡片与焦点展开进入 main；无插画资产替换 | #32 报告 axe 0、无控制台错误、iPhone 宽度无横溢；D18 全站再扫无命中 | 卡片内容是否真正体现互惠仍由 #34 补足；真实内容授权待定 | [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) |
| E · 构建与部署 | 13 Dec · Claude / Codex | 合并顺序必须先 motion、后堆叠的 WCAG 分支，并保留旧站 | `5ebf917` → `cda9ca3`；`b80e36a` 更新根站，旧版在 `/pre-final/` | Claude 记录 build、lint、26/26 与 journeys；部署树检查 26/26。D18 不复用这些数字，另跑最终 main | GitHub Pages 公网本轮未由容器直接打开；须在答辩设备目视一次 | [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32) · [#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33) · `b80e36a` |
| F · 答辩叙事 | 13 Dec · Tony / Codex / Claude | Evaluation 必须从已修复障碍讲到证据边界，不把“无已知失败”说成“完全合规” | D14 先选 Preview A；#33 后统一到 version B，并把 13/13 无名称 → 0/13 与 55 条记录放入 Slide 19 | 讲稿与记录逐句核对；本轮修正 2.5.3 应由语音控制验证，不只写读屏 | 与 Jiaying 现场交接及整段计时仍需真实彩排 | [#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) · [#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33) |

## D16 · 2026-12-13 · #34 互惠闭环与最终根站

[#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) 的产品提交 `88e569a` 增加 “What comes back, and the next workshop”，先由 `6e0430f` 部署到 `/preview-final/`，再以 `33e676f` 合并进 main；`e7d5f0d` 把它部署到根站，上一根站保留在 `/pre-p2/`。Claude 的未合并 [#36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/36) 头部 `3b62ad2` 只补最终日志、离线包和原始验证文件，不改站点。

| 工作 | 日期与负责人 | 设计依据 | 实际改动 | 验证方法与结果 | 遗留项 | PR / SHA |
|---|---|---|---|---|---|---|
| A · 无障碍 | 13 Dec · Claude | 新增互惠区不能破坏 #33 已建立的名称、焦点、重排与 reduced-motion 基线 | 新 section、footer link 和 partner dialog link 使用现有语义结构；未改 #33 的无障碍机制 | #34 报告 build、oxlint、`audit.cjs` 26/26、journeys 通过；D18 对最终 main 独立复跑结果相同 | 真实 AT 与 lived-experience 检查仍待验证 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) · `88e569a` |
| B · 信息架构与命名 | 13 Dec · Tony / Claude | “Solutions Library” 与讲稿、导航中的 Toolkit 不一致 | README 最后一处命名改为 Toolkit；站内命名沿用 #32 | 对代码与文案检索；构建通过 | 历史 handoff 文档保留旧词，作为设计史不回写 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) |
| C · 跨地适配闭环 | 13 Dec · Tony / Claude | 平台不能只收集 needs；还要说明贡献如何经过评审回到社区 | Showcase 明确 members/carers、makers、local partners 的 give/get，以及由 Toolkit 001 反馈形成的 proposed next workshop | `1f9a685` 的 slide-11 walk：完整路径约 9 秒、每次点击低于 60 ms、无页面错误；D18 journeys 再通过 | 工作坊未安排；本地材料替代、评审和许可仍为情境而非实证 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) · `1f9a685` |
| D · Showcase 与 reciprocity | 13 Dec · Tony / Claude | belonging 需要看见“我能贡献什么”和反馈去了哪里，而非只陈列需求 | 新增 give/get 三方结构、下一场工作坊、页脚入口及 partner dialog 深链 | 1280/390/320 无横溢；Pitch 静帧与根站 src 相同，匹配处像素差 ≤0.6% 仅来自滚动位置 | 内容仍为 fictional prototype data；真实组织承诺与内容治理待定 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) · `88e569a` |
| E · 最终构建、部署、离线 | 13 Dec · Claude | 现场需根站、离线包和上一版回退，不覆盖历史 | main `33e676f`；gh-pages `e7d5f0d`；旧根站 `/pre-p2/`；#36 重建 `33e676f` 离线包并保留原始 JSONL | #36 记录根站树 26/26、journeys 通过；离线树用兼容 `file://` 的脚本 26/26、两组 journeys 通过。本轮本地 main 再验证，见 D18 | #36 尚未合并；离线 zip 不在 #31，答辩电脑需确认文件实际可取 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) · [#36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/36) · `33e676f` · `e7d5f0d` · `3b62ad2` |
| F · 答辩材料 | 13 Dec · Tony / Claude | 讲稿中的“what comes back”必须能在产品里看到，截图必须对应演示版本 | `7292b3a` 刷新 handoff；#36 重新截 5 张 full-page 图并更新到 `33e676f`、`/pre-p2/` 和离线包 | 脚本结论与 WCAG 记录核对；截图相对 main 的 src 无产品差异 | #36 未合并；最终 deck 是否采用更新图仍待 Yichen / Yiran 确认 | [#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34) · [#36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/36) · `7292b3a` |

## D17 · 2026-12-13 · #35 答辩包、视频与运行表

开放的 [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) 头部为 `de99760`，base 仍指向 `cda9ca3`，但内容位于 `docs/pitch/`，未改站点代码。它包含 43 张带索引的截图、讲稿、PPT 交接、WCAG 记录、GitHub 指南、运行表、无声和配乐视频及字幕。远端本轮从 `8b9f3f6` 再前进到 `de99760`，最终选择 music option A “Morning walk”。

| 工作 | 日期与负责人 | 设计依据 | 实际改动 | 验证方法与结果 | 遗留项 | PR / SHA |
|---|---|---|---|---|---|---|
| A · 无障碍证据 | 13 Dec · Tony / Claude | Slide 19 需要完整范围、方法、结果和限制，不能只展示好看的 before/after | WCAG 记录列 55 条、107 page states、40 keyboard walks、237 contrast checks、39 reflow tests；字幕单独提供 SRT | 与 #33 记录核对为 41 met、3 pending AT、11 N/A、0 known fail | 3 条仍需真人 AT；字幕可读性和房间投影仍需现场检查 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `f27136b` · `06ebc70` |
| B · 视觉证据 | 13 Dec · Tony / Claude | PPT 制作者需能区分当前页、全页、历史风格和修复前后 | 43 张截图分为 slides、full pages、history、before/after，并附 CSV 与 PDF index | 文件索引和 SHA 存在；#36 后续指出当前 src 与截图基线一致，5 张 full-page 已另行刷新 | #35 本身基于较早 base；使用图片前按 index 和 #36 的更新说明核对 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `f27136b` |
| C · 演示旅程 | 13 Dec · Tony / Claude | 现场 live demo 风险高，需固定一分钟、保留字幕与根站备份 | `06ebc70` 加 1 分钟视频；`3d900cc` 把讲稿改为视频旁白并加入音乐版；最终视频讲完整 grip、适配、找人、私下修改、plain text、Simple View、reciprocity | 本轮 `ffprobe`：H.264 1920×1080 30fps + AAC，62.633 s，11,590,990 bytes；SRT 共 13 段。main 对应旅程由 D18 复跑通过 | 未在最终 PPT、演讲电脑和教室投影上实播；音量、自动播放和字体大小待彩排 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `06ebc70` · `3d900cc` · `de99760` |
| D · 演示风格 | 13 Dec · Tony / Claude | 配乐应支撑口述，不抢对白；纯黑白文档保持清楚层级 | `8b9f3f6` 先换低通 pad，`de99760` 最终采用 option A “Morning walk”；文档保持黑白、无冗余装饰 | 已核对最终视频编码和时长；未进行听觉可达性或教室声场测试 | 音乐是否过强、字幕对比、无声播放体验待现场判断；必要时用无音乐版 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `8b9f3f6` · `de99760` |
| E · 交接与版本控制 | 13 Dec · Claude | 组员需要明确哪个文件、哪条根站、何时切页及 fallback | `b030b45` 增加 run sheet；README、GitHub guide、PPT handoff 写明根站和截图目录 | 逐页表覆盖 Slides 13–21；视频和根站都有备用路径 | #35 未合并；base 落后 main，合并前仍需确认 diff 只含 docs/pitch | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `b030b45` |
| F · 讲稿与计时 | 13 Dec · Tony / Claude / Codex | 保持 3:30、2:00、1:30，并让视频落在平台段内部；与 Jiaying 的 operating model 丝滑交接 | Claude v2 用 Maya、Glasgow 取舍、goal ownership、1 分钟视频、reciprocity 和 first workshop 串联；本轮同步进 `Tony-04-06.md` 并补精确切页 | 时间表：Slides 13–16 3:30（视频 1:02.63）、17–18 2:00、19–21 1:30；文本与产品/WCAG 结论交叉核对 | 尚未完成真人全速彩排；若超 15 秒按文档删两句，不删限制和结尾 | [#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) · [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `3d900cc` |

## D18 · 2026-12-13 23:52–23:58 UTC · Codex 独立同步

本轮只修改 `docs/codex/living/`，不改产品、不合并 PR。以远端 #31 头 `b7802a1` 建立工作树；以远端 main `33e676f` 建立独立工作树；执行前再次 fetch 并确认 #35 已前进到 `de99760`。`npm ci`、`npm run build` 通过；`npm run lint` 退出 0，仅有仓库既有 `pixcontrast.cjs` 未使用变量警告。系统 Chromium 不完整，Playwright CDN 又被网络策略拒绝，因此改用 npm 可取得的 `@sparticuz/chromium`；随后原样运行本目录 `audit.cjs`。

| 工作 | 负责人 | 验证方法与结果 | 当前遗留 |
|---|---|---|---|
| A | Codex | axe-core 4.11.0、reduced motion、390/1280 × 900、13 路由：26/26 `issues=[]`；无横溢、坏图、pageerror；两组 journeys pass。原始输出见 [`33e676f-audit-20261213.jsonl`](33e676f-audit-20261213.jsonl) | 自动规则覆盖不等于 WCAG 符合；真人 AT 与 EB lived-experience 待验证 |
| B | Codex | main `33e676f` production build 通过；标题、Toolkit 命名和 Simple View 状态在旅程中可用 | 常规 motion、低性能手机和前庭影响待验证 |
| C | Codex | grip → 001 → directory 保留 record/version → Back to Adapt → private dialog；收藏、My Space、maker、pseudonym、partner dialog、plain-text story 全通过 | 不触发真实联系；后端、权限和服务响应待验证 |
| D | Codex | Showcase 路由在两宽度无 axe 命中、横溢或坏图；#34 reciprocity 区已在 main | 真实三方贡献与下一场工作坊仍为 proposed |
| E | Codex | main `33e676f`、gh-pages `e7d5f0d`、#31 `b7802a1`、#35 `de99760`、#36 `3b62ad2` 均按远端 SHA 核对 | 容器未直接访问 GitHub Pages 公网；答辩电脑需目视根站与视频 |
| F | Tony / Codex | `Tony-04-06.md` 更新为 Slides 13–21，保留 3:30 / 2:00 / 1:30；明确 Jiaying cue-in、视频 cue-in/out、逐页硬切点、fallback 和 15 秒删减规则 | 需要 Tony + Jiaying 完整计时彩排；答辩后只追加复盘，不覆盖本版历史 |

### 本轮远端状态

- **main**：`33e676f`，新合并 [#32](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/32)、[#33](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/33)、[#34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/34)。
- **开放且本轮有增量**：[#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) `de99760`；[#36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/36) `3b62ad2`；[#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) 本次提交后继续作为 Codex 独立文档 PR。
- **开放但相对上次无新 SHA**：[#24](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/24)、[#25](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/25)、[#26](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/26)、[#28](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/28)。不重复记录、不产生空提交。
- **Claude 分支**：`claude/project-thread-dto35u` 的 `b9388bb` 已通过 #33 合并；`claude/project-thread-2qs8bu` 的产品部分到 `7292b3a` 已通过 #34 合并，`3b62ad2` 留在 #36；`claude/project-thread-u7axho` 的 `de99760` 留在 #35。

### 未记录提交 · 按 SHA 去重

| SHA | 日期 UTC | 归属 | 记录位置 |
|---|---|---|---|
| `90d02df` | 00:54 | #33 WCAG batch 1 | D15-A |
| `f99c2c9` | 00:56 | gh-pages Preview A/B | D15-A |
| `77e828b` | 01:23 | #31 D14 pitch pack | D17-F / 历史文件 |
| `b9388bb` | 01:36 | #33 WCAG round 2, version B | D15-A |
| `7b7c80d` | 01:37 | gh-pages Preview B | D15-A |
| `acb13e0` | 01:39 | #31 monochrome script / handoff | D17-F / 历史文件 |
| `46c8730` | 02:07 | #31 detailed team handoff | D17-B/E |
| `f27136b` | 02:23 | #35 pitch pack | D17-A/B |
| `b7802a1` | 02:25 | #31 diagram appendix restore | D17-B / 历史文件 |
| `5ebf917` | 04:06 | merge #32 | D15-B–E |
| `cda9ca3` | 04:06 | merge #33 | D15-A/E |
| `b80e36a` | 04:07 | deploy #32 + #33 | D15-E |
| `88e569a` | 07:04 | #34 reciprocity / next workshop | D16-A–D |
| `6e0430f` | 07:05 | deploy #34 preview | D16 |
| `1f9a685` | 07:09 | #34 final evidence log | D16-C/E |
| `7292b3a` | 07:11 | #34 pitch refresh | D16-F |
| `33e676f` | 12:04 | merge #34 | D16-E |
| `e7d5f0d` | 12:04 | deploy final main root | D16-E |
| `3b62ad2` | 12:06 | #36 final docs / offline evidence | D16-E/F |
| `b030b45` | 21:47 | #35 run sheet | D17-E/F |
| `06ebc70` | 22:54 | #35 one-minute video + subtitles | D17-A/C |
| `3d900cc` | 23:16 | #35 script v2 + music video | D17-C/F |
| `8b9f3f6` | 23:19 | #35 low-passed pad version | D17-D |
| `de99760` | 23:49 | #35 final music option A | D17-C/D |

以上每个 SHA 只列一次；同一提交同时支撑多个 A–F 工作时，通过“记录位置”交叉引用，不重复计数。`b44b9e6` 已在 D13，故不再列入。

## D19 · 2026-12-14 · #35 讲稿 v3–v8、运行表与 Q&A

截至 14 Dec 23:50 GMT，main 仍为 `33e676f`，gh-pages 仍为 `e7d5f0d`，[#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) 远端头为 `88819d8`，[#36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/36) 仍为 `3b62ad2`。唯一新增来源是开放的 [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35)：从已记录的 `de99760` 前进 12 个提交到 `9ce340b`。对比确认只修改两个 DOCX 并新增一个 DOCX：`Tony-Pitch-Script.docx`、`Slides-Check-and-Run-Sheet.docx`、`Tony-QA-Playbook.docx`；无 `src/`、依赖、public 资源或部署变化。

| 工作 | 日期与负责人 | 设计依据 | 实际改动 | 验证方法与结果 | 遗留项 | PR / SHA |
|---|---|---|---|---|---|---|
| A · 无障碍口径 | 14 Dec · Tony / Claude / Codex | Evaluation 要用普通语言解释实际障碍，同时避免把 “reviewed against WCAG” 说成 “fully compliant” | v6–v8 把 Simple View 丢名、删除妨碍找 maker 的页间动画、plain-text / large-print guide 和未做真人测试连成一段；Q&A 明确不宣称完整合规 | 逐句对照 D15–D18：13/13 → 0/13 有原始证据；main 没有代码变化，因此未重复跑 `audit.cjs`，继续引用 `33e676f-audit-20261213.jsonl` | NVDA / VoiceOver、voice control、EB 当事人在状态不佳时的使用仍待验证 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `5a57908` · `c20986a` |
| B · 设计原则与视觉取舍 | 14 Dec · Tony / Claude | 大叙事需要把界面决定还原为可复述的原则，而不是逐页报功能 | 讲稿明确五条：adapt rather than replace；she chooses who joins；the person with EB owns the brief；context travels with the file；open does not mean unchecked。Mackintosh / Mucha 试验保留为“温暖保留、外框移除”的取舍证据 | Claude v8、Q&A v2 和当前 `Tony-04-06.md` 交叉核对；五条原则均能对应 Maya、开关、goal、四步记录和 review 状态 | 这些原则仍基于纪录片、文献与内部设计，不是参与式共创结论 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `eacfb87` · `10de2db` · `c20986a` |
| C · 平台与 Toolkit 旅程 | 14 Dec · Tony / Claude | 听众要先理解五个区域如何连接，再理解 “Check · Make · Adapt · Improve” 如何让全球文件在本地被接住 | v3–v5 多次调整 site map 与视频先后，最终把 Community、Co-create、Toolkit、Resources、Showcase 放入 62.63 秒旁白；Toolkit 段补四步和 “files travel, context does not” | 对比 12 个提交的最终 DOCX；视频本体和 main 未变，D18 已验证对应旅程。当前讲稿把视频固定在 04 的最后 1:02.63 | 最终 PPT 是否已按“视频在 16、四步在 17”换页待验证；真实跨城市复现仍未发生 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `be6d56a` · `1b82d6d` · `1a76818` · `9ce340b` |
| D · 运营模型与互惠 | 14 Dec · Tony / Claude | 平台不能只展示需求和文件；需要回答谁持续投入、谁获得回报，以及帮助是否附带交换条件 | v6 新增 “Who keeps it going?”：平台是 bridge, not a shop；EB 当事人/照护者、makers、local partners 三方 give/get；提出 project grants / partnerships，不卖数据；帮助不取决于回馈 | 与 main #34 的 “What comes back” 和 proposed next workshop 对照，叙事一致；Q&A 增加 funding、volunteer time、partner value 和 success measures | 未与 DEBRA、maker space 或资助方达成协议；预算、治理、付费参与和 safeguarding 待验证 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `5a57908` · `9abf2ee` · `0156f84` |
| E · 交接、QA 与版本 | 14 Dec · Claude / Codex | 答辩需要统一脚本、切页、fallback、Q&A 边界，并保留每次决策历史 | 新增 `Tony-QA-Playbook.docx`；run sheet 把视频、四步 Toolkit、evaluation、运营模型和 Maya closing 排入 14 分钟；#31 本轮仅追加 living 文档 | `git diff de99760..9ce340b` 仅 3 个 `docs/pitch/` 文件；#35、#31 均 mergeable，均未合并。main、gh-pages、#36 和其他开放 PR 无新 SHA | #35 的 base 仍是 `cda9ca3`；合并前需再次确认只含 docs/pitch。run sheet 同时写“/22”和 page 23，最终页码待 PPT 制作者统一 | [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `0156f84` · `8505192` · `c20986a` |
| F · 讲稿与计时 | 14 Dec · Tony / Claude / Codex | Claude v8 加强了原则、运营模型和 closing，但把三段改为 3:10 / 1:45 / 2:10，与既定 3:30 / 2:00 / 1:30 冲突 | `Tony-04-06.md` 吸收 v8 与 Q&A 的核心内容，重新压回 3:30 / 2:00 / 1:30；更新 Slides 13–23 的硬切点、Jiaying 后的直接开场、视频 cue、15 秒删减、房间检查和 Q&A boundaries | 文字静态计数约 04=398、05=211、06=201 words（04 含视频旁白）；配合 62.63 秒视频可落在 7 分钟。旧稿保留在 #31 Git 历史 | 必须真人全速彩排；最终 PPT 的 slide 21/22/23 编号和 video insertion 仍待现场文件确认 | [#31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/31) · [#35](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/pull/35) · `b40af85` · `9ce340b` |

### D19 新增 SHA · 去重索引

| SHA | 时间 GMT | 唯一归属与作用 |
|---|---:|---|
| `be6d56a` | 00:12 | Script v3：过渡与幽默；video 置于 page 16 |
| `1b82d6d` | 00:19 | Script v4：site map 前置；中文移至末尾 |
| `1a76818` | 00:27 | Script v5：site overview 并入视频；Toolkit 回到 page 17 |
| `eacfb87` | 00:34 | 改回 Tony 的 Maya、solution library、Mackintosh / Mucha 表述 |
| `10de2db` | 00:35 | Slide 14 开场改为 Tony 原句 |
| `5a57908` | 01:05 | Script v6：plain-language accessibility；新增运营模型 |
| `9abf2ee` | 01:20 | Script v7：运营模型不新增 slide；Maya 结尾重构 |
| `0156f84` | 01:23 | 新增 Q&A Playbook |
| `8505192` | 01:23 | Q&A wording fix |
| `c20986a` | 01:42 | Script v8 / Q&A v2，对齐 Jiaying final transcript |
| `b40af85` | 01:54 | 开场改为 design principles，不再点名 Jiaying |
| `9ce340b` | 13:10 | Toolkit 增加 big-narrative reminders |

以上 12 个 SHA 各记录一次。产品与部署 SHA 没有变化，因此本轮没有生成新的产品 audit 文件，也没有以旧结果冒充新运行结果。
