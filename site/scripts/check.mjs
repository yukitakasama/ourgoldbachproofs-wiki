#!/usr/bin/env node
// Validate the built site in dist/ : structure, navigation, internal links,
// anchors, local resources, file:// constraints, footnotes and search index.
// Usage: node scripts/check.mjs

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(fs.readFileSync(path.join(SITE_DIR, 'site.config.json'), 'utf8'));
function argValue(name, argv) {
  const idx = argv.indexOf(name);
  return idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith('--') ? argv[idx + 1] : null;
}
const distDir = path.resolve(SITE_DIR, argValue('--dist', process.argv.slice(2)) || config.outDir || 'dist');
const expected = Array.isArray(config.expectedPages) ? config.expectedPages.slice() : [];
const errors = [];
const warnings = [];
const stats = { links: 0, anchors: 0, external: 0, resources: 0, footnotes: 0, ids: 0 };

function fail(message) { errors.push(message); }
function warn(message) { warnings.push(message); }
function rel(p) { return path.relative(process.cwd(), p) || '.'; }
function decodeSafe(value) { try { return decodeURIComponent(value); } catch (err) { return value; } }

console.log('站点自检：' + rel(distDir) + '（快照：' + config.snapshotDate + '）');
if (!fs.existsSync(distDir)) {
  console.error('失败：输出目录不存在，请先运行 node scripts/build.mjs');
  process.exit(1);
}

// --------------------------------------------------------------- load HTML ----
const htmlFiles = fs.readdirSync(distDir).filter(function (f) { return f.toLowerCase().endsWith('.html'); }).sort();
if (!htmlFiles.length) {
  console.error('失败：dist/ 中没有 HTML 文件');
  process.exit(1);
}
const docs = new Map();
let parseErrors = 0;
for (const file of htmlFiles) {
  const html = fs.readFileSync(path.join(distDir, file), 'utf8');
  if (!html.trim().startsWith('<!DOCTYPE html>')) { fail(file + '：缺少 <!DOCTYPE html>'); parseErrors++; }
  const dom = new JSDOM(html);
  const doc = dom.window.document;
  const ids = new Map();
  doc.querySelectorAll('[id]').forEach(function (el) {
    const id = el.getAttribute('id');
    ids.set(id, (ids.get(id) || 0) + 1);
  });
  docs.set(file, { file: file, dom: dom, doc: doc, ids: ids, html: html });
}

// ------------------------------------------------------- expected page set ----
const slugsFromFiles = htmlFiles.map(function (f) { return f.replace(/\.html$/i, ''); });
if (expected.length) {
  expected.forEach(function (slug) {
    if (!docs.has(slug + '.html')) fail('缺少页面 ' + slug + '.html（front matter / expectedPages 要求 ' + expected.length + ' 页齐全）');
  });
  slugsFromFiles.forEach(function (slug) {
    if (!expected.includes(slug)) warn('存在未列入 expectedPages 的页面：' + slug + '.html');
  });
}
const order = expected.length ? expected.filter(function (s) { return docs.has(s + '.html'); }) : slugsFromFiles;

const REQUIRED_SELECTORS = [
  ['.site-header', '顶部站点栏'],
  ['.brand', '站名 brand'],
  ['#search-input', '搜索输入框'],
  ['#theme-toggle', '主题切换按钮'],
  ['#sidebar .nav-list', '左侧导航'],
  ['#main-content', '主内容区 main'],
  ['article.article', '文章容器'],
  ['.content', '正文容器'],
  ['.page-title', '页面标题'],
  ['.site-footer', '站点页脚'],
  ['#back-to-top', '回到顶部按钮']
];

// ------------------------------------------------------------ per page --------
for (const file of htmlFiles) {
  const entry = docs.get(file);
  const doc = entry.doc;
  const slug = file.replace(/\.html$/i, '');
  const isIndex = slug === 'index';

  // --- required structure ---
  REQUIRED_SELECTORS.forEach(function (pair) {
    if (!doc.querySelector(pair[0])) fail(file + '：缺少 ' + pair[1] + '（' + pair[0] + '）');
  });
  if (doc.documentElement.getAttribute('lang') !== (config.lang || 'zh-CN')) fail(file + '：<html lang> 应为 ' + (config.lang || 'zh-CN'));
  const title = (doc.querySelector('title') || {}).textContent || '';
  if (!title.trim()) fail(file + '：缺少 <title>');
  else if (!title.includes(config.siteTitle)) fail(file + '：<title> 未包含站名：' + title);
  const metaDesc = doc.querySelector('meta[name="description"]');
  if (!metaDesc || !(metaDesc.getAttribute('content') || '').trim()) fail(file + '：缺少 meta description');
  const generatorEl = doc.querySelector('meta[name="generator"]');
  const generator = generatorEl ? (generatorEl.getAttribute('content') || '') : '';
  if (generator !== config.siteTitle + ' static builder') fail(file + '：meta generator 应为 “' + config.siteTitle + ' static builder”，实际 “' + generator + '”');
  if (!doc.querySelector('meta[name="viewport"]')) fail(file + '：缺少 viewport meta');
  if (!doc.querySelector('meta[name="color-scheme"]')) fail(file + '：缺少 color-scheme meta');

  const brandText = (((doc.querySelector('.brand') || {}).textContent) || '').replace(/\s+/g, '');
  const brandExpected = String(config.siteTitle || '').replace(/\s+/g, '');
  if (!brandExpected || !brandText.includes(brandExpected)) fail(file + '：顶部站名不是 “' + config.siteTitle + '”');
  const bootScripts = Array.from(doc.querySelectorAll('script:not([src])')).map(function (s) { return s.textContent; }).join('\n');
  if (!bootScripts.includes('ogp-theme')) fail(file + '：缺少主题初始化内联脚本（防闪烁，localStorage 键 ogp-theme）');

  // --- stylesheet / scripts (must be local + relative) ---
  const headCss = doc.querySelector('link[rel="stylesheet"]');
  if (!headCss) fail(file + '：缺少样式表 link');
  else if (headCss.getAttribute('href') !== 'assets/style.css') fail(file + '：样式表 href 应为 assets/style.css，实际 ' + headCss.getAttribute('href'));
  ['assets/search-index.js', 'assets/app.js'].forEach(function (need) {
    const found = Array.from(doc.querySelectorAll('script[src]')).some(function (s) { return s.getAttribute('src') === need; });
    if (!found) fail(file + '：缺少脚本 ' + need);
  });

  // --- active nav link + order ---
  const navLinks = Array.from(doc.querySelectorAll('.nav-list a[href]'));
  const navHrefs = navLinks.map(function (a) { return a.getAttribute('href'); });
  if (order.length && navHrefs.join('|') !== order.map(function (s) { return s + '.html'; }).join('|')) {
    fail(file + '：左侧导航顺序与预期不一致：' + navHrefs.join(', '));
  }
  const active = doc.querySelectorAll('.nav-list a.is-active');
  if (active.length !== 1 || active[0].getAttribute('href') !== file) fail(file + '：左侧导航当前页高亮不正确（应唯一指向 ' + file + '）');
  const navCount = doc.querySelectorAll('.nav-list a').length;
  if (navCount !== order.length) fail(file + '：导航条目数 ' + navCount + ' ≠ 页面数 ' + order.length);

  // --- page header / meta / footer ---
  const pageTitle = (doc.querySelector('.page-title') || {}).textContent || '';
  if (!pageTitle.trim()) fail(file + '：页面标题为空');
  const kickerText = (((doc.querySelector('.page-kicker') || {}).textContent) || '').trim();
  if (isIndex) {
    if (kickerText !== '百科条目 · 首页') fail(file + '：首页 kicker 应为 “百科条目 · 首页”，实际 “' + kickerText + '”');
  } else if (!/^百科条目 · 第 \d+ 篇 \/ 共 \d+ 篇$/.test(kickerText) || !kickerText.endsWith('共 ' + order.length + ' 篇')) {
    fail(file + '：页面 kicker 文案不一致（应为“百科条目 · 第 N 篇 / 共 ' + order.length + ' 篇”），实际 “' + kickerText + '”');
  }
  const snapshotText = config.snapshotLabel;
  const metaText = (doc.querySelector('.page-meta') || {}).textContent || '';
  if (!metaText.includes(snapshotText)) fail(file + '：页面 meta 未包含“' + snapshotText + '”');
  const footerText = (doc.querySelector('.site-footer') || {}).textContent || '';
  ['CC BY 4.0', config.license.attribution, config.source.work, snapshotText].forEach(function (needle) {
    if (!footerText.includes(needle)) fail(file + '：页脚缺少“' + needle + '”');
  });
  if (!(doc.querySelector('.snapshot-note') || {}).textContent || !doc.querySelector('.snapshot-note').textContent.includes(snapshotText)) {
    fail(file + '：正文页脚缺少快照说明（“' + snapshotText + '”）');
  }
  if (!(doc.querySelector('.site-footer').textContent || '').includes(config.footerDisclaimer)) {
    warn(file + '：页脚未包含免责声明文字（可忽略）');
  }

  // --- pager (prev / next, follows expected order) ---
  const idx = order.indexOf(slug);
  if (idx >= 0) {
    const prevLink = doc.querySelector('.pager-link.prev');
    const nextLink = doc.querySelector('.pager-link.next');
    if (idx > 0) {
      if (!prevLink || prevLink.getAttribute('href') !== order[idx - 1] + '.html') fail(file + '：上一篇链接错误（应为 ' + order[idx - 1] + '.html）');
    } else if (prevLink) fail(file + '：首页不应有上一篇链接');
    if (idx < order.length - 1) {
      if (!nextLink || nextLink.getAttribute('href') !== order[idx + 1] + '.html') fail(file + '：下一篇链接错误（应为 ' + order[idx + 1] + '.html）');
    } else if (nextLink) fail(file + '：末页不应有下一篇链接');
  }

  // --- breadcrumb ---
  if (isIndex) {
    if (doc.querySelector('.breadcrumbs a')) fail(file + '：首页面包屑不应包含链接');
  } else if (!doc.querySelector('.breadcrumbs a[href="index.html"]')) {
    fail(file + '：面包屑缺少返回首页链接');
  }

  // --- TOC ---
  const tocCol = doc.querySelector('.toc-col');
  const tocInline = doc.querySelector('.toc-inline');
  if (tocCol) {
    if (!tocInline) fail(file + '：有右侧目录但缺少移动端折叠目录 .toc-inline');
    const tocHrefs = Array.from(doc.querySelectorAll('.toc-col .toc a[href^="#"]')).map(function (a) { return a.getAttribute('href'); });
    if (tocHrefs.length < 1) fail(file + '：右侧目录没有条目');
    if (new Set(tocHrefs).size !== tocHrefs.length) fail(file + '：右侧目录存在重复锚点');
  } else if (tocInline) {
    fail(file + '：有移动端目录但缺少右侧目录 .toc-col');
  }

  // --- ids & duplicates ---
  let dupIds = [];
  entry.ids.forEach(function (count, id) {
    stats.ids += count;
    if (count > 1) dupIds.push(id);
  });
  if (dupIds.length) fail(file + '：存在重复 id：' + dupIds.slice(0, 8).join(', '));

  // --- anchors ---
  const anchors = Array.from(doc.querySelectorAll('a[href]'));
  const mdLeftovers = [];
  for (const a of anchors) {
    stats.links++;
    const hrefRaw = a.getAttribute('href');
    const href = (hrefRaw == null ? '' : hrefRaw).trim();
    if (!href) { fail(file + '：存在空 href 的 <a>'); continue; }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(href) || href.startsWith('//')) {
      if (/^https?:/i.test(href)) {
        stats.external++;
        if (a.getAttribute('target') !== '_blank') fail(file + '：外链未设置 target=_blank：' + href.slice(0, 80));
        const relAttr = ' ' + (a.getAttribute('rel') || '') + ' ';
        if (!/ noopener /.test(relAttr) || !/ noreferrer /.test(relAttr)) fail(file + '：外链缺少 rel="noopener noreferrer"：' + href.slice(0, 80));
        // A bare URL auto-linked by linkify must not swallow trailing CJK
        // punctuation or prose: the visible URL must match the href target.
        const linkText = (a.textContent || '').trim();
        if (/^(?:https?:\/\/|www\.)/i.test(linkText)) {
          let decodedHref = href;
          try { decodedHref = decodeURI(href); } catch (err) { /* keep raw href */ }
          const variants = [linkText, 'http://' + linkText, 'https://' + linkText];
          if (!variants.includes(decodedHref)) {
            fail(file + '：外链可见文字与 href 不一致（疑似自动链接吞入标点或正文）：' + linkText.slice(0, 60) + ' → ' + href.slice(0, 100));
          }
        }
      }
      continue;
    }
    let targetPart = href;
    let hash = '';
    const hashIdx = href.indexOf('#');
    if (hashIdx >= 0) {
      targetPart = href.slice(0, hashIdx);
      hash = decodeSafe(href.slice(hashIdx + 1));
    }
    const queryIdx = targetPart.indexOf('?');
    if (queryIdx >= 0) targetPart = targetPart.slice(0, queryIdx);
    if (!targetPart) {
      if (hash) {
        stats.anchors++;
        if (!entry.ids.has(hash)) fail(file + '：页内锚点不存在 #' + hash);
      }
      continue;
    }
    if (/\.md$/i.test(targetPart)) mdLeftovers.push(href);
    if (targetPart.startsWith('/')) { fail(file + '：链接使用绝对路径，file:// 下不可用：' + href); continue; }
    const decoded = decodeSafe(targetPart).replace(/\\/g, '/');
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), decoded));
    if (resolved.startsWith('..')) { fail(file + '：链接指向 dist 之外：' + href); continue; }
    if (!fs.existsSync(path.join(distDir, resolved))) { fail(file + '：内部链接目标不存在：' + href + ' → ' + resolved); continue; }
    if (hash) {
      stats.anchors++;
      if (resolved.toLowerCase().endsWith('.html')) {
        const targetEntry = docs.get(resolved);
        if (!targetEntry) fail(file + '：链接目标未加载：' + resolved);
        else if (!targetEntry.ids.has(hash)) fail(file + '：跨页锚点不存在：' + href + '（' + resolved + ' 中没有 id="' + hash + '"）');
      }
    }
  }
  if (mdLeftovers.length) fail(file + '：存在未改写的 .md 链接：' + mdLeftovers.slice(0, 5).join(', '));

  // --- local resources referenced by HTML ---
  const resourceEls = Array.from(doc.querySelectorAll('script[src], link[href], img[src], source[src], video[src], audio[src], iframe[src], embed[src], object[data]'));
  for (const el of resourceEls) {
    let attrName = 'src';
    if (el.tagName === 'LINK') attrName = 'href';
    else if (el.tagName === 'OBJECT') attrName = 'data';
    const value = (el.getAttribute(attrName) || '').trim();
    if (!value) { fail(file + '：资源标签缺少 ' + attrName); continue; }
    if (/^data:/i.test(value)) continue;
    if (/^(https?:)?\/\//i.test(value)) { fail(file + '：引用了外部资源（离线站点不允许）：' + value); continue; }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value) && !/^file:/i.test(value)) { fail(file + '：不可识别的资源协议：' + value); continue; }
    if (value.startsWith('/')) { fail(file + '：资源使用绝对路径，file:// 下不可用：' + value); continue; }
    let p = value.split('#')[0].split('?')[0];
    p = decodeSafe(p);
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), p));
    if (!fs.existsSync(path.join(distDir, resolved))) { fail(file + '：本地资源不存在：' + value); continue; }
    stats.resources++;
  }
  // every image / media must have alt or be decorative; only warn
  doc.querySelectorAll('img:not([alt])').forEach(function (img) { warn(file + '：<img> 缺少 alt：' + img.getAttribute('src')); });

  // --- footnotes ---
  const footnoteRefs = Array.from(doc.querySelectorAll('sup.footnote-ref a[href^="#"]'));
  const footnoteItems = Array.from(doc.querySelectorAll('.footnote-item'));
  if (footnoteItems.length !== footnoteRefs.length && footnoteItems.length > 0) {
    // More refs than items can happen when one note is cited several times.
    const refTargets = new Set(footnoteRefs.map(function (a) { return a.getAttribute('href').slice(1); }));
    if (refTargets.size !== footnoteItems.length) fail(file + '：脚注引用与参考资料条目数量不匹配（' + footnoteRefs.length + ' 引用 / ' + footnoteItems.length + ' 条）');
  }
  footnoteItems.forEach(function (item, i) {
    stats.footnotes++;
    const id = item.getAttribute('id');
    if (!id) fail(file + '：第 ' + (i + 1) + ' 条脚注缺少 id');
    const backrefs = item.querySelectorAll('a.footnote-backref');
    if (!backrefs.length) fail(file + '：第 ' + (i + 1) + ' 条脚注缺少返回正文链接');
    backrefs.forEach(function (a) {
      const target = (a.getAttribute('href') || '').replace(/^#/, '');
      if (!entry.ids.has(target)) fail(file + '：脚注回链目标不存在 #' + target);
    });
  });
  footnoteRefs.forEach(function (a) {
    const target = (a.getAttribute('href') || '').replace(/^#/, '');
    if (!entry.ids.has(target)) fail(file + '：脚注引用目标不存在 #' + target);
    if (!a.closest('.footnote-item')) {
      const refId = a.getAttribute('id');
      if (!refId) fail(file + '：脚注引用缺少 id');
    }
  });
  if (footnoteItems.length && !doc.querySelector('#references')) fail(file + '：有脚注但缺少 #references 标题锚点');
  if (!footnoteItems.length && doc.querySelector('.footnotes')) fail(file + '：无脚注却有 .footnotes 容器');
  if (footnoteItems.length) {
    const tocRefs = doc.querySelectorAll('.toc a[href="#references"]');
    if (!tocRefs.length) fail(file + '：有脚注但目录未包含“参考资料”');
  }

  // --- content sanity ---
  const contentText = ((doc.querySelector('.content') || {}).textContent || '').replace(/\s+/g, ' ').trim();
  if (contentText.length < 30) fail(file + '：正文内容过短（' + contentText.length + ' 字符）');
  const contentClone = doc.querySelector('.content').cloneNode(true);
  contentClone.querySelectorAll('code, pre').forEach(function (n) { n.remove(); });
  const rawText = (contentClone.textContent || '').replace(/\s+/g, ' ');
  if (/:::/.test(rawText)) warn(file + '：正文中残留 ::: 标记，请检查容器语法是否闭合');
  if (/\{\{[^}]+\}\}/.test(rawText)) warn(file + '：正文中疑似残留模板占位符 {{...}}');

  // --- external links should include a host; avoid relative oddities ---
  anchors.forEach(function (a) {
    const href = (a.getAttribute('href') || '').trim();
    if (/^https?:\/\//i.test(href) && !/^https?:\/\/[^\s/]+/i.test(href)) fail(file + '：外链格式异常：' + href);
  });
}

// ------------------------------------------------------ search index check ----
const indexFile = path.join(distDir, 'assets', 'search-index.js');
let searchPayload = null;
if (!fs.existsSync(indexFile)) {
  fail('缺少搜索索引 assets/search-index.js');
} else {
  const code = fs.readFileSync(indexFile, 'utf8');
  const sandbox = { window: {} };
  try {
    vm.runInNewContext(code, sandbox, { timeout: 3000 });
    searchPayload = sandbox.window.__OGP_SEARCH__;
  } catch (err) {
    fail('search-index.js 无法执行：' + err.message);
  }
  if (!searchPayload || !Array.isArray(searchPayload.pages)) {
    fail('search-index.js 未定义 window.__OGP_SEARCH__.pages');
  } else {
    const seen = new Set();
    for (const entry of searchPayload.pages) {
      if (!entry || typeof entry.slug !== 'string') { fail('搜索索引条目缺少 slug'); continue; }
      if (seen.has(entry.slug)) fail('搜索索引重复页面：' + entry.slug);
      seen.add(entry.slug);
      const target = entry.url;
      if (!target || !docs.has(target)) { fail('搜索索引指向不存在的页面：' + target); continue; }
      if (!entry.title || !String(entry.title).trim()) fail('搜索索引 ' + entry.slug + ' 缺少 title');
      if (!entry.text || String(entry.text).length < 20) fail('搜索索引 ' + entry.slug + ' 正文过短，无法搜索');
      if (!Array.isArray(entry.headings)) fail('搜索索引 ' + entry.slug + ' 缺少 headings 数组');
      const pageEntry = docs.get(target);
      const tocTexts = Array.from(pageEntry.doc.querySelectorAll('.toc-col .toc a[href^="#"]'))
        .filter(function (a) {
          const h = a.getAttribute('href');
          return h !== '#top' && h !== '#references';
        })
        .map(function (a) { return (a.textContent || '').trim(); });
      if (Array.isArray(entry.headings) && entry.headings.length !== tocTexts.length) {
        fail('搜索索引 ' + entry.slug + ' 的 headings 数（' + entry.headings.length + '）与页面目录条目数（' + tocTexts.length + '）不一致');
      } else if (Array.isArray(entry.headings)) {
        tocTexts.forEach(function (text) {
          if (!entry.headings.includes(text)) fail('搜索索引 ' + entry.slug + ' 缺少目录项：' + text);
        });
      }
    }
    docs.forEach(function (page, target) {
      if (!seen.has(target.replace(/\.html$/i, ''))) fail('搜索索引未覆盖页面：' + target);
    });
    if (searchPayload.siteTitle !== config.siteTitle) fail('搜索索引 siteTitle 与配置不一致');
    if (searchPayload.snapshotLabel !== config.snapshotLabel) fail('搜索索引 snapshotLabel 与配置不一致');
  }
}

// ------------------------------------------------------------ static checks ---
function readAsset(name) {
  const p = path.join(distDir, 'assets', name);
  if (!fs.existsSync(p)) { fail('缺少资源 assets/' + name); return ''; }
  return fs.readFileSync(p, 'utf8');
}
const css = readAsset('style.css');
const appJs = readAsset('app.js');
const favicon = readAsset('favicon.svg');

if (css.length < 8000) fail('style.css 过短（' + css.length + ' 字节），样式可能不完整');
if (!css.includes('[data-theme="dark"]')) fail('style.css 缺少深色主题样式');
if (!/prefers-color-scheme/.test(appJs)) fail('app.js 缺少跟随系统主题的逻辑（prefers-color-scheme）');
if (!/localStorage/.test(appJs)) fail('app.js 未使用 localStorage 保存主题');
if (/@import\s/.test(css)) fail('style.css 使用了 @import（会引入额外请求/外链）');
if (/url\(\s*['"]?https?:/i.test(css)) fail('style.css 引用了外部 url() 资源');
if (/\bfetch\s*\(/.test(appJs)) fail('app.js 使用了 fetch（file:// 离线站点不允许）');
if (/XMLHttpRequest/.test(appJs)) fail('app.js 使用了 XMLHttpRequest（file:// 离线站点不允许）');
if (!/__OGP_SEARCH__/.test(appJs)) fail('app.js 未读取本地搜索索引 window.__OGP_SEARCH__');
if (!/ogp-theme/.test(appJs)) fail('app.js 未处理主题存储键 ogp-theme');
if (!/<svg/.test(favicon)) fail('favicon.svg 无效');
if (appJs.includes('src="http') || appJs.includes('href="http')) fail('app.js 中疑似硬编码外部资源');
// static file list: no markdown or node junk should end up in dist
const distFiles = [];
(function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (ent) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full);
    else distFiles.push(path.relative(distDir, full).replace(/\\/g, '/'));
  });
})(distDir);
distFiles.forEach(function (f) {
  if (/\.md$/i.test(f)) fail('dist 中不应出现 Markdown 源文件：' + f);
  if (/^node_modules\//.test(f)) fail('dist 中不应包含 node_modules');
});
['index.html', 'assets/style.css', 'assets/app.js', 'assets/search-index.js', 'assets/favicon.svg'].forEach(function (need) {
  if (!distFiles.includes(need)) fail('dist 缺少必要文件：' + need);
});
if (!distFiles.some(function (f) { return /\.html$/.test(f); })) fail('dist 没有 HTML 页面');
// files referenced by CSS (url(...)) other than data: should exist
const cssUrls = [];
const urlRe = /url\(\s*['"]?([^'")]+)['"]?\s*\)/g;
let m;
while ((m = urlRe.exec(css)) !== null) {
  const u = m[1].trim();
  if (!u || /^data:/i.test(u)) continue;
  cssUrls.push(u);
  if (/^https?:\/\//i.test(u) || u.startsWith('//')) { fail('style.css 引用了外部资源：' + u); continue; }
  const clean = u.split('#')[0].split('?')[0];
  if (!fs.existsSync(path.join(distDir, 'assets', clean))) fail('style.css 引用的资源不存在：' + u);
}

// ---------------------------------------------------------------- summary -----
console.log('页面：' + htmlFiles.length + ' 个；链接：' + stats.links + ' 个（其中外链 ' + stats.external + '）；锚点：' + stats.anchors + ' 个；本地资源：' + stats.resources + ' 个；脚注：' + stats.footnotes + ' 条；id 总数：' + stats.ids);
console.log('页面列表：' + slugsFromFiles.join(', '));
if (searchPayload && Array.isArray(searchPayload.pages)) {
  console.log('搜索索引：' + searchPayload.pages.length + ' 页；' + searchPayload.pages.map(function (p) { return p.slug + '(' + p.text.length + '字)'; }).join(', '));
}
if (warnings.length) {
  console.log('警告 ' + warnings.length + ' 条：');
  warnings.slice(0, 40).forEach(function (w) { console.log('  [warn] ' + w); });
  if (warnings.length > 40) console.log('  ... 另有 ' + (warnings.length - 40) + ' 条');
}
if (errors.length) {
  console.error('失败 ' + errors.length + ' 项：');
  errors.slice(0, 100).forEach(function (e) { console.error('  ✗ ' + e); });
  if (errors.length > 100) console.error('  ... 另有 ' + (errors.length - 100) + ' 项');
  process.exit(1);
}
console.log('自检通过：结构、导航、内部链接、锚点、本地资源、脚注与搜索索引均正常。');
