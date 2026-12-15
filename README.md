# 一妆一页 / One Look One Page

一个本地优先的化妆记录 PWA：记录每次妆容用了哪些产品，管理产品库，查看使用次数、空瓶和统计。数据默认只保存在浏览器本机，不需要登录或后端服务。

线上演示：[入口页](https://zhengjiabei1.github.io/makeup_list/) · [玫瑰版](https://zhengjiabei1.github.io/makeup_list/prototype/) · [绿色版](https://zhengjiabei1.github.io/makeup_list/prototype-green/)

## 功能

- **记录**：日历、最近记录、全部记录；按主题和产品记录妆容，支持编辑和清除。
- **产品**：手动添加产品，支持品牌、类型、型号、色号、价格、使用次数、拆封/限用日期、状态（在用/空瓶）和本地图片。
- **统计**：按年/所有年份查看化妆次数、月度柱状图、产品使用排行、类别占比、空瓶数量、单次成本和信息小结。
- **数据管理**（「我的 → 数据」）：导出 JSON 备份；清除全部记录、全部产品或所有数据。产品被清除时，历史记录会保留产品名快照。
- **PWA**：可安装到主屏幕、离线访问、Service Worker 缓存、基于 `version.json` 轮询的近实时更新提示。
- **多语言与外观**：中文 / English / 日本語 / 한국어；浅色 / 深色；支持 `prefers-reduced-motion`。
- **两个独立版本**：玫瑰版（Rose Milk）与绿色版（Sage Milk），功能相同，地址、图标和本地存储互不共用。

## 项目结构

```text
.
├── index.html                  # 静态入口页
├── prototype/                  # 玫瑰版（自包含 HTML/CSS/JS + PWA 资源）
│   ├── index.html
│   ├── manifest.webmanifest
│   ├── sw.js
│   ├── version.json
│   └── assets/
├── prototype-green/            # 绿色版（结构与玫瑰版一致，使用 green.css 与独立资源）
├── scripts/build-netlify.mjs   # 生成纯静态 dist/ 与 Netlify _headers
├── netlify.toml
└── tests/                      # 基于本机 Chrome 的自动化测试
```

两个版本的业务逻辑保持同步，差异主要是配色、图标和 localStorage 键前缀；修改交互或数据结构时需要同步两版，默认测试会同时运行两版。

## 本地运行

项目没有构建步骤，也没有 npm 依赖。直接打开 `prototype/index.html` 或 `prototype-green/index.html` 即可预览；要测试 Service Worker 和 PWA 安装，请用本地 HTTP 服务：

```bash
python3 -m http.server 4173
```

然后访问：

- `http://localhost:4173/`：入口页
- `http://localhost:4173/prototype/`：玫瑰版
- `http://localhost:4173/prototype-green/`：绿色版

常用预览参数：`?tab=today|products|stats|me`、`?lang=zh|en|ja|ko`、`?mode=light|dark`、`?welcome=1|0`、`?preview=390`、`?motion=0`。

## 测试

测试通过无头 Chrome 运行真实页面，需要本机安装 Google Chrome（默认路径为 macOS 的 `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`，可用 `CHROME` 环境变量覆盖）。

```bash
node tests/prototype-regression.mjs   # 功能回归、数据管理、XSS、动态日期等
node tests/prototype-motion.mjs       # 欢迎页、弹层、动效、焦点隔离
node tests/desktop-layout.mjs         # 桌面宽版布局
node tests/update-contract.mjs        # version.json 与 HTML meta、SW 契约
node tests/persistence.mjs            # localStorage 持久化、清除后刷新
```

所有页面测试通过 `tests/editions.mjs` 自动对玫瑰版和绿色版各执行一遍。

## 构建与部署

纯静态部署，不需要服务器、数据库或环境变量：

```bash
node scripts/build-netlify.mjs
```

构建会生成 `dist/`：

- `dist/index.html`：入口页
- `dist/prototype/`、`dist/prototype-green/`：两版应用
- `dist/_headers`：Netlify 缓存头（入口 HTML / SW 使用 `no-cache`，`version.json` 使用 `no-store`）

`netlify.toml` 已配置构建命令和发布目录，可直接连接 Netlify 部署；也可以把 `dist/` 部署到任意静态托管或 GitHub Pages。

### PWA 更新约定

发布新版本时，必须同时更新两版的：

1. `index.html` 中的 `<meta name="app-version" content="...">`
2. `version.json` 中的 `version`
3. `sw.js` 中的 `CACHE` 版本号

`tests/update-contract.mjs` 会检查前两项的一致性。页面每 10 秒检查一次 `version.json`：用户尚未操作且没有弹层时自动刷新，否则显示「新版本已准备好 / 更新」提示，避免覆盖正在填写的内容。

## 本地数据

数据保存在浏览器 `localStorage`，两版使用不同键：

| 内容 | 玫瑰版 | 绿色版 |
| --- | --- | --- |
| 产品 | `sishi-products` | `sishi-sage-products` |
| 记录 | `sishi-wears` | `sishi-sage-wears` |
| 进度/统计 | `sishi-progress` | `sishi-sage-progress` |
| 自定义分类 | `sishi-custom-cats` | `sishi-sage-custom-cats` |
| 提醒 | `sishi-reminders` | `sishi-sage-reminders` |
| 个人资料/头像 | `sishi-profile` / `sishi-avatar` | `sishi-sage-profile` / `sishi-sage-avatar` |
| 语言/外观/欢迎页 | `sishi-lang` / `sishi-mode` / `sishi-welcomed` | `sishi-sage-lang` / `sishi-sage-mode` / `sishi-sage-welcomed` |

「我的 → 数据 → 导出备份」会下载包含产品、记录、进度、自定义分类、个人资料、提醒和设置的 JSON 文件。目前只支持导出，不支持导入恢复。

## 已知限制

- 仅本地存储，没有账号、云同步或跨设备同步；清除浏览器数据或卸载 PWA 会丢失数据，换设备前请先导出备份。
- 产品图片和头像压缩后以 Data URL 存在 localStorage 中，容量受浏览器限制；空间不足时会提示换小图。
- 提醒功能只保存开关状态，不发送真实通知。
- 主屏幕图标和名称由手机系统缓存，更换图标后需要删除旧图标并重新添加到主屏幕。
- 添加产品为手动填写，不包含商品库搜索或条码查询。
- 日期和统计按浏览器本地日期计算；示例产品是首次使用时的演示数据，可在「我的 → 数据」中清除。

## License

[MIT](LICENSE)
