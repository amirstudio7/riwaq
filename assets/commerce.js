/* RIWAQ — cart page, checkout, customer account. */
(function () {
  const R = window.RQ, D = R.D, B = window.RQ_BASE, EN = R.isEn;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const T = (ar, en) => (EN ? en : ar);
  const page = document.body.dataset.page || '';

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.innerHTML = '<div class="toast__in"></div>'; document.body.appendChild(t); }
    $('.toast__in', t).textContent = msg; t.dataset.show = 'true';
    clearTimeout(t._t); t._t = setTimeout(() => { t.dataset.show = 'false'; }, 2600);
  }
  function zoneOpts() {
    return (D.zones || []).map(z => '<option value="' + z.id + '">' + R.esc(EN ? z.en : z.ar) + ' — ' +
      (z.fee ? R.money(z.fee) : T('مجاني', 'Free')) + '</option>').join('');
  }
  function breakdown(t, opts) {
    const o = opts || {};
    return '<div class="tot">' +
      '<div class="tot__r"><span>' + T('إجمالي المنتجات قبل الضريبة', 'Merchandise before tax') + '</span><b class="t-num">' + R.money(t.subtotal) + '</b></div>' +
      (t.discount ? '<div class="tot__r"><span>' + T('الخصم', 'Discount') + (t.coupon ? ' · ' + R.esc(t.coupon.code) : '') + '</span><b class="t-num">− ' + R.money(t.discount) + '</b></div>' : '') +
      '<div class="tot__r"><span>' + T('الشحن قبل الضريبة', 'Shipping before tax') + '</span><b class="t-num">' + (t.shippingNet ? R.money(t.shippingNet) : T('مجاني', 'Free')) + '</b></div>' +
      '<div class="tot__r"><span>' + T('صافي القيمة قبل الضريبة', 'Net before tax') + '</span><b class="t-num">' + R.money(t.netBeforeTax) + '</b></div>' +
      '<div class="tot__r"><span>' + T('ضريبة القيمة المضافة ١٥٪', 'VAT 15%') + '</span><b class="t-num">' + R.money(t.vat) + '</b></div>' +
      '<div class="tot__r tot__r--sum"><span>' + T('المبلغ المطلوب', 'Amount due') + '</span><b class="t-num">' + R.money(t.total) + '</b></div>' +
      (o.note === false ? '' : '<p class="tot__note">' + T('الأسعار المعروضة شاملة ضريبة القيمة المضافة. يظهر التفصيل أعلاه قبل الضريبة وبعدها.', 'Displayed prices include VAT. The breakdown above shows both sides of the tax.') + '</p>') +
      '</div>';
  }

  /* ================= cart ================= */
  if (page === 'cart') {
    const listEl = $('#cartList'), sumEl = $('#cartSummary');
    function render() {
      const lines = R.cartLines();
      if (!lines.length) {
        listEl.innerHTML = '<div class="empty"><h3 class="t-h3">' + T('سلتك فاضية', 'Your cart is empty') + '</h3>' +
          '<p class="t-mut" style="margin:8px 0 20px">' + T('اختر قطعة من المجموعات، ونحن نتولى الباقي.', 'Pick a piece from the collections and we take it from there.') + '</p>' +
          '<a class="btn" href="' + B + 'shop.html">' + T('تسوق المجموعة', 'Shop the collection') + '</a></div>';
        sumEl.innerHTML = '';
        return;
      }
      listEl.innerHTML = lines.map(l => {
        const c = l.p.colors[l.it.color] || l.p.colors[0], s = l.p.sizes[l.it.size] || l.p.sizes[0];
        return '<div class="cart__row"><a href="' + B + 'p/' + l.p.slug + '.html"><img src="' + R.img(l.p.imgs[0], true) + '" alt=""></a>' +
          '<div><div class="li__t"><a href="' + B + 'p/' + l.p.slug + '.html" style="font-weight:500">' + R.esc(EN ? l.p.en : l.p.ar) + '</a></div>' +
          '<div class="li__v">' + R.esc(c[EN ? 1 : 0]) + ' · ' + R.esc(s[EN ? 1 : 0]) + '</div>' +
          '<div class="li__v">' + T('سعر الوحدة شامل الضريبة', 'Unit price incl. VAT') + ': ' + R.money(l.p.price) + '</div>' +
          '<div class="li__row"><div class="qty"><button data-q="-1" data-k="' + l.it.key + '">−</button><span>' + R.num(l.qty) + '</span>' +
          '<button data-q="1" data-k="' + l.it.key + '">+</button></div>' +
          '<button class="rm" data-rm="' + l.it.key + '">' + T('إزالة', 'Remove') + '</button></div></div>' +
          '<div class="t-num" style="text-align:end"><b>' + R.money(l.lineGross) + '</b>' +
          '<div class="li__v" style="margin-top:4px">' + T('قبل الضريبة', 'before tax') + ' ' + R.money(l.lineNet) + '</div></div></div>';
      }).join('');
      const st = R.get();
      const t = R.totalsFor({ zone: st.zone || 'riyadh' });
      sumEl.innerHTML = '<h3 class="t-h3" style="font-size:1.1rem">' + T('ملخص الطلب', 'Order summary') + '</h3>' +
        '<div class="field"><label for="zoneSel">' + T('منطقة التوصيل', 'Delivery area') + '</label><select class="inp" id="zoneSel">' + zoneOpts() + '</select></div>' +
        '<div class="field"><label for="coupIn">' + T('كود الخصم', 'Coupon code') + '</label><div class="coupon"><input class="inp" id="coupIn" placeholder="SAVE10" value="' + (st.coupon || '') + '">' +
        '<button class="btn btn--sm" id="coupBtn">' + T('تطبيق', 'Apply') + '</button></div></div>' +
        (t.coupon ? '<p class="t-mut" style="font-size:.8rem">' + R.esc(EN ? t.coupon.en : t.coupon.ar) + '</p>' : '') +
        breakdown(t) +
        '<a class="btn btn--wide" href="' + B + 'checkout.html">' + T('إتمام الطلب', 'Proceed to checkout') + '</a>' +
        '<p class="tot__note">' + T('تُحسب رسوم الشحن لكل منطقة قبل الضريبة، وتظهر في التفصيل أعلاه.', 'Shipping is charged per area before tax and appears in the breakdown above.') + '</p>';
      $('#zoneSel').value = st.zone || 'riyadh';
      $('#zoneSel').addEventListener('change', e => { R.set({ zone: e.target.value }); });
      $('#coupBtn').addEventListener('click', () => {
        const v = $('#coupIn').value.trim();
        if (!v) { R.set({ coupon: null }); return; }
        const c = R.couponFor(v);
        if (!c) { toast(T('الكود غير صحيح', 'Invalid code')); return; }
        const sub = R.cartLines().reduce((a, l) => a + l.lineGross, 0);
        if (sub < (c.min || 0)) { toast(T('الحد الأدنى للكود ', 'Minimum for this code is ') + R.money(c.min)); return; }
        R.set({ coupon: c.code });
        toast(T('تم تطبيق الكود', 'Code applied'));
      });
    }
    listEl.addEventListener('click', e => {
      const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
      if (q) { const line = R.get().cart.find(c => c.key === q.dataset.k); R.setQty(q.dataset.k, line.qty + Number(q.dataset.q)); }
      if (rm) R.removeLine(rm.dataset.rm);
    });
    R.on(render); render();
  }

  /* ================= checkout ================= */
  if (page === 'checkout') {
    const root = $('#checkout');
    if (!root) return;
    const lines = R.cartLines();
    if (!lines.length) {
      root.innerHTML = '<div class="empty"><h3 class="t-h3">' + T('لا يوجد شيء لإتمامه', 'Nothing to check out') + '</h3>' +
        '<p class="t-mut" style="margin:8px 0 20px">' + T('أضف قطعة إلى السلة أولًا.', 'Add a piece to your cart first.') + '</p>' +
        '<a class="btn" href="' + B + 'shop.html">' + T('تسوق المجموعة', 'Shop the collection') + '</a></div>';
      return;
    }
    const st = R.get();
    let pay = 'mada';
    function paint() {
      const t = R.totalsFor({ zone: $('#czone').value });
      $('#coSummary').innerHTML = '<h3 class="t-h3" style="font-size:1.05rem">' + T('ملخص الطلب', 'Order summary') + '</h3>' +
        '<div style="display:grid;gap:10px;margin-bottom:6px">' + lines.map(l =>
          '<div class="tot__r" style="font-size:.86rem"><span>' + R.esc(EN ? l.p.en : l.p.ar) + ' × ' + R.num(l.qty) + '</span>' +
          '<b class="t-num">' + R.money(l.lineGross) + '</b></div>').join('') + '</div>' + breakdown(t);
      $('#coTotal').textContent = R.money(t.total);
    }
    $('#czone').innerHTML = zoneOpts();
    $('#czone').value = st.zone || 'riyadh';
    $('#czone').addEventListener('change', paint);
    $$('[data-pay]').forEach(b => b.addEventListener('click', () => {
      pay = b.dataset.pay;
      $$('[data-pay]').forEach(x => x.checked = x === b);
      $('#cardFields').style.display = pay === 'card' ? 'grid' : 'none';
      $('#walletNote').style.display = pay === 'apple' ? 'block' : 'none';
    }));
    paint();

    $('#coForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      let ok = true;
      ['cname', 'cphone', 'ccity', 'caddr'].forEach(id => {
        const el = $('#' + id), bad = !el.value.trim() || (id === 'cphone' && !/^0?5\d{8}$/.test(el.value.replace(/\s|-/g, '')));
        el.setAttribute('aria-invalid', String(bad));
        if (bad) ok = false;
      });
      if (pay === 'card') {
        const num = $('#cnum'), cvv = $('#ccvv'), exp = $('#cexp');
        const badNum = num.value.replace(/\s/g, '').length < 15;
        const badCvv = cvv.value.length < 3;
        const badExp = !/^\d{2}\/\d{2}$/.test(exp.value);
        num.setAttribute('aria-invalid', String(badNum));
        cvv.setAttribute('aria-invalid', String(badCvv));
        exp.setAttribute('aria-invalid', String(badExp));
        if (badNum || badCvv || badExp) ok = false;
      }
      if (!ok) { toast(T('راجع الحقول المطلوبة', 'Check the required fields')); return; }
      const t = R.totalsFor({ zone: $('#czone').value });
      const no = 'RQ-' + String(1000 + (R.get().orders || []).length + 1);
      const order = {
        no, date: new Date().toISOString().slice(0, 10), status: 'processing',
        lines: lines.map(l => ({ id: l.p.id, qty: l.qty, color: l.it.color, size: l.it.size, gross: l.p.price, net: l.netUnit })),
        totals: t, zone: $('#czone').value, pay,
        name: $('#cname').value.trim(), phone: $('#cphone').value.trim(),
        city: $('#ccity').value.trim(), addr: $('#caddr').value.trim(),
        note: ($('#cnote') || {}).value || ''
      };
      R.set({ orders: [order].concat(R.get().orders || []), cart: [], coupon: null });
      root.innerHTML = '<div class="done"><div class="done__ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 12.5l5 5L20 6.5" stroke="currentColor" stroke-width="1.8"/></svg></div>' +
        '<h1 class="t-h2">' + T('تم تسجيل طلبك', 'Your order is in') + '</h1>' +
        '<p class="t-lead" style="margin-top:12px">' + T('رقم الطلب', 'Order number') + ' <b class="t-num ltr" dir="ltr">' + no + '</b>. ' +
        T('سنرسل تأكيد الطلب على واتساب خلال دقائق.', 'We will confirm on WhatsApp within minutes.') + '</p>' +
        '<div style="margin:26px auto 0;max-width:420px;text-align:start;background:var(--white);border:1px solid var(--line-soft);border-radius:var(--r-l);padding:20px">' + breakdown(t) + '</div>' +
        '<div class="demo-note" style="margin-top:18px;text-align:start"><span>ⓘ</span><span>' + T('هذه بيئة تجريبية: لم يُخصم أي مبلغ ولم يُرسل أي بيانات إلى بوابة دفع.', 'Demo environment: no money was charged and nothing was sent to a payment gateway.') + '</span></div>' +
        '<div style="display:flex;gap:10px;justify-content:center;margin-top:24px;flex-wrap:wrap"><a class="btn" href="' + B + 'account.html">' + T('تتبع الطلب', 'Track order') + '</a>' +
        '<a class="btn btn--ghost" href="' + B + 'shop.html">' + T('متابعة التسوق', 'Continue shopping') + '</a></div></div>';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    // input formatting
    const numI = $('#cnum');
    if (numI) numI.addEventListener('input', () => {
      numI.value = numI.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    });
    const expI = $('#cexp');
    if (expI) expI.addEventListener('input', () => {
      let v = expI.value.replace(/\D/g, '').slice(0, 4);
      if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2);
      expI.value = v;
    });
  }

  /* ================= account ================= */
  if (page === 'account') {
    const st = R.get();
    const tabs = ['orders', 'addresses', 'wish', 'track'];
    const nav = $('#acctNav');
    let tab = (location.hash || '#orders').slice(1);
    if (!tabs.includes(tab)) tab = 'orders';
    function setTab(t) {
      tab = t; location.hash = t;
      $$('button', nav).forEach(b => b.setAttribute('aria-current', String(b.dataset.tab === t)));
      render();
    }
    nav.innerHTML = tabs.map(t => '<button data-tab="' + t + '">' + ({
      orders: T('طلباتي', 'My orders'), addresses: T('العناوين', 'Addresses'),
      wish: T('المفضلة', 'Wishlist'), track: T('تتبع الشحنات', 'Tracking')
    })[t] + '</button>').join('');
    nav.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });

    const seed = [
      { no: 'RQ-1024', date: '2026-12-14', status: 'shipping', total: 3499, net: 3042.61, vat: 456.39,
        lines: [{ id: 'p01', qty: 1, color: 0, size: 0, gross: 3499, net: 3042.61 }], zone: 'riyadh' },
      { no: 'RQ-1019', date: '2026-11-28', status: 'delivered', total: 2417.5, net: 2102.17, vat: 315.33,
        lines: [{ id: 'p24', qty: 1, color: 0, size: 0, gross: 1290, net: 1121.74 }, { id: 'p45', qty: 2, color: 0, size: 0, gross: 590, net: 513.04 }], zone: 'jeddah' },
      { no: 'RQ-1002', date: '2026-10-09', status: 'delivered', total: 5175, net: 4500, vat: 675,
        lines: [{ id: 'p03', qty: 1, color: 0, size: 0, gross: 4250, net: 3695.65 }], zone: 'riyadh' }
    ];
    const orders = (st.orders || []).concat(seed);
    function render() {
      const el = $('#acctPanel');
      if (tab === 'orders') {
        el.innerHTML = '<div class="panel"><h2 class="t-h3">' + T('الطلبات السابقة', 'Past orders') + '</h2>' +
          '<table class="tbl"><thead><tr><th>' + T('الطلب', 'Order') + '</th><th>' + T('التاريخ', 'Date') + '</th><th>' + T('الحالة', 'Status') + '</th>' +
          '<th>' + T('الإجمالي', 'Total') + '</th><th></th></tr></thead><tbody>' +
          orders.map(o => '<tr><td class="num"><bdi dir="ltr" class="ltr">' + o.no + '</bdi></td><td>' + R.date(o.date) + '</td>' +
            '<td><span class="pill pill--' + (R.STATUS[o.status] || {}).tone + '">' + R.statusLabel(o.status) + '</span></td>' +
            '<td class="num">' + R.money(o.total) + '</td>' +
            '<td class="rowacts"><button class="mini" data-track="' + o.no + '">' + T('تتبع', 'Track') + '</button></td></tr>').join('') +
          '</tbody></table></div>';
      }
      if (tab === 'track') {
        const o = orders[0];
        const steps = [
          { k: 'processing', ar: 'تم استلام الطلب', en: 'Order received', m: '14 ديسمبر · ١٠:٢٠ ص' },
          { k: 'paid', ar: 'تم الدفع', en: 'Payment confirmed', m: '14 ديسمبر · ١٠:٢٢ ص' },
          { k: 'shipping', ar: 'خرج من المستودع', en: 'Left the warehouse', m: '15 ديسمبر · ٠٨:٠٥ ص' },
          { k: 'delivered', ar: 'التسليم', en: 'Delivery', m: T('متوقع ١٦ ديسمبر', 'Expected 16 December') }
        ];
        const at = steps.findIndex(s => s.k === o.status);
        el.innerHTML = '<div class="panel"><h2 class="t-h3">' + T('تتبع الشحنة', 'Shipment tracking') + '</h2>' +
          '<p class="t-mut">' + T('الطلب', 'Order') + ' <b class="t-num ltr" dir="ltr">' + o.no + '</b> · ' + T('شركة التوصيل', 'Carrier') + ': ' + T('رِواق للتوصيل', 'Riwaq delivery') + '</p>' +
          '<div class="track">' + steps.map((s, i) => '<div class="track__s ' + (i <= at ? 'on' : '') + '"><div class="track__d">' + (i <= at ? '✓' : '') + '</div>' +
            '<div><div class="track__t">' + T(s.ar, s.en) + '</div><div class="track__m">' + s.m + '</div></div></div>').join('') + '</div></div>';
      }
      if (tab === 'addresses') {
        const addrs = st.addresses && st.addresses.length ? st.addresses : [{ name: 'المنزل', city: 'الرياض', line: 'حي الملقا، شارع الأمير تركي', phone: '+966 5X XXX XXXX' }];
        el.innerHTML = '<div class="panel"><div class="sec__head" style="margin-bottom:0"><h2 class="t-h3">' + T('العناوين', 'Addresses') + '</h2>' +
          '<button class="btn btn--ghost btn--sm" id="addAddr">' + T('إضافة عنوان', 'Add address') + '</button></div>' +
          '<div class="addr" id="addrList">' + addrs.map((a, i) => '<div class="addr__c"><b>' + R.esc(a.name) + '</b><span>' + R.esc(a.line) + '</span>' +
            '<span class="t-mut">' + R.esc(a.city) + ' · ' + R.esc(a.phone) + '</span>' +
            '<div class="rowacts" style="justify-content:flex-start;margin-top:8px"><button class="mini mini--danger" data-deladdr="' + i + '">' + T('حذف', 'Delete') + '</button></div></div>').join('') + '</div></div>';
        $('#addAddr').addEventListener('click', () => {
          const list = (R.get().addresses || addrs).slice();
          list.push({ name: T('عنوان جديد', 'New address'), city: T('الرياض', 'Riyadh'), line: T('أدخل التفاصيل', 'Add details'), phone: '+966 5X XXX XXXX' });
          R.set({ addresses: list }); render();
        });
        el.addEventListener('click', e => {
          const d = e.target.closest('[data-deladdr]');
          if (d) { const list = (R.get().addresses || addrs).slice(); list.splice(+d.dataset.deladdr, 1); R.set({ addresses: list }); render(); }
        });
      }
      if (tab === 'wish') {
        const ids = R.get().wish || [];
        const items = ids.map(R.product).filter(Boolean);
        el.innerHTML = '<div class="panel"><h2 class="t-h3">' + T('المفضلة', 'Wishlist') + '</h2>' +
          (items.length ? '<div class="grid grid--3">' + items.map(p => '<article class="card"><div class="card__media">' +
            '<a href="' + B + 'p/' + p.slug + '.html"><img src="' + R.img(p.imgs[0], true) + '" alt=""></a>' +
            '<button class="card__add" data-add="' + p.id + '">' + T('أضف إلى السلة', 'Add to cart') + '</button></div>' +
            '<div class="card__body"><a class="card__n" href="' + B + 'p/' + p.slug + '.html">' + R.esc(EN ? p.en : p.ar) + '</a>' +
            '<div class="card__p">' + R.money(p.price) + '</div></div></article>').join('') + '</div>'
            : '<p class="t-mut">' + T('لم تُضف شيئًا بعد. اضغط ♥ في صفحة المنتج.', 'Nothing yet. Tap ♥ on a product page.') + '</p>') + '</div>';
      }
    }
    $('#acctPanel').addEventListener('click', e => {
      const b = e.target.closest('[data-track]');
      if (b) setTab('track');
    });
    setTab(tab);
  }
})();
