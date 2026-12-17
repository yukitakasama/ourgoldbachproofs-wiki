// HTML page shell for the wiki. Everything is rendered at build time so the
// generated site works from file:// with no fetch and no external resources.

import { escapeHtml, escapeAttr, formatNumber } from './util.mjs';

const ICON_MENU = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const ICON_SEARCH = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16.2 16.2 4 4"/></svg>';
const ICON_SUN = '<svg class="icon-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.1"/><path d="M12 2.6v2.1M12 19.3v2.1M4.4 4.4l1.5 1.5M18.1 18.1l1.5 1.5M2.6 12h2.1M19.3 12h2.1M4.4 19.6l1.5-1.5M18.1 5.9l1.5-1.5"/></svg>';
const ICON_MOON = '<svg class="icon-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.3 14.6A8.5 8.5 0 0 1 9.4 3.7a8.5 8.5 0 1 0 10.9 10.9Z"/></svg>';

const THEME_BOOT = '<script>(function(){try{var t=localStorage.getItem("ogp-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();</script>';

export function renderTocTree(entries) {
  const root = { children: [] };
  const stack = [root];
  for (const entry of entries) {
    if (!entry || !entry.id || !entry.text) continue;
    while (stack.length > 1 && stack[stack.length - 1].level >= entry.level) stack.pop();
    const node = { level: entry.level, text: entry.text, id: entry.id, children: [] };
    stack[stack.length - 1].children.push(node);
    stack.push(node);
  }
  return renderTocLevel(root.children, 'toc-list');
}

function renderTocLevel(nodes, cls) {
  if (!nodes.length) return '';
  const items = nodes.map(function (node) {
    const sub = renderTocLevel(node.children, 'toc-list toc-sub');
    return '<li class="toc-item toc-l' + node.level + '"><a href="#' + escapeAttr(node.id) + '">' + escapeHtml(node.text) + '</a>'
      + (sub ? '\n' + sub : '') + '</li>';
  });
  return '<ol class="' + cls + '">\n' + items.join('\n') + '\n</ol>';
}

function renderSidebar(config, pages, current) {
  const navItems = pages.map(function (p, i) {
    const active = p.slug === current.slug;
    return '<li><a href="' + escapeAttr(p.slug + '.html') + '"' + (active ? ' class="is-active" aria-current="page"' : '') + '>'
      + '<span class="nav-num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>'
      + '<span class="nav-label">' + escapeHtml(p.nav) + '</span></a></li>';
  }).join('\n');
  return [
    '<aside class="sidebar" id="sidebar" aria-label="站点导航">',
    '  <div class="sidebar-head">',
    '    <span class="sidebar-title">站点导航</span>',
    '    <button type="button" class="icon-btn sidebar-close" id="nav-close" aria-label="关闭导航菜单">×</button>',
    '  </div>',
    '  <nav class="sidebar-nav" aria-label="页面列表">',
    '    <ol class="nav-list">',
    navItems,
    '    </ol>',
    '  </nav>',
    '  <div class="sidebar-info">',
    '    <p class="sidebar-snapshot">' + escapeHtml(config.snapshotLabel) + '</p>',
    '    <p>共 ' + pages.length + ' 个条目 · 离线可读</p>',
    '    <p>内容许可：<a href="' + escapeAttr(config.license.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(config.license.name) + '</a></p>',
    '  </div>',
    '</aside>'
  ].join('\n');
}

function renderHeader(config) {
  return [
    '<a class="skip-link" href="#main-content">跳到正文</a>',
    '<header class="site-header" id="top">',
    '  <div class="header-inner">',
    '    <button type="button" class="icon-btn nav-toggle" id="nav-toggle" aria-controls="sidebar" aria-expanded="false" aria-label="打开导航菜单">' + ICON_MENU + '</button>',
    '    <a class="brand" href="index.html" aria-label="' + escapeAttr(config.siteTitle) + ' 首页">',
    '      <span class="brand-mark" aria-hidden="true">GB</span>',
    '      <span class="brand-text">OurGoldbachProofs <span class="brand-wiki">Wiki</span></span>',
    '    </a>',
    '    <div class="search" id="search" role="search">',
    '      <span class="search-icon" aria-hidden="true">' + ICON_SEARCH + '</span>',
    '      <input type="search" id="search-input" class="search-input" placeholder="搜索本站条目…" aria-label="搜索本站" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" role="combobox" aria-autocomplete="list" aria-controls="search-results" aria-expanded="false">',
    '      <kbd class="search-kbd" aria-hidden="true">/</kbd>',
    '      <div class="search-panel" id="search-panel" hidden>',
    '        <div class="search-status" id="search-status" aria-live="polite"></div>',
    '        <div class="search-results" id="search-results" role="listbox" aria-label="搜索结果"></div>',
    '        <div class="search-hint">↑↓ 选择 · Enter 打开 · Esc 关闭 · 支持多个关键词（空格分隔）</div>',
    '      </div>',
    '    </div>',
    '    <button type="button" class="icon-btn theme-toggle" id="theme-toggle" aria-label="切换深色/浅色主题" title="切换深色/浅色主题">' + ICON_SUN + ICON_MOON + '</button>',
    '  </div>',
    '</header>'
  ].join('\n');
}

function renderFooter(config) {
  const lic = config.license;
  const src = config.source;
  return [
    '<footer class="site-footer">',
    '  <p class="footer-license">除非另有说明，本站内容采用 <a href="' + escapeAttr(lic.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lic.name) + '</a> 许可，署名 <strong>' + escapeHtml(lic.attribution) + '</strong>。资料主要整理自 <a href="' + escapeAttr(src.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(src.work) + '</a>（' + escapeHtml(src.license) + '，署名 ' + escapeHtml(src.name) + '）。</p>',
    '  <p class="footer-disclaimer">' + escapeHtml(config.footerDisclaimer) + '</p>',
    '  <p class="footer-snapshot">' + escapeHtml(config.snapshotLabel) + ' · 本站为离线静态站点，保留署名与许可信息即可转载。</p>',
    '</footer>'
  ].join('\n');
}

function renderPager(prev, next) {
  if (!prev && !next) return '';
  const parts = ['<nav class="pager" aria-label="上一篇与下一篇">'];
  if (prev) {
    parts.push('  <a class="pager-link prev" href="' + escapeAttr(prev.slug + '.html') + '" rel="prev"><span class="pager-label">← 上一篇</span><span class="pager-title">' + escapeHtml(prev.title) + '</span></a>');
  }
  if (next) {
    parts.push('  <a class="pager-link next" href="' + escapeAttr(next.slug + '.html') + '" rel="next"><span class="pager-label">下一篇 →</span><span class="pager-title">' + escapeHtml(next.title) + '</span></a>');
  }
  parts.push('</nav>');
  return parts.join('\n');
}

export function renderPage(input) {
  const config = input.config;
  const page = input.page;
  const pages = input.pages;
  const toc = input.toc || [];
  const tocHtml = renderTocTree(toc);
  const hasToc = tocHtml !== '';
  const isIndex = page.slug === 'index';
  const pageIndex = pages.findIndex(function (p) { return p.slug === page.slug; });
  const description = page.summary || input.derivedSummary || '';
  const documentTitle = isIndex ? (page.title + ' · ' + config.siteTitle) : (page.title + ' · ' + config.siteTitle);
  const kicker = isIndex
    ? '百科条目 · 首页'
    : '百科条目 · 第 ' + (pageIndex + 1) + ' 篇 / 共 ' + pages.length + ' 篇';
  const metaParts = [
    escapeHtml(config.snapshotLabel),
    '全文约 ' + formatNumber(input.wordCount) + ' 字'
  ];
  if (input.footnoteCount > 0) metaParts.push('参考资料 ' + input.footnoteCount + ' 条');
  const metaHtml = metaParts.map(function (m) { return '<span>' + m + '</span>'; }).join('<span class="meta-dot" aria-hidden="true">·</span>');
  const crumbs = isIndex
    ? '<span aria-current="page">首页</span>'
    : '<a href="index.html">首页</a><span class="crumb-sep" aria-hidden="true">/</span><span aria-current="page">' + escapeHtml(page.title) + '</span>';

  const tocInline = hasToc
    ? [
        '      <details class="toc-inline" id="toc-inline">',
        '        <summary>本文目录</summary>',
        '        <nav aria-label="本文目录（折叠）">' + tocHtml + '</nav>',
        '      </details>'
      ].join('\n')
    : '';

  const tocCol = hasToc
    ? [
        '<aside class="toc-col" aria-label="本文目录">',
        '  <nav class="toc" id="toc">',
        '    <div class="toc-title">本文目录</div>',
        tocHtml,
        '    <a class="toc-top" href="#top">↑ 回到顶部</a>',
        '  </nav>',
        '</aside>'
      ].join('\n')
    : '';

  const lines = [
    '<!DOCTYPE html>',
    '<html lang="' + escapeAttr(config.lang || 'zh-CN') + '" data-theme="light">',
    '<head>',
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
    '  <meta name="color-scheme" content="light dark">',
    '  <title>' + escapeHtml(documentTitle) + '</title>',
    '  <meta name="description" content="' + escapeAttr(description) + '">',
    '  <meta name="generator" content="OurGoldbachProofs Wiki static builder">',
    '  ' + THEME_BOOT,
    '  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">',
    '  <link rel="stylesheet" href="assets/style.css">',
    '</head>',
    '<body class="page-' + escapeAttr(page.slug) + '">',
    renderHeader(config),
    '<button type="button" class="nav-overlay" id="nav-overlay" tabindex="-1" aria-hidden="true" aria-label="关闭导航菜单"></button>',
    '<div class="layout' + (hasToc ? '' : ' no-toc') + '">',
    renderSidebar(config, pages, page),
    '  <main class="main" id="main-content" tabindex="-1">',
    '    <nav class="breadcrumbs" aria-label="面包屑">' + crumbs + '</nav>',
    '    <article class="article">',
    '      <header class="page-header">',
    '        <div class="page-kicker">' + kicker + '</div>',
    '        <h1 class="page-title">' + escapeHtml(page.title) + '</h1>',
    '        <div class="page-meta">' + metaHtml + '</div>',
    '      </header>',
    tocInline,
    '      <div class="content" id="content">',
    input.contentHtml,
    '      </div>',
    '      <footer class="article-footer">',
    '        <p class="snapshot-note">' + escapeHtml(config.pageNote) + '</p>',
    '      </footer>',
    '    </article>',
    renderPager(input.prev, input.next),
    '    ' + renderFooter(config),
    '  </main>',
    tocCol,
    '</div>',
    '<button type="button" class="back-to-top" id="back-to-top" aria-label="回到顶部" title="回到顶部">↑</button>',
    '<script src="assets/search-index.js" defer></script>',
    '<script src="assets/app.js" defer></script>',
    '</body>',
    '</html>',
    ''
  ];
  return lines.filter(function (line) { return line !== null; }).join('\n');
}
