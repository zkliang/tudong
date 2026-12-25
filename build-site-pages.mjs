/* 批量生成 250 个单站静态详情页 s/<id>/index.html 与 sitemap.xml
   用法：node build-site-pages.mjs
   数据只来自 sites.js 的 UB_DATA；产出纯静态 HTML，零 JS、零外部请求。
   改 sites.js 后需依次跑本脚本与 build-sites-page.mjs。 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://hole.freenav.net';
const TODAY = new Date().toISOString().slice(0, 10);
const root = dirname(fileURLToPath(import.meta.url));

const sandbox = {};
new Function('window', readFileSync(join(root, 'sites.js'), 'utf8'))(sandbox);
const { HOLES, CATEGORIES, SITES } = sandbox.UB_DATA;

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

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
for (const h of HOLES) for (const k of h.cats) holeOfSite.set(k, h);

const missing = SITES.filter((s) => !catByKey.has(s.category) || !holeOfSite.has(s.category));
if (missing.length) throw new Error('存在未挂到任何洞的站点：' + missing.map((s) => s.id).join(', '));
const ids = SITES.map((s) => s.id);
if (new Set(ids).size !== ids.length) throw new Error('站点 id 有重复');

const domainOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
};
const favicon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='2' y='2' width='28' height='28' rx='6' fill='%23d8ff4f' stroke='%2317150f' stroke-width='2.5'/%3E%3Cellipse cx='16' cy='20.5' rx='10' ry='5.8' fill='%2317150f'/%3E%3Cellipse cx='16' cy='20.5' rx='6.6' ry='3.7' fill='%23d8ff4f'/%3E%3Cellipse cx='16' cy='20.5' rx='3.6' ry='2' fill='%2317150f'/%3E%3Ccircle cx='16' cy='9' r='2.4' fill='%23e2483d'/%3E%3C/svg%3E";

const page = (s) => {
  const hole = holeOfSite.get(s.category);
  const cat = catByKey.get(s.category);
  const accent = cat.accent || hole.accent;
  const accentL = ensureContrast(accent, LIGHT_BG, 0);
  const accentD = ensureContrast(accent, DARK_BG, 255);
  const url = `${ORIGIN}/s/${encodeURIComponent(s.id)}/`;
  const title = `${s.name} · 兔洞`;
  const ogTitle = `我在「兔洞」抽到了 ${s.name}`;
  const desc = `${s.blurb}${s.why ? ' ' + s.why : ''}`.slice(0, 150);
  const domain = s.builtin ? '兔洞内置小玩法' : domainOf(s.url);
  const href = s.builtin ? `../../#/mini/${encodeURIComponent(s.builtin)}` : s.url;
  const attrs = s.builtin ? '' : ' target="_blank" rel="noopener noreferrer"';
  const cta = s.builtin ? '进去玩一下 →' : `前往 ${domain} ↗`;
  const meter = Array.from({ length: 5 }, (_, i) =>
    `<i class="${i < s.uselessLevel ? 'on' : ''}" aria-hidden="true"></i>`).join('');
  const related = SITES.filter((x) => x.category === s.category && x.id !== s.id).slice(0, 4);
  const relatedHTML = related.map((x) =>
    `<li><a href="../${encodeURIComponent(x.id)}/">${esc(x.name)}</a><span>${esc(x.blurb)}</span></li>`).join('\n        ');
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    url,
    inLanguage: 'zh-CN',
    description: desc,
    isPartOf: { '@type': 'WebSite', name: '兔洞', url: `${ORIGIN}/` },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '兔洞', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: '全部站点', item: `${ORIGIN}/sites/` },
        { '@type': 'ListItem', position: 3, name: s.name, item: url },
      ],
    },
  };

  return `<!DOCTYPE html>
<!-- 本文件由 build-site-pages.mjs 从 sites.js 生成；改站点请改 sites.js 后重跑脚本，不要手改本文件。 -->
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="index, follow">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#f4f1e8">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="兔洞">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${ORIGIN}/og-cover.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(ogTitle)}">
  <meta name="twitter:description" content="${esc(desc)}">
  <meta name="twitter:image" content="${ORIGIN}/og-cover.png">
  <title>${esc(title)}</title>
  <link rel="icon" href="${favicon}">
  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
  <style>
    :root {
      --paper: #f4f1e8; --card: #fbf9f2; --ink: #17150f; --ink-soft: #5c584c; --line: #d4cfc0;
      --signal: #c8342a; --lime: #d8ff4f; --accent: ${accentL};
      --font-display: "Arial Black", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
      --font-body: system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
      --font-mono: ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace;
    }
    @media (prefers-color-scheme: dark) {
      :root { --paper: #15130f; --card: #1e1b16; --ink: #f2eee2; --ink-soft: #a39d8d; --line: #332f28; --accent: ${accentD}; }
    }
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; background: var(--paper); color: var(--ink); font-family: var(--font-body); font-size: 16px; line-height: 1.7; -webkit-font-smoothing: antialiased; }
    a { color: inherit; text-decoration: none; }
    h1, h2, p, ul { margin: 0; }
    ul { padding: 0; list-style: none; }
    :focus-visible { outline: 3px solid #2b5cff; outline-offset: 3px; }
    .wrap { width: min(760px, 100% - 40px); margin-inline: auto; }
    .bar { border-bottom: 1px solid var(--line); }
    .bar-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; }
    .brand { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-display); font-weight: 900; font-size: 18px; }
    .brand svg { display: block; }
    .back { font-size: 13px; font-weight: 600; padding: 7px 14px; border: 1.5px solid var(--ink); border-radius: 999px; white-space: nowrap; }
    .back:hover { background: var(--ink); color: var(--paper); }
    main { padding: 46px 0 24px; }
    .eyebrow { font-family: var(--font-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); font-weight: 700; }
    h1 { font-family: var(--font-display); font-weight: 900; font-size: clamp(30px, 5.4vw, 50px); line-height: 1.12; margin-top: 12px; }
    .domain { margin-top: 10px; font-family: var(--font-mono); font-size: 13px; color: var(--ink-soft); }
    .card { margin-top: 26px; border-top: 4px solid var(--accent); border-radius: 0 14px 14px 14px; background: var(--card); border-left: 1px solid var(--line); border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 24px 26px; }
    .blurb { font-size: 17px; line-height: 1.75; }
    .why { margin-top: 14px; padding-left: 14px; border-left: 3px solid var(--accent); font-size: 15px; color: var(--ink-soft); }
    .meter { margin-top: 20px; display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 12px; color: var(--ink-soft); }
    .meter i { width: 18px; height: 8px; border: 1.5px solid var(--ink); border-radius: 2px; }
    .meter i.on { background: var(--accent); border-color: var(--accent); }
    .actions { margin-top: 26px; display: flex; flex-wrap: wrap; gap: 10px; }
    .btn { display: inline-block; padding: 13px 22px; border: 2px solid var(--ink); border-radius: 999px; font-weight: 800; font-size: 15px; }
    .btn-main { background: var(--signal); border-color: var(--signal); color: #fff; }
    .btn-main:hover { filter: brightness(1.08); }
    .btn-ghost:hover { background: var(--ink); color: var(--paper); }
    .rel { margin-top: 46px; border-top: 1px solid var(--line); padding-top: 22px; }
    .rel h2 { font-family: var(--font-display); font-size: 18px; font-weight: 900; }
    .rel ul { margin-top: 14px; display: grid; gap: 10px; }
    .rel li { background: var(--card); border: 1px solid var(--line); border-radius: 10px; padding: 11px 14px; }
    .rel li a { font-weight: 700; }
    .rel li a:hover { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
    .rel li span { display: block; margin-top: 2px; font-size: 13px; color: var(--ink-soft); }
    .foot { margin-top: 46px; border-top: 1px solid var(--line); padding: 22px 0 44px; font-size: 12px; color: var(--ink-soft); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; }
    .foot a { text-decoration: underline; text-underline-offset: 3px; }
    @media (max-width: 600px) {
      .wrap { width: calc(100% - 28px); }
      main { padding-top: 32px; }
      .card { padding: 18px; }
      .btn { padding: 11px 18px; font-size: 14px; }
    }
  </style>
  <script defer src="../../analytics.js"></script>
</head>
<body>
  <header class="bar">
    <div class="wrap bar-inner">
      <a class="brand" href="../../" aria-label="回到兔洞首页">
        <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="21" rx="11" ry="6" fill="currentColor"></ellipse><ellipse cx="16" cy="21" rx="7" ry="3.7" fill="#d8ff4f"></ellipse><ellipse cx="16" cy="21" rx="3.7" ry="2" fill="currentColor"></ellipse><circle cx="16" cy="9" r="2.6" fill="#c8342a"></circle></svg>
        <span>兔洞</span>
      </a>
      <a class="back" href="../../">← 回到洞口，点 GO</a>
    </div>
  </header>

  <main class="wrap">
    <p class="eyebrow">${esc(hole.label)} / ${esc(cat.label)}</p>
    <h1>${esc(s.name)}</h1>
    <p class="domain">${esc(domain)}</p>
    <div class="card">
      <p class="blurb">${esc(s.blurb)}</p>
      ${s.why ? `<p class="why">${esc(s.why)}</p>` : ''}
      <p class="meter"><span>未知度</span>${meter}<span>${s.uselessLevel}/5</span></p>
    </div>
    <div class="actions">
      <a class="btn btn-main" href="${esc(href)}"${attrs}>${esc(cta)}</a>
      <a class="btn btn-ghost" href="../../#/random">再 GO 一次 →</a>
    </div>
    ${related.length ? `<section class="rel" aria-labelledby="rel"><h2 id="rel">同一格里的其他角落</h2><ul>
        ${relatedHTML}
      </ul></section>` : ''}
  </main>

  <footer class="foot wrap">
    <span>✳ 兔洞 · 点开外链即离开本站，内容由第三方运营 · <a href="../../#/disclaimer">外链声明</a> · <a href="../../sites/">全部站点</a></span>
    <span><a href="../../">回首页，点 GO</a></span>
  </footer>
</body>
</html>
`;
};

const outDir = join(root, 's');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
for (const s of SITES) {
  const dir = join(outDir, encodeURIComponent(s.id));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), page(s), 'utf8');
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${ORIGIN}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${ORIGIN}/sites/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
${SITES.map((s) => `  <url>
    <loc>${ORIGIN}/s/${encodeURIComponent(s.id)}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>`).join('\n')}
</urlset>
`;
writeFileSync(join(root, 'sitemap.xml'), sitemap, 'utf8');
console.log(`已生成 ${SITES.length} 个详情页 s/<id>/index.html 与 sitemap.xml（${SITES.length + 2} 条 URL）`);
