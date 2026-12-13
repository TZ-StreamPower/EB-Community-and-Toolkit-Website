# 08–15　PPT 制作说明

Jiaying 已经解释了谁参与、如何协作和资源从哪里来。Tony 接下来用一个人的日常决定，展示这些原则如何改变界面。每页只要求观众看懂一个变化。下面是推荐英文页名，讲稿原有的问句可以留给口述。

## 04　Platform Design & Demonstration

08　Everyday Practice and Design Intent　0:00–0:40
Maya 喜欢什么？先出现画作和她原有的笔。

09　Visual Hierarchy and Participation Choices　0:40–1:35
哪里的入口更容易发现？提问会不会自动邀请创客？

10　Participant-Led Co-Design　1:35–2:25
谁决定目标？哪一句反馈改变了握柄？

11　Local Maker Support　2:25–3:30
另一位成员没有打印机。用真实网页演示如何从方案找到本地支持。

## 05　Accessible Open-Source Toolkit

12　Accessible Making Instructions　3:30–4:30
从一支笔的尺寸讲到一位读者能否独立读懂制作步骤。

13　Local Adaptation and Shared Learning　4:30–5:30
外地材料不合用时，谁有权决定哪些经验回到公共记录？

## 06　Evaluation, Limitations & Impact

14　Accessibility Implementation and Evaluation　5:30–6:25
用一个控件的前后变化证明具体修复，区分自动检查与使用体验。

15　Community Participation and Next Steps　6:25–7:00
回到同一幅画，提出第一次工作坊真正要观察的事。

讲稿沿用原英文，时间从 Tony 接手开始。Yichen 与 Yiran 可自由决定构图。图片文件名对应截图包，F01–F09 对应图解附录。
---
# 08　Everyday Practice and Design Intent

## 接住 Jiaying 的最后一句

Jiaying 说完 “In the next section, we will demonstrate how this operating model is translated into our platform design and user experience.” 即切页。无需再讲一遍参与方或念章节标题。

Tony 的第一句是 “Thank you, Jiaying. I’d like to start with a very small detail in our prototype.” 这时画面应当已经有 Maya 的创作。若先出现完整功能地图，观众会低头读导航，错过第一句的重点。

## 建议画面

首选 08-art.jpg 中 Maya 的作品卡。保留作品名和作者，裁掉其他卡片，给画面足够的呼吸空间。试着让标题和插画分别落在两侧。也可从 08-story.jpg 取桌面情景，注意它是原型中的示意插画。屏幕保留 “Maya · Illustrative scenario”。

当 Tony 说 “what would a better pen look like?” 暂时不揭示握柄。最后一句 “She’d quite like to keep using them.” 才出现一句简短文案。

**Keep the pens she already owns.**

## 为什么从这里开始

小组早期研究把基础支持、自主参与、个人发展视为可以并存的需求。画画是 Maya 自己选择的活动。把这一页做成病情介绍，会把已经在前半场讲过的医学背景重复一次，也会让观众以为团队替她选择了设计目标。

## 证据与边界

B 版 src/components/ToolkitStory.tsx 的 everyday 和 difficulty 描写细笔与既有尝试。Showcase 把创作放回社区。角色、情节与引语都是模拟材料。不要把故事里的二十分钟当作 EB 人群的普遍耐受时间。

转到 09 时，Tony 会讲自己怎样在设计网站时也带入了预设。让画面从一张画过渡到一整个页面。
---
# 09　Visual Hierarchy and Participation Choices

## 这一页最值得保留的设计过程

Tony 试图把“家”的感觉转译成空间边界、材料与秩序。Glasgow 版本中，立柱、拱形窗口和门楣把网站围成一个完整的房间。第一次进入时它有很强的辨识度。再次访问时，一个人也可能只想迅速找回昨天看到的握柄。

## 三次出现，保留同一条视线

0:40–0:58　用 09-v3-compare.jpg。先让大家看整页，不急着贴批注。讲到 Charles Rennie Mackintosh 后，可以用细线指向外框与顶部花饰。

0:58–1:15　切 09-preview-a11y-compare.jpg。两图均为 1440 × 960，保持视窗顶边和缩放比例一致。指出新版首屏下方已经露出分区入口。若做静态对照，左右等宽，中间留白。09-v2-compare.jpg 可以做附录中的中间状态。

1:15–1:35　切换到 09-permission.jpg 的第 4 步。保留化名选项、协作开关和解释文字。讲到 “this switch starts off” 时停住。开关状态和文字必须一起看清。

**Asking the community does not automatically invite makers.**

## 设计判断

视觉层级解决从哪里进入。分享权限解决谁会进入对话。二者都影响一个人对空间的感受，但没有数据证明某种风格提高了归属感。讲述时用 “I wanted…” 和 “I noticed…”。不要写成“用户测试证明装饰让 EB 患者不舒服”。

制作时间不足时，保留 Glasgow 与 B 的同尺寸局部，以及开关。Zen 和第一次插画回归移到答辩。F02 可替代开关周围的长段说明。
---
# 10　Participant-Led Co-Design

## 让观众看到谁有决定权

上一页解决是否邀请 Alex。这页展示邀请发生之后，Maya 依然可以决定项目朝哪里走。先读工作区里的原话，再看模型怎么变。

“I want to continue drawing with less difficulty and choose how I use my tools.”

## 从一张长图切出两个局部

10-goal-full.jpg 上方保留 Patient-defined goal 和 Only Maya can change this goal。旁边截取 Concept A 的 What changed，让反馈与下一版修改出现在同一视线上。可直接使用 F03 的三步关系。

**Pressure on a knuckle → Adjustable diameter → Soft wrap awaiting review**

先亮出原目标，再出现压到指关节的反馈。最后再出现可调直径、较软包覆和评审状态。若手部示意图与实际模型不对应，宁可只用原网页的文字摘录。

## 两条协作入口

10-board.jpg 展示有人提出需要，其他成员可以表示自己也有类似经历。提供技术帮助是另一个动作。10-ideas.jpg 展示创客也可放出未完成的构想，邀请当事人提出修改意见。两张对照移到 Appendix 即可。讲稿里只需走 Maya 主动邀请这一条。

## 不要混用版本

工作区的 v0.2 是模拟项目中的概念修改，公共 Toolkit 001 的 v0.1 是共享记录。不能把两张截图剪成已完成审批、生产或临床验证的过程。Review 和 Share 在该工作区尚未完成。

本页以 Maya 也可以贡献画作、只浏览社区结束。切到 11 时，讲者从 Maya 换成另一位想借用创意的人。不要继续说 Maya 自己在找打印机。
---
# 11　Local Maker Support

## 唯一一次现场演示

提前打开 [grip 搜索结果](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit?q=grip)，保持普通视图，预选 001。投影前确认 Explore the drawing grip 在屏幕上。现场不输入、不登录、不提交。静态备用图按下面顺序放在演讲者可切换的位置。

## 65 秒操作表

2:25–2:38　11a-grip.jpg。让观众看见 grip 和对应方案标题。说 “I don’t have a 3D printer.” 然后打开记录。

2:38–2:52　11b-find.jpg。指向 Find someone nearby。只说此处可以找制作支持，详细的适用范围留到下一页。

2:52–3:12　11c-directory.jpg。停留在目录顶端。读出握柄、v0.1、3D printing。地域还没有选择，目录尚未替任何人发消息。不要把目录中的模拟组织说成签约伙伴。

3:12–3:22　11d-return.jpg。点击 Back to this design 后回到 Adapt。指出个人改造请求可以私下提出。11e-private.jpg 只用于需要解释收件人时，打开后按 Esc。

3:22–3:30　说 “What would we actually need to take with us?” 切 12。

## 页面卡住怎么办

第一次点击无响应就直接用 11b、11c、11d，继续按上面时间讲。听众必须看到的是目录继承了方案、版本和技能。F04 适用于投影不够清楚时的备份。

**The directory keeps the design, version and skill. Contact is still a separate decision.**

## 复核点

真实回放的目录参数含 for=r-1、v=v0.1、q=3D+printing。返回路径为 /toolkit/r-1?tab=adapt。不要把个人笔记或健康资料放进 URL。旧版素材里的书架和按钮位置可能不同，演示请使用 11a–11e。
---
# 12　Accessible Making Instructions

## 同一件东西，两个不同问题

“I’d probably take my pen.” 这是本页的第一句。观众刚看到目录，可能预期听到一长串文件格式。先把一支笔与直径放到画面中央，让他们理解为什么材料信息、适用边界和指南必须跟着文件走。

## 画面建议

左侧用 12-fit.jpg 或 12-fit-full.jpg 的适用范围，保留 7–12 mm、限制和 Review required。右侧用 12-guide.jpg 的 Accessible making guide，保留 plain text 与 large print 的说明。两块之间用一条简单的线标出 001 对应方案，005 对应指南。

**001　Will it fit my pen?**
**005　Can I follow the instructions without the picture?**

12-making.jpg 是整页长图，适合裁出材料、单位、预估成本和文件选项。£4.50、£1.20、£0.20 合计 £5.90，仅为样例材料估算，没有包含本地工坊报价。讲稿无需念完。

## 教育意义如何呈现

先给出反例 “Fit the part as shown.” 并标明 Example。再问如果看不到这张图，哪三项信息必须写出来？部件名称、动作方向、完成后如何判断。这里是说明书的写作示例，不能当作实际制造建议。

14-text.jpg 展示的是六段故事可作为纯文字阅读。它不能代替 005 的制作指南。读屏顺序、导出文件、打印版实际可用性仍需测试。

## 备用说明

F05 把 Overview、Making、Adapt、Version history 对应到四个问题。如果评委问 Toolkit 是否开源，说明当前展示的是可复用的记录格式，文件和许可均处于示例或提案阶段。
---
# 13　Local Adaptation and Shared Learning

## 让一次失败成为有价值的反馈

另一座城市的工作坊采购不到相同材料。创客试了替代品，使用者发现握柄几分钟后就打滑。这里只是假设场景。演示它是为了说明失败条件值得记录，不能把替代材料当作已验证的等价物。

## 主要画面

用 F06，从左上角的公共记录讲起。让本地工坊、使用反馈、私人草稿依次出现。最后才显示回到公共记录的虚线。只有完成评审、获得适当许可与同意，才考虑发布。若当事人选择不公开，流程就停在草稿。

13-manage-full.jpg 可裁出公开反馈、私人请求、新建贡献的受众差异。13-edit-full.jpg 可裁出审核与版本字段。F09 解释公共 v0.1 和工作草稿为何能同时存在。

## 三方为什么愿意回来

EB 当事人和照护者能看见建议的去向，也可以拒绝被署名。创客能知道做出的东西实际使用时发生了什么。提供空间、设备或经费的伙伴能据此判断下一场工作坊应支持哪个需求。协调工作需要明确负责人和工时，不能让它隐形。

**A failed adaptation can inform the next workshop.**

## 与 Jiaying 的分工

Jiaying 已说明各角色和资助设想。Tony 只用这一次材料替换讲清楚各方获得了什么。F07 作为答辩备用。不要把三方图、循环图、版本图同时塞进一页。

## 证据边界

公开许可、第二地点复做、经费续期都没有得到确认。屏幕可保留 “Proposed model · Reproduction untested”。下一页把问题转向我们目前真正做过的测试。
---
# 14　Accessibility Implementation and Evaluation

## 台上只讲一个可复核的改变

Simple View 可以减少视觉元素，但在原主站 390 CSS px 下，按钮虽然可见，却没有可访问名称。共享顶栏让 13 条受测路径都出现同一项报错。团队保留可读名称 Simple View，以 aria-pressed 表达开关状态。B 版同宽度复测为 0/13。

**Pages with an unnamed Simple View button at 390 CSS px**
**Site root　13 of 13　　 Preview B　0 of 13**

用 F08 做主画面。14-phone-off.jpg 和 14-phone-on.jpg 只说明外观。名称由浏览器无障碍树或扫描记录验证，肉眼看两张手机图无法确认。请口头读出指标名称和分母。

## 从规范到实现

导航与焦点　跳过导航改为把焦点移到正文，避免改变路由。弹窗限制焦点范围，Esc 后回到触发控件。书脊标题与编号进入可读名称。

窄屏与文字　顶栏、标签和材料表允许换行。开发记录中 320 px 普通与增加字距各由 13/13 页溢出降至 0/13，1280 px 根字号 200% 由 1/13 降至 0/13。

图文对比与动效　书脊文字增加衬底，输入框边线加深。B 版只在普通模式首次由链接进入时显示标题动效，Simple View 或减少动态模式关闭它。

## 产出与限制

B 版开发报告记录 107 个自动检查状态、40 次键盘走查和 39 个重排条件。另有 237 个图文对比采样框。按普通字 4.5:1、大字 3:1 分组，低于对应阈值的由 45 个降至 0 个。18 个大标题仍低于 4.5:1。不能写成所有文字都达到 4.5:1。

**We fixed a specific barrier. We still need to test the experience with people who use screen readers.**

本页是执行说明。实际投影保留标题、F08 和最后一句即可。完整结果和来源见证据册。
---
# 15　Community Participation and Next Steps

## 最后 35 秒的视觉动作

6:25　回到第 08 页同一幅画。保持作品位置不变，撤去过程图。让观众意识到 Maya 原先想做的事仍然是画画。

6:35　出现 “Whose suggestion changed the next version?” 拟议工作坊邀请 EB 当事人、由本人决定是否参与的照护者、创客与本地伙伴。追踪一个想法，记录哪条意见被采用、谁有权说不、哪些信息可以公开。

6:50　保留作品和结尾。不要在道谢后再展示一整页功能清单。

“And if Maya came back with a drawing instead of a design file, I’d be just as pleased. That’s what she wanted to do in the first place.”

## 作品如何处理

08-art.jpg 可裁出 Finding colour in everyday life。图中是模拟展示卡。若没有合适的独立画作，直接保留原卡，不要配上真实患者署名。另一种构图是留一支常用笔和最后一句话。

## 评委可带走的入口

[Explore the prototype](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/)　[Open Toolkit 001](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-1)　[Read guide 005](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-5)

把文字直接做成可点击链接。如果加二维码，也保留文字链接。导出 PDF 后逐个点开。优先保留原型和 001，005 可放附录。

## 交给演讲者前

用投影预览检查开关、版本号和反馈摘录能否从后排看清。关闭自动播放，预置 11a–11d。让同学不看讲稿复述一次故事。如果只记住了握柄，回到 10 和 15 检查是否呈现了 Maya 的选择。
