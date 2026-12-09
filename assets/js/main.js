/* Site logic — normally you don't need to edit this file.
   Wording: texts.js · Prices/offers/contact/reviews: content/*.json (admin panel). */
(function () {
  var TX = window.TEXTS, D = {}, lang;

  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.2.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V14h2.7v8h3.2Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21.9 8c0-1.6-.4-3-1.6-4.2S17.6 2.2 16 2.1H8C6.4 2.2 5 2.6 3.8 3.8S2.2 6.4 2.1 8v8c.1 1.6.5 3 1.7 4.2S6.4 21.8 8 21.9h8c1.6-.1 3-.5 4.2-1.7s1.6-2.6 1.7-4.2V8Zm-2.3 10.5a3.3 3.3 0 0 1-1.9 1.9c-1.3.5-4.4.4-5.7.4s-4.5.1-5.7-.4a3.3 3.3 0 0 1-1.9-1.9c-.5-1.3-.4-4.4-.4-5.7s-.1-4.5.4-5.7a3.3 3.3 0 0 1 1.9-1.9C7.5 4.7 10.6 4.8 12 4.8s4.5-.1 5.7.4a3.3 3.3 0 0 1 1.9 1.9c.5 1.3.4 4.4.4 5.7s.1 4.5-.4 5.7Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 5 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.3-1.6Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.5 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3-5.2 3Z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.5l11.2 14.5Z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 5h18v14H3zM3 6l9 7 9-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    quote: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M10 7H6a3 3 0 0 0-3 3v7h7v-7H6a1 1 0 0 1 1-1h3V7Zm11 0h-4a3 3 0 0 0-3 3v7h7v-7h-4a1 1 0 0 1 1-1h3V7Z"/></svg>'
  };

  function get(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(obj, key) { return obj[key + '_' + lang] || obj[key + '_ar'] || obj[key + '_en'] || ''; }
  function arNum(n) { return lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); }
  function money(n) { return Number(n).toLocaleString('en-US'); }
  function waUrl(msg) { return 'https://wa.me/' + String(D.contact.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg); }

  /* ---------- offer: on, and not past its end date ---------- */
  function offerLive() {
    var o = D.prices.offer || {};
    if (!o.active || !(o.percent > 0)) return false;
    if (!o.ends_on) return true;
    var end = new Date(String(o.ends_on).slice(0, 10) + 'T23:59:59');
    return isNaN(end) || new Date() <= end;
  }
  function salePrice(p) { return Math.round(p * (1 - D.prices.offer.percent / 100) / 10) * 10; }

  function bookHref(s, T) {
    var base = (D.contact.booking_link || '').trim().replace(/\/$/, '');
    if (base && s.booking_slug) return base + '/' + s.booking_slug;
    return waUrl(T.whatsappBook + L(s, 'name'));
  }

  /* ---------- language: Arabic by default; ?lang=en or the button for English ---------- */
  function pickLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    try { var s = localStorage.getItem('lang'); if (s === 'ar' || s === 'en') return s; } catch (e) {}
    return 'ar';
  }

  function render() {
    var T = TX[lang], C = D.contact, P = D.prices, live = offerLive();
    var cur = lang === 'ar' ? P.currency_ar : P.currency_en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = T.meta.title;
    $('meta[name="description"]').setAttribute('content', T.meta.description);

    document.querySelectorAll('[data-t]').forEach(function (n) { var v = get(T, n.dataset.t); if (v != null) n.innerHTML = v; });
    document.querySelectorAll('[data-ph]').forEach(function (n) { n.placeholder = get(T, n.dataset.ph); n.setAttribute('aria-label', n.placeholder); });
    document.querySelectorAll('[data-icon]').forEach(function (n) { n.innerHTML = ICONS[n.dataset.icon]; });

    // offer bar
    var bar = $('#offerBar');
    if (live) {
      var d = P.offer.ends_on ? new Date(String(P.offer.ends_on).slice(0, 10) + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }) : '';
      var line = T.offerBar.replace('{title}', L(P.offer, 'title')).replace('{percent}', arNum(P.offer.percent));
      line = d ? line.replace('{date}', d) : line.replace(/\s*\S+\s*\{date\}/, '');
      bar.innerHTML = '<span>🎉 ' + esc(line) + '</span> <a href="#services">' + T.nav.book + (lang === 'ar' ? ' ←' : ' →') + '</a>';
    }
    bar.hidden = !live;

    // hero
    $('#trust').innerHTML = T.hero.trust.map(function (t) { return '<li>' + ICONS.check + '<span>' + t + '</span></li>'; }).join('');
    $('#heroWa').href = waUrl(T.whatsappHello);

    // about
    $('#aboutText').innerHTML = T.about.paragraphs.map(function (p, i, a) { return '<p' + (i === a.length - 1 ? ' class="signature"' : '') + '>' + p + '</p>'; }).join('');
    $('#aboutPoints').innerHTML = T.about.points.map(function (p, i) { return '<li><span class="num">' + arNum('0' + (i + 1)) + '</span>' + p + '</li>'; }).join('');

    // sessions & prices
    $('#serviceCards').innerHTML = (P.services || []).filter(function (s) { return s.show !== false; }).map(function (s) {
      var price = Number(s.price) || 0;
      var priceHtml = live
        ? '<span class="was" dir="ltr">' + money(price) + '</span> <span class="amount" dir="ltr">' + money(salePrice(price)) + '</span>'
        : '<span class="amount" dir="ltr">' + money(price) + '</span>';
      var feats = s['features_' + lang] || s.features_ar || [];
      return '<article class="price-card reveal' + (s.featured ? ' price-card--featured' : '') + '">' +
        (s.featured ? '<span class="ribbon">' + T.services.popular + '</span>' : '') +
        (live ? '<span class="sale-tag">−' + arNum(P.offer.percent) + (lang === 'ar' ? '٪' : '%') + '</span>' : '') +
        '<h3>' + esc(L(s, 'name')) + '</h3><p class="desc">' + esc(L(s, 'desc')) + '</p>' +
        '<p class="price">' + priceHtml + ' <span class="cur">' + esc(cur) + '</span> <span class="per">' + esc(L(s, 'price_note')) + '</span></p>' +
        '<ul>' + feats.map(function (f) { return '<li>' + ICONS.check + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' +
        '<a class="btn ' + (s.featured ? 'btn--gold' : 'btn--dark') + ' btn--block" target="_blank" rel="noopener" href="' + esc(bookHref(s, T)) + '">' + T.services.book + '</a>' +
        '</article>';
    }).join('');

    // payment methods
    var pay = [];
    if (C.instapay) pay.push('<span class="chip"><strong>' + T.services.instapay + '</strong> <span dir="ltr">' + esc(C.instapay) + '</span></span>');
    if (C.wallet) pay.push('<span class="chip"><strong>' + T.services.wallet + '</strong> <span dir="ltr">' + esc(C.wallet) + '</span></span>');
    $('#payment').innerHTML = '<strong class="payment__title">' + T.services.paymentTitle + '</strong>' +
      (pay.length ? pay.join('') : '<span>' + T.services.paymentDefault + '</span>') +
      (L(C, 'payment_note') ? '<span class="payment__note">' + esc(L(C, 'payment_note')) + '</span>' : '');

    // steps
    $('#steps').innerHTML = T.how.steps.map(function (s, i) { return '<li class="reveal"><span class="step-n">' + arNum(i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></li>'; }).join('');

    // reviews
    var R = D.reviews || {}, items = (R.items || []).filter(function (r) { return L(r, 'text'); });
    $('#testimonials').hidden = !R.show || !items.length;
    document.querySelector('a[href="#testimonials"]').hidden = $('#testimonials').hidden;
    $('#quotes').innerHTML = items.map(function (r) {
      return '<figure class="quote reveal"><span class="quote__mark">' + ICONS.quote + '</span><div class="stars">★★★★★</div>' +
        '<blockquote>' + esc(L(r, 'text')) + '</blockquote><figcaption><span class="avatar">' + esc(L(r, 'name').charAt(0)) + '</span><strong>' + esc(L(r, 'name')) + '</strong></figcaption></figure>';
    }).join('');
    $('#moreReviews').href = C.facebook_reviews || C.facebook || '#';
    $('#moreReviews').parentNode.hidden = !(C.facebook_reviews || C.facebook);

    // socials
    var keys = ['facebook', 'instagram', 'tiktok', 'youtube'].filter(function (k) { return C[k]; });
    $('#socials').innerHTML = keys.map(function (k) { return '<a class="social social--' + k + '" href="' + esc(C[k]) + '" target="_blank" rel="noopener">' + ICONS[k] + '<span>' + k.charAt(0).toUpperCase() + k.slice(1) + '</span></a>'; }).join('') +
      '<a class="social social--whatsapp" href="' + esc(waUrl(T.whatsappHello)) + '" target="_blank" rel="noopener">' + ICONS.whatsapp + '<span>WhatsApp</span></a>';
    $('#socialsFooter').innerHTML = keys.map(function (k) { return '<a href="' + esc(C[k]) + '" target="_blank" rel="noopener" aria-label="' + k + '">' + ICONS[k] + '</a>'; }).join('');

    // share
    var url = (C.site_url || location.href.split('?')[0].split('#')[0]);
    $('#shareWa').href = 'https://wa.me/?text=' + encodeURIComponent(T.meta.title + ' ' + url); $('#shareWa').innerHTML = ICONS.whatsapp;
    $('#shareFb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url); $('#shareFb').innerHTML = ICONS.facebook;
    $('#shareX').href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(T.meta.title); $('#shareX').innerHTML = ICONS.x;
    $('#copyLink').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText(url); this.textContent = T.follow.copied; };

    // faq
    $('#faqList').innerHTML = T.faq.items.map(function (f) { return '<details class="reveal"><summary>' + f.q + '</summary><p>' + f.a + '</p></details>'; }).join('');

    // contact
    $('#waBtn').href = $('#waFloat').href = waUrl(T.whatsappHello);
    var local = String(C.whatsapp || '').replace(/^20/, '0');
    $('#phoneLink').href = 'tel:+' + C.whatsapp; $('#phoneLink').textContent = local.replace(/^(\d{3})(\d{4})(\d+)$/, '$1 $2 $3');
    $('#mailLink').href = 'mailto:' + C.email; $('#mailLink').textContent = C.email || '';
    $('#mailLink').parentNode.hidden = !C.email;
    $('#year').textContent = arNum(new Date().getFullYear());

    // photo
    var img = $('#photo');
    if (C.photo && img.getAttribute('src') !== C.photo) {
      img.onload = function () { $('#portrait').classList.add('has-photo'); };
      img.src = C.photo;
    }

    // structured data for Google
    var ld = $('#ld') || document.head.appendChild(Object.assign(document.createElement('script'), { id: 'ld', type: 'application/ld+json' }));
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Coach Bakinam Adel — كوتش باكينام عادل',
      description: T.meta.description, url: C.site_url || undefined, email: C.email, telephone: '+' + C.whatsapp,
      areaServed: ['EG', 'SA', 'AE', 'KW', 'JO'], availableLanguage: ['Arabic', 'English'],
      address: { '@type': 'PostalAddress', addressLocality: 'Nasr City, Cairo', addressCountry: 'EG' },
      sameAs: keys.map(function (k) { return C[k]; }),
      makesOffer: (P.services || []).map(function (s) { return { '@type': 'Offer', name: s.name_en, price: live ? salePrice(s.price) : s.price, priceCurrency: 'EGP' }; })
    });

    observe();
  }

  /* ---------- forms: email via Web3Forms if a key is set, otherwise open WhatsApp ---------- */
  document.querySelectorAll('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var T = TX[lang], kind = f.dataset.form, msg = f.querySelector('.form__msg'), btn = f.querySelector('button');
      var data = Object.fromEntries(new FormData(f));
      var texts = kind === 'lead' ? T.lead : T.contact;
      var summary = Object.keys(data).map(function (k) { return k + ': ' + data[k]; }).join('\n');
      if (!D.contact.web3forms_key) { window.open(waUrl((kind === 'lead' ? T.whatsappHello : '') + '\n' + summary), '_blank'); return; }
      data.access_key = D.contact.web3forms_key;
      data.subject = (kind === 'lead' ? 'Call-back request' : 'Website message') + ' — ' + (data.name || '') + ' (' + lang.toUpperCase() + ')';
      data.from_name = 'Coach Bakinam website';
      btn.disabled = true;
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json(); })
        .then(function (r) { if (!r.success) throw 0; msg.className = 'form__msg ok'; msg.textContent = texts.success; f.reset(); })
        .catch(function () { msg.className = 'form__msg err'; msg.textContent = texts.error; })
        .finally(function () { btn.disabled = false; });
    });
  });

  /* ---------- nav ---------- */
  $('#langBtn').onclick = function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lang', lang); } catch (e) {}
    history.replaceState(null, '', '?lang=' + lang + location.hash);
    render();
  };
  $('#burger').onclick = function () { document.body.classList.toggle('menu-open'); };
  document.querySelectorAll('#navLinks a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('menu-open'); }); });
  window.addEventListener('scroll', function () { document.body.classList.toggle('scrolled', scrollY > 10); }, { passive: true });

  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  function observe() { document.querySelectorAll('.reveal:not(.in)').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); }); }

  /* ---------- load the editable data, then draw the page ---------- */
  function load(name) { return fetch('content/' + name + '.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }); }
  lang = pickLang();
  Promise.all([load('prices'), load('contact'), load('reviews')]).then(function (r) {
    D.prices = r[0]; D.contact = r[1]; D.reviews = r[2];
    render();
  }).catch(function (err) {
    console.error('Could not load content/*.json — open the site through its web address, not by double-clicking the file.', err);
    document.body.insertAdjacentHTML('afterbegin', '<p style="background:#fde8e6;color:#8a1c12;padding:12px;text-align:center;margin:0">Content files could not be loaded. Preview the site online (or with a local server), not by double-clicking index.html.</p>');
  });
})();
