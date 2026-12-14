![一妆一页 · One Look One Page](preview/welcome.png)

# 一妆一页 / One Look One Page

> 一妆一页，页页有记。把每一次妆容，翻成一页。

> Logo 与横版 lockup 仍是上一版占位，最后再改；当前先定名字、配色、欢迎页和动效。

一个**本地优先**的化妆品使用 / 消耗记录 PWA。先给自己和身边几个朋友用，不登录、不订阅、数据默认只在本机。

这个项目最初是给一位 **J 人好朋友**做的：她习惯做计划，也认真记录每一次妆容和每一件产品。希望它真的能帮到她；也谢谢她提供设计灵感和基础数据。

## 在线地址

- 入口页：<https://zhengjiabei1.github.io/makeup_list/>
- 玫瑰版：<https://zhengjiabei1.github.io/makeup_list/prototype/>
- 绿色版：<https://zhengjiabei1.github.io/makeup_list/prototype-green/>

两个版本地址独立，欢迎封面、PWA 图标和本地存储也各自分开；两个桌面图标都叫「一妆一页」，用玫瑰 / 鼠尾草配色区分。

## 现在有什么

| 文件 | 内容 |
| --- | --- |
| `docs/01-备忘录分析.md` | 对 6 份原始备忘录的拆解与量化分析 |
| `docs/02-产品设计.md` | 产品定位、信息架构、核心流程、MVP |
| `docs/03-技术方案.md` | PWA 技术选型、数据模型、iOS/Android 兼容 |
| `docs/04-品牌与界面.md` | 名字、Logo、浅色 / 深色、配色、UI 布局 |
| `docs/05-竞品调研.md` | 2026-12 竞品与开源社区调研、设计取舍 |
| `docs/06-产品数据库调研.md` | 产品库/我的产品、可接入数据库、授权与推荐方案 |
| `brand/` | Logo 标记、App 图标、横版 lockup、主屏幕 PNG |
| `prototype/index.html` | 高保真可交互原型（奶油玫瑰版） |
| `prototype-green/index.html` | 鼠尾草绿独立版本（Sage Milk） |
| `poster.html` | 中文竖版 UI 展示海报（1600 × 2588） |
| `poster-en.html` | 英文横屏 UI 展示海报（1920 × 1080） |
| `poster-sage.html` | 绿色版中文竖版 UI 海报（1600 × 2588） |
| `preview/` | 欢迎页、iPhone、浅色 / 深色、产品与语言预览；`green-*` 是绿色版，`ui-poster*.png` 是海报成图 |

### 名字

当前采用 **一妆一页 / One Look One Page**，品牌语 **一妆一页，页页有记**。

| 中文 | 英文 | 气质 |
| --- | --- | --- |
| **一妆一页** | **One Look One Page** | 一次妆容一页；直译，英文用户一眼就懂 |
| 妆簿 | FOLIO | 书卷、安静；太像艺术书 |
| 一妆一页 | CARNET | 旧名；法式小记事本，优雅但不好读 |
| 有妆 | MADE UP | 温暖、包容，英文有双关 |
| 妆台灯下 | LAMPLIGHT | 旧梳妆台的画面感 |
| 妆物志 | OBJECTS | 产品与消耗档案 |
| 四时 | ALMANAC | 旧名，季节感太强，已弃用 |

英文名怎么用：

- 顶栏短位：`ONE LOOK · ONE PAGE`
- 欢迎页 / 分享页：`One Look, One Page.`
- 英文品牌语：`A page for every look.`

完整取舍见 `docs/04-品牌与界面.md` 第 1 节。

## 三分钟看懂用户

- 她记录的单位是**一次妆容**，不是单品消耗量：`9.15 橘朵杏 pl em08`。
- 真正的小习惯是**手动累计**：月底写 `陆 46`（当月 6 次 / 全年 46 次），单品写 `w04(49)`。
- 3 年半约 **255 次**化妆，2026 年截至 11/29 已 **70 次**；11 月化了 **18 次**。
- 四份库存清单约 **80 个产品**，只有 **9 个**被标记为用完——日志和库存是脱节的。
- 简写高度个人化且有歧义：`bm / bmy1`、`莲`、`tg`、`pl`、`w04`；同一产品有 `唯资 / 唯姿 / 维姿`、`colorkey / colk / clk` 多种写法。

## 竞品结论

2026-12 调研了 Vannie、BeautiStics、Project Pan、ShelfCheck、空瓶记、Vanige、GlowinMe、BeautyMark、Makeup Shelf、美丽修行、凹凹啦等产品，以及 GitHub 开源项目。

- 市场几乎都在做「产品库 + 过期提醒 + Project Pan」，功能同质化。
- 多数要订阅或登录；免费额度 10 / 20 / 30 件不等，用户对门槛很敏感。
- 多数是「产品中心」；你的记录是「妆容中心」——一次妆容 + 3–5 件产品。

所以一妆一页的差异点是：

1. **记录一次妆容，而不是给一个产品 +1。**
2. **只给自己和朋友用，免费、本地、无账号。**

完整对照与来源见 `docs/05-竞品调研.md`。

## 奶油玫瑰，浅色 / 深色

只保留奶油玫瑰（Rose Milk）的深浅层次 + 暖中性色，不再做春夏秋冬四套配色。浅色像奶油纸，深色像压暗的梅子；所有强调色仍然只有这一种粉。

顶部是固定的品牌栏：Logo 标记 + 一妆一页 / ONE LOOK · ONE PAGE。页面内容滚动时品牌栏保持不动。顶栏 64px，中文 18px，英文位 7px；右侧不再放 tagline。

| 角色 | 浅色 | 深色 |
| --- | --- | --- |
| 页面底 | `#FFF9F7` | `#1A1214` |
| 卡片 | `#FFFFFF` | `#241A1D` |
| 主文字 | `#4A3A3F` | `#F8EFF0` |
| 顶栏 / 底栏 | `#FBE2E5` | `#3E2A2F` |
| 主粉 / 深粉 / 浅粉 | `#F2A7B0` / `#B25464` / `#FFF1F1` | `#F2A7B0` / `#B45A6B` / `#3A252A` |
| Hero | `#F5B6BD → #E699A3` | `#B25464 → #8E3E4E` |

主按钮统一用 Today Hero 的蜜桃粉渐变（`#F5B6BD → #E699A3`）配深墨字；`#B25464` 深粉只保留给文字强调、图表和装饰点。

Logo 仍是上一版「一页纸 + 一枚小圆镜」占位；新方向最后再定。

中文界面与字标使用 Microsoft YaHei（微软雅黑），系统没有该字体时回退到 PingFang SC / Noto Sans SC；英文名和英文小字用 Avenir Next / Helvetica Neue，避免全大写时字面太挤。标题用暖墨色，不用纯黑。

卡片节奏参考了 PawDays 的信息层级（主卡、列表首项强调、日历摘要），但配色、图标、字体和品牌语言完全不同。

浅色示例：

![浅色记录页](preview/today-light.png)

浅色 / 深色和外观设置：

![浅色与深色](preview/appearance.png)

外观只有「浅色 / 深色」两个按钮；首次打开跟随系统，手动选择会记住。

iPhone 预览（浅色）：

![iPhone 预览](preview/ios-today.png)

深色外观设置：

![iPhone 深色外观](preview/ios-appearance.png)

点日历上有记录的日期，或点最近，会打开当天完整记录：

![妆容记录](preview/wear-detail.png)

## 绿色版本 · Sage Milk

另做了一版以鼠尾草绿为主的独立版本，入口在 `prototype-green/index.html`；原来的奶油玫瑰版 `prototype/index.html` 保持不变。布局、交互、数据和多语言都一样，只换整套色板、App 图标和 PWA 主题色。

| 角色 | 浅色 | 深色 |
| --- | --- | --- |
| 页面底 | `#F7FBF7` | `#101813` |
| 卡片 | `#FFFFFF` | `#19251D` |
| 主文字 | `#35463A` | `#EDF6EF` |
| 顶栏 / 底栏 | `#DDEBE0` | `#243328` |
| 主绿 / 深绿 / 浅绿 | `#9CC8A6` / `#4F7A59` / `#EFF8F1` | `#9CC8A6` / `#6E9F7A` / `#223229` |
| Hero | `#A8CDB2 → #7FAE8C` | `#5E8A67 → #3F6248` |

![绿色欢迎页](preview/green-welcome.png)

![绿色记录页](preview/green-today.png)

绿色版海报：[poster-sage.html](poster-sage.html) · [PNG](preview/ui-poster-sage.png)。封面是同款 B 版：底部横排宋体、月亮猫圆章、页镜小印章和窄腰封。

> 绿色版是独立快照，方便单独分享；主原型仍是玫瑰版。它有自己的浏览地址、封面、存储键和配色；桌面图标也叫「一妆一页」，不再加「绿」后缀。换色集中在 `prototype-green/green.css`。

## 欢迎页与动效

首次打开是一张浅纸 B 版封面：上方一枚圆形书封插图，睡在月亮上的黑猫，底部横排宋体「一妆一页」和一行 `ONE LOOK, ONE PAGE`，标题上方一枚页镜小印章，底部窄腰封里是一枚主题色的「翻开一页」按钮（玫瑰版蜜桃粉，绿色版鼠尾草绿）。没有 01、tones 或配色小圆点。点「翻开一页」或向左滑，封面翻过去就是今天的记录；「先看看」会跳过。绿色版同款，插图中的月亮和星子调成鼠尾草绿。

![欢迎页](preview/welcome.png)

![翻页](preview/welcome-motion.png)

动效不是装饰，而是把「翻页、记录、消耗」这几个动作做得更像手帐：

- 欢迎页：圆形书封插图、双框纸面、页面翻转
- 全局：Tab 滑片、书本翻页切换、按下 ripple、列表 / 搜索结果轻 stagger、弹层下拉关闭
- 记录：保存后花瓣庆祝；Hero 猫猫可点
- 我的：点头像打开选择器（4 个预设或上传图片）；昵称和个性签名可编辑
- 统计：柱状图、排行、甜甜圈入场
- 尊重 `prefers-reduced-motion`；`?motion=0` 可关掉动效
- 预览参数：`?welcome=1` 强制欢迎页，`?welcome=0` 跳过，`?preview=390` 固定 390×844

## 四国语言

中文 / English / 日本語 / 한국어。在「我的 → 语言」切换；默认跟随浏览器语言，手动选择会记住。

![四种语言](preview/languages.png)

- 界面文案、日期、星期、按钮、空状态都会跟着切换
- 产品名、妆容标题、备注属于用户内容，保持原样
- 预览参数：`?lang=zh|en|ja|ko`

## 产品页

产品页负责建库，不靠底部加号：

- 顶部三个按钮：**搜索 / 分类 / 添加产品**，不再放大标题「产品」和「我的收藏」。
- 「搜索」打开底部搜索弹层：输入品牌、类型、型号、色号或简写，点结果直接进产品详情；清空时显示常用产品。
- 「分类」打开分类弹层：查看每个分类有多少件、点分类直接筛选、新建分类、删除没用过的自定义分类；默认分类锁定。
- 「添加产品」：照片可选；品牌、类型、型号、色号手动输入；产品类别字段已从表单移除，从分类筛选进入添加时沿用当前分类，否则归入「其他」。名称按「品牌 → 类型 → 型号 → 色号」自动拼，缺哪一项就跳过哪一项。
- 可填购入价格、今年使用次数、累计使用次数、拆封日期、限使用日期和状态（在用 / 空瓶）；之后随时能改。
- 分类筛选按钮后面用括号显示数量，如「粉底（6）」；不再单放「在册 / 空瓶 / 吃灰」总览。
- 产品列表每行左侧是 40px 产品图或类别插画，右侧只保留今年使用次数。第二行用小字显示「拆封 YYYY.MM.DD · 到期 YYYY.MM.DD」，没有日期就不显示。90 天未用标签保留。
- 产品详情右上角可以编辑：品牌、类型、型号、色号、状态、价格、使用次数、日期和图片都能改；旁边可以删除产品，二次确认后从列表和统计移除。
- 添加产品时输入一个新类别，会自动加入分类，不需要先建分类。
- 底部只有 4 个 Tab：记录 / 产品 / 统计 / 我的。记录入口在首页 Hero，不重复放加号。

![产品页](preview/products.png)

搜索和分类都从底部弹出，不再在页面里展开：

![产品搜索弹层](preview/search-sheet.png)

点开产品，右上角可以编辑品牌、类型、型号、色号、状态、价格、使用次数、日期或图片，也可以删除：

![产品详情](preview/product-detail.png)

## 统计与我的

统计页不显示「回顾 / 统计」页头；四个板块用「3px 粉色小竖条 + 16px 标题」区分，不编号、不用分隔线，靠留白分组。年份选择放在「化妆次数统计」卡片左上角：`2026年`，默认 2026，可选 2023–2026 或所有年份。

- **化妆次数统计**：年份下拉在卡片左上角，右上角并排两张粉色小卡，左边 30px 的「70 次」，右边「化妆次数最多月份 11月（18次）」；选所有年份时数值变，标签不变；下面接月度柱状
- **产品使用次数统计**：产品横条排行，每行左侧加产品照片 / 类别插画，卡片头写「产品 / 使用次数」；标题右侧放一只咖啡猫贴纸
- **产品信息统计**：分类占比和空瓶并排两张小卡；分类占比按拥有产品数量统计，甜甜圈图例同时显示产品件数和百分比；空瓶卡只显示 9 件和「2023 年至今」，不再显示平均使用天数
- **信息小结**：放在页面最下面，每条前面有小标题，整齐排成两列
  - **次数**：所选年份的实际次数，如「2026年 70 次」
  - **节奏**：所选年份在几月最活跃，如「2026年在11月最活跃，18次」
  - **爱用**：最常拿起的产品和次数
  - **类别**：拥有产品最多的类别及占比
  - **成本**：单次最高 / 单次最低两个子点，下面一行用括号写「（仅统计用过 5 次以上的产品）」

不做和去年的同比。成本按使用次数计算，只统计用过 5 次以上的产品，避免低频产品把单次成本拉得过高；这个口径放在成本子点下面。

![统计页](preview/stats.png)

「我的」参考 PawDays 的功能分区，但保留自己的品牌和视觉：

- 页头「设置 / 我的」删除，直接进入资料卡
- 资料卡：默认昵称「小页」、签名「one look, one page.」；点头像或「编辑」可以改昵称、签名和头像（4 个预设猫 / 上传自己的图片）
- 设置：外观、语言、提醒（只显示「待完善」提示，不提供假开关）、安装到主屏幕
- 安装步骤覆盖 iPhone / iPad、Android 和 Mac
- 记录概览、数据重置、本地说明和原型说明都删除
- 不做导入、备份、导出

![我的页](preview/me.png)

点头像或「编辑」打开资料弹层，头像可以选 4 个预设猫，也可以上传自己的图片：

![编辑个人信息](preview/profile-edit.png)

## 产品图与找图

- **自己的产品图**：添加产品时可以拍照 / 从相册选，压缩到最长边 800px，只存本机。
- **全部手动输入**：添加产品不再接产品库搜索、条码搜索或下拉选择；品牌、类型、型号、色号自己填，产品类别不再占一个表单字段。
- **补充信息**：购入价格、今年使用次数、累计使用次数、拆封日期、限使用日期按需填写；日期填了以后在列表第二行显示。
- **记录时选「我的产品」**：在记录弹层里按品类下拉选择；同一款买两支会有两条独立记录，各自有开封日。

可接入数据库的完整对比、价格、授权和推荐方案见 `docs/06-产品数据库调研.md`。

> 淘宝：没有开放的全量商品库 API；淘宝客 API 只覆盖推广商品，且需要资质、后端和合规审查，不适合作为本地记录 App 的主数据库。详见 `docs/06-产品数据库调研.md`。

![添加产品](preview/add-product.png)

左：默认添加产品表单；右：手动填品牌、类型、型号、色号，并可选择在用 / 空瓶、价格、使用次数、拆封 / 限使用日期。

### 记录时怎么选产品

点首页「记录今天的妆容」，先选场景主题，再在每个品类下拉里选一件产品。主题现在有通勤 / 日常 / 约会 / 派对 / 度假 / 拍摄 / 运动 / 看展 / 面试 / 居家 / 夜出，跨度更大；也可以输入自定义主题。

「像备忘录一样输入」已经移除，避免 `bm / bmy1` 这类简写歧义。保存按钮只写「保存」，次数在后台自动累计。

每条记录都能改：点开最近记录，右上角铅笔进入编辑，主题、产品和备注都可以重新填；保存后不会重复累计次数。最近卡片手机显示 3 条、桌面显示 4 条，右上角「全部记录」可以查看所有时间的记录，按月分组；弹层底部可以「清除全部记录」，会清空所有时间的记录、产品使用次数和统计（产品列表保留），需要二次确认。

日历只保留「本月记录 X 天」的数量，不再显示「点有记录的日子查看」的提示。

![快速记录](preview/quick-log.png)

## 猫咪插画

从用户提供的 `0055猫咪素材` 里挑了月亮猫 / 手帐 / 便签 / 夹板 / 对话气泡，裁切压缩后放到 `brand/mascot/`，只用在空状态、欢迎封面和小组件：

- 欢迎封面：`cover-moon-cat.png`（玫瑰版）/ `cover-moon-cat-sage.png`（绿色版）
- 最近没有记录：`empty-diary.png`
- 产品搜索没有结果：`empty-clipboard.png`
- 分类里没有产品：`empty-notepad.png`
- 记录里没有产品明细：`mascot-bubble.png`

绿色版把这组插画里的粉色品牌元素替换成鼠尾草绿：空状态、头像、统计小图和欢迎封面都使用调色后的版本。

这些是插画，不是 UI 图标；不拿来做 Tab、搜索、分类这些 16px 控件，也不替换页镜 Logo。原始 62 张素材不入库，只提交裁切后的插画与头像。

![空状态插画](preview/empty-states.png)

## 产品原则

- 入口不重复：记录只在首页，添加产品只在产品页。
- 记录快于整理：先选场景和产品，细节可以后补。
- 默认值要聪明：今天、日历里最近记录的日子、最近用过的产品。
- 计数器全部自动：月、年、单品，不需要手写数字。
- 别名是一等公民：`w04`、`bm`、`唯姿` 都要能搜到。
- 允许模糊：不知道色号、没有照片、简写重复，都不应该阻止保存。
- 不做社交、不做电商、不做订阅。

## App 图标

新图标是一枚奶油圆镜：深玫 / 鼠尾草渐变底，镜面里是闭眼猫头和一颗小爱心，右上角一颗星子。它不依赖文字，缩到 48px 仍能读出猫头和圆镜。

![App 图标](preview/app-icon.png)

- `prototype/assets/icon.svg`：玫瑰版矢量源文件
- `icon-192.png` / `icon-512.png`：Android / PWA 主屏幕图标
- `icon-512-maskable.png`：Android 自适应图标，内容在 80% 安全区内
- `apple-touch-icon-180.png`：iOS 主屏幕图标，无透明背景
- 绿色版在 `prototype-green/assets/`，文件同名，色板换成鼠尾草绿

新安装会直接读取新图标；已经装到桌面的旧版本如果还显示旧图标，需要删除后重新「添加到主屏幕」。

## 数据保存

产品、使用记录和使用次数会写进浏览器的 `localStorage`：玫瑰版用 `sishi-products` / `sishi-wears` / `sishi-progress`，绿色版用 `sishi-sage-*`。刷新、关掉再打开、已安装的 PWA 重新启动，都会读回上次保存的数据。

照片会压缩成 JPEG 后一起存本地；如果本地空间不足，会提示换一张小一点的图。清除浏览器数据、卸载 PWA 或换浏览器仍会丢数据，目前没有云同步。

## PWA 更新

- 打开期间每 10 秒检查一次 `version.json`，回到前台 / 切回页面时也会立即检查。
- 没有任何操作、也没有打开弹层时，检测到新版本会自动重载；只要用户点过页面或正在填表，就只在底部显示「新版本已准备好 / 更新」，点了才重载，避免丢掉正在填的内容。
- 已安装的 PWA 下次启动会优先取新的 `index.html` 和 `sw.js`。
- 静态 GitHub Pages 没有服务端推送，所以这是 10 秒级的近实时更新；要做到真正的即时推送，需要额外的后端 / SSE / WebSocket。
- 页面内容、样式和交互可以这样更新；**桌面图标、名称和启动图由手机系统缓存，不保证自动变化**。换过图标后，最稳妥的是删掉旧图标，再重新「添加到主屏幕」。

## Netlify 纯静态部署

和 PawDays 一样，只托管静态文件，不需要服务器。

```bash
node scripts/build-netlify.mjs
```

会生成 `dist/`：

- `dist/index.html`：入口页
- `dist/prototype/`：玫瑰版
- `dist/prototype-green/`：绿色版
- `dist/_headers`：`version.json` / `sw.js` 的缓存头

部署方式二选一：

1. **Netlify Drop**：把 `dist` 文件夹拖到 <https://app.netlify.com/drop>，或上传根目录的 `makeup-journal-netlify.zip`。未登录的 Drop 是临时站点，登录并认领后才是长期地址。
2. **连 GitHub**：Netlify 里导入仓库，`netlify.toml` 已写好构建命令 `node scripts/build-netlify.mjs` 和发布目录 `dist`。

一个站点会得到：

- `/` 入口页
- `/prototype/` 玫瑰版
- `/prototype-green/` 绿色版

如果想让两个版本有完全独立的域名/存储空间，可以分别把 `dist/prototype` 和 `dist/prototype-green` 各拖成一个 Netlify 站点。

> 纯静态 Netlify 不会提供服务器推送；更新仍靠当前每 10 秒检查 `version.json` 的近实时机制。  
> 换到 Netlify 域名后，浏览器本地数据不会从 GitHub Pages 自动迁移；最好确定最终地址后再开始记录。

## 测试

```bash
node tests/prototype-regression.mjs
node tests/prototype-motion.mjs
node tests/desktop-layout.mjs
node tests/update-contract.mjs
node tests/persistence.mjs
```

`prototype-regression.mjs` 覆盖记录编辑、同品类多产品、最近使用日期、产品删除、分类统计和统计页四板块，也检查添加产品表单的字体、字号、状态下拉箭头和日期占位态。`prototype-motion.mjs` 覆盖欢迎页、翻页关闭、欢迎入口删除、资料编辑、头像选择/上传入口、Hero 猫猫、ripple、弹层下拉关闭、Tab 滑片和统计入场。`desktop-layout.mjs` 检查桌面宽版、今日双栏、产品双列、关闭弹层不可见和无横向溢出。`update-contract.mjs` 检查 `version.json` 与 HTML meta 一致，避免更新检测进入重载循环。`persistence.mjs` 会添加一个产品、一条记录，刷新后检查它们还在。默认使用本机 Chrome；其他路径可这样指定：

```bash
CHROME="/path/to/Google Chrome" node tests/prototype-regression.mjs
CHROME="/path/to/Google Chrome" node tests/prototype-motion.mjs
```

## 看原型

```bash
cd ~/Desktop/化妆品app
open prototype/index.html
open prototype-green/index.html
open poster.html
open poster-en.html
open poster-sage.html
```

`prototype/index.html` 是奶油玫瑰版，`prototype-green/index.html` 是鼠尾草绿版。`poster.html` / `poster-sage.html` 是 1600px 宽的中文竖版海报；`poster-en.html` 是 1920×1080 的英文横屏版。成图分别在 `preview/ui-poster.png`、`preview/ui-poster-sage.png` 和 `preview/ui-poster-en.png`。

手机上预览：

```bash
cd ~/Desktop/化妆品app
python3 -m http.server 4173
```

然后访问 `http://你的Mac局域网IP:4173/prototype/`；绿色版把路径换成 `/prototype-green/` 即可。

> 两版原型都是自包含的：猫咪、头像、App 图标分别在 `prototype/assets/` 和 `prototype-green/assets/`。桌面直接双击 `prototype/index.html` 或 `prototype-green/index.html` 都没问题；海报会读取 `preview/` 里的截图，从仓库根目录起服务即可。

桌面 ≥900px 会自动切成宽版：去掉手机边框，今日页日历和最近记录双栏、下面增加本月速览和常用产品，最近记录显示 4 条；产品页双列，底部导航收成居中的 dock；≤520px 保持全屏手机版，中间尺寸保留手机框预览。添加产品里的填入值统一用 16px 应用字体；placeholder 和「不选 / 年 / 月 / 日」等空态用 13px 灰色，下拉箭头一致。

![桌面版 Today](preview/desktop-today.png)

预览参数：

- `?mode=light|dark`：强制浅色 / 深色
- `?lang=zh|en|ja|ko`：强制语言
- `?tab=today|products|stats|me`：直接打开某个 Tab
- `?preview=ios`：显示 iPhone 状态栏 / 灵动岛 / home indicator
- `?preview=390`：固定 390×844；`?preview=ios390`：390×844 + iOS 状态栏
- `?welcome=1`：强制欢迎页；`?welcome=0`：跳过欢迎页
- `?motion=0`：关闭动效，保留最终状态
- `?sheet=log`：直接打开快速记录；`?sheet=product`：打开添加产品
- `?sheet=search` / `?sheet=category`：直接打开搜索 / 分类弹层
- 组合示例：`?mode=dark&lang=ja&preview=ios390&tab=me`

## 下一步

- [ ] 搭建 PWA MVP：产品库 + 快速记录 + 自动计数
- [ ] 补 P1：PAO 到期待办、空瓶墙、轻量「本月想用完」
- [ ] iPhone / Android 真机测试与安装引导
- [ ] 给 3–5 位朋友试用，验证「15 秒记录」

> 原始 6 份 `.docx` 没有上传，里面有个人记录；`.gitignore` 已排除 `*.docx` 和原始备忘录目录。

## 文档

- [备忘录分析](docs/01-备忘录分析.md)
- [产品设计](docs/02-产品设计.md)
- [技术方案](docs/03-技术方案.md)
- [品牌与界面](docs/04-品牌与界面.md)
- [竞品调研](docs/05-竞品调研.md)
- [产品数据库调研](docs/06-产品数据库调研.md)
