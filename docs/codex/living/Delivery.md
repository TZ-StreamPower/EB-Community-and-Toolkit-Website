# EB · 交付与评估记录
[返回设计日志](README.md) · D07–09 · 2026-12-12

## B · 六类任务走查

以下是原型任务和自动检查。次数只指指定起点之后的关键点击，不含滚动、文本输入及等待。未计时或招募参与者。脚本在两个窗口宽度都执行过。

| 情境 | 起点、动作和结果 | 下一项判断 |
|---|---|---|
| EB 成人，没有打印机 | 带 grip 查询的库 → 打开握柄 → 找人，2 次，URL 携带公开 ID 和版本。再点返回进入 Adapt，打开私下请求后 Esc 可退出 | 用户能否说清浏览与提交的区别。核对取消后无记录 |
| 照护者找说明 | 库 → Read the illustrated guide，1 次到 r-5 | 能否说明指南和产品审核状态不同。代发与监护机制待验证 |
| Maker 找项目 | Needs Board → desk 需求 → 出现帮助控件。握柄已有工作区，状态不同 | 观察是否误把支持当成加入。确认当事人同意前不可开始协作 |
| 社群成员想保护身份 | need 表单 → 选择化名，协作仍关闭 | 化名并不保证匿名。分享前须能复述受众与公开字段 |
| 组织提供资源 | Showcase → Become a partner，1 次打开模拟登记，取消 | 有无明确回应节点与退出方式，未发送合作意向 |
| 回访用户 | 库收藏 001，刷新后仍为 Saved，直接进入 My space 可见 001 链接 | 验证撤销、跨设备和清空之后的预期。现为浏览器本地数据 |

另测 Simple View 切换，插画隐藏，展开后六段文字可用。自动化通过 CSS 定位按钮，仍存在 A 部分记录的读屏命名问题。

## C · Toolkit 001 服务蓝图

| 当事人的决定 | 可见服务 | 后台责任与失败处理 |
|---|---|---|
| 保留自己的笔 | 比较目的、限制、材料与费用，另读 005 | 作者注明版本、未审材料与估算边界。未知数量不等于零。核对编辑器与公开合计 |
| 想找本地帮手 | 目录保留公开设计、版本及技能；浏览不触发联系 | 目录负责人维护能力与地区。空结果可放宽地区或技能。旧版本提示后再选，禁止传个人笔记 |
| 想私下改动 | 表单列收件人，取消，提交后回到 Adapt | 设计团队接收请求并更新状态。重复提交要有确认。真实的鉴权、撤回和响应时限仍待设计 |
| 回馈经验 | 公开分享前预览范围，允许跳过 | 个人笔记不得自动复制。作者归档修改依据，经审查与同意才发布。v0.1 与草稿分离 |
| 异地复用 | 展示可编辑源、单位、材料替代、步骤和许可 | 发布前用第二地点复做，记录替代材料、成本与失败。示例文件及拟定许可尚不足以证明可复现 |

建议下一轮让参与者在无提示下寻找帮助，按角色记录首次点击、回退、协助次数、受众判断是否正确。另记未完成原因。跟进联系响应、实际费用与持续使用，缺失数据单列。错误公开或误发请求应阻止发布。

## D · 插画登记

[出图规格 v2](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/0dc6c1332e3e9c2a10ff519792667ab27de37062/docs/codex/EB-Midjourney-v2.md) · [Claude 图位表](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/aeee448c57117ff3f2ba74d134855511642cb5d6/docs/claude/illustration-replacements.md) · [M1–5](../../claude/site-audit-2026-12-12.md)

| 优先级与范围 | 文件及构图 | 本轮状态和验收 |
|---|---|---|
| A1 | story/maya-everyday.webp，2400×1800，左下人物与笔 | gripAlt 占位。alt 描述 Maya 在厨房桌前用带握套的笔画画。右栏独立 HTML |
| A2 | story/making-it-hers.webp，2400×1200，动作集中左上 | gripAlt 占位。下文字块由 25% 开始覆盖，空 alt。移动端左裁，检查手和笔 |
| C1–6 | 侧面、使用、部件、说明书、表格、工作室 | 逐一核图。部件图核对套筒、软包、两根松紧带与三支笔。独立 key，避免全局修改 sketch |
| B1–6 / D1–3 | 后续故事、引语与过渡、技术步骤 | 待出图。B7 仅配色。技术步骤须与实际模型核对 |
| M1–5 | 手作、写指南、照护者休息、新班级、合作 | #30 提出的补位，区别于 17 张 Toolkit 计划。角色独立，维持 Maya 的辨识度 |

Tony 选稿后保存原图与版本号，登记来源、对应 key、alt、裁切和审批状态。Claude 接入，Codex 复测 390、1280、200% 和简易模式。当前尚无新成品可做视觉验收。

## F · 报告可用表述

An internal walkthrough exposed a loss of design context between the Toolkit and the maker directory. In the revised prototype, automated checks at two viewport widths confirmed that the design identifier and public version survived this transition. A separate accessibility scan identified an unnamed mobile control. These observations support a design revision. They do not establish usability for people living with EB, clinical suitability or successful local production.

Evidence chain: meeting notes 05:25–08:15 and 29:00–35:30 → D05 review → D06 implementation → D07 and D09 regression logs → slides 4D, 5B and 6A. Label the demonstration fictional, the materials cost illustrative and the impact indicators prospective.
