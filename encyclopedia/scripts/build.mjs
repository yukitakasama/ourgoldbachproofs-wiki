// ourgoldbachproofs百科 静态站点构建脚本（零依赖，Node 内置模块）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './lib/frontmatter.mjs';
import {
  escapeHtml,
  escapeAttr,
  decodeEntities,
  stripInlineMarkdown,
  slugifyHeading,
  uniqueId,
  plainTextFromHtml,
} from './lib/util.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, '..');
const SRC = path.join(ROOT, 'src');
const PAGES_DIR = path.join(SRC, 'pages');
const ASSETS_DIR = path.join(SRC, 'assets');
const DIST = path.join(ROOT, 'dist');
const config = JSON.parse(fs.readFileSync(path.join(SRC, 'site.config.json'), 'utf8'));

const TOKEN_RE = /\uE000(\d+)\uE001/g;
const RAW_TAGS = new Set(['section', 'div', 'p', 'table', 'figure', 'details', 'aside', 'header', 'footer', 'ul', 'ol', 'blockquote', 'pre', 'nav']);

function formatEmphasis(s) {
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  return s;
}

function renderInline(raw) {
  let s = String(raw == null ? '' : raw);
  const stash = [];
  const keep = (html) => {
    const id = stash.length;
    stash.push(html);
    return '\uE000' + id + '\uE001';
  };
  s = s.replace(/\x60([^\x60\n]+)\x60/g, (_, code) => keep('<code>' + escapeHtml(code) + '</code>'));
  s = s.replace(/<!--[\s\S]*?-->/g, (m) => keep(m));
  s = s.replace(/<\/?[a-zA-Z][^>]*>/g, (m) => keep(m));
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) =>
    keep('<img src="' + escapeAttr(url) + '" alt="' + escapeAttr(alt) + '" loading="lazy">')
  );
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, url) => {
    const href = decodeEntities(url);
    const ext = /^https?:\/\//i.test(href);
    const attrs = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
    return keep('<a href="' + escapeAttr(href) + '"' + attrs + '>' + formatEmphasis(escapeHtml(text)) + '</a>');
  });
  s = s.replace(/&(?!#?\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  s = formatEmphasis(s);
  let guard = 0;
  while (/\uE000\d+\uE001/.test(s) && guard < 12) {
    guard += 1;
    s = s.replace(TOKEN_RE, (_, id) => stash[Number(id)] || '');
  }
  return s;
}

function isTableSeparator(line) {
  const t = String(line || '').trim();
  if (!t.includes('-')) return false;
  if (!/^[\s|:-]+$/.test(t)) return false;
  return /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(t) || /^\s*\|?\s*:?-{2,}:?\s*\|?\s*$/.test(t);
}

function splitTableRow(line) {
  let s = String(line).trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|')) s = s.slice(0, -1);
  return s.split('|').map((c) => c.trim());
}

function rawHtmlStart(line) {
  const m = String(line).match(/^\s*<([a-zA-Z][a-zA-Z0-9]*)\b/);
  return m && RAW_TAGS.has(m[1].toLowerCase()) ? m[1].toLowerCase() : null;
}

function directiveMatch(line) {
  return String(line).match(/^:::\s*(story|project|note|tip|warn|quote)(?:\s+(.*))?$/);
}

function isBlockStart(line, nextLine) {
  const t = String(line).trim();
  if (!t) return true;
  if (/^#{2,6}\s+/.test(t)) return true;
  if (directiveMatch(line)) return true;
  if (/^:::\s*$/.test(t)) return true;
  if (/^\x60{3}/.test(t)) return true;
  if (/^>\s?/.test(t)) return true;
  if (/^(\s*)([-*+]|\d+[.)])\s+/.test(line)) return true;
  if (/^-{3,}$/.test(t) || /^\*{3,}$/.test(t)) return true;
  if (rawHtmlStart(line)) return true;
  if (t.startsWith('|') && nextLine !== undefined && isTableSeparator(nextLine)) return true;
  return false;
}

function renderBlocks(lines, state) {
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i += 1; continue; }

    if (/^:::\s*$/.test(line.trim())) {
      throw new Error('出现了多余的 ::: 结束行（第 ' + (i + 1) + ' 行）');
    }

    // 容器指令 :::story / note / tip / quote（兼容 :::project / :::warn，徽标同为「侧记」/「注意」）
    const dm = directiveMatch(line);
    if (dm) {
      const type = dm[1];
      const title = (dm[2] || '').trim();
      const inner = [];
      const startLine = i + 1;
      i += 1;
      let closed = false;
      while (i < lines.length) {
        if (/^:::\s*$/.test(lines[i].trim())) { closed = true; i += 1; break; }
        inner.push(lines[i]);
        i += 1;
      }
      if (!closed) throw new Error('指令块未闭合（起始行 ' + startLine + '）：' + line.trim());
      if (type === 'quote') {
        let attr = '';
        let end = inner.length;
        while (end > 0 && !inner[end - 1].trim()) end -= 1;
        if (end > 0 && /^[—–-]{1,2}\s*/.test(inner[end - 1].trim())) {
          attr = inner[end - 1].trim();
          inner.splice(end - 1, 1);
        }
        const body = renderBlocks(inner, state);
        out.push(
          '<figure class="quote">' +
            '<blockquote>' + body + '</blockquote>' +
            (attr ? '<figcaption>' + renderInline(attr) + '</figcaption>' : '') +
          '</figure>'
        );
      } else {
        const badge = { story: '侧记', project: '侧记', note: '说明', tip: '提示', warn: '注意' }[type];
        const body = renderBlocks(inner, state);
        out.push(
          '<aside class="callout callout-' + type + '" role="note">' +
            '<div class="callout-head">' +
              '<span class="callout-badge">' + badge + '</span>' +
              (title ? '<span class="callout-title">' + renderInline(title) + '</span>' : '') +
            '</div>' +
            '<div class="callout-body">' + body + '</div>' +
          '</aside>'
        );
        state.callouts += 1;
      }
      continue;
    }

    // 原始 HTML 块（hero / stats / cards / 开篇导语）
    const rawTag = rawHtmlStart(line);
    if (rawTag) {
      const block = [];
      let depth = 0;
      const openRe = new RegExp('<' + rawTag + '\\b', 'gi');
      const closeRe = new RegExp('</' + rawTag + '\\s*>', 'gi');
      while (i < lines.length) {
        const cur = lines[i];
        const opens = (cur.match(openRe) || []).length;
        const closes = (cur.match(closeRe) || []).length;
        depth += opens - closes;
        block.push(cur);
        i += 1;
        if (depth <= 0) break;
      }
      if (depth > 0) throw new Error('原始 HTML 块未闭合：<' + rawTag + '>');
      out.push(block.join('\n'));
      continue;
    }

    // 标题
    const hm = line.match(/^(#{2,6})\s+(.+?)\s*#*\s*$/);
    if (hm) {
      const level = hm[1].length;
      const text = hm[2];
      const plain = stripInlineMarkdown(text);
      const id = uniqueId(slugifyHeading(plain), state.usedIds);
      if (level <= 3) state.toc.push({ id: id, text: plain, level: level });
      out.push('<h' + level + ' id="' + escapeAttr(id) + '">' + renderInline(text) + '</h' + level + '>');
      i += 1;
      continue;
    }

    // 围栏代码块
    if (/^\x60{3}/.test(line.trim())) {
      const fence = line.trim().match(/^\x60+/)[0];
      const lang = line.trim().slice(fence.length).trim();
      const code = [];
      i += 1;
      let closed = false;
      while (i < lines.length) {
        if (lines[i].trim().startsWith(fence)) { closed = true; i += 1; break; }
        code.push(lines[i]);
        i += 1;
      }
      if (!closed) throw new Error('代码块未闭合');
      out.push('<pre class="code-block"><code' + (lang ? ' class="language-' + escapeAttr(lang) + '"' : '') + '>' + escapeHtml(code.join('\n')) + '</code></pre>');
      continue;
    }

    // 表格
    if (line.trim().startsWith('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const header = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      const cell = (tagName, value) => '<' + tagName + '>' + (value ? renderInline(value) : '&nbsp;') + '</' + tagName + '>';
      out.push(
        '<div class="table-wrap"><table><thead><tr>' +
          header.map((c) => cell('th', c)).join('') +
          '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + r.map((c) => cell('td', c)).join('') + '</tr>').join('') +
          '</tbody></table></div>'
      );
      state.tables += 1;
      continue;
    }

    // 列表
    const lm = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    if (lm) {
      const ordered = /\d/.test(lm[2]);
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
        if (m) {
          if (/\d/.test(m[2]) !== ordered) break;
          items.push(m[3].trim());
          i += 1;
        } else if (lines[i].trim() !== '' && /^\s{2,}/.test(lines[i]) && !isBlockStart(lines[i], lines[i + 1])) {
          items[items.length - 1] += ' ' + lines[i].trim();
          i += 1;
        } else {
          break;
        }
      }
      const tag = ordered ? 'ol' : 'ul';
      out.push('<' + tag + '>' + items.map((t) => '<li>' + renderInline(t) + '</li>').join('') + '</' + tag + '>');
      continue;
    }

    // 引用块
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ''));
        i += 1;
      }
      out.push('<blockquote class="md-quote"><p>' + renderInline(buf.join('\n')) + '</p></blockquote>');
      continue;
    }

    // 分隔线
    if (/^-{3,}$/.test(line.trim()) || /^\*{3,}$/.test(line.trim())) {
      out.push('<hr>');
      i += 1;
      continue;
    }

    // 段落
    const buf = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1])) {
      buf.push(lines[i].trim());
      i += 1;
    }
    if (buf.length) {
      out.push('<p>' + renderInline(buf.join('\n')) + '</p>');
    } else {
      // 理论上不会进入；防御性跳过，避免死循环
      out.push('<p>' + renderInline(lines[i].trim()) + '</p>');
      i += 1;
    }
  }
  return out.join('\n');
}

function loadPages() {
  const files = fs.readdirSync(PAGES_DIR).filter((f) => f.endsWith('.md')).sort();
  if (!files.length) throw new Error('src/pages 中没有 Markdown 页面');
  const pages = files.map((file) => {
    const source = fs.readFileSync(path.join(PAGES_DIR, file), 'utf8');
    const parsed = parseFrontmatter(source, file);
    const data = parsed.data;
    const slug = file.replace(/\.md$/, '');
    for (const key of ['title', 'nav', 'slug', 'order', 'kicker', 'description']) {
      if (data[key] === undefined || data[key] === '') {
        throw new Error(file + ' 缺少 front matter 字段：' + key);
      }
    }
    if (data.slug !== slug) throw new Error(file + ' 的 slug（' + data.slug + '）与文件名不一致');
    if (!Number.isInteger(data.order)) throw new Error(file + ' 的 order 必须是整数');
    return { file: file, slug: slug, order: data.order, title: String(data.title), nav: String(data.nav), kicker: String(data.kicker), description: String(data.description), body: parsed.body };
  });
  pages.sort((a, b) => a.order - b.order);
  const seenSlug = new Set();
  const seenOrder = new Set();
  for (const p of pages) {
    if (seenSlug.has(p.slug)) throw new Error('slug 重复：' + p.slug);
    if (seenOrder.has(p.order)) throw new Error('order 重复：' + p.order);
    seenSlug.add(p.slug);
    seenOrder.add(p.order);
  }
  return pages;
}

function renderNav(pages, currentSlug) {
  return pages.map((p) => {
    const current = p.slug === currentSlug;
    return '<a href="' + p.slug + '.html"' + (current ? ' class="active" aria-current="page"' : '') + '>' + escapeHtml(p.nav) + '</a>';
  }).join('\n');
}

function renderTocList(toc) {
  if (!toc.length) return '<p class="toc-empty">本页暂无小节。</p>';
  return '<ol class="toc-list">' + toc.map((h) =>
    '<li class="toc-item toc-level-' + h.level + '"><a href="#' + escapeAttr(h.id) + '">' + escapeHtml(h.text) + '</a></li>'
  ).join('') + '</ol>';
}

function renderPager(pages, index) {
  const prev = index > 0 ? pages[index - 1] : null;
  const next = index < pages.length - 1 ? pages[index + 1] : null;
  const prevHtml = prev
    ? '<a class="pager-link pager-prev" href="' + prev.slug + '.html"><span class="pager-dir">← 上一页</span><span class="pager-title">' + escapeHtml(prev.title) + '</span></a>'
    : '<span class="pager-spacer" aria-hidden="true"></span>';
  const nextHtml = next
    ? '<a class="pager-link pager-next" href="' + next.slug + '.html"><span class="pager-dir">下一页 →</span><span class="pager-title">' + escapeHtml(next.title) + '</span></a>'
    : '<span class="pager-spacer" aria-hidden="true"></span>';
  return '<nav class="pager" aria-label="相邻页面">' + prevHtml + nextHtml + '</nav>';
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// 页头装饰：确定性生成的协作星图（无文字、无外部资源、每页不同）
function constellationSvg(seed) {
  const rnd = mulberry32(seed * 7919 + 17);
  const pts = [];
  for (let i = 0; i < 24; i += 1) pts.push([40 + rnd() * 320, 40 + rnd() * 320]);
  const lines = [];
  const seen = new Set();
  for (let i = 0; i < pts.length; i += 1) {
    for (let j = i + 1; j < pts.length; j += 1) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < 92 && !seen.has(i + '-' + j)) { seen.add(i + '-' + j); lines.push([i, j]); }
    }
  }
  const arcs = [];
  for (let k = 0; k < 4; k += 1) {
    const a = Math.floor(rnd() * pts.length);
    const b = Math.floor(rnd() * pts.length);
    if (a !== b) arcs.push([a, b]);
  }
  const parts = ['<svg class="page-head-net" viewBox="0 0 400 400" aria-hidden="true" focusable="false">'];
  for (const [i, j] of lines) {
    parts.push('<line class="net-line" x1="' + pts[i][0].toFixed(1) + '" y1="' + pts[i][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '"/>');
  }
  for (const [i, j] of arcs) {
    const mx = (pts[i][0] + pts[j][0]) / 2 + (rnd() - 0.5) * 120;
    const my = (pts[i][1] + pts[j][1]) / 2 + (rnd() - 0.5) * 120;
    parts.push('<path class="net-arc" d="M' + pts[i][0].toFixed(1) + ' ' + pts[i][1].toFixed(1) + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + pts[j][0].toFixed(1) + ' ' + pts[j][1].toFixed(1) + '"/>');
  }
  pts.forEach((p, i) => {
    const cls = i % 5 === 0 ? 'net-dot net-dot-gold' : 'net-dot';
    const r = i % 5 === 0 ? 3 : 1.9 + (i % 3) * 0.5;
    parts.push('<circle class="' + cls + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + r.toFixed(1) + '"/>');
  });
  parts.push('</svg>');
  return parts.join('');
}

function footerNavHtml(pages) {
  return pages.map((p, i) => '<a href="' + p.slug + '.html"><span class="footer-link-no">' + String(i + 1).padStart(2, '0') + '</span>' + escapeHtml(p.nav) + '</a>').join('');
}

function headerHtml(pages, currentSlug, currentTitle) {
  const nav = renderNav(pages, currentSlug);
  const brandMark = config.brand && config.brand.mark ? config.brand.mark : '1+1';
  const latin = config.brand && config.brand.latin ? config.brand.latin : 'ourgoldbachproofs';
  const cjk = config.brand && config.brand.cjk ? config.brand.cjk : '百科';
  return [
    '<a class="skip-link" href="#main">跳到正文</a>',
    '<header class="site-header">',
    '  <div class="container header-inner">',
    '    <a class="brand" href="index.html" aria-label="' + escapeAttr(config.siteTitle) + ' 首页">',
    '      <span class="brand-mark" aria-hidden="true">' + escapeHtml(brandMark) + '</span>',
    '      <span class="brand-name"><span class="brand-our">' + escapeHtml(latin) + '</span><span class="brand-enc">' + escapeHtml(cjk) + '</span></span>',
    '    </a>',
    '    <nav class="site-nav" aria-label="主导航">' + nav + '</nav>',
    '    <div class="header-tools">',
    '      <button class="icon-btn" id="search-open" type="button" aria-label="搜索站内页面" aria-expanded="false" title="搜索（/）"><svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="btn-label">搜索</span></button>',
    '      <button class="icon-btn" id="theme-toggle" type="button" aria-label="切换到深色主题" aria-pressed="false" title="切换主题"><span class="theme-icon" aria-hidden="true">◐</span><span class="btn-label" id="theme-label">深色</span></button>',
    '      <button class="icon-btn menu-btn" id="menu-toggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobile-drawer"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></button>',
    '    </div>',
    '  </div>',
    '  <div class="read-progress" aria-hidden="true"><span id="read-progress-bar"></span></div>',
    '</header>',
    '<div class="mobile-drawer" id="mobile-drawer" hidden>',
    '  <nav class="mobile-nav" aria-label="移动端导航">' + nav + '</nav>',
    '</div>',
    '<div class="search-overlay" id="search-overlay" hidden>',
    '  <div class="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">',
    '    <div class="search-head"><h2 id="search-title">搜索本站</h2><button class="search-close" id="search-close" type="button" aria-label="关闭搜索">✕</button></div>',
    '    <label class="sr-only" for="search-input">搜索关键词</label>',
    '    <input id="search-input" class="search-input" type="search" placeholder="搜索页面、事件、人物或编号…" autocomplete="off" spellcheck="false">',
    '    <p class="search-hint">↑ ↓ 选择 · Enter 打开 · Esc 关闭 · 可在任意页面按 / 唤起</p>',
    '    <ul class="search-results" id="search-results" role="listbox" aria-label="搜索结果"></ul>',
    '  </div>',
    '</div>',
  ].join('\n');
}

function footerHtml(pages) {
  const license = config.license || {};
  return [
    '<footer class="site-footer">',
    '  <div class="container footer-grid">',
    '    <div class="footer-brand">',
    '      <a class="brand footer-logo" href="index.html"><span class="brand-mark" aria-hidden="true">' + escapeHtml((config.brand && config.brand.mark) || '1+1') + '</span><span class="brand-name"><span class="brand-our">' + escapeHtml((config.brand && config.brand.latin) || 'ourgoldbachproofs') + '</span><span class="brand-enc">' + escapeHtml((config.brand && config.brand.cjk) || '百科') + '</span></span></a>',
    '      <p class="footer-statement">' + escapeHtml(config.footerStatement || '') + '</p>',
    '      <p class="footer-note">本站由 OurGoldbachProofs 维护，记录我们的历程、成果与参与者。</p>',
    '    </div>',
    '    <nav class="footer-nav" aria-label="页脚导航">',
    '      <p class="footer-col-title">阅读本站</p>',
    '      <div class="footer-links">' + footerNavHtml(pages) + '</div>',
    '    </nav>',
    '    <div class="footer-meta">',
    '      <p><strong>资料快照</strong> ' + escapeHtml(config.snapshot || '') + ' · 动态核对至 ' + escapeHtml(config.verified || '') + '</p>',
    '      <p><strong>许可</strong> 正文 ' + escapeHtml(license.content || 'CC BY 4.0') + ' · 代码 ' + escapeHtml(license.code || 'MIT') + '</p>',
    '      <p><strong>署名</strong> ' + escapeHtml(license.author || '') + '</p>',
    '      <p class="footer-quote">哥德巴赫猜想仍是开放问题，我们的协作仍在继续。</p>',
    '    </div>',
    '  </div>',
    '  <div class="container footer-base">',
    '    <span>© 2026 OurGoldbachProofs</span>',
    '    <span class="footer-orn" aria-hidden="true">✦</span>',
    '    <span>1 + 1，仍在继续。</span>',
    '  </div>',
    '</footer>',
  ].join('\n');
}

function pageShell(page, pages, contentHtml, toc, index) {
  const isIndex = page.slug === 'index';
  const docTitle = isIndex ? page.title + ' · OurGoldbachProofs 自建百科' : page.title + ' · ' + config.siteTitle;
  const desc = escapeAttr(page.description);
  let mainContent;
  if (isIndex) {
    mainContent = '<main id="main" class="site-main"><div class="container index-wrap"><article class="prose home-prose">' + contentHtml + '</article></div></main>';
  } else {
    const tocList = renderTocList(toc);
    mainContent = [
      '<main id="main" class="site-main">',
      '  <section class="page-head">',
      '    ' + constellationSvg(index + 1),
      '    <span class="chapter-no" aria-hidden="true">' + String(index + 1).padStart(2, '0') + '</span>',
      '    <div class="container">',
      '      <p class="kicker"><span class="eyebrow-dot" aria-hidden="true"></span>' + escapeHtml(page.kicker) + '</p>',
      '      <h1>' + escapeHtml(page.title) + '</h1>',
      '      <p class="page-desc">' + escapeHtml(page.description) + '</p>',
      '      <p class="page-meta"><span class="meta-ch">第 ' + String(index + 1).padStart(2, '0') + ' 章 · 共 ' + String(pages.length).padStart(2, '0') + ' 章</span><span class="meta-ch">约 ' + (page.readMin || 1) + ' 分钟读完</span><span class="meta-ch">资料快照 ' + escapeHtml(config.snapshot || '') + ' · 核对至 ' + escapeHtml(config.verified || '') + '</span></p>',
      '    </div>',
      '  </section>',
      '  <div class="container layout">',
      '    <div class="main-col">',
      '      <details class="toc-mobile"><summary>本页目录</summary>' + tocList + '</details>',
      '      <article class="prose">' + contentHtml + '</article>',
      renderPager(pages, index),
      '    </div>',
      '    <aside class="toc-panel" aria-label="本页目录"><div class="toc-head">本页目录</div>' + tocList + '</aside>',
      '  </div>',
      '</main>',
    ].join('\n');
  }
  return [
    '<!doctype html>',
    '<html lang="' + escapeAttr(config.lang || 'zh-CN') + '" data-theme="' + escapeAttr(config.defaultTheme || 'light') + '">',
    '<head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + escapeHtml(docTitle) + '</title>',
    '<meta name="description" content="' + desc + '">',
    '<meta name="color-scheme" content="light dark">',
    '<meta name="generator" content="ourgoldbachproofs-encyclopedia static builder">',
    '<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">',
    '<script>try{var t=localStorage.getItem("enc-theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t);}catch(e){}</script>',
    '<link rel="stylesheet" href="assets/style.css">',
    '</head>',
    '<body class="page-' + page.slug + '">',
    headerHtml(pages, page.slug, page.title),
    mainContent,
    footerHtml(pages),
    '<script src="search-index.js" defer></script>',
    '<script src="assets/app.js" defer></script>',
    '</body>',
    '</html>',
  ].join('\n');
}

function build() {
  const pages = loadPages();
  const expected = Array.isArray(config.expectedPages) ? config.expectedPages : [];
  const actual = pages.map((p) => p.slug);
  if (expected.length && actual.join(',') !== expected.join(',')) {
    throw new Error('页面顺序与 site.config.json 的 expectedPages 不一致：' + actual.join(',') + ' vs ' + expected.join(','));
  }
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });

  for (const entry of fs.readdirSync(ASSETS_DIR, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    fs.copyFileSync(path.join(ASSETS_DIR, entry.name), path.join(DIST, 'assets', entry.name));
  }

  const searchIndex = [];
  const stats = { pages: 0, tables: 0, callouts: 0, chars: 0, outBytes: 0 };
  pages.forEach((page, idx) => {
    const state = { toc: [], usedIds: new Set(), tables: 0, callouts: 0 };
    let contentHtml;
    try {
      contentHtml = renderBlocks(page.body.split('\n'), state);
    } catch (err) {
      throw new Error(page.file + ': ' + err.message);
    }
    const bodyChars = page.body.replace(/\s+/g, '').length;
    page.readMin = Math.max(1, Math.round(bodyChars / 420));
    const html = pageShell(page, pages, contentHtml, state.toc, idx);
    fs.writeFileSync(path.join(DIST, page.slug + '.html'), html + '\n');
    stats.pages += 1;
    stats.tables += state.tables;
    stats.callouts += state.callouts;
    stats.chars += page.body.replace(/\s+/g, '').length;
    stats.outBytes += Buffer.byteLength(html, 'utf8');
    searchIndex.push({
      slug: page.slug,
      title: page.title,
      nav: page.nav,
      kicker: page.kicker,
      description: page.description,
      headings: state.toc.map((h) => ({ id: h.id, text: h.text, level: h.level })),
      text: plainTextFromHtml(contentHtml),
    });
    console.log('[build] ' + page.slug + '.html  (' + (page.slug === 'index' ? '首页' : page.title) + ', ' + html.length + ' chars, toc ' + state.toc.length + ')');
  });

  let searchJson = JSON.stringify(searchIndex);
  searchJson = searchJson.replace(/<\//g, '<\\/');
  fs.writeFileSync(path.join(DIST, 'search-index.js'), 'window.__ENC_SEARCH__ = ' + searchJson + ';\n');

  console.log('[build] 完成：' + stats.pages + ' 页；表格 ' + stats.tables + '；容器提示 ' + stats.callouts + '；正文字符（去空白）' + stats.chars + '；HTML 约 ' + stats.outBytes + ' B；搜索索引 ' + searchIndex.length + ' 页');
}

build();
