/* Pure logic for the hub. Works in the browser (window.HubLogic) and in Node for tests.
   v2: persona/block/hash systems deleted; cart, forms and seam maths remain. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.HubLogic = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function validateEmail(value) {
    var v = String(value == null ? '' : value).trim();
    if (!v) return { ok: false, error: 'Enter your email address.' };
    if (v.length > 254) return { ok: false, error: 'That address is too long. Check for a stray paste.' };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      return { ok: false, error: 'That does not look like an email address. It needs an @ and a domain.' };
    }
    return { ok: true, value: v.toLowerCase() };
  }

  function validateContact(fields) {
    var errors = {};
    var name = String((fields && fields.name) || '').trim();
    var message = String((fields && fields.message) || '').trim();
    var email = validateEmail(fields && fields.email);
    if (name.length < 2) errors.name = 'Tell me your name, at least two characters.';
    if (!email.ok) errors.email = email.error;
    if (message.length < 12) errors.message = 'Give me a little more to go on, at least a sentence.';
    return { ok: Object.keys(errors).length === 0, errors: errors };
  }

  /* cart: {productId: qty}; products: [{id, price}] price in cents.
     Shipping: free at $75+, otherwise $6 flat, $0 when empty. */
  function cartTotals(cart, products) {
    var byId = {};
    products.forEach(function (p) { byId[p.id] = p; });
    var count = 0, subtotal = 0, lines = [];
    Object.keys(cart || {}).forEach(function (id) {
      var qty = Math.max(0, Math.floor(Number(cart[id]) || 0));
      if (!byId[id] || qty === 0) return;
      var line = qty * byId[id].price;
      count += qty; subtotal += line;
      lines.push({ id: id, qty: qty, unit: byId[id].price, line: line });
    });
    var shipping = subtotal === 0 ? 0 : (subtotal >= 7500 ? 0 : 600);
    return {
      count: count, subtotal: subtotal, shipping: shipping,
      total: subtotal + shipping, lines: lines,
      toFreeShipping: subtotal === 0 || subtotal >= 7500 ? 0 : 7500 - subtotal
    };
  }

  function formatMoney(cents) {
    var sign = cents < 0 ? '-' : '';
    var abs = Math.abs(Math.round(cents));
    return sign + '$' + Math.floor(abs / 100) + '.' + String(abs % 100).padStart(2, '0');
  }

  /* Seam maths. The seam is one percent value for the whole sheet.
     Pointer/drag bounds: 32-68 desktop, 22-78 on small screens.
     Chapter targets themselves may sit outside drag bounds (letter: 72). */
  function clampSeam(value, smallScreen) {
    var lo = smallScreen ? 22 : 32, hi = smallScreen ? 78 : 68;
    return Math.min(hi, Math.max(lo, Number(value) || 50));
  }

  function smoothstep(t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }

  /* anchors: [{at: scrollY where chapter centre meets viewport centre, target: seam %}]
     sorted by `at`. Returns the scroll-driven seam target at scrollY,
     smoothstep-blended between neighbouring chapters. */
  function seamAt(scrollY, anchors) {
    if (!anchors || !anchors.length) return 50;
    if (scrollY <= anchors[0].at) return anchors[0].target;
    var last = anchors[anchors.length - 1];
    if (scrollY >= last.at) return last.target;
    for (var i = 0; i < anchors.length - 1; i++) {
      var a = anchors[i], b = anchors[i + 1];
      if (scrollY >= a.at && scrollY <= b.at) {
        var span = Math.max(1, b.at - a.at);
        return a.target + (b.target - a.target) * smoothstep((scrollY - a.at) / span);
      }
    }
    return last.target;
  }

  return {
    validateEmail: validateEmail, validateContact: validateContact,
    cartTotals: cartTotals, formatMoney: formatMoney,
    clampSeam: clampSeam, seamAt: seamAt
  };
});
