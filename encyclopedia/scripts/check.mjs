#!/usr/bin/env node
// ourgoldbachproofs百科 — structural + isolation checks (zero dependencies).
// Usage: node scripts/check.mjs   (run after scripts/build.mjs)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './lib/frontmatter.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const PAGE_DIR = path.join(SRC, 'pages');
const DIST = path.join(ROOT, 'dist');

const errors = [];
const fail = (msg) => errors.push(msg);

// 去防御化：自建百科以第一视角正向记述，以下词汇与标记不应再出现在页面中。
const DEFENSIVE_WORDS = [
  '项目方口径', '项目方自建', '项目方自述', '据项目方', '待核实', 'Wikimedia', '维基媒体', '维基百科',
  '独立第三方', '笔误', '草稿', '口径', '更正记录', '更正说明', '两层信息', '免责', '不裁判', '不作结论',
  '未经独立核实', '未独立核实', '未见公开预印本', '隔离',
];
function firstDefensive(text) {
  const lower = text.toLowerCase();
  return DEFENSIVE_WORDS.find((w) => lower.includes(w.toLowerCase())) || null;
}

function walk(dir, base = dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const abs = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(abs, base, out);
    else out.push(path.relative(base, abs).split(path.sep).join('/'));
  }
  return out;
}
function readMaybe(p) {
  try { return fs.readFileSync(p, 'utf8'); } catch { return null; }
}
function isStr(v) { return typeof v === 'string' && v.trim().length > 0; }

// ---------- 1. config ----------
let config = null;
try {
  config = JSON.parse(fs.readFileSync(path.join(SRC, 'site.config.json'), 'utf8'));
} catch (e) {
  fail('src/site.config.json 无法解析: ' + e.message);
}
const expected = Array.isArray(config?.expectedPages) ? config.expectedPages : [];
if (expected.length === 0) fail('site.config.json expectedPages 为空');
const themeKey = config?.themeStorageKey || '';
if (!isStr(config?.siteTitle)) fail('site.config.json siteTitle 缺失');
if (!/百科$/.test(config?.siteTitle || '')) fail('siteTitle 应以「百科」结尾');
if (!isStr(config?.brand?.latin) || !isStr(config?.brand?.cjk)) fail('brand.latin / brand.cjk 缺失');
if (!isStr(themeKey)) fail('themeStorageKey 缺失');
if (!isStr(config?.snapshot) || !isStr(config?.verified)) fail('snapshot / verified 日期缺失');
if (!isStr(config?.footerStatement)) {
  fail('footerStatement 缺失');
} else {
  if (!config.footerStatement.includes('OurGoldbachProofs') || !config.footerStatement.includes('百科')) fail('footerStatement 应写明本站是 OurGoldbachProofs 自建百科');
  const hit = firstDefensive(config.footerStatement);
  if (hit) fail('footerStatement 不应包含防御性表述「' + hit + '」');
}
if (!isStr(config?.tagline)) fail('tagline 缺失');
else {
  const hit = firstDefensive(config.tagline);
  if (hit) fail('tagline 不应包含防御性表述「' + hit + '」');
}
if (!isStr(config?.license?.content) || !isStr(config?.license?.code)) fail('license.content / license.code 缺失');

// ---------- 2. source pages ----------
const FIELDS = ['title', 'nav', 'slug', 'order', 'kicker', 'description'];
const ALLOWED_CONTAINERS = new Set(['story', 'project', 'note', 'tip', 'warn', 'quote']);
const pageFiles = fs.existsSync(PAGE_DIR) ? fs.readdirSync(PAGE_DIR).filter((f) => f.endsWith('.md')).sort() : [];
const pages = new Map();
const seenTitles = new Map();
const seenNavs = new Map();
const seenOrders = new Map();

for (const file of pageFiles) {
  const source = readMaybe(path.join(PAGE_DIR, file)) || '';
  const base = file.replace(/\.md$/, '');
  let parsed;
  try {
    parsed = parseFrontmatter(source, file);
  } catch (e) {
    fail('源码 front matter 错误: ' + e.message);
    continue;
  }
  const data = parsed.data;
  for (const f of FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(data, f)) fail(file + ': 缺少 front matter 字段 ' + f);
  }
  for (const k of Object.keys(data)) {
    if (!FIELDS.includes(k)) fail(file + ': 未知 front matter 字段 ' + k);
  }
  for (const f of ['title', 'nav', 'slug', 'kicker', 'description']) {
    if (!isStr(data[f])) fail(file + ': 字段 ' + f + ' 应为非空字符串');
  }
  if (data.slug !== base) fail(file + ': slug 必须与文件名一致（期望 ' + base + '，实际 ' + data.slug + '）');
  const order = data.order;
  if (!Number.isInteger(order)) fail(file + ': order 应为整数');
  const expectedOrder = expected.indexOf(base) + 1;
  if (expected.indexOf(base) === -1) fail(file + ': 不在 expectedPages 中');
  else if (order !== expectedOrder) fail(file + ': order 应为 ' + expectedOrder + '（按 expectedPages 顺序），实际 ' + order);
  if (isStr(data.title)) {
    if (seenTitles.has(data.title)) fail(file + ': title 与 ' + seenTitles.get(data.title) + ' 重复');
    seenTitles.set(data.title, file);
  }
  if (isStr(data.nav)) {
    if (seenNavs.has(data.nav)) fail(file + ': nav 与 ' + seenNavs.get(data.nav) + ' 重复');
    seenNavs.set(data.nav, file);
  }
  if (Number.isInteger(order)) {
    if (seenOrders.has(order)) fail(file + ': order ' + order + ' 与 ' + seenOrders.get(order) + ' 重复');
    seenOrders.set(order, file);
  }

  const body = parsed.body;
  if (/^#\s+/m.test(body)) fail(file + ': 正文不得使用 Markdown H1（标题由 frontmatter 生成）');
  // 去防御化扫描（源码 + front matter 文本）
  const sourceText = [data.title, data.nav, data.kicker, data.description, body].map((v) => String(v == null ? '' : v)).join('\n');
  const tagSpan = sourceText.match(/<span[^>]*class="[^"]*\btag\b[^"]*"[^>]*>/);
  if (tagSpan) fail(file + ': 去防御化：仍有行内标签 ' + tagSpan[0]);
  const legacyContainer = sourceText.match(/:::\s*(project|warn)\b/);
  if (legacyContainer) fail(file + ': 去防御化：仍使用 :::' + legacyContainer[1]);
  const srcHit = firstDefensive(sourceText);
  if (srcHit) fail(file + ': 去防御化：出现防御性表述「' + srcHit + '」');
  // Container balance.
  const stack = [];
  body.split('\n').forEach((line, i) => {
    const open = line.match(/^:::([A-Za-z]+)\s*(.*)$/);
    if (open) {
      const type = open[1].toLowerCase();
      if (!ALLOWED_CONTAINERS.has(type)) fail(file + ':' + (i + 1) + ' 未知容器 :::' + open[1]);
      if (type === 'project' || type === 'warn') fail(file + ':' + (i + 1) + ' 去防御化：不再使用 :::' + type + '，请改用 :::story / :::note / :::tip / :::quote');
      if (/:{3,}/.test(open[2])) fail(file + ':' + (i + 1) + ' 容器头尾同行写法不支持');
      stack.push({ type, line: i + 1 });
      return;
    }
    if (/^:::\s*$/.test(line)) {
      if (!stack.length) fail(file + ':' + (i + 1) + ' 多余的 ::: 结束行');
      else stack.pop();
      return;
    }
    if (/^:::/.test(line)) fail(file + ':' + (i + 1) + ' 无法解析的容器标记');
  });
  for (const open of stack) fail(file + ':' + open.line + ' 容器 :::' + open.type + ' 未闭合');

  // Raw path escapes in markdown link targets and inline HTML href/src.
  const targets = [];
  for (const m of body.matchAll(/\]\(([^)\s]+)/g)) targets.push({ at: 'markdown', value: m[1] });
  for (const m of body.matchAll(/\b(?:href|src)="([^"]*)"/g)) targets.push({ at: 'html', value: m[1] });
  for (const t of targets) {
    const v = t.value;
    if (/^https?:\/\//i.test(v) || v.startsWith('#') || v.startsWith('mailto:')) continue;
    if (v.startsWith('http://')) fail(file + ': 禁止 http:// 外链 ' + v);
    if (/(^|\/)\.\.\//.test(v)) fail(file + ': 禁止上跳路径 ' + v);
    if (/(^|\/)(wikimedia|content|research|site)\//.test(v)) fail(file + ': 检测到跨版本路径引用 ' + v);
    if (v.startsWith('/')) fail(file + ': 禁止站点根绝对路径 ' + v);
  }
  // Strip external URLs first: a GitHub URL such as .../research/checkpoint/proof.md
  // is an external link, not a reference to another version directory in this repo.
  const bodyNoUrls = body.replace(/https?:\/\/[^\s)\]"'<>]+/g, '');
  if (/(wikimedia|content|research|site)\/[A-Za-z0-9_./-]+\.(md|html|js|json|css)/.test(bodyNoUrls)) {
    fail(file + ': 正文疑似引用其他版本文件路径');
  }

  pages.set(base, { file, data, body });
}
for (const slug of expected) {
  if (!pages.has(slug)) fail('缺少页面: ' + slug + '.md（expectedPages 要求）');
}
for (const file of pageFiles) {
  const base = file.replace(/\.md$/, '');
  if (expected.indexOf(base) === -1) fail('存在 expectedPages 之外的页面: ' + file);
}

// ---------- 3. dist asset parity ----------
const srcAssets = fs.existsSync(path.join(SRC, 'assets')) ? walk(path.join(SRC, 'assets')) : [];
for (const rel of srcAssets) {
  const s = readMaybe(path.join(SRC, 'assets', rel));
  const d = readMaybe(path.join(DIST, 'assets', rel));
  if (d === null) fail('dist/assets/' + rel + ' 缺失（请运行 build）');
  else if (s !== d) fail('dist/assets/' + rel + ' 与 src/assets 不一致（请运行 build）');
}
const distAssets = fs.existsSync(path.join(DIST, 'assets')) ? walk(path.join(DIST, 'assets')) : [];
for (const rel of distAssets) {
  if (!srcAssets.includes(rel)) fail('dist/assets/' + rel + ' 没有对应的 src/assets 来源');
}
for (const need of ['assets/style.css', 'assets/app.js', 'assets/favicon.svg']) {
  if (!distAssets.includes(need.replace(/^assets\//, ''))) fail('缺少资源 ' + need + '（请运行 build）');
}

// CSS isolation.
const css = readMaybe(path.join(DIST, 'assets', 'style.css'));
if (css) {
  if (/@import\b/i.test(css)) fail('style.css 禁止 @import');
  if (/url\(\s*['"]?(?:https?:)?\/\//i.test(css)) fail('style.css 禁止外部资源 URL');
  if (/\.\.\//.test(css)) fail('style.css 禁止上跳路径');
  if (/(wikimedia|content|research|site)\//i.test(css)) fail('style.css 禁止引用其他版本目录');
  if (/@font-face\b/i.test(css)) fail('style.css 不使用外部字体 @font-face');
}

// ---------- 4. rendered pages ----------
const stats = { pages: 0, internalLinks: 0, externalLinks: 0, anchors: 0, ids: 0, tables: 0, callouts: 0, story: 0, tags: 0, chars: 0 };
const idsByPage = new Map();
const linksByPage = new Map();
const resourceSet = new Set();

function collectIds(html) {
  const set = new Set();
  const dup = [];
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
    if (set.has(m[1])) dup.push(m[1]);
    set.add(m[1]);
  }
  return { set, dup };
}
function localTargetExists(distPath) {
  const target = path.resolve(DIST, distPath);
  if (!target.startsWith(DIST + path.sep) && target !== DIST) return false;
  return fs.existsSync(target);
}

for (const slug of expected) {
  const html = readMaybe(path.join(DIST, slug + '.html'));
  if (html === null) { fail('dist/' + slug + '.html 缺失（请运行 build）'); continue; }
  if (html.length < 3000) fail('dist/' + slug + '.html 内容过短');
  const chars = (html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length);
  stats.chars += chars;
  stats.pages += 1;
  stats.tables += (html.match(/<table\b/g) || []).length;
  stats.callouts += (html.match(/<aside class="callout\b/g) || []).length;
  stats.story += (html.match(/<aside class="callout callout-story"/g) || []).length;
  stats.tags += (html.match(/<span class="tag\b/g) || []).length;

  const expectTitle = pages.get(slug)?.data?.title;
  if (!/^<!doctype html>/i.test(html)) fail(slug + '.html 缺少 doctype');
  if (!html.includes('<html lang="zh-CN"')) fail(slug + '.html 缺少 lang="zh-CN"');
  if (!html.includes('name="viewport"')) fail(slug + '.html 缺少 viewport');
  if (!html.includes('name="generator" content="ourgoldbachproofs-encyclopedia')) fail(slug + '.html 缺少 generator 标记');
  const titleTag = html.match(/<title>([^<]*)<\/title>/);
  const expectedTitleTag = slug === 'index' ? (config.siteTitle + ' · ' + (config.tagline || '')) : (expectTitle + ' · ' + config.siteTitle);
  if (!titleTag) fail(slug + '.html 缺少 <title>');
  else if (slug === 'index' && !titleTag[1].startsWith(config.siteTitle)) fail('index.html title 应以站点名开头，实际 ' + titleTag[1]);
  else if (slug === 'index' && !titleTag[1].endsWith('· OurGoldbachProofs 自建百科')) fail('index.html title 应以「· OurGoldbachProofs 自建百科」结尾，实际 ' + titleTag[1]);
  else if (slug !== 'index' && expectTitle && titleTag[1] !== expectedTitleTag) fail(slug + '.html title 不匹配: 期望 ' + expectedTitleTag + '，实际 ' + titleTag[1]);
  if (!html.includes('<header class="site-header">')) fail(slug + '.html 缺少站点顶栏');
  if (!html.includes('<footer class="site-footer">')) fail(slug + '.html 缺少页脚');
  if (!html.includes('<main id="main"')) fail(slug + '.html 缺少主内容区');
  if (!html.includes('class="skip-link"')) fail(slug + '.html 缺少跳转正文链接');
  if (!html.includes(config.brand.latin) || !html.includes(config.brand.cjk)) fail(slug + '.html 品牌文本缺失');
  if (!html.includes(config.footerStatement)) fail(slug + '.html 页脚缺少站点声明（footerStatement）');
  if (!html.includes('本站由 OurGoldbachProofs 维护')) fail(slug + '.html 页脚缺少 OurGoldbachProofs 归属句');
  if (!html.includes('哥德巴赫猜想仍是开放问题，我们的协作仍在继续')) fail(slug + '.html 页脚缺少开放问题的正向事实句');
  if (!html.includes('我们') && !html.includes('OurGoldbachProofs')) fail(slug + '.html 缺少第一视角（「我们」/ OurGoldbachProofs）');
  if ((slug === 'index' || slug === 'sources') && !html.includes('我们')) fail(slug + '.html 应包含第一视角「我们」');
  // 去防御化扫描（可见文本 + 原始标记）
  const visible = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-zA-Z#0-9]+;/g, ' ');
  const distHit = firstDefensive(visible);
  if (distHit) fail(slug + '.html 去防御化：输出文本出现防御性表述「' + distHit + '」');
  if (/<span[^>]*class="[^"]*\btag\b/.test(html)) fail(slug + '.html 去防御化：仍有行内标签 span.tag');
  if (/<aside class="callout callout-(project|warn)\b/.test(html)) fail(slug + '.html 去防御化：仍有 project/warn 容器');

  // Header navigation completeness.
  const headerMatch = html.match(/<header class="site-header">[\s\S]*?<\/header>/);
  const header = headerMatch ? headerMatch[0] : '';
  if (header) {
    for (const s of expected) {
      if (!header.includes('href="' + s + '.html"')) fail(slug + '.html 顶栏缺少导航链接 ' + s + '.html');
    }
    const active = header.match(/<a href="([^"]+\.html)" class="active" aria-current="page">/g) || [];
    if (active.length !== 1) fail(slug + '.html 顶栏 active 导航应恰好 1 个，实际 ' + active.length);
    else if (!active[0].includes('href="' + slug + '.html"')) fail(slug + '.html 顶栏 active 指向错误: ' + active[0]);
  }

  // Layout structure.
  if (slug === 'index') {
    if (!html.includes('<section class="hero">')) fail('index.html 缺少 hero');
    if (html.includes('<section class="page-head">')) fail('index.html 不应输出默认 page-head');
    const statsCount = (html.match(/<div class="stat">/g) || []).length;
    const cardCount = (html.match(/<a class="card\b/g) || []).length;
    if (statsCount < 6) fail('index.html 关键数字（.stat）不足 6 个: ' + statsCount);
    if (cardCount < 8) fail('index.html 导航卡片（.card）不足 8 张: ' + cardCount);
    if (!/<a class="btn primary" href="history\.html">/.test(html)) fail('index.html 缺少主按钮历史页链接');
  } else {
    if ((html.match(/<section class="page-head">/g) || []).length !== 1) fail(slug + '.html 应恰好有 1 个 page-head');
    if ((html.match(/<h1\b/g) || []).length !== 1) fail(slug + '.html 应恰好有 1 个 h1');
    const h2 = (html.match(/<h2 id="/g) || []).length;
    if (h2 < 3) fail(slug + '.html 正文 H2 少于 3 个: ' + h2);
    if (!html.includes('<aside class="toc-panel"')) fail(slug + '.html 缺少桌面 TOC');
    if (!html.includes('<details class="toc-mobile">')) fail(slug + '.html 缺少移动 TOC');
    if (!html.includes('<article class="prose">')) fail(slug + '.html 缺少正文容器');
    if (!html.includes('<nav class="pager"')) fail(slug + '.html 缺少上下页导航');
  }
  if (html.includes(':::')) fail(slug + '.html 仍有未解析的 ::: 标记');
  if (/^---\s*$/m.test(html)) fail(slug + '.html 疑似残留 front matter 分隔行');
  if (/<script\b[^>]*\bsrc="https?:/i.test(html)) fail(slug + '.html 禁止外部脚本');
  if (/<link\b[^>]*\bhref="https?:/i.test(html)) fail(slug + '.html 禁止外部样式/字体/图标');
  if (/<img\b[^>]*\bsrc="https?:/i.test(html)) fail(slug + '.html 禁止外部图片');

  // Duplicate IDs.
  const { set: idSet, dup } = collectIds(html);
  for (const id of dup) fail(slug + '.html id 重复: ' + id);
  idsByPage.set(slug, idSet);
  stats.ids += idSet.size;

  // All hrefs.
  const links = [];
  for (const m of html.matchAll(/<a\b[^>]*?\bhref="([^"]*)"[^>]*>/g)) {
    const tag = m[0];
    const href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('http://')) fail(slug + '.html 禁止 http:// 链接: ' + href);
    if (href.startsWith('//')) fail(slug + '.html 禁止协议相对链接: ' + href);
    if (/^https?:\/\//i.test(href)) {
      stats.externalLinks += 1;
      if (!/\btarget="_blank"/.test(tag)) fail(slug + '.html 外链缺少 target="_blank": ' + href);
      if (!/\brel="[^"]*noopener/.test(tag)) fail(slug + '.html 外链缺少 rel noopener: ' + href);
      if (!/^https:\/\//.test(href)) fail(slug + '.html 外链必须为 https: ' + href);
      links.push({ kind: 'external', href });
      continue;
    }
    if (href.startsWith('mailto:')) { fail(slug + '.html 不应包含邮箱链接: ' + href); continue; }
    if (href === '') { fail(slug + '.html 存在空 href'); continue; }
    if (href.startsWith('/')) { fail(slug + '.html 禁止站点根绝对路径: ' + href); continue; }
    if (/(^|\/)\.\.\//.test(href)) { fail(slug + '.html 禁止上跳路径: ' + href); continue; }
    if (/(^|\/)(wikimedia|content|research|site)\//.test(href)) fail(slug + '.html 跨版本路径引用: ' + href);
    if (href.startsWith('#')) {
      links.push({ kind: 'anchor', target: slug, anchor: href.slice(1), href });
      continue;
    }
    const [pathPart, anchor] = href.split('#');
    links.push({ kind: 'internal', target: pathPart, anchor, href });
  }
  linksByPage.set(slug, links);

  // src/href assets.
  for (const m of html.matchAll(/<(script|img|source|iframe|link)\b[^>]*?\b(?:src|href)="([^"]*)"[^>]*>/gi)) {
    const tag = m[1].toLowerCase();
    const value = m[2];
    if (/^https?:\/\//i.test(value) || value.startsWith('//')) {
      fail(slug + '.html 禁止外部资源 <' + tag + '>: ' + value);
      continue;
    }
    if (tag === 'link') {
      if (value === 'assets/style.css' || value === 'assets/favicon.svg') { resourceSet.add(value); continue; }
      if (value.startsWith('#')) continue;
      fail(slug + '.html 出现未允许的 <link>: ' + value);
      continue;
    }
    if (tag === 'script') {
      if (value === 'search-index.js' || value === 'assets/app.js') { resourceSet.add(value); continue; }
      fail(slug + '.html 出现未允许的脚本: ' + value);
      continue;
    }
    fail(slug + '.html 不应内嵌外部/媒体资源 <' + tag + '>: ' + value);
    if (!localTargetExists(value)) fail(slug + '.html 资源不存在: ' + value);
  }
}

// Resolve links and anchors across pages.
for (const [slug, links] of linksByPage.entries()) {
  for (const l of links) {
    if (l.kind === 'external') continue;
    if (l.kind === 'anchor') {
      if (!idsByPage.get(slug)?.has(l.anchor)) fail(slug + '.html 页内锚点不存在: #' + l.anchor);
      else { stats.internalLinks += 1; stats.anchors += 1; }
      continue;
    }
    if (l.kind === 'internal') {
      if (!localTargetExists(l.target)) { fail(slug + '.html 内链目标不存在: ' + l.target); continue; }
      stats.internalLinks += 1;
      if (l.anchor) {
        const targetSlug = l.target.replace(/\.html$/, '');
        const ids = idsByPage.get(targetSlug);
        if (!ids) fail(slug + '.html 跨页锚点目标非页面: ' + l.href);
        else if (!ids.has(l.anchor)) fail(slug + '.html 跨页锚点不存在: ' + l.href);
        else stats.anchors += 1;
      }
    }
  }
}

// ---------- 5. search index ----------
const searchRaw = readMaybe(path.join(DIST, 'search-index.js'));
if (searchRaw === null) {
  fail('dist/search-index.js 缺失（请运行 build）');
} else {
  if (!searchRaw.startsWith('window.__ENC_SEARCH__ = ')) fail('search-index.js 应赋值 window.__ENC_SEARCH__');
  if (/<\/script/i.test(searchRaw)) fail('search-index.js 未转义 </script');
  let arr = null;
  try {
    const json = searchRaw.replace(/^window\.__ENC_SEARCH__ = /, '').replace(/;\s*$/, '');
    arr = JSON.parse(json);
  } catch (e) {
    fail('search-index.js JSON 解析失败: ' + e.message);
  }
  if (Array.isArray(arr)) {
    if (arr.length !== expected.length) fail('搜索索引页数 ' + arr.length + ' ≠ ' + expected.length);
    const got = arr.map((x) => x && x.slug);
    for (const s of expected) if (!got.includes(s)) fail('搜索索引缺少页面 ' + s);
    for (const item of arr) {
      if (!item || typeof item !== 'object') { fail('搜索索引条目格式错误'); continue; }
      for (const k of ['slug', 'title', 'nav', 'description']) if (!isStr(item[k])) fail('搜索索引 ' + item.slug + ' 缺少 ' + k);
      if (!Array.isArray(item.headings) || item.headings.length < 3) fail('搜索索引 ' + item.slug + ' headings 不足');
      if (!isStr(item.text) || item.text.length < 500) fail('搜索索引 ' + item.slug + ' text 过短');
    }
  }
}

// ---------- 6. result ----------
if (errors.length) {
  console.error('[check] 失败：' + errors.length + ' 个问题');
  for (const e of errors) console.error('  ✗ ' + e);
  process.exit(1);
}
const totalChars = stats.chars;
console.log('[check] 通过：' + stats.pages + ' 页；链接 ' + stats.internalLinks + ' 个（外链 ' + stats.externalLinks + ' 个）；锚点 ' + stats.anchors + ' 个；id ' + stats.ids + ' 个；本地资源 ' + resourceSet.size + ' 个；表格 ' + stats.tables + ' 个；提示容器 ' + stats.callouts + ' 个（其中侧记 ' + stats.story + ' 个）；标签 ' + stats.tags + ' 个；正文字符 ' + totalChars + '；搜索索引 ' + expected.length + ' 页');
console.log('[check] 隔离检查：无 wikimedia/content/research/site 路径引用；无外部脚本/样式/字体；全部外链 https + target=_blank + rel=noopener。');
console.log('[check] 去防御化检查：无防御性表述/行内 tag/:::project/:::warn 残留；每页含第一视角，首页与关于页含「我们」。');
