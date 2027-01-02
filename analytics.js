/* 访问统计 · 百度统计 + 页头累计计数器（只数聚合访问量，不做用户画像、不用于推荐或广告定向）
   已启用：站点 ID 为 https://hole.freenav.net/ 在百度统计后台新建站点时生成。
   百度统计上报：页面访问量（PV）与「前往站点」点击事件（只记所属洞、手动/自动、外链/内置，不记站点 id）。
   页头计数器：Vercount（与 FreeNav 主站同款），每次访问实时累加，从首次接入日起算。
   不主动上报任何个人身份信息；网页里的外链均带 noreferrer，跳转时不发送来源页地址。
   用户开启「请勿跟踪（DNT）」或「全局隐私控制（GPC）」时不加载任何第三方脚本、不写统计 Cookie。
   说明见 /privacy/；把 baiduId 清空也可完全停用。 */
window.UB_ANALYTICS = window.UB_ANALYTICS || { baiduId: '1ae6acf2fc4c5e43cf74268acd09b80e' };

(function () {
  var cfg = window.UB_ANALYTICS || {};
  var id = String(cfg.baiduId || '').replace(/[^a-f0-9]/gi, '');
  var api = { enabled: false, openSite: function () {} };
  window.UB_STATS = api;

  // 页头累计计数器：先读本地缓存兜底（同源、无第三方请求），DNT/GPC 下也只显示缓存数字
  function paintCount(data) {
    if (!data) return;
    var pv = document.getElementById('busuanzi_value_site_pv');
    var uv = document.getElementById('busuanzi_value_site_uv');
    if (pv && data.site_pv != null) pv.textContent = String(data.site_pv);
    if (uv && data.site_uv != null) uv.textContent = String(data.site_uv);
    try { localStorage.setItem('visitorCountData', JSON.stringify(data)); } catch (e) {}
  }
  try {
    var cached = JSON.parse(localStorage.getItem('visitorCountData') || 'null');
    if (cached && cached.site_pv != null) paintCount(cached);
  } catch (e) {}

  // 尊重 DNT / GPC：命中即不加载任何第三方脚本、不写统计 Cookie，后续 api 都是空操作
  var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.msDoNotTrack === '1';
  var gpc = navigator.globalPrivacyControl === true;
  if (dnt || gpc) return;

  // 未配置 ID 或非 http(s) 环境（本地 file:// 预览）→ 不加载
  if (!/^[a-f0-9]{16,40}$/i.test(id)) return;
  if (!/^https?:$/.test(location.protocol)) return;

  var _hmt = window._hmt = window._hmt || [];
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://hm.baidu.com/hm.js?' + id;
  document.head.appendChild(s);
  api.enabled = true;

  // 页头累计计数器（与主站同款 Vercount）：脚本自身 POST events.vercount.one/api/v2/log 实时累加并填数
  var cs = document.createElement('script');
  cs.async = true;
  cs.src = 'https://cn.vercount.one/js';
  document.head.appendChild(cs);

  // 脚本 CDN 偶发超时：5 秒后仍未填数则直接请求计数接口补一次
  setTimeout(function () {
    var pvEl = document.getElementById('busuanzi_value_site_pv');
    if (pvEl && /^\d+$/.test(pvEl.textContent || '')) return;
    var isNewUv = document.cookie.indexOf('vercount_uv_') < 0;
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctl && setTimeout(function () { ctl.abort(); }, 6000);
    fetch('https://events.vercount.one/api/v2/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: location.href, isNewUv: isNewUv }),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (timer) clearTimeout(timer);
      if (isNewUv) {
        try { document.cookie = 'vercount_uv_hole_freenav_net=1; path=/; max-age=31536000; samesite=lax'; } catch (e) {}
      }
      paintCount(res && res.data);
    }).catch(function () {});
  }, 5000);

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
