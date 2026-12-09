# 景点详情页设计规范

版本：1.2

## 1. 目的

本规范适用于所有景点详情页，包括长江索道、洪崖洞、解放碑、磁器口、
大足石刻、武隆、三峡博物馆等页面。

目标不是把所有景点做成相同外观，而是让景点页遵循相同的阅读顺序和交互
方式。游客进入任意景点页面时，不需要重新学习如何：

- 判断这个景点是否值得去。
- 理解游览体验。
- 查看票价、开放时间、交通和购票方式。
- 选择最佳时间、季节或游览场景。
- 找到周边可顺路游览的地点。
- 查询常见问题。

页面应优先激发兴趣，再把实用信息放在清晰的入口后面，让游客在需要时点击
展开。

## 2. 设计原则

### 2.1 先吸引，再解释

首屏优先传达景点的视觉特色和核心体验，不先堆叠票价、交通和长段说明。

### 2.2 同一顺序，不同表达

所有景点页使用统一的信息顺序，但可根据景点类型选择大图叙事、图文交错、
对比表、路线图或横向场景带。不要为了统一而复制完全相同的卡片组合。

### 2.3 信息按需出现

票价、购票渠道、开放时间、交通、护照购票、无障碍等实用信息以入口形式
呈现。用户点击后再查看详细内容。

### 2.4 每个模块只解决一个问题

一个模块承担一个主要任务。不要在体验区混入完整购票流程，也不要在首屏
同时展示所有实用信息。

### 2.5 图片必须说明具体地点或体验

优先使用真实照片、路线图、站房、车厢、入口、展品、街区或景观图片。
泛化城市天际线、纯氛围图和装饰性素材不能替代景点主体。

## 3. 标准页面结构

所有景点详情页按以下顺序组织内容：

| 页面区域 | 统一职责 | 默认展示方式 |
| --- | --- | --- |
| Hero | 大图、简短标题、一句话吸引力描述 | 直接展示 |
| Experience | 用图片和短语说明实际游览体验 | 直接展示 |
| Quick Info | 票价、耗时、最佳时间、拥挤度等摘要 | 直接展示，保持简短 |
| Plan Your Visit | 购票、交通、开放时间、护照和无障碍入口 | 摘要加点击展开 |
| Best Experience | 时间段、季节、摄影或游览场景 | 直接展示 |
| Explore Nearby | 周边景点、街区或路线入口 | 直接展示 |
| FAQ | 折叠式常见问题 | 点击展开 |

景点页还应在正文之后保留：

- 信息来源和核实日期。
- 相关指南。
- 下一步行动。

`Visitor Perspective`、视频或专题故事可以作为扩展模块放在 FAQ 之后，但不得插入、打乱上述七个核心区域。

## 4. 各区域规范

### 4.1 Hero

目的：让游客在几秒内理解“这是什么地方”和“为什么值得去”。

必须包含：

- 一个 H1，直接写明景点名称或核心体验。
- 一张能够辨认景点主体的真实大图。
- 一到两句简短吸引力描述。
- 当前运营状态或重要提醒。
- 最多两个主要入口，例如 `See the experience` 和 `Plan your visit`。

Hero 不应包含：

- 完整票价表。
- 完整开放时间表。
- 长段落历史介绍。
- 多个互相竞争的行动按钮。

移动端首屏应至少露出下一模块的一部分，避免整屏只有文字。

### 4.2 Experience

目的：用画面回答“去了以后实际是什么感觉”。

建议展示两到四个体验亮点，例如：

- 从空中看河流和城市。
- 穿过老街、展馆、山口或步道。
- 夜景、建筑尺度或交通方式。
- 摄影、亲子、历史或美食体验。

每个亮点只包含：

- 一张有明确主体的图片。
- 一个短标题。
- 一到两句描述。
- 可选的一个体验标签。

图片与文字应交替或使用不等权重布局。避免连续多组相同的白底卡片。

### 4.3 Quick Info

目的：让游客快速判断时间、预算和游览强度。

建议保留三到五项：

```text
参考票价
建议游览时间
最佳时间
拥挤程度
入口或站点
```

只显示决策所需的最短信息。详细说明统一放入 `Plan Your Visit`。

涉及票价、开放时间和交通规则的信息必须带核实日期。

### 4.4 Plan Your Visit

目的：把实用信息集中到用户需要时能够快速找到的位置。

该区域至少提供以下入口：

- `Tickets & booking`
- `Opening hours`
- `Getting there`
- `Foreign visitor help`
- `Accessibility and difficulty`

每个入口的默认状态只显示：

- 标题。
- 一行摘要。
- 验证状态或关键提醒。

点击后展开详细步骤、官方渠道、护照和支付说明、交通出口、无障碍限制等。

入口应使用明确的文字标签。触控区域不小于 `44 x 44 px`，并支持键盘操作
和可见焦点。

票务入口不得直接承诺可预订或固定票价。详情内应先提供站内说明，再链接到
官方来源。

### 4.5 Best Experience

目的：帮助游客根据时间和兴趣选择最佳体验。

可按景点类型选择一种表达：

- 白天、日落、夜间对比。
- 春、夏、秋、冬对比。
- 步行、摄影、亲子、历史或轻松路线场景。

每项至少说明：

- 适合谁。
- 看到或体验到什么。
- 需要付出的时间、体力或拥挤成本。

若使用标签页或筛选器，必须支持键盘方向键、`Home`、`End` 和清晰的选中
状态。不得只依赖颜色表示选择。

### 4.6 Explore Nearby

目的：帮助游客把单个景点变成顺路的半天或一天路线。

展示两到四个周边地点，优先使用：

- 真实地点名称。
- 步行、地铁或短途打车关系。
- 与当前景点的连接方式。
- 站内已有指南链接。

避免只写“周边还有很多景点”。每个入口都应说明“为什么顺路”和“接下来
怎么走”。

### 4.7 Visitor Perspective（可选扩展）

目的：在完整攻略之外，提供一个真实游客视角的阅读入口，让访客从其他人的
路线、感受和取舍中理解这个景点。

如果页面需要额外故事层，可以提供 `Visitor Perspective` 入口。内容可以是：

- 第一人称游客游记。
- 以游客视角撰写的景点体验文章。
- 访客问答或简短访谈。
- 围绕亲子、摄影、无障碍、独自旅行或首次访华等主题的体验文章。
- 游客如何把该景点放进半日或一日路线的真实案例。

入口默认直接展示，但只需占据一个紧凑模块。必须包含：

- 明确的文章或体验标题。
- 一句说明“读者会看到什么”的摘要。
- 阅读时间、视频时长或内容类型。
- 一个明确行动入口，例如 `Read the visitor story` 或
  `See a visitor's experience`。
- 如果是站内文章，必须链接到已有内容；不得虚构标题、作者或体验来源。

入口可以搭配一张人物、现场或路线图片，但图片必须与文章内容直接相关。
不要使用泛化游客合影或装饰性素材。

推荐内容数据：

```text
title
excerpt
href
contentType
readingTime
image
imageAlt
```

如果暂时没有游客角度文章，可以链接到站内已有的首次到访指南、真实行程、
亲身体验说明或相关主题文章。不要用普通文章列表代替这个入口。

模块位置固定在 `FAQ` 之后。桌面端可使用横向编辑式入口，移动端应保持单列，
不与周边地点入口混成同一组卡片。

### 4.8 FAQ

目的：回答会影响游客决策的具体问题。

建议每次推出五到八项，使用折叠式问答。问题应聚焦：

- 是否值得去。
- 需要多长时间。
- 是否适合儿童、老人或恐高人群。
- 天气或季节影响。
- 购票、护照、支付或预约问题。
- 行李、摄影、穿着和交通问题。

答案先给结论，再补充限制和官方确认方式。

## 5. 页面视觉规则

- 页面内容宽度保持稳定，正文不要横跨整个桌面屏幕。
- 同一区域内的图片使用一致比例。
- 固定媒体区域声明宽高或 `aspect-ratio`，避免布局跳动。
- Hero 使用 `loading="eager"` 和高抓取优先级；其余图片使用懒加载。
- 优先提供 `480w`、`960w` 和适用时的 `1600w` WebP 版本。
- 景点照片必须来自可核实地点，并记录来源页、作者或机构；不得用生成图、
  泛化城市天际线或无关素材冒充具体地点。
- 卡片只用于重复条目、弹窗或真实工具，不用于包裹普通正文段落。
- 页面的大图、信息带、路线图和文字段落应有不同节奏，避免整页都是等宽
  白底模块。

## 6. 响应式规则

- 检查 `360`、`390`、`768`、`1024` 和桌面宽度。
- 页面本身不得出现横向滚动。
- 横向图片轨道、路线图或对比表只能在自身容器内滚动。
- 三列以上内容在移动端改为单列或两列；场景选择建议改为横向轨道。
- 按钮、筛选器和展开控件触控区域不小于 `44 x 44 px`。
- 文字不得重叠、裁切或超出父容器。
- 展开后的票务、护照和交通说明不得遮挡导航或固定底栏。

## 7. 内容与写作规则

- H1 使用景点名称或一句直接对应的核心体验。
- 第一段回答“为什么值得去”，不要先写行政信息。
- 每段控制在一个主要观点，避免长篇背景介绍。
- 体验描述使用具体动作、地点和视觉细节。
- 票价、排队、开放时间和交通规则写成可核实的参考信息。
- 不承诺“无需排队”“一定能买到票”或“护照一定可以线上购票”。
- 图片 alt 文本必须说明具体地点、交通方式、体验或对象。

## 8. 互动与可用性

- 所有点击入口必须有可见名称。
- 展开入口默认不加载外部脚本或地图引擎。
- 使用折叠问答、抽屉或锚点跳转时，不改变页面基本阅读顺序。
- 动态状态必须通过可见文字或标准 ARIA 属性表达，不能只用颜色。
- 动画不得影响阅读；启用 `prefers-reduced-motion` 时关闭缩放和滚动动画。
- 点击展开后，浏览器返回、焦点位置和移动端返回行为应保持可预测。

## 9. 推荐组件划分

后续开发可优先复用或建立以下共享组件：

- `AttractionHero`
- `AttractionExperience`
- `AttractionQuickInfo`
- `AttractionPlanYourVisit`
- `AttractionBestExperience`
- `AttractionNearby`
- `AttractionFaq`
- `AttractionVerification`

组件负责统一交互和信息顺序，具体文案、图片、票价、交通和场景由内容数据
提供。

可选扩展组件：

- `AttractionVisitorPerspective`
- `AttractionStoryStrip`
- `AttractionVideoEmbed`

## 10. 验收清单

- [ ] 页面包含 Hero、Experience、Quick Info、Plan Your Visit、
      Best Experience、Explore Nearby 和 FAQ，且顺序正确。
- [ ] 首屏能回答“这是什么地方”和“为什么值得去”。
- [ ] 票价、交通、开放时间和护照购票说明通过入口按需展开。
- [ ] 用户不展开面板也能获得主要决策摘要。
- [ ] Experience 使用真实图片和简短说明，不是连续长文。
- [ ] Best Experience 明确适合人群、时间和体验取舍。
- [ ] Explore Nearby 提供至少两个真实地点及顺路关系。
- [ ] 若使用可选 Visitor Perspective，链接到实际存在的内容，不使用占位链接或虚构来源。
- [ ] FAQ 使用折叠式交互。
- [ ] 页面只有一个 H1，标题层级不跳级。
- [ ] 所有图片有有效 alt 和固定尺寸或比例。
- [ ] 桌面和移动端均无页面横向溢出、文字重叠或控件遮挡。
- [ ] 所有互动控件可通过键盘使用，并具有可见焦点。
- [ ] 票价、开放时间、运营状态和交通规则保留核实日期与来源。

## 11. 推荐衡量指标

- Hero 到 Experience 的滚动到达率。
- `Plan Your Visit` 各入口的点击和展开率。
- `Tickets & booking` 到官方来源的点击率。
- `Explore Nearby` 的站内跳转率。
- 可选 `Visitor Perspective` 的点击率、阅读完成率和后续站内跳转率。
- FAQ 展开率和页面退出位置。
- 桌面端与移动端的核心入口点击差异。

## 12. 三种详情页模板

详情页保持统一组件、排版和可用性标准，但根据景点体验选择不同叙事模板。

### Template A：Landmark & Photography

适用：李子坝、长江索道、魁星楼。

内容顺序：

```text
Hero
→ Quick Info
→ Story / How It Works
→ Viewpoint Gallery
→ Experience Timeline
→ Photography Guide
→ Plan Your Visit
→ Explore Nearby
→ Is This Place Right for You?
→ FAQ
→ Full Field Guide
→ Sources
```

重点：真实大图、最佳视角、拍摄位置、时间与空间体验。

### Template B：Walking & Neighborhood

适用：十八梯、磁器口与龙门浩。

内容顺序：

```text
Hero
→ Quick Info
→ Story
→ Area Comparison
→ Street and Lane Gallery
→ Walking Route
→ Photography Guide
→ Plan Your Visit
→ Explore Nearby
→ Is This Place Right for You?
→ FAQ
→ Full Field Guide
→ Sources
```

重点：区域差异、步行方向、坡度、台阶、街巷细节和餐饮场景。

### Template C：Culture & City Views

适用：鹅岭公园、南山、南滨路、三峡博物馆。

内容顺序：

```text
Hero
→ Quick Info
→ Why Visit / Choose Your View
→ Discovery or Viewpoint Gallery
→ Visit Plans
→ Optional Experience Timeline
→ Photography Guide
→ Plan Your Visit
→ Explore Nearby
→ Is This Place Right for You?
→ FAQ
→ Full Field Guide
→ Sources
```

重点：文化主题、景观比较、天气和时间选择，以及 90 分钟、2–3 小时和组合路线。

### Overview：体验索引页

`15 Experiences That Make Chongqing Different` 使用独立总览模板，按体验类别
组织卡片，每张卡片只包含图片、短描述、建议时间和完整指南入口。

## 13. 当前实现映射

洪崖洞继续使用独立夜景专题实现：

- `src/components/attractions/hongyadong/HongyadongDetail.astro`
- `src/data/hongyadong.ts`
- `src/styles/attractions-detail.css`

其余详情页通过统一入口分发到三种模板：

- `src/components/attractions/editorial/AttractionEditorialPage.astro`
- `src/components/attractions/editorial/LandmarkEditorial.astro`
- `src/components/attractions/editorial/WalkingEditorial.astro`
- `src/components/attractions/editorial/CultureEditorial.astro`
- `src/components/attractions/editorial/ExperiencesOverview.astro`
- `src/data/editorial-attractions.ts`
- `src/styles/attraction-editorial.css`

本次改版严格使用优化文档提供的图片。响应式文件与来源记录位于
`public/images/attractions/editorial/CREDITS.md`。页面不得用生成图、无关城市
照片或旧版正文图片替代这些指定素材。
