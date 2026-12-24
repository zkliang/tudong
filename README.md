# 兔洞 · hole.freenav.net

GO一下，带你逃出信息茧房，随机打开一个未知网站。

纯静态站点，零依赖、零构建步骤：直接把这个目录交给任意静态托管即可运行。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 唯一页面，含首屏、SEO/OG 元信息 |
| `sites/index.html` | 「全部站点」清单页（`/sites/`，纯静态、零 JS）。由 `build-sites-page.mjs` 生成，首页页脚低调入口；含全部站点链接与 ItemList 结构化数据，已进 sitemap |
| `styles.css` | 全站样式与响应式 |
| `themes.css` / `themes.js` | 日间 / 夜间两套配色切换 |
| `sites.js` | 站点库：6 个兔洞、21 个细分类、252 个站点（外链 244 + 内置 8） |
| `build-sites-page.mjs` | 生成 `sites/index.html` 的脚本（只在改站点后手动运行，运行时不需要） |
| `analytics.js` | 百度统计接入（`baiduId` 留空则完全不加载；填 32 位 ID 后启用 PV 与前往点击事件） |
| `app.js` | 路由、三层洗牌袋抽卡、收藏、投稿、分享、内置小页 |
| `og-cover.png` | 1200×630 分享封面 |
| `robots.txt` / `sitemap.xml` | 爬虫规则与站点地图 |
| `CNAME` | GitHub Pages 自定义域名 `hole.freenav.net` |

## 部署（GitHub Pages）

1. 仓库 Settings → Pages → Source: `main` / `/ (root)`。
2. Custom domain 填 `hole.freenav.net`，保存后勾选 Enforce HTTPS。
3. DNS 添加记录：`hole` CNAME → `zkliang.github.io`。
4. 换域名时同步改：`index.html` 的 canonical / og:url / og:image / twitter:image、`sitemap.xml`、`robots.txt`、`CNAME`。

## 统计（百度统计）

1. 在百度统计后台新增站点 `https://hole.freenav.net/`，复制代码里 `hm.js?` 后面的 32 位 ID。
2. 填入 `analytics.js` 顶部的 `baiduId: ''`，重新部署即生效（留空则页面不加载任何第三方脚本）。
3. 事件上报：`_trackEvent('前往站点', '洞key·手动/自动', '外链/内置')`，只记所属洞与触发方式，不含站点 id；hash 路由切换自动补报 PV。
4. **默认未启用**：`baiduId` 留空时，首页 01 卡、关于页、外链声明都按「预留能力、目前未启用」表述。填入 ID 启用后，需把这三处文案同步改回「已启用」口径。

## 外链声明

独立页面 `#/disclaimer`（`app.js` 的 `renderDisclaimer`）。入口：页脚、首页「留个洞」下方、关于页、抽卡结果卡片底部。反馈邮箱走 `contact@freenav.net`。

## 维护

- 新增站点：在 `sites.js` 的 `SITES` 里按同样格式加一行；`category` 必须是 `CATEGORIES` 中已存在且属于某个 `HOLES.cats` 的 key。改完运行 `node build-sites-page.mjs` 重新生成 `sites/index.html`，并视情况更新 `sitemap.xml` 的 lastmod。
- 文案与颜色：`styles.css` 顶部 `:root` 变量，深浅色在 `themes.css`。
- 投稿：纯静态站没有后端，`#/submit` 只生成投稿文本与本地草稿；投稿人需点「复制投稿内容」或「用邮件发送」到 `contact@freenav.net`，站点不会自动收到投稿。
- 主题：首次访问跟随系统 `prefers-color-scheme`；用户亲手切换后才写入 `localStorage`。
- 内置小页：不参与自动前往（抽到时倒计时条明确写「站内小玩法不自动打开」，进度条不跑）；用户点「前往」才在当前页打开 `#/mini/...`，小页内有「回兔洞」入口。抽卡结果页不会被自动顶掉。
- 反馈邮箱：`contact@freenav.net` 需先开通并配好 MX 记录，否则投稿/外链反馈邮件无法投递（见上线评估）。
