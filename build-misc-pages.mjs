/* 生成隐私说明页 privacy/index.html 与自定义 404.html
   用法：node build-misc-pages.mjs
   两个页面与详情页/目录页共用 design.mjs 的 token 与样式，改配色或页脚只改那一处。 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenCSS, themeBootJS, themeSwitchJS, staticCSS, headerHTML, footerHTML, FAVICON, TOKENS } from './design.mjs';

const ORIGIN = 'https://hole.freenav.net';
const root = dirname(fileURLToPath(import.meta.url));
const UPDATED = '2027-01-02';

const privacyBody = `
    <section class="page-head">
      <p class="eyebrow">PRIVACY / 隐私</p>
      <h1 class="page-title">我们记什么，<br>不记什么。</h1>
      <p class="page-sub">一页说完。没有法务腔，只有实话。</p>
    </section>

    <p>短版：本站不用登录，不填表上传，不卖数据。你收藏了什么、写过什么投稿草稿，只存在你自己的浏览器里。唯一往外发的是访问统计，下面写清楚它记什么、不记什么、怎么关掉。</p>

    <h2>存在你浏览器里的东西</h2>
    <p>本站不用 Cookie 保存任何功能数据。下面这些写在浏览器的 <code>localStorage</code> 里，不会上传到服务器：</p>
    <ul>
      <li><code>ub:favorites</code>　收藏的站点与收藏时间</li>
      <li><code>ub:submissions</code>　投稿草稿（名称、网址、介绍、理由、分类、未知度）</li>
      <li><code>ub:history</code>　最近抽到的 30 个站点，只用来避免连续抽到同一站</li>
      <li><code>ub:auto-jump</code>　「自动前往」开关状态</li>
      <li><code>ub:theme</code>　日间 / 深色偏好</li>
    </ul>
    <p>它们只在这台设备的这个浏览器里。换设备、清缓存就会丢——我们也拿不到、恢复不了。</p>

    <h2>访问统计</h2>
    <p>本站用百度统计看整体访问量和点击，不用来决定你看到什么，不做用户画像，也不用于广告定向。统计脚本加载后会写入这些 Cookie：</p>
    <ul>
      <li><code>HMACCOUNT</code>、<code>HMACCOUNT_BFESS</code>　区分访客，避免把同一个人重复计数</li>
      <li><code>Hm_lvt_*</code>　首次访问时间</li>
      <li><code>Hm_lpvt_*</code>　最近一次访问时间</li>
    </ul>
    <p>上报的内容只有两类：页面访问量（含站内路由切换），以及点「前往」时的点击事件——只记所属的洞、手动还是自动、外链还是内置，不记站点 id，也不含你的收藏、投稿或任何身份信息。外链跳转都带 <code>noreferrer</code>，不向目标网站发送来源页地址。</p>
    <p>页头的累计访问量与访客数由 Vercount 提供，与百度统计是两套独立计数，只从接入那天起算。它会写一个区分新老访客的 <code>vercount_uv_*</code> Cookie 和 <code>visitorCountData</code> 本地缓存，上报当前页面地址与是否新访客；不做用户画像，在下面两种关闭条件下同样不加载。</p>

    <h2>怎么关掉</h2>
    <ul>
      <li>在浏览器里屏蔽 <code>hm.baidu.com</code>、<code>cn.vercount.one</code> 与 <code>events.vercount.one</code>，或清除本站 Cookie。抽卡、收藏、投稿都不受影响。</li>
      <li>浏览器开启「请勿跟踪（Do Not Track）」或「全局隐私控制（GPC）」时，本站不加载统计脚本，页面里没有任何第三方请求；页头最多显示本地已有的缓存数字。</li>
      <li>站内没有账号体系，也没有需要退订的邮件。</li>
    </ul>

    <h2>外链与第三方</h2>
    <p>点「前往」或被自动跳转后，你就离开了本站，目标网站怎么处理数据由对方负责。兔洞只做索引，不托管、不抓取、不缓存对方内容；发现违规或侵权的内容，发邮件告诉我们，核实后会下架。</p>
    <p>本站目前不接广告，也没有联盟推广链接。将来如有，会明确标注「广告 / 赞助」，并在本页更新说明。</p>

    <h2>联系</h2>
    <p>任何关于隐私的疑问、投诉或下架请求：<a href="mailto:zkl3@msn.com?subject=%E5%85%94%E6%B4%9E%20%C2%B7%20%E9%9A%90%E7%A7%81">zkl3@msn.com</a>。</p>
    <p class="stamp">最后更新：${UPDATED}</p>`;

const privacy = `<!DOCTYPE html>
<!-- 本文件由 build-misc-pages.mjs 生成；改文案请改脚本后重跑，不要手改本文件。 -->
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="兔洞隐私说明：本地存储里放什么、百度统计记什么与不记什么、如何关闭统计、外链与第三方。">
  <meta name="robots" content="index, follow">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="${TOKENS.light.paper}">
  <script>${themeBootJS}</script>
  <link rel="canonical" href="${ORIGIN}/privacy/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="兔洞">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:url" content="${ORIGIN}/privacy/">
  <meta property="og:title" content="隐私说明 · 兔洞">
  <meta property="og:description" content="我们记什么，不记什么：本地存储、访问统计、关闭方式。">
  <meta property="og:image" content="${ORIGIN}/og-cover.png">
  <title>隐私说明 · 兔洞</title>
  <link rel="icon" href="${FAVICON}">
  <style>
${tokenCSS()}
${staticCSS}
  </style>
  <script defer src="../analytics.js"></script>
</head>
<body>
${headerHTML('../')}

  <main class="narrow page prose">${privacyBody}
  </main>

${footerHTML('../')}
  <script>${themeSwitchJS}</script>
</body>
</html>
`;

const notFound = `<!DOCTYPE html>
<!-- 本文件由 build-misc-pages.mjs 生成；改文案请改脚本后重跑，不要手改本文件。 -->
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, follow">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="${TOKENS.light.paper}">
  <script>${themeBootJS}</script>
  <title>掉出洞外了 · 兔洞</title>
  <link rel="icon" href="${FAVICON}">
  <style>
${tokenCSS()}
${staticCSS}
  </style>
  <script defer src="/analytics.js"></script>
</head>
<body class="page-404">
${headerHTML('/')}

  <main class="nf wrap">
    <div class="nf-box">
      <div class="nf-code" aria-hidden="true">404</div>
      <span class="nf-tag">/ 掉出洞外</span>
      <h1>这个洞口不在图上。</h1>
      <p>这个洞不存在，换个地方掉吧。</p>
      <div class="actions">
        <a class="btn btn-signal" href="/#/random">再 GO 一次 ↓</a>
        <a class="btn" href="/sites/">看全部站点</a>
        <a class="btn" href="/">回首页</a>
      </div>
    </div>
  </main>

${footerHTML('/')}
  <script>${themeSwitchJS}</script>
</body>
</html>
`;

mkdirSync(join(root, 'privacy'), { recursive: true });
writeFileSync(join(root, 'privacy', 'index.html'), privacy, 'utf8');
writeFileSync(join(root, '404.html'), notFound, 'utf8');
console.log('privacy/index.html 已生成：', privacy.length, '字符 | 404.html 已生成：', notFound.length, '字符');
