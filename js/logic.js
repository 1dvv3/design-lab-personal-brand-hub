/* Pure logic for the hub. Works in the browser (window.HubLogic) and in Node for tests. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; }
  root.HubLogic = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var PERSONA_IDS = ['minimal', 'tacky', 'cyber', 'corporate', 'editorial'];

  function isPersona(id) { return PERSONA_IDS.indexOf(id) !== -1; }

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

  /* cart: {productId: qty}; products: [{id, price}] price in cents */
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
    return { count: count, subtotal: subtotal, shipping: shipping, total: subtotal + shipping, lines: lines };
  }

  function formatMoney(cents) {
    var sign = cents < 0 ? '-' : '';
    var abs = Math.abs(Math.round(cents));
    return sign + '$' + Math.floor(abs / 100) + '.' + String(abs % 100).padStart(2, '0');
  }

  /* Hash format: #persona=cyber&s=shop  (s = section id, optional) */
  function parseHash(hash) {
    var out = { persona: null, section: null };
    var raw = String(hash || '').replace(/^#/, '');
    if (!raw) return out;
    raw.split('&').forEach(function (pair) {
      var i = pair.indexOf('=');
      if (i === -1) { if (!out.section) out.section = decodeURIComponent(pair); return; }
      var k = pair.slice(0, i), v = decodeURIComponent(pair.slice(i + 1));
      if (k === 'persona' && isPersona(v)) out.persona = v;
      if (k === 's') out.section = v;
    });
    return out;
  }

  function buildHash(persona, section) {
    var parts = [];
    if (isPersona(persona)) parts.push('persona=' + persona);
    if (section) parts.push('s=' + encodeURIComponent(section));
    return '#' + parts.join('&');
  }

  /* Apply block config: [{id, enabled}] in display order to a list of ids.
     Unknown ids in config are dropped, missing ids are appended enabled. */
  function resolveBlockOrder(config, allIds) {
    var seen = {}, order = [];
    (config || []).forEach(function (entry) {
      if (!entry || allIds.indexOf(entry.id) === -1 || seen[entry.id]) return;
      seen[entry.id] = true;
      order.push({ id: entry.id, enabled: entry.enabled !== false });
    });
    allIds.forEach(function (id) {
      if (!seen[id]) order.push({ id: id, enabled: true });
    });
    return order;
  }

  function moveBlock(config, id, dir) {
    var list = config.slice();
    var i = list.findIndex(function (e) { return e.id === id; });
    var j = i + dir;
    if (i === -1 || j < 0 || j >= list.length) return list;
    var tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    return list;
  }

  return {
    PERSONA_IDS: PERSONA_IDS, isPersona: isPersona,
    validateEmail: validateEmail, validateContact: validateContact,
    cartTotals: cartTotals, formatMoney: formatMoney,
    parseHash: parseHash, buildHash: buildHash,
    resolveBlockOrder: resolveBlockOrder, moveBlock: moveBlock
  };
});
