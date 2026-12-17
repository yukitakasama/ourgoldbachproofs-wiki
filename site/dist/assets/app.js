/* OurGoldbachProofs Wiki — client behaviour.
 * Works from file:// : no fetch, no modules, no external dependencies.
 * Features: theme toggle, mobile nav drawer, local search (index in
 * assets/search-index.js), result-target highlighting, table filtering,
 * TOC scroll spy, back-to-top, keyboard shortcuts.
 */
(function () {
  'use strict';

  function $(selector, root) { return (root || document).querySelector(selector); }
  function $all(selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }
  function escapeRegExp(value) { return String(value).replace(/[.*+?^$()|[\]{}\\]/g, '\\$&'); }
  function normalize(value) {
    var s = String(value == null ? '' : value);
    if (s.normalize) s = s.normalize('NFKC');
    return s.toLowerCase();
  }
  function splitTerms(query) {
    return normalize(query).split(/\s+/).filter(function (t) { return t.length > 0; });
  }
  function countOccurrences(haystack, needle) {
    if (!needle) return 0;
    var count = 0, pos = 0;
    while (true) {
      var idx = haystack.indexOf(needle, pos);
      if (idx === -1) break;
      count += 1;
      pos = idx + needle.length;
    }
    return count;
  }
  function highlightText(text, terms) {
    var safe = escapeHtml(text);
    if (!terms || !terms.length) return safe;
    var sorted = terms.slice().sort(function (a, b) { return b.length - a.length; })
      .map(function (t) { return escapeRegExp(escapeHtml(t)); });
    try {
      return safe.replace(new RegExp('(' + sorted.join('|') + ')', 'gi'), '<mark class="sr-hit">$1</mark>');
    } catch (err) {
      return safe;
    }
  }

  // ---------------------------------------------------------------- theme ----
  var root = document.documentElement;
  var themeToggle = $('#theme-toggle');
  function updateThemeButton() {
    if (!themeToggle) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    themeToggle.setAttribute('title', dark ? '切换到浅色主题' : '切换到深色主题');
  }
  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    if (persist) { try { localStorage.setItem('ogp-theme', theme); } catch (err) { /* ignore */ } }
    updateThemeButton();
  }
  if (themeToggle) {
    updateThemeButton();
    themeToggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onScheme = function (event) {
        var stored = null;
        try { stored = localStorage.getItem('ogp-theme'); } catch (err) { /* ignore */ }
        if (stored !== 'dark' && stored !== 'light') setTheme(event.matches ? 'dark' : 'light', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onScheme);
      else if (mq.addListener) mq.addListener(onScheme);
    }
  }

  // ------------------------------------------------------------ nav drawer ----
  var body = document.body;
  var navToggle = $('#nav-toggle');
  var navClose = $('#nav-close');
  var navOverlay = $('#nav-overlay');
  function setNav(open) {
    body.classList.toggle('nav-open', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      if (navClose) navClose.focus();
    }
  }
  if (navToggle) navToggle.addEventListener('click', function () { setNav(true); });
  if (navClose) navClose.addEventListener('click', function () { setNav(false); if (navToggle) navToggle.focus(); });
  if (navOverlay) navOverlay.addEventListener('click', function () { setNav(false); });
  $all('.sidebar-nav a').forEach(function (link) {
    link.addEventListener('click', function () { setNav(false); });
  });

  // ---------------------------------------------------------------- search ----
  var searchBox = $('#search');
  var searchInput = $('#search-input');
  var searchPanel = $('#search-panel');
  var searchResults = $('#search-results');
  var searchStatus = $('#search-status');
  var searchIndex = (window.__OGP_SEARCH__ && Array.isArray(window.__OGP_SEARCH__.pages)) ? window.__OGP_SEARCH__ : { pages: [] };
  var activeResult = -1;

  function setActiveResult(next) {
    var links = $all('.search-result', searchResults);
    if (!links.length) { activeResult = -1; return; }
    if (next < 0) next = links.length - 1;
    if (next >= links.length) next = 0;
    activeResult = next;
    links.forEach(function (link, i) {
      var on = i === activeResult;
      link.classList.toggle('is-active', on);
      link.setAttribute('aria-selected', on ? 'true' : 'false');
      if (on) link.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderSearch() {
    if (!searchBox || !searchPanel || !searchResults) return;
    var query = searchInput.value;
    var terms = splitTerms(query);
    var items = [];

    if (!terms.length) {
      items = searchIndex.pages.map(function (page, i) {
        return { page: page, order: i, terms: [], hits: 0 };
      });
      if (searchStatus) searchStatus.textContent = '共 ' + searchIndex.pages.length + ' 个条目；输入关键词搜索标题与正文';
    } else {
      searchIndex.pages.forEach(function (page, i) {
        var hayTitle = normalize(page.title + ' ' + (page.nav || '') + ' ' + (page.slug || ''));
        var hayHeads = normalize((page.headings || []).join(' '));
        var haySummary = normalize(page.summary || '');
        var hayText = normalize(page.text || '');
        var ok = true;
        var score = 0;
        var hits = 0;
        terms.forEach(function (term) {
          var inTitle = hayTitle.indexOf(term) !== -1;
          var inHeads = hayHeads.indexOf(term) !== -1;
          var inSummary = haySummary.indexOf(term) !== -1;
          var inText = hayText.indexOf(term) !== -1;
          if (!inTitle && !inHeads && !inSummary && !inText) { ok = false; return; }
          if (inTitle) score += 12;
          if (inHeads) score += 5;
          if (inSummary) score += 3;
          if (inText) score += 1;
          hits += countOccurrences(hayText, term);
        });
        if (!ok) return;
        items.push({ page: page, order: i, terms: terms, hits: hits, score: score + Math.min(hits, 30) * 0.1 });
      });
      items.sort(function (a, b) { return (b.score - a.score) || (a.order - b.order); });
      if (searchStatus) {
        searchStatus.textContent = items.length
          ? '找到 ' + items.length + ' 个条目（多关键词为“且”关系）'
          : '没有匹配的条目，试试更短或更常见的关键词';
      }
    }

    var html = '';
    items.forEach(function (item, i) {
      var page = item.page;
      var snippet = '';
      if (terms.length) {
        var raw = String(page.text || '');
        var lower = normalize(raw);
        var pos = -1;
        terms.forEach(function (term) {
          var p = lower.indexOf(term);
          if (p !== -1 && (pos === -1 || p < pos)) pos = p;
        });
        if (pos < 0) {
          snippet = page.summary || '';
        } else {
          var start = Math.max(0, pos - 36);
          var end = Math.min(raw.length, pos + 110);
          snippet = (start > 0 ? '…' : '') + raw.slice(start, end) + (end < raw.length ? '…' : '');
        }
      }
      var titleHtml = highlightText(page.title, item.terms);
      var snippetHtml = snippet ? '<span class="sr-snippet">' + highlightText(snippet, item.terms) + '</span>' : '';
      var fragment = terms.length
        ? '?q=' + encodeURIComponent(query)
        : '';
      html += '<a class="search-result" role="option" aria-selected="false" href="' + escapeHtml(page.url + fragment) + '" data-index="' + i + '">'
        + '<span class="sr-head"><span class="sr-title">' + titleHtml + '</span>'
        + '<span class="sr-meta">' + (terms.length ? (item.hits ? item.hits + ' 处正文匹配' : '标题/摘要匹配') : escapeHtml(page.nav || '')) + '</span></span>'
        + snippetHtml
        + '</a>';
    });
    searchResults.innerHTML = html || '<div class="search-empty">没有找到匹配的条目。</div>';
    activeResult = -1;
  }

  function openSearch() {
    if (!searchPanel) return;
    searchPanel.hidden = false;
    if (searchInput) searchInput.setAttribute('aria-expanded', 'true');
  }
  function closeSearch() {
    if (!searchPanel) return;
    searchPanel.hidden = true;
    if (searchInput) searchInput.setAttribute('aria-expanded', 'false');
    activeResult = -1;
  }

  if (searchInput && searchPanel) {
    renderSearch();
    searchInput.addEventListener('focus', function () { renderSearch(); openSearch(); });
    searchInput.addEventListener('input', function () { renderSearch(); openSearch(); });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') { event.preventDefault(); openSearch(); setActiveResult(activeResult + 1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); setActiveResult(activeResult - 1); }
      else if (event.key === 'Enter') {
        var links = $all('.search-result', searchResults);
        var target = links[activeResult >= 0 ? activeResult : 0];
        if (target) { event.preventDefault(); window.location.href = target.getAttribute('href'); }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closeSearch();
        searchInput.blur();
      }
    });
    searchPanel.addEventListener('mousedown', function (event) {
      // Keep focus in the input so the panel does not close before the click.
      if (event.target.closest && event.target.closest('a')) event.preventDefault();
    });
    searchResults.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('.search-result') : null;
      if (link) window.location.href = link.getAttribute('href');
    });
    document.addEventListener('click', function (event) {
      if (searchBox && !searchBox.contains(event.target)) closeSearch();
    });
    document.addEventListener('keydown', function (event) {
      var tag = (event.target && event.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || (event.target && event.target.isContentEditable);
      if (event.key === 'Escape') {
        if (body.classList.contains('nav-open')) { setNav(false); if (navToggle) navToggle.focus(); return; }
        if (!searchPanel.hidden) { closeSearch(); searchInput.blur(); }
        return;
      }
      if (typing) return;
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      } else if ((event.ctrlKey || event.metaKey) && (event.key === 'k' || event.key === 'K')) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });
  }

  // -------------------------------------------- highlight target page hits ----
  function clearHighlights(notice) {
    $all('mark.search-hit', document).forEach(function (mark) {
      var parent = mark.parentNode;
      parent.replaceChild(document.createTextNode(mark.textContent), mark);
      parent.normalize();
    });
    if (notice && notice.parentNode) notice.parentNode.removeChild(notice);
  }

  function highlightFromQuery() {
    var query = '';
    try { query = new URLSearchParams(window.location.search).get('q') || ''; } catch (err) { query = ''; }
    if (!query) return;
    var terms = splitTerms(query);
    if (!terms.length) return;
    var content = $('#content');
    if (!content) return;

    var sorted = terms.slice().sort(function (a, b) { return b.length - a.length; });
    var matcher;
    try { matcher = new RegExp('(' + sorted.map(escapeRegExp).join('|') + ')', 'gi'); } catch (err) { return; }
    var skipSelector = 'script, style, code, .table-filter, .search-hit-bar, mark, .header-anchor, .footnote-backref, .footnote-ref';
    var walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent || (parent.closest && parent.closest(skipSelector))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    var total = 0;
    textNodes.forEach(function (node) {
      var text = node.nodeValue;
      matcher.lastIndex = 0;
      if (!matcher.test(text)) return;
      matcher.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0;
      var match;
      while ((match = matcher.exec(text)) !== null) {
        if (match.index > last) frag.appendChild(document.createTextNode(text.slice(last, match.index)));
        var mark = document.createElement('mark');
        mark.className = 'search-hit';
        mark.textContent = match[0];
        frag.appendChild(mark);
        last = match.index + match[0].length;
        total += 1;
        if (match[0].length === 0) matcher.lastIndex += 1;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });

    var bar = document.createElement('div');
    bar.className = 'search-hit-bar';
    bar.setAttribute('role', 'status');
    var label = document.createElement('span');
    label.textContent = total
      ? '当前页高亮搜索词 “' + query + '”：' + total + ' 处'
      : '当前页未找到搜索词 “' + query + '”，以下为完整正文';
    bar.appendChild(label);
    if (total) {
      var clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'search-hit-clear';
      clearBtn.textContent = '清除高亮';
      clearBtn.addEventListener('click', function () { clearHighlights(bar); });
      bar.appendChild(clearBtn);
    }
    content.insertBefore(bar, content.firstChild);
    var first = $('mark.search-hit', content);
    if (first && first.scrollIntoView) {
      window.setTimeout(function () { first.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 250);
    }
  }
  highlightFromQuery();

  // ---------------------------------------------------------- table filter ----
  $all('.table-wrap').forEach(function (wrap) {
    var table = wrap.querySelector('table');
    if (!table) return;
    var rows = $all('tbody tr', table);
    if (rows.length < 6) return;
    var filter = document.createElement('div');
    filter.className = 'table-filter';
    filter.innerHTML = '<input type="search" class="table-filter-input" placeholder="筛选本表…（共 ' + rows.length + ' 行）" aria-label="筛选本表" autocomplete="off" spellcheck="false">'
      + '<span class="table-filter-count" aria-live="polite">显示 ' + rows.length + ' / ' + rows.length + ' 行</span>';
    wrap.parentNode.insertBefore(filter, wrap);
    var input = filter.querySelector('.table-filter-input');
    var count = filter.querySelector('.table-filter-count');
    input.addEventListener('input', function () {
      var q = normalize(input.value.trim());
      var shown = 0;
      rows.forEach(function (row) {
        var hit = !q || normalize(row.textContent).indexOf(q) !== -1;
        if (hit) { row.removeAttribute('hidden'); shown += 1; }
        else row.setAttribute('hidden', 'hidden');
      });
      count.textContent = '显示 ' + shown + ' / ' + rows.length + ' 行' + (shown === 0 ? '（无匹配）' : '');
    });
  });

  // ----------------------------------------------------------- TOC / chrome ----
  var tocLinks = $all('.toc a[href^="#"]');
  var headings = $all('.content h2[id], .content h3[id]');
  var tocInline = $('#toc-inline');
  var backToTop = $('#back-to-top');

  function updateTocActive() {
    if (!headings.length || !tocLinks.length) return;
    var currentId = headings[0].id;
    var offset = 130;
    headings.forEach(function (heading) {
      if (heading.getBoundingClientRect().top - offset <= 0) currentId = heading.id;
    });
    // If the page is scrolled to the very bottom, highlight the last entry.
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
      currentId = headings[headings.length - 1].id;
    }
    tocLinks.forEach(function (link) {
      var active = link.hash === '#' + currentId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      updateTocActive();
      if (backToTop) backToTop.classList.toggle('is-visible', window.pageYOffset > 700);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateTocActive();
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  if (tocInline) {
    tocInline.addEventListener('click', function (event) {
      var link = event.target.closest ? event.target.closest('a') : null;
      if (link && window.matchMedia && window.matchMedia('(max-width: 1140px)').matches) tocInline.open = false;
    });
  }
  // Same-page anchor links: let the browser jump, then correct the header offset
  // via CSS scroll-margin-top (no JS needed); only make sure the TOC is current.
  window.addEventListener('hashchange', function () { window.setTimeout(updateTocActive, 60); });

  // Keep --header-h in sync: on narrow screens the header wraps to two rows.
  var headerEl = $('.site-header');
  function syncHeaderHeight() {
    if (!headerEl) return;
    document.documentElement.style.setProperty('--header-h', Math.max(0, headerEl.offsetHeight) + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  if (headerEl && window.ResizeObserver) {
    try { new ResizeObserver(syncHeaderHeight).observe(headerEl); } catch (err) { /* ignore */ }
  }
})();
