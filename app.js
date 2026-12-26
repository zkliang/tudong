/* 兔洞 · 零依赖交互层
   性能约束：无框架、无全局 MutationObserver、无每秒整树重渲染、
   所有定时器在离开视图时清理、页面隐藏时暂停计时、动态内容全部转义。 */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  // 抽取时优先避开「近期已摇」的站，防止池子变大后连续撞到熟脸；兼容字符串数组
  const idOf = (x) => (typeof x === 'string' ? x : (x && x.id !== undefined ? x.id : x));
  const pick = (arr, excludeId, recentIds = []) => {
    if (arr.length < 2) return arr[0];
    const recent = new Set(recentIds);
    const fresh = arr.filter((s) => idOf(s) !== excludeId && !recent.has(idOf(s)));
    const fallback = arr.filter((s) => idOf(s) !== excludeId);
    const source = fresh.length ? fresh : fallback;
    return source[Math.floor(Math.random() * source.length)];
  };
  const safeUrl = (u) => /^https?:\/\//i.test(String(u).trim());
  const hexLum = (hex) => {
    const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  // 强调色块上的文字：白字 / 墨字取对比度更高的那个，亮珊瑚（#e2483d）这类浅色块也能过 AA
  const onAccent = (hex) => {
    const l = hexLum(hex);
    return 1.05 / (l + 0.05) >= (l + 0.05) / (hexLum('#10131a') + 0.05) ? '#ffffff' : '#10131a';
  };
  const domainOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return 'unknown'; } };

  const { CATEGORIES, SITES, HOLES } = window.UB_DATA;
  // 兼容旧投稿里的 17 分类 key，统一映射到所属兔洞
  const holeByKey = (key) => HOLES.find((h) => h.key === key)
    || (CATEGORIES.some((c) => c.key === key) ? HOLES.find((h) => h.cats.includes(key)) : null)
    || HOLES[0];
  const holeOfSite = (site) => HOLES.find((h) => h.cats.includes(site.category)) || HOLES[0];

  const siteOf = (id) => SITES.find((s) => s.id === id);

  /* ---------- 分层洗牌袋：不是每次独立掷骰子，而是三层「洗牌发牌」 ----------
     1) 兔洞层：6 个洞洗成一副牌逐张抽，抽完再洗 → 任何连续 6 次六个洞各出现一次，相邻两次必不同洞；
     2) 分类层：每个洞内的细分类也洗成一副牌逐张抽 → 同一洞近期两次不会落进同一细分类；
     3) 站点层：每个细分类下的站点各自洗成一副牌，抽一张少一张，发完才重洗 → 一轮内不重复撞站。
     另保留两层冷却：最近 24 次摇过的站不再抽、最近 5 次的同域名站点回避。 */
  const shuffleInPlace = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  // 重洗时避免首张恰好是刚抽过的那张，防止「刚洗完又抽到它」
  const reshuffleAvoid = (arr, avoid) => {
    shuffleInPlace(arr);
    if (arr.length > 1 && arr[0] === avoid) {
      const j = 1 + Math.floor(Math.random() * (arr.length - 1));
      [arr[0], arr[j]] = [arr[j], arr[0]];
    }
    return arr;
  };
  const bag = {
    holes: [], holePos: 0, lastHole: null,
    cats: new Map(), catPos: new Map(), lastCat: new Map(),
    sites: new Map(), lastSite: new Map()
  };
  const activeCatsOfHole = (hole) => hole.cats.filter((c) => SITES.some((s) => s.category === c));

  function nextHole() {
    if (bag.holePos >= bag.holes.length) {
      bag.holes = reshuffleAvoid(HOLES.map((h) => h.key), bag.lastHole);
      bag.holePos = 0;
    }
    const key = bag.holes[bag.holePos++];
    bag.lastHole = key;
    return HOLES.find((h) => h.key === key);
  }

  function nextCategoryOfHole(hole) {
    const cats = activeCatsOfHole(hole);
    let deck = bag.cats.get(hole.key);
    let pos = bag.catPos.get(hole.key) || 0;
    if (!deck || pos >= deck.length) {
      deck = reshuffleAvoid(cats.slice(), bag.lastCat.get(hole.key));
      bag.cats.set(hole.key, deck);
      pos = 0;
    }
    const cat = deck[pos];
    bag.catPos.set(hole.key, pos + 1);
    bag.lastCat.set(hole.key, cat);
    return cat;
  }

  function drawSiteFromCategory(cat, accept, ageOf) {
    let deck = bag.sites.get(cat);
    if (!deck || !deck.length) {
      deck = reshuffleAvoid(SITES.filter((s) => s.category === cat).map((s) => s.id), bag.lastSite.get(cat));
      bag.sites.set(cat, deck);
    }
    let idx = deck.findIndex((id) => accept(id));
    if (idx < 0) {
      // 整副牌都在冷却期里：退而求其次，挑最久没露面的那张，而不是随便拿一张
      let bestAge = -1;
      idx = 0;
      deck.forEach((id, i) => { const age = ageOf ? ageOf(id) : 0; if (age > bestAge) { bestAge = age; idx = i; } });
    }
    const id = deck.splice(idx, 1)[0];
    bag.lastSite.set(cat, id);
    return siteOf(id) || null;
  }

  function drawFromHole(hole, accept, ageOf) {
    return drawSiteFromCategory(nextCategoryOfHole(hole), accept, ageOf);
  }

  // hole 为空走全局：按洗好的洞牌逐张发；指定洞则只从该洞的分类牌里抽
  function drawNextSite(hole, accept, ageOf) {
    if (hole) return drawFromHole(hole, accept, ageOf);
    for (let tries = 0; tries < HOLES.length; tries++) {
      const site = drawFromHole(nextHole(), accept, ageOf);
      if (site) return site;
    }
    return null;
  }

  const KEYS = { fav: 'ub:favorites', sub: 'ub:submissions', hist: 'ub:history', auto: 'ub:auto-jump' };
  const readStore = (key, fallback, type = 'any') => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      if (type === 'array' && !Array.isArray(val)) return fallback;
      return val;
    } catch { return fallback; }
  };
  const writeStore = (key, val, idle = false) => {
    const run = () => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };
    if (idle && 'requestIdleCallback' in window) requestIdleCallback(run, { timeout: 1000 });
    else run();
  };
  const validRef = (x) => x && typeof x === 'object' && typeof x.id === 'string';
  const cleanRecords = (arr, check) => (Array.isArray(arr) ? arr.filter(check) : []);
  const isMacLike = () => /Mac|iPhone|iPad/i.test(
    (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || ''
  );
  const manualCopyHint = () => (isMacLike() ? '请按 ⌘ + C 复制弹窗中的文案' : '请按 Ctrl + C 复制弹窗中的文案');

  const state = {
    fav: cleanRecords(readStore(KEYS.fav, [], 'array'), validRef),
    sub: cleanRecords(readStore(KEYS.sub, [], 'array'), (x) => validRef(x) && typeof x.name === 'string' && typeof x.url === 'string'),
    hist: cleanRecords(readStore(KEYS.hist, [], 'array'), validRef),
    auto: readStore(KEYS.auto, false)
  };
  if (typeof state.auto !== 'boolean') state.auto = false;
  const TITLE = '兔洞 · GO 一下，带你逃出信息茧房';
  const main = $('#main');
  // 预览面板回写可能注入编辑器属性和固定内联字号，保存首屏时先净化，避免污染运行时
  const homeHTML = main.innerHTML
    .replace(/\s+data-page-node-id="[^"]*"/g, '')
    .replace(/\s+data-pnid-children="[^"]*"/g, '')
    .replace(/(<h1[^>]*)\s+style="[^"]*"/g, '$1');
  let cleanupView = null;
  let pageController = null;
  let toastTimer = 0;

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
  }

  function showManualCopy(text) {
    closeBookmarkPop();
    const old = $('#manual-copy-pop');
    if (old) old.remove();
    const isMac = isMacLike();
    const pop = document.createElement('div');
    pop.id = 'manual-copy-pop';
    pop.className = 'bookmark-pop manual-copy-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '手动复制');
    pop.innerHTML = `<p class="bm-title">浏览器限制了自动复制</p>
      <p class="bm-tip">文本已选中，按 <kbd>${isMac ? '⌘ + C' : 'Ctrl + C'}</kbd> 即可复制。</p>
      <textarea class="manual-copy-text" readonly rows="3" aria-label="待复制文本"></textarea>
      <div class="bm-actions"><button type="button" class="btn btn-sm" id="manual-copy-close">关闭</button></div>`;
    const ta = $('textarea', pop);
    ta.value = text;
    const w = Math.min(360, window.innerWidth - 24);
    pop.style.width = w + 'px';
    pop.style.left = Math.max(12, (window.innerWidth - w) / 2) + 'px';
    pop.style.top = Math.max(60, (window.innerHeight - 260) / 2) + 'px';
    document.body.appendChild(pop);
    ta.focus();
    ta.select();
    $('#manual-copy-close', pop).addEventListener('click', () => pop.remove());
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    if (!ok) showManualCopy(text); // 严格沙箱下两条路径都被拒时，给出可选中文本
    return ok;
  }

  function shareSite(site, missing = false) {
    if (missing) { toast('这个角落已经不在了'); return; }
    const base = location.href.split(/[?#]/)[0];
    const text = site
      ? `我在「兔洞」抽到了 ${site.name}——${site.blurb}\n\n点开就是这张卡：${base}s/${encodeURIComponent(site.id)}/`
      : `「GO 一下，带你逃出信息茧房，随机打开一个未知网站。」来「兔洞」，随便掉进一个：${base}`;
    copyText(text).then((ok) => toast(ok ? '分享文案已复制' : manualCopyHint()));
  }

  function openSite(site, mode) {
    if (!site || site.builtin) return; // 内置小玩法不自动打开，只能由用户点「前往」
    if (window.UB_STATS) window.UB_STATS.openSite(site, mode || 'manual');
    // 带 noopener 的 window.open 按规范恒返回 null，不能用返回值判断是否被拦截；
    // 用真实 <a> 点击代替，兼容浏览器弹窗拦截与预览面板沙箱。
    const a = document.createElement('a');
    a.href = site.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function toggleFavorite(id) {
    const idx = state.fav.findIndex((f) => f.id === id);
    if (idx >= 0) { state.fav.splice(idx, 1); toast('已取消收藏'); }
    else { state.fav.unshift({ id, savedAt: Date.now() }); toast('已收进收藏夹'); }
    writeStore(KEYS.fav, state.fav);
    if (pageController && pageController.refreshFavorite) pageController.refreshFavorite();
    else if (location.hash.startsWith('#/favorites')) render(); // 收藏页没有挂 pageController，直接重渲染让卡片与计数同步
  }

  function recordHistory(id) {
    state.hist = [{ id, at: Date.now() }, ...state.hist.filter((h) => h.id !== id)].slice(0, 30);
    writeStore(KEYS.hist, state.hist, true);
  }

  const meterHTML = (lv) => `<span class="useless-meter"><span class="meter-bars" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span>未知度 ${lv}/5</span>`;

  // 收藏时间：当天写「今天收藏」，隔天才显示天数；旧记录缺 savedAt 时不显示 NaN
  function favAgeHTML(savedAt) {
    const t = Number(savedAt);
    if (!t || !Number.isFinite(t)) return '';
    const days = Math.floor((Date.now() - t) / 86400000);
    return `<span class="mono text-soft" style="font-size:11px">${days >= 1 ? `收藏于 ${days} 天前` : '今天收藏'}</span>`;
  }

  function siteCardHTML(site, savedAt) {
    const hole = holeOfSite(site);
    const faved = state.fav.some((f) => f.id === site.id); // 旧收藏记录可能缺 savedAt，按钮状态以收藏列表为准
    return `<article class="site-card">
      <div class="site-card-head">
        <span class="blind-badge" style="background:${hole.accent};color:${onAccent(hole.accent)}">${esc(hole.label)}</span>
        ${savedAt ? favAgeHTML(savedAt) : ''}
      </div>
      <h3>${esc(site.name)}</h3>
      <p>${esc(site.blurb)}</p>
      ${meterHTML(site.uselessLevel)}
      <div class="site-card-actions">
        <a class="btn btn-lime btn-sm" href="${site.builtin ? '#/mini/' + esc(site.builtin) : esc(site.url)}" target="${site.builtin ? '_self' : '_blank'}" rel="noopener noreferrer" data-action="open-site" data-id="${esc(site.id)}">前往</a>
        <button type="button" class="btn btn-sm" data-action="share-site" data-id="${esc(site.id)}">分享</button>
        <button type="button" class="btn btn-sm" data-action="favorite" data-id="${esc(site.id)}">${faved ? '取消收藏' : '收藏'}</button>
      </div>
    </article>`;
  }

  /* ---------- 视图：往下掉 ---------- */
  function renderRandom(params) {
    // 分享直达：#/random?site=<id> 直接渲染那张卡，不抽卡、不计时、不写抽卡历史
    const sharedSite = SITES.find((s) => s.id === params.get('site')) || null;
    let isShared = !!sharedSite;
    // 兼容旧 ?cat= 链接，统一映射到所属兔洞；前台只认 6 个洞
    const legacyCat = CATEGORIES.find((c) => c.key === params.get('cat'));
    const hole = HOLES.find((h) => h.key === params.get('hole'))
      || (legacyCat ? HOLES.find((h) => h.cats.includes(legacyCat.key)) : null)
      || (sharedSite ? HOLES.find((h) => h.cats.includes(sharedSite.category)) : null)
      || null;
    const pool = hole ? SITES.filter((s) => hole.cats.includes(s.category)) : SITES;
    // 冷却窗口：最近 24 次摇过的站（随池子缩小）+ 最近 5 次的同域站点
    const acceptFor = () => {
      const cooldown = new Set(state.hist.slice(0, Math.min(24, Math.floor(pool.length / 3))).map((h) => h.id));
      if (current) cooldown.add(current.id);
      const doms = new Set(state.hist.slice(0, 5).map((h) => siteOf(h.id)).filter(Boolean)
        .map((s) => (s.url ? domainOf(s.url) : '')).filter(Boolean));
      return (id) => {
        if (cooldown.has(id)) return false;
        const s = siteOf(id);
        return !(s && s.url && doms.has(domainOf(s.url)));
      };
    };
    // 冷却期里也全被挡住时的兜底排序：在历史里越靠后 = 越久没露面
    const ageOf = (id) => {
      if (current && id === current.id) return -1;
      const idx = state.hist.findIndex((h) => h.id === id);
      return idx < 0 ? 1e6 : idx;
    };
    let current = null;
    let phase = 'spinning';
    let countdown = 5;
    let autoFired = false;
    // 直达卡强制不自动前往，避免分享者开着自动跳转把对方一打开就带走
    let auto = sharedSite ? false : state.auto;
    let spinTimer = 0;
    let tickTimer = 0;
    let disposed = false;

    const pills = `<div class="pill-row" role="group" aria-label="选一个兔洞">
      ${HOLES.map((h) => `<button type="button" class="pill" data-hole="${h.key}" aria-pressed="${hole && hole.key === h.key}">${esc(h.label)}</button>`).join('')}
    </div>`;
    const html = `<div class="page page-narrow page-blind">
      <div class="page-head">
        <p class="eyebrow">RABBIT HOLE · ${hole ? esc(hole.label) : '落地之前，谁也不知道'}</p>
        <h1 class="page-title">往下掉</h1>
        <p class="page-sub">没有排序，没有热度，落到哪算哪。</p>
      </div>
      ${pills}
      <div class="blind-stage" id="blind-stage"></div>
    </div>`;

    const mount = (root) => {
      const stage = $('#blind-stage', root);
      // 洞口胶囊在手机上横向溢出时，右侧渐隐提示「还能往右滑」；滑到底即恢复
      const pillRow = $('.pill-row', root);
      const syncMask = () => {
        if (!pillRow) return;
        pillRow.classList.toggle('is-scrollable', pillRow.scrollWidth - pillRow.clientWidth - pillRow.scrollLeft > 2);
      };
      if (pillRow) {
        pillRow.addEventListener('scroll', syncMask, { passive: true });
        window.addEventListener('resize', syncMask);
        syncMask();
      }
      const isFav = () => !!current && state.fav.some((f) => f.id === current.id);
      const stopTick = () => { clearTimeout(tickTimer); tickTimer = 0; };
      const firedHint = '已在新标签打开 · 没反应就点「前往」，或允许本站弹窗';
      const builtinHint = '内置小玩法不自动打开';
      // 内置小页是本站内容，不参与自动前往：避免非手势打开新标签被拦截，也避免把结果页顶掉
      const autoText = () => !auto ? '只抽不跳'
        : autoFired ? firedHint
        : (current && current.builtin ? builtinHint : `${Math.max(0, countdown)} 秒后自动打开`);
      const startTick = () => {
        stopTick();
        if (!current || current.builtin) return;
        const tick = () => {
          if (disposed || !auto || phase !== 'revealed' || autoFired) return;
          if (document.hidden) { tickTimer = setTimeout(tick, 300); return; }
          countdown -= 1;
          const el = $('#blind-countdown', root);
          const fill = $('#auto-jump-fill', root);
          if (countdown > 0) {
            if (el) el.textContent = `${countdown} 秒后自动打开`;
            if (fill) fill.style.transform = `scaleX(${countdown / 5})`;
            tickTimer = setTimeout(tick, 1000);
            return;
          }
          // 归零：只触发一次，并把文案从「0 秒后」改成结果提示，避免卡死在倒计时
          countdown = 0;
          autoFired = true;
          if (el) el.textContent = firedHint;
          if (fill) fill.style.transform = 'scaleX(0)';
          openSite(current, 'auto'); // 只有外链会走到这里
        };
        tickTimer = setTimeout(tick, 1000);
      };
      const renderStage = () => {
        if (phase === 'spinning') {
          stage.innerHTML = `<div class="blind-box is-shaking" aria-hidden="true">↓</div>
            <p class="blind-status" aria-live="polite">正在往下掉…</p>`;
          return;
        }
        const c = holeOfSite(current);
        const isBuiltin = !!current.builtin;
        stage.innerHTML = `<div class="blind-card">
          ${isShared ? '<p class="blind-share-hint">有人把这张卡发给了你</p>' : ''}
          <div role="status" aria-live="polite" aria-atomic="true">
            <span class="blind-badge" style="background:${c.accent};color:${onAccent(c.accent)}">${esc(c.label)}</span>
            <h2>${esc(current.name)}</h2>
            <p class="blind-domain">${esc(isBuiltin ? '兔洞内置小玩法' : domainOf(current.url))}</p>
            <p class="blind-blurb">${esc(current.blurb)}</p>
            <p class="blind-why">${esc(current.why)}</p>
            ${meterHTML(current.uselessLevel)}
          </div>
          <div class="auto-jump ${auto ? '' : 'is-off'}" id="auto-jump-bar">
            <div class="auto-jump-head">
              <span class="auto-jump-tag">⚡ 自动前往</span>
              <span class="auto-jump-count" id="blind-countdown">${autoText()}</span>
            </div>
            <div class="auto-jump-track" aria-hidden="true"><i class="auto-jump-fill" id="auto-jump-fill" style="transform:scaleX(${auto && !isBuiltin ? countdown / 5 : 0})"></i></div>
            <label class="auto-jump-switch">
              <input type="checkbox" id="auto-jump" ${auto ? 'checked' : ''}>
              <span class="switch-track" aria-hidden="true"></span>
              <span class="switch-copy">${auto ? '已开启：外链倒计时结束自动打开' : '已关闭：点「前往」才打开'}</span>
            </label>
          </div>
          <div class="blind-actions">
            <a class="btn btn-signal" href="${current.builtin ? '#/mini/' + esc(current.builtin) : esc(current.url)}" target="${current.builtin ? '_self' : '_blank'}" rel="noopener noreferrer" data-action="open-site" data-id="${esc(current.id)}">前往 →</a>
            <button type="button" class="btn btn-lime" data-action="reroll">再来一次</button>
            <button type="button" class="btn" data-action="favorite" data-id="${esc(current.id)}" id="fav-btn">${isFav() ? '★ 已收藏' : '☆ 收藏此站'}</button>
            <button type="button" class="btn" data-action="share-site" data-id="${esc(current.id)}">分享</button>
          </div>
          <p class="blind-disclaimer">${isBuiltin ? '兔洞自带小玩法，不离开本站' : '第三方网站，内容由对方运营'} · <a href="#/disclaimer">外链声明</a></p>
        </div>`;
      };
      const scheduleSpin = (delay) => {
        clearTimeout(spinTimer);
        stopTick();
        phase = 'spinning';
        renderStage();
        spinTimer = setTimeout(() => {
          if (disposed) return;
          isShared = false;
          current = drawNextSite(hole, acceptFor(), ageOf) || SITES[0];
          phase = 'revealed';
          countdown = 5;
          autoFired = false;
          renderStage();
          recordHistory(current.id);
          startTick();
        }, delay);
      };

      pageController = {
        reroll: () => scheduleSpin(700),
        refreshFavorite: () => { const b = $('#fav-btn', root); if (b) b.textContent = isFav() ? '★ 已收藏' : '☆ 收藏此站'; },
        // 手动点「前往」后停掉这张卡的自动倒计时，避免回到结果页又被自动带走
        cancelAuto: () => {
          if (!auto || autoFired || phase !== 'revealed') return;
          autoFired = true;
          stopTick();
          const el = $('#blind-countdown', root);
          if (el) el.textContent = firedHint;
          const fill = $('#auto-jump-fill', root);
          if (fill) fill.style.transform = 'scaleX(0)';
        },
        setAuto: (v) => {
          auto = v;
          state.auto = v;
          writeStore(KEYS.auto, v);
          // 已经自动跳过一次后再打开开关：重新给 5 秒，而不是立刻又跳一次
          if (v && autoFired) { countdown = 5; autoFired = false; }
          const bar = $('#auto-jump-bar', root);
          if (bar) bar.classList.toggle('is-off', !v);
          const el = $('#blind-countdown', root);
          if (el) el.textContent = autoText();
          const copy = $('.switch-copy', root);
          if (copy) copy.textContent = auto
            ? '已开启：外链倒计时结束自动打开'
            : '已关闭：点「前往」才打开';
          const fill = $('#auto-jump-fill', root);
          if (fill) fill.style.transform = `scaleX(${auto && !autoFired && current && !current.builtin ? Math.max(0, countdown) / 5 : 0})`;
          if (auto && phase === 'revealed' && !autoFired) startTick(); else stopTick();
        }
      };
      if (sharedSite) {
        current = sharedSite;
        phase = 'revealed';
        renderStage();
      } else {
        scheduleSpin(900);
      }
      return () => {
        disposed = true;
        clearTimeout(spinTimer);
        stopTick();
        if (pillRow) window.removeEventListener('resize', syncMask);
        pageController = null;
      };
    };
    return { html, title: '往下掉 · 兔洞', mount };
  }

  /* ---------- 视图：收藏夹 ---------- */
  function renderFavorites() {
    const items = state.fav.map((f) => ({ site: siteOf(f.id), savedAt: f.savedAt })).filter((x) => x.site);
    const html = `<div class="page">
      <div class="page-head">
        <p class="eyebrow">MY STASH · 我的收藏</p>
        <h1 class="page-title">私藏的未知角落</h1>
        <p class="page-sub">共 ${items.length} 个 · 只保存在你自己的浏览器里。</p>
      </div>
      ${items.length
        ? `<div class="site-grid">${items.map((x) => siteCardHTML(x.site, x.savedAt)).join('')}</div>`
        : `<div class="empty-box"><p>收藏夹比脸还干净</p><p>抽到喜欢的站，点「收藏此站」就会出现在这里。</p><a class="btn btn-signal" href="#/random">GO</a></div>`}
    </div>`;
    return { html, title: '我的收藏 · 兔洞' };
  }

  /* ---------- 视图：投稿 ---------- */
  // 纯静态站没有后端：投稿生成一段文本，由用户自己复制或通过邮件客户端发出；草稿只留本机
  function submitText(s) {
    const hole = holeByKey(s.category);
    return [
      '【兔洞投稿】',
      `网站名称：${s.name}`,
      `网址：${s.url}`,
      `扔进：${hole.label}`,
      `未知度：${Number(s.uselessLevel) || 4}/5`,
      `一句话介绍：${s.blurb}`,
      s.reason ? `推荐理由：${s.reason}` : ''
    ].filter(Boolean).join('\n');
  }
  const submitMailto = (s) => 'mailto:zkl3@msn.com?subject='
    + encodeURIComponent('兔洞投稿 · ' + s.name)
    + '&body=' + encodeURIComponent(submitText(s));

  function renderSubmit() {
    const mine = state.sub.slice(0, 8);
    const html = `<div class="page">
      <div class="page-head">
        <p class="eyebrow">SUBMIT · 投稿箱</p>
        <h1 class="page-title">把你撞见的好去处扔进来</h1>
        <p class="page-sub">只收能让人愣一下的站点。填完点「生成投稿」，再复制文本发到 zkl3@msn.com。</p>
      </div>
      <form id="submit-form" class="form-grid" novalidate>
        <label class="field"><span class="field-label">网站名称 *</span>
          <input class="input" name="name" maxlength="40" required placeholder="比如：凌晨三点便利店"></label>
        <label class="field"><span class="field-label">网址 *</span>
          <input class="input" name="url" type="url" required placeholder="https://example.com"></label>
        <div class="field-row">
          <label class="field"><span class="field-label">扔进哪个洞 *</span>
            <select class="select" name="category">${HOLES.map((h) => `<option value="${h.key}">${esc(h.label)}</option>`).join('')}</select></label>
          <label class="field"><span class="field-label">未知度 *</span>
            <select class="select" name="uselessLevel"><option value="5">5 · 从没听说过</option><option value="4">4 · 相当冷门</option><option value="3">3 · 略有耳闻</option></select></label>
        </div>
        <label class="field"><span class="field-label">一句话介绍 *</span>
          <textarea class="textarea" name="blurb" maxlength="80" required placeholder="一两句说清楚：它是什么、点开能看到什么"></textarea></label>
        <label class="field"><span class="field-label">推荐理由 *</span>
          <textarea class="textarea" name="reason" maxlength="200" required placeholder="你第一次打开它时是什么感受？"></textarea></label>
        <div class="field"><a class="btn btn-lime coffee-cta" href="coffee-qr.jpg" target="_blank" rel="noopener noreferrer">请站长喝咖啡</a></div>
        <p class="form-error" id="form-error" role="alert"></p>
        <div class="form-foot"><button class="btn btn-signal" type="submit">生成投稿</button><span class="text-soft" style="font-size:12px">不会自动上传，草稿只存在本机</span></div>
      </form>
      <aside class="aside-note"><h2>投稿须知</h2><ul><li>· 只收真实可打开、内容对得上介绍的站点</li><li>· 不收违法违规、纯带货、核心内容要登录付费的</li><li>· 越陌生越好：个人主页、冷门档案、奇怪小工具都欢迎</li></ul></aside>
      <h2 class="sub-head">我的投稿草稿（${mine.length} 条）</h2>
      ${mine.length ? `<div class="site-grid">${mine.map((s) => {
        const hole = holeByKey(s.category);
        return `<article class="site-card">
        <div class="site-card-head"><span class="blind-badge" style="background:${hole.accent};color:${onAccent(hole.accent)}">${esc(hole.label)}</span><span class="mono text-soft" style="font-size:11px">草稿 · 未发送</span></div>
        <h3>${esc(s.name)}</h3><p>${esc(s.blurb)}</p>
        <div class="site-card-actions">
          <button type="button" class="btn btn-lime btn-sm" data-action="copy-sub" data-id="${esc(s.id)}">复制投稿内容</button>
          <a class="btn btn-sm" href="${esc(submitMailto(s))}">用邮件发送</a>
          <button type="button" class="btn btn-sm" data-action="remove-sub" data-id="${esc(s.id)}">删除草稿</button>
        </div>
      </article>`;
      }).join('')}</div>` : `<div class="empty-box"><p>还没有投稿草稿。</p></div>`}
    </div>`;
    return { html, title: '我要投稿 · 兔洞' };
  }

  /* ---------- 视图：关于 ---------- */
  function renderAbout() {
    return {
      html: `<div class="page prose">
        <div class="page-head"><p class="eyebrow">MANIFESTO / 宣言</p><h1 class="page-title">这里不替你<br>决定下一站。</h1></div>
        <p>兔洞来自一个挺久的念头：打开任何一个 App，看到的都是被计算过的世界。算法比你更懂你的弱点，于是好奇心被投喂取代，偶遇被推荐消灭，兴趣慢慢缩成了自己熟悉的那一小块。</p>
        <p>我们想做一台「反推荐机器」：不预先告诉你里面有什么，只把洞口摆在这儿。点一下 GO，真掉下去了，却可能让你愣一下。</p>
        <h2>我们怎么运作</h2>
        <ul><li>不用登录，不问你兴趣，也没有「你可能感兴趣」；下一个看到什么，只由洗牌决定。</li><li>收藏和投稿草稿只存在你自己的浏览器里，不上传服务器；换设备或清缓存会丢。</li><li>打开很快：没有外部字体，也不加载外链图片。</li></ul>
        <p>没有信息流，也不卖你的数据；访问统计只用来看整体访问量和点击，不参与推荐，记什么、怎么关掉都写在<a href="./privacy/">隐私说明</a>里。</p>
        <h2>外链说明</h2>
        <p>兔洞只做索引和跳转，不生产、不托管外面的页面。外链由对方独立运营，内置小玩法留在本站——详见<a href="#/disclaimer">外链声明</a>。</p>
        <p>兔洞是 FreeNav 的一个小实验。<a href="https://freenav.net/" target="_blank" rel="noopener noreferrer">去主站逛逛 ↗</a></p>
        <p style="margin-top:28px"><a class="btn btn-signal" href="#/random">GO →</a></p>
      </div>`,
      title: '关于与宣言 · 兔洞'
    };
  }

  /* ---------- 视图：外链声明 ---------- */
  function renderDisclaimer() {
    return {
      html: `<div class="page prose">
        <div class="page-head"><p class="eyebrow">EXTERNAL LINKS / 外链声明</p><h1 class="page-title">外面的页面，<br>不归我们管。</h1></div>
        <p>兔洞是一个只做索引与跳转的静态页面：不生产、不抓取、不缓存、不托管第三方网站的内容。这里的每一句介绍，只说明我们当时为什么觉得它值得一看。</p>
        <h2>外链由第三方独立运营</h2>
        <ul>
          <li>点下外链的「前往」或被自动跳转后，你就离开了本站，需要遵守目标网站的用户协议与隐私政策；内置小页留在本站，不会自动打开。</li>
          <li>目标网站的内容是否准确、能否打开、是否安全、是否收费，都由该站运营者负责，不代表本站认可或担保。</li>
          <li>遇到要求付费、下载安装、授权登录或填写个人信息的页面，请自行判断风险。</li>
          <li>跳转不携带你的收藏、投稿或身份信息，也不发送来源页地址（链接均带 noreferrer）。</li>
        </ul>
        <p style="margin-top:14px">内置小页（发呆房间、抽签之类）是兔洞自己的玩梗内容，仅供消遣，不构成任何建议。</p>
        <h2>发现外链有问题</h2>
        <p>如果某个外链失效，或者你认为它违规、侵权、不适合出现在这里，请发邮件到 <a href="mailto:zkl3@msn.com?subject=%E5%85%94%E6%B4%9E%20%C2%B7%20%E5%A4%96%E9%93%BE%E5%8F%8D%E9%A6%88">zkl3@msn.com</a>（标题注明「兔洞 · 外链反馈」），附上链接与原因。我们会核实处理，必要时直接下架。</p>
        <h2>本站自己的数据</h2>
        <ul>
          <li>收藏和投稿草稿只存在你自己的浏览器里，不会上传；换设备或清缓存会丢。</li>
          <li>本站用百度统计看整体访问量和点击，不用来决定你看到什么，也不做用户画像或广告定向。它会写入 Cookie；在浏览器里清除或屏蔽、或开启「请勿跟踪」，都不影响抽卡、收藏与投稿。细节见<a href="./privacy/">隐私说明</a>。</li>
          <li>如有广告或联盟推广，会明确标注「广告 / 赞助」，只放在固定角落，不混入随机抽取结果。</li>
        </ul>
        <p class="text-soft" style="font-size:13px">最后更新：2026-12-26</p>
        <p style="margin-top:28px"><a class="btn btn-signal" href="#/random">GO →</a></p>
      </div>`,
      title: '外链声明 · 兔洞'
    };
  }

  /* ---------- 视图：内置无用小页 ---------- */
  const MINI = {
    'zai-zai': {
      title: '在在 · 兔洞',
      render: () => ({
        html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">THEN · NOW / 发呆房间</p>
          <div class="mini-card"><p class="mini-quote" id="zai-copy">你来了，那就坐会儿吧。</p>
          <p class="mini-meta">已发呆 <span id="zai-sec">0</span>s · 无产出率 100%</p></div>
          <div class="mini-actions"><button type="button" class="btn btn-lime" data-action="zai-reset">重新开始发呆</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
        mount: (root) => {
          const lines = ['你来了，那就坐会儿吧。', '这里没有别的东西了。真的。', '要不要喝口水？哦，也做不到。', '你已经看了 X 秒，这很有用吗？没有。但你放松了。'];
          let sec = 0, id = 0, disposed = false;
          const copyEl = $('#zai-copy', root), secEl = $('#zai-sec', root);
          const paint = () => {
            const text = lines[Math.min(Math.floor(sec / 15), lines.length - 1)];
            copyEl.textContent = text.replace('X', String(sec));
            secEl.textContent = String(sec);
          };
          const schedule = () => {
            clearTimeout(id);
            if (disposed || document.hidden) return;
            id = setTimeout(() => { sec += 1; paint(); schedule(); }, 1000);
          };
          const onVis = () => schedule();
          document.addEventListener('visibilitychange', onVis);
          schedule();
          pageController = { 'zai-reset': () => { sec = 0; paint(); } };
          return () => { disposed = true; clearTimeout(id); document.removeEventListener('visibilitychange', onVis); pageController = null; };
        }
      })
    },
    'then-now': {
      title: '当年今天 · 兔洞',
      render: () => {
        const items = [
          { year: '2016', event: '某款手游上线，全宿舍熄灯后集体开黑。' },
          { year: '2013', event: '第一条「且行且珍惜」刷屏，人人都在转发。' },
          { year: '2010', event: '偷菜游戏让无数定好凌晨三点闹钟的人爬起来收菜。' },
          { year: '2008', event: '山寨机称霸街头，八喇叭手电筒是身份象征。' },
          { year: '2005', event: '博客时代，非主流签名和火星文是青春标配。' }
        ];
        let i = 0;
        return {
          html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">THEN · NOW / 当年今天</p>
            <div class="mini-card"><div class="mini-year" id="mini-year">${items[0].year}</div><p class="mini-quote" style="font-size:20px;margin-top:16px" id="mini-event">${esc(items[0].event)}</p></div>
            <div class="mini-actions"><button type="button" class="btn btn-lime" data-action="mini-next">换一年</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
          mount: (root) => {
            pageController = { 'mini-next': () => { i = (i + 1) % items.length; $('#mini-year', root).textContent = items[i].year; $('#mini-event', root).textContent = items[i].event; } };
            return () => { pageController = null; };
          }
        };
      }
    },
    'tech-stories': {
      title: '科技往事 · 兔洞',
      render: () => ({
        html: `<div class="page page-narrow"><div class="page-head"><p class="eyebrow">TECH ARCHIVE / 科技往事</p><h1 class="page-title">十年前的头条，今天的考古现场</h1></div>
          <ul class="steps">${[
            ['2016-03-15', 'AlphaGo 战胜李世石，人类棋手的时代结束了？'],
            ['2014-09-19', '某手机品牌发布大屏新机，果粉安卓粉吵上热搜'],
            ['2012-06-28', 'Windows 8 发布，所有人都在找开始菜单去哪了'],
            ['2010-01-27', '平板电脑横空出世，媒体称它将取代纸质书'],
            ['2008-09-09', '应用商店开张，第一批开发者在里面卖解压玩具']
          ].map(([d, t]) => `<li class="step"><span class="mono text-soft" style="font-size:12px;flex-shrink:0">${d}</span><p>${esc(t)}</p></li>`).join('')}</ul>
          <p class="text-soft" style="margin-top:20px;font-size:13px">* 所有「颠覆」最后都变成了日常。</p>
          <p style="margin-top:24px"><a class="btn" href="#/random">回兔洞</a></p></div>`
      })
    },
    'wiki-random': {
      title: '百科摘要 · 兔洞',
      render: () => {
        const items = [
          { word: '猫科动物九种坐姿', cat: '生物学', body: '家猫常见的休息姿势有九种，其中「农民揣」出现得最多，既能放松，也方便保暖。' },
          { word: '已读不回现象', cat: '社会学', body: '指接收方阅读消息后不予回复的社交行为。学界对其动机存在「权力展示说」与「注意力耗尽说」两种主流解释。' },
          { word: '周一综合症的民间起源', cat: '民俗学', body: '一种周期性情绪低落现象，多发于周日夜间。症状包括对闹钟的强烈敌意与对被窝的过度依恋。' },
          { word: '奶茶的第三种糖度', cat: '食品科学', body: '介于七分甜与五分甜之间的微妙档位，点单时极易引发店员困惑，被称为「最难定义的甜度」。' }
        ];
        let cur = pick(items);
        return {
          html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">RANDOM ENTRY / 百科摘要</p>
            <div class="mini-card"><span class="mini-cat" id="wk-cat">${esc(cur.cat)}</span>
            <h1 class="mini-word" id="wk-word" style="margin-top:14px">${esc(cur.word)}</h1>
            <p id="wk-body" style="margin-top:12px;color:var(--ink-soft);font-size:15px">${esc(cur.body)}</p></div>
            <div class="mini-actions"><button type="button" class="btn btn-electric" data-action="mini-next">再随机一条</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
          mount: (root) => {
            pageController = { 'mini-next': () => { cur = pick(items, cur); $('#wk-cat', root).textContent = cur.cat; $('#wk-word', root).textContent = cur.word; $('#wk-body', root).textContent = cur.body; } };
            return () => { pageController = null; };
          }
        };
      }
    },
    'resume-shop': {
      title: '简历店 · 兔洞',
      render: () => {
        const skills = [
          '精通已读不回（三分钟级响应延迟控制）',
          '擅长在会议中说出「我补充一句」然后不说',
          '熟练操作 Ctrl+Z 进行人生复盘',
          '拥有八年「稍后处理」待办管理经验'
        ];
        let cur = skills[0];
        return {
          html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">ABSURD RESUME / 简历店</p>
            <div class="mini-card"><span class="mini-cat">今日特价技能</span>
            <h1 class="mini-word" id="rs-text" style="margin-top:14px;font-size:24px">${esc(cur)}</h1>
            <p class="mini-meta">标价：0 元 · 不包邮 · 不接受还价</p></div>
            <div class="mini-actions"><button type="button" class="btn btn-lime" data-action="mini-next">换一项技能</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
          mount: (root) => {
            pageController = { 'mini-next': () => { cur = pick(skills, cur); $('#rs-text', root).textContent = cur; } };
            return () => { pageController = null; };
          }
        };
      }
    },
    'square-noise': {
      title: '方块位 · 兔洞',
      render: () => ({
        html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">ONE SQUARE / 方块位</p>
          <div class="mini-card" style="text-align:center"><p>一个只能放一个方块的储物柜。</p>
          <div class="mini-tile" id="sq-tile" aria-hidden="true" hidden>■</div>
          <p class="mini-meta" id="sq-status">当前空置</p></div>
          <div class="mini-actions"><button type="button" class="btn btn-signal" data-action="square-toggle" id="sq-btn">放入方块</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
        mount: (root) => {
          let full = false;
          pageController = { 'square-toggle': () => {
            full = !full;
            $('#sq-tile', root).hidden = !full;
            $('#sq-status', root).textContent = full ? '已放满 · 等别人来取' : '当前空置';
            $('#sq-btn', root).textContent = full ? '取出方块' : '放入方块';
          } };
          return () => { pageController = null; };
        }
      })
    },
    'wuyong-qian': {
      title: '无用签 · 兔洞',
      render: () => {
        const acts = [
          '给路由器颁一枚奖章', '认真夸一遍空气', '跟冰箱商量明天的安排', '对影子说声辛苦了',
          '给沙发缝记一笔账', '向昨天的自己发一条已读不回', '替不存在的猫点个收藏',
          '把左手正式任命为今日顾问', '给窗外那棵树解释一下 KPI', '向手机壳道歉并保持诚恳'
        ];
        const ends = ['然后什么也不做', '无需向任何人汇报', '做完请立刻忘记', '记得别真的去做', '有效期三秒', '不允许发朋友圈'];
        const ranks = ['上上签', '上签', '中签', '下签', '无签'];
        const yis = ['发呆', '放空', '摸鱼', '看窗外', '捏空气'];
        const jis = ['产生意义', '写周报', '设闹钟', '复盘人生', '立刻行动'];
        const make = (prev) => {
          let act;
          do { act = pick(acts); } while (act === prev);
          return { act, rank: pick(ranks), no: String(Math.floor(Math.random() * 9000) + 1000), yi: pick(yis), ji: pick(jis) };
        };
        let cur = make(null);
        const htmlOf = (c) => `<span class="mini-cat">${c.rank} · 第 ${c.no} 号</span>
          <h1 class="mini-word" style="margin-top:14px;font-size:24px">${esc('「' + c.act + '，' + pick(ends) + '。」')}</h1>
          <p class="mini-meta">宜：${esc(c.yi)} · 忌：${esc(c.ji)}</p>`;
        return {
          html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">ABSURD FORTUNE / 无用签</p>
            <div class="mini-card" id="wq-card">${htmlOf(cur)}</div>
            <div class="mini-actions"><button type="button" class="btn btn-lime" data-action="mini-next">再抽一签</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
          mount: (root) => {
            pageController = { 'mini-next': () => { cur = make(cur.act); $('#wq-card', root).innerHTML = htmlOf(cur); } };
            return () => { pageController = null; };
          }
        };
      }
    },
    'hushuo-news': {
      title: '胡说日报 · 兔洞',
      render: () => {
        const times = ['今日凌晨', '昨天下午', '本周三', '恰逢周末', '就在刚刚', '一个平平无奇的上午'];
        const places = ['某小区楼下', '城南菜市场', '一间没开门的便利店', '三号线末班车上', '某写字楼十八层', '一处未知经纬度'];
        const actors = ['一位不愿透露姓名的猫', '三位穿拖鞋的退休哲学家', '一名刚下班的路由器', '某个决定辞职的影子', '一只考过研的鸽子', '本地最后一位还会用传真机的人'];
        const events = [
          '用两枚硬币换走了一整条街的周三', '坚持给空气读了四小时周报', '把全城红绿灯统一调成静音',
          '宣布即日起本周改为星期八', '成功让一台洗衣机当选居委会主任', '连续七天假装自己是一把椅子'
        ];
        const experts = [
          '相关专家表示，此事尚无意义，但场面确实很整齐。',
          '知情人士称，大家早有预感，只是没人愿意先说。',
          '管理部门回应：正在研究要不要当作没发生。',
          '评论区第一条：我早说过了，没人信。'
        ];
        const make = (prevEvent) => {
          let ev;
          do { ev = pick(events); } while (ev === prevEvent);
          return { t: pick(times), p: pick(places), a: pick(actors), ev, ex: pick(experts), no: Math.floor(Math.random() * 9000) + 1000 };
        };
        let cur = make(null);
        const htmlOf = (c) => `<span class="mini-cat">第 ${c.no} 期 · 本版全部为虚构</span>
          <h1 class="mini-word" style="margin-top:14px;font-size:22px">${esc('【今日头条】' + c.t + '，' + c.p + '，' + c.a + '，' + c.ev + '。')}</h1>
          <p class="mini-meta">${esc(c.ex)}</p>`;
        return {
          html: `<div class="mini-stage"><p class="eyebrow" style="margin-bottom:20px">ABSURD DAILY / 胡说日报</p>
            <div class="mini-card" id="hn-card">${htmlOf(cur)}</div>
            <div class="mini-actions"><button type="button" class="btn btn-lime" data-action="mini-next">再来一版</button><a class="btn" href="#/random">回兔洞</a></div></div>`,
          mount: (root) => {
            pageController = { 'mini-next': () => { cur = make(cur.ev); $('#hn-card', root).innerHTML = htmlOf(cur); } };
            return () => { pageController = null; };
          }
        };
      }
    }
  };

  /* ---------- 路由与事件 ---------- */
  function parseHash() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const q = raw.indexOf('?');
    return {
      path: q < 0 ? raw : raw.slice(0, q),
      params: new URLSearchParams(q < 0 ? '' : raw.slice(q + 1))
    };
  }

  function updateNav(path) {
    const key = path.startsWith('/random') ? 'random'
      : path.startsWith('/favorites') ? 'favorites'
      : path.startsWith('/submit') ? 'submit'
      : path.startsWith('/about') ? 'about' : '';
    document.querySelectorAll('[data-nav]').forEach((a) => {
      if (a.dataset.nav === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------- 首页跑马灯：把全部站点名打乱后无限循环 ----------
     不报数量、也不给入口，只是让人看见「还有这么多没听过的东西」；想去就按 GO。
     整条内容复制成「两半」，每半至少铺满一个视口，位移 -50% 时首尾正好接上；
     速度固定约 55px/s，和屏幕宽度无关；鼠标悬停暂停，方便看清滑过的那一个。 */
  let marqueeSegHTML = '';
  /* 悬停暂停：放上去停、挪开就走，点一下不算暂停。
     用 pointer 事件而不是 CSS :hover —— 在内嵌预览 / iframe 里鼠标移出后 :hover 可能不解除；
     再加兜底：指针在跑马灯之外移动、窗口失焦、切到后台，都强制恢复滚动。 */
  let marqueePaused = false;
  function setMarqueePaused(v) {
    if (marqueePaused === v) return;
    marqueePaused = v;
    const track = $('#marquee-track');
    if (track) track.classList.toggle('is-paused', v);
  }
  document.addEventListener('pointermove', (e) => {
    if (!marqueePaused) return;
    const el = e.target && e.target.nodeType === 1 ? e.target : null;
    if (!el || !el.closest('.marquee')) setMarqueePaused(false);
  }, { passive: true });
  window.addEventListener('blur', () => setMarqueePaused(false));
  document.addEventListener('visibilitychange', () => { if (document.hidden) setMarqueePaused(false); });

  function buildMarquee() {
    const track = $('#marquee-track');
    if (!track) return;
    const seg = track.querySelector('.marquee-seg');
    if (!seg) return;
    const marquee = track.parentElement;
    if (marquee && marquee.dataset.hoverBound !== '1') {
      marquee.dataset.hoverBound = '1';
      setMarqueePaused(false);
      marquee.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') setMarqueePaused(true); });
      marquee.addEventListener('pointerleave', () => setMarqueePaused(false));
      marquee.addEventListener('pointercancel', () => setMarqueePaused(false));
    }
    if (!marqueeSegHTML) {
      // 每次加载重新洗一遍顺序：既看不出边界，也没法靠记位置去找
      const names = shuffleInPlace(SITES.map((s) => s.name));
      marqueeSegHTML = names.map((n) => `<span>${esc(n)}</span>`).join('<i>✳</i>') + '<i>✳</i>';
    }
    if (seg.dataset.names !== '1') {
      seg.innerHTML = marqueeSegHTML;
      seg.dataset.names = '1';
      track.dataset.n = '';
    }
    const segW = seg.getBoundingClientRect().width || 1;
    const viewW = track.parentElement ? track.parentElement.clientWidth : window.innerWidth;
    const half = Math.max(1, Math.ceil(viewW / segW));
    const total = half * 2;
    if (track.dataset.n !== String(total)) {
      track.innerHTML = seg.outerHTML.repeat(total);
      track.dataset.n = String(total);
    }
    track.style.setProperty('--marquee-dur', ((segW * half) / 55).toFixed(1) + 's');
    track.classList.add('is-ready');
  }

  let marqueeTimer = 0;
  window.addEventListener('resize', () => {
    if (!document.getElementById('marquee-track')) return;
    clearTimeout(marqueeTimer);
    marqueeTimer = setTimeout(buildMarquee, 180);
  });

  let firstRender = true;
  function render() {
    if (cleanupView) { cleanupView(); cleanupView = null; }
    pageController = null;
    const { path, params } = parseHash();
    document.body.dataset.page = path === '/' || path === '' ? 'home' : path.replace(/^\//, '').replace(/\//g, '-');
    updateNav(path);
    let view;
    if (path === '/' || path === '') {
      main.innerHTML = homeHTML;
      document.title = TITLE;
      buildMarquee();
      window.scrollTo(0, 0);
      if (!firstRender) main.focus({ preventScroll: true });
      firstRender = false;
      return;
    }
    if (path === '/random') view = renderRandom(params);
    else if (path === '/favorites') view = renderFavorites();
    else if (path === '/submit') view = renderSubmit();
    else if (path === '/about') view = renderAbout();
    else if (path === '/disclaimer') view = renderDisclaimer();
    else if (path.startsWith('/mini/')) {
      const mini = MINI[path.slice(6)];
      view = mini ? { title: mini.title, ...mini.render() } : { html: notFoundHTML(), title: '页面不存在 · 兔洞' };
    } else view = { html: notFoundHTML(), title: '页面不存在 · 兔洞' };

    main.innerHTML = view.html;
    document.title = view.title;
    if (view.mount) cleanupView = view.mount(main) || null;
    window.scrollTo(0, 0);
    if (!firstRender) main.focus({ preventScroll: true });
    firstRender = false;
  }

  function notFoundHTML() {
    return `<div class="page page-narrow"><div class="empty-box"><p>这里什么都没有。</p><p>也许这正是你来这儿的目的。</p><a class="btn btn-signal" href="#/">回首页</a></div></div>`;
  }

  function handleSubmit(form) {
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const url = String(fd.get('url') || '').trim();
    const blurb = String(fd.get('blurb') || '').trim();
    const err = $('#form-error');
    if (!name || !blurb || !safeUrl(url)) {
      err.textContent = '请填写网站名称和一句话介绍；网址需要以 http:// 或 https:// 开头。';
      return;
    }
    if (!String(fd.get('reason') || '').trim()) {
      err.textContent = '推荐理由还没填：说说你第一次打开它时是什么感受。';
      return;
    }
    err.textContent = '';
    state.sub.unshift({
      id: 'sub-' + Date.now(),
      name, url, blurb,
      reason: String(fd.get('reason') || '').trim(),
      category: String(fd.get('category') || HOLES[0].key),
      uselessLevel: Number(fd.get('uselessLevel')) || 4
    });
    writeStore(KEYS.sub, state.sub);
    copyText(submitText(state.sub[0])).then((ok) => {
      toast(ok ? '投稿草稿已存下，内容已复制——发给 zkl3@msn.com 即可' : '投稿草稿已存下，点「复制投稿内容」再发出');
    });
    render();
    const target = $('.sub-head');
    if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  document.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-hole]');
    if (pill) {
      const key = pill.dataset.hole;
      const cur = new URLSearchParams((location.hash.split('?')[1] || ''));
      location.hash = cur.get('hole') === key ? '#/random' : '#/random?hole=' + encodeURIComponent(key);
      return;
    }
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;
    const id = el.dataset.id;
    if (act === 'share-slogan') { shareSite(null); return; }
    if (act === 'share-site') { const s = siteOf(id); shareSite(s, !s); return; }
    if (act === 'favorite') { toggleFavorite(id); return; }
    if (act === 'bookmark-site') { openBookmarkPop(el); return; }
    if (act === 'close-bookmark') { closeBookmarkPop(); return; }
    if (act === 'copy-home') {
      copyText(location.href.split(/[?#]/)[0]).then((ok) => toast(ok ? '本站链接已复制' : manualCopyHint()));
      closeBookmarkPop();
      return;
    }
    if (act === 'open-site') { // 原生 <a> 跳转，补一笔点击统计并停掉当前卡的自动前往
      const s = siteOf(id);
      if (window.UB_STATS && s) window.UB_STATS.openSite(s, 'manual');
      if (pageController && pageController.cancelAuto) pageController.cancelAuto();
      return;
    }
    if (act === 'copy-sub') {
      const s = state.sub.find((x) => x.id === id);
      if (s) copyText(submitText(s)).then((ok) => toast(ok ? '投稿内容已复制' : manualCopyHint()));
      return;
    }
    if (act === 'remove-sub') {
      state.sub = state.sub.filter((s) => s.id !== id);
      writeStore(KEYS.sub, state.sub);
      toast('草稿已删除');
      render();
      return;
    }
    if (pageController && typeof pageController[act] === 'function') pageController[act]();
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'submit-form') { e.preventDefault(); handleSubmit(e.target); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'auto-jump' && pageController && pageController.setAuto) {
      pageController.setAuto(e.target.checked);
    }
  });

  /* ---------- 收藏本站：浏览器禁止脚本写入书签，给出快捷键指引与复制链接 ---------- */
  let bookmarkPop = null;
  function closeBookmarkPop() {
    if (!bookmarkPop) return;
    bookmarkPop.remove();
    bookmarkPop = null;
    document.removeEventListener('click', onOutsidePop, true);
    document.removeEventListener('keydown', onEscPop, true);
  }
  function onOutsidePop(e) {
    if (bookmarkPop && !bookmarkPop.contains(e.target) && !e.target.closest('#bookmark-btn')) closeBookmarkPop();
  }
  function onEscPop(e) { if (e.key === 'Escape') closeBookmarkPop(); }
  function openBookmarkPop(anchor) {
    closeBookmarkPop();
    const isMac = isMacLike();
    const pop = document.createElement('div');
    pop.id = 'bookmark-pop';
    pop.className = 'bookmark-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', '收藏本站');
    pop.innerHTML = `<p class="bm-title">★ 把「兔洞」收进书签</p>
      <p class="bm-tip">按 <kbd>${isMac ? '⌘ + D' : 'Ctrl + D'}</kbd> 收进书签栏，下次回来直接 GO。</p>
      <div class="bm-actions"><button type="button" class="btn btn-lime btn-sm" data-action="copy-home">复制本站链接</button><button type="button" class="btn btn-sm" data-action="close-bookmark">知道了</button></div>`;
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect();
    const w = Math.min(300, window.innerWidth - 24);
    pop.style.width = w + 'px';
    pop.style.top = Math.max(12, Math.min(r.bottom + 8, window.innerHeight - 170)) + 'px';
    pop.style.left = Math.max(12, Math.min(r.right - w, window.innerWidth - w - 12)) + 'px';
    bookmarkPop = pop;
    document.addEventListener('click', onOutsidePop, true);
    document.addEventListener('keydown', onEscPop, true);
  }
  function mountBookmarkButton() {
    const header = $('.header-inner');
    const sw = $('.theme-switch');
    if (!header || !sw || $('#bookmark-btn')) return;
    const tools = document.createElement('div');
    tools.className = 'header-tools';
    sw.parentNode.insertBefore(tools, sw);
    tools.appendChild(sw);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'bookmark-btn';
    btn.className = 'btn btn-sm bookmark-btn';
    btn.dataset.action = 'bookmark-site';
    btn.setAttribute('aria-label', '收藏本站');
    btn.title = '把「兔洞」加入浏览器书签';
    btn.innerHTML = '<span aria-hidden="true">★</span> <span class="bm-text">收藏本站</span>';
    tools.appendChild(btn);
  }

  window.addEventListener('hashchange', render);
  mountBookmarkButton();
  render();
})();
