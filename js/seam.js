/* June Hartley — seam physics (hard-stuff).
   One seam for the whole poster sheet. Pointer (opening panel), drag handles,
   keyboard, essay hover-lean and scroll chapter targets all write a TARGET;
   a single spring integrates the actual value and writes --seam (percent)
   inline on every .chapter, so the seam line stays continuous down the sheet
   and the dual-copy wordmark/email re-ink as it passes.
   Chapter colour merges in: the minority ink band saturates as the seam
   widens the dominant half, and the top edge split follows the seam.
   Reduced motion: seam rests at each chapter target, instant, no pointer
   tracking, no flex/parallax. Content never depends on the seam. */
(function () {
  'use strict';
  if (window.__seamInit) return;
  var chapters = Array.prototype.slice.call(document.querySelectorAll('.chapter[data-seam]'));
  if (!chapters.length || document.documentElement.dataset.seam === 'off') return;
  window.__seamInit = true;

  var L = window.HubLogic || {};
  var clampSeam = L.clampSeam || function (v, small) {
    return Math.min(small ? 78 : 68, Math.max(small ? 22 : 32, Number(v) || 50));
  };
  var seamAt = L.seamAt || function (y, anchors) {
    if (!anchors.length) return 50;
    var cur = anchors[0].target;
    anchors.forEach(function (a) { if (y >= a.at) cur = a.target; });
    return cur;
  };

  /* seam.css carries velocity shadow / flex / disc; load it if the page
     didn't link it (path derived from this script, file:// safe). */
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

  var meta = chapters.map(function (el) {
    return {
      el: el,
      id: el.id || el.getAttribute('data-chapter') || '',
      ink: el.getAttribute('data-ink') || 'split',
      target: parseFloat(el.getAttribute('data-seam')) || 50,
      at: 0
    };
  });
  var handles = Array.prototype.slice.call(document.querySelectorAll('[data-seam-handle]'));
  var topEdge = document.querySelector('.top-edge');
  var hero = meta[0].el;

  function refreshAnchors() {
    var vh = window.innerHeight;
    meta.forEach(function (c) {
      var top = c.el.getBoundingClientRect().top + window.scrollY;
      /* settle shortly after the chapter head enters, not at its centre:
         tall chapters (the bench) would otherwise read for screens with
         the seam still crossing the composed column */
      c.at = Math.round(top + Math.min(c.el.offsetHeight / 2, vh * 0.75) - vh / 2);
    });
    meta[0].at = Math.min(0, meta[0].at);
    updateHandleBounds();
  }

  /* --- state --- */
  var x = 50;            // actual seam percent
  var v = 0;             // velocity, percent per second
  var manual = null;     // drag/keyboard target, released on scroll
  var manualScrollY = 0;
  var pointer = null;    // opening-panel pointer target
  var lean = 0;          // essay hover lean, percent toward warm
  var dragging = null;   // handle element while dragging
  var lastInt = -1, lastChapter = '';

  function scrollTarget() {
    if (!small()) return seamAt(window.scrollY, meta);
    /* small screens: remap chapter targets BEFORE blending — warm chapters
       open to 78, cold to 22 — so the reading column (style.css mobile)
       sits on its own ink with the band word clear, and the blend between
       chapters stays continuous instead of jumping at a threshold */
    var anchors = meta.map(function (c) {
      return { at: c.at, target: c.target > 55 ? 78 : (c.target < 45 ? 22 : 50) };
    });
    return seamAt(window.scrollY, anchors);
  }
  function currentTarget() {
    if (manual !== null) return manual;
    if (pointer !== null) return pointer;
    return Math.min(82, Math.max(18, scrollTarget() + lean));
  }
  function activeChapter() {
    var mid = window.scrollY + window.innerHeight / 2, best = meta[0];
    meta.forEach(function (c) {
      var top = c.el.getBoundingClientRect().top + window.scrollY;
      if (mid >= top) best = c;
    });
    return best;
  }

  /* minority-band saturation: mix field toward saturated ink */
  var FIELDS = {
    warmField: [231, 207, 172], warmSat: [196, 106, 53],
    coldField: [199, 214, 226], coldSat: [94, 132, 163]
  };
  function mix(a, b, t) {
    return 'rgb(' + a.map(function (n, i) { return Math.round(n + (b[i] - n) * t); }).join(',') + ')';
  }
  function paintGrounds() {
    var amount = Math.min(1, Math.abs(x - 50) / 22) * 0.38;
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
      topEdge.style.color = deep ? '#f0ead8' : '';
    }
  }

  function paint() {
    var pct = x.toFixed(2) + '%';
    var shadow = Math.max(-16, Math.min(16, v * 0.25)).toFixed(1) + 'px';
    var flex = reduced.matches ? 1 : 1 + Math.min(0.025, Math.abs(v) * 0.0005);
    var shift = reduced.matches ? 0 : Math.max(-14, Math.min(14, -v * 0.18));
    meta.forEach(function (c) {
      c.el.style.setProperty('--seam', pct);
      c.el.style.setProperty('--seam-shadow', shadow);
      c.el.style.setProperty('--seam-flex', flex.toFixed(4));
      c.el.style.setProperty('--scene-shift', shift.toFixed(1) + 'px');
    });
    paintGrounds();
    var rounded = Math.round(x);
    if (rounded !== lastInt) {
      lastInt = rounded;
      handles.forEach(function (h) {
        h.setAttribute('aria-valuenow', String(rounded));
        h.setAttribute('aria-valuetext', rounded + ' percent stories, ' + (100 - rounded) + ' percent systems');
      });
      document.dispatchEvent(new CustomEvent('seamchange', {
        detail: { seam: x, target: currentTarget(), chapter: activeChapter().id }
      }));
    }
    var active = activeChapter();
    if (active.id !== lastChapter) {
      lastChapter = active.id;
      document.documentElement.dataset.activeChapter = active.id;
      document.documentElement.dataset.ink = active.ink;
    }
  }

  /* --- spring ticker: one rAF, only while settling or inputs are live --- */
  var raf = null, lastT = 0;
  function tick(t) {
    raf = null;
    var dt = Math.min(0.033, Math.max(0.001, (t - lastT) / 1000 || 0.016));
    lastT = t;
    var target = currentTarget();
    if (reduced.matches) {
      x = target; v = 0; paint(); return;
    }
    /* near-critically damped spring: k=55, c=14 (2*sqrt(k) ~= 14.8) */
    var accel = 55 * (target - x) - 14 * v;
    v += accel * dt;
    x += v * dt;
    if (Math.abs(target - x) < 0.01 && Math.abs(v) < 0.05) {
      x = target; v = 0; paint(); return; /* settled: stop the loop */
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
    if (manual !== null && !dragging && Math.abs(window.scrollY - manualScrollY) > 30) {
      manual = null; /* scrolling hands the seam back to the chapters */
    }
    if (pointer !== null && window.scrollY > hero.offsetHeight * 0.8) pointer = null;
    wake();
    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(function () { refreshAnchors(); wake(); }, 180);
  }, { passive: true });

  /* --- pointer in the opening panel (fine pointers only) --- */
  hero.addEventListener('pointermove', function (ev) {
    if (reduced.matches || !finePointer.matches || dragging) return;
    if (ev.pointerType && ev.pointerType !== 'mouse' && ev.pointerType !== 'pen') return;
    pointer = clampSeam(ev.clientX / window.innerWidth * 100, false);
    wake();
  });
  hero.addEventListener('pointerleave', function () { pointer = null; wake(); });

  /* --- drag handles (hero + closing): touch-action none in layout CSS,
         so page scroll is never hijacked; drag is handle-only --- */
  function setManual(value) {
    manual = clampSeam(value, small());
    manualScrollY = window.scrollY;
    wake();
  }
  function updateHandleBounds() {
    handles.forEach(function (h) {
      h.setAttribute('aria-valuemin', small() ? '22' : '32');
      h.setAttribute('aria-valuemax', small() ? '78' : '68');
    });
  }
  handles.forEach(function (handle) {
    handle.addEventListener('pointerdown', function (ev) {
      dragging = handle;
      handle.dataset.dragging = 'true';
      try { handle.setPointerCapture(ev.pointerId); } catch (e) {}
      setManual(ev.clientX / window.innerWidth * 100);
      ev.preventDefault();
    });
    handle.addEventListener('pointermove', function (ev) {
      if (dragging !== handle) return;
      setManual(ev.clientX / window.innerWidth * 100);
    });
    function endDrag() {
      if (dragging !== handle) return;
      dragging = null;
      delete handle.dataset.dragging;
      manualScrollY = window.scrollY; /* hold until the reader scrolls on */
      wake();
    }
    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
    handle.addEventListener('keydown', function (ev) {
      var step = ev.shiftKey ? 5 : 1, handled = true;
      if (ev.key === 'ArrowLeft' || ev.key === 'ArrowDown') setManual((manual !== null ? manual : x) - step);
      else if (ev.key === 'ArrowRight' || ev.key === 'ArrowUp') setManual((manual !== null ? manual : x) + step);
      else if (ev.key === 'Home') setManual(small() ? 22 : 32);
      else if (ev.key === 'End') setManual(small() ? 78 : 68);
      else handled = false;
      if (handled) ev.preventDefault();
    });
    /* a click without drag must not submit/navigate anything */
    handle.addEventListener('click', function (ev) { ev.preventDefault(); });
  });

  /* --- essay hover lean: the sheet leans into stories --- */
  document.querySelectorAll('[data-seam-lean]').forEach(function (el) {
    var amount = parseFloat(el.getAttribute('data-seam-lean')) || 4;
    el.addEventListener('mouseenter', function () { if (!reduced.matches) { lean = amount; wake(); } });
    el.addEventListener('mouseleave', function () { lean = 0; wake(); });
    el.addEventListener('focus', function () { if (!reduced.matches) { lean = amount; wake(); } });
    el.addEventListener('blur', function () { lean = 0; wake(); });
  });

  /* --- refresh points --- */
  window.addEventListener('resize', function () { refreshAnchors(); wake(); });
  window.addEventListener('load', function () { refreshAnchors(); wake(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { refreshAnchors(); wake(); });
  }
  if (reduced.addEventListener) reduced.addEventListener('change', wake);

  refreshAnchors();
  x = reduced.matches ? currentTarget() : 50; /* spring in from centre on load */
  paint();
  wake();

  window.Seam = {
    get: function () { return x; },
    target: currentTarget,
    set: setManual,
    release: function () { manual = null; pointer = null; lean = 0; wake(); },
    refresh: function () { refreshAnchors(); wake(); },
    chapters: meta.map(function (c) { return { id: c.id, ink: c.ink, target: c.target }; })
  };
})();
