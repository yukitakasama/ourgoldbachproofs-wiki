#!/usr/bin/env node
// Build the static wiki: content/pages/*.md (fallback: placeholder-pages/*.md) -> dist/
// Usage: node scripts/build.mjs [--placeholder]
// Run from anywhere; paths are resolved relative to the site/ directory.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import { renderMarkdown } from './lib/markdown.mjs';
import { renderPage } from './lib/template.mjs';
import { htmlToText, countCharacters, clampText } from './lib/util.mjs';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const configPath = path.join(SITE_DIR, 'site.config.json');
const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
const warnings = [];
function warn(message) { warnings.push(message); }

function fail(message) {
  console.error('构建失败：' + message);
  process.exit(1);
}

function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(function (entry) { return entry.isFile() && /\.md$/i.test(entry.name) && !entry.name.startsWith('.'); })
    .map(function (entry) { return entry.name; })
    .sort();
}

const contentDir = path.resolve(SITE_DIR, config.pagesDir || '../content/pages');
const placeholderDir = path.resolve(SITE_DIR, config.placeholderDir || 'placeholder-pages');
const outDir = path.resolve(SITE_DIR, argValue('--out') || config.outDir || 'dist');
if (!outDir.startsWith(SITE_DIR + path.sep)) fail('outDir 必须位于 site/ 目录内：' + outDir);

function argValue(name) {
  const idx = args.indexOf(name);
  return idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : null;
}
const forcePlaceholder = args.includes('--placeholder');
const contentFiles = listMarkdown(contentDir);
let sourceKind = 'content';
let sourceDir = contentDir;
let files = contentFiles;
if (forcePlaceholder || contentFiles.length === 0) {
  sourceKind = 'placeholder';
  sourceDir = placeholderDir;
  files = listMarkdown(placeholderDir);
}

if (!files.length) {
  fail('没有找到任何 Markdown 页面：' + (sourceKind === 'content' ? contentDir : sourceDir));
}
if (!files.some(function (f) { return f.toLowerCase() === 'index.md'; })) {
  fail('缺少首页 ' + path.join(sourceDir, 'index.md') + '。' +
    (sourceKind === 'content' ? '（content/pages 已有文件但缺 index.md；若尚未写完，可先用 --placeholder 构建占位站。）' : ''));
}

function parsePage(fileName, rawText) {
  const fileSlug = fileName.replace(/\.md$/i, '');
  let body = String(rawText).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  let fm = {};
  if (/^---\n/.test(body)) {
    const end = body.indexOf('\n---', 4);
    if (end < 0) fail(fileName + ' 的 front matter 没有闭合的 --- 行');
    const fmText = body.slice(4, end);
    let after = body.slice(end + 4);
    if (after.startsWith('\n')) after = after.slice(1);
    body = after;
    try {
      const parsed = yaml.load(fmText);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) fm = parsed;
      else if (parsed != null) fail(fileName + ' 的 front matter 必须是键值映射（YAML mapping）');
    } catch (err) {
      fail(fileName + ' 的 front matter YAML 解析失败：' + err.message);
    }
  }

  // A leading H1 is removed; it only acts as a title fallback. The page title
  // always comes from front matter (or the leading H1 when title is omitted).
  let firstH1 = '';
  const h1Match = body.match(/^\s*#\s+([^\n]+?)\s*#*\s*\n+/);
  if (h1Match) {
    firstH1 = h1Match[1].trim();
    body = body.slice(h1Match[0].length);
  }

  if (fm.slug && String(fm.slug).trim() !== fileSlug) {
    warn(fileName + '：front matter slug="' + fm.slug + '" 与文件名不一致，以文件名为准');
  }
  const rawOrder = Number(fm.order);
  const order = Number.isFinite(rawOrder) ? rawOrder : 1000;
  if (!Number.isFinite(rawOrder)) warn(fileName + '：缺少合法 order，按 1000 排序');
  const title = String(fm.title || firstH1 || fileSlug).trim();
  if (!title) fail(fileName + ' 缺少 title');
  const nav = String(fm.nav || title).trim() || title;
  const summary = String(fm.summary || fm.description || '').trim();
  return {
    file: fileName,
    slug: fileSlug,
    title: title,
    nav: nav,
    order: order,
    summary: summary,
    body: body.replace(/^\n+/, '')
  };
}

const pages = files.map(function (fileName) {
  const raw = fs.readFileSync(path.join(sourceDir, fileName), 'utf8');
  return parsePage(fileName, raw);
});

// index first, then by order, then by slug (stable, deterministic).
pages.sort(function (a, b) {
  if (a.slug === 'index') return -1;
  if (b.slug === 'index') return 1;
  return (a.order - b.order) || a.slug.localeCompare(b.slug);
});

const seenSlugs = new Set();
for (const page of pages) {
  if (seenSlugs.has(page.slug)) fail('重复的页面 slug：' + page.slug);
  seenSlugs.add(page.slug);
}
const slugs = seenSlugs;

const rendered = pages.map(function (page) {
  const result = renderMarkdown(page.body, {
    slugs: slugs,
    pageSlug: page.slug,
    warn: function (message) { warn(message); }
  });
  const plain = htmlToText(result.html);
  const wordCount = countCharacters(plain);
  const summary = page.summary || clampText(plain, 120);
  return Object.assign({}, page, {
    html: result.html,
    toc: result.toc,
    footnoteCount: result.footnoteCount,
    plain: plain,
    wordCount: wordCount,
    summary: summary,
    summaryIsDerived: !page.summary
  });
});

// --- output directory -----------------------------------------------------------
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'assets'), { recursive: true });

// 1) static/ overlays (optional extra files copied to the site root)
function copyDirIfExists(src, dest) {
  if (!fs.existsSync(src)) return false;
  fs.cpSync(src, dest, { recursive: true });
  return true;
}
const staticDir = path.resolve(SITE_DIR, config.staticDir || 'static');
copyDirIfExists(staticDir, outDir);

// 2) engine assets (css/js/favicon)
const assetsDir = path.join(SITE_DIR, 'assets');
if (!fs.existsSync(assetsDir)) fail('缺少 ' + assetsDir);
fs.cpSync(assetsDir, path.join(outDir, 'assets'), { recursive: true });

// 3) optional content assets (content/assets/** -> dist/assets/content/**)
let contentAssetsCopied = false;
if (sourceKind === 'content') {
  const contentAssets = path.resolve(SITE_DIR, config.contentAssetsDir || '../content/assets');
  if (fs.existsSync(contentAssets)) {
    fs.cpSync(contentAssets, path.join(outDir, 'assets', 'content'), { recursive: true });
    contentAssetsCopied = true;
  }
}

// 4) HTML pages
rendered.forEach(function (page, index) {
  const html = renderPage({
    config: config,
    page: page,
    pages: rendered,
    contentHtml: page.html,
    toc: page.toc,
    prev: index > 0 ? rendered[index - 1] : null,
    next: index < rendered.length - 1 ? rendered[index + 1] : null,
    wordCount: page.wordCount,
    footnoteCount: page.footnoteCount,
    derivedSummary: page.summary
  });
  fs.writeFileSync(path.join(outDir, page.slug + '.html'), html, 'utf8');
});

// 5) local search index (classic script, global variable: works from file://)
const searchPayload = {
  siteTitle: config.siteTitle,
  snapshotLabel: config.snapshotLabel,
  pages: rendered.map(function (page) {
    return {
      slug: page.slug,
      title: page.title,
      nav: page.nav,
      url: page.slug + '.html',
      order: page.order,
      summary: page.summary,
      headings: page.toc.filter(function (t) { return t.id !== 'references'; }).map(function (t) { return t.text; }),
      text: page.plain + (page.summary && !page.summaryIsDerived ? ' ' + page.summary : '')
    };
  })
};
const searchJs = '/* 自动生成，请勿手改；重新生成：node scripts/build.mjs */\n'
  + 'window.__OGP_SEARCH__ = '
  + JSON.stringify(searchPayload).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
  + ';\n';
fs.writeFileSync(path.join(outDir, 'assets', 'search-index.js'), searchJs, 'utf8');

// --- report ---------------------------------------------------------------------
const rel = function (p) { return path.relative(process.cwd(), p) || '.'; };
console.log('构建完成');
console.log('  内容来源：' + (sourceKind === 'content'
  ? 'content/pages（' + rel(sourceDir) + '）'
  : '占位内容 placeholder-pages（content/pages 为空或指定了 --placeholder）'));
console.log('  页面数量：' + rendered.length + ' → ' + rendered.map(function (p) { return p.slug + '.html'; }).join(', '));
console.log('  输出目录：' + rel(outDir) + (contentAssetsCopied ? '（已复制 content/assets）' : ''));
console.log('  入口文件：' + path.join(rel(outDir), 'index.html') + '（可直接双击，file:// 可用）');
console.log('  搜索索引：assets/search-index.js（' + searchPayload.pages.length + ' 页，' + Buffer.byteLength(searchJs, 'utf8') + ' 字节）');
rendered.forEach(function (page) {
  console.log('    - ' + page.slug + '.html  ' + page.title + '  约' + page.wordCount + '字 / ' + page.toc.length + ' 个目录项 / ' + page.footnoteCount + ' 条脚注');
});
if (warnings.length) {
  console.log('警告 ' + warnings.length + ' 条：');
  warnings.forEach(function (w) { console.log('  [warn] ' + w); });
} else {
  console.log('无警告。');
}
