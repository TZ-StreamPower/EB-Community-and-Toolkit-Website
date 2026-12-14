**[前期 Fig.04–06 原画板和 Fig.07–08 复原稿](originals/README.md)**　[直接查看原图 PDF](originals/Originals.pdf)

# 图解的来源与使用

本次提供 9 张英文图。SVG 适合在 Figma 中修改文字与线条，PNG 适合直接插入，PDF 保留矢量供放大。每张按 16:9 输出。图解代码位于 figures/draw.mjs。运行 node draw.mjs 可以重建 SVG。当前 PDF 和 PNG 已经导出，换过文字后需重新导出对应版本。

## 已有材料

[Access.svg](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/acb13e0/docs/codex/living/pitch/Access.svg)、[Exchange.svg](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/acb13e0/docs/codex/living/pitch/Exchange.svg) 与 [Loop.svg](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/acb13e0/docs/codex/living/pitch/Loop.svg) 是仓库可追溯的三张原图。F06、F07、F08 分别重排循环、三方贡献及无障碍验证，并更新版本说明。

早期研究稿的 G01–G04 与后来的设计决策被整理为 F01。F02–F05、F09 依据表单、工作区、Toolkit、资源目录、版本管理及回放路径重新绘制。仓库与可找到的早期文件中未定位到独立的原始 JavaScript 图解脚本。本次使用新脚本重绘，编号仅适用于本附录，不能当作找回的历史 Fig.04–06 原件。

## 代码里还有什么可以演示

ToolkitStory.tsx 用六段文本和两个图版解释同一情境。SpineShelf.tsx、FanStack.tsx 和 site.tsx 控制书架、作品扇面和标题动效。audit.cjs 记录用户路径，pixcontrast.cjs 采集图片背景对比度。早期 render.cjs 把插画 SVG 输出为 PNG。这些代码各有用途，不应全都归为旧图解生成器。

## 快速选图

推荐正文 10 用 F03、13 用 F06、14 用 F08。09 和 11 尽量留真实界面。评委问研究依据时用 F01，问参与权用 F02，问目录怎样传递上下文用 F04，问指南格式用 F05，问持续运营用 F07，问谁能发布用 F09。
---
# F01　研究问题如何变成证据

![研究问题如何变成证据](figures/01-Research.svg)

## 适用页　08 或答辩

从四个初步研究缺口中选一个，沿一行从左读到右。先问分散的经验如何留住情境，再打开 001 和 005。

**We used these four questions to decide what the prototype needed to show.**

## 来源与使用边界

研究整合 v0.3 与平台提案 v0.1。图中是设计假设与对应实现，并非对整个 EB 生态的缺失判断。

[SVG](figures/01-Research.svg)　[PNG](figures/01-Research.png)　[PDF](figures/01-Research.pdf)

---
# F02　参与权的分岔

![参与权的分岔](figures/02-Choice.svg)

## 适用页　09

先只让观众看上面的同伴对话，停一拍。再揭示下路，让主动邀请清晰可见。上路可以直接结束，无需回到工作区。

**Maya can ask a question and leave it there.**

## 来源与使用边界

CreatePost.tsx、会议 29:00–35:30、09-permission.jpg。化名和是否邀请创客是独立选择。

[SVG](figures/02-Choice.svg)　[PNG](figures/02-Choice.png)　[PDF](figures/02-Choice.pdf)

---
# F03　一次反馈怎样改变方案

![一次反馈怎样改变方案](figures/03-Feedback.svg)

## 适用页　10

先显示目标和关节受压，再出现可调直径和待审包覆层。虚线回到目标，提示参与者可以拒绝或重新讨论。

**Her feedback gives the maker a design criterion.**

## 来源与使用边界

Workspace.tsx、10-goal-full.jpg。目标归 Maya，具体修改来自模拟工作区。图中未发生真实产品测试。

[SVG](figures/03-Feedback.svg)　[PNG](figures/03-Feedback.png)　[PDF](figures/03-Feedback.pdf)

---
# F04　从方案到本地制作方

![从方案到本地制作方](figures/04-Handoff.svg)

## 适用页　11

按上排走到目录，指明编号、版本和技能。再走下排回到 Adapt。若只有 10 秒，直接指向保留的三项上下文。

**I can look for local help without starting again.**

## 来源与使用边界

ToolkitLibrary.tsx、ResourceHub.tsx、audit.cjs 和 11a–11d。实线表示回放路径，虚线可重新查看方案。

[SVG](figures/04-Handoff.svg)　[PNG](figures/04-Handoff.png)　[PDF](figures/04-Handoff.pdf)

---
# F05　一条可复用的制作记录

![一条可复用的制作记录](figures/05-Toolkit.svg)

## 适用页　12

先讲适用问题，再讲文字指南。后两行留作问答。可以让观众在制作视角和使用视角之间切换。

**A useful record tells me when to stop and where to ask for a change.**

## 来源与使用边界

ToolkitDetail.tsx、ToolkitManage.tsx、001 与 005。记录模板包含必要信息位置，实际文件仍需逐项检查。

[SVG](figures/05-Toolkit.svg)　[PNG](figures/05-Toolkit.png)　[PDF](figures/05-Toolkit.pdf)

---
# F06　本地失败回到共享知识

![本地失败回到共享知识](figures/06-Loop.svg)

## 适用页　13

沿顺时针讲一次失败，停在草稿。最后才显示虚线。参与者有权让记录保持私密。

**If a substitute slips, that finding may help the next workshop.**

## 来源与使用边界

旧 Loop.svg 与资源蓝图。材料替代是讲稿的假设情景，尚未在第二地区复做。

[SVG](figures/06-Loop.svg)　[PNG](figures/06-Loop.png)　[PDF](figures/06-Loop.pdf)

---
# F07　三方互惠与协调责任

![三方互惠与协调责任](figures/07-Exchange.svg)

## 适用页　13 或答辩

前三行是三方，最后一行说明谁承担协调工作。问下一次活动由谁付费，反馈怎样还给贡献者。

**Each group needs a reason to return, and somebody needs time to coordinate it.**

## 来源与使用边界

旧 Exchange.svg 与 Jiaying 的运营设想。协调是跨角色职责。对经费、续办与参与意愿均需后续验证。

[SVG](figures/07-Exchange.svg)　[PNG](figures/07-Exchange.png)　[PDF](figures/07-Exchange.pdf)

---
# F08　一次可以量化的修复

![一次可以量化的修复](figures/08-Access.svg)

## 适用页　14

黑格表示检测到缺少名称的页面，空格表示该项未报错。读出 390 px 和两组 13 页，再点出它们共用同一个控件。

**We fixed one shared control and checked the same thirteen pages again.**

## 来源与使用边界

旧 Access.svg 与主站、B 版复测。统计的是受影响路径数，不是 13 名参与者，也不是 13 个独立组件。

[SVG](figures/08-Access.svg)　[PNG](figures/08-Access.png)　[PDF](figures/08-Access.pdf)

---
# F09　公共记录和草稿如何并存

![公共记录和草稿如何并存](figures/09-Versions.svg)

## 适用页　13 或答辩

公开 v0.1 可继续使用。工作稿 v0.2 收集修订，评审和同意后才可能形成新的公共版本。虚线表示有条件发布。

**A draft can change without silently replacing the public instructions.**

## 来源与使用边界

B10 提交 54e29a7、ToolkitManage.tsx 与 13-edit-full.jpg。这里是版本管理示意，不是生产级权限验证。

[SVG](figures/09-Versions.svg)　[PNG](figures/09-Versions.png)　[PDF](figures/09-Versions.pdf)
