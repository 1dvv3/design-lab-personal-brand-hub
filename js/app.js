/* June Hartley — receipt slip cart + form-as-sentence validation.
   Seam physics live in js/seam.js; maths in js/logic.js.
   v2 deletions: persona switcher, arrange/blocks, share buttons,
   uniform reveals — and their storage keys are cleared on load. */
(function () {
  'use strict';
  if (window.__hubInit) return;
  window.__hubInit = true;

  var L = window.HubLogic || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  try {
    localStorage.removeItem('hub-persona');
    localStorage.removeItem('hub-blocks');
  } catch (e) {}
  delete document.documentElement.dataset.persona; /* v1 skin attribute, if a cached page set it */

  /* ---------- toast (v4: optionally carries one real action link) ---------- */
  var toastEl = $('#toast'), toastTimer = null;
  function dismissToast() {
    if (!toastEl) return;
    toastEl.classList.remove('show');
    toastEl.classList.remove('has-action');
    clearTimeout(toastTimer);
  }
  function toast(msg, action) {
    if (!toastEl) return;
    toastEl.textContent = '';
    toastEl.appendChild(document.createTextNode(msg));
    if (action && action.href) {
      toastEl.appendChild(document.createTextNode(' '));
      var a = document.createElement('a');
      a.className = 'toast-action';
      a.href = action.href;
      a.textContent = action.label || 'See it \u2197';
      a.addEventListener('click', dismissToast);
      toastEl.appendChild(a);
      toastEl.classList.add('has-action');
    } else {
      toastEl.classList.remove('has-action');
    }
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    /* an actionable toast stays long enough to be read and used */
    toastTimer = setTimeout(dismissToast, action ? 6000 : 3200);
  }
  window.HubToast = toast;

  /* ---------- receipt slip cart ---------- */
  var products = $$('[data-id][data-price]').map(function (el) {
    return {
      id: el.getAttribute('data-id'),
      name: el.getAttribute('data-name') || el.getAttribute('data-id'),
      price: Number(el.getAttribute('data-price')) || 0
    };
  });
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('hub-cart') || '{}') || {}; } catch (e) { cart = {}; }

  var totalsOf = L.cartTotals || function () {
    return { count: 0, subtotal: 0, shipping: 0, total: 0, lines: [], toFreeShipping: 0 };
  };
  var money = L.formatMoney || function (c) { return '$' + (c / 100).toFixed(2); };

  function renderReceipt() {
    var totals = totalsOf(cart, products);
    var byId = {};
    products.forEach(function (p) { byId[p.id] = p; });

    $$('[data-cart-count]').forEach(function (el) { el.textContent = String(totals.count); });

    var linesEl = $('#cartLines');
    if (linesEl) {
      linesEl.innerHTML = '';
      totals.lines.forEach(function (line) {
        var li = document.createElement('li');

        var name = document.createElement('span');
        name.className = 'cart-line-name';
        name.textContent = byId[line.id].name;

        var controls = document.createElement('span');
        controls.className = 'cart-line-controls';
        var minus = document.createElement('button');
        minus.type = 'button'; minus.textContent = '−';
        minus.setAttribute('aria-label', 'Remove one ' + byId[line.id].name);
        minus.addEventListener('click', function () { setQty(line.id, line.qty - 1); });
        var qty = document.createElement('span');
        qty.className = 'cart-line-qty';
        qty.textContent = String(line.qty);
        qty.setAttribute('aria-label', 'Quantity ' + line.qty);
        var plus = document.createElement('button');
        plus.type = 'button'; plus.textContent = '+';
        plus.setAttribute('aria-label', 'Add one more ' + byId[line.id].name);
        plus.addEventListener('click', function () { setQty(line.id, line.qty + 1); });
        controls.appendChild(minus); controls.appendChild(qty); controls.appendChild(plus);

        var total = document.createElement('span');
        total.className = 'cart-line-total';
        total.textContent = money(line.line);

        li.appendChild(name); li.appendChild(controls); li.appendChild(total);
        linesEl.appendChild(li);
      });
    }
    var empty = $('#cartEmpty');
    if (empty) empty.hidden = totals.count > 0;
    var sub = $('#cartSubtotal'), ship = $('#cartShipping'), grand = $('#cartTotal');
    if (sub) sub.textContent = money(totals.subtotal);
    if (ship) ship.textContent = totals.subtotal === 0 ? money(0)
      : (totals.shipping === 0 ? 'Free' : money(totals.shipping));
    if (grand) grand.textContent = money(totals.total);

    var note = $('.cart-note');
    if (note) {
      note.textContent = totals.count === 0
        ? 'Free shipping at $75.00 and over, otherwise $6.00 flat.'
        : totals.toFreeShipping > 0
          ? money(totals.toFreeShipping) + ' away from free shipping. Otherwise $6.00 flat.'
          : 'Shipping is free on this order.';
    }
    var checkout = $('#checkoutBtn');
    if (checkout) checkout.disabled = totals.count === 0;
    try { localStorage.setItem('hub-cart', JSON.stringify(cart)); } catch (e) {}
    return totals;
  }

  function setQty(id, qty) {
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 99);
    renderReceipt();
  }

  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-add');
      setQty(id, (cart[id] || 0) + 1);
      var p = products.filter(function (x) { return x.id === id; })[0];
      toast('On the receipt: ' + (p ? p.name : id) + '.',
        { href: '#receipt', label: 'See the receipt \u2197' });
      /* header count pulses so the eye connects button -> header -> cart */
      $$('[data-cart-count]').forEach(function (el) {
        el.classList.remove('count-pulse');
        void el.offsetWidth; /* restart the animation */
        el.classList.add('count-pulse');
        setTimeout(function () { el.classList.remove('count-pulse'); }, 700);
      });
    });
  });

  var checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', function () {
    var totals = totalsOf(cart, products);
    var msg = $('#checkoutMsg');
    if (msg) msg.textContent = 'Demo checkout: ' + totals.count + ' item' +
      (totals.count === 1 ? '' : 's') + ', total ' + money(totals.total) +
      '. No payment was taken, because June is fictional.';
    toast('Demo checkout complete. No payment taken.');
  });
  if (products.length) renderReceipt();
  window.Receipt = {
    add: function (id) { setQty(id, (cart[id] || 0) + 1); },
    setQty: setQty,
    totals: function () { return totalsOf(cart, products); },
    cart: function () { return Object.assign({}, cart); }
  };

  /* ---------- form-as-sentence validation ---------- */
  function setFieldError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message || '';
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  /* revalidate a field live once it has been flagged, so the sentence
     repairs itself as the reader types */
  function liveRepair(input, errorEl, validate) {
    if (!input) return;
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      var result = validate(input.value);
      setFieldError(input, errorEl, result.ok ? '' : result.error);
    });
  }
  var validateEmail = L.validateEmail || function (v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim())
      ? { ok: true, value: String(v).trim().toLowerCase() }
      : { ok: false, error: 'That does not look like an email address. It needs an @ and a domain.' };
  };

  var nlForm = $('#newsletterForm');
  if (nlForm) {
    var nlEmail = $('#nlEmail');
    liveRepair(nlEmail, $('#nlError'), validateEmail);
    nlForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var result = validateEmail(nlEmail.value);
      if (!result.ok) {
        setFieldError(nlEmail, $('#nlError'), result.error);
        var m = $('#nlMsg'); if (m) m.textContent = '';
        nlEmail.focus();
        return;
      }
      setFieldError(nlEmail, $('#nlError'), '');
      var msg = $('#nlMsg');
      if (msg) msg.textContent = 'Subscribed: ' + result.value +
        '. First letter arrives on the first Sunday of next month. (Demo: nothing was sent.)';
      toast('Subscribed to the first-Sunday letter.');
      nlForm.reset();
    });
  }

  var contactForm = $('#contactForm');
  if (contactForm) {
    var validateContact = L.validateContact || function () { return { ok: true, errors: {} }; };
    var fields = { name: $('#cName'), email: $('#cEmail'), message: $('#cMessage') };
    var errors = { name: $('#cNameError'), email: $('#cEmailError'), message: $('#cMessageError') };
    liveRepair(fields.email, errors.email, validateEmail);
    liveRepair(fields.name, errors.name, function (v) {
      return String(v || '').trim().length >= 2
        ? { ok: true } : { ok: false, error: 'Tell me your name, at least two characters.' };
    });
    liveRepair(fields.message, errors.message, function (v) {
      return String(v || '').trim().length >= 12
        ? { ok: true } : { ok: false, error: 'Give me a little more to go on, at least a sentence.' };
    });
    contactForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var values = {
        name: fields.name ? fields.name.value : '',
        email: fields.email ? fields.email.value : '',
        message: fields.message ? fields.message.value : ''
      };
      var result = validateContact(values);
      setFieldError(fields.name, errors.name, result.errors.name);
      setFieldError(fields.email, errors.email, result.errors.email);
      setFieldError(fields.message, errors.message, result.errors.message);
      if (!result.ok) {
        var m = $('#contactMsg');
        if (m) m.textContent = 'A few blanks in the letter need attention before it can be sent.';
        var firstBad = result.errors.name ? fields.name
          : (result.errors.email ? fields.email : fields.message);
        if (firstBad) firstBad.focus();
        return;
      }
      var msg = $('#contactMsg');
      if (msg) msg.textContent = 'Thank you, ' + values.name.trim() +
        '. Your letter is noted. (Demo: it stayed in this tab.)';
      toast('Letter noted. Thank you.');
      contactForm.reset();
      ['name', 'email', 'message'].forEach(function (k) { setFieldError(fields[k], errors[k], ''); });
    });
  }

  /* ---------- copy the closing email ---------- */
  function copyText(text, doneMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(doneMsg); }
      catch (e) { toast('Copy failed. The address is on the poster.'); }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(doneMsg); }, fallback);
    } else fallback();
  }
  var copyEmail = $('#copyEmail');
  if (copyEmail) copyEmail.addEventListener('click', function () {
    copyText('hello@junehartley.example', 'Email address copied.');
    var state = $('#copyState');
    if (state) {
      state.textContent = 'Copied.';
      setTimeout(function () { state.textContent = ''; }, 2500);
    }
  });

  /* ---------- essay reading progress (fallback where scroll-timeline
     is unsupported; layout CSS handles the modern path) ---------- */
  var progress = $('.progress');
  if (progress && !(window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()'))) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }


  /* ---------- v3: ledger sticky plate swap ---------- */
  var ledgerImg = $('#ledgerPlateImg');
  if (ledgerImg) {
    var ledgerFig = ledgerImg.closest('.ledger-plate');
    $$('.essay-entry[data-plate-src]').forEach(function (entry) {
      function swap() {
        var src = entry.getAttribute('data-plate-src');
        if (!src || ledgerImg.getAttribute('src') === src) return;
        if (ledgerFig) ledgerFig.classList.add('swap');
        var pre = new Image();
        pre.onload = function () {
          ledgerImg.src = src;
          if (ledgerFig) ledgerFig.classList.remove('swap');
        };
        pre.onerror = function () {
          /* unfinished plate may not exist yet: hand-ruled blank via essay plate */
          ledgerImg.src = 'assets/essay-quiet.webp';
          if (ledgerFig) ledgerFig.classList.remove('swap');
        };
        pre.src = src;
      }
      entry.addEventListener('mouseenter', swap);
      entry.addEventListener('focus', swap);
    });
  }

  /* ---------- v4: unfinished essays are previews, not dead tab stops ---------- */
  $$('.essay-unfinished').forEach(function (el) { el.removeAttribute('tabindex'); });

  /* ---------- v4: "Ask me about X" prefills the contact letter ---------- */
  function prefillAsk(topic) {
    var msg = $('#cMessage');
    if (!msg || !topic) return;
    /* accept either a topic ("Fieldlog") or a ready prefix ("About Fieldlog: ") */
    var prefix = /^About .+:\s*$/.test(topic) ? topic.replace(/\s*$/, ' ') : 'About ' + topic + ': ';
    if (msg.value.indexOf(prefix) !== 0) {
      msg.value = prefix + msg.value.replace(/^About [^:]+:\s*/, '');
    }
    msg.dispatchEvent(new Event('input', { bubbles: true }));
  }
  $$('[data-ask],[data-prefill],a.ask-action,a.ask').forEach(function (el) {
    el.addEventListener('click', function () {
      var topic = el.getAttribute('data-ask') || el.getAttribute('data-prefill') || '';
      prefillAsk(topic);
      /* land in the letter ready to type, after the anchor scroll */
      setTimeout(function () {
        var msg = $('#cMessage');
        if (msg) { msg.focus({ preventScroll: true }); }
      }, 650);
    });
  });
  /* also honour ?about=Fieldlog#closing style links */
  try {
    var about = new URLSearchParams(window.location.search).get('about');
    if (about) prefillAsk(about);
  } catch (e) {}

  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.body.classList.add('ready'); });
  });
})();
