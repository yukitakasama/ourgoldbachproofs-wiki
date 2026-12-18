// ourgoldbachproofs百科 前端交互（零依赖，file:// 与 http 均可用）
// 视觉层：主题、滚动进度、回到顶部、入场揭示、数字滚动、Goldbach 星图与素数对跑马灯
// 功能层：移动抽屉、站内搜索、目录高亮
(function () {
  'use strict';

  var THEME_KEY = 'enc-theme';
  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer = !!(window.matchMedia && window.matchMedia('(pointer: fine)').matches);

  function safe(fn) {
    try { fn(); } catch (e) { if (window.console && console.warn) console.warn('[enc]', e); }
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ================= 主题 ================= */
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
      root.classList.add('theme-anim');
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* 忽略隐私模式下的存储失败 */ }
      syncThemeButton();
      window.setTimeout(function () { root.classList.remove('theme-anim'); }, 520);
    });
  }

  /* ================= 滚动进度 / 回到顶部 ================= */
  var backTop = null;
  var ringFg = null;
  var RING_C = 2 * Math.PI * 18;

  safe(function initBackTop() {
    backTop = document.createElement('button');
    backTop.type = 'button';
    backTop.className = 'back-top';
    backTop.id = 'back-top';
    backTop.setAttribute('aria-label', '回到顶部');
    backTop.setAttribute('title', '回到顶部');
    backTop.innerHTML = '<svg viewBox="0 0 44 44" aria-hidden="true" focusable="false"><defs><linearGradient id="bt-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#72f0e0"/><stop offset="1" stop-color="#f5d391"/></linearGradient></defs><circle class="ring-bg" cx="22" cy="22" r="18"/><circle class="ring-fg" cx="22" cy="22" r="18"/></svg><span class="arrow" aria-hidden="true">↑</span>';
    document.body.appendChild(backTop);
    ringFg = backTop.querySelector('.ring-fg');
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  });

  safe(function initScroll() {
    var bar = document.getElementById('read-progress-bar');
    var header = document.querySelector('.site-header');
    var ticking = false;
    function update() {
      ticking = false;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var y = window.pageYOffset || doc.scrollTop || 0;
      var p = Math.min(1, Math.max(0, y / max));
      root.style.setProperty('--progress', p.toFixed(4));
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (backTop && ringFg) {
        backTop.classList.toggle('visible', y > 640);
        ringFg.style.strokeDashoffset = String(RING_C * (1 - p));
      }
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ================= 入场揭示 ================= */
  safe(function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    function clearAll() {
      $all('.reveal-pre').forEach(function (el) { el.classList.add('in'); });
    }
    window.addEventListener('error', clearAll);
    var hero = document.querySelector('.hero');
    if (hero) {
      var heroEls = $all('.hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .lede, .hero-copy > .hero-actions, .hero-copy > .hero-note, .hero-visual', hero);
      var delays = [0, 90, 180, 260, 330, 140];
      heroEls.forEach(function (el, i) {
        el.classList.add('reveal-pre');
        el.style.setProperty('--rv-delay', (delays[i] || 0) + 'ms');
      });
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          heroEls.forEach(function (el) { el.classList.add('in'); });
        });
      });
    }
    var targets = [];
    function gather(sel, step) {
      $all(sel).forEach(function (el, i) {
        if (el.classList.contains('reveal-pre')) return;
        el.classList.add('reveal-pre');
        if (step) el.style.setProperty('--rv-delay', Math.min(i * step, 420) + 'ms');
        targets.push(el);
      });
    }
    gather('.home-prose > *:not(.hero):not(.stats):not(.cards)', 0);
    gather('.prose:not(.home-prose) > .lead, .prose:not(.home-prose) > h2, .prose:not(.home-prose) > h3, .prose:not(.home-prose) > p, .prose:not(.home-prose) > ul, .prose:not(.home-prose) > ol, .prose:not(.home-prose) > .table-wrap, .prose:not(.home-prose) > .callout, .prose:not(.home-prose) > .quote, .prose:not(.home-prose) > pre, .prose:not(.home-prose) > blockquote, .prose:not(.home-prose) > hr', 0);
    gather('.stats .stat', 55);
    gather('.cards .card', 45);
    if (!targets.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    targets.forEach(function (el) { io.observe(el); });
    window.setTimeout(function () {
      targets.forEach(function (el) { el.classList.add('in'); });
    }, 12000);
  });

  /* ================= 卡片：幽灵编号 / 箭头 / 指针光斑 ================= */
  safe(function initCards() {
    $all('.card').forEach(function (card) {
      var kicker = card.querySelector('.card-kicker');
      if (kicker && !card.hasAttribute('data-no')) {
        var m = /^(\d{2})/.exec(kicker.textContent || '');
        if (m) card.setAttribute('data-no', m[1]);
      }
      if (!card.querySelector('.card-go')) {
        var go = document.createElement('span');
        go.className = 'card-go';
        go.setAttribute('aria-hidden', 'true');
        go.textContent = '↗';
        card.appendChild(go);
      }
      if (finePointer && !reduceMotion) {
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--cx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--cy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        });
      }
    });
  });

  /* ================= 统计数字滚动 ================= */
  safe(function initCounters() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    $all('.stat strong').forEach(function (el) {
      if (el.hasAttribute('data-counted')) return;
      var original = el.textContent.trim();
      var m = /^(\d[\d,]*(?:\.\d+)?)(\+|\s*万|)$/.exec(original);
      if (!m) return;
      var target = parseFloat(m[1].replace(/,/g, ''));
      if (!isFinite(target) || target <= 0) return;
      var suffix = m[2];
      var decimals = (m[1].split('.')[1] || '').length;
      var hasComma = /,/.test(m[1]);
      var started = false;
      function run() {
        if (started) return;
        started = true;
        var t0 = null;
        var dur = 1150;
        function tick(now) {
          if (t0 === null) t0 = now;
          var p = Math.min(1, (now - t0) / dur);
          var e = 1 - Math.pow(1 - p, 3);
          var val = target * e;
          var txt = decimals ? val.toFixed(decimals) : String(Math.round(val));
          if (hasComma) txt = Number(txt).toLocaleString('en-US');
          el.textContent = txt + suffix;
          if (p < 1) window.requestAnimationFrame(tick);
          else el.textContent = original;
        }
        window.requestAnimationFrame(tick);
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { run(); io.disconnect(); }
        });
      }, { threshold: 0.45 });
      el.setAttribute('data-counted', 'pending');
      io.observe(el);
    });
  });

  /* ================= Goldbach 星图（首页 Hero） ================= */
  safe(function initGoldbachHero() {
    var canvas = document.getElementById('goldbach-canvas');
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var hero = canvas.closest ? canvas.closest('.hero') : null;
    var eqEl = document.getElementById('hero-eq');
    var N = 2026;
    function sieve(n) {
      var a = new Uint8Array(n + 1); a.fill(1); a[0] = 0; a[1] = 0;
      for (var i = 2; i * i <= n; i += 1) if (a[i]) for (var j = i * i; j <= n; j += i) a[j] = 0;
      return a;
    }
    function mulberry32(a) {
      return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    var isPrime = sieve(N);
    var pairs = [];
    for (var p = 2; p <= N / 2; p += 1) if (isPrime[p] && isPrime[N - p]) pairs.push([p, N - p]);
    var K = pairs.length;
    var rnd = mulberry32(20261123);
    var stars = [];
    for (var s = 0; s < 30; s += 1) stars.push({ x: 0.06 + rnd() * 0.88, y: 0.06 + rnd() * 0.88, r: 0.6 + rnd() * 1.5, ph: rnd() * 6.283, sp: 0.35 + rnd() * 0.85 });
    var hi = 0, lastEqHi = -1;
    var intro = 1500, slot = 1150;
    var start = 0, raf = null, running = false, visible = true;

    function setEq(idx) {
      if (!eqEl || !pairs[idx]) return;
      eqEl.textContent = N + ' = ' + pairs[idx][0] + ' + ' + pairs[idx][1];
    }
    function roundRect(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }
    function drawTag(text, x, y, align, color, w) {
      var fs = Math.max(9.5, w * 0.022);
      ctx.save();
      ctx.font = '600 ' + fs.toFixed(1) + 'px ui-monospace, "DejaVu Sans Mono", monospace';
      var tw = ctx.measureText(text).width;
      var padX = fs * 0.55;
      var bw = tw + padX * 2;
      var bh = fs * 1.72;
      var bx = align === 'left' ? x : x - bw;
      bx = Math.max(4, Math.min(w - 4 - bw, bx));
      var by = Math.max(4, Math.min(w - 4 - bh, y - bh / 2));
      ctx.fillStyle = 'rgba(5, 16, 28, 0.9)';
      roundRect(ctx, bx, by, bw, bh, bh / 2);
      ctx.fill();
      ctx.globalAlpha = 0.5;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = color;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, bx + padX, by + bh / 2 + 0.5);
      ctx.restore();
    }

    function draw(now) {
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(120, Math.round(rect.width || canvas.clientWidth || 360));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var px = Math.round(w * dpr);
      if (canvas.width !== px || canvas.height !== px) { canvas.width = px; canvas.height = px; }
      ctx.setTransform(px / w, 0, 0, px / w, 0, 0);
      ctx.clearRect(0, 0, w, w);
      var cx = w / 2, cy = w / 2, R = w * 0.33;
      var t = reduceMotion ? 0 : (now - start);
      var prog = reduceMotion ? 1 : Math.min(1, Math.max(0, t / intro));
      var sel = 0;
      if (reduceMotion) { sel = 0; }
      else if (t > intro + 250) { sel = Math.floor((t - intro - 250) / slot) % K; }
      else { sel = 0; }
      if (!reduceMotion && sel !== lastEqHi) { lastEqHi = sel; setEq(sel); }

      // 星点
      for (var i = 0; i < stars.length; i += 1) {
        var st = stars[i];
        var tw = reduceMotion ? 0.55 : (0.35 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.0007 * st.sp + st.ph)));
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * w, st.r * (w / 430), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 211, 145, ' + (tw * 0.55).toFixed(3) + ')';
        ctx.fill();
      }

      // 外环与刻度
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.915, 0, Math.PI * 2); ctx.stroke();
      for (var k = 0; k < 48; k += 1) {
        var ang = (k * Math.PI * 2) / 48;
        var r1 = R + 7 * (w / 430);
        var r2 = r1 + (k % 4 === 0 ? 6 : 3) * (w / 430);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + (k % 4 === 0 ? 0.17 : 0.08) + ')';
        ctx.stroke();
      }
      // 左右半弧：右 mint（p），左 gold（q）
      var gR = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
      gR.addColorStop(0, 'rgba(114, 240, 224, 0.62)'); gR.addColorStop(1, 'rgba(114, 240, 224, 0.14)');
      ctx.lineWidth = 1.6; ctx.strokeStyle = gR;
      ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      var gL = ctx.createLinearGradient(cx, cy - R, cx, cy + R);
      gL.addColorStop(0, 'rgba(245, 211, 145, 0.62)'); gL.addColorStop(1, 'rgba(245, 211, 145, 0.14)');
      ctx.strokeStyle = gL;
      ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
      ctx.restore();

      // 端点：圆周上按纵向等距分布，弦水平
      var ends = [];
      for (var q = 0; q < K; q += 1) {
        var yy = cy + ((q / (K - 1)) * 2 - 1) * R * 0.93;
        var dx = Math.sqrt(Math.max(0, R * R - (yy - cy) * (yy - cy)));
        ends.push({ y: yy, r: cx + dx, l: cx - dx });
      }

      // 弦与端点
      for (var q2 = 0; q2 < K; q2 += 1) {
        var en = ends[q2];
        var show = Math.min(1, Math.max(0, prog * (K + 3) - q2));
        if (show <= 0) continue;
        var on = q2 === sel;
        var cg = ctx.createLinearGradient(en.l, en.y, en.r, en.y);
        cg.addColorStop(0, 'rgba(245, 211, 145, ' + (0.11 + 0.11 * show).toFixed(3) + ')');
        cg.addColorStop(1, 'rgba(114, 240, 224, ' + (0.11 + 0.11 * show).toFixed(3) + ')');
        ctx.save();
        if (on) {
          ctx.shadowColor = 'rgba(255, 226, 168, 0.6)';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 1.9;
          ctx.strokeStyle = 'rgba(255, 238, 204, 0.94)';
        } else {
          ctx.lineWidth = 1;
          ctx.strokeStyle = cg;
        }
        ctx.beginPath();
        ctx.moveTo(en.l, en.y);
        ctx.lineTo(en.r, en.y);
        ctx.stroke();
        ctx.restore();
        var nr = on ? 3.7 : 2.2;
        ctx.beginPath(); ctx.arc(en.r, en.y, nr, 0, Math.PI * 2);
        ctx.fillStyle = on ? '#b9fff2' : 'rgba(114, 240, 224, 0.85)'; ctx.fill();
        ctx.beginPath(); ctx.arc(en.l, en.y, nr, 0, Math.PI * 2);
        ctx.fillStyle = on ? '#ffe6b3' : 'rgba(245, 211, 145, 0.85)'; ctx.fill();
      }

      // 高亮弦：两颗光点（q 金 / p 青）从两端相向而行，在弦心相遇，像一对素数奔赴彼此
      if (!reduceMotion) {
        var eS = ends[sel];
        var u = ((t - intro - 250) / slot) % 1;
        if (u < 0) u = 0;
        var span = eS.r - eS.l;
        var xl = eS.l + span * u;
        var xr = eS.r - span * u;
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(255, 236, 190, 0.9)';
        ctx.beginPath(); ctx.arc(xl, eS.y, 3, 0, Math.PI * 2); ctx.fillStyle = '#ffe6b3'; ctx.fill();
        ctx.beginPath(); ctx.arc(xr, eS.y, 3, 0, Math.PI * 2); ctx.fillStyle = '#b9fff2'; ctx.fill();
        var meet = 1 - Math.min(1, Math.abs(xl - xr) / (span * 0.16));
        if (meet > 0.02) {
          ctx.globalAlpha = meet * 0.85;
          ctx.strokeStyle = '#fff3d6';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.arc((xl + xr) / 2, eS.y, 6 + 12 * meet, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.restore();
      }

      // 中央徽章
      var med = ctx.createRadialGradient(cx, cy, w * 0.015, cx, cy, w * 0.23);
      med.addColorStop(0, 'rgba(7, 22, 36, 0.96)');
      med.addColorStop(0.62, 'rgba(7, 22, 36, 0.86)');
      med.addColorStop(1, 'rgba(7, 22, 36, 0)');
      ctx.fillStyle = med;
      ctx.beginPath(); ctx.arc(cx, cy, w * 0.238, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 211, 145, 0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, w * 0.158, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.beginPath(); ctx.arc(cx, cy, w * 0.184, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(245, 211, 145, 0.74)';
      ctx.font = '600 ' + Math.round(w * 0.021) + 'px ui-monospace, "DejaVu Sans Mono", monospace';
      ctx.fillText('N =', cx, cy - w * 0.064);
      ctx.fillStyle = '#fbf7ec';
      ctx.font = '700 ' + Math.round(w * 0.12) + 'px Georgia, "Times New Roman", "Noto Serif", serif';
      ctx.fillText(String(N), cx, cy + w * 0.008);
      ctx.fillStyle = 'rgba(114, 240, 224, 0.92)';
      ctx.font = '600 ' + Math.round(w * 0.032) + 'px Georgia, "Times New Roman", "Noto Serif", serif';
      ctx.fillText('p + q', cx, cy + w * 0.108);

      // 高亮素数对的标签
      var e2 = ends[sel];
      drawTag(String(pairs[sel][0]), e2.r + 9 * (w / 430), e2.y, 'left', '#b9fff2', w);
      drawTag(String(pairs[sel][1]), e2.l - 9 * (w / 430), e2.y, 'right', '#ffe6b3', w);
    }

    function loop(now) {
      if (!running) return;
      draw(now);
      raf = window.requestAnimationFrame(loop);
    }
    function play() {
      if (reduceMotion || running || !visible || document.hidden) return;
      running = true;
      start = performance.now();
      raf = window.requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      if (raf) window.cancelAnimationFrame(raf);
      raf = null;
    }

    if (reduceMotion) {
      draw(0);
      setEq(0);
    } else {
      lastEqHi = 0;
      setEq(0);
      start = performance.now();
      draw(start);
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            visible = en.isIntersecting;
            if (visible) play(); else stop();
          });
        }, { threshold: 0.04 });
        io.observe(canvas);
      } else {
        play();
      }
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) stop(); else play();
      });
      if ('ResizeObserver' in window) {
        var ro = new ResizeObserver(function () { if (!running) draw(performance.now()); });
        ro.observe(canvas);
      } else {
        window.addEventListener('resize', function () { if (!running) draw(performance.now()); });
      }
    }

    // 指针柔光：让 hero 的氛围随鼠标移动
    if (hero && finePointer && !reduceMotion) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        if (!r.width || !r.height) return;
        hero.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      });
    }
  });

  /* ================= 素数对跑马灯 ================= */
  safe(function initPrimeRibbon() {
    var hero = document.querySelector('.home-prose .hero');
    if (!hero) return;
    if (document.querySelector('.prime-ribbon')) return;
    var Ns = [4, 6, 8, 10, 20, 30, 48, 100, 2026];
    var maxN = 2026;
    var a = new Uint8Array(maxN + 1); a.fill(1); a[0] = 0; a[1] = 0;
    for (var i = 2; i * i <= maxN; i += 1) if (a[i]) for (var j = i * i; j <= maxN; j += i) a[j] = 0;
    var items = [];
    Ns.forEach(function (n) {
      for (var p = 2; p <= n / 2; p += 1) {
        if (a[p] && a[n - p]) { items.push([p, n - p, n]); break; }
      }
    });
    // 2026 再加两组代表性分拆
    items.push([29, 1997, 2026]);
    items.push([1013, 1013, 2026]);
    function group() {
      return '<div class="prime-group">' + items.map(function (it) {
        return '<span class="prime-pair">' + it[0] + '<i>+</i>' + it[1] + '<i>=</i><b>' + it[2] + '</b></span>';
      }).join('') + '</div>';
    }
    var ribbon = document.createElement('div');
    ribbon.className = 'prime-ribbon';
    ribbon.setAttribute('aria-hidden', 'true');
    ribbon.innerHTML = '<div class="prime-track">' + group() + group() + '</div>';
    hero.insertAdjacentElement('afterend', ribbon);
  });

  /* ================= 移动端导航抽屉 ================= */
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
    document.addEventListener('click', function (e) {
      if (drawer.hidden) return;
      var t = e.target;
      if (t === menuBtn || (menuBtn.contains && menuBtn.contains(t))) return;
      if (drawer.contains && drawer.contains(t)) return;
      setDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); menuBtn.focus(); }
    });
  }

  /* ================= 搜索浮层（不发起任何网络请求） ================= */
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
      var t = terms[j].replace(/[.*+?^$()|[\]\\]/g, '\\$&');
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
      window.location.href = currentResults[activeIndex].page.slug + '.html';
    } else if (currentResults[0]) {
      window.location.href = currentResults[0].page.slug + '.html';
    }
  }

  if (openBtn) openBtn.addEventListener('click', openSearch);
  if (closeBtn) closeBtn.addEventListener('click', closeSearch);
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeSearch(); });
  if (input) {
    input.addEventListener('input', function () { renderResults(input.value); });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIndex - 1); }
      else if (e.key === 'Enter') { e.preventDefault(); goActive(); }
      else if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    });
  }
  if (resultsEl) resultsEl.addEventListener('click', function (e) {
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

  /* ================= 目录高亮 ================= */
  safe(function initToc() {
    if (!('IntersectionObserver' in window)) return;
    var tocLinks = $all('.toc-panel a[href^="#"], .toc-mobile a[href^="#"]');
    if (!tocLinks.length) return;
    var map = {};
    tocLinks.forEach(function (a) {
      var id = a.getAttribute('href').slice(1);
      if (!map[id]) map[id] = [];
      map[id].push(a);
    });
    var headings = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!headings.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove('active'); });
        (map[entry.target.id] || []).forEach(function (a) { a.classList.add('active'); });
      });
    }, { rootMargin: '-15% 0px -75% 0px', threshold: 0 });
    headings.forEach(function (h) { observer.observe(h); });
  });
})();
