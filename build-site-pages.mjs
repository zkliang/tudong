/* 批量生成全部单站静态详情页 s/<id>/index.html 与 sitemap.xml
   用法：node build-site-pages.mjs
   数据只来自 sites.js 的 UB_DATA；样式/主题/页头页脚来自 design.mjs，与首页同一套视觉。
   改 sites.js 后需依次跑本脚本与 build-sites-page.mjs。 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenCSS, themeBootJS, themeSwitchJS, staticCSS, headerHTML, footerHTML, FAVICON, TOKENS } from './design.mjs';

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
/* 把强调色调到在指定底色上作为文字 ≥4.6:1 */
const ensureContrast = (hex, bg, toward) => {
  let out = hex;
  for (let t = 0; t <= 1.0001; t += 0.04) {
    out = mix(hex, toward, Math.min(1, t));
    if (contrast(out, bg) >= 4.6) break;
  }
  return out;
};
/* 强调色底上的文字：白字或墨字，取对比度高的那个（#e2483d 这类亮珊瑚用墨字才达标） */
const onAccent = (hex) => (contrast(hex, '#ffffff') >= contrast(hex, '#10131a') ? '#ffffff' : '#10131a');

const LIGHT_BG = TOKENS.light.paper;
const DARK_BG = TOKENS.dark.paper;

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
  <meta name="theme-color" content="${TOKENS.light.paper}">
  <script>${themeBootJS}</script>
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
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
  <link rel="icon" href="${FAVICON}">
  <script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>
  <style>
${tokenCSS({ light: `--accent-bar:${accent};--accent-ink:${accentL};--accent-on:${onAccent(accent)}`, dark: `--accent-bar:${accent};--accent-ink:${accentD};--accent-on:${onAccent(accent)}` })}
${staticCSS}
  </style>
  <script defer src="../../analytics.js"></script>
</head>
<body>
${headerHTML('../../')}

  <main class="narrow page">
    <article class="stage">
      <span class="badge">${esc(hole.label)} / ${esc(cat.label)}</span>
      <h1>${esc(s.name)}</h1>
      <p class="domain">${esc(domain)}</p>
      <p class="blurb">${esc(s.blurb)}</p>
      ${s.why ? `<p class="why">${esc(s.why)}</p>` : ''}
      <p class="meter"><span>未知度</span>${meter}<span>${s.uselessLevel}/5</span></p>
    </article>
    <div class="actions">
      <a class="btn btn-signal" href="${esc(href)}"${attrs}>${esc(cta)}</a>
      <a class="btn" href="../../#/random">再 GO 一次 →</a>
    </div>
    ${related.length ? `<section class="rel" aria-labelledby="rel"><h2 id="rel">同一个洞里的其他角落</h2><ul>
        ${relatedHTML}
      </ul></section>` : ''}
  </main>

${footerHTML('../../')}
  <script>${themeSwitchJS}</script>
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
  <url>
    <loc>${ORIGIN}/privacy/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.2</priority>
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
console.log(`已生成 ${SITES.length} 个详情页 s/<id>/index.html 与 sitemap.xml（${SITES.length + 3} 条 URL）`);
