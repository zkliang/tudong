/* 生成「全部站点」清单页：sites/index.html
   用法：node build-sites-page.mjs
   数据只来自 sites.js 的 UB_DATA；样式/主题/页头页脚来自 design.mjs。
   页面带本地搜索与按洞筛选（纯内联脚本，零外部请求、零依赖）。 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tokenCSS, themeBootJS, themeSwitchJS, staticCSS, headerHTML, footerHTML, FAVICON, TOKENS } from './design.mjs';

const ORIGIN = 'https://hole.freenav.net';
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
const LIGHT_BG = TOKENS.light.paper;
const DARK_BG = TOKENS.dark.paper;

const catByKey = new Map(CATEGORIES.map((c) => [c.key, c]));
const holeOfSite = new Map();
for (const h of HOLES) for (const k of h.cats) holeOfSite.set(k, h);

const missing = SITES.filter((s) => !catByKey.has(s.category) || !holeOfSite.has(s.category));
if (missing.length) {
  throw new Error('存在未挂到任何洞的站点：' + missing.map((s) => s.id).join(', '));
}

const domainOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
};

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

const chips = `<button type="button" class="chip" data-filter-hole="" aria-pressed="true">全部</button>
        ${HOLES.map((h) => `<button type="button" class="chip" data-filter-hole="${esc(h.key)}" aria-pressed="false"><i style="background:${h.accent}" aria-hidden="true"></i>${esc(h.label)}</button>`).join('\n        ')}`;

const sections = HOLES.map((h, hi) => {
  const cats = h.cats.map((key) => {
    const c = catByKey.get(key);
    const list = SITES.filter((s) => s.category === key);
    if (!list.length) return '';
    const cards = list.map((s) => {
      const href = s.builtin ? `../#/mini/${esc(s.builtin)}` : s.url;
      const attrs = s.builtin ? '' : ' target="_blank" rel="noopener noreferrer"';
      const tag = s.builtin ? '<span class="mini-tag">站内彩蛋</span>' : '<span class="arrow" aria-hidden="true">↗</span>';
      const haystack = [s.name, s.blurb, s.why || '', c.label, c.desc, h.label, s.builtin ? '内置 小玩法' : domainOf(s.url)]
        .join(' ').toLowerCase();
      return `<li class="card" data-hole="${esc(h.key)}" data-s="${esc(haystack)}"><a class="name" href="${esc(href)}"${attrs}>${esc(s.name)}${tag}</a><p class="blurb">${esc(s.blurb)}</p><a class="detail" href="../s/${encodeURIComponent(s.id)}/">看介绍 →</a></li>`;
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
    <section class="hole" id="hole-${esc(h.key)}" style="--accent-bar:${h.accent};--accent-ink-l:${ensureContrast(h.accent, LIGHT_BG, 0)};--accent-ink-d:${ensureContrast(h.accent, DARK_BG, 255)};--accent-ink:var(--accent-ink-l)" aria-labelledby="h-${esc(h.key)}">
      <div class="hole-head">
        <span class="hole-no" aria-hidden="true">${String(hi + 1).padStart(2, '0')}</span>
        <div>
          <h2 id="h-${esc(h.key)}">${esc(h.label)}</h2>
          <p class="hole-desc">${esc(h.desc)}</p>
        </div>
      </div>${cats}
    </section>`;
}).join('\n');

const filterJS = `
(function () {
  var q = document.getElementById('q');
  var chips = [].slice.call(document.querySelectorAll('[data-filter-hole]'));
  var cards = [].slice.call(document.querySelectorAll('.card[data-s]'));
  var cats = [].slice.call(document.querySelectorAll('.cat'));
  var holes = [].slice.call(document.querySelectorAll('.hole'));
  var count = document.getElementById('count');
  var empty = document.getElementById('empty');
  var active = '';
  function apply() {
    var raw = (q.value || '').trim().toLowerCase();
    var terms = raw ? raw.split(/\\s+/) : [];
    var shown = 0, i, j, ok, s;
    for (i = 0; i < cards.length; i++) {
      var c = cards[i];
      ok = !active || c.getAttribute('data-hole') === active;
      if (ok) {
        s = c.getAttribute('data-s');
        for (j = 0; j < terms.length; j++) { if (s.indexOf(terms[j]) < 0) { ok = false; break; } }
      }
      if (ok) { c.removeAttribute('hidden'); shown++; } else { c.setAttribute('hidden', ''); }
    }
    for (i = 0; i < cats.length; i++) {
      if (cats[i].querySelector('.card:not([hidden])')) cats[i].removeAttribute('hidden');
      else cats[i].setAttribute('hidden', '');
    }
    for (i = 0; i < holes.length; i++) {
      if (holes[i].querySelector('.card:not([hidden])')) holes[i].removeAttribute('hidden');
      else holes[i].setAttribute('hidden', '');
    }
    count.textContent = shown === cards.length ? '共 ' + cards.length + ' 个' : '筛出 ' + shown + ' / ' + cards.length + ' 个';
    if (shown === 0) empty.removeAttribute('hidden'); else empty.setAttribute('hidden', '');
  }
  q.addEventListener('input', apply);
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () {
      var k = ch.getAttribute('data-filter-hole');
      active = active === k ? '' : k;
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-filter-hole') === active)); });
      apply();
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); }
    else if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; apply(); q.blur(); }
  });
  apply();
})();`;

const html = `<!DOCTYPE html>
<!-- 本文件由 build-sites-page.mjs 从 sites.js 生成；改站点请改 sites.js 后重跑脚本，不要手改本文件。 -->
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="兔洞全部站点清单：六个洞里所有站点，全摊在这里。剧透预警：想保留盲盒的未知感，别久留。">
  <meta name="robots" content="index, follow">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="${TOKENS.light.paper}">
  <script>${themeBootJS}</script>
  <link rel="canonical" href="${ORIGIN}/sites/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="兔洞">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:url" content="${ORIGIN}/sites/">
  <meta property="og:title" content="全部站点 · 兔洞">
  <meta property="og:description" content="六个洞里的所有站点都摊在这里。剧透预警：想保留盲盒的未知感，别久留。">
  <meta property="og:image" content="${ORIGIN}/og-cover.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="全部站点 · 兔洞">
  <meta name="twitter:description" content="六个洞里的所有站点都摊在这里。剧透预警：想保留盲盒的未知感，别久留。">
  <meta name="twitter:image" content="${ORIGIN}/og-cover.png">
  <title>全部站点 · 兔洞</title>
  <link rel="icon" href="${FAVICON}">
  <script type="application/ld+json">${JSON.stringify(itemList).replace(/</g, '\\u003c')}</script>
  <style>
${tokenCSS()}
${staticCSS}
  </style>
  <script defer src="../analytics.js"></script>
</head>
<body>
${headerHTML('../')}

  <main class="wrap">
    <section class="hero">
      <p class="eyebrow">ALL SITES / 全部站点</p>
      <h1>洞里的东西，<br>都摊在这儿了。</h1>
      <p class="lead">给好奇过头的人看的清单：六个洞里所有站点，全在下面。</p>
      <p class="spoiler"><strong>剧透预警：</strong>看完这一页，点 GO 之前「不知道会掉进哪」的惊喜会少一大半。想留着，就关掉它。</p>
      <div class="filters">
        <label class="search"><input id="q" type="search" autocomplete="off" aria-label="搜索站点" placeholder="搜站点名、介绍或分类，按 / 聚焦"></label>
        <div class="chips" role="group" aria-label="按洞筛选">
        ${chips}
        </div>
        <span class="count" id="count" role="status" aria-live="polite">共 ${SITES.length} 个</span>
      </div>
    </section>
    <div class="empty" id="empty" hidden><p>没搜到对得上的站点。</p><p>换个词，或者点「全部」看看。</p></div>
${sections}
  </main>

${footerHTML('../')}
  <script>${filterJS}</script>
  <script>${themeSwitchJS}</script>
</body>
</html>
`;

mkdirSync(join(root, 'sites'), { recursive: true });
writeFileSync(join(root, 'sites', 'index.html'), html, 'utf8');
console.log('sites/index.html 已生成：', html.length, '字符 | 站点', SITES.length, '（外链', extSites.length, '+ 内置', SITES.length - extSites.length, '）');
