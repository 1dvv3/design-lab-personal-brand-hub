/* June Hartley — seam physics v3 (hard-stuff builder B).
   One seam for the whole poster sheet. Pointer (opening panel), drag
   handles, keyboard, essay hover-lean, letter-focus lean and scroll
   chapter targets all write a TARGET; a single spring (damping ratio
   ~0.82, one breathing overshoot) integrates the actual value and writes
   --seam inline on every .chapter, --clip (seam in element-local %) on
   every [data-seam-clip], --misreg/--overprint/--seam-vel for print
   truth, and per-letter Archivo wdth breathing on the wordmark.
   Chapter-hold: the seam holds each chapter's target for its full height
   and only travels in a 60vh zone straddling chapter boundaries, so it
   never crosses reading text mid-chapter (audit finding 1 / S1).
   Pointer target is lagged (heavy sheet, never glued to the cursor);
   extremes rubber-band; drag release carries momentum with soft stops.
   Reduced motion: seam rests at chapter targets, no pointer/breathing/
   parallax. Content never depends on the seam. */
(function () {
  'use strict';
  if (window.__seamInit) return;
  var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter[data-seam]'));
  if (!chapters.length || document.documentElement.dataset.seam === 'off') return;
  window.__seamInit = true;
  document.documentElement.classList.add('js-seam');

  /* seam.css carries hero/print/handle systems; load if page didn't link */
  (function loadCss() {
    if (document.querySelector('link[href$="css/seam.css"]')) return;
    var src = (document.currentScript && document.currentScript.src) || '';
    var href = src ? src.replace(/js\/seam\.js.*$/, 'css/seam.css') : 'css/seam.css';
    var link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href; link.dataset.seamCss = '';
    document.head.appendChild(link);
  })();

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)');
  var small = function () { return window.innerWidth <= 720; };
  function bounds() { return small() ? [18, 82] : [32, 68]; }
  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function smoothstep(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  /* rubber-band: beyond the bound, travel resists (excess x 0.18, max +6) */
  function rubber(v) {
    var b = bounds();
    if (v < b[0]) return b[0] - Math.min(6, (b[0] - v) * 0.18);
    if (v > b[1]) return b[1] + Math.min(6, (v - b[1]) * 0.18);
    return v;
  }

  var meta = chapters.map(function (el) {
    return {
      el: el,
      id: el.id || el.getAttribute('data-chapter') || '',
      ink: el.getAttribute('data-ink') || 'split',
      target: parseFloat(el.getAttribute('data-seam')) || 50,
      top: 0, bottom: 0
    };
  });
  var handles = Array.prototype.slice.call(document.querySelectorAll('[data-seam-handle]'));
  var topEdge = document.querySelector('.top-edge');
  var hero = meta[0].el;
  var clipEls = Array.prototype.slice.call(document.querySelectorAll('[data-seam-clip]'))
    .map(function (el) { return { el: el, left: 0, width: 1 }; });

  function targetFor(c) {
    if (!small()) return c.target;
    /* mobile remap: warm 86 / cold 14 / deep+split 50 (column >= 86%) */
    return c.target > 55 ? 86 : (c.target < 45 ? 14 : 50);
  }
  function refreshAnchors() {
    var sy = window.scrollY;
    meta.forEach(function (c) {
      var r = c.el.getBoundingClientRect();
      c.top = r.top + sy; c.bottom = r.bottom + sy;
    });
    clipEls.forEach(function (c) {
      var r = c.el.getBoundingClientRect();
      c.left = r.left; c.width = Math.max(1, r.width);
    });
    updateHandleBounds();
  }
  /* chapter-hold scroll target: hold target_i until 30vh before the
     boundary, blend across the 60vh zone straddling it, then hold next */
  function scrollTarget() {
    var centre = window.scrollY + window.innerHeight / 2;
    var zone = window.innerHeight * 0.3;
    for (var i = 0; i < meta.length - 1; i++) {
      var boundary = meta[i].bottom;
      if (centre < boundary - zone) return targetFor(meta[i]);
      if (centre <= boundary + zone) {
        var t = smoothstep((centre - (boundary - zone)) / (zone * 2));
        return targetFor(meta[i]) + (targetFor(meta[i + 1]) - targetFor(meta[i])) * t;
      }
    }
    return targetFor(meta[meta.length - 1]);
  }
  function activeChapter() {
    var mid = window.scrollY + window.innerHeight / 2, best = meta[0];
    meta.forEach(function (c) { if (mid >= c.top) best = c; });
    return best;
  }

  /* --- state --- */
  var x = 50, v = 0;          // seam % and velocity %/s
  var manual = null;          // drag/keyboard target, released on scroll
  var manualScrollY = 0, manualSetAt = 0;
  var pointerRaw = null;      // rubber-banded pointer target
  var suppressPointer = null; // after drag release, hover must not re-grab the seam
  var pointerLag = 50;        // lagged pointer (heavy sheet)
  var lean = 0;               // essay/letter hover-focus lean toward warm
  var dragging = null, dragVel = 0, lastDragT = 0, lastDragVal = 50;
  var lastInt = -1, lastChapter = '';
  /* v4 invitation breath: one gentle 50 -> 57 -> 50 lean on first load
     (once per session, never under reduced motion) so the seam teaches
     itself by moving; any real input cancels it instantly. */
  var inviteStart = 0, inviteDone = false;
  function inviteTarget(now) {
    if (!inviteStart || inviteDone) return null;
    var t = (now - inviteStart) / 1600;
    if (t >= 1) { inviteDone = true; inviteStart = 0; return null; }
    return 50 + 7 * Math.sin(Math.PI * t);
  }
  function cancelInvite() { inviteDone = true; inviteStart = 0; }

  function currentTarget() {
    if (manual !== null) return manual;
    if (pointerRaw !== null) return pointerLag;
    var invite = inviteTarget(performance.now());
    if (invite !== null) return invite;
    return clamp(scrollTarget() + lean, 12, 90);
  }

  /* --- justified type fit + per-letter breathing --- */
  function splitLetters(el) {
    if (el.querySelector('[data-letter]')) return;
    var text = el.textContent.trim().toUpperCase();
    el.textContent = '';
    text.split('').forEach(function (ch) {
      var s = document.createElement('span');
      s.setAttribute('data-letter', '');
      s.textContent = ch;
      el.appendChild(s);
    });
  }
  document.querySelectorAll('.reprise [data-fit]').forEach(splitLetters);
  /* inject misregistration ghosts where markup has none (reprise, email) */
  ['.reprise', '.email-line'].forEach(function (sel) {
    var host = document.querySelector(sel);
    if (!host || host.querySelector('.wm-ghost,.em-ghost')) return;
    var src = host.querySelector('.wm-warm,.em-warm');
    if (!src) return;
    var ghost = src.cloneNode(true);
    ghost.className = src.className.replace('wm-warm', 'wm-ghost').replace('em-warm', 'em-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    host.insertBefore(ghost, host.firstChild);
  });

  var wordmark = document.getElementById('name');
  var letterGroups = [];   // [{els:[span...] per copy, centres:[px]}]
  function collectLetters() {
    letterGroups = [];
    if (!wordmark) return;
    ['wm-june', 'wm-hartley'].forEach(function (key) {
      var lines = wordmark.querySelectorAll('[data-fit="' + key + '"]');
      var copies = Array.prototype.map.call(lines, function (l) {
        return Array.prototype.slice.call(l.querySelectorAll('[data-letter]'));
      });
      var centres = copies.length ? copies[0].map(function (s) {
        var r = s.getBoundingClientRect(); return r.left + r.width / 2;
      }) : [];
      letterGroups.push({ copies: copies, centres: centres, last: [] });
    });
  }
  function breathe(seamPct) {
    if (reduced.matches) return;
    var seamPx = seamPct / 100 * window.innerWidth;
    var range = window.innerWidth * 0.38;
    letterGroups.forEach(function (g) {
      g.centres.forEach(function (cx, i) {
        /* letters near the seam condense (wdth 70), far letters expand (125) */
        var wdth = Math.round(70 + 55 * smoothstep(Math.abs(cx - seamPx) / range));
        if (g.last[i] === wdth) return;
        g.last[i] = wdth;
        var fvs = '"wdth" ' + wdth + ', "wght" 800';
        g.copies.forEach(function (copy) {
          if (copy[i]) copy[i].style.fontVariationSettings = fvs;
        });
      });
    });
  }
  function naturalWidth(line) {
    var letters = line.querySelectorAll('[data-letter]');
    if (letters.length) {
      var w = 0;
      letters.forEach(function (s) { w += s.getBoundingClientRect().width; });
      return w;
    }
    var range = document.createRange();
    range.selectNodeContents(line);
    return range.getBoundingClientRect().width;
  }
  function fitGroup(host, key, targetW) {
    var lines = host.querySelectorAll('[data-fit="' + key + '"]');
    if (!lines.length) return 0;
    lines.forEach(function (l) { l.style.fontSize = '100px'; });
    var nat = naturalWidth(lines[0]);
    if (!nat) return 0;
    var size = 100 * (targetW * 0.96) / nat;
    lines.forEach(function (l) { l.style.fontSize = size.toFixed(1) + 'px'; });
    /* correction pass: flex space-between can let glyphs overflow the
       measure (footer Y clipped at the sheet edge) — measure the real
       laid-out letter sum and shrink until it truly fits */
    var actual = naturalWidth(lines[0]);
    if (actual > targetW * 0.985) {
      size = size * (targetW * 0.96) / actual;
      lines.forEach(function (l) { l.style.fontSize = size.toFixed(1) + 'px'; });
    }
    return size;
  }
  function fitType() {
    if (wordmark) {
      wordmark.style.width = '';
      collectLetters(); breathe(50);
      var measure = wordmark.clientWidth;
      var june = fitGroup(wordmark, 'wm-june', measure);
      var hart = fitGroup(wordmark, 'wm-hartley', measure);
      /* cap total height so the poster fits one viewport: shrink the
         measure (edges stay flush) rather than letting lines overflow */
      var totalH = (june + hart) * 0.86;
      var capH = window.innerHeight * (small() ? 0.36 : 0.62);
      if (totalH > capH && totalH > 0) {
        var scale = capH / totalH;
        wordmark.style.width = Math.round(measure * scale) + 'px';
        fitGroup(wordmark, 'wm-june', measure * scale);
        fitGroup(wordmark, 'wm-hartley', measure * scale);
      }
      /* second pass: breathing wdth depends on final letter centres,
         so refit once with centres/breathing from the fitted layout */
      collectLetters(); breathe(50);
      var mw = wordmark.clientWidth;
      fitGroup(wordmark, 'wm-june', mw);
      fitGroup(wordmark, 'wm-hartley', mw);
      collectLetters();
    }
    var reprise = document.querySelector('.reprise');
    if (reprise) {
      var rw = reprise.clientWidth;
      fitGroup(reprise, 'rp-june', rw);
      fitGroup(reprise, 'rp-hartley', rw);
    }
    var email = document.querySelector('.email-line');
    if (email) {
      var target = email.clientWidth * 0.99;
      email.style.fontSize = '100px';
      var probe;
      if (small()) {
        /* stacked parts: fit the longest part to the measure */
        var parts = email.querySelectorAll('.em-cold .em-part');
        probe = 0;
        parts.forEach(function (p) { probe = Math.max(probe, naturalWidth(p)); });
      } else {
        probe = naturalWidth(email.querySelector('.em-cold'));
      }
      if (probe) email.style.fontSize = (100 * target / probe).toFixed(1) + 'px';
    }
    refreshAnchors();
  }

  /* --- grounds: minority saturation (softened 0.28) + header sync --- */
  var FIELDS = {
    warmField: [231, 207, 172], warmSat: [196, 106, 53],
    coldField: [199, 214, 226], coldSat: [94, 132, 163]
  };
  function mix(a, b, t) {
    return 'rgb(' + a.map(function (n, i) { return Math.round(n + (b[i] - n) * t); }).join(',') + ')';
  }
  function paintGrounds() {
    var amount = Math.min(1, Math.abs(x - 50) / 22) * 0.28;
    meta.forEach(function (c) {
      if (c.ink === 'warm') {
        c.el.style.setProperty('--cold-field', mix(FIELDS.coldField, FIELDS.coldSat, amount));
        c.el.style.removeProperty('--warm-field');
      } else if (c.ink === 'cold') {
        c.el.style.setProperty('--warm-field', mix(FIELDS.warmField, FIELDS.warmSat, amount));
        c.el.style.removeProperty('--cold-field');
      } else {
        c.el.style.removeProperty('--warm-field');
        c.el.style.removeProperty('--cold-field');
      }
    });
    if (topEdge) {
      var deep = activeChapter().ink === 'deep';
      var left = deep ? '#2c3a2e' : mix(FIELDS.warmField, FIELDS.warmSat, x < 50 ? amount : 0);
      var right = deep ? '#22332c' : mix(FIELDS.coldField, FIELDS.coldSat, x > 50 ? amount : 0);
      topEdge.style.background =
        'linear-gradient(90deg,' + left + ' 0 ' + x.toFixed(2) + '%,' + right + ' ' + x.toFixed(2) + '%)';
    }
  }
  function paintHeaderInk() {
    if (!topEdge) return;
    var deep = activeChapter().ink === 'deep';
    var seamPx = x / 100 * window.innerWidth;
    topEdge.querySelectorAll('a').forEach(function (a) {
      if (deep) { a.style.color = '#f0ead8'; return; }
      var r = a.getBoundingClientRect();
      a.style.color = (r.left + r.width / 2) < seamPx ? '#38220f' : '#1d3040';
    });
  }

  /* --- parallax: transform-only, lagged by the same scroll wake --- */
  var parallaxEls = reduced.matches ? [] : Array.prototype.slice.call(
    document.querySelectorAll('.figure-june,.minority .cutout,.work .plate img,.plate-verso img,.ledger-plate img'));
  function paintParallax() {
    if (!parallaxEls.length) return;
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -80 || r.top > vh + 80) return;
      var off = clamp((r.top + r.height / 2 - vh / 2) * -0.035, -16, 16);
      el.style.setProperty('--py', off.toFixed(1) + 'px');
    });
  }

  function paint() {
    var pct = x.toFixed(2) + '%';
    var shadow = clamp(v * 0.25, -16, 16).toFixed(1) + 'px';
    var misreg = reduced.matches ? 1 : clamp(1 + v * 0.055, -4, 4);
    var overprint = reduced.matches ? 9 : 9 + clamp(Math.abs(v) * 0.09, 0, 8);
    meta.forEach(function (c) {
      c.el.style.setProperty('--seam', pct);
      c.el.style.setProperty('--seam-shadow', shadow);
    });
    var root = document.documentElement.style;
    root.setProperty('--seam-vel', v.toFixed(2));
    root.setProperty('--misreg', misreg.toFixed(2) + 'px');
    root.setProperty('--overprint', overprint.toFixed(1) + 'px');
    var seamPx = x / 100 * window.innerWidth;
    clipEls.forEach(function (c) {
      c.el.style.setProperty('--clip', clamp((seamPx - c.left) / c.width * 100, 0, 100).toFixed(2) + '%');
    });
    breathe(x);
    /* v4 payoff coupling: the widened corner speaks at full ink, the
       narrowed corner eases back — dragging chooses a half of June */
    var warmO = x >= 50 ? 1 : Math.max(0.52, 1 - (50 - x) / 18 * 0.48);
    var coldO = x <= 50 ? 1 : Math.max(0.52, 1 - (x - 50) / 18 * 0.48);
    root.setProperty('--corner-warm-o', warmO.toFixed(3));
    root.setProperty('--corner-cold-o', coldO.toFixed(3));
    paintGrounds();
    paintParallax();
    var rounded = Math.round(x);
    if (rounded !== lastInt) {
      lastInt = rounded;
      handles.forEach(function (h) {
        h.setAttribute('aria-valuenow', String(rounded));
        h.setAttribute('aria-valuetext', rounded + ' percent stories, ' + (100 - rounded) + ' percent systems');
      });
      paintHeaderInk();
      document.dispatchEvent(new CustomEvent('seamchange', {
        detail: { seam: x, target: currentTarget(), chapter: activeChapter().id }
      }));
    }
    var active = activeChapter();
    if (active.id !== lastChapter) {
      lastChapter = active.id;
      document.documentElement.dataset.activeChapter = active.id;
      document.documentElement.dataset.ink = active.ink;
      paintHeaderInk();
    }
  }

  /* --- spring ticker: k=64, c=2*0.82*sqrt(k)=13.1 (breathing overshoot) --- */
  var raf = null, lastT = 0;
  function tick(t) {
    raf = null;
    var dt = clamp((t - lastT) / 1000 || 0.016, 0.001, 0.1);
    lastT = t;
    if (pointerRaw !== null) {
      pointerLag += (pointerRaw - pointerLag) * (1 - Math.exp(-dt / 0.11));
    }
    var target = currentTarget();
    if (reduced.matches) { x = target; v = 0; paint(); return; }
    var steps = Math.max(1, Math.ceil(dt / 0.0167)), h = dt / steps;
    for (var i = 0; i < steps; i++) {
      v += (64 * (target - x) - 13.1 * v) * h;
      x += v * h;
    }
    var pointerSettled = pointerRaw === null || Math.abs(pointerRaw - pointerLag) < 0.02;
    if (!inviteStart && Math.abs(target - x) < 0.01 && Math.abs(v) < 0.05 && pointerSettled) {
      x = target; v = 0; paint(); return;
    }
    paint();
    raf = requestAnimationFrame(tick);
  }
  function wake() {
    if (raf === null) { lastT = performance.now(); raf = requestAnimationFrame(tick); }
  }

  /* --- scroll choreography --- */
  var scrollEndTimer = null;
  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) cancelInvite();
    if (manual !== null && !dragging && performance.now() - manualSetAt > 350 && Math.abs(window.scrollY - manualScrollY) > 30) {
      manual = null;
    }
    if (pointerRaw !== null && window.scrollY > hero.offsetHeight * 0.8) pointerRaw = null;
    wake();
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(function () { refreshAnchors(); wake(); }, 180);
  }, { passive: true });

  /* --- pointer in the opening panel (fine pointers only, lagged) --- */
  hero.addEventListener('pointermove', function (ev) {
    if (inviteStart) cancelInvite(); /* real hand takes over mid-breath */
    if (reduced.matches || !finePointer.matches || dragging) return;
    if (ev.pointerType && ev.pointerType !== 'mouse' && ev.pointerType !== 'pen') return;
    var val = ev.clientX / window.innerWidth * 100;
    if (suppressPointer !== null) {
      if (Math.abs(val - suppressPointer) < 2) return;
      suppressPointer = null;
    }
    pointerRaw = rubber(val);
    wake();
  });
  hero.addEventListener('pointerleave', function () { pointerRaw = null; suppressPointer = null; wake(); });

  /* --- drag handles: rubber-band travel, momentum release, soft stop --- */
  function setManual(value, hardClamp) {
    var b = bounds();
    manual = hardClamp ? clamp(value, b[0], b[1]) : rubber(value);
    manualScrollY = window.scrollY; manualSetAt = performance.now();
    wake();
  }
  function updateHandleBounds() {
    var b = bounds();
    handles.forEach(function (h) {
      h.setAttribute('aria-valuemin', String(b[0]));
      h.setAttribute('aria-valuemax', String(b[1]));
    });
  }
  handles.forEach(function (handle) {
    handle.addEventListener('pointerdown', function (ev) {
      cancelInvite();
      dragging = handle;
      handle.dataset.dragging = 'true';
      try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
      dragVel = 0; lastDragT = performance.now();
      lastDragVal = ev.clientX / window.innerWidth * 100;
      setManual(lastDragVal);
      ev.preventDefault();
    });
    handle.addEventListener('pointermove', function (ev) {
      if (dragging !== handle) return;
      var val = ev.clientX / window.innerWidth * 100;
      var now = performance.now();
      var dt = Math.max(8, now - lastDragT) / 1000;
      dragVel = dragVel * 0.65 + ((val - lastDragVal) / dt) * 0.35;
      lastDragT = now; lastDragVal = val;
      setManual(val);
    });
    function endDrag() {
      if (dragging !== handle) return;
      dragging = null;
      delete handle.dataset.dragging;
      /* flick momentum: project the target, soft-stop at the bounds */
      var b = bounds();
      manual = clamp((manual !== null ? manual : x) + clamp(dragVel, -160, 160) * 0.16, b[0], b[1]);
      pointerRaw = null; suppressPointer = lastDragVal;
      manualScrollY = window.scrollY;
      wake();
    }
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
    handle.addEventListener('keydown', function (ev) {
      cancelInvite();
      var step = ev.shiftKey ? 5 : 1, handled = true, b = bounds();
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') setManual((manual !== null ? manual : x) - step, true);
      else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') setManual((manual !== null ? manual : x) + step, true);
      else if (ev.key === 'Home') setManual(b[0], true);
      else if (ev.key === 'End') setManual(b[1], true);
      else handled = false;
      if (handled) ev.preventDefault();
    });
    handle.addEventListener('click', function (ev) { ev.preventDefault(); });
  });

  /* --- leans: essay hover/focus + letter input focus (sheet leans warm) --- */
  document.querySelectorAll('[data-seam-lean]').forEach(function (el) {
    var amount = parseFloat(el.getAttribute('data-seam-lean')) || 4;
    el.addEventListener('mouseenter', function () { if (!reduced.matches) { lean = amount; wake(); } });
    el.addEventListener('mouseleave', function () { lean = 0; wake(); });
    el.addEventListener('focus', function () { if (!reduced.matches) { lean = amount; wake(); } });
    el.addEventListener('blur', function () { lean = 0; wake(); });
  });
  var nlEmail = document.getElementById('nlEmail');
  if (nlEmail) {
    nlEmail.addEventListener('focus', function () { if (!reduced.matches) { lean = 5; wake(); } });
    nlEmail.addEventListener('blur', function () { lean = 0; wake(); });
  }

  /* --- sticky catch springs: 7px settle with overshoot on stage entry --- */
  if (!reduced.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
    var catchIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.animate(
          [{ translate: '0 7px' }, { translate: '0 -2px', offset: 0.65 }, { translate: '0 0' }],
          { duration: 560, easing: 'cubic-bezier(.25,.9,.3,1.15)' });
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.work .plate,.receipt-slip,.ledger-plate')
      .forEach(function (el) { catchIO.observe(el); });
  }

  /* --- refresh points --- */
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { fitType(); wake(); }, 120);
  });
  window.addEventListener('load', function () { fitType(); wake(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fitType(); wake(); });
  }
  if (reduced.addEventListener) reduced.addEventListener('change', wake);
  if ('ResizeObserver' in window) {
    var roTimer = null;
    var ro = new ResizeObserver(function () {
      clearTimeout(roTimer);
      roTimer = setTimeout(refreshAnchors, 200);
    });
    meta.forEach(function (c) { ro.observe(c.el); });
  }

  fitType();
  refreshAnchors();
  x = reduced.matches ? currentTarget() : 50;
  /* arm the invitation: 600ms after load, only at the top of the sheet,
     once per session; the spring does the travelling, handle included */
  if (!reduced.matches && window.scrollY < 40) {
    var seen = false;
    try { seen = sessionStorage.getItem('hub-seam-invite') === '1'; } catch (e) {}
    if (!seen) {
      try { sessionStorage.setItem('hub-seam-invite', '1'); } catch (e) {}
      /* arm 600ms after load so the poster (and its type) has settled;
         arming at parse time can spend the breath behind font swap */
      var armInvite = function () {
        setTimeout(function () {
          if (inviteDone || manual !== null || pointerRaw !== null || dragging ||
              window.scrollY >= 40 || reduced.matches) return;
          inviteStart = performance.now();
          wake();
        }, 600);
      };
      if (document.readyState === 'complete') armInvite();
      else window.addEventListener('load', armInvite, { once: true });
    } else inviteDone = true;
  } else inviteDone = true;
  pointerLag = x;
  paint();
  wake();

  window.Seam = {
    get: function () { return x; },
    target: currentTarget,
    set: function (v2) { setManual(v2, true); },
    release: function () { manual = null; pointerRaw = null; lean = 0; wake(); },
    refresh: function () { fitType(); wake(); },
    chapters: meta.map(function (c) { return { id: c.id, ink: c.ink, target: c.target }; })
  };
})();
