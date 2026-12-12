# EB · Midjourney 出图单 v2

2026-12-12 · [Claude PR #29 清单](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/1e820f527cc602a67d3eab38cdce28cf1a3a14c2/docs/claude/illustration-replacements.md) · [故事组件](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/1e820f527cc602a67d3eab38cdce28cf1a3a14c2/src/components/ToolkitStory.tsx) · [M6 图库](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/tree/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout)

## Tony 先跑两张

优先 A1、A2。旧版 S01 竖图改为厨房晚景 4:3，S05 方图改为双人工作台 2:1。旧文件名 eb-*.webp 停用，以下路径相对 public/illustrations/。旧 C01–03 是社群图，与新版 C1–3 产品图分开。H01、C01–03、A01、K01 留在站点候选池，R01 并入 C6。旧版其他同场景以本表为准。

用 [bridge](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/bridge.webp) 做统一线描风格，或选 [sail](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/sail.webp) 取暖橙群像。逐条复制英文。含字书页只看排版。沿用旧包 hang-artwork-a 的人物发型、grip-on-desk-a 的蓝灰握套，A1 定稿后固定人物。配色服装为连续性建议。每张生成一幅完整当代场景，HTML 负责所有文字。

## Claude 接图核对

- PR #29 的两个位置共用 plate。分别接 storyMaya 和 storyMakingHers，A1 使用动作 alt，A2 为空。Simple View 只读正文。保持六段全文和跳过入口。
- **A2 遮挡修正**。清单估算右下 55%，实际 CSS 上块 7/12、下块 4/12，分别覆盖横向 50–91.7% 和 25–91.7%。底部从四分之一处开始留静区。cover 左对齐会随容器裁切，脸和手优先放左上至中段。用实际英文在 1280、390、200% 缩放复查，必要时让文字回流。
- Tony 新增独立文件与 key。Claude 在负责人协调后按记录和视角接图，核对 sceneAlt。C3 不全局覆盖 sketch，C4、C5 各有独立 key。C6 只替换对应制作方。保留旧图作为后备。交付 WebP，质量约 80。以下为待生成规格。

## 首轮 · 故事双页

### A1 · S01 · `story/maya-everyday.webp`

2400×1800 · 4:3 · [参考 p48](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p48.webp)

傍晚厨房餐桌。Maya 坐在**左下三分之一**，侧身，手握加了握套的细笔在速写本上画。上半部是窗、植物或灯，竖向线条（p48 的白桦）。 图片本身不放字，文字在右侧 40% 独立栏。**右边缘约 8% 保持安静**，与文字栏的分隔线衔接。对象位置 `left bottom`，所以左下必须完整。

```text
At dusk Maya draws a nasturtium in a sketchbook with a slim black fineliner in a padded blue-grey holder at her kitchen table. Profile, hand, grip and page grouped low on the left, comfortably inside the edges. A window mullion and a tall plant rise behind her. Quiet rightmost eight percent. Maya is a young adult artist with a low dark bun, sage cardigan and soft protective hand covering. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### A2 · S05 · `story/making-it-hers.webp`

2400×1200 · 2:1 · [参考 p34](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p34.webp)

一张连续画面。Maya 和 Alex 在社区工作台，**主体全在左侧 45%**：Maya 试握套、调角度，Alex 拿着打印出的套筒。远景可有 3D 打印机。 **右下约 55% 宽 × 下 60% 高**会被两块阶梯形纸色文字块盖住：这块区域只画低对比的墙面、桌面或水纹肌理，不放人物、手、工具。上方 20% 可留天空或窗光。

```text
Maya chooses a grip angle while Alex, a volunteer maker in a rust overshirt, holds a spare printed sleeve beside her. Both people gathered closely at the far left of a community workbench. Faces high left, hands and pen at mid height near the left fifth. Continuous pale wall on the right, plain tabletop across the lower third. Soft high window light. Maya is a young adult artist with a low dark bun, sage cardigan and soft protective hand covering. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 2:1 --no lettering, typography, watermark, decorative border, caption boxes
```

## 第二批 · 物件与本地资源

### C1 · T01 · `scenes/grip-side.webp`

2400×1800 · 4:3 · [参考 bridge](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/bridge.webp)

握套与笔的侧视，速写本作背景，暖纸色

```text
Precise side view of a single slender black pen passing through a short thick rounded blue-grey sleeve on a sketchbook. Both ends visible, horizontal silhouette inside the central two thirds, gentle shadow. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### C2 · T02 · `scenes/grip-in-use.webp`

2400×1800 · 4:3 · [参考 p48](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p48.webp)

手握笔画画，手部只露手背与握套

```text
Close rear view of an adult hand in a thin soft protective glove holding a black pen in the same blue-grey padded grip, drawing a leaf. Only back of hand, grip, nib and paper in view. Contact point centred. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### C3 · T03 · `scenes/grip-parts.webp`

2400×1800 · 4:3 · [参考 bridge](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/bridge.webp)

平铺分解：套筒、可拆软包、两根松紧带、三支不同粗细的笔

```text
Overhead inventory on warm ivory paper. One hollow blue-grey sleeve, one separate removable soft wrap, two distinct elastic loops and three black pens of visibly different thicknesses. Each item separate, aligned and fully visible. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### C4 · 新增 · `scenes/guide-illustrated.webp`

2400×1800 · 4:3 · [参考 p24](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p24.webp)

打开的图解说明书，旁边是大字版和读屏图标

```text
An open illustrated guide with simple sequential drawings of a pen holder next to a large-print booklet suggested by thick abstract lines and a small audio accessibility symbol. Group both books within the central square. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### C5 · 新增 · `scenes/adaptation-worksheet.webp`

2400×1800 · 4:3 · [参考 p48](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p48.webp)

填了一半的目标表格和一支笔，强调这是一张纸，不是产品

```text
One partially completed goals worksheet with a few check marks, simple blank rules and one pencil laid diagonally on a kitchen table. Overhead view, paper and pencil fully inside the central square. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### C6 · R01 · `scenes/maker-studio.webp`

2400×1350 · 16:9 · [参考 bridge](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/bridge.webp)

无台阶入口的社区工作室，门内可见 3D 打印机

```text
An accessible community workshop with continuous step-free approach, a wheelchair user entering through a level doorway, a small 3D printer clearly visible inside. Modern brickwork, soft foliage. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 16:9 --no lettering, typography, watermark, decorative border, caption boxes
```

## 后续 · B7 只供 B4 配色

### B1 · S02 · `story/what-gets-in-the-way.webp`

2400×1600 · 3:2 · [参考 p13](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p13.webp)

动作在**上半部**：胶带缠笔、换笔、停下来揉手 **下方 40%** 安静，放纸色矩形

```text
Maya rests her hand next to a tape-wrapped fineliner and a second slim pen on a desk. All action in the upper half. Lower forty percent quiet pale tabletop. Maya is a young adult artist with a low dark bun, sage cardigan and soft protective hand covering. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 3:2 --no lettering, typography, watermark, decorative border, caption boxes
```

### B2 · S03 · `story/talking-with-a-maker.webp`

2400×1600 · 3:2 · [参考 p31](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p31.webp)

两人对话在**左下**，中间是一张手写目标纸 **右上 40%×45%** 安静

```text
Maya points to a goals sheet with pencil marks as Alex in a rust overshirt listens at eye level. Both faces and sheet low left, upper right quadrant plain plaster wall. Maya is a young adult artist with a low dark bun, sage cardigan and soft protective hand covering. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 3:2 --no lettering, typography, watermark, decorative border, caption boxes
```

### B3 · S04 · `story/making-together.webp`

2400×1030 · 21:9 · [参考 p26](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p26.webp)

横向动作带：三个原型从左到右排开，两双手在比较 上下两条各约 20% 高安静，夹住画面

```text
Maya and Alex in rust compare three distinct sleeve prototypes arranged left to right on a workbench. Two pairs of hands and prototypes in the middle horizontal strip. Quiet top and bottom fifths. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 21:9 --no lettering, typography, watermark, decorative border, caption boxes
```

### B4 · S06 · `story/sharing-back.webp`

2400×1200 · 2:1 · [参考 p36](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p36.webp)

连续群像：社群聚会，有人举起画作 **中部横向约 25% 高**的安静带，让文字带穿过

```text
Maya holds her botanical artwork high among peers at a community gathering. Faces and artwork in the upper third, one orange scarf. A continuous plain band across the middle quarter, matching furniture legs below. Maya is a young adult artist with a low dark bun, sage cardigan and soft protective hand covering. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 2:1 --no lettering, typography, watermark, decorative border, caption boxes
```

### B5 · 新增 · `story/quote-frame.webp`

1920×2400 · 4:5 · [参考 p24](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/p24.webp)

两侧植物或窗框形成框景 **中间约 45% 宽竖向窄栏**完全安静，放一句短引语

```text
A quiet kitchen window framed by trailing plants along both outer edges. Central half entirely calm warm wall light with no objects. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 4:5 --no lettering, typography, watermark, decorative border, caption boxes
```

### B6 · 新增 · `story/chapter-break.webp`

2400×1030 · 21:9 · [参考 bridge](https://github.com/TZ-StreamPower/EB-Community-and-Toolkit-Website/blob/23aad5f4b69b6e9dee5522dadaedd057d01cd895/handoff/references/m6_2156_jugendstil-layout/bridge.webp)

水面排线、桥、远近层次，无人物 无文字，装饰性，alt 空

```text
A contemporary canal bridge with delicate parallel hatching, olive ripples and receding arches in evening light. Empty landscape. Contemporary setting, Viennese Jugendstil colour lithograph, fine umber contours, flat mineral greens, restrained orange accent, warm ivory grain, full bleed --ar 21:9 --no lettering, typography, watermark, decorative border, caption boxes
```

## 可选 · 技术草图，发布前逐项核对实物与图示

### D1 · 可选 · `steps/001-measure.webp`

2400×1800 · 4:3

笔平放在打印的尺寸卡上

```text
One pen lying flat on a sizing card, top view, clear alignment, unlabelled. Plain technical line drawing, uniform ink, white background --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### D2 · 可选 · `steps/001-print.webp`

2400×1800 · 4:3

打印床上的套筒

```text
One short hollow cylindrical sleeve resting on a printer bed, clear side perspective. Plain technical line drawing, uniform ink, white background --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

### D3 · 可选 · `steps/001-fit.webp`

2400×1800 · 4:3

笔插入套筒，用松紧带固定

```text
A pen inserted through a sleeve secured by elastic bands, isolated side view. Plain technical line drawing, uniform ink, white background --ar 4:3 --no lettering, typography, watermark, decorative border, caption boxes
```

C3 人工清点 1 套筒、1 软包、2 松紧带、3 笔。C4 图标与 D1 标尺由设计者校准后叠加。D 组只作草图。
