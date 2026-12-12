# D12 · EB 平台无障碍实施手册

2026-12-12 · Tony 提出，Codex 复核，交 Claude Code 实施 · 基线 main `0766151` 对应的应用代码，本地生产构建。当前交付是规范、诊断与样式试验。线上部署、辅助技术兼容性和用户体验仍待验证。

[返回设计日志](../README.md) · [全部 55 项 A / AA 验收矩阵](criteria.md) · [原始测量和两轮对照](measurements.csv) · [讲稿 6A](../Tony-04-06.md) · [其他评审与转场](../Claude-brief-review.md)

## 1　Claude 从这里开工

一个人想继续画画，找到了握柄，却需要别人制作。验收从这个人的角度开始。能否直接到正文，放大看清限制，判断由谁制作和谁会收到信息，返回后仍找到原设计？这条路径把社区参与、个人决定权和本地制作连在一起。减少重复触控、支持短暂停顿是项目假设，需要邀请 EB 使用者和照护者分别验证。

| 实施批次 | 改动范围 | 进入下一轮前提供的证据 |
|---|---|---|
| P0a 导航 | Layout.tsx、HashRouter 入口、app.css 的移动工具栏 | 键盘从详情跳到正文，URL 不变；390px 控件名称及开关状态截图；前进后退录像或文字步骤 |
| P0b 阅读 | tokens.css 先核对变量，修复共享 header、footer、row、tag，再局部修正详情 | 同一路由重跑 CSV 三列条件；另做真实缩放、文字间距和截图复核 |
| P1 结构 | Workspace、管理页、Showcase、SpineShelf.tsx、故事版 | 标题列表、读屏顺序、可见名称比对、减少动态模式与默认模式截图 |
| P1 全流程 | 从 Community / Toolkit 到制作协作、返回、编辑和确认 | 键盘及读屏各走一遍，记录失败恢复、状态通知、上下文保留 |
| P2 发布审查 | 检查矩阵所有行，补足媒体、语言、认证等条件项 | 列出范围、构建、测试环境、适用性和缺口。任何适用 A/AA 失败均阻止 AA 声明 |

优先级只安排施工顺序。保留正文、故事顺序、现有色板和字体。先改容器、语义和交互状态。遇到必须改文案的歧义，附原文和最短替换提案交 Tony 确认。避免整站覆盖样式或引入独立的无障碍版本。默认模式也必须能用。

## 2　可复现的问题

### 跳过重复导航 · 2.4.1 / 2.4.3

打开 `#/toolkit/r-1`，Tab 到 “Skip to main content” 后按 Enter。实测焦点进入 id 为 main 的元素，但地址变为 `#main`，H1 显示 “This page is not part of the prototype”。只断言 activeElement 会漏报。该跳转路径失效，另需评估页面是否还有有效绕过机制。

在当前 HashRouter 内拦截该链接的默认锚点导航，定位唯一的 main，设 tabIndex={-1}，主动聚焦并即时滚到可见位置。不要把焦点放到隐藏副本。若主区域异步加载，在稳定外壳上保留焦点目标。正常页面导航另行更新 document.title 和页面焦点。筛选、收藏、展开不触发整页重置。

**验收**　从首页、带筛选参数的目录、详情和管理页分别操作。比较前后完整 URL、H1、设计版本及 history 长度。下一次 Tab 应进入主区域首个可操作元素。Shift+Tab 能返回，浏览器 Back 无多余停靠。固定栏不得盖住目标，检查两行页头和横屏。

### 移动控件与语音输入 · 4.1.2 / 2.5.3

此前 390px 自动扫描在 13 个路由报告同一类 button-name 问题。检查 `.header-tools .label-text` 被 display:none 后 Simple View 的可访问名称。保留真实文本，窄屏仅视觉隐藏文本，图标隐藏于辅助技术。切换按钮保持名称稳定并暴露 aria-pressed；若采用原生复选框则使用关联标签和原生选中状态。检查关闭和开启两态。不要给每个图标额外加一次朗读。

首页书脊此前移动 1 处、桌面 5 处名称不匹配提示。逐个对照可见书名和可访问名称。优先让可见书名自然命名链接，补充版本放描述中。用语音说出屏幕上的文字，验证能唯一激活该书。机器提示待人工确认。

### 窄屏回流 · 1.4.4 / 1.4.10 / 1.4.12

[CSV](measurements.csv) 每行是同一路由在同一环境的对照。数值是整页 scrollWidth 超过 innerWidth 的 CSS 像素数。标题串逐位记录 main 中可见标题级别。下表为发生溢出的路由数与最大超宽量。

| 条件，均 13 页 | 基线 | 临时试验一 | 临时试验二 |
|---|---:|---:|---:|
| 320 × 800 | 13，46px | 0 | 0 |
| 320 × 800 加文字间距 | 13，142px | 13，22px | 2，21px |
| 1280 × 800 根字号 200% | 1，51px | 0 | 0 |

基线菜单右缘在 x=351，增距后为 383。My Space 的 .tag.proto 到 366 / 462。桌面放大后 Toolkit 的 .status.review-pending 到 1331。试验一让窄屏页头换行，允许标签与行内容收缩。试验二进一步允许页脚链接与行内长词断行。以下是第二轮的诊断样式，实施时逐组件收窄作用范围，尤其避免让正常词语无故断开。

```css
@media (max-width: 38rem) {
  .site-header .container { flex-wrap: wrap; gap: 4px 8px; padding-block: 6px; }
  .header-tools { margin-inline-start: auto; max-inline-size: 100%; flex-wrap: wrap; }
  .site-header .brand { white-space: normal; overflow-wrap: anywhere; }
  .site-footer .container > *, .site-footer .footer-grid > *,
  .site-footer ul, .site-footer li, .site-footer a { min-inline-size: 0; overflow-wrap: anywhere; }
}
.tag, .status, .tabs button { max-inline-size: 100%; white-space: normal; overflow-wrap: anywhere; }
.row, .row > * { min-inline-size: 0; overflow-wrap: anywhere; }
```

余下 `/toolkit/r-1`、`/toolkit/r-5` 均超宽 21px。先逐层检查子元素边界、内在最小宽度、负边距和伪元素，逐条禁用样式定位，尚未确认原因。不要用全局 overflow-x:hidden、缩小文字或移除操作掩盖问题。宽度为零溢出时还要检查内部截断、按钮可达与卡片遮挡。装饰越界也需人工判断实际影响，计数不可直接换算失败条款数。

## 3　字体、层级与图文

### 字体角色与缩放

现有正文 Atkinson Hyperlegible，回退 Segoe UI 与系统字体。标题 Newsreader Variable，回退 Georgia。保留两者。以下为本项目建议，WCAG AA 没有统一的最小字号、指定字体或默认行距。

| 用途 | 现有字号变量后缀，默认根字号 16px | 建议使用边界 |
|---|---|---|
| 章节主标题 | 3xl / 2xl，48 / 36 | 用 rem 控制上下限，长标题自然换行。窄屏可选 2xl |
| 分区 / 卡片标题 | xl / lg，26 / 20 | 标题级别由上下文决定，视觉大小独立设类 |
| 正文、表单标签、主要操作 | md，17 | 保留正文行高 1.6，Simple 1.7。长文先试 55–70ch，窄容器占满可用宽度 |
| 次要元数据 | sm，15 | 版本、日期可用。评审限制、授权和下一步用正文级别 |
| 短页码、装饰索引 | xs，13 | 不单独承担状态、错误或制作条件 |

检查 --fs-* 与 --text-scale 的关系，组件勿重复乘倍率。标题当前 500 / 1.15 / -0.01em，先保留，遇长标题碰撞局部放宽行高并取消固定高度。检查字形上下缘、数字 1 与字母 l、中文回退、字体加载前后的按钮尺寸。禁止锁定网页缩放。内置 100 / 115 / 130 / 150% 每档需可操作，另测浏览器 200% 及仅文本放大。根字号翻倍只是诊断。

### 导览与阅读顺序

- 站点外壳按跳转链接、页头、主导航、main、页脚排列。多个 nav 分别命名。保持相同动作的位置与名称稳定。当前页用 aria-current="page" 配合可见标记。个人空间若独立于主导航，不强行标错栏目。
- Toolkit 目录建议 H1 Solutions Library，H2 筛选与结果区，H3 每个方案。筛选组可用 fieldset 和 legend，结果数量用简短 status 通知且不抢焦点。清除筛选后焦点保留在可预测位置。
- 详情 H1 用具体设计名，紧邻版本与评审状态。H2 分别承载用途、材料与办法、协作选择、改编记录。保留实际文案。把自己制作与找人协助放在同一决策区，选项说明下一步和信息接收方。返回目录恢复筛选、滚动及原卡片焦点。
- Workspace 当前 H2 后出现 H4，包括 Project members、Professional review、Version activity、Share as a Toolkit。若属于该 H2，改为 H3；若并列则用 H2。管理详情同查。Showcase 从 H1 到卡片 H3，已有集合标题可提升为 H2，否则卡片直接用 H2。跳级仅为排查信号，检查真正的分组关系。单一主标题是项目约定。
- 窄屏导航优先普通 disclosure，按钮暴露 expanded 和 controls，折叠后链接退出 Tab 顺序。模态抽屉才限制焦点，打开后移入，Esc 和关闭按钮均可退出并归还焦点。焦点顺序跟随 DOM，禁止正 tabindex。书架提供可点击上一项、下一项与普通列表入口，不能只靠拖动。

### 故事版与色彩

保留插画的画幅和文字块。参考第 31 页将人物保留在左下，右上放独立 HTML 文字块。第 34 页的阶梯形优先用两个连续段落，按阅读顺序进入 DOM。第 36 页横带在窄屏可落到图下。文字增长时优先让框增高或回归单列，不把正文烘焙进图，不靠裁切压缩文字。纯装饰留空 alt，关键动作写成短替代文字，复杂步骤在邻近正文提供等价说明。图片加载失败时仍能理解并行动。

按不透明色值计算，--base-50 / --base-0 上 ink 约 13.26 / 14.26，ink-soft 8.50 / 9.14，ink-muted 5.59 / 6.00，headline 9.32 / 10.02，olive-800 6.25 / 6.71，blue-800 6.34 / 6.81。优先沿用。另测透明叠色、纹理最差位置、占位字、链接、徽标状态、悬停和焦点。普通文字至少 4.5:1，大字至少 3:1，大字按 18pt 或粗体 14pt 起算，500 字重不要默认按粗体处理。判定用未舍入值。必要的控件边界、图形与状态对相邻色至少 3:1。保留现有 3px 焦点线与 2px 间隔，深底单独调整。强制颜色模式下检查 outline 可见。

## 4　低负担交互与转场

项目继续采用 44px、Simple 52px 目标，尤其关注关闭、返回、字号、书架和帮助。AA 的 24px 规则及例外见矩阵。扩大热区时不能互相覆盖。支持点击释放才执行、取消、键盘、单指操作。表单保留输入，错误指向具体字段，提交前说明公开范围和接收方。原型未发送时明确写出演示状态，避免误以为已经获得帮助。

Tony 人工评审认为转场场景突兀。目录跳详情、进入 maker 列表、筛选、返回、错误恢复默认即时。只在主动翻阅故事时试验局部过渡，系统 reduce 和 Simple 都用静态状态。动画不得延迟焦点、挡住下一步或承担唯一反馈。交互触发动效可关闭属于 2.3.3 AAA 方向，项目主动采用。另按 A 检查自动运动、闪烁、超时。对照观察用户是否误以为进入新任务，记录回退次数与主观负担。

## 5　复验和留档

1. 复现 CSV 时使用本地生产构建、无头 Chromium、默认视图、reducedMotion=reduce。每个路由以 # 加 route 打开，等待字体与页面稳定。正常、增距、根字号三次独立加载。DevTools 读取 Math.max(0, document.documentElement.scrollWidth - innerWidth)，同时记录正文计算字号、截图与焦点。试验样式仅用于对照，验收必须移除。
2. 增距注入下方样式，单独在常用宽度检验，再与 320px 组合压力测试。仅需支持文字系统适用的属性。根字号实验另用 html {font-size:200%!important}。实际回流另以 1280px 浏览器放大 400% 核对可用宽度约 320 CSS px。横向书写页面允许纵向滚动。真正依赖二维信息的区域单独记录例外。
3. 在 320、390、1280、横屏及真实设备检查默认、Simple、最大字号、键盘、触控和强制颜色。补 Windows NVDA + Firefox 与 iOS VoiceOver + Safari。列标题、地标、链接，听名称、角色、状态和动态结果。逐一测试加载、空、错误、成功和返回。自动扫描仅作线索。
4. 用虚构数据走握柄到本地协作、发帖纠错、管理版本到确认三条路径。记录独立完成、额外点击、是否能说明分享对象和能否暂停恢复。允许随时退出，不采集健康信息。内部演练与参与者反馈分栏。
5. Claude 在实现 PR 描述按下表逐项填写，保留失败截图。Codex 基于同一 SHA 独立复测，追加 D13，不改写 D12。讲稿只升级有证据的结论。未覆盖完整页面、完整流程和全部适用条款前，公开表述用 “Reviewed against selected WCAG 2.2 AA criteria”。

```css
* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }
p { margin-bottom: 2em !important; }
```

| 日期 / SHA / 测试者 | 路由、模式、环境 | 用户任务与 SC | 依据、改动与保留项 | 预期与实测 | 证据 / 结论 / 负责人 |
|---|---|---|---|---|---|
| 2026-12-12 / 0766151 对应代码 / Codex | Toolkit r-1，Chromium | 跳正文 2.4.1 | 避免重复导航，仅诊断 | 保留详情，实际出现缺页 | 路径失败，Claude P0a |
| 待填 | 浏览器与读屏版本、视口、倍率 | 步骤和 SC | 关联 PR | 前后数据 | 通过 / 失败 / 未测 / 不适用及理由 |

依据见 [WCAG 2.2 规范与一致性要求](https://www.w3.org/TR/WCAG22/#conformance-reqs)、[文字间距](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)、[回流](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)、[目标尺寸](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)。
