/* 全站设计基座（构建期共享模块，不直接进浏览器）
   首页走 styles.css + themes.css；详情页 / 目录页 / 隐私页 / 404 由脚本把这里的
   token 与样式内联进 HTML。两边的颜色值、字体栈、深色配色必须保持一致，
   改配色只改这里 + styles.css / themes.css 的 :root 两处。 */

export const TOKENS = {
  light: {
    paper: '#f4f1e8', paperDeep: '#ebe6d8', card: '#fbf9f2',
    ink: '#17150f', inkSoft: '#5c584c', line: '#d4cfc0',
    signal: '#bd2d24', lime: '#d8ff4f', electric: '#2b5cff', onSignal: '#ffffff'
  },
  dark: {
    paper: '#10131a', paperDeep: '#171c26', card: '#1b212d',
    ink: '#f2efe6', inkSoft: '#a3aab9', line: '#3a4254',
    signal: '#ff6b5f', lime: '#d8ff4f', electric: '#6b8cff', onSignal: '#10131a'
  }
};

export const FONTS = {
  display: '"Arial Black", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif',
  body: 'system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif',
  mono: 'ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace'
};

export const THEME_COLOR = { light: '#f4f1e8', dark: '#10131a' };

export const FAVICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='2' y='2' width='28' height='28' rx='6' fill='%23d8ff4f' stroke='%2317150f' stroke-width='2.5'/%3E%3Cellipse cx='16' cy='20.5' rx='10' ry='5.8' fill='%2317150f'/%3E%3Cellipse cx='16' cy='20.5' rx='6.6' ry='3.7' fill='%23d8ff4f'/%3E%3Cellipse cx='16' cy='20.5' rx='3.6' ry='2' fill='%2317150f'/%3E%3Ccircle cx='16' cy='9' r='2.4' fill='%23e2483d'/%3E%3C/svg%3E";

export const BRAND_SVG = '<svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="21" rx="11" ry="6" fill="var(--ink)"></ellipse><ellipse cx="16" cy="21" rx="7" ry="3.7" fill="var(--lime)"></ellipse><ellipse cx="16" cy="21" rx="3.7" ry="2" fill="var(--ink)"></ellipse><circle cx="16" cy="9" r="2.6" fill="var(--signal)"></circle></svg>';

const vars = (t, extra) => [
  `--paper:${t.paper}`, `--paper-deep:${t.paperDeep}`, `--card:${t.card}`,
  `--ink:${t.ink}`, `--ink-soft:${t.inkSoft}`, `--line:${t.line}`,
  `--signal:${t.signal}`, `--lime:${t.lime}`, `--electric:${t.electric}`, `--on-signal:${t.onSignal}`,
  `--font-display:${FONTS.display}`, `--font-body:${FONTS.body}`, `--font-mono:${FONTS.mono}`
].join(';') + (extra ? ';' + extra : '');

/* 浅色 / 深色变量。深色优先读 html[data-theme]（由内联脚本在首屏前设好），
   没有 JS 时才退回 prefers-color-scheme，避免「系统深色 + 用户手动选浅色」被媒体查询覆盖。 */
export function tokenCSS({ light = '', dark = '' } = {}) {
  return `:root{${vars(TOKENS.light, light)}}
html[data-theme="dark"]{${vars(TOKENS.dark, dark)}}
@media (prefers-color-scheme: dark){html:not([data-theme]){${vars(TOKENS.dark, dark)}}}`;
}

/* 首屏前同步执行：读 ub:theme，没有就跟随系统，避免深色用户先闪一下浅色 */
export const themeBootJS = `(function(){try{var d=document.documentElement,t=localStorage.getItem('ub:theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'${THEME_COLOR.dark}':'${THEME_COLOR.light}'}catch(e){}})();`;

export const themeSwitchHTML = `<div class="theme-switch" role="group" aria-label="切换明暗主题">
        <button type="button" class="swatch swatch-light" data-theme-set="light" title="日间 · 默认" aria-label="日间浅色主题" aria-pressed="true"></button>
        <button type="button" class="swatch swatch-dark" data-theme-set="dark" title="深色" aria-label="夜间深色主题" aria-pressed="false"></button>
      </div>`;

/* 静态页的主题切换：与首页 themes.js 写同一个 localStorage 键，切完进详情页不会再跳回系统色 */
export const themeSwitchJS = `(function(){var d=document.documentElement;function sync(t){d.setAttribute('data-theme',t);try{localStorage.setItem('ub:theme',t)}catch(e){}var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'${THEME_COLOR.dark}':'${THEME_COLOR.light}';document.querySelectorAll('[data-theme-set]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-theme-set')===t))})}document.addEventListener('click',function(e){var b=e.target.closest('[data-theme-set]');if(!b)return;sync(b.getAttribute('data-theme-set'))});sync(d.getAttribute('data-theme')||'light')})();`;

export function headerHTML(prefix) {
  return `<header class="site-header">
    <div class="header-inner">
      <a class="brand" href="${prefix}" aria-label="回到兔洞首页">
        <span class="brand-mark" aria-hidden="true">${BRAND_SVG}</span>
        <span class="brand-name">兔洞</span>
      </a>
      <div class="header-tools">
        <a class="back" href="${prefix}">← 回洞口</a>
        <span class="header-stat" title="本站累计访问量与访客数">总访问 <span id="busuanzi_value_site_pv">—</span> 次<span class="header-stat-uv"> · 访客 <span id="busuanzi_value_site_uv">—</span></span></span>
        ${themeSwitchHTML}
      </div>
    </div>
  </header>`;
}

export function footerHTML(prefix) {
  return `<footer class="site-footer">
    <div class="wrap footer-inner">
      <span>✳ 兔洞 · GO 一下，带你逃出信息茧房。</span>
      <span><a href="https://freenav.net/" target="_blank" rel="noopener noreferrer">FreeNav 主站 ↗</a> · <a href="${prefix}#/disclaimer">外链声明</a> · <a href="${prefix}privacy/">隐私</a> · <a href="${prefix}sites/">全部站点</a></span>
    </div>
  </footer>`;
}

/* 静态页共用样式：与首页同一套新粗野语言（2px 黑描边、硬阴影、直角、纸色底） */
export const staticCSS = `
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font-body);font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
h1,h2,h3,p,ul,ol,dl,dd{margin:0}
ul,ol{padding:0;list-style:none}
a{color:inherit;text-decoration:none}
button,input{font:inherit;color:inherit}
img{max-width:100%;height:auto}
[hidden]{display:none!important}
:focus-visible{outline:3px solid var(--electric);outline-offset:3px}
.wrap{width:min(1120px,100% - 32px);margin-inline:auto}
.narrow{width:min(760px,100% - 32px);margin-inline:auto}

/* 页头：与首页同高、同描边、同品牌标 */
.site-header{position:sticky;top:0;z-index:40;height:60px;background:var(--paper);border-bottom:2px solid var(--ink)}
.header-inner{width:min(1120px,100% - 32px);height:100%;margin-inline:auto;display:flex;align-items:center;justify-content:space-between;gap:12px}
.brand{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-display);font-size:18px;font-weight:900;white-space:nowrap}
.brand-mark{display:grid;place-items:center;width:30px;height:30px;background:var(--lime);border:2px solid var(--ink);line-height:1}
.brand-mark svg{display:block}
.header-tools{display:inline-flex;align-items:center;gap:12px;flex-shrink:0}
.header-stat{font-size:11px;color:var(--ink-soft);white-space:nowrap;font-variant-numeric:tabular-nums}
@media(max-width:640px){.header-stat-uv{display:none}}
@media(max-width:380px){.header-stat{display:none}}
.back{display:inline-flex;align-items:center;min-height:40px;padding:6px 12px;border:2px solid var(--ink);background:var(--card);box-shadow:3px 3px 0 var(--ink);font-size:13px;font-weight:700;white-space:nowrap;transition:transform .12s ease,box-shadow .12s ease}
.back:hover{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--ink)}
.theme-switch{display:inline-flex;align-items:center;gap:6px}
.swatch{position:relative;width:22px;height:22px;padding:0;border:2px solid var(--ink);border-radius:50%;cursor:pointer;transition:transform .12s ease,box-shadow .12s ease}
.swatch::before{content:"";position:absolute;inset:-11px}
.swatch:hover{transform:scale(1.12)}
.swatch[aria-pressed="true"]{transform:scale(1.1);box-shadow:0 0 0 2px var(--paper),0 0 0 4px var(--ink)}
.swatch-light{background:#f4f1e8}
.swatch-dark{background:#10131a}

/* 按钮：与首页 .btn 同一套硬阴影 */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 20px;border:2px solid var(--ink);background:var(--card);color:var(--ink);font-weight:700;font-size:15px;box-shadow:4px 4px 0 var(--ink);cursor:pointer;transition:transform .12s ease,box-shadow .12s ease}
.btn:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 var(--ink)}
.btn:active{transform:translate(4px,4px);box-shadow:none}
.btn-signal{background:var(--signal);color:var(--on-signal)}
.btn-lime{background:var(--lime);color:#17150f}

/* 通用页头 */
.page{padding:clamp(28px,5vw,52px) 0 56px}
.eyebrow{font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--signal)}
.page-head{padding-bottom:18px;margin-bottom:26px;border-bottom:2px solid var(--ink)}
.page-title{margin-top:8px;font-family:var(--font-display);font-size:clamp(28px,5vw,44px);font-weight:900;line-height:1.15}
.page-sub{margin-top:8px;font-size:14px;color:var(--ink-soft)}

/* 详情页：把「抽到的那张卡」原样搬成独立页 */
.badge{display:inline-block;padding:3px 9px;border:2px solid var(--ink);font-family:var(--font-mono);font-size:12px;font-weight:700;background:var(--accent-bar);color:var(--accent-on)}
.stage{margin-top:18px;padding:clamp(22px,4vw,36px);border:3px solid var(--ink);border-top:10px solid var(--accent-bar);background:var(--card);box-shadow:7px 7px 0 var(--ink)}
.stage h1{margin-top:14px;font-family:var(--font-display);font-size:clamp(30px,5.4vw,52px);font-weight:900;line-height:1.12;letter-spacing:-.01em;overflow-wrap:anywhere}
.domain{margin-top:8px;font-family:var(--font-mono);font-size:13px;color:var(--ink-soft);overflow-wrap:anywhere}
.blurb{margin-top:18px;font-size:17px;line-height:1.75}
.why{margin-top:12px;padding:12px 14px;border-left:4px solid var(--lime);background:var(--paper);font-size:15px;color:var(--ink-soft)}
.meter{margin-top:18px;display:flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:12px;color:var(--ink-soft);font-variant-numeric:tabular-nums}
.meter i{width:20px;height:8px;background:var(--line)}
.meter i.on{background:var(--signal)}
.actions{margin-top:22px;display:flex;flex-wrap:wrap;gap:10px}
.rel{margin-top:44px}
.rel h2{font-family:var(--font-display);font-size:20px;font-weight:900}
.rel ul{margin-top:14px;display:grid;gap:10px}
.rel li{padding:12px 14px;border:2px solid var(--ink);background:var(--card);box-shadow:3px 3px 0 var(--ink)}
.rel li a{font-weight:700}
.rel li a:hover{text-decoration:underline;text-underline-offset:3px}
.rel li span{display:block;margin-top:2px;font-size:13px;color:var(--ink-soft)}

/* 长文页（隐私政策） */
.prose h2{margin:32px 0 10px;font-family:var(--font-display);font-size:22px;font-weight:900}
.prose p,.prose li{font-size:15px;color:var(--ink-soft)}
.prose p+p{margin-top:12px}
.prose ul{margin-top:10px;padding-left:20px;list-style:disc}
.prose li+li{margin-top:6px}
.prose a{color:var(--signal);text-decoration:underline;text-underline-offset:3px}
.prose code{font-family:var(--font-mono);font-size:13px;padding:1px 5px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.prose .stamp{margin-top:28px;font-family:var(--font-mono);font-size:12px;color:var(--ink-soft)}

/* 目录页 */
.hero{padding:clamp(30px,5vw,52px) 0 6px}
.hero h1{margin-top:10px;font-family:var(--font-display);font-size:clamp(32px,5.6vw,56px);font-weight:900;line-height:1.08;letter-spacing:-.01em}
.lead{margin-top:16px;max-width:680px;font-size:16px;color:var(--ink-soft)}
.spoiler{margin-top:18px;max-width:680px;padding:12px 16px;border:2px solid var(--ink);border-left:8px solid var(--signal);background:var(--card);font-size:13.5px}
.filters{margin-top:24px;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.search{flex:1 1 260px;max-width:380px}
.search input{width:100%;min-height:44px;padding:10px 14px;border:2px solid var(--ink);background:var(--card);box-shadow:3px 3px 0 var(--ink);font-size:15px}
.search input::placeholder{color:var(--ink-soft)}
.search input:focus{outline:none;box-shadow:3px 3px 0 var(--electric)}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.chip{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:5px 12px;border:2px solid var(--ink);background:var(--card);font-size:13px;font-weight:600;cursor:pointer}
.chip:hover{background:var(--paper-deep)}
.chip[aria-pressed="true"]{background:var(--ink);color:var(--paper)}
.chip i{width:9px;height:9px;border-radius:50%;flex:none}
.count{font-family:var(--font-mono);font-size:12px;color:var(--ink-soft);font-variant-numeric:tabular-nums}
.hole{margin-top:46px;padding-top:18px;border-top:4px solid var(--accent-bar);scroll-margin-top:76px}
.hole-head{display:flex;align-items:baseline;gap:12px}
.hole-no{font-family:var(--font-mono);font-size:13px;font-weight:700;color:var(--accent-ink);flex:none}
.hole-head h2{font-family:var(--font-display);font-weight:900;font-size:clamp(24px,3.6vw,34px);line-height:1.12}
.hole-desc{margin-top:2px;font-size:14px;color:var(--ink-soft)}
.cat{margin-top:24px}
.cat-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;font-size:15px;font-weight:700}
.cat-head i{width:9px;height:9px;border-radius:50%;flex:none;transform:translateY(-1px)}
.cat-desc{font-size:13px;font-weight:400;color:var(--ink-soft)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:12px}
.card{display:flex;flex-direction:column;padding:14px 16px;border:2px solid var(--ink);background:var(--card);box-shadow:3px 3px 0 var(--ink);transition:transform .14s ease,box-shadow .14s ease}
.card:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 var(--accent-bar)}
.card .name{display:flex;align-items:baseline;gap:6px;font-weight:700;font-size:15px;line-height:1.35}
.card .name:hover{text-decoration:underline;text-underline-offset:3px}
.arrow{font-size:12px;color:var(--ink-soft);flex:none}
.mini-tag{flex:none;font-size:11px;font-weight:700;padding:1px 7px;border:1px solid var(--ink);background:var(--lime);color:#17150f}
.card .blurb{margin-top:6px;flex:1;font-size:13px;line-height:1.55;color:var(--ink-soft)}
.detail{display:inline-block;margin-top:10px;font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--accent-ink)}
.detail:hover{text-decoration:underline;text-underline-offset:3px}
.empty{margin-top:28px;padding:40px 20px;border:2px dashed var(--line);text-align:center;color:var(--ink-soft)}

/* 404：整页一屏放下，页脚贴底不产生滚动 */
body.page-404{min-height:100dvh;display:flex;flex-direction:column}
.page-404 .site-footer{margin-top:0}
.nf{flex:1;display:grid;place-items:center;padding:32px 0}
.nf-box{width:min(560px,100%);padding:clamp(26px,6vw,44px);border:3px solid var(--ink);background:var(--card);box-shadow:8px 8px 0 var(--ink)}
.nf-code{font-family:var(--font-mono);font-size:clamp(56px,14vw,96px);font-weight:900;line-height:1;color:var(--signal);letter-spacing:-.06em}
.nf-tag{display:inline-block;margin:14px 0 10px;padding:3px 10px;background:var(--lime);color:#17150f;border:2px solid var(--ink);font-family:var(--font-mono);font-size:12px;font-weight:700;letter-spacing:.1em}
.nf-box h1{margin:0 0 10px;font-family:var(--font-display);font-size:clamp(24px,5vw,34px);font-weight:900;line-height:1.2}
.nf-box p{margin:0 0 22px;font-size:15px;color:var(--ink-soft)}

/* 页脚：与首页一致 */
.site-footer{margin-top:56px;padding:22px 0 36px;border-top:2px solid var(--ink);font-size:12px;color:var(--ink-soft)}
.footer-inner{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.site-footer a{text-decoration:underline;text-underline-offset:3px}

@media (max-width:640px){
  .wrap,.header-inner{width:min(1120px,100% - 28px)}
  .brand-name{font-size:16px}
  .header-tools{gap:8px}
  .back{padding:6px 9px;font-size:12px}
  .page{padding-top:26px}
  .stage{padding:18px;box-shadow:5px 5px 0 var(--ink)}
  .blurb{font-size:16px}
  .btn{padding:10px 16px;font-size:14px}
  .grid{grid-template-columns:1fr}
  .hole{margin-top:38px}
  .hero{padding-top:26px}
  .filters{gap:8px}
  .search{flex-basis:100%;max-width:none}
}
@media (max-width:345px){.brand-name{display:none}}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .card,.btn,.back,.swatch{transition:none}
  .card:hover{transform:none}
}
`;
