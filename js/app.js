'use strict';
/* June Hartley hub: personas, content blocks, shop, forms, share links, chapters. */
(function () {
  var L = window.HubLogic;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var PERSONAS = {
    minimal: {
      brand: 'June Hartley', wordmark: 'June Hartley', nameSr: 'June Hartley',
      title: 'Product designer and essayist',
      tagline: 'I design tools people can put down, and write about what attention costs.',
      warmTag: 'Stories: essays, letters, slow reading',
      coldTag: 'Systems: product design, tools, interfaces',
      ctaPrimary: 'Read the essays', ctaSecondary: 'See the work',
      switchLabel: 'Persona', aboutH: 'Two halves, one practice',
      aboutLede: 'By day I lead product design for a small tools company. By early morning I write essays about attention, maintenance and the objects we keep.',
      workH: 'Selected work', writingH: 'Writing', projectsH: 'Side projects',
      shopH: 'The small shop', newsletterH: 'The monthly letter',
      newsletterLede: 'One essay, one repaired object, one thing worth your attention. First Sunday of the month, no exceptions for product launches.',
      newsletterCta: 'Subscribe', contactH: 'Contact',
      contactLede: 'Advisory work, speaking, or a correction to something I wrote. Corrections get answered first.',
      contactCta: 'Send message', based: 'Fremantle, Western Australia',
      availability: 'One advisory slot from March',
      footerLine: 'June Hartley. Systems on one side, stories on the other, same person throughout.',
      docTitle: 'June Hartley: systems and stories'
    },
    tacky: {
      brand: '★ JUNIE ★', wordmark: 'Junie!!', nameSr: 'Junie Hartley, your internet bestie',
      title: 'welcome 2 my corner of the internet!!',
      tagline: 'hi hi hi!! i make websites and write stuff and this page has a GUESTBOOK energy. sign up 4 the letter, buy a zine, tell ur friends!!',
      warmTag: 'stories!! essays!! feelings!!',
      coldTag: 'systems!! computers!! beep boop!!',
      ctaPrimary: 'read my essays!!', ctaSecondary: 'see my cool work',
      switchLabel: 'pick a vibe', aboutH: 'all about me!!',
      aboutLede: 'by day i design apps for a tools company. by night (ok, early morning) i write essays and fix old radios and water my plants. both halves are ME.',
      workH: 'my greatest hits', writingH: 'stuff i wrote', projectsH: 'side quests',
      shopH: 'junie\'s shop!! bargains!!', newsletterH: 'the junie letter!!',
      newsletterLede: 'one essay, one repaired object, one cool thing. first sunday monthly. no spam, only vibes (and essays).',
      newsletterCta: 'sign me up!!', contactH: 'talk 2 me',
      contactLede: 'work stuff, speaking stuff, or just say hi. corrections welcome, compliments also welcome.',
      contactCta: 'send it!!', based: 'fremantle, australia (beach!!)',
      availability: 'one spot from march, hurry!!',
      footerLine: 'junie hartley fan club, population: you, now. thanks 4 visiting!!',
      marquee: 'welcome 2 my site!! sign the guestbook!! junie hartley fan club!! est. 2004!! best viewed with feelings!! ',
      docTitle: '★ JUNIE ★ welcome 2 my site!!'
    },
    cyber: {
      brand: 'J.HARTLEY // SYS', wordmark: 'HARTLEY.SYS', nameSr: 'J. Hartley, systems operator',
      title: 'OPERATOR: interface systems / signal essays',
      tagline: 'I build low-noise interfaces and publish field notes on attention under load. Two channels, one operator.',
      warmTag: 'CH.01 STORIES // essay signal',
      coldTag: 'CH.02 SYSTEMS // interface stack',
      ctaPrimary: 'OPEN ESSAY LOG', ctaSecondary: 'SCAN WORK INDEX',
      switchLabel: 'MODE', aboutH: 'DUAL-CHANNEL OPERATOR',
      aboutLede: 'Day cycle: principal product design for field-crew tooling. Early cycle: essays on attention, maintenance and kept objects. Channels cross-check each other.',
      workH: 'DEPLOYED SYSTEMS', writingH: 'ESSAY LOG', projectsH: 'SIDE PROCESSES',
      shopH: 'SUPPLY NODE', newsletterH: 'MONTHLY TRANSMISSION',
      newsletterLede: 'One essay, one repaired object, one signal worth decoding. First Sunday of the month. No launch spam on this frequency.',
      newsletterCta: 'SUBSCRIBE', contactH: 'OPEN CHANNEL',
      contactLede: 'Advisory, speaking, or error reports on published work. Error reports are triaged first.',
      contactCta: 'TRANSMIT', based: 'FREMANTLE, WA // UTC+8',
      availability: 'ONE SLOT // FROM MARCH',
      footerLine: 'J.HARTLEY // systems on one channel, stories on the other. End of line.',
      docTitle: 'J.HARTLEY // SYS.OPERATOR'
    },
    corporate: {
      brand: 'Hartley Advisory', wordmark: 'Hartley', nameSr: 'June Hartley, Principal Consultant, Hartley Advisory',
      title: 'Principal Consultant, Hartley Advisory',
      tagline: 'Product design leadership and advisory for teams shipping tools people rely on every day.',
      warmTag: 'Practice area: research and writing',
      coldTag: 'Practice area: product systems',
      ctaPrimary: 'Read published essays', ctaSecondary: 'Review selected engagements',
      switchLabel: 'Presentation', aboutH: 'About the practice',
      aboutLede: 'Hartley Advisory is the independent practice of June Hartley, principal product designer with twelve years across field tooling, public services and publishing.',
      workH: 'Selected engagements', writingH: 'Publications', projectsH: 'Initiatives',
      shopH: 'Resources and publications', newsletterH: 'Monthly briefing',
      newsletterLede: 'A concise monthly briefing: one essay, one case note, one recommended read. Suitable for forwarding to your team.',
      newsletterCta: 'Subscribe', contactH: 'Contact the practice',
      contactLede: 'For advisory engagements, speaking invitations and media enquiries. Responses within two business days.',
      contactCta: 'Submit enquiry', based: 'Fremantle, Western Australia (AEST friendly)',
      availability: 'One advisory engagement from March',
      footerLine: 'Hartley Advisory. Product systems and published research, one accountable practice.',
      docTitle: 'June Hartley, Principal Consultant | Hartley Advisory'
    },
    editorial: {
      brand: 'The Hartley Review', wordmark: 'Hartley', nameSr: 'June Hartley, editor of The Hartley Review',
      title: 'Editor and essayist, The Hartley Review',
      tagline: 'Essays on attention and maintenance, published monthly and argued with in the margins.',
      warmTag: 'The essay half: slow reading',
      coldTag: 'The systems half: how tools behave',
      ctaPrimary: 'Begin with the essays', ctaSecondary: 'Browse the archive of work',
      switchLabel: 'Edition', aboutH: 'A note from the editor',
      aboutLede: 'This review has one contributor. By day she designs product systems; in the early morning she writes, and the writing keeps the design honest.',
      workH: 'The work, annotated', writingH: 'Essays', projectsH: 'Occasional pieces',
      shopH: 'The bookstall', newsletterH: 'The monthly number',
      newsletterLede: 'One essay, one repaired object, one thing worth your attention, delivered on the first Sunday of the month like a small magazine.',
      newsletterCta: 'Take out a subscription', contactH: 'Letters to the editor',
      contactLede: 'Corrections, rejoinders and commissions. Corrections are printed first and answered fastest.',
      contactCta: 'Post the letter', based: 'Fremantle, Western Australia',
      availability: 'One commission slot from March',
      footerLine: 'The Hartley Review. Systems on one page, stories on the facing page.',
      docTitle: 'The Hartley Review: essays by June Hartley'
    }
  };

  var toastEl = $('#toast'), toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
  }

  /* ---------- persona ---------- */
  var currentPersona = document.documentElement.dataset.persona || 'minimal';
  if (!L.isPersona(currentPersona)) currentPersona = 'minimal';

  function applyPersona(id, opts) {
    opts = opts || {};
    if (!L.isPersona(id)) id = 'minimal';
    currentPersona = id;
    document.documentElement.dataset.persona = id;
    var copy = PERSONAS[id];
    $$('[data-p]').forEach(function (el) {
      var key = el.getAttribute('data-p');
      if (copy[key]) el.textContent = copy[key];
    });
    document.title = copy.docTitle;
    $$('[data-set-persona]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-persona') === id));
    });
    try { localStorage.setItem('hub-persona', id); } catch (e) {}
    if (opts.updateHash) {
      var parsed = L.parseHash(location.hash);
      history.replaceState(null, '', L.buildHash(id, parsed.section));
    }
    if (opts.announce) toast('Persona: ' + id + '. Same person, different presentation. Link updated.');
  }

  $$('[data-set-persona]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyPersona(btn.getAttribute('data-set-persona'), { updateHash: true, announce: true });
    });
  });

  /* ---------- content blocks: config, toggle, reorder, persist ---------- */
  var blocksWrap = $('#blocks');
  var BLOCK_LABELS = { about: 'About', work: 'Work', writing: 'Writing', projects: 'Projects', shop: 'Shop', newsletter: 'Newsletter', contact: 'Contact' };
  var blockConfig = null;

  function loadBlockConfig(allIds) {
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem('hub-blocks') || 'null'); } catch (e) {}
    return L.resolveBlockOrder(saved, allIds);
  }
  function saveBlockConfig() {
    try { localStorage.setItem('hub-blocks', JSON.stringify(blockConfig)); } catch (e) {}
  }
  function renderBlocks() {
    if (!blocksWrap) return;
    blockConfig.forEach(function (entry) {
      var el = blocksWrap.querySelector('[data-block="' + entry.id + '"]');
      if (!el) return;
      el.hidden = !entry.enabled;
      blocksWrap.appendChild(el); /* append in config order */
    });
    renderArrange();
  }
  function renderArrange() {
    var list = $('#arrangeList');
    if (!list) return;
    list.innerHTML = '';
    blockConfig.forEach(function (entry, i) {
      var li = document.createElement('li');
      var label = document.createElement('label');
      label.className = 'block-name';
      var box = document.createElement('input');
      box.type = 'checkbox'; box.checked = entry.enabled;
      box.setAttribute('aria-label', 'Show ' + BLOCK_LABELS[entry.id] + ' section');
      box.addEventListener('change', function () {
        entry.enabled = box.checked; saveBlockConfig(); renderBlocks();
        toast(BLOCK_LABELS[entry.id] + (entry.enabled ? ' section shown.' : ' section hidden.'));
      });
      label.appendChild(box);
      label.appendChild(document.createTextNode(' ' + BLOCK_LABELS[entry.id]));
      var up = document.createElement('button');
      up.type = 'button'; up.textContent = '↑'; up.disabled = i === 0;
      up.setAttribute('aria-label', 'Move ' + BLOCK_LABELS[entry.id] + ' up');
      up.addEventListener('click', function () {
        blockConfig = L.moveBlock(blockConfig, entry.id, -1); saveBlockConfig(); renderBlocks();
      });
      var down = document.createElement('button');
      down.type = 'button'; down.textContent = '↓'; down.disabled = i === blockConfig.length - 1;
      down.setAttribute('aria-label', 'Move ' + BLOCK_LABELS[entry.id] + ' down');
      down.addEventListener('click', function () {
        blockConfig = L.moveBlock(blockConfig, entry.id, 1); saveBlockConfig(); renderBlocks();
      });
      li.appendChild(label); li.appendChild(up); li.appendChild(down);
      list.appendChild(li);
    });
  }
  if (blocksWrap) {
    var allIds = $$('[data-block]', blocksWrap).map(function (el) { return el.getAttribute('data-block'); });
    blockConfig = loadBlockConfig(allIds);
    renderBlocks();
    var toggle = $('#arrangeToggle'), panel = $('#arrangePanel');
    if (toggle && panel) toggle.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    });
    var reset = $('#arrangeReset');
    if (reset) reset.addEventListener('click', function () {
      blockConfig = L.resolveBlockOrder(null, allIds);
      saveBlockConfig(); renderBlocks(); toast('Layout reset to the default order.');
    });
  }

  /* ---------- shareable sections ---------- */
  function copyText(text, doneMsg) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast(doneMsg); }
      catch (e) { toast('Copy failed. The link is in the address bar.'); }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(doneMsg); }, fallback);
    } else fallback();
  }
  $$('[data-share]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var section = btn.getAttribute('data-share');
      var url = location.href.split('#')[0] + L.buildHash(currentPersona, section);
      history.replaceState(null, '', L.buildHash(currentPersona, section));
      copyText(url, 'Link copied: ' + section + ' section, ' + currentPersona + ' persona.');
    });
  });

  /* ---------- shop ---------- */
  var products = $$('.product').map(function (el) {
    return { id: el.getAttribute('data-id'), name: el.getAttribute('data-name'), price: Number(el.getAttribute('data-price')) };
  });
  var cart = {};
  try { cart = JSON.parse(localStorage.getItem('hub-cart') || '{}') || {}; } catch (e) { cart = {}; }

  function renderCart() {
    var linesEl = $('#cartLines');
    if (!linesEl) return;
    var totals = L.cartTotals(cart, products);
    var byId = {}; products.forEach(function (p) { byId[p.id] = p; });
    linesEl.innerHTML = '';
    totals.lines.forEach(function (line) {
      var li = document.createElement('li');
      var name = document.createElement('span');
      name.className = 'cart-line-name';
      name.textContent = byId[line.id].name;
      var total = document.createElement('span');
      total.className = 'cart-line-total';
      total.textContent = L.formatMoney(line.line);
      var controls = document.createElement('span');
      controls.className = 'cart-line-controls';
      var minus = document.createElement('button');
      minus.type = 'button'; minus.textContent = '−';
      minus.setAttribute('aria-label', 'Remove one ' + byId[line.id].name);
      minus.addEventListener('click', function () { setQty(line.id, line.qty - 1); });
      var qty = document.createElement('span');
      qty.textContent = String(line.qty);
      qty.setAttribute('aria-label', 'Quantity ' + line.qty);
      var plus = document.createElement('button');
      plus.type = 'button'; plus.textContent = '+';
      plus.setAttribute('aria-label', 'Add one more ' + byId[line.id].name);
      plus.addEventListener('click', function () { setQty(line.id, line.qty + 1); });
      controls.appendChild(minus); controls.appendChild(qty); controls.appendChild(plus);
      li.appendChild(name); li.appendChild(total); li.appendChild(controls);
      linesEl.appendChild(li);
    });
    $('#cartEmpty').hidden = totals.count > 0;
    $('#cartSubtotal').textContent = L.formatMoney(totals.subtotal);
    $('#cartShipping').textContent = totals.subtotal === 0 ? L.formatMoney(0)
      : (totals.shipping === 0 ? 'Free' : L.formatMoney(totals.shipping));
    $('#cartTotal').textContent = L.formatMoney(totals.total);
    $('#checkoutBtn').disabled = totals.count === 0;
    try { localStorage.setItem('hub-cart', JSON.stringify(cart)); } catch (e) {}
  }
  function setQty(id, qty) {
    if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 99);
    renderCart();
  }
  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var id = btn.getAttribute('data-add');
      setQty(id, (cart[id] || 0) + 1);
      var p = products.filter(function (x) { return x.id === id; })[0];
      toast('Added to cart: ' + (p ? p.name : id) + '.');
    });
  });
  var checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) checkoutBtn.addEventListener('click', function () {
    var totals = L.cartTotals(cart, products);
    $('#checkoutMsg').textContent = 'Demo checkout: ' + totals.count + ' item' + (totals.count === 1 ? '' : 's') +
      ', total ' + L.formatMoney(totals.total) + '. No payment was taken, because June is fictional.';
    toast('Demo checkout complete. No payment taken.');
  });
  if (products.length) renderCart();

  /* ---------- forms ---------- */
  function setFieldError(input, errorEl, message) {
    if (errorEl) errorEl.textContent = message || '';
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }
  var nlForm = $('#newsletterForm');
  if (nlForm) nlForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var input = $('#nlEmail');
    var result = L.validateEmail(input.value);
    if (!result.ok) {
      setFieldError(input, $('#nlError'), result.error);
      $('#nlMsg').textContent = '';
      input.focus();
      return;
    }
    setFieldError(input, $('#nlError'), '');
    $('#nlMsg').textContent = 'Subscribed: ' + result.value + '. First letter arrives on the first Sunday of next month. (Demo: nothing was sent.)';
    toast('Subscribed to the monthly letter.');
    nlForm.reset();
  });

  var contactForm = $('#contactForm');
  if (contactForm) contactForm.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var fields = { name: $('#cName').value, email: $('#cEmail').value, message: $('#cMessage').value };
    var result = L.validateContact(fields);
    setFieldError($('#cName'), $('#cNameError'), result.errors.name);
    setFieldError($('#cEmail'), $('#cEmailError'), result.errors.email);
    setFieldError($('#cMessage'), $('#cMessageError'), result.errors.message);
    if (!result.ok) {
      $('#contactMsg').textContent = 'A few fields need attention before this can be sent.';
      var firstBad = result.errors.name ? '#cName' : (result.errors.email ? '#cEmail' : '#cMessage');
      $(firstBad).focus();
      return;
    }
    $('#contactMsg').textContent = 'Thank you, ' + fields.name.trim() + '. Your message is noted. (Demo: it stayed in this tab.)';
    toast('Message noted. Thank you.');
    contactForm.reset();
  });

  var copyEmail = $('#copyEmail');
  if (copyEmail) copyEmail.addEventListener('click', function () {
    copyText('hello@junehartley.example', 'Email address copied.');
    $('#copyState').textContent = 'Copied';
    setTimeout(function () { $('#copyState').textContent = ''; }, 2500);
  });

  /* ---------- chapter cross-fade + header theme + reveals ---------- */
  var chapterGrounds = { warm: 'var(--warm)', cold: 'var(--cold)', deep: 'var(--deep)', split: 'var(--canvas)' };
  if ('IntersectionObserver' in window) {
    var chapterIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          document.body.style.setProperty('--shell', chapterGrounds[entry.target.getAttribute('data-chapter')] || 'var(--canvas)');
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-chapter]').forEach(function (el) { chapterIO.observe(el); });

    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); revealIO.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    $$('.work-row, .essay-list li, .project-list li, .product').forEach(function (el) {
      el.classList.add('reveal'); revealIO.observe(el);
    });
  }

  /* reading progress on essay pages */
  var progress = $('.progress');
  if (progress) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- boot: hash persona + section, hero reveal ---------- */
  var parsed = L.parseHash(location.hash);
  applyPersona(parsed.persona || currentPersona, {});
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { document.body.classList.add('ready'); });
  });
  if (parsed.section) {
    var target = document.getElementById(parsed.section);
    if (target) setTimeout(function () { target.scrollIntoView(); }, 60);
  }
  window.addEventListener('hashchange', function () {
    var p = L.parseHash(location.hash);
    if (p.persona && p.persona !== currentPersona) applyPersona(p.persona, {});
    if (p.section) {
      var t = document.getElementById(p.section);
      if (t) t.scrollIntoView();
    }
  });

  window.Hub = { PERSONAS: PERSONAS, applyPersona: applyPersona, getPersona: function () { return currentPersona; } };
})();
