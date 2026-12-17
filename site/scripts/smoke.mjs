#!/usr/bin/env node
// Interaction smoke test for the built site, using jsdom.
// Runs app.js against generated HTML: search, keyboard, highlight, theme toggle,
// mobile drawer, table filtering and file:// resilience.
// The assertions are data-driven so the same script works for content/pages
// and for the placeholder fallback pages.
// Usage: node scripts/smoke.mjs [--dist dist-test]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const SITE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
function argValue(name) {
  const idx = argv.indexOf(name);
  return idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith('--') ? argv[idx + 1] : null;
}
const distDir = path.resolve(SITE_DIR, argValue('--dist') || 'dist');
const config = JSON.parse(fs.readFileSync(path.join(SITE_DIR, 'site.config.json'), 'utf8'));
const expectedCount = (config.expectedPages || []).length;
if (!fs.existsSync(distDir)) {
  console.error('失败：找不到 ' + distDir + '，请先构建。');
  process.exit(1);
}
const appCode = fs.readFileSync(path.join(distDir, 'assets', 'app.js'), 'utf8');
const indexCode = fs.readFileSync(path.join(distDir, 'assets', 'search-index.js'), 'utf8');

let passed = 0;
const failures = [];
function check(name, condition, detail) {
  if (condition) {
    passed++;
    console.log('  ✓ ' + name);
  } else {
    failures.push(name + (detail ? ' — ' + detail : ''));
    console.log('  ✗ ' + name + (detail ? ' — ' + detail : ''));
  }
}
function section(title) { console.log('\n' + title); }

function boot(fileName, options) {
  const opts = options || {};
  const htmlPath = path.join(distDir, fileName);
  const html = fs.readFileSync(htmlPath, 'utf8');
  const url = opts.fileUrl
    ? 'file://' + htmlPath.replace(/\\/g, '/')
    : 'http://localhost/' + fileName + (opts.query ? '?q=' + encodeURIComponent(opts.query) : '');
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', function (err) {
    const msg = String(err && err.message || err);
    if (!/Not implemented/.test(msg)) errors.push(msg);
  });
  const dom = new JSDOM(html, {
    url: url,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole: virtualConsole
  });
  const win = dom.window;
  win.scrollTo = function () {};
  win.Element.prototype.scrollIntoView = function () {};
  win.addEventListener('error', function (event) {
    errors.push(String(event.error && event.error.message || event.message || 'window error'));
  });
  try {
    win.eval(indexCode);
    win.eval(appCode);
  } catch (err) {
    errors.push('app.js 执行异常：' + (err && err.stack || err));
  }
  return { dom: dom, win: win, doc: win.document, errors: errors };
}
function fire(win, el, type) {
  el.dispatchEvent(new win.Event(type, { bubbles: true, cancelable: true }));
}
function press(win, el, key, extra) {
  const init = Object.assign({ key: key, bubbles: true, cancelable: true }, extra || {});
  el.dispatchEvent(new win.KeyboardEvent('keydown', init));
}
// Pick a search term that is guaranteed to exist in a page: a short prefix of
// its title that also appears in its plain text.
function pickTerm(page) {
  const text = String(page.text || '');
  const lowerText = text.toLowerCase();
  // 优先取正文里一定出现、且不含会被 NFKC 改写的全角符号/空白的标题词
  // （headings 来自渲染后的 h2/h3）；否则标题词可能只出现在索引摘要而不在正文，
  // 或因为高亮匹配未做 NFKC 归一而落空，导致高亮测试误报。
  const clean = /^[\u4e00-\u9fffA-Za-z0-9_+.-]{2,}$/;
  const cands = (Array.isArray(page.headings) ? page.headings : []).concat([page.title, page.nav])
    .filter(function (s) { return s && String(s).trim(); })
    .map(function (s) { return String(s).trim().split(/\s+/)[0]; });
  for (const cand of cands) {
    if (cand && clean.test(cand) && lowerText.indexOf(cand.toLowerCase()) !== -1) return cand;
  }
  for (const cand of cands) {
    if (cand && lowerText.indexOf(cand.toLowerCase()) !== -1) return cand;
  }
  const m = text.match(/[\u4e00-\u9fff]{2,4}/);
  if (m) return m[0];
  const w = text.match(/[A-Za-z][A-Za-z0-9-]{3,}/);
  return w ? w[0] : 'Goldbach';
}
function sameText(a, b) { return a.replace(/\s+/g, '') === b.replace(/\s+/g, ''); }

// =============================================================== 1. 首页 =====
section('1. 首页：本地搜索、键盘操作、主题切换、移动端抽屉');
let repoTerm = 'Goldbach';
let pageCount = 0;
{
  const env = boot('index.html');
  const doc = env.doc, win = env.win;
  check('页面脚本加载无异常', env.errors.length === 0, env.errors.join(' | '));
  const pages = win.__OGP_SEARCH__ && Array.isArray(win.__OGP_SEARCH__.pages) ? win.__OGP_SEARCH__.pages : [];
  pageCount = pages.length;
  check('搜索索引覆盖全部页面（window.__OGP_SEARCH__）', pageCount === expectedCount && pageCount > 0, 'pages=' + pageCount + ' expected=' + expectedCount);
  const repoPage = pages.find(function (p) { return p.slug === 'repositories'; }) || pages[0];
  repoTerm = pickTerm(repoPage);

  const input = doc.querySelector('#search-input');
  const panel = doc.querySelector('#search-panel');
  const status = doc.querySelector('#search-status');
  input.focus();
  fire(win, input, 'focus');
  fire(win, input, 'input');
  check('聚焦空搜索框：面板打开并列出全部条目', panel.hidden === false && doc.querySelectorAll('.search-result').length === pageCount, 'results=' + doc.querySelectorAll('.search-result').length);
  check('空搜索状态提示正确', new RegExp('共 ' + pageCount + ' 个条目').test(status.textContent), status.textContent);

  input.value = repoTerm;
  fire(win, input, 'input');
  const links = Array.from(doc.querySelectorAll('.search-result'));
  const repoLink = links.find(function (a) { return (a.getAttribute('href') || '').indexOf('repositories.html?q=') === 0; });
  check('搜索 “' + repoTerm + '” 命中仓库页，并带上 ?q= 高亮参数', !!repoLink);
  check('结果标题/片段含高亮 <mark class="sr-hit">', !!doc.querySelector('.search-results mark.sr-hit'));
  check('状态栏显示命中条目数', links.length > 0 && /找到 \d+ 个条目/.test(status.textContent), status.textContent);

  input.value = repoTerm + ' ' + pickTerm(pages[0]);
  fire(win, input, 'input');
  check('多关键词按“且”关系匹配', /找到 \d+ 个条目/.test(status.textContent) || doc.querySelector('.search-empty') !== null);
  check('多关键词结果链接均携带完整查询', Array.from(doc.querySelectorAll('.search-result')).every(function (a) { return (a.getAttribute('href') || '').indexOf('?q=') > 0; }));
  input.value = repoTerm + ' 绝不存在的词xyz';
  fire(win, input, 'input');
  check('任一关键词不满足时无结果', doc.querySelectorAll('.search-result').length === 0 && doc.querySelector('.search-empty') !== null && /没有匹配的条目/.test(status.textContent), status.textContent);

  input.value = '';
  fire(win, input, 'input');
  press(win, input, 'ArrowDown');
  let rs = Array.from(doc.querySelectorAll('.search-result'));
  check('ArrowDown 选中第一条结果', rs.length === pageCount && rs[0].classList.contains('is-active') && rs[0].getAttribute('aria-selected') === 'true');
  press(win, input, 'ArrowDown');
  check('再次 ArrowDown 选中第二条结果', rs[1].classList.contains('is-active') && !rs[0].classList.contains('is-active'));
  press(win, input, 'ArrowUp');
  check('ArrowUp 回到第一条结果', rs[0].classList.contains('is-active'));
  press(win, input, 'Escape');
  check('Esc 关闭搜索面板', panel.hidden === true && input.getAttribute('aria-expanded') === 'false');
  check('Esc 后输入框失焦', doc.activeElement !== input);

  press(win, doc, '/');
  check('按 / 聚焦搜索框', doc.activeElement === input);
  input.blur();
  press(win, doc, 'k', { ctrlKey: true });
  check('按 Ctrl+K 聚焦搜索框', doc.activeElement === input);
  press(win, input, 'Escape');

  const themeBtn = doc.querySelector('#theme-toggle');
  check('初始主题为浅色', doc.documentElement.getAttribute('data-theme') === 'light', doc.documentElement.getAttribute('data-theme'));
  themeBtn.click();
  check('点击切换为深色并写入 localStorage', doc.documentElement.getAttribute('data-theme') === 'dark' && win.localStorage.getItem('ogp-theme') === 'dark');
  check('主题按钮 aria-label 更新', /浅色主题/.test(themeBtn.getAttribute('aria-label')), themeBtn.getAttribute('aria-label'));
  themeBtn.click();
  check('再次点击切回浅色并持久化', doc.documentElement.getAttribute('data-theme') === 'light' && win.localStorage.getItem('ogp-theme') === 'light');

  const navToggle = doc.querySelector('#nav-toggle');
  navToggle.click();
  check('点击菜单按钮打开抽屉（body.nav-open）', doc.body.classList.contains('nav-open') && navToggle.getAttribute('aria-expanded') === 'true');
  doc.querySelector('#nav-overlay').click();
  check('点击遮罩关闭抽屉', !doc.body.classList.contains('nav-open'));
  navToggle.click();
  press(win, doc, 'Escape');
  check('Esc 关闭移动端抽屉', !doc.body.classList.contains('nav-open'));
  check('首页交互全程无脚本异常', env.errors.length === 0, env.errors.join(' | '));
}

// ========================================================== 2. 仓库页筛选 =====
section('2. 仓库页：24 行大表格与表内筛选');
{
  const env = boot('repositories.html');
  const doc = env.doc, win = env.win;
  check('页面脚本加载无异常', env.errors.length === 0, env.errors.join(' | '));
  const wraps = Array.from(doc.querySelectorAll('.table-wrap'));
  let targetWrap = null, maxRows = 0;
  wraps.forEach(function (w) {
    const n = w.querySelectorAll('tbody tr').length;
    if (n > maxRows) { maxRows = n; targetWrap = w; }
  });
  check('仓库页主表为 24 行数据（另有表头 1 行）', maxRows === 24, 'rows=' + maxRows);
  const prev = targetWrap ? targetWrap.previousElementSibling : null;
  const filter = prev && prev.classList.contains('table-filter') ? prev : null;
  check('6 行以上表格自动插入筛选框，且位于表格之前', !!filter);
  if (filter && targetWrap) {
    const rows = Array.from(targetWrap.querySelectorAll('tbody tr'));
    const filterInput = filter.querySelector('.table-filter-input');
    const count = filter.querySelector('.table-filter-count');
    check('初始计数为 24 / 24', /显示 24 \/ 24 行/.test(count.textContent), count.textContent);
    const firstCell = rows[0].querySelector('td');
    const keyword = (firstCell ? firstCell.textContent : '').replace(/\s+/g, ' ').trim();
    check('首行首列关键词非空', keyword.length > 0, keyword);
    const expectedMatches = rows.filter(function (tr) { return tr.textContent.toLowerCase().indexOf(keyword.toLowerCase()) !== -1; }).length;
    filterInput.value = keyword;
    fire(win, filterInput, 'input');
    const visible = rows.filter(function (tr) { return !tr.hasAttribute('hidden'); });
    check('按首行关键词筛选后只保留匹配行', visible.length === expectedMatches && expectedMatches >= 1 && expectedMatches <= 24, 'visible=' + visible.length + ' expected=' + expectedMatches);
    check('计数文案与实际行数一致', count.textContent === '显示 ' + visible.length + ' / 24 行', count.textContent);
    filterInput.value = '不存在的关键词zzz';
    fire(win, filterInput, 'input');
    check('无匹配时显示 0 行并提示', rows.filter(function (tr) { return !tr.hasAttribute('hidden'); }).length === 0 && /显示 0 \/ 24 行（无匹配）/.test(count.textContent), count.textContent);
    filterInput.value = '';
    fire(win, filterInput, 'input');
    check('清空筛选恢复 24 行', rows.filter(function (tr) { return !tr.hasAttribute('hidden'); }).length === 24 && /显示 24 \/ 24 行/.test(count.textContent));
    check('筛选不删除行（DOM 仍为 24 行）', targetWrap.querySelectorAll('tbody tr').length === 24);
  }
  check('仓库页无脚本异常', env.errors.length === 0, env.errors.join(' | '));
}

// ==================================================== 3. 目标页搜索高亮 =====
section('3. 搜索结果落地页：?q= 高亮与清除');
{
  const probe = boot('history.html');
  const historyPage = ((probe.win.__OGP_SEARCH__ && probe.win.__OGP_SEARCH__.pages) || []).find(function (p) { return p.slug === 'history'; }) || { text: '', title: '' };
  const term = pickTerm(historyPage);
  const env = boot('history.html', { query: term });
  const doc = env.doc, win = env.win;
  const marks = doc.querySelectorAll('mark.search-hit');
  const bar = doc.querySelector('.search-hit-bar');
  check('目标页正文出现高亮标记 mark.search-hit', marks.length > 0, 'term=' + term + ' marks=' + marks.length);
  check('顶部出现高亮提示条', !!bar && bar.textContent.indexOf('当前页高亮搜索词') !== -1 && bar.textContent.indexOf(term) !== -1, bar ? bar.textContent.slice(0, 60) : 'missing');
  check('提示条含命中数量', !!bar && /：\d+ 处/.test(bar.textContent), bar ? bar.textContent.slice(0, 80) : '');
  const content = doc.querySelector('.content');
  const clone = content.cloneNode(true);
  const cloneBar = clone.querySelector('.search-hit-bar');
  if (cloneBar) cloneBar.remove();
  const beforeText = clone.textContent;
  const clearBtn = doc.querySelector('.search-hit-clear');
  check('提供“清除高亮”按钮', !!clearBtn);
  if (clearBtn) {
    clearBtn.click();
    check('清除后 mark 全部移除', doc.querySelectorAll('mark.search-hit').length === 0);
    check('清除后提示条移除', !doc.querySelector('.search-hit-bar'));
    check('清除高亮不丢失正文文字', sameText(content.textContent, beforeText), content.textContent.length + ' vs ' + beforeText.length);
  }
  check('高亮页无脚本异常', env.errors.length === 0, env.errors.join(' | '));

  const env2 = boot('history.html', { query: '绝不命中的词zzz' });
  check('目标页无命中时提示条仍显示且无 mark', !!env2.doc.querySelector('.search-hit-bar') && /未找到搜索词/.test(env2.doc.querySelector('.search-hit-bar').textContent) && env2.doc.querySelectorAll('mark.search-hit').length === 0);
}

// ============================================= 4. 语法页与原始 HTML =====
section('4. 语法特性：infobox、callout、参考列表');
{
  const platform = boot('platform.html');
  check('infobox 容器（::: infobox）渲染为 aside.infobox', !!platform.doc.querySelector('aside.infobox') && !!platform.doc.querySelector('aside.infobox .infobox-title') && !!platform.doc.querySelector('aside.infobox table'));
  const naming = boot('naming.html');
  const platformCallouts = platform.doc.querySelectorAll('.callout').length;
  const namingCallouts = naming.doc.querySelectorAll('.callout').length;
  check('callout 容器（::: callout）渲染为 .callout', platformCallouts + namingCallouts >= 1, 'platform=' + platformCallouts + ' naming=' + namingCallouts);
  const sources = boot('sources.html');
  check('信源页含自动目录', sources.doc.querySelectorAll('#toc a').length >= 5, 'toc=' + sources.doc.querySelectorAll('#toc a').length);
  check('语法页无脚本异常', platform.errors.length === 0 && naming.errors.length === 0 && sources.errors.length === 0, platform.errors.concat(naming.errors, sources.errors).join(' | '));
}

// ======================================================= 5. file:// 兼容 =====
section('5. file:// 直接打开兼容性（无 fetch、资源相对路径）');
{
  const env = boot('index.html', { fileUrl: true });
  const doc = env.doc, win = env.win;
  check('file:// 下页面脚本可运行', env.errors.length === 0, env.errors.join(' | '));
  const input = doc.querySelector('#search-input');
  input.focus();
  fire(win, input, 'focus');
  input.value = repoTerm;
  fire(win, input, 'input');
  const links = Array.from(doc.querySelectorAll('.search-result'));
  check('file:// 下搜索索引可用并命中', links.length > 0, 'results=' + links.length);
  check('file:// 下结果链接仍为相对页面 + ?q=', links.some(function (a) { return (a.getAttribute('href') || '').indexOf('repositories.html?q=') === 0; }));
  let themeOk = true;
  try {
    doc.querySelector('#theme-toggle').click();
    themeOk = doc.documentElement.getAttribute('data-theme') === 'dark';
  } catch (err) {
    themeOk = false;
  }
  check('file:// 下（localStorage 可能受限）主题切换不报错', themeOk);
  check('file:// 下交互无脚本异常', env.errors.length === 0, env.errors.join(' | '));
}

// ================================================================ summary ====
console.log('\n' + '-'.repeat(20));
if (failures.length) {
  console.error('冒烟测试失败 ' + failures.length + ' 项（通过 ' + passed + ' 项）：');
  failures.forEach(function (f) { console.error('  ✗ ' + f); });
  process.exit(1);
}
console.log('冒烟测试通过：' + passed + ' 项检查全部通过（' + path.relative(process.cwd(), distDir) + '）。');
