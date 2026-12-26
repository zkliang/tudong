/* 生成「全部站点」清单页：sites/index.html
   用法：node build-sites-page.mjs
   数据只来自 sites.js 的 UB_DATA；产出为纯静态 HTML，零 JS、零外部请求。
   新增/删除站点后重跑本脚本即可同步清单页。 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://hole.freenav.net';
const root = dirname(fileURLToPath(import.meta.url));

const sandbox = {};
new Function('window', readFileSync(join(root, 'sites.js'), 'utf8'))(sandbox);
const { HOLES, CATEGORIES, SITES } = sandbox.UB_DATA;

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/* 把洞的强调色分别调成在浅底 / 深底上都达到 WCAG AA（≥4.6:1）的文字色 */
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const mix = (hex, target, t) => '#' + [1, 3, 5].map((i) => {
  const v = Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - t) + target * t);
  return v.toString(16).padStart(2, '0');
}).join('');
const ensureContrast = (hex, bg, toward) => {
  let out = hex;
  for (let t = 0; t <= 1.0001; t += 0.04) {
    out = mix(hex, toward, Math.min(1, t));
    if (contrast(out, bg) >= 4.6) break;
  }
  return out;
};
const LIGHT_BG = '#f4f1e8';
const DARK_BG = '#15130f';

const catByKey = new Map(CATEGORIES.map((c) => [c.key, c]));
const holeOfSite = new Map();
for (const h of HOLES) {
  for (const k of h.cats) holeOfSite.set(k, h);
}

const missing = SITES.filter((s) => !catByKey.has(s.category) || !holeOfSite.has(s.category));
if (missing.length) {
  throw new Error('存在未挂到任何洞的站点：' + missing.map((s) => s.id).join(', '));
}

const extSites = SITES.filter((s) => !s.builtin);
const itemList = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '全部站点 · 兔洞',
  url: `${ORIGIN}/sites/`,
  inLanguage: 'zh-CN',
  isPartOf: { '@type': 'WebSite', name: '兔洞', url: `${ORIGIN}/` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: SITES.length,
    itemListElement: SITES.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: `${ORIGIN}/s/${s.id}/`,
    })),
  },
};

const jumpLinks = HOLES.map((h) =>
  `<a class="pill" href="#hole-${esc(h.key)}"><i style="background:${h.accent}" aria-hidden="true"></i>${esc(h.label)}</a>`
).join('\n      ');

const sections = HOLES.map((h, hi) => {
  const cats = h.cats.map((key) => {
    const c = catByKey.get(key);
    const list = SITES.filter((s) => s.category === key);
    if (!list.length) return '';
    const cards = list.map((s) => {
      const href = s.builtin ? `../#/mini/${esc(s.builtin)}` : s.url;
      const attrs = s.builtin ? '' : ' target="_blank" rel="noopener noreferrer"';
      const tag = s.builtin ? '<span class="mini-tag">站内彩蛋</span>' : '<span class="arrow" aria-hidden="true">↗</span>';
      return `<li class="card"><a class="name" href="${esc(href)}"${attrs}>${esc(s.name)}${tag}</a><p class="blurb">${esc(s.blurb)}</p><a class="detail" href="../s/${encodeURIComponent(s.id)}/">看介绍 →</a></li>`;
    }).join('\n          ');
    return `
      <div class="cat">
        <h3 class="cat-head"><i style="background:${c.accent}" aria-hidden="true"></i>${esc(c.label)}<span class="cat-desc">${esc(c.desc)}</span></h3>
        <ul class="grid">
          ${cards}
        </ul>
      </div>`;
  }).join('');

  return `
    <section class="hole" id="hole-${esc(h.key)}" style="--accent:${h.accent};--accent-l:${ensureContrast(h.accent, LIGHT_BG, 0)};--accent-d:${ensureContrast(h.accent, DARK_BG, 255)}" aria-labelledby="h-${esc(h.key)}">
      <div class="hole-head">
        <span class="hole-no" aria-hidden="true">${String(hi + 1).padStart(2, '0')}</span>
        <div>
          <h2 id="h-${esc(h.key)}">${esc(h.label)}</h2>
          <p class="hole-desc">${esc(h.desc)}</p>
        </div>
      </div>${cats}
    </section>`;
}).join('\n');

const html = `<!DOCTYPE html>
<!-- 本文件由 build-sites-page.mjs 从 sites.js 生成；改站点请改 sites.js 后重跑脚本，不要手改本文件。 -->
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="兔洞全部站点清单：六个洞里所有站点、一个不落地摊开在这里。剧透预警——想保留盲盒的未知感，就别在这一页久留。">
  <meta name="robots" content="index, follow">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f4f1e8">
  <link rel="canonical" href="${ORIGIN}/sites/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="兔洞">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:url" content="${ORIGIN}/sites/">
  <meta property="og:title" content="全部站点 · 兔洞">
  <meta property="og:description" content="六个洞里所有站点，一个不落地摊开在这里。剧透预警。">
  <meta property="og:image" content="${ORIGIN}/og-cover.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="全部站点 · 兔洞">
  <meta name="twitter:description" content="六个洞里所有站点，一个不落地摊开在这里。剧透预警。">
  <meta name="twitter:image" content="${ORIGIN}/og-cover.png">
  <title>全部站点 · 兔洞</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='2' y='2' width='28' height='28' rx='6' fill='%23d8ff4f' stroke='%2317150f' stroke-width='2.5'/%3E%3Cellipse cx='16' cy='20.5' rx='10' ry='5.8' fill='%2317150f'/%3E%3Cellipse cx='16' cy='20.5' rx='6.6' ry='3.7' fill='%23d8ff4f'/%3E%3Cellipse cx='16' cy='20.5' rx='3.6' ry='2' fill='%2317150f'/%3E%3Ccircle cx='16' cy='9' r='2.4' fill='%23e2483d'/%3E%3C/svg%3E">
  <script type="application/ld+json">${JSON.stringify(itemList).replace(/</g, '\\u003c')}</script>
  <style>
    :root {
      --paper: #f4f1e8; --card: #fbf9f2; --ink: #17150f; --ink-soft: #5c584c; --line: #d4cfc0;
      --signal: #c8342a; --lime: #d8ff4f;
      --font-display: "Arial Black", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
      --font-body: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    }
    @media (prefers-color-scheme: dark) {
      :root { --paper: #15130f; --card: #1e1b16; --ink: #f2eee2; --ink-soft: #a39d8d; --line: #332f28; }
    }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-body); font-size: 16px; line-height: 1.65; -webkit-font-smoothing: antialiased; }
    a { color: inherit; text-decoration: none; }
    h1, h2, h3, p, ul { margin: 0; }
    ul { padding: 0; list-style: none; }
    :focus-visible { outline: 3px solid #2b5cff; outline-offset: 3px; }
    .wrap { width: min(1120px, 100% - 40px); margin-inline: auto; }

    .bar { border-bottom: 1px solid var(--line); background: var(--paper); }
    .bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; }
    .brand { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-display); font-weight: 900; font-size: 18px; letter-spacing: .02em; }
    .brand svg { display: block; }
    .back { font-size: 13px; font-weight: 600; padding: 7px 14px; border: 1.5px solid var(--ink); border-radius: 999px; white-space: nowrap; }
    .back:hover { background: var(--ink); color: var(--paper); }

    .hero { padding: 52px 0 8px; }
    .eyebrow { font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--signal); font-weight: 700; }
    .hero h1 { font-family: var(--font-display); font-weight: 900; font-size: clamp(34px, 6vw, 58px); line-height: 1.08; letter-spacing: -.01em; margin-top: 10px; }
    .lead { margin-top: 18px; max-width: 680px; font-size: 16px; color: var(--ink-soft); }
    .spoiler { margin-top: 20px; max-width: 680px; padding: 12px 16px; border-left: 4px solid var(--signal); background: var(--card); font-size: 13.5px; line-height: 1.65; border-radius: 0 10px 10px 0; }

    .jump { margin-top: 26px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .jump-label { font-size: 12px; font-family: var(--font-mono); color: var(--ink-soft); margin-right: 2px; }
    .pill { display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border: 1px solid var(--line); border-radius: 999px; font-size: 13px; background: var(--card); }
    .pill:hover { border-color: var(--ink); }
    .pill i { width: 8px; height: 8px; border-radius: 50%; flex: none; }

    .hole { margin-top: 52px; border-top: 4px solid var(--accent); padding-top: 18px; scroll-margin-top: 16px; --accent-ink: var(--accent-l); }
    @media (prefers-color-scheme: dark) { .hole { --accent-ink: var(--accent-d); } }
    .hole-head { display: flex; align-items: baseline; gap: 12px; }
    .hole-no { font-family: var(--font-mono); font-size: 13px; font-weight: 700; color: var(--accent-ink); flex: none; }
    .hole-head h2 { font-family: var(--font-display); font-weight: 900; font-size: clamp(24px, 3.6vw, 34px); line-height: 1.12; }
    .hole-desc { margin-top: 2px; font-size: 14px; color: var(--ink-soft); }

    .cat { margin-top: 26px; }
    .cat-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; font-size: 15px; font-weight: 700; }
    .cat-head i { width: 8px; height: 8px; border-radius: 50%; flex: none; transform: translateY(-1px); }
    .cat-desc { font-size: 13px; font-weight: 400; color: var(--ink-soft); }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 12px; margin-top: 12px; }
    .card { background: var(--card); border: 1px solid var(--line); border-radius: 14px; padding: 14px 16px 15px; transition: border-color .16s ease, transform .16s ease; }
    .card:hover { border-color: var(--accent); transform: translateY(-2px); }
    .name { display: flex; align-items: baseline; gap: 6px; font-weight: 700; font-size: 15px; line-height: 1.35; }
    .name:hover { color: var(--accent-ink); text-decoration: underline; text-underline-offset: 3px; }
    .arrow { font-size: 12px; font-weight: 400; color: var(--ink-soft); flex: none; }
    .mini-tag { flex: none; font-size: 11px; font-weight: 600; padding: 1px 7px; border-radius: 999px; background: var(--ink); color: var(--paper); }
    .blurb { margin-top: 6px; font-size: 13px; line-height: 1.55; color: var(--ink-soft); }
    .detail { display: inline-block; margin-top: 8px; font-family: var(--font-mono); font-size: 11px; color: var(--accent-ink); }
    .detail:hover { text-decoration: underline; text-underline-offset: 3px; }

    .foot { margin-top: 64px; border-top: 1px solid var(--line); padding: 24px 0 44px; font-size: 12px; color: var(--ink-soft); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; }
    .foot a { text-decoration: underline; text-underline-offset: 3px; }
    .foot a:hover { color: var(--ink); }

    @media (max-width: 600px) {
      .wrap { width: calc(100% - 28px); }
      .hero { padding-top: 34px; }
      .grid { grid-template-columns: 1fr; }
      .hole { margin-top: 42px; }
      .back { padding: 6px 11px; font-size: 12px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .card { transition: none; }
      .card:hover { transform: none; }
    }
  </style>
  <script defer src="../analytics.js"></script>
</head>
<body>
  <header class="bar">
    <div class="wrap bar-inner">
      <a class="brand" href="../" aria-label="回到兔洞首页">
        <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="21" rx="11" ry="6" fill="currentColor"></ellipse><ellipse cx="16" cy="21" rx="7" ry="3.7" fill="#d8ff4f"></ellipse><ellipse cx="16" cy="21" rx="3.7" ry="2" fill="currentColor"></ellipse><circle cx="16" cy="9" r="2.6" fill="#c8342a"></circle></svg>
        <span>兔洞</span>
      </a>
      <a class="back" href="../">← 回到洞口，点 GO</a>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <p class="eyebrow">ALL SITES / 全部站点</p>
      <h1>洞里的东西，<br>都摊在这儿了。</h1>
      <p class="lead">这是一份给好奇过头的人看的清单：六个洞里所有站点，一个不落地列在下面。</p>
      <p class="spoiler"><strong>剧透预警：</strong>看完这一页，「点 GO 之前不知道会掉进哪」的未知感会少一大半。想留着那份惊喜，就关掉它，回去随便点一下。</p>
      <nav class="jump" aria-label="跳到某个洞"><span class="jump-label">跳到</span>
      ${jumpLinks}</nav>
    </section>
${sections}
  </main>

  <footer class="foot wrap">
    <span>✳ 兔洞 · 点开外链即离开本站，内容由第三方运营 · <a href="../#/disclaimer">外链声明</a> · <a href="../#/about">读读宣言</a></span>
    <span><a href="../">回首页，点 GO</a></span>
  </footer>
</body>
</html>
`;

mkdirSync(join(root, 'sites'), { recursive: true });
writeFileSync(join(root, 'sites', 'index.html'), html, 'utf8');
console.log('sites/index.html 已生成：', html.length, '字符 | 站点', SITES.length, '（外链', extSites.length, '+ 内置', SITES.length - extSites.length, '）');
