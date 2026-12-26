/* 浅色 / 深色两套主题：只改配色变量，零文案替换、零 DOM 重建、零额外请求。 */
(() => {
  'use strict';

  const THEMES = {
    light: { name: '日间', themeColor: '#f4f1e8' },
    dark: { name: '深色', themeColor: '#10131a' }
  };
  let toastTimer = 0;

  function notify(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 1800);
  }

  function apply(name, silent, persist) {
    const theme = THEMES[name] ? name : 'light';
    // 写在 <html> 上，和静态页 / 首屏内联脚本用同一个属性与同一个存储键，切页不再跳回系统色
    document.documentElement.setAttribute('data-theme', theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = THEMES[theme].themeColor;

    document.querySelectorAll('[data-theme-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeSet === theme));
    });
    // 只有用户亲手切换才写入偏好；首次访问跟随系统配色，不把系统结果钉死
    if (persist) { try { localStorage.setItem('ub:theme', theme); } catch {} }
    if (!silent) notify('已切换到「' + THEMES[theme].name + '」主题');
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-set]');
    if (!btn) return;
    const name = btn.dataset.themeSet;
    apply(name, false, true);
    // 主题只记在本地存储，不写入 URL，避免复制分享链接时把偏好带给别人
  });

  const urlTheme = new URLSearchParams(location.search).get('theme');
  let saved = '';
  try { saved = localStorage.getItem('ub:theme') || ''; } catch {}
  if (!saved) {
    try { saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch { saved = 'light'; }
  }
  apply(urlTheme || saved || 'light', true, false);
})();
