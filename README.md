# 兔洞 · hole.freenav.net

GO 一下，带你逃出信息茧房，随机打开一个未知网站。

纯静态站点，零依赖、零构建步骤：直接把这个目录交给任意静态托管即可运行。

## 文件

| 文件 | 作用 |
|---|---|
| `index.html` | 唯一页面，含首屏、SEO/OG 元信息 |
| `sites/index.html` | 「全部站点」清单页（`/sites/`）。由 `build-sites-page.mjs` 生成，首页页脚低调入口；每站带「看介绍 →」内链及 ItemList 结构化数据；页内搜索 + 按洞筛选为内联原生脚本，零外部请求 |
| `s/<id>/index.html` | 全部单站静态详情页（`/s/<id>/`），每页独立 title / description / OG 标签与 BreadcrumbList，承接长尾搜索与微信分享卡。由 `build-site-pages.mjs` 生成；无外部脚本，仅内联主题脚本（首屏设色 + 主题切换） |
| `styles.css` | 首页样式与响应式 |
| `design.mjs` | 构建期共享设计基座：颜色变量（浅/深）、字体栈、主题首屏脚本、主题切换器、页头/页脚、静态页共用样式。详情页 / 目录页 / 隐私页 / 404 都从这里内联，保证与首页同一套视觉 |
| `themes.css` / `themes.js` | 日间 / 夜间两套配色切换 |
| `sites.js` | 站点库：6 个兔洞、21 个细分类、279 个站点（外链 271 + 内置 8） |
| `build-sites-page.mjs` | 生成 `sites/index.html` 的脚本（只在改站点后手动运行，运行时不需要） |
| `build-site-pages.mjs` | 批量生成全部 `s/<id>/index.html` 与 `sitemap.xml`（254 条 URL） |
| `build-misc-pages.mjs` | 生成 `privacy/index.html`（隐私说明）与 `404.html` |
| `privacy/index.html` | 隐私说明页（`/privacy/`）：本地存储键名、百度统计写入的 Cookie、上报内容、关闭方式（屏蔽 / 清 Cookie / DNT / GPC） |
| `analytics.js` | 百度统计接入（已启用，站点 ID 已填；清空 `baiduId` 即完全不加载；检测到 Do Not Track / Global Privacy Control 时也不加载、不写 Cookie；首页、目录页、详情页、隐私页与 404 页统一接入，上报 PV 与前往点击事件） |
| `404.html` | 自定义中文 404 页（与全站同一套页头/页脚/主题，一屏放下），由 `build-misc-pages.mjs` 生成，替代 GitHub Pages 默认英文页 |
| `app.js` | 路由、三层洗牌袋抽卡、收藏、投稿、分享、内置小页 |
| `og-cover.png` | 1200×630 分享封面 |
| `coffee-qr.jpg` | 微信支付收款码，投稿页「请站长喝咖啡」大按钮点击后在新标签打开（828×1124，约 76 KB） |
| `robots.txt` / `sitemap.xml` | 爬虫规则与站点地图 |
| `CNAME` | GitHub Pages 自定义域名 `hole.freenav.net` |

## 部署（GitHub Pages）

1. 仓库 Settings → Pages → Source: `main` / `/ (root)`。
2. Custom domain 填 `hole.freenav.net`，保存后勾选 Enforce HTTPS。
3. DNS 添加记录：`hole` CNAME → `zkliang.github.io`。
4. 换域名时同步改：`index.html` 的 canonical / og:url / og:image / twitter:image、`sitemap.xml`、`robots.txt`、`CNAME`。

## 统计（百度统计）

1. 登录 [百度统计](https://tongji.baidu.com/) → 顶部「使用设置」（新版不叫「管理」）→「网站列表」→「新增网站」，域名填 `hole.freenav.net`、首页填 `https://hole.freenav.net/`。
2. 到「代码管理」→「代码获取」，在异步分析代码里找到 `hm.js?` 后面的 32 位十六进制 ID（形如 `09c5d4daddb9b6250ba93075257e58a2`）。
3. 把 ID 填入 `analytics.js` 第一行的 `baiduId: '...'`（只填这串 ID，不要整段代码），重新部署即生效。当前已填入并上线；留空则页面不加载任何第三方脚本；代码安装一般 20 分钟后可在「代码安装检查」里验证。
4. 事件上报：`_trackEvent('前往站点', '洞key·手动/自动', '外链/内置')`，只记所属洞与触发方式，不含站点 id；hash 路由切换自动补报归一路径（`/` 与 `/#/` 合并，`/#/random?site=xxx` 记为 `/random`），静态详情页与目录页由 `analytics.js` 自动记录 PV。
5. **已启用**：首页 01 卡、关于页、外链声明均已按「只数访问量与点击、不用于画像，统计可能写入匿名 Cookie 可清除」口径表述。若把 `baiduId` 清空停用，需把这三处（以及 `analytics.js` 注释、本文件说明）同步改回「未启用」口径。

## 外链声明

独立页面 `#/disclaimer`（`app.js` 的 `renderDisclaimer`）。入口：页脚、首页「留个洞」下方、关于页、抽卡结果卡片底部。反馈邮箱走 `zkl3@msn.com`。

## 维护

- 新增站点：在 `sites.js` 的 `SITES` 里按同样格式加一行；`category` 必须是 `CATEGORIES` 中已存在且属于某个 `HOLES.cats` 的 key。改完依次运行 `node build-site-pages.mjs`（生成单站详情页与 sitemap）、`node build-sites-page.mjs`（重生成清单页）、`node build-misc-pages.mjs`（重生成隐私页与 404），再部署。
- 文案与颜色：颜色变量两处保持一致——首页在 `styles.css` 顶部 `:root` + `themes.css` 的 `html[data-theme="dark"]`，静态页在 `design.mjs` 的 `TOKENS`；字体栈同理（`styles.css` 与 `design.mjs` 的 `FONTS`）。改配色两边一起改，然后重跑三个构建脚本。洞口/分类强调色只在 `sites.js` 的 `accent` 里定义一次，首页卡片、抽卡徽章、详情页色条都读它；强调色块上的文字色由 `onAccent()` 按对比度自动选白字或墨字。
- 投稿：纯静态站没有后端，`#/submit` 只生成投稿文本与本地草稿；「推荐理由」为必填。表单里的「请站长喝咖啡」是醒目的荧光绿收款码按钮（指向 `coffee-qr.jpg`，新标签打开），不参与投稿生成、不写入投稿文本，也没有任何解释性文案。投稿人需点「复制投稿内容」或「用邮件发送」到 `zkl3@msn.com`，站点不会自动收到投稿。
- 主题：首次访问跟随系统 `prefers-color-scheme`；用户亲手切换后写入 `localStorage` 的 `ub:theme`，首页与全部静态页共用同一个键和 `html[data-theme]` 属性，切页不再跳回系统色。首页与静态页都在首屏前用内联脚本同步设好主题，避免深色用户闪一下浅色。
- 自动前往：默认关闭（`state.auto` 初始 `false`），抽到卡后只抽不跳，由用户点「前往」主动打开；用户亲手打开开关后才写 `localStorage` 并长期记住偏好（此前从未拨过开关的老访客也会自动变为默认手动）。开启后抽到外链 5 秒倒计时自动在新标签打开；手动点「前往」会停掉当前卡倒计时。内置小页即使开启也不自动打开，需点「前往」在当前页进入 `#/mini/...`。
- 分享直达：结果页「分享」复制 `/s/<id>/` 静态详情页链接，对方打开直接看到同一张卡，且每页独立 `og:title` / `og:description`，微信里能显示站名和简介；详情页不自动前往，点「再 GO 一次」回到随机。旧 `#/random?site=<id>` 仍兼容（直达同一张卡、强制不自动前往、不写抽卡历史），非法 id 回落到普通随机页。
- 反馈邮箱：`zkl3@msn.com`（已可正常收信，无需再配 MX）。改邮箱时全局替换 `app.js` 里的 `mailto:` 与文案、`build-misc-pages.mjs` 的隐私页文案、`README.md` 即可。
- 隐私：`/privacy/` 是唯一说明口径（本地存储键名、统计 Cookie、DNT/GPC、外链）；改统计方式或新增第三方脚本时同步改 `build-misc-pages.mjs` 里的隐私页文案并重跑。页脚（首页、静态页、404）都有「隐私」入口。
