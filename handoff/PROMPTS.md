# Tony 的全部原始指令（逐字）

来源：Claude 项目线程「EB Community & Toolkit Website」，2026-12-09（伦敦时间）。
下面按时间顺序逐字收录 Tony Zhang 发出的每条消息，只修正了 Markdown 换行，没有改写内容。
附件对应 `references/` 下的同名分组文件夹。

---

## M1 · 15:46 · 项目交接与高保真开发简报

附件：`references/m1_1546_brief/`（Project Brief.pdf、FGTDD Groupwork - EB.pdf；会议录音 `会议录音(1).m4a` 只在 zip 里，没放进仓库）

```text
@"/mnt/project-files/会议录音(1).m4a"
EB Maker Community — Project Handover & High-Fidelity Development Brief
01. Project Background
这是 UCL MSc Disability, Design and Innovation 的 Future Global Technologies for Disability & Development（FGTDD）小组项目。
项目全称：
An Inclusive Global–Local Maker Community for People Living with Epidermolysis Bullosa (EB)
目前已经完成前期研究、Research & Concept Synthesis、初步服务框架、Information Architecture 及 Low-fidelity Prototype，现阶段需要推进完整的 High-fidelity Website Demo。
不要重新初始化整个项目或重新定义核心概念。请基于现有设计成果继续开发、整合及迭代。
Reference files

* `Project Brief(2).pdf`：项目原始定位、设计目标、研究方法及团队分工。
* `FGTDD Groupwork - EB(1).pdf`：最新低保真页面架构与交互设计。重点参考 Page 2–3，尤其是 Page 3 的细化页面。忽略 Page 1，第一页属于其他项目。
* `会议录音(1).m4a`：最新小组讨论，包含需要重点迭代的功能、交互细节及设计要求。开发前需要核对录音内容，提取明确的设计决议。
* `Research Framework.pdf`：前期 Research & Concept Synthesis v0.3，作为设计依据。
* Botanical illustration references：最新高保真视觉参考，以我最终选定的花卉及草木插画为主。

如果较早的 Research Framework 与最新低保真页面存在差异，以最新小组决议及 Low-fi Prototype 为准。不要将早期探索方案误认为已经确定的功能需求。
02. Project Evolution
项目最初从 Inclusive Maker Community、Assistive Technology、Repair & Reuse、Open-source Toolkit 及 Global–Local Collaboration 等方向展开。
随后确定以 EB（Epidermolysis Bullosa，大疱性表皮松解症）群体为具体研究对象，采用：
Community-led · Platform-led · Toolkit-supported
我们不希望仅仅开发一个医疗信息网站、一件辅助产品或一个传统 Maker Marketplace，而是建立一个以 EB 患者及照护者的真实生活经验为基础的社群生态系统。
通过连接患者、照护者、makers、专业人士、社区机构及潜在支持者，使个体经验能够被分享、记录、进一步发展及在不同地区适配。
经过进一步讨论，项目从最初的护理支持和辅助技术协作，逐渐扩展到：

* Sense of belonging
* Personalised support
* Dignity and autonomy
* Collaborative making
* Meaningful participation
* Personal flourishing

EB 患者不应该只以疾病、护理需求或身体限制来定义自身身份。平台也需要支持日常交流、兴趣、艺术创作、个人发展和社群贡献。
03. Existing Research
前期研究主要由两个部分构成。
User Research
基于六个 EB 纪录片案例（C01–C06），覆盖儿童、青少年及成年人，以及不同家庭照护环境和个人能力。
主要发现包括：

* 日常护理耗时，照护者承担较大压力。
* 敷料、药物及其他生活资源存在经济和获取压力。
* 个体能力及生活环境不同，需要高度个体化的适应方案。
* 患者及家庭已经通过长期实践发展出自己的解决方式。
* 病友之间存在有价值的经验传播和互助。
* 部分患者具有绘画、钢琴、手工艺、书法和社会倡导等兴趣与能力。

研究中尤其关注 Existing Adaptations，而非仅关注 Unmet Needs。
这些纪录片属于二手研究，不能描述为团队直接进行的用户访谈或 Co-design。
Community & Platform Case Studies
已研究的 EB 社群及资源包括：

* EB Connect
* debra of America
* DEBRA International
* DEBRA UK
* 中国蝴蝶宝贝关爱中心
* No Baby Blisters

其他可借鉴的 Maker、知识共享及协作平台包括 Makers Making Change、e-NABLE、iFixit、Careables、Repair Café 等。
普通社群的交互可以适当参考 Reddit、Discord 和贴吧等成熟平台，但不应直接复制其视觉风格和全部功能。
我们的创新不在于单独创造论坛、资源库或需求板，而在于针对 EB 的具体生活情境，将同伴支持、协作设计、开源知识及在地资源连接成一套连续的服务体系。
04. Four Research Gaps
G01 — Fragmentation of Experiential Knowledge
EB 患者及照护者积累的实践知识分散在家庭、社群讨论、机构文章及专业资料中，缺乏统一的情境描述和便于持续复用的记录方式。
Design response：结构化知识库、来源标注、经验分享、可检索的 Adaptation Records。
G02 — Personalisation and Self-management
EB 的个体差异使通用解决方案难以满足所有人的需求。自我管理不仅涉及护理，也涉及自主选择、生活参与和个人发展。
Design response：个体化需求描述、适用条件说明、个性化适配、可访问的交互设计。
G03 — Collaborative Innovation Infrastructure
患者及照护者具有生活经验，makers 具有制作能力，专业人员具有评估能力，但当前研究的公开资料尚未充分展示贯穿整个 EB 协作过程的系统性机制。
Design response：Needs Board、Ideas Board、Project Workspace、反馈、版本管理及适当的专业审核流程。
G04 — Global–Local Transferability and Sustainability
全球共享的知识不一定能够直接在不同地区使用。语言、成本、材料、制作能力和当地支持网络均存在差异。
Design response：Local Resource Hub、开放设计文件、材料及成本记录、在地适配及持续迭代。
四个 Research Gaps 属于初步设计研究推论，不代表已经证明全球现有 EB 服务都缺少这些功能。
05. Needs Framework & Design Principles
项目采用三个相互重叠的需求领域：

1. Essential Daily Support — 日常生活支持、照护负担、材料及资源获取。
2. Autonomy & Participation — 自主决策、日常活动及社会参与。
3. Flourishing — 个人兴趣、创造力、身份认同、归属感和自我价值。

由此形成四个核心 Design Principles：

* Dignity & Autonomy
* Peer Support & Agency
* Personalisation & Access
* Safety & Sustainability

Project Manifesto：
Share globally. Adapt locally. Innovate collectively.
Design not only solutions, but the conditions through which solutions can emerge.
06. Core Service Positioning
平台首先是一个温暖、包容、具有归属感的 EB Community，其次才是一个解决实际生活问题的协作及知识共享平台。
核心服务可理解为：

* Connect & Belong：寻找同伴、建立联系、分享兴趣及生活经验。
* Find & Learn：获取相关经验、解决方式及支持资源。
* Ask & Collaborate：表达需求，寻求同伴支持或自愿进入 Maker 协作。
* Create & Contribute：共同设计、分享知识、展示创造力及参与社群。

用户不需要被固定为被帮助者，可以在 Member、Seeker、Contributor 和 Co-creator 等角色之间自由转换。
患者及照护者具有需求定义和协作决策权。Maker、专业人员及机构提供支持，而不是代替用户做决定。
07. Current Information Architecture — Use as Development Baseline
采用最新 Low-fi 的页面层级，而不是早期 Research Framework 中尚未确定的导航方案。
Global Navigation：
Home / Community / Co-create / Toolkit / Resources / Showcase & Support
Page 01 — Homepage
快速让新用户理解这个平台是什么、能够提供什么帮助，以及如何参与。
包含：

* Warm welcome and community identity
* Global search
* Find support / Share a need
* Main service entry points
* Community updates
* Latest collaborative projects
* Local making and support opportunities

Homepage 应体现社区归属感，避免呈现为医疗机构官网、产品商城或通用 SaaS Dashboard。
Page 02 — Community
普通社区交流空间。
分类包括：

* Daily living
* Care experiences
* Carers
* School & work
* Art & hobbies

支持浏览、搜索、分类筛选、发帖、评论、收藏及内容举报。
允许用户讨论疾病之外的生活、兴趣和日常经历。
Page 03 — Create a Post
这是连接普通 EB 社群与 Maker 社群的关键交互入口，需要重点设计。
Post types：

* Share experience
* Ask community
* Adaptation need
* Design idea

支持标题、正文、图片、附件、语音输入入口及草稿。
隐私设置：

* Post visibility
* Pseudonym / display name
* Explicit permission for maker collaboration

Maker collaboration 默认关闭。
只有用户主动同意后，相关需求和已授权信息才可以进入 Co-create 流程。普通社群帖子不能自动转化为 Maker 项目或被外部设计人员使用。
Page 04 — Co-create
包含两个核心入口：
Needs Board
患者及照护者主动提出希望解决的生活问题。
Ideas Board
Maker 或 EB 用户主动提出设计概念，并寻找潜在共同设计者。
支持按活动、技能、地区及项目状态进行浏览和筛选。
典型示例：Drawing tools that are easier to hold。
Page 05 — Project Workspace
患者主导的协作工作空间。
至少体现：

* Project members and responsibilities
* Patient-defined goal
* Needs / Design / Review / Share
* Concept visualisation
* Discussion and feedback
* Design revisions
* Version history
* Safety and professional review status
* Toolkit documentation

例如，Maya 希望继续绘画，并保留自主决定绘画工具使用方式的能力；Maker Alex 根据 Maya 的反馈提出并迭代概念。
患者定义目标并参与关键决策，而不是仅在设计完成后被动评价。
08. Toolkit — Priority Development Area
这是当前高保真迭代的重点之一。
Toolkit 不再仅仅是一个静态文件下载区，而是一套支持社群共同开发、记录、个性化适配和开放知识传播的资源系统。
请重点依据最新 Low-fi 中的 Toolkit 双端结构，并结合会议录音确认最终细节。
Page 06A — Solutions Library / Find & Use Resources
面向资源使用者。
资源类型包括：

* Solutions / adaptation packages
* Making guides
* Open design files
* Tools & templates

提供活动类别、资源类型及 Review Status 筛选。
用户需要能够：

* Discover suitable resources
* Understand intended use and limitations
* View design files and making documentation
* Request personalised adaptation
* Find a local maker
* Provide feedback

示例资源：

* Adjustable drawing-tool holder
* Care supplies organiser
* Accessible desk organisation
* Open adaptation template

Page 06B — Toolkit / Contribute & Manage
面向资源贡献者及项目协作者。
这是与 User Side 相对应的资源编辑及维护端，两个入口应当围绕同一份资源记录，而不是独立存在的两个系统。
最新 Low-fi 中的编辑端包含六个记录部分：
01 — Needs & suitability
记录患者定义的目标、适用条件、个人偏好及授权范围。
02 — Design files
上传及管理 CAD、STL、图片及其他开放设计文件，记录文件版本及来源。
03 — Materials & estimated cost
材料清单、数量、单价、供应商及本地材料备注。
04 — Accessible making instructions
通过图片、可访问文本和分步骤说明建立制作指南，支持增添及编辑步骤。
05 — Risks & review record
记录风险、限制、待解决问题及专业评估状态。
06 — Versions, changes & feedback
记录用户反馈、修改原因、版本变化及与原协作项目之间的联系。
关键交互：

* Save draft
* Preview user view
* Submit for review
* Add material
* Add making step
* Manage files
* Record feedback
* Request revision
* Confirm publication consent

需要清晰区分 Public Record 与 Working Draft。
例如，公开资源保持 v0.1，贡献者正在编辑 v0.2。新版本未经确认及发布，不应自动覆盖公开资源。
Page 07 — Toolkit Detail Page
面向资源使用者的完整详情页面。
主要包含：

* Overview
* Making
* Adapt
* Version history
* Author and source
* Prototype visualisation
* Suitability and limitations
* Open-source package
* Materials and estimated cost
* Accessible instructions
* Review status
* Request adaptation
* Find a local maker
* Related resources

重点展示资源如何从社区协作项目发展为一个有记录、有反馈、可继续迭代的知识包。
设计原则：用户端应该易于阅读和使用，贡献端可以更加结构化，但两者需要保持视觉及数据逻辑一致。
09. Other Platform Modules
Page 08 — Resource Hub
体现 Global Knowledge, Local Support。
根据国家、地区及资源类型探索：

* Local makers
* EB organisations
* Material suppliers
* Professional support

资源详情应包含技能、支持范围、联系方式及无障碍相关信息。
当前 Demo 使用明确标注的模拟数据，不能将占位联系方式或未经确认的机构写成真实合作伙伴。
Page 09 — Showcase & Support
这是个人发展、创造力和社群贡献的重要组成部分。
包含：

* Artwork and handmade creations
* Creator profiles
* Community projects
* Partnership opportunities
* Material, expertise, time and potential funding support

可以适度探索 Marketplace 和项目资助的概念，但不要将平台转变为以商品交易或流量为核心的商业平台。
支持不应仅取决于作品受欢迎程度，也不能将获得基本社区支持与用户是否贡献作品绑定。
现阶段不需要实现真实支付、捐赠或金融交易。
10. High-Fidelity Visual Direction
最新视觉目标：
A warm, welcoming community that feels like home.
我们之前探索过北欧低饱和插画、油画棒、彩铅肌理等视觉方向，但较复杂的插画组合显得混乱。
最新选定方向是以两张花卉及草木插画为主要视觉参考，建立统一的 Botanical Editorial Design Language。
Visual characteristics

* Warm, calm and approachable
* Restrained botanical illustrations
* Low-saturation colours
* Soft paper-like backgrounds
* Light blue and botanical green as candidate base colours
* Selected flower colours as controlled accents
* Subtle paper grain or pencil texture where appropriate
* Clear editorial typography
* Generous whitespace
* Consistent page hierarchy

将植物插画分为两个视觉层级：

1. Background botanical elements：边缘、草木、自然背景，作为轻量环境氛围。
2. Foreground floral elements：局部花卉及焦点插画，作为少量视觉强调。

不要在每个功能卡片上都放置大面积插画。不要使用过多不同画风，也不要让复杂纹理、花卉或装饰干扰主要内容。
研究图板此前采用 Monochrome Archival Editorial 风格，但网站不必机械沿用黑白研究文档的视觉语言。
网站需要兼顾设计感、归属感、可访问性及实际交互效率。
Global Accessibility
最新 Low-fi 明确提出需要设计两种信息密度模式：

* Standard View
* Simple View

Standard View 提供完整社区视觉语言及功能信息。
Simple View 减少装饰、降低信息密度、突出核心任务与操作入口，但不应删减关键功能或安全信息。
另外考虑：

* Adjustable text size
* Keyboard navigation
* Visible focus states
* Sufficient text contrast
* Large interaction targets
* Reduced motion
* Clear labels
* Voice-input entry points
* Professional support access

不能仅通过增加暖色或植物插画来体现包容性，必须落实到可访问的功能和交互上。
11. My Role & Current Development Task
I am Tony (Shenkang) Zhang, Co-concept & Presentation Lead.
我此前负责：

* Research & Concept Synthesis
* Literature integration
* Four Research Gaps
* Needs & Design Principles
* Project Manifesto
* Initial Community Operating Model
* Design Narrative
* Research visual communication

目前我的工作重点是将已有小组研究和 Low-fi 页面整合成统一的高保真网站 Demo。
其他组员已参与或负责用户研究、平台信息架构、Toolkit、社群运营及具体交互设计。因此不要替代他们已经完成的设计工作，也不要未经确认推翻现有页面结构。
团队成员：

* Jiaying Qiu / Selina — Project & Concept Lead
* Tony Zhang — Co-concept & Presentation Lead
* Yichen Xu / Evelyn — User Research Lead
* Yiran Jin / Harper — Community & Toolkit Lead
* Jinwen Liu / James — Platform & Prototyping Lead

当前需要做的是高保真视觉转译、页面整合、交互细节完善和可运行 Demo 开发。
12. Prototype Priorities
当前应优先保证至少两条完整、可点击、前后状态一致的演示路径，而不是制作大量彼此孤立的静态页面。
以下两条是基于现有 Low-fi 提出的演示路径建议，最终以会议录音中明确提出的流程为准。
Flow A — From Community Need to Collaborative Innovation
Home → Community → Create a Post → Consent to Maker Collaboration → Needs Board → Project Workspace → Feedback & Revision → Toolkit Documentation
重点体现：

* Patient agency
* Privacy and explicit consent
* Needs-driven collaboration
* Patient feedback
* Knowledge documentation

Flow B — From Toolkit Discovery to Local Adaptation
Home → Toolkit Library → Resource Detail → Check Suitability & Review Status → Adaptation Request / Local Maker → Contribute & Manage → Preview Updated Resource → Submit for Review
重点体现：

* Discoverability
* Personalisation
* User Side / Contributor Side
* Global–local adaptation
* Version management

确保 Toolkit 的贡献端和使用端可以围绕同一个示例资源形成一致的数据和交互状态。
不要只实现主页及导航跳转。重点功能必须具有可展示的状态变化和交互反馈。
13. Technical Scope
目标是一个可运行、可部署、适合 Presentation 的高保真网页原型。
建议：

* 先检查已有代码仓库及开发框架，不要无故重建项目。
* 建立统一的 Design System 和可复用组件。
* 使用结构化 Mock Data 管理用户、帖子、需求、项目、资源及版本。
* 支持实际的页面导航、筛选、表单、Tab 切换、编辑、预览和状态变化。
* 优先保障 Desktop Web Demo，并考虑基本的响应式适配。
* 保持代码结构清晰，方便后续设计迭代。
* 对新增功能建立清晰的开发记录。

不需要在当前阶段实现真实医疗服务、支付系统、临床审核后台、大规模用户匹配算法或完整生产级基础设施。
任何模拟的审核、协作、登录和资源数据均应明确作为原型功能，不应暗示真实服务已经上线。
14. Safety & Ethical Boundaries
EB 涉及复杂的皮肤敏感性、伤口护理及个体差异。
因此：

* 不将社区经验直接表述为普遍适用的医疗建议。
* 不将未经评估的皮肤接触、创面护理或医疗辅助器具设计作为安全的 DIY 产品。
* 明确区分 Concept、Review Pending、Professional Review 等状态。
* 对高风险需求暂停 DIY 协作，提供适当的专业支持入口。
* 保留患者对个人信息、图片及需求公开范围的控制权。
* 开源文件和制作指南使用示例或占位资源，除非已有明确的安全评估和发布授权。

15. Execution Instructions
Before implementation:

1. Read the Project Brief and latest Low-fi PDF, especially Pages 2–3.
2. Review the meeting recording or its transcript, extract confirmed decisions, requested revisions and unresolved questions.
3. Compare these decisions with the existing information architecture and identify what should be retained, refined or replaced.
4. Pay particular attention to Toolkit interactions, user/contributor workflows and the connection between Community and Co-create.
5. Review the selected botanical visual references.
6. Inspect the existing repository and identify reusable components before making structural changes.

Then proceed with:
Phase 1 — Visual foundation and design tokens.
Phase 2 — High-fidelity Homepage, Community and navigation.
Phase 3 — Co-create and Project Workspace.
Phase 4 — Toolkit Library, User会议录音.m4a Detail and Contributor/Manage workflows. Treat this as a priority development area, not an optional static page.
Phase 5 — Resources, Showcase & Support, global accessibility and integration.
Phase 6 — End-to-end interaction testing, responsive refinement and deployment preparation.
Do not restart the project from conceptual brainstorming.
Preserve the existing research logic, respect the latest group decisions, and translate the established low-fidelity design into a coherent, accessible and visually refined functional website demo.
```

> 注：简报提到的 `Research Framework.pdf` 和 “Botanical illustration references” 从未上传。

---

## M2 · 16:23 · 先做设计推导，不急着要完整 HiFi

附件：`references/m2_1623_mood-intent/`（8 张，“意向图示 / 整体网页设计基调”）

```text
我不急着直接要完整的HiFi，而是需要一套UIUX设计师的考究思考过程，强调介入moodboard, 材料板，设计资产，肌理质感，故事板，网页风格测试，设计思路，这一系列理顺了再从lo-fi转向HiFi。研读lo-fi创作和会议纪要的那些环节。严格遵循lo-fi搭建的网页基本框架，在其基础上做温馨的视觉化处理，产出几版网页设计关键图示，供后续设计商议挑选（暂不写代码搭建，可以搭建lo-fi框架但在选出合适的网页设计风格之前不融入搭建）
以上为意向图示，这是整体的网页设计基调
```

---

## M3 · 16:26 · 指定 GitHub 仓库

```text
是的，GitHub repo https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website 已经成功建立并连接，后续主要开发任务请在上面搭建库并同步updates
```

---

## M4 · 17:01 · 同意两人分工（在项目主聊天里）

```text
ok
```

背景：回复的是“Tony 负责视觉、tokens、外壳、Home、Community、发帖、Showcase；组员（暂定 James）负责 Co-create、Workspace、Toolkit 三页和数据层”的分工提议。

---

## M5 · 17:19 · 否决三个风格方向，开始搭框架

附件：`references/m3_1719_framework-greylofi/`（EMG Mindmap PDF + 10 张截图/图片：材料板、情绪板、配色图、灰色 lo-fi 截图）

```text
我很喜欢你将其中的设计元素拆解出来，可以成为后期点缀画面的元素。however，其他的部分我不能认同，目前C相对符合我的一些设想，但是远不足。参考图四的colour palette，设想一个柔和阳光，沙滩，海岸的意向，这是为了传达一种温馨舒适的感觉，视觉系统和谐。网页的主体还是交互逻辑，看PDF，黑色部分是网页的主体框架，其中toolkit是我们的一个key design feature。灰白色部分是基于此基础上发展的较为完善的lo-fi架构设计，我们的网站将很大程度上沿用这一套设计架构，披上视觉设计（如果会抢核心的feature，则退行）

请开始搭建这个网页框架，同步至GitHub，保持温馨简约，去除肌理的考虑，铺上考究分布的colour palette（极浅的低饱和沙色为主基调，稳定的重蓝和重绿色点缀压实，轻蓝和绿做一些过渡色、轻渐变），保持灰色页面版本的架构设计
```

---

## M6 · 17:33 · 并行开发需求文档 + 甘特图（在项目主聊天里）

```text
在我搭建完网页框架之后，细化这一部分的需求文档（给我中文版的），然后我会把这部分和我的协作组员共享，make sure我们可以一定程度上在工作流不会打架，不会互相覆盖，是并行的开发逻辑。下周一是presentation，所以这几天我们最好是有明确的执行甘特图。最新的网页搭建仍然需要调整，我会保存各个迭代版本以供回溯
```

---

## M7 · 17:48 · 改配色：浅灰蓝基底 + 橄榄绿

附件：`references/m4_1748_greyblue-olive/`（01 线稿城市泳池插画；02 配色截图 #2A472F #3C582C #839D45 #92AB76 #E8E9C0 #77AAD7 #B4D3EC）

```text
需求文档按照这个执行。网页色调我不满意，我认为有一个明确的基底色（尝试浅灰蓝，降纯度提升明度），橄榄绿作为accent colour，重绿色用于headlines，去掉渐变，其他任你自由发挥，改完的这一版发布在github的seperate branch，保留开发过程，最后运行网页preview
```

---

## M8 · 18:35 · 批准 v0.2；要求插画资产库

附件：`references/m5_1835_illustration-style/`（14 张：01–07 树/森林/版式参考，08–14 颗粒感线稿人物插画）

```text
这一版可以作为基底，批准融合为v0.2。目前这个版本稍显中规中矩，在此基础上，结合之前和现在的的一些reference图，构建一个背景图PNG资产库，所有图像严格按照我给你的这种插画风格做重绘，允许你在限定的线稿风格，颜色基调（低饱和。蓝绿灰），基本元素一致的状态下做一些自由发挥，后期这部分可行将置入作为背景基底；网站中其他空缺的部分，主要和具体的内容prototype相关，也可以一定程度上参照上面的画风，做一组seperate assets，用illustration的形式展示EB群体在这些场景下的一些scenario，注意illustration的适度美化，保留一点换药、脱皮之类的风格化处理（参考最后几张图片）
```

---

## M9 · 最新 · 否决插画，整理交接

```text
完全不予采用，把我给你的上述所有prompt以及喂的图整理一份zip assets+PR，我交接给其他模型
```
