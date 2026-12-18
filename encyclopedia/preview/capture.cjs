// ourgoldbachproofs百科 · encyclopedia/preview 截图与 QA 复现脚本（可复现，非站点运行时依赖）
// 用法：NODE_PATH=/tmp/enc-preview-tools/node_modules ENC_BASE=http://127.0.0.1:8091 node encyclopedia/preview/capture.cjs
// 约定：先启动本地静态服务（python3 -m http.server 8091 --bind 127.0.0.1 --directory encyclopedia/dist）。
// 输出：7 张 PNG 到 preview/，QA JSON 到 ENC_QA_JSON（默认 /tmp/enc-preview-tools/final-qa.json）。
// 截图与结构 QA 全部使用 reducedMotion:'reduce' 上下文：Goldbach 星图固定高亮 23+2003、hero-eq 为
// 「2026 = 23 + 2003」、揭示不触发（无 .reveal-pre 残留）、数字不滚动、跑马灯静态，因此逐字节可复现。
// 正常动效另用 no-preference 上下文做交互验证（不截图），结果记录在 QA JSON 的 normalMotion 字段。
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const OUT = process.env.ENC_PREVIEW_OUT || path.resolve(__dirname);
const BASE = process.env.ENC_BASE || 'http://127.0.0.1:8091';
const SLUGS = ['index', 'history', 'results', 'people', 'platform', 'timeline', 'archive', 'sources'];
const NAV = ['首页', '历程', '成果', '群像', '平台', '时间线', '档案', '关于'];
const CHAPTER_NO = { history: '02', results: '03', people: '04', platform: '05', timeline: '06', archive: '07', sources: '08' };
const ORIGINAL_STATS = ['70+', '3000+', '6.5 万', '1095', '27 万', '1+3', '1+2', '1+1.745928', '24 仓 · 10 DOI'];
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

  async function newPage(width, height, mobile, reduced) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: mobile,
      hasTouch: mobile,
      reducedMotion: reduced ? 'reduce' : 'no-preference',
    });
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
    await page.waitForTimeout(250);
  }

  function insideIssues(tag, info) {
    if (info.overflowX > 0 || info.bodyOverflowX > 0) issues.push(tag + ' overflowX=' + info.overflowX + '/' + info.bodyOverflowX + ' outside=' + info.outside.join(','));
    if (info.outside.length) issues.push(tag + ' outside elements: ' + info.outside.join(','));
    if (info.externalRes.length) issues.push(tag + ' external resources: ' + info.externalRes.join(','));
    if (info.h1 !== 1) issues.push(tag + ' h1 count=' + info.h1);
    if (info.defensiveHits.length) issues.push(tag + ' defensive words: ' + info.defensiveHits.join(','));
    if (info.warn || info.project || info.tagSpans) issues.push(tag + ' legacy markup: warn=' + info.warn + ' project=' + info.project + ' tag=' + info.tagSpans);
    if (info.nav.join('|') !== NAV.join('|')) issues.push(tag + ' nav mismatch: ' + info.nav.join('/'));
  }

  async function measure(page, words) {
    return page.evaluate((words) => {
      const de = document.documentElement;
      const qsa = s => Array.from(document.querySelectorAll(s));
      const q = s => document.querySelector(s);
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
      const main = q('main');
      const text = main ? main.innerText : '';
      const canvas = q('#goldbach-canvas');
      const canvasInfo = canvas ? (() => {
        const r = canvas.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top), visible: r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight };
      })() : null;
      const ribbon = q('.prime-ribbon');
      const track = q('.prime-track');
      const headNet = q('.page-head-net');
      let headNetW = 0;
      if (headNet) { const r = headNet.getBoundingClientRect(); headNetW = Math.round(r.width); }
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
        statTexts: qsa('.stat strong').map(e => e.innerText.trim()),
        nav: qsa('.site-nav a').map(a => a.innerText.trim()),
        footerNav: qsa('.footer-nav a').length,
        footerBase: !!q('.footer-base'),
        cardsNo: qsa('.cards .card').map(c => c.getAttribute('data-no') || ''),
        canvas: canvasInfo,
        ribbon: !!ribbon,
        trackAnim: track ? getComputedStyle(track).animationName : null,
        heroEq: (q('#hero-eq') || {}).innerText || '',
        headNet: !!headNet,
        headNetW,
        chapterNo: ((q('.chapter-no') || {}).innerText || '').trim(),
        pageMeta: qsa('.page-meta > *').length,
        pageMetaText: ((q('.page-meta') || {}).innerText || '').replace(/\s+/g, ' ').trim(),
        revealPre: qsa('.reveal-pre').length,
        backTop: !!q('#back-top'),
        readBar: (q('#read-progress-bar') || {}).style ? q('#read-progress-bar').style.transform : '',
        defensiveHits: words.filter(w => text.includes(w)),
        docH: de.scrollHeight,
        resources: res,
        externalRes: res.filter(u => !(u.startsWith(location.origin + '/') || u.startsWith('data:'))),
        title: document.title,
        theme: de.getAttribute('data-theme'),
      };
    }, words);
  }

  // ---- QA sweep: 8 pages x 2 viewports, reduced motion ----
  for (const vp of [{ name: 'desktop', w: 1440, h: 1000, mobile: false }, { name: 'mobile', w: 390, h: 844, mobile: true }]) {
    const { ctx, page } = await newPage(vp.w, vp.h, vp.mobile, true);
    for (const slug of SLUGS) {
      await goto(page, slug);
      const info = await measure(page, DEFENSIVE);
      pageQA.push({ viewport: vp.name, slug, ...info });
      insideIssues(vp.name + ' ' + slug, info);
      if (info.footerNav !== 8) issues.push(vp.name + ' ' + slug + ' footer nav links=' + info.footerNav);
      if (!info.footerBase) issues.push(vp.name + ' ' + slug + ' missing .footer-base');
      if (!info.backTop) issues.push(vp.name + ' ' + slug + ' missing #back-top');
      if (info.revealPre !== 0) issues.push(vp.name + ' ' + slug + ' reveal-pre present in reduced motion: ' + info.revealPre);
      if (slug === 'index') {
        if (!info.canvas || !info.canvas.visible || info.canvas.w <= 0 || info.canvas.h <= 0) issues.push(vp.name + ' index hero canvas invalid: ' + JSON.stringify(info.canvas));
        if (!info.ribbon) issues.push(vp.name + ' index missing .prime-ribbon');
        if (info.trackAnim !== 'none') issues.push(vp.name + ' index reduced prime-track animation=' + info.trackAnim);
        if (info.heroEq !== '2026 = 23 + 2003') issues.push(vp.name + ' index hero-eq=' + info.heroEq);
        if (info.cardsNo.join(',') !== '01,02,03,04,05,06,07,08') issues.push(vp.name + ' index card data-no=' + info.cardsNo.join(','));
        if (info.statTexts.join('|') !== ORIGINAL_STATS.join('|')) issues.push(vp.name + ' index stat values not settled: ' + info.statTexts.join('|'));
      } else {
        // .page-head-net 在 390px 以下由样式隐藏（装饰性星网），存在性与桌面可见性分开断言。
        if (!info.headNet) issues.push(vp.name + ' ' + slug + ' .page-head-net missing from DOM');
        if (vp.name === 'desktop' && info.headNetW <= 0) issues.push(vp.name + ' ' + slug + ' .page-head-net has no rendered width');
        if (info.chapterNo !== CHAPTER_NO[slug]) issues.push(vp.name + ' ' + slug + ' chapter-no=' + info.chapterNo);
        if (info.pageMeta !== 3) issues.push(vp.name + ' ' + slug + ' page-meta items=' + info.pageMeta);
      }
    }
    await ctx.close();
  }

  // ---- Reduced-motion desktop: 3 screenshots + interactions ----
  {
    const { ctx, page } = await newPage(1440, 1000, false, true);
    await goto(page, 'index');
    const light = await page.evaluate(() => {
      const rect = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height) }; };
      const hero = document.querySelector('h1');
      return {
        h1: hero ? hero.innerText : null,
        h1rect: rect('h1'),
        heroBottom: rect('.hero') ? rect('.hero').bottom : null,
        canvas: rect('#goldbach-canvas'),
        eq: (document.getElementById('hero-eq') || {}).innerText || '',
        ribbon: !!document.querySelector('.prime-ribbon'),
        stats: document.querySelectorAll('.stat').length,
        statRects: Array.from(document.querySelectorAll('.stat')).map(e => { const r = e.getBoundingClientRect(); return { top: Math.round(r.top), bottom: Math.round(r.bottom) }; }),
        eyebrow: (document.querySelector('.eyebrow') || {}).innerText || '',
        cards: Array.from(document.querySelectorAll('.card h3')).map(e => e.innerText.trim()),
        cardsNo: Array.from(document.querySelectorAll('.cards .card')).map(c => c.getAttribute('data-no') || ''),
        heroVisual: rect('.hero-visual'),
        docH: document.documentElement.scrollHeight,
      };
    });
    const fr1 = await page.evaluate(() => document.getElementById('goldbach-canvas').toDataURL());
    await page.waitForTimeout(350);
    const fr2 = await page.evaluate(() => document.getElementById('goldbach-canvas').toDataURL());
    if (fr1 !== fr2) issues.push('reduced motion: hero canvas frames differ');
    await page.screenshot({ path: path.join(OUT, 'home-desktop.png'), fullPage: false });
    if (!/自建百科/.test(light.eyebrow)) issues.push('home eyebrow missing 自建百科: ' + light.eyebrow);
    const statsInFirstScreen = light.statRects.filter(r => r.top < 1000).length;
    if (statsInFirstScreen < 1) issues.push('home first screen shows no stats');
    if (!light.canvas || light.canvas.w <= 0 || light.canvas.h <= 0) issues.push('home canvas has no size: ' + JSON.stringify(light.canvas));
    if (light.eq !== '2026 = 23 + 2003') issues.push('home hero-eq mismatch: ' + light.eq);
    if (!light.ribbon || light.cardsNo.join(',') !== '01,02,03,04,05,06,07,08') issues.push('home ribbon/cards missing');
    if (statsInFirstScreen !== 3) issues.push('home first screen stat count=' + statsInFirstScreen);

    // theme toggle + persistence
    const t0 = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await page.click('#theme-toggle');
    await page.waitForTimeout(800);
    const t1 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme'), pressed: document.getElementById('theme-toggle').getAttribute('aria-pressed'), label: (document.getElementById('theme-label') || {}).innerText || '' }));
    await page.screenshot({ path: path.join(OUT, 'home-desktop-dark.png'), fullPage: false });
    if (t0 !== 'light' || t1.theme !== 'dark' || t1.stored !== 'dark' || t1.pressed !== 'true' || t1.label !== '浅色') issues.push('theme toggle failed: ' + JSON.stringify({ t0, t1 }));
    await page.reload({ waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    const t2 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme') }));
    if (t2.theme !== 'dark') issues.push('theme not persisted after reload: ' + JSON.stringify(t2));
    await page.click('#theme-toggle');
    await page.waitForTimeout(800);
    const t3 = await page.evaluate(() => ({ theme: document.documentElement.getAttribute('data-theme'), stored: localStorage.getItem('enc-theme') }));
    if (t3.theme !== 'light') issues.push('theme did not toggle back: ' + JSON.stringify(t3));

    // search: 1+1.745928
    await page.click('#search-open');
    await page.waitForTimeout(180);
    const open1 = await page.evaluate(() => !document.getElementById('search-overlay').hidden);
    await page.fill('#search-input', '1+1.745928');
    await page.waitForTimeout(280);
    const beforeDown = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, marks: document.querySelectorAll('#search-results mark').length, active: document.querySelectorAll('#search-results .search-item.active').length }));
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(100);
    const sres = await page.evaluate(() => ({
      count: document.querySelectorAll('#search-results .search-item').length,
      marks: document.querySelectorAll('#search-results mark').length,
      active: document.querySelectorAll('#search-results .search-item.active').length,
      first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '',
      text: (document.querySelector('#search-results .search-item')?.innerText || '').slice(0, 120),
    }));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(120);
    const closed = await page.evaluate(() => document.getElementById('search-overlay').hidden);
    if (!open1) issues.push('search overlay did not open by button');
    if (sres.count !== 8) issues.push('search 1+1.745928 result count=' + sres.count);
    if (sres.marks < 1) issues.push('search no <mark> highlight');
    if (beforeDown.active !== 0) issues.push('search initial active not 0/' + beforeDown.active);
    if (sres.active !== 1) issues.push('search active item after ArrowDown count=' + sres.active);
    if (sres.first !== 'results.html') issues.push('search 1+1.745928 first result=' + sres.first);
    if (!closed) issues.push('search overlay did not close on Escape');

    // slash open + empty state
    await page.keyboard.press('/');
    await page.waitForTimeout(160);
    const slashOpen = await page.evaluate(() => !document.getElementById('search-overlay').hidden);
    if (!slashOpen) issues.push('search overlay did not open with /');
    await page.fill('#search-input', 'zzzzqqqqxxxx');
    await page.waitForTimeout(180);
    const emptyText = await page.evaluate(() => (document.querySelector('#search-results .search-empty')?.innerText || '').trim());
    if (emptyText !== '没有找到与「zzzzqqqqxxxx」匹配的内容。') issues.push('search empty-state message mismatch: ' + emptyText);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(120);

    // search: 时间线 + Enter navigation
    await page.click('#search-open');
    await page.fill('#search-input', '时间线');
    await page.waitForTimeout(220);
    const timeSearch = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '' }));
    if (timeSearch.count !== 6) issues.push('search 时间线 count=' + timeSearch.count);
    if (timeSearch.first !== 'timeline.html') issues.push('search 时间线 first=' + timeSearch.first);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(600);
    const afterEnter = page.url();
    if (!/timeline\.html/.test(afterEnter)) issues.push('search Enter did not navigate to timeline: ' + afterEnter);
    // search: Lean (on timeline page)
    await goto(page, 'timeline');
    await page.click('#search-open');
    await page.fill('#search-input', 'Lean');
    await page.waitForTimeout(240);
    const leanSearch = await page.evaluate(() => ({ count: document.querySelectorAll('#search-results .search-item').length, marks: document.querySelectorAll('#search-results mark').length }));
    if (leanSearch.count !== 8) issues.push('search Lean count=' + leanSearch.count);
    if (leanSearch.marks < 1) issues.push('search Lean no mark');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(120);

    // history desktop screenshot (page-head + TOC + first story) + TOC highlight
    await goto(page, 'history');
    const histInfo = await page.evaluate(() => {
      const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top + scrollY), bottom: Math.round(b.bottom + scrollY), h: Math.round(b.height) }; };
      return {
        header: r('.site-header'), pageHead: r('.page-head'), prose: r('.prose'), lead: r('.prose .lead'),
        firstH2: r('.prose h2'), firstStory: r('.callout-story'), toc: r('.toc-panel'),
        stories: document.querySelectorAll('.callout-story').length,
        warn: document.querySelectorAll('.callout-warn').length,
        note: document.querySelectorAll('.callout-note').length,
        headNet: !!document.querySelector('.page-head-net'),
        chapterNo: (document.querySelector('.chapter-no')?.innerText || '').trim(),
        pageMeta: document.querySelectorAll('.page-meta > *').length,
        docH: document.documentElement.scrollHeight,
      };
    });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(400);
    const histAfter = await page.evaluate(() => {
      const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { top: Math.round(b.top), bottom: Math.round(b.bottom) }; };
      return {
        scrollY: Math.round(scrollY),
        header: r('.site-header'), pageHead: r('.page-head'), firstH2: r('.prose h2'), firstStory: r('.callout-story'),
        toc: r('.toc-panel'), lead: r('.prose .lead'), bar: document.getElementById('read-progress-bar').style.transform,
        activeToc: Array.from(document.querySelectorAll('.toc-panel .toc-list a.active')).map(a => a.innerText),
        stories: document.querySelectorAll('.callout-story').length,
        warn: document.querySelectorAll('.callout-warn').length,
        tagSpans: document.querySelectorAll('span.tag').length,
        backTop: document.getElementById('back-top').className,
      };
    });
    await page.screenshot({ path: path.join(OUT, 'history-desktop.png'), fullPage: false });
    if (histInfo.warn !== 0 || histAfter.tagSpans !== 0) issues.push('history still has legacy callout-warn/span.tag');
    if (!histInfo.headNet || histInfo.chapterNo !== '02' || histInfo.pageMeta !== 3) issues.push('history page-head structure missing: ' + JSON.stringify({ net: histInfo.headNet, ch: histInfo.chapterNo, meta: histInfo.pageMeta }));
    if (!histAfter.firstStory || histAfter.firstStory.top >= 1000) issues.push('history screenshot does not show a story callout: ' + JSON.stringify(histAfter.firstStory));
    if (!histAfter.firstH2 || histAfter.firstH2.top >= 1000) issues.push('history screenshot does not show first h2');
    if (histAfter.scrollY !== 0) issues.push('history screenshot not at scrollY 0: ' + histAfter.scrollY);
    if (histAfter.bar !== 'scaleX(0)') issues.push('history initial progress bar=' + histAfter.bar);
    if (/visible/.test(histAfter.backTop)) issues.push('history back-top visible at top');

    // TOC scroll highlight: third h2 should become active (scroll so it sits in the observer band)
    await page.evaluate(() => { const h = document.querySelectorAll('.prose h2')[3]; if (h) window.scrollTo(0, Math.max(0, h.getBoundingClientRect().top + scrollY - 180)); });
    await page.waitForTimeout(800);
    const tocActive = await page.evaluate(() => ({
      activeHrefs: Array.from(document.querySelectorAll('.toc-panel .toc-list a.active')).map(a => a.getAttribute('href')),
      targetId: (document.querySelectorAll('.prose h2')[3] || {}).id || '',
      targetTitle: (document.querySelectorAll('.prose h2')[3] || {}).innerText || '',
      scrollY: Math.round(scrollY),
      bar: document.getElementById('read-progress-bar').style.transform,
      backTop: document.getElementById('back-top').className,
    }));
    if (tocActive.activeHrefs.length < 1) issues.push('TOC active highlight did not update after scroll');
    if (tocActive.targetId && !tocActive.activeHrefs.includes('#' + tocActive.targetId)) issues.push('TOC active href mismatch: ' + JSON.stringify(tocActive));
    if (tocActive.bar === 'scaleX(0)') issues.push('read progress bar did not change after scroll: ' + tocActive.bar);
    if (!/visible/.test(tocActive.backTop)) issues.push('back-top not visible after scroll: ' + tocActive.scrollY);
    await page.click('#back-top');
    await page.waitForTimeout(500);
    const afterTop = await page.evaluate(() => ({ scrollY: Math.round(scrollY), bar: document.getElementById('read-progress-bar').style.transform, backTop: document.getElementById('back-top').className }));
    if (afterTop.scrollY !== 0) issues.push('back-top click did not return to top: ' + afterTop.scrollY);
    if (/visible/.test(afterTop.backTop)) issues.push('back-top still visible at top');
    if (afterTop.bar !== 'scaleX(0)') issues.push('progress bar not reset at top: ' + afterTop.bar);

    samples.push({ light, statsInFirstScreen, histInfo, histAfter, tocActive, afterTop, theme: { t0, t1, t2, t3 }, search: { open1, beforeDown, sres, closed, slashOpen, emptyText, afterEnter, timeSearch, leanSearch }, reducedCanvasFramesEqual: fr1 === fr2 });
    await ctx.close();
  }

  // ---- Reduced-motion mobile: 4 screenshots + interactions ----
  {
    const { ctx, page } = await newPage(390, 844, true, true);
    await goto(page, 'index');
    const mob = await page.evaluate(() => ({
      toggleDisplay: getComputedStyle(document.getElementById('menu-toggle')).display,
      navDisplay: getComputedStyle(document.querySelector('.site-nav')).display,
      h1: document.querySelector('h1')?.innerText,
      stats: document.querySelectorAll('.stat').length,
      statsInView: Array.from(document.querySelectorAll('.stat')).filter(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }).length,
      cards: Array.from(document.querySelectorAll('.card h3')).map(e => e.innerText.trim()),
      canvas: (() => { const c = document.getElementById('goldbach-canvas'); if (!c) return null; const r = c.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top) }; })(),
      eq: (document.getElementById('hero-eq') || {}).innerText || '',
      ribbon: !!document.querySelector('.prime-ribbon'),
      docH: document.documentElement.scrollHeight,
      backTop: !!document.getElementById('back-top'),
      footerNav: document.querySelectorAll('.footer-nav a').length,
    }));
    await page.screenshot({ path: path.join(OUT, 'home-mobile.png'), fullPage: false });
    await page.screenshot({ path: path.join(OUT, 'home-mobile-full.png'), fullPage: true });
    if (mob.toggleDisplay === 'none') issues.push('mobile menu button not visible');
    if (mob.navDisplay !== 'none') issues.push('mobile desktop nav not hidden');
    if (!mob.canvas || mob.canvas.w <= 0) issues.push('mobile hero canvas missing');
    if (mob.eq !== '2026 = 23 + 2003') issues.push('mobile hero-eq=' + mob.eq);
    if (!mob.ribbon) issues.push('mobile missing prime ribbon');
    await page.click('#menu-toggle');
    await page.waitForTimeout(300);
    const drawer = await page.evaluate(() => ({
      hidden: document.getElementById('mobile-drawer').hidden,
      links: Array.from(document.querySelectorAll('#mobile-drawer a')).map(a => a.innerText.trim()),
      expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded'),
    }));
    if (drawer.hidden || drawer.links.length !== 8 || drawer.expanded !== 'true') issues.push('mobile drawer failed: ' + JSON.stringify(drawer));
    if (drawer.links.join('|') !== NAV.join('|')) issues.push('mobile drawer labels mismatch: ' + drawer.links.join('/'));
    await page.screenshot({ path: path.join(OUT, 'mobile-menu.png'), fullPage: false });
    await page.click('#mobile-drawer a[href="results.html"]');
    await page.waitForTimeout(600);
    if (!/results\.html/.test(page.url())) issues.push('mobile drawer navigation failed: ' + page.url());
    const closedAfterNav = await page.evaluate(() => ({ hidden: document.getElementById('mobile-drawer').hidden, expanded: document.getElementById('menu-toggle').getAttribute('aria-expanded') }));
    if (!closedAfterNav.hidden) issues.push('mobile drawer did not hide after navigation');

    await goto(page, 'results');
    const tocMob = await page.evaluate(() => ({ display: getComputedStyle(document.querySelector('.toc-mobile')).display, links: document.querySelectorAll('.toc-mobile .toc-list a').length, headNet: !!document.querySelector('.page-head-net'), chapterNo: (document.querySelector('.chapter-no')?.innerText || '').trim(), pageMeta: document.querySelectorAll('.page-meta > *').length }));
    if (tocMob.display === 'none' || tocMob.links < 3) issues.push('mobile TOC not shown: ' + JSON.stringify(tocMob));
    if (!tocMob.headNet || tocMob.chapterNo !== '03' || tocMob.pageMeta !== 3) issues.push('mobile page-head structure missing: ' + JSON.stringify(tocMob));
    await page.click('#search-open');
    await page.fill('#search-input', 'Lean');
    await page.waitForTimeout(250);
    const ms = await page.evaluate(() => ({
      count: document.querySelectorAll('#search-results .search-item').length,
      marks: document.querySelectorAll('#search-results mark').length,
      sw: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      overlayOpen: !document.getElementById('search-overlay').hidden,
      first: document.querySelector('#search-results .search-item a')?.getAttribute('href') || '',
    }));
    if (ms.count !== 8) issues.push('mobile search Lean count=' + ms.count);
    if (ms.sw > 0) issues.push('mobile search overlay overflowX=' + ms.sw);
    if (!ms.overlayOpen) issues.push('mobile search overlay did not open');
    if (ms.first !== 'people.html') issues.push('mobile search Lean first=' + ms.first);
    await page.screenshot({ path: path.join(OUT, 'mobile-search.png'), fullPage: false });
    samples.push({ mobile: { mob, drawer, closedAfterNav, tocMob, ms } });
    await ctx.close();
  }

  // ---- Normal-motion interaction QA (no screenshots; timing-based checks) ----
  {
    const { ctx, page } = await newPage(1440, 1000, false, false);
    await page.goto(BASE + '/index.html', { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const n0 = await page.evaluate(() => {
      const track = document.querySelector('.prime-track');
      const ts = track ? getComputedStyle(track) : null;
      return {
        canvas: document.getElementById('goldbach-canvas').toDataURL(),
        eq: (document.getElementById('hero-eq') || {}).innerText || '',
        trackAnim: ts ? ts.animationName : null,
        trackState: ts ? ts.animationPlayState : null,
        trackTransform: ts ? ts.transform : null,
        revealAll: document.querySelectorAll('.reveal-pre').length,
        revealIn: document.querySelectorAll('.reveal-pre.in').length,
        stats: Array.from(document.querySelectorAll('.stat strong')).map(e => e.innerText.trim()),
        bar: document.getElementById('read-progress-bar').style.transform,
        docH: document.documentElement.scrollHeight,
      };
    });
    let canvasChanged = true;
    try { await page.waitForFunction(prev => document.getElementById('goldbach-canvas').toDataURL() !== prev, n0.canvas, { timeout: 5000, polling: 200 }); }
    catch (e) { canvasChanged = false; }
    let trackMoved = true;
    try { await page.waitForFunction(prev => { const t = document.querySelector('.prime-track'); return t && getComputedStyle(t).transform !== prev; }, n0.trackTransform, { timeout: 4000, polling: 200 }); }
    catch (e) { trackMoved = false; }
    const counterSamples = [];
    for (let i = 0; i < 16; i += 1) {
      await page.waitForTimeout(120);
      counterSamples.push(await page.evaluate(() => Array.from(document.querySelectorAll('.stat strong')).map(e => e.innerText.trim()).join('|')));
    }
    const counterUnique = Array.from(new Set(counterSamples)).length;
    let countersSettled = true;
    try { await page.waitForFunction(orig => JSON.stringify(Array.from(document.querySelectorAll('.stat strong')).map(e => e.innerText.trim())) === orig, JSON.stringify(ORIGINAL_STATS), { timeout: 4000 }); }
    catch (e) { countersSettled = false; }
    const nSettled = await page.evaluate(() => ({ stats: Array.from(document.querySelectorAll('.stat strong')).map(e => e.innerText.trim()), eq: (document.getElementById('hero-eq') || {}).innerText || '', trackAnim: getComputedStyle(document.querySelector('.prime-track')).animationName, trackState: getComputedStyle(document.querySelector('.prime-track')).animationPlayState }));
    const revealBefore = await page.evaluate(() => ({ all: document.querySelectorAll('.reveal-pre').length, in: document.querySelectorAll('.reveal-pre.in').length }));
    await page.evaluate(() => { const h = document.querySelectorAll('.prose h2')[2]; if (h) window.scrollTo({ top: Math.max(0, h.getBoundingClientRect().top + scrollY), behavior: 'instant' }); });
    await page.waitForTimeout(900);
    const revealAfter = await page.evaluate(() => ({ all: document.querySelectorAll('.reveal-pre').length, in: document.querySelectorAll('.reveal-pre.in').length }));
    const nScroll = await page.evaluate(() => ({ scrollY: Math.round(scrollY), bar: document.getElementById('read-progress-bar').style.transform, backTop: document.getElementById('back-top').className }));
    await page.click('#back-top');
    let backToTop = true;
    try { await page.waitForFunction(() => Math.round(scrollY) === 0, null, { timeout: 4000 }); }
    catch (e) { backToTop = false; }
    await page.waitForTimeout(200);
    const nTop = await page.evaluate(() => ({ scrollY: Math.round(scrollY), bar: document.getElementById('read-progress-bar').style.transform, backTop: document.getElementById('back-top').className }));
    if (!canvasChanged) issues.push('normal motion: hero canvas frames did not change');
    if (!trackMoved) issues.push('normal motion: prime-track transform did not move');
    if (n0.trackAnim !== 'ribbon' || n0.trackState !== 'running') issues.push('normal motion: prime-track animation not running: ' + JSON.stringify({ a: n0.trackAnim, s: n0.trackState }));
    if (counterUnique < 2) issues.push('normal motion: counter values never changed');
    if (!countersSettled) issues.push('normal motion: counters did not settle to original values');
    if (revealBefore.all < 1) issues.push('normal motion: no .reveal-pre elements created');
    if (!(revealAfter.in > revealBefore.in)) issues.push('normal motion: reveal .in did not increase on scroll: ' + revealBefore.in + '->' + revealAfter.in);
    if (!/visible/.test(nScroll.backTop)) issues.push('normal motion: back-top not visible after scroll');
    if (!backToTop) issues.push('normal motion: back-top click did not return to top');
    samples.push({ normalMotion: { canvasChanged, trackMoved, trackAnim: n0.trackAnim, trackState: n0.trackState, counterUnique, counterSamples, countersSettled, stats: nSettled.stats, eqStart: n0.eq, eqSettled: nSettled.eq, revealBefore, revealAfter, scroll: nScroll, top: nTop, n0RevealAll: n0.revealAll, n0RevealIn: n0.revealIn } });
    await ctx.close();
  }

  await browser.close();
  const summary = { issues, reqCount, externalRequests, pageQA, samples, nav: NAV, defensiveWordlist: DEFENSIVE };
  fs.writeFileSync(process.env.ENC_QA_JSON || '/tmp/enc-preview-tools/final-qa.json', JSON.stringify(summary, null, 1));
  console.log('ISSUES=' + JSON.stringify(issues));
  console.log('REQUESTS=' + reqCount + ' EXTERNAL=' + JSON.stringify(externalRequests));
  console.log('SAMPLES=' + JSON.stringify(samples, null, 1));
  console.log('QA_SUMMARY=' + JSON.stringify(pageQA.map(p => ({ vp: p.viewport, slug: p.slug, overflowX: p.overflowX, bodyOX: p.bodyOverflowX, outside: p.outside.length, extRes: p.externalRes.length, toc: p.tocLinks, tables: p.tables, stories: p.stories, warn: p.warn, tag: p.tagSpans, stats: p.stats, h1: p.h1, h2: p.h2, docH: p.docH, headNet: p.headNet, ch: p.chapterNo, meta: p.pageMeta, canvas: p.canvas, ribbon: p.ribbon, backTop: p.backTop, footerNav: p.footerNav, defens: p.defensiveHits.length }))));
})();
