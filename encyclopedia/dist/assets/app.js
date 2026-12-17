// ourgoldbachproofs百科 前端交互（零依赖，file:// 与 http 均可用）
(function () {
  'use strict';

  var THEME_KEY = 'enc-theme';
  var root = document.documentElement;

  function readTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function saveTheme(value) {
    try { localStorage.setItem(THEME_KEY, value); } catch (e) { /* 忽略隐私模式下的存储失败 */ }
  }

  var themeBtn = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  function syncThemeButton() {
    if (!themeBtn) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    if (themeLabel) themeLabel.textContent = dark ? '浅色' : '深色';
    var icon = themeBtn.querySelector('.theme-icon');
    if (icon) icon.textContent = dark ? '☀' : '◐';
  }
  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      saveTheme(next);
      syncThemeButton();
    });
  }

  // 移动端导航抽屉
  var menuBtn = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    document.body.classList.toggle('nav-open', open);
  }
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () { setDrawer(drawer.hidden); });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || (e.target.closest && e.target.closest('a'))) setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); menuBtn.focus(); }
    });
  }

  // 搜索浮层：使用 search-index.js 注入的 window.__ENC_SEARCH__，不发起任何网络请求
  var overlay = document.getElementById('search-overlay');
  var input = document.getElementById('search-input');
  var resultsEl = document.getElementById('search-results');
  var openBtn = document.getElementById('search-open');
  var closeBtn = document.getElementById('search-close');
  var index = Array.isArray(window.__ENC_SEARCH__) ? window.__ENC_SEARCH__ : [];
  var activeIndex = -1;
  var currentResults = [];

  function openSearch() {
    if (!overlay || !input) return;
    overlay.hidden = false;
    document.body.classList.add('search-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    input.value = '';
    renderResults('');
    window.setTimeout(function () { input.focus(); }, 20);
  }
  function closeSearch() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('search-open');
    if (openBtn) { openBtn.setAttribute('aria-expanded', 'false'); openBtn.focus(); }
  }

  function normalize(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
    });
  }
  function snippet(text, terms) {
    var raw = String(text || '');
    var lower = raw.toLowerCase();
    var pos = -1;
    for (var i = 0; i < terms.length; i += 1) {
      var p = lower.indexOf(terms[i]);
      if (p !== -1 && (pos === -1 || p < pos)) pos = p;
    }
    var start = Math.max(0, pos > 36 ? pos - 36 : 0);
    var end = Math.min(raw.length, start + 130);
    var piece = raw.slice(start, end);
    var html = escapeHtml(piece);
    for (var j = 0; j < terms.length; j += 1) {
      var t = terms[j].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (!t) continue;
      try { html = html.replace(new RegExp('(' + t + ')', 'gi'), '<mark>$1</mark>'); } catch (e) { /* 忽略非法正则 */ }
    }
    return (start > 0 ? '…' : '') + html + (end < raw.length ? '…' : '');
  }

  function search(query) {
    var q = normalize(query);
    if (!q) return [];
    var terms = q.split(' ').filter(Boolean);
    var scored = [];
    index.forEach(function (page) {
      var title = normalize(page.title);
      var nav = normalize(page.nav);
      var kicker = normalize(page.kicker);
      var desc = normalize(page.description);
      var headings = normalize((page.headings || []).map(function (h) { return h.text; }).join(' '));
      var text = normalize(page.text);
      var score = 0;
      var hay = [title, nav, kicker, desc, headings, text].join(' ');
      for (var i = 0; i < terms.length; i += 1) {
        var term = terms[i];
        if (hay.indexOf(term) === -1) { score = -1; break; }
        if (title.indexOf(term) !== -1) score += 12;
        if (nav.indexOf(term) !== -1) score += 6;
        if (kicker.indexOf(term) !== -1) score += 4;
        if (desc.indexOf(term) !== -1) score += 3;
        if (headings.indexOf(term) !== -1) score += 2;
        score += 1;
      }
      if (score > 0) {
        var context = page.text || '';
        var lower = context.toLowerCase();
        for (var k = 0; k < terms.length; k += 1) {
          var at = lower.indexOf(terms[k]);
          if (at !== -1) { context = context.slice(Math.max(0, at - 80), at + 420); break; }
        }
        scored.push({ page: page, score: score, excerpt: context });
      }
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, 10);
  }

  function renderResults(query) {
    if (!resultsEl) return;
    var q = normalize(query);
    activeIndex = -1;
    if (!q) {
      currentResults = [];
      resultsEl.innerHTML = '<li class="search-empty">输入关键词搜索全站 8 个页面；例如「1+2」「MYGO」「ProofMesh」「时间线」。</li>';
      return;
    }
    currentResults = search(q);
    if (!currentResults.length) {
      resultsEl.innerHTML = '<li class="search-empty">没有找到与「' + escapeHtml(query) + '」匹配的内容。</li>';
      return;
    }
    resultsEl.innerHTML = currentResults.map(function (item, i) {
      var p = item.page;
      return '<li role="option" class="search-item" data-index="' + i + '" aria-selected="false">' +
        '<a href="' + escapeHtml(p.slug) + '.html">' +
        '<span class="search-item-kicker">' + escapeHtml(p.nav || '') + ' · ' + escapeHtml(p.title || '') + '</span>' +
        '<span class="search-item-excerpt">' + snippet(item.excerpt || p.description || '', q.split(' ')) + '</span>' +
        '</a></li>';
    }).join('');
    var items = resultsEl.querySelectorAll('.search-item');
    for (var i = 0; i < items.length; i += 1) {
      items[i].addEventListener('mousemove', function () { setActive(Number(this.getAttribute('data-index'))); });
    }
  }

  function setActive(i) {
    var items = resultsEl ? resultsEl.querySelectorAll('.search-item') : [];
    if (!items.length) return;
    activeIndex = (i + items.length) % items.length;
    for (var k = 0; k < items.length; k += 1) {
      var on = k === activeIndex;
      items[k].classList.toggle('active', on);
      items[k].setAttribute('aria-selected', on ? 'true' : 'false');
      if (on && items[k].scrollIntoView) items[k].scrollIntoView({ block: 'nearest' });
    }
  }
  function goActive() {
    if (activeIndex >= 0 && currentResults[activeIndex]) {
      var slug = currentResults[activeIndex].page.slug;
      window.location.href = slug + '.html';
    } else if (currentResults[0]) {
      window.location.href = currentResults[0].page.slug + '.html';
    }
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);
  if (overlay) {
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
  }
  if (input) {
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); goActive(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    });
  }
  resultsEl && resultsEl.addEventListener('click', function (e) {
    var item = e.target.closest ? e.target.closest('.search-item') : null;
    if (!item) return;
    var href = item.querySelector('a') && item.querySelector('a').getAttribute('href');
    if (href) window.location.href = href;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && overlay && overlay.hidden) {
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && overlay && !overlay.hidden) {
      closeSearch();
    }
  });

  // 目录高亮（可选增强，失败不影响阅读）
  if ('IntersectionObserver' in window) {
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc-panel a[href^="#"], .toc-mobile a[href^="#"]'));
    if (tocLinks.length) {
      var map = {};
      tocLinks.forEach(function (a) {
        var id = a.getAttribute('href').slice(1);
        if (!map[id]) map[id] = [];
        map[id].push(a);
      });
      var headings = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
      if (headings.length) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            tocLinks.forEach(function (a) { a.classList.remove('active'); });
            (map[entry.target.id] || []).forEach(function (a) { a.classList.add('active'); });
          });
        }, { rootMargin: '-15% 0px -75% 0px', threshold: 0 });
        headings.forEach(function (h) { observer.observe(h); });
      }
    }
  }
})();
