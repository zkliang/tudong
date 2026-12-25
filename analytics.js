/* 访问统计 · 百度统计（只数聚合访问量，不做用户画像、不用于推荐或广告定向）
   已启用：站点 ID 为 https://hole.freenav.net/ 在百度统计后台新建站点时生成。
   上报内容：页面访问量（PV）与「前往站点」点击事件（只记所属洞、手动/自动、外链/内置，不记站点 id）。
   不主动上报任何个人身份信息；网页里的外链均带 noreferrer，跳转时不发送来源页地址。
   把 baiduId 清空即可完全停用，页面不再加载任何第三方脚本、不写统计 Cookie。 */
window.UB_ANALYTICS = window.UB_ANALYTICS || { baiduId: '1ae6acf2fc4c5e43cf74268acd09b80e' };

(function () {
  var cfg = window.UB_ANALYTICS || {};
  var id = String(cfg.baiduId || '').replace(/[^a-f0-9]/gi, '');
  var api = { enabled: false, openSite: function () {} };
  window.UB_STATS = api;

  // 未配置 ID 或非 http(s) 环境（本地 file:// 预览）→ 不加载
  if (!/^[a-f0-9]{16,40}$/i.test(id)) return;
  if (!/^https?:$/.test(location.protocol)) return;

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
