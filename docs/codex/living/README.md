**[PPT 组员入口 · 最新逐页说明、截图、图解及取图指南](pitch/team/README.md)**

**[新版讲稿与 PPT 交接](pitch/print/README.md)**　预览已更新为 B 版。

# EB · Living Design Documentation

**13 Dec · [D14 最新答辩交付](pitch/README.md) · [双语讲稿](pitch/Script.md) · [八页叙事](pitch/Strategy.md) · [证据册](pitch/Tony-Pitch-Book.pdf)**　演示选 preview-a11y A（90d02df）。以下为 12 日历史记录，旧版测量和讲稿请勿混用。

**2026-12-12 · D01–D12 · [D12 无障碍执行规范](wcag/README.md) · [Claude 最新交接](Claude-brief-review.md)**　[英文讲稿与切页提示](Tony-04-06.md) · [任务、服务与资产](Delivery.md) · [回归脚本](audit.cjs)

今晚可演示版本选 PR #29 的 b31a830。main 0766151 已合入 #29 和 #30，与 b31a830 的文件树一致。线上部署另查。已在临时工作区组合两个版本，构建通过，两个宽度的任务均完成，自动无障碍扫描有未解决项。准备 PPT 时保留三张备用图。未完成真实试用、制造验证或真实联系。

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
