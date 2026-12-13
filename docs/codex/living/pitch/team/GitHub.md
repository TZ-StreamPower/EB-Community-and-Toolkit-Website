# 第一次打开仓库

## 只做 PPT 的同学

打开 [团队资料目录](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/codex/eb-design-log/docs/codex/living/pitch/team)。这是整套资料的入口。仓库首页默认展示 main，资料保存在另一个分支。如果只看到 src 和 public，请按下页切换。

1. 先读 Slides.pdf。第一页是八页分镜，其后每页对应一张幻灯片。用页码找英文题目、口述节奏、素材名和备用方案。

2. 打开 [截图目录](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/codex/eb-design-log/docs/codex/living/pitch/team/screens)。在 Screens.pdf 查看缩略图与用途。在目录中点击同名 JPG 或 PNG，再用 Download raw file 保存原图。不要把 GitHub 的灰色边栏、文件名和缩放按钮截进 PPT。

3. 打开 [图解目录](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/codex/eb-design-log/docs/codex/living/pitch/team/figures)。同名文件中，PNG 直接插入，SVG 用于改字、改线或分步显示，PDF 用于矢量排版。原始 JS 放在 draw.mjs。

4. 需要答辩依据时用 Evidence.pdf。想知道图中的虚线或数字是什么意思，读 Appendix.pdf。需要讲稿时点 [四页中英对照](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/codex/eb-design-log/docs/codex/living/pitch/print/Pitch.pdf)。旧稿的问句用作口述提示，屏幕英文题目以 Slides.pdf 为准。

## 只想打开最新演示

[预览 B 首页](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/)　[握柄结果](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit?q=grip)　[工作区](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/co-create/projects/pr-1)

若 GitHub 要求登录，使用收到仓库邀请的账号。仓库权限和 Pages 网站访问是两件事。若访问受限，先用发到群里的截图包，不必等待线上修复。
---
# 在 GitHub 中找到正确版本

## 从首页开始

打开 [项目首页](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website)。在 Code 页左上角找到显示 main 的分支按钮。点击，输入下面的完整分支名，选择已存在的同名结果。不要选择创建分支。

**codex/eb-design-log**

依次进入 docs → codex → living → pitch → team。进入任一文件后，浏览器地址应含 codex/eb-design-log。team 是本次整理版，上一层 assets 是历史素材，print 是上一轮黑白版。不要在主站分支里搜索 team。

## 下载一个文件

进入图片或 PDF 页面，找右上角向下的下载箭头或 Download raw file。若预览过大或无法显示，优先下载原文件。SVG 打开后浏览器可能直接展示图像，可以通过下载按钮保存，避免复制网页截图。Word 文档直接下载再用本地软件编辑。

## 一次下载整个分支

返回该分支最上层，点击 Code → Download ZIP。解压后沿 docs/codex/living/pitch/team 查找。此方法会连同源码、图片和其他资源一起下载，文件体积较大。若只需要 72 张截图，用群内 Screens.zip 即可。GitHub 页面中的 screens 文件夹保存相同图像。

## 检查这份资料属于哪一天

文件页面点 History 查看谁在何时改了什么。点某次提交查看差异。选中要引用的文件后用快捷键 y 生成固定到当次提交的链接，或从菜单复制永久链接。分支链接会随未来提交变化。交给评委的证据最好固定版本，组内工作链接可跟随最新分支。

如果页面显示 404，先检查账号、仓库访问权和分支拼写。路径大小写敏感。进入分支后用 Go to file 搜文件名，例如 10-goal-full.jpg。不要把完整带斜线的分支名截成 codex。
---
# 版本与用途对照

## 当前答辩

[设计日志分支](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/codex/eb-design-log) 保存讲稿、截图、设计与测试说明。它是资料入口。它自己的源代码不一定等于当日 B 版。

[B 版源代码 b9388bb](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/b9388bb) 保存在 claude/project-thread-dto35u 对应历史中。打开 docs/claude/wcag-2.2-aa-evaluation.md 看结果，docs/claude/wcag-eval 看原始数据。代码与网站显示的页面是两种东西。

[部署快照 7b7c80d](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/7b7c80d) 保存浏览器可运行的静态页面。该时点的 /preview-a11y/ 已更新为 B。旧的 /preview-a11y-b/ 目录名虽带 b，不能替代当前入口。根目录仍为 0766151 主站。

## 早期稳定节点

[框架 0609898](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/0609898) 对应 snapshot/v0.1-framework。灰稿结构上的首个高保真框架。

[灰蓝 b3b3767](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/b3b3767) 对应 snapshot/v0.2-greyblue-olive。对比卡片、背景与分区层级。

[Zen 12d048d](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/12d048d) 对应 tony/zen-matcha。用 archive/12d048d.jpg 免安装查看。

[插画节点 e162aad](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/e162aad) 对应 snapshot/v0.3-illustrations。archive/illus.jpg 取加入插画的 0e70625。

[协作包 3a3b53d](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/3a3b53d) 对应 snapshot/v0.4-handoff。适合回查交接和职责。

重要区别：snapshot/v0.2 是早期灰蓝体系，网页 /v2/ 是后来的 Nouveau。snapshot/v0.3 也不是 /v3/ Glasgow。
---
# 历史页面与界面素材

## 直接打开可视版本

[原主站](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/)　[首轮交互](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/ux/)　[Nouveau](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/v2/)　[Glasgow](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/v3/)

[动效实验台](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/motion/)　[第二轮动效](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview/)　[早期 Toolkit](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/pre-toolkit2/#/toolkit/r-1)　[当前 Toolkit](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-1)

## 取图标、花饰与图片

[Nouveau 独立 SVG](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/fee1a1b/public/icons/nouveau) 在 tony/nouveau-icons。找图标进入 glyphs，栏目徽记进入 emblems。网页内图形源码在 src/icons/glyphs.ts。

[v2 纹样](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/8cb47aa/src/assets/ornaments) 包括六类栏目花饰、状态、角饰与弹窗徽记。配套文件 src/styles/v2-nouveau.css。

[v3 图案](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/3b1c8d7/src/assets/glasgow) 包括拱窗、玫瑰、立柱和门。配套文件 src/styles/glasgow.css。参考作品与项目自己绘制的实际组件要分别署名。

[B 版插画](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/b9388bb/public/illustrations) 与 [映射文件](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/b9388bb/src/data/illustrations.ts) 一起用。先在具体页面组件里找场景名，再查映射对应的文件。用于 PPT 时保留人物和动作关系，别将示意图当患者照片。

## 只需要历史截图

[Claude 测试图](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/b9388bb/docs/claude/screens) 与 [早期答辩图](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/acb13e0/docs/codex/living/pitch/assets) 分别保留开发历史和 A 版画面。旧图用来解释变化，演示优先用 team/screens 顶层的 B 版。
---
# 按页补拍真实界面

## 先固定视窗

桌面使用 Chrome 或 Edge，Ctrl+0 恢复 100%。打开开发者工具，Ctrl+Shift+M 切换设备模拟，选择 Responsive，输入 1440 × 960。手机对照用 390 × 900；重排案例用 320 × 800。Mac 使用 Command 代替 Ctrl。比较两个版本时保持尺寸、页面位置与模式一致。

## 各页直接入口

08、15　[作品](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/showcase)。找 Finding colour in everyday life。若扇形卡盖住正文，选择第一件作品或切换简易模式并注明。

09　[发帖](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/community/new?type=need)。选择 Use a pseudonym，滚到第 4 步，保留身份与创客分享选项。不要输入个人信息。

10　[需求板](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/co-create?board=needs)　[创意板](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/co-create?board=ideas)　[工作区](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/co-create/projects/pr-1)。先等页面加载，再取目标、反馈与修改状态。

11　[预置结果](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit?q=grip)。打开 001，点 Find someone nearby，再点 Back to this design。不要直接截一个空目录替代带方案上下文的目录。

12　[001](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-1) 打开 Overview 和 Making，然后 [指南 005](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-5)。保持适用范围和未评审提示可见。

13　[贡献管理](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/manage)　[编辑器](https://tz-streampower.github.io/EB-Community-and-Toolkit-Website/preview-a11y/#/toolkit/r-1/manage)。只读查看，不触发发布。

14　在手机尺寸下切换 Simple View。按前后相同区域截图。若要验证名称，在 Elements 中选中该按钮，查看 Accessibility 的 Name 和 pressed 状态。普通截图本身不显示读屏结果。
---
# 导出、裁切与故障处理

## 在浏览器里保存画面

Chrome 或 Edge 开发者工具获得焦点后，按 Ctrl+Shift+P，搜索 screenshot。Capture screenshot 保存当前视窗，适合版本对比。Capture full size screenshot 保存整页，适合回去裁切。Capture node screenshot 保存 Elements 选中的元素，适合单独取工作区的反馈卡。不同界面语言可能显示对应的翻译。

取图前等字体和插画稳定、菜单关闭。原图保留完整语境，另存一张投影裁切稿。长图只取关键区域。正文不得截掉“未验证”“草稿”“是否公开”这类改变结论的条件。

## 命名和发群

推荐名称为 10-goal-B-1440.png。消息中写明页面、版本、视窗、希望突出哪一处。演示截图上不叠加永久箭头。在 PPT 中另加可编辑边框与说明，后续容易换图。

## 如果画面不对

打开后看见首页：检查链接是否完整保留 #/ 和问号参数，群聊复制时容易截断。若仍无法打开，先进入预览首页再从导航进入。

找不到某个按钮：检查普通或简易模式、登录角色、是否选中 001、页面是否已向下滚动。需要干净样例时用新的无痕窗口，避免清掉自己的草稿。

图片不加载：优先使用下载包，确认网络后再刷新。不要直接双击 gh-pages 里的 index.html，模块或资源可能无法加载。

历史页面与今天不同：先比较发布版本号，再看路径是否包含 /preview-a11y/。不使用当前网址推断一周前的样子。

## 转发给组员

“PPT 制作用 team/Slides.pdf，按编号在 team/screens 取图。证据查 Evidence.pdf，图解查 Appendix.pdf 和 figures。普通演示用 /preview-a11y/，/v2/ 和 /v3/ 只用于设计过程对比。缺图可看 GitHub.pdf 的逐页链接和补拍方法。”
---
# 离线复现与精确版本

只需要 PPT 素材时可以跳过本页。以下命令用于已装 Git、Python 和 Node 的同学。先在新目录中克隆一次，避免覆盖正在开发的版本。

## 复现部署快照

在终端逐行运行。第一次克隆需要仓库读取权限。已有本地仓库可以进入仓库目录，从 git fetch 开始。

`git clone https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website.git eb`

`cd eb`

`git fetch origin`

`git worktree add --detach ../eb-pages 7b7c80d`

`python -m http.server 8186 --bind 127.0.0.1 --directory ../eb-pages`

在浏览器打开 http://127.0.0.1:8186/preview-a11y/ 。测试 /v2/、/v3/ 和预览用同一服务器。若系统只有 python3，命令中换用 python3。结束按 Ctrl+C。

## 自动补拍

在另一终端将 team 文件夹复制到空目录，进入该副本。先确保 screens 文件夹存在。脚本会覆盖副本中的同名截图。开发机需 Python Playwright 与 Chromium。

`python -m pip install playwright`

`python -m playwright install chromium`

`python capture.py`

若要比较某个更早的源代码，在仓库目录另建工作树，例如 git worktree add --detach ../eb-zen 12d048d。进入该目录执行 npm ci 和 npm run dev，访问终端显示的本地 URL。需安装对应版本的 Node 及依赖。只取截图无需推送、合并或修改主站。

## 版本验证

使用 git rev-parse HEAD 查看当前工作树提交，git log -1 --oneline 查看说明。B 版源码 b9388bb 和包含多个站点的部署 7b7c80d 属于不同提交。讲稿与图解在 codex/eb-design-log 分支，未改动产品代码。
