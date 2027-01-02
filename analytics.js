/* 访问统计 · 百度统计 + 页头访问量（只数聚合访问量，不做用户画像、不用于推荐或广告定向）
   已启用：站点 ID 为 https://hole.freenav.net/ 在百度统计后台新建站点时生成。
   百度统计上报：页面访问量（PV）与「前往站点」点击事件（只记所属洞、手动/自动、外链/内置，不记站点 id）。
   页头访问量：读取同源 stats.json（由百度统计开放 API 定期生成），无第三方计数请求。
   不主动上报任何个人身份信息；网页里的外链均带 noreferrer，跳转时不发送来源页地址。
   用户开启「请勿跟踪（DNT）」或「全局隐私控制（GPC）」时不加载任何第三方脚本、不写统计 Cookie。
   说明见 /privacy/；把 baiduId 清空也可完全停用。 */
window.UB_ANALYTICS = window.UB_ANALYTICS || { baiduId: '1ae6acf2fc4c5e43cf74268acd09b80e' };

(function () {
  var cfg = window.UB_ANALYTICS || {};
  var id = String(cfg.baiduId || '').replace(/[^a-f0-9]/gi, '');
  var api = { enabled: false, openSite: function () {} };
  window.UB_STATS = api;

  // 页头访问量：读同源 stats.json（百度统计开放 API 生成），不依赖第三方，DNT/GPC 下也只显示公开数字
  if (/^https?:$/.test(location.protocol)) {
    var scriptEl = document.currentScript || document.querySelector('script[src$="analytics.js"]');
    var base = '';
    if (scriptEl && scriptEl.src) {
      var srcPath = scriptEl.src.replace(/[?#].*$/, '');
      base = srcPath.slice(0, srcPath.lastIndexOf('/') + 1);
    }
    function paintStats(d) {
      if (!d || typeof d.total_pv !== 'number') return;
      var pv = document.getElementById('busuanzi_value_site_pv');
      var today = document.getElementById('stats_today_pv');
      if (pv) pv.textContent = String(d.total_pv);
      if (today && typeof d.today_pv === 'number') today.textContent = String(d.today_pv);
    }
    fetch(base + 'stats.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(paintStats)
      .catch(function () {});
  }

  // 尊重 DNT / GPC：命中即不加载任何第三方脚本、不写统计 Cookie，后续 api 都是空操作
  var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1';
  var gpc = navigator.globalPrivacyControl === true;
  if (dnt || gpc) return;

  // 未配置 ID 或非 http(s) 环境（本地 file:// 预览）→ 不加载
  if (!/^[a-f0-9]{16,40}$/i.test(id)) return;

  var _hmt = window._hmt = window._hmt || [];
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://hm.baidu.com/hm.js?' + id;
  document.head.appendChild(s);
  api.enabled = true;

  // hash 路由切换时补报一次 PV；首屏 PV 由 hm.js 自动上报
  // 归一成干净路径：/#/ 与 / 合并，/#/random?site=xxx 记为 /random（剥掉 query，不送站点 id）
  function cleanPV() {
    var hash = location.hash.replace(/^#/, '');
    var q = hash.indexOf('?');
    if (q >= 0) hash = hash.slice(0, q);
    if (!hash || hash === '/') return location.pathname + location.search;
    return '/' + hash.replace(/^\/+/, '');
  }
  var last = cleanPV();
  window.addEventListener('hashchange', function () {
    var cur = cleanPV();
    if (cur === last) return;
    last = cur;
    _hmt.push(['_trackPageview', cur]);
  });

  // 「前往」点击事件：只上报所属洞与触发方式，不携带站点 id（不形成逐站行为画像）
  api.openSite = function (site, mode) {
    if (!site) return;
    var hole = '';
    try {
      var holes = window.UB_DATA.HOLES;
      for (var i = 0; i < holes.length; i++) {
        if (holes[i].cats.indexOf(site.category) >= 0) { hole = holes[i].key; break; }
      }
    } catch (e) {}
    _hmt.push(['_trackEvent', '前往站点', hole + '·' + (mode === 'auto' ? '自动' : '手动'), site.builtin ? '内置' : '外链']);
  };
})();
