// ourgoldbachproofs百科 · encyclopedia/preview 截图与 QA 复现脚本（可复现，非站点运行时依赖）
// 用法：NODE_PATH=/tmp/enc-preview-tools/node_modules ENC_BASE=http://127.0.0.1:8091 node encyclopedia/preview/capture.cjs
// 约定：先启动本地静态服务（python3 -m http.server 8091 --bind 127.0.0.1 --directory encyclopedia/dist）。
// 输出：7 张 PNG 到 preview/，QA JSON 到 ENC_QA_JSON（默认 /tmp/enc-preview-tools/final-qa.json）。
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.env.ENC_PREVIEW_OUT || path.resolve(__dirname);
const BASE = process.env.ENC_BASE || 'http://127.0.0.1:8091';
const SLUGS = ['index', 'history', 'results', 'people', 'platform', 'timeline', 'archive', 'sources'];
const NAV = ['首页', '历程', '成果', '群像', '平台', '时间线', '档案', '关于'];
// 与 encyclopedia/scripts/check.mjs 的去防御化词表保持一致（页面可见正文不应出现）。
const DEFENSIVE = [
  '项目方口径', '项目方自建', '项目方自述', '据项目方', '待核实', 'Wikimedia', '维基媒体', '维基百科',
  '独立第三方', '笔误', '草稿', '口径', '更正记录', '更正说明', '两层信息', '免责', '不裁判', '不作结论',
  '未经独立核实', '未独立核实', '未见公开预印本', '隔离',
];
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-color-profile=srgb'] });
  const issues = [];
  const pageQA = [];
  const samples = [];
  let reqCount = 0;
  const externalRequests = [];

  async function newPage(width, height, mobile) {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') issues.push('console: ' + m.text()); });
    page.on('pageerror', e => issues.push('pageerror: ' + e.message));
    page.on('requestfailed', r => issues.push('requestfailed: ' + r.url()));
    page.on('request', r => {
      reqCount++;
      const u = r.url();
      if (!(u.startsWith(BASE + '/') || u.startsWith('data:'))) externalRequests.push(u);
    });
    page.on('response', r => { if (r.status() >= 400) issues.push(r.status() + ' ' + r.url()); });
    return { ctx, page };
  }

  async function goto(page, slug) {
    await page.goto(BASE + '/' + slug + '.html', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(180);
  }

  async function measure(page) {
    return page.evaluate((words) => {
      const de = document.documentElement;
      const qsa = s => Array.from(document.querySelectorAll(s));
      const over = [];
      for (const el of qsa('body *')) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && (r.right > de.clientWidth + 1 || r.left < -1)) {
          const style = getComputedStyle(el);
          if (style.position === 'fixed' && el.hidden) continue;
          let p = el, clipped = false;
          while (p && p !== document.body) {
            const ps = getComputedStyle(p);
            if (/(auto|scroll|hidden)/.test(ps.overflowX)) { clipped = true; break; }
            p = p.parentElement;
          }
          if (!clipped) over.push(el.tagName + '.' + el.className + ':' + Math.round(r.left) + '-' + Math.round(r.right));
        }
      }
      const res = performance.getEntriesByType('resource').map(r => r.name);
      const main = document.querySelector('main');
      const text = main ? main.innerText : '';
      return {
        overflowX: de.scrollWidth - de.clientWidth,
        bodyOverflowX: document.body.scrollWidth - de.clientWidth,
        outside: over.slice(0, 8),
        h1: qsa('h1').length,
        h2: qsa('h2').length,
        tocLinks: qsa('.toc-panel .toc-list a').length,
        tables: qsa('table').length,
        callouts: qsa('.callout').length,
        stories: qsa('.callout-story').length,
        warn: qsa('.callout-warn').length,
        project: qsa('.callout-project').length,
        tagSpans: qsa('span.tag').length,
        cards: qsa('.card').length,
        stats: qsa('.stat').length,
        nav: qsa('.site-nav a').map(a => a.innerText.trim()),
        defensiveHits: words.filter(w => text.includes(w)),
        docH: de.scrollHeight,
        resources: res,
        externalRes: res.filter(u => !(u.startsWith(location.origin + '/') || u.startsWith('data:'))),
        title: document.title,
        theme: de.getAttribute('data-theme'),
      };
    }, DEFENSIVE);
  }

  // ---- QA sweep: 8 pages x 2 viewports ----
  for (const vp of [{ name: 'desktop', w: 1440, h: 1000, mobile: false }, { name: 'mobile', w: 390, h: 844, mobile: true }]) {
    const { ctx, page } = await newPage(vp.w, vp.h, vp.mobile);
    for (const slug of SLUGS) {
      await goto(page, slug);
      const info = await measure(page);
      pageQA.push({ viewport: vp.name, slug, ...info });
      if (info.overflowX > 0 || info.bodyOverflowX > 0) issues.push(vp.name + ' ' + slug + ' overflowX=' + info.overflowX + '/' + info.bodyOverflowX + ' outside=' + info.outside.join(','));
      if (info.outside.length) issues.push(vp.name + ' ' + slug + ' outside elements: ' + info.outside.join(','));
      if (info.externalRes.length) issues.push(vp.name + ' ' + slug + ' external resources: ' + info.externalRes.join(','));
      if (info.h1 !== 1) issues.push(vp.name + ' ' + slug + ' h1 count=' + info.h1);
      if (info.defensiveHits.length) issues.push(vp.name + ' ' + slug + ' defensive words: ' + info.defensiveHits.join(','));
      if (info.warn || info.project || info.tagSpans) issues.push(vp.name + ' ' + slug + ' legacy markup: warn=' + info.warn + ' project=' + info.project + ' tag=' + info.tagSpans);
      if (info.nav.join('|') !== NAV.join('|')) issues.push(vp.name + ' ' + slug + ' nav mismatch: ' + info.nav.join('/'));
    }
    await ctx.close();
  }

  // ---- Desktop interactions + screenshots ----
  {
    const { ctx, page } = await newPage(1440, 1000, false);
    await goto(page, 'index');
    const light = await page.evaluate(() => {
      const rect = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
      const hero = document.querySelector('h1');
      return {
        h1: hero ? hero.innerText : null,
        h1rect: rect('h1'),
        heroBottom: rect('.hero') ? rect('.hero').bottom : null,
        stats: document.querySelectorAll('.stat').length,
        statRects: Array.from(document.querySelectorAll('.stat')).map(e => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; }),
        eyebrow: (document.querySelector('.eyebrow') || {}).innerText || '',
        cards: Array.from(document.querySelectorAll('.card h3')).map(e => e.innerText.trim()),
        docH: document.documentElement.scrollHeight,
      };
    });
    await page.screenshot({ path: path.join(OUT, 'home-desktop.png'), fullPage: false });
    if (!/自建百科/.test(light.eyebrow)) issues.push('home eyebrow missing 自建百科: ' + light.eyebrow);
    const statsInFirstScreen = light.statRects.filter(r => r.top < 1000).length;
    if (statsInFirstScreen < 1) issues.push('home first screen shows no stats');

    // dark toggle + persistence
    const t0 = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await page.click('#theme-toggle');
    await page.waitForTimeout(250);
    const t1 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme'), pressed: document.getElementById('theme-toggle').getAttribute('aria-pressed') }));
    await page.screenshot({ path: path.join(OUT, 'home-desktop-dark.png'), fullPage: false });
    if (t0 !== 'light' || t1.theme !== 'dark' || t1.stored !== 'dark' || t1.pressed !== 'true') issues.push('theme toggle failed: ' + JSON.stringify({ t0, t1 }));
    await page.reload({ waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const t2 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme') }));
    if (t2.theme !== 'dark') issues.push('theme not persisted after reload: ' + JSON.stringify(t2));
    await page.click('#theme-toggle');
    await page.waitForTimeout(150);
    const t3 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme') }));
    if (t3.theme !== 'light') issues.push('theme did not toggle back: ' + JSON.stringify(t3));

    // search: 1+1.745928
    await page.click('#search-open');
    await page.waitForTimeout(150);
    const open1 = await page.evaluate(() => !document.getElementById('search-overlay').hidden);
    await page.fill('#search-input', '1+1.745928');
    await page.waitForTimeout(220);
    const beforeDown = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, marks: document.querySelectorAll('#search-results mark').length, active: document.querySelectorAll('#search-results .search-item.active').length }));
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(80);
    const sres = await page.evaluate(() => ({
      count: document.querySelectorAll('#search-results .search-item').length,
      marks: document.querySelectorAll('#search-results mark').length,
      active: document.querySelectorAll('#search-results .search-item.active').length,
      first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '',
      text: (document.querySelector('#search-results .search-item')?.innerText || '').slice(0, 120),
    }));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(100);
    const closed = await page.evaluate(() => document.getElementById('search-overlay').hidden);
    if (!open1) issues.push('search overlay did not open by button');
    if (sres.count < 5) issues.push('search 1+1.745928 too few results: ' + sres.count);
    if (sres.marks < 1) issues.push('search no <mark> highlight');
    if (beforeDown.active !== 0) issues.push('search initial active not 0/' + beforeDown.active);
    if (sres.active !== 1) issues.push('search active item after ArrowDown count=' + sres.active);
    if (!closed) issues.push('search overlay did not close on Escape');

    // slash open + empty state
    await page.keyboard.press('/');
    await page.waitForTimeout(120);
    const slashOpen = await page.evaluate(() => !document.getElementById('search-overlay').hidden);
    if (!slashOpen) issues.push('search overlay did not open with /');
    await page.fill('#search-input', 'zzzzqqqqxxxx');
    await page.waitForTimeout(150);
    const emptyText = await page.evaluate(() => document.querySelector('#search-results .search-empty')?.innerText || '');
    if (!emptyText) issues.push('search empty-state message missing');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(100);

    // search: 时间线 + Enter navigation
    await page.click('#search-open');
    await page.fill('#search-input', '时间线');
    await page.waitForTimeout(180);
    const timeSearch = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '' }));
    if (timeSearch.count < 1) issues.push('search 时间线 no results');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(450);
    const afterEnter = page.url();
    if (!/timeline\.html/.test(afterEnter)) issues.push('search Enter did not navigate to timeline: ' + afterEnter);
    // search: Lean (on timeline page)
    await goto(page, 'timeline');
    await page.click('#search-open');
    await page.fill('#search-input', 'Lean');
    await page.waitForTimeout(200);
    const leanSearch = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, marks: document.querySelectorAll('#search-results mark').length }));
    if (leanSearch.count < 1) issues.push('search Lean no results');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(100);

    // history desktop screenshot + TOC highlight
    await goto(page, 'history');
    const histInfo = await page.evaluate(() => {
      const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), h: Math.round(b.height) }; };
      return {
        header: r('.site-header'), pageHead: r('.page-head'), prose: r('.prose'), lead: r('.prose .lead'),
        firstH2: r('.prose h2'), firstStory: r('.callout-story'), toc: r('.toc-panel'),
        stories: document.querySelectorAll('.callout-story').length,
        warn: document.querySelectorAll('.callout-warn').length,
        note: document.querySelectorAll('.callout-note').length,
      };
    });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(350);
    const histAfter = await page.evaluate(() => {
      const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
      return {
        scrollY: Math.round(scrollY),
        header: r('.site-header'), pageHead: r('.page-head'), firstH2: r('.prose h2'), firstStory: r('.callout-story'),
        toc: r('.toc-panel'), lead: r('.prose .lead'),
        activeToc: Array.from(document.querySelectorAll('.toc-panel .toc-list a.active')).map(a => a.innerText),
        stories: document.querySelectorAll('.callout-story').length,
        warn: document.querySelectorAll('.callout-warn').length,
        tagSpans: document.querySelectorAll('span.tag').length,
      };
    });
    await page.screenshot({ path: path.join(OUT, 'history-desktop.png'), fullPage: false });
    if (histAfter.warn !== 0 || histAfter.tagSpans !== 0) issues.push('history still has legacy callout-warn/span.tag');
    if (!histAfter.firstStory || histAfter.firstStory.top >= 1000) issues.push('history screenshot does not show a story callout: ' + JSON.stringify(histAfter.firstStory));
    if (!histAfter.firstH2 || histAfter.firstH2.top >= 1000) issues.push('history screenshot does not show first h2');

    // TOC scroll highlight: third h2 should become active
    await page.evaluate(() => { const h = document.querySelectorAll('.prose h2')[3]; if (h) h.scrollIntoView({ block: 'start' }); });
    await page.waitForTimeout(800);
    const tocActive = await page.evaluate(() => ({
      activeHrefs: Array.from(document.querySelectorAll('.toc-panel .toc-list a.active')).map(a => a.getAttribute('href')),
      targetId: (document.querySelectorAll('.prose h2')[3] || {}).id || '',
      targetTitle: (document.querySelectorAll('.prose h2')[3] || {}).innerText || '',
      scrollY: Math.round(scrollY),
    }));
    if (tocActive.activeHrefs.length < 1) issues.push('TOC active highlight did not update after scroll');
    if (tocActive.targetId && !tocActive.activeHrefs.includes('#' + tocActive.targetId)) issues.push('TOC active href mismatch: ' + JSON.stringify(tocActive));
    samples.push({ light, statsInFirstScreen, histInfo, histAfter, theme: { t0, t1, t2, t3 }, search: { open1, beforeDown, sres, closed, slashOpen, emptyText: emptyText.slice(0, 40), afterEnter, timeSearch, leanSearch }, tocActive });
    await ctx.close();
  }

  // ---- Mobile interactions + screenshots ----
  {
    const { ctx, page } = await newPage(390, 844, true);
    await goto(page, 'index');
    const mob = await page.evaluate(() => ({
      toggleDisplay: getComputedStyle(document.getElementById('menu-toggle')).display,
      navDisplay: getComputedStyle(document.querySelector('.site-nav')).display,
      h1: document.querySelector('h1')?.innerText,
      stats: document.querySelectorAll('.stat').length,
      statsInView: Array.from(document.querySelectorAll('.stat')).filter(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }).length,
      cards: Array.from(document.querySelectorAll('.card h3')).map(e => e.innerText.trim()),
      docH: document.documentElement.scrollHeight,
    }));
    await page.screenshot({ path: path.join(OUT, 'home-mobile.png'), fullPage: false });
    await page.screenshot({ path: path.join(OUT, 'home-mobile-full.png'), fullPage: true });
    if (mob.toggleDisplay === 'none') issues.push('mobile menu button not visible');
    if (mob.navDisplay !== 'none') issues.push('mobile desktop nav not hidden');
    await page.click('#menu-toggle');
    await page.waitForTimeout(200);
    const drawer = await page.evaluate(() => ({
      hidden: document.getElementById('mobile-drawer').hidden,
      links: Array.from(document.querySelectorAll('#mobile-drawer a')).map(a => a.innerText.trim()),
      expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded'),
    }));
    if (drawer.hidden || drawer.links.length !== 8 || drawer.expanded !== 'true') issues.push('mobile drawer failed: ' + JSON.stringify(drawer));
    if (drawer.links.join('|') !== NAV.join('|')) issues.push('mobile drawer labels mismatch: ' + drawer.links.join('/'));
    await page.screenshot({ path: path.join(OUT, 'mobile-menu.png'), fullPage: false });
    await page.click('#mobile-drawer a[href="results.html"]');
    await page.waitForTimeout(500);
    if (!/results\.html/.test(page.url())) issues.push('mobile drawer navigation failed: ' + page.url());
    const closedAfterNav = await page.evaluate(() => ({ hidden: document.getElementById('mobile-drawer').hidden, expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded') }));
    if (!closedAfterNav.hidden) issues.push('mobile drawer did not hide after navigation');

    await goto(page, 'results');
    const tocMob = await page.evaluate(() => ({ display: getComputedStyle(document.querySelector('.toc-mobile')).display, links: document.querySelectorAll('.toc-mobile .toc-list a').length }));
    if (tocMob.display === 'none' || tocMob.links < 3) issues.push('mobile TOC not shown: ' + JSON.stringify(tocMob));
    await page.click('#search-open');
    await page.fill('#search-input', 'Lean');
    await page.waitForTimeout(200);
    const ms = await page.evaluate(() => ({
      count: document.querySelectorAll('#search-results .search-item').length,
      marks: document.querySelectorAll('#search-results mark').length,
      sw: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      overlayOpen: !document.getElementById('search-overlay').hidden,
      first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '',
    }));
    if (ms.count < 1) issues.push('mobile search Lean no results');
    if (ms.sw > 0) issues.push('mobile search overlay overflowX=' + ms.sw);
    if (!ms.overlayOpen) issues.push('mobile search overlay did not open');
    await page.screenshot({ path: path.join(OUT, 'mobile-search.png'), fullPage: false });
    samples.push({ mobile: { mob, drawer, closedAfterNav, tocMob, ms } });
    await ctx.close();
  }

  await browser.close();
  const summary = { issues, reqCount, externalRequests, pageQA, samples, nav: NAV, defensiveWordlist: DEFENSIVE };
  fs.writeFileSync(process.env.ENC_QA_JSON || '/tmp/enc-preview-tools/final-qa.json', JSON.stringify(summary, null, 1));
  console.log('ISSUES=' + JSON.stringify(issues));
  console.log('REQUESTS=' + reqCount + ' EXTERNAL=' + JSON.stringify(externalRequests));
  console.log('SAMPLES=' + JSON.stringify(samples, null, 1));
  console.log('QA_SUMMARY=' + JSON.stringify(pageQA.map(p => ({ vp: p.viewport, slug: p.slug, overflowX: p.overflowX, bodyOX: p.bodyOverflowX, outside: p.outside.length, extRes: p.externalRes.length, toc: p.tocLinks, tables: p.tables, stories: p.stories, warn: p.warn, tag: p.tagSpans, stats: p.stats, h1: p.h1, h2: p.h2, docH: p.docH, defens: p.defensiveHits.length }))));
})();
