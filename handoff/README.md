# EB Community & Toolkit Website · 交接包

给下一个接手模型或设计师的起点。整理于 2026-12-09（伦敦时间）。
项目：UCL MSc DDI · FGTDD 小组项目 “An Inclusive Global–Local Maker Community for People Living with EB”。
发起人：Tony (Shenkang) Zhang，Co-concept & Presentation Lead。Presentation：**周一 14 Dec**。

## 包里有什么

| 路径 | 内容 |
|---|---|
| `PROMPTS.md` | Tony 的全部 9 条原始指令，**逐字**，按时间排序，并标明各自的附件 |
| `references/m1_1546_brief/` | Project Brief.pdf、FGTDD Groupwork（lo-fi，看第 2–3 页）、会议决议整理、会议转写初稿（机器转写，有误差） |
| `references/m2_1623_mood-intent/` | 8 张“意向图示”，Tony 说这是“整体的网页设计基调” |
| `references/m3_1719_framework-greylofi/` | EMG Mindmap PDF（灰色 lo-fi 页面在第 10–19 页）+ 10 张图 |
| `references/m4_1748_greyblue-olive/` | 线稿城市泳池插画 + Vainny 配色图 |
| `references/m5_1835_illustration-style/` | 14 张插画风格参考 |
| `references/*/_contact-sheet.jpg` | 每组的缩略总览图，方便快速浏览 |
| `会议录音(1).m4a` | 46 分钟小组会议录音（**只在 zip 里**，不在仓库里） |

> 仓库里的 `handoff/` 不含会议录音、FGTDD Groupwork PDF（29 MB）和 EMG Mindmap PDF（22 MB），避免仓库过大。完整版在 `EB-handoff.zip`。

每组图片按上传顺序编号（01、02…）。原始文件名只是 `image.png` 或截图时间戳，没有额外含义。

### 各组参考图说明
- **m2 意向图示（8 张）**：01 植物温室扁平插画，02 马德里铁门与花鸟线稿，03 “La Moda” 花卉海报，04–08 网页插画风格截图（水晶与海岸、Nomadic Tribe 拱窗、荒漠、花丛）。
- **m3 框架（10 张 + PDF）**：
  - 01 和 06 是上一轮 Claude 画布里的材料板和情绪板，Tony 回传，表示“喜欢拆解出的设计元素，后期可作点缀”。
  - 02–05、07–09 是灰色 lo-fi 页面和 Flow A/B 说明截图。**黑色部分是主体框架，灰白色部分是细化后的 lo-fi 架构，网站沿用后者。**
  - 10 是 Vainny 配色图。
  - Tony 原话提到“参考图四的 colour palette”，所指哪一张有歧义，很可能就是这张配色图。
- **m4 改配色（2 张）**：01 线稿城市泳池，02 Vainny 配色 #2A472F #3C582C #839D45 #92AB76 #E8E9C0 #77AAD7 #B4D3EC（与 m3/10 是同一张）。
- **m5 插画风格（14 张）**：
  - 01–07：树或森林题材的海报、版式和木刻参考。
  - 08–14：颗粒感线稿人物插画（脚与光环、浴缸、蓝网、人群、城市女孩、黑色棱柱、红绳）。Tony 要求“保留一点换药、脱皮之类的风格化处理”时，参考的就是这几张。

## 已确认 / 已否决

| 轮次 | 结果 |
|---|---|
| 设计推导画布：三个风格方向 A 温室拱窗 / B 花园房间 / C 植物编辑风 | **否决**。C 最接近但“远不足”。拆解出的设计元素（m3/01）保留作点缀 |
| v0.1 框架：浅沙色 + 深蓝深绿 + 轻渐变（“Soft coast”） | 框架结构保留，**配色否决** |
| **v0.2：浅灰蓝基底 + 橄榄绿 accent + 深绿标题，无渐变** | **已批准，是当前基底**（main 分支） |
| 插画 PNG 资产库：程序化 SVG 线稿，背景 + EB 场景插画 | **完全不予采用**。分支 `tony/illustration-assets` 保留但不合并 |

### 插画为什么失败（供接手者参考）
上一轮用 Python 生成 SVG 线稿，再转成 PNG。出来的效果是几何化、模板化的矢量图，达不到参考图那种手绘线稿、纸面颗粒和人物表现力。接手时建议换用真正的图像生成或手绘流程，并严格对照 m5/08–14 的线条、颗粒和配色。

## 仓库现状
仓库：https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website

- **`main`**：v0.2，灰蓝 + 橄榄绿。11 个页面，Flow A 和 Flow B 都能点通。
- `snapshot/v0.1-framework`、`snapshot/v0.2-greyblue-olive`：用于回溯的快照分支（代理不允许推送 tag）。
- `tony/illustration-assets`：被否决的插画尝试，**不要合并**。
- 技术栈：Vite + React 19 + TypeScript，HashRouter，zustand（存储键 `eb-community-demo-v2`）。用 CSS 变量做设计 tokens，Simple View 用 `html[data-view='simple']` 切换。
- 运行：`npm install && npm run dev`
- 文档：`docs/meeting-decisions.md`、`docs/design-process.md`（开发记录）、`docs/TASKS.md`、`CONTRIBUTING.md`
- 并行分工与甘特图（中文）：https://claude.ai/artifact/J8SqmbBuDyyvwnr4ZcfuyL
  - Tony 负责外壳、tokens、Home、Community、Create a Post、Showcase。
  - 组员 B（暂定 James）负责数据层、Co-create、Workspace、Toolkit 三页、Resource Hub。

### v0.2 tokens（`src/styles/tokens.css`）
- 基底：`--base-0 #fbfcfd`、`--base-50 #f1f4f7`、`--base-100 #e8edf2`、`--base-200 #dde4eb`、`--base-300 #cdd6df`、`--base-400 #b3bfcb`
- 正文：`--ink #1e2a33`；标题：`--headline #2a472f`
- 橄榄绿：`--olive-500 #839d45`、`--olive-700 #5f7526`、`--olive-800 #4d6120`、`--olive-100 #e8e9c0`
- 深灰蓝：`--blue-900 #2c4a66`

## 不可违反的原则（来自简报和会议）
- 沿用灰色 lo-fi 的页面架构。视觉为交互逻辑服务，**如果会抢核心 feature，视觉就退让**。Toolkit 是 key design feature。
- Maker collaboration 默认关闭。帖子只有在用户明确同意后才进入 Co-create。
- Toolkit 公开版 v0.1 和草稿 v0.2 分开。草稿未经审核、确认并发布，不得覆盖公开版。
- 不提供医疗建议。高风险需求暂停 DIY，并给出专业支持入口。所有模拟数据都标注为 Prototype。不做真实支付，不虚构合作机构。
- 提供 Standard / Simple View、可调字号、键盘导航、可见焦点、足够对比度、减少动效。
- 不要把平台做成“又一个 Reddit”，也不要做成医疗机构官网或商城。
