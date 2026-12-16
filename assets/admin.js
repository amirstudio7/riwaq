/* RIWAQ — admin dashboard (demo, client-side). */
(function () {
  const R = window.RQ, D = R.D, B = window.RQ_BASE, EN = R.isEn;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const T = (ar, en) => (EN ? en : ar);
  const S = () => R.get();
  const money = R.money;
  let products = D.products.map(p => Object.assign({}, p));

  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.innerHTML = '<div class="toast__in"></div>'; document.body.appendChild(t); }
    $('.toast__in', t).textContent = msg; t.dataset.show = 'true';
    clearTimeout(t._t); t._t = setTimeout(() => { t.dataset.show = 'false'; }, 2400);
  }
  const sections = [
    ['dashboard', T('الرئيسية', 'Dashboard')], ['products', T('المنتجات', 'Products')],
    ['inventory', T('المخزون', 'Inventory')], ['orders', T('الطلبات', 'Orders')],
    ['customers', T('العملاء', 'Customers')], ['coupons', T('الكوبونات', 'Coupons')],
    ['shipping', T('الشحن', 'Shipping')], ['reports', T('التقارير', 'Reports')],
    ['content', T('المحتوى', 'Content')], ['users', T('المستخدمون', 'Users')], ['settings', T('الإعدادات', 'Settings')]
  ];
  let cur = (location.hash || '#dashboard').slice(1);
  const nav = $('#admNav'), main = $('#admMain');
  nav.innerHTML = sections.map(s => '<button data-s="' + s[0] + '"><i class="dot"></i>' + s[1] + '</button>').join('');
  nav.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { cur = b.dataset.s; location.hash = cur; paint(); } });

  function head(title, sub, actions) {
    return '<div class="adm__top"><div><h1>' + title + '</h1><p class="sub">' + (sub || '') + '</p></div><div style="display:flex;gap:8px">' + (actions || '') + '</div></div>';
  }
  function statusPill(s) { return '<span class="pill pill--' + (R.STATUS[s] || {}).tone + '">' + R.statusLabel(s) + '</span>'; }

  /* ---------- dashboard ---------- */
  function chart() {
    const rev = D.revenue, w = 640, h = 180, max = Math.max.apply(null, rev) * 1.12;
    const pts = rev.map((v, i) => [8 + i * ((w - 16) / (rev.length - 1)), h - (v / max) * h]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = line + ' L' + w + ' ' + h + ' L0 ' + h + ' Z';
    const months = EN ? ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'] : ['ي', 'ف', 'م', 'أ', 'م', 'ي', 'ي', 'أ', 'س', 'أ', 'ن', 'د'];
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + (h + 26) + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B211D" stop-opacity=".14"/><stop offset="1" stop-color="#1B211D" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + area + '" fill="url(#ga)"/><path d="' + line + '" fill="none" stroke="#1B211D" stroke-width="1.6"/>' +
      pts.map((p, i) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.6" fill="#1B211D"/>').join('') +
      months.map((m, i) => '<text x="' + (8 + i * ((w - 16) / (rev.length - 1))) + '" y="' + (h + 20) + '" font-size="11" fill="rgba(27,33,29,.45)" text-anchor="middle">' + m + '</text>').join('') +
      '</svg>';
  }
  function dashboard() {
    const m = D.metrics;
    const low = products.filter(p => p.stock <= 4);
    const orders = (S().orders || []).concat(D.orders);
    return head(T('لوحة التحكم', 'Dashboard'), T('نظرة عامة على المتجر — بيانات تجريبية', 'Store overview — demo data'),
      '<button class="btn btn--sm btn--ghost" data-exp="orders">' + T('تصدير CSV', 'Export CSV') + '</button>') +
      '<div class="kpis">' +
      '<div class="kpi"><b>' + T('إجمالي المبيعات', 'Total sales') + '</b><div class="v t-num">' + money(m.sales) + '</div><div class="d up">▲ ' + R.num(m.salesDelta) + '% ' + T('عن الشهر السابق', 'vs last month') + '</div></div>' +
      '<div class="kpi"><b>' + T('الطلبات', 'Orders') + '</b><div class="v t-num">' + R.num(m.orders) + '</div><div class="d up">▲ ' + R.num(m.ordersDelta) + '%</div></div>' +
      '<div class="kpi"><b>' + T('متوسط الطلب', 'Average order') + '</b><div class="v t-num">' + money(m.aov) + '</div><div class="d" style="color:var(--ink-55)">' + T('شامل الضريبة', 'incl. VAT') + '</div></div>' +
      '<div class="kpi"><b>' + T('العملاء', 'Customers') + '</b><div class="v t-num">' + R.num(m.customers) + '</div><div class="d" style="color:var(--ink-55)">' + T('٤٢ جديد هذا الشهر', '42 new this month') + '</div></div>' +
      '</div>' +
      '<div class="adm__grid"><div class="panelbox"><h3>' + T('رسم الإيرادات الشهرية', 'Monthly revenue') + '</h3>' +
      '<p class="hint">' + T('بالألف ريال — آخر ١٢ شهرًا', 'Thousands of SAR — last 12 months') + '</p>' + chart() + '</div>' +
      '<div class="panelbox"><h3>' + T('آخر الطلبات', 'Recent orders') + '</h3><p class="hint">' + T('أحدث ستة طلبات', 'Latest six orders') + '</p>' +
      '<table class="tbl"><tbody>' + orders.slice(0, 6).map(o => '<tr><td class="num"><bdi dir="ltr" class="ltr">' + o.no + '</bdi></td><td class="num">' + money(o.total) + '</td><td>' + statusPill(o.status) + '</td></tr>').join('') + '</tbody></table></div></div>' +
      '<div class="adm__grid"><div class="panelbox"><h3>' + T('تنبيهات المخزون', 'Stock alerts') + '</h3><p class="hint">' + T('قطع قاربت على النفاد', 'Pieces running low') + '</p>' +
      '<table class="tbl"><tbody>' + low.slice(0, 5).map(p => '<tr><td>' + R.esc(EN ? p.en : p.ar) + '</td><td class="num">' + R.num(p.stock) + '</td><td><span class="pill pill--warn">' + T('قرب النفاد', 'Low') + '</span></td></tr>').join('') + '</tbody></table></div>' +
      '<div class="panelbox"><h3>' + T('المنطق المحاسبي', 'Accounting logic') + '</h3><p class="hint">' + T('مثال مرجعي من البريف — يُحسب الآن بالكود نفسه', 'Reference example from the brief — computed live by the same code') + '</p>' +
      accountingBox() + '</div></div>';
  }
  function accountingBox() {
    const t = R.computeTotals({ lines: [{ netUnit: 2000, qty: 1 }], discPct: 10, shipNet: 50 });
    const ok = t.netBeforeTax === 1850 && t.vat === 277.5 && t.total === 2127.5;
    const row = (k, v) => '<div class="tot__r"><span>' + k + '</span><b class="t-num">' + money(v, { d: 2 }) + '</b></div>';
    return '<div class="tot" style="font-size:.84rem">' + row(T('سعر الوحدة قبل الضريبة', 'Unit price before tax'), 2000) +
      row(T('الخصم ١٠٪', 'Discount 10%'), t.discount) + row(T('الشحن قبل الضريبة', 'Shipping before tax'), t.shippingNet) +
      row(T('صافي قبل الضريبة', 'Net before tax'), t.netBeforeTax) + row(T('ضريبة ١٥٪', 'VAT 15%'), t.vat) +
      '<div class="tot__r tot__r--sum"><span>' + T('المبلغ المطلوب', 'Amount due') + '</span><b class="t-num">' + money(t.total, { d: 2 }) + '</b></div></div>' +
      '<p class="pill ' + (ok ? 'pill--ok' : 'pill--warn') + '" style="margin-top:10px">' + (ok ? '✓ ' + T('مطابق للمثال المرجعي', 'matches the reference') + ' <bdi dir="ltr" class="ltr">1,850.00 / 277.50 / 2,127.50</bdi>' : '✕ ' + T('غير مطابق', 'mismatch')) + '</p>';
  }

  /* ---------- products ---------- */
  let pQuery = '';
  function productsView() {
    const list = products.filter(p => !pQuery || (p.ar + p.en + p.slug).toLowerCase().includes(pQuery.toLowerCase()));
    return head(T('المنتجات', 'Products'), R.num(products.length) + ' ' + T('منتجًا', 'products'),
      '<button class="btn btn--sm" id="pNew">' + T('منتج جديد', 'New product') + '</button>') +
      '<div class="toolbar"><input class="inp" id="pSearch" placeholder="' + T('ابحث…', 'Search…') + '" value="' + R.esc(pQuery) + '"></div>' +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('المنتج', 'Product') + '</th><th>' + T('التصنيف', 'Category') + '</th>' +
      '<th>' + T('السعر', 'Price') + '</th><th>' + T('المخزون', 'Stock') + '</th><th>' + T('الحالة', 'Status') + '</th><th></th></tr></thead><tbody>' +
      list.map(p => '<tr><td style="display:flex;gap:10px;align-items:center"><img src="' + R.img(p.imgs[0], true) + '" style="width:36px;height:45px;object-fit:cover;border-radius:6px" alt="">' +
        '<span>' + R.esc(EN ? p.en : p.ar) + '<br><span class="t-mut" style="font-size:.76rem">' + p.slug + '</span></span></td>' +
        '<td>' + R.esc((D.allCats.find(c => c.id === p.cat) || {})[EN ? 'en' : 'ar']) + '</td>' +
        '<td class="num">' + money(p.price) + '</td><td class="num">' + R.num(p.stock) + '</td>' +
        '<td>' + (p.stock > 0 ? '<span class="pill pill--ok">' + T('معروض', 'Live') + '</span>' : '<span class="pill pill--mute">' + T('مخفي', 'Hidden') + '</span>') + '</td>' +
        '<td class="rowacts"><button class="mini" data-edit="' + p.id + '">' + T('تعديل', 'Edit') + '</button>' +
        '<button class="mini mini--danger" data-del="' + p.id + '">' + T('حذف', 'Delete') + '</button></td></tr>').join('') +
      '</tbody></table></div>';
  }
  function productModal(p) {
    const isNew = !p;
    p = p || { id: '', ar: '', en: '', cat: 'living', price: 0, stock: 0, slug: '' };
    const m = $('#modal');
    m.innerHTML = '<div class="modal__c"><h3>' + (isNew ? T('منتج جديد', 'New product') : T('تعديل المنتج', 'Edit product')) + '</h3>' +
      '<form class="form2" id="pForm">' +
      '<div class="field col-2"><label>' + T('الاسم بالعربية', 'Arabic name') + '</label><input class="inp" name="ar" value="' + R.esc(p.ar) + '" required></div>' +
      '<div class="field col-2"><label>' + T('الاسم بالإنجليزية', 'English name') + '</label><input class="inp" name="en" value="' + R.esc(p.en) + '" required></div>' +
      '<div class="field"><label>' + T('التصنيف', 'Category') + '</label><select class="inp" name="cat">' +
      D.allCats.map(c => '<option value="' + c.id + '"' + (c.id === p.cat ? ' selected' : '') + '>' + R.esc(EN ? c.en : c.ar) + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>' + T('السعر شامل الضريبة', 'Price incl. VAT') + '</label><input class="inp" name="price" type="number" min="0" step="10" value="' + p.price + '" required></div>' +
      '<div class="field"><label>' + T('المخزون', 'Stock') + '</label><input class="inp" name="stock" type="number" min="0" value="' + p.stock + '"></div>' +
      '<div class="field"><label>' + T('الرابط', 'Slug') + '</label><input class="inp" name="slug" value="' + R.esc(p.slug) + '"></div>' +
      '</form><div class="modal__f"><button class="mini" data-close-modal>' + T('إلغاء', 'Cancel') + '</button>' +
      '<button class="btn btn--sm" id="pSave">' + T('حفظ', 'Save') + '</button></div></div>';
    m.dataset.open = 'true';
    $('#pSave').onclick = () => {
      const f = new FormData($('#pForm'));
      const data = { ar: f.get('ar'), en: f.get('en'), cat: f.get('cat'), price: +f.get('price'), stock: +f.get('stock'), slug: f.get('slug') || 'item-' + Date.now() };
      if (isNew) {
        products.unshift(Object.assign({ id: 'n' + Date.now(), imgs: ['091'], colors: [['رملي', 'Sand', '#C8BEAE']], mats: [['كتان', 'Linen']], sizes: [['قياسي', 'Standard']], rate: 4.5, rev: 0, tags: [], old: 0 }, data));
      } else {
        Object.assign(p, data);
      }
      m.dataset.open = 'false'; paint(); toast(T('تم الحفظ', 'Saved'));
    };
  }

  /* ---------- inventory ---------- */
  function inventory() {
    const low = products.filter(p => p.stock <= 5).sort((a, b) => a.stock - b.stock);
    return head(T('المخزون', 'Inventory'), low.length + ' ' + T('قطعة تحتاج انتباهك', 'pieces need attention'),
      '<button class="btn btn--sm btn--ghost" data-exp="stock">' + T('تصدير CSV', 'Export CSV') + '</button>') +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('المنتج', 'Product') + '</th><th>' + T('المخزون', 'Stock') + '</th>' +
      '<th>' + T('الحالة', 'State') + '</th><th>' + T('تعديل', 'Adjust') + '</th></tr></thead><tbody>' +
      products.slice().sort((a, b) => a.stock - b.stock).slice(0, 14).map(p => '<tr><td>' + R.esc(EN ? p.en : p.ar) + '</td>' +
        '<td class="num">' + R.num(p.stock) + '</td>' +
        '<td>' + (p.stock === 0 ? '<span class="pill pill--warn">' + T('نفد', 'Out') + '</span>' : p.stock <= 5 ? '<span class="pill pill--warn">' + T('قرب النفاد', 'Low') + '</span>' : '<span class="pill pill--ok">' + T('جيد', 'OK') + '</span>') + '</td>' +
        '<td class="rowacts"><button class="mini" data-stock="' + p.id + '" data-d="-1">−1</button><button class="mini" data-stock="' + p.id + '" data-d="5">+5</button></td></tr>').join('') +
      '</tbody></table></div>';
  }

  /* ---------- orders ---------- */
  let oFilter = 'all';
  function ordersView() {
    const all = (S().orders || []).concat(D.orders);
    const list = all.filter(o => oFilter === 'all' || o.status === oFilter);
    return head(T('الطلبات', 'Orders'), R.num(all.length) + ' ' + T('طلبًا', 'orders'),
      '<button class="btn btn--sm btn--ghost" data-exp="orders">' + T('تصدير', 'Export') + '</button>') +
      '<div class="toolbar">' + ['all', 'paid', 'processing', 'shipping', 'delivered', 'canceled'].map(s =>
        '<button class="mini" data-of="' + s + '" style="' + (oFilter === s ? 'background:var(--forest);color:var(--ivory);border-color:var(--forest)' : '') + '">' +
        (s === 'all' ? T('الكل', 'All') : R.statusLabel(s)) + '</button>').join('') + '</div>' +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('الطلب', 'Order') + '</th><th>' + T('العميل', 'Customer') + '</th>' +
      '<th>' + T('المدينة', 'City') + '</th><th>' + T('الإجمالي', 'Total') + '</th><th>' + T('الحالة', 'Status') + '</th><th>' + T('تغيير', 'Change') + '</th></tr></thead><tbody>' +
      list.map(o => '<tr><td class="num"><bdi dir="ltr" class="ltr">' + o.no + '</bdi><br><span class="t-mut" style="font-size:.76rem">' + R.date(o.date) + '</span></td>' +
        '<td>' + R.esc(o.customer || o.name || '—') + '</td><td>' + R.esc(o.city || '—') + '</td><td class="num">' + money(o.total) + '</td>' +
        '<td>' + statusPill(o.status) + '</td><td><select class="inp" style="height:34px;font-size:.8rem;padding-inline:8px" data-os="' + o.no + '">' +
        Object.keys(R.STATUS).map(k => '<option value="' + k + '"' + (k === o.status ? ' selected' : '') + '>' + R.statusLabel(k) + '</option>').join('') +
        '</select></td></tr>').join('') + '</tbody></table></div>';
  }

  /* ---------- customers ---------- */
  function customers() {
    return head(T('العملاء', 'Customers'), R.num(D.customers.length + 113) + ' ' + T('عميلًا مسجلًا', 'registered customers')) +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('العميل', 'Customer') + '</th><th>' + T('المدينة', 'City') + '</th>' +
      '<th>' + T('الطلبات', 'Orders') + '</th><th>' + T('إجمالي الشراء', 'Lifetime value') + '</th><th>' + T('عميل منذ', 'Customer since') + '</th></tr></thead><tbody>' +
      D.customers.map(c => '<tr><td><b style="font-weight:500">' + R.esc(EN ? c.en : c.name) + '</b></td><td>' + R.esc(c.city) + '</td>' +
        '<td class="num">' + R.num(c.orders) + '</td><td class="num">' + money(c.spent) + '</td><td>' + R.num(c.since) + '</td></tr>').join('') +
      '</tbody></table></div>';
  }

  /* ---------- coupons ---------- */
  function couponsView() {
    const custom = S().settings.coupons || [];
    const all = D.coupons.concat(custom);
    return head(T('الكوبونات', 'Coupons'), R.num(all.filter(c => c.active).length) + ' ' + T('كود نشط', 'active codes'),
      '<button class="btn btn--sm" id="cNew">' + T('كود جديد', 'New code') + '</button>') +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('الكود', 'Code') + '</th><th>' + T('الخصم', 'Discount') + '</th>' +
      '<th>' + T('الحد الأدنى', 'Minimum') + '</th><th>' + T('الاستخدام', 'Uses') + '</th><th>' + T('مفعّل', 'Active') + '</th></tr></thead><tbody>' +
      all.map(c => '<tr><td class="num"><b style="font-weight:600;letter-spacing:.04em">' + R.esc(c.code) + '</b></td>' +
        '<td>' + (c.type === 'pct' ? R.num(c.value) + '%' : c.type === 'amt' ? money(c.value) : T('شحن مجاني', 'Free shipping')) + '</td>' +
        '<td class="num">' + (c.min ? money(c.min) : '—') + '</td><td class="num">' + R.num(c.uses || 0) + '</td>' +
        '<td><button class="switch" data-coup="' + R.esc(c.code) + '" data-on="' + !!c.active + '"></button></td></tr>').join('') +
      '</tbody></table></div>' +
      '<div class="panelbox"><h3>' + T('اختبار سريع', 'Quick test') + '</h3><p class="hint">' + T('طبّق كودًا في صفحة السلة، وسيظهر أثره في التفصيل الضريبي.', 'Apply a code on the cart page and watch it land in the tax breakdown.') + '</p></div>';
  }

  /* ---------- shipping ---------- */
  function shippingView() {
    return head(T('الشحن', 'Shipping'), T('الأسعار قبل الضريبة — تُضاف إليها ضريبة ١٥٪', 'Fees are before tax; 15% VAT is added')) +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('المنطقة', 'Area') + '</th><th>' + T('الرسوم قبل الضريبة', 'Fee before tax') + '</th>' +
      '<th>' + T('مدة التوصيل', 'Delivery time') + '</th><th>' + T('مجاني فوق', 'Free above') + '</th></tr></thead><tbody>' +
      D.zones.map(z => '<tr><td>' + R.esc(EN ? z.en : z.ar) + '</td><td><input class="inp" style="height:36px;max-width:120px" type="number" value="' + z.fee + '" data-zfee="' + z.id + '"></td>' +
        '<td>' + (EN ? z.daysEn : z.days) + ' ' + T('يوم', 'days') + '</td><td class="num">' + (z.freeOver ? money(z.freeOver) : '—') + '</td></tr>').join('') +
      '</tbody></table></div>';
  }

  /* ---------- reports ---------- */
  function reportsView() {
    const t = R.computeTotals({ lines: [{ netUnit: 2000, qty: 1 }], discPct: 10, shipNet: 50 });
    return head(T('التقارير', 'Reports'), T('تصدير مبيعات الشهر', 'Export this month’s sales'),
      '<button class="btn btn--sm" data-exp="sales">' + T('تنزيل CSV', 'Download CSV') + '</button>') +
      '<div class="adm__grid"><div class="panelbox"><h3>' + T('ملخص الشهر', 'Month summary') + '</h3><p class="hint">' + T('ديسمبر ٢٠٢٦', 'December 2026') + '</p>' +
      '<div class="tot" style="font-size:.9rem"><div class="tot__r"><span>' + T('المبيعات شاملة الضريبة', 'Sales incl. VAT') + '</span><b class="t-num">' + money(84750) + '</b></div>' +
      '<div class="tot__r"><span>' + T('صافي قبل الضريبة', 'Net before tax') + '</span><b class="t-num">' + money(73739.13) + '</b></div>' +
      '<div class="tot__r"><span>' + T('ضريبة القيمة المضافة', 'VAT') + '</span><b class="t-num">' + money(11010.87) + '</b></div>' +
      '<div class="tot__r"><span>' + T('الشحن المحصّل', 'Shipping collected') + '</span><b class="t-num">' + money(2840) + '</b></div>' +
      '<div class="tot__r tot__r--sum"><span>' + T('عدد الطلبات', 'Orders') + '</span><b class="t-num">' + R.num(142) + '</b></div></div></div>' +
      '<div class="panelbox"><h3>' + T('تحقق من الحساب', 'Accounting check') + '</h3><p class="hint">' + T('نفس دالة الحساب المستخدمة في السلة والدفع', 'The same function the cart and checkout use') + '</p>' + accountingBox() +
      '<p class="tot__note" style="margin-top:12px">' + T('إصدار الفواتير الإلكترونية الفعلية يحتاج تكاملًا مع نظام مستوفٍ لمتطلبات هيئة الزكاة والضريبة والجمارك.', 'Real e-invoicing needs an integration with a ZATCA-compliant system.') + '</p></div></div>' +
      '<div class="panelbox"><h3>' + T('تصدير', 'Exports') + '</h3><p class="hint">' + T('ملفات CSV تُنزّل مباشرة من المتصفح — بدون خادم.', 'CSV files download straight from the browser — no server.') + '</p>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="mini" data-exp="orders">' + T('الطلبات', 'Orders') + '</button>' +
      '<button class="mini" data-exp="sales">' + T('المبيعات', 'Sales') + '</button><button class="mini" data-exp="stock">' + T('المخزون', 'Stock') + '</button>' +
      '<button class="mini" data-exp="customers">' + T('العملاء', 'Customers') + '</button></div></div>';
  }

  /* ---------- content ---------- */
  function contentView() {
    const c = S().content || {};
    return head(T('المحتوى', 'Content'), T('عدّل نصوص الواجهة — تُحفظ وتظهر على الموقع', 'Edit front-of-house text — saved and shown on the site')) +
      '<div class="panelbox"><h3>' + T('الشريط الإعلاني', 'Announcement bar') + '</h3><p class="hint">' + T('يظهر أعلى كل صفحة', 'Shown at the top of every page') + '</p>' +
      '<input class="inp" id="ctAnnounce" value="' + R.esc(c.announce || D.banners[1][EN ? 'en' : 'ar']) + '"></div>' +
      '<div class="panelbox"><h3>' + T('عنوان الواجهة', 'Hero title') + '</h3><p class="hint">' + T('العنوان الرئيسي في الصفحة الأولى', 'The main headline on the home page') + '</p>' +
      '<input class="inp" id="ctHero" value="' + R.esc(c.hero || D.banners[0][EN ? 'en' : 'ar']) + '"></div>' +
      '<div class="panelbox"><h3>' + T('صور البنرات', 'Banner images') + '</h3><p class="hint">' + T('الصور الحالية للواجهة والأقسام', 'Current hero and category images') + '</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' + ['091', '003', '143'].map(i => '<img src="' + R.img(i, true) + '" style="width:110px;height:138px;object-fit:cover;border-radius:10px" alt="">').join('') + '</div>' +
      '<p class="tot__note" style="margin-top:10px">' + T('استبدال الصور يحتاج رفع ملفات إلى التخزين — موضح في خطة التسليم.', 'Replacing images needs uploads to storage — covered in the delivery plan.') + '</p></div>' +
      '<button class="btn btn--sm" id="ctSave">' + T('حفظ التغييرات', 'Save changes') + '</button>';
  }

  /* ---------- users ---------- */
  function usersView() {
    return head(T('المستخدمون والصلاحيات', 'Users & permissions'), T('أربعة أدوار — المدير فقط يرى الإعدادات والصلاحيات', 'Four roles — only the owner sees settings and permissions')) +
      '<div class="panelbox" style="padding:0;overflow:auto"><table class="tbl"><thead><tr><th>' + T('الاسم', 'Name') + '</th><th>' + T('الدور', 'Role') + '</th>' +
      '<th>' + T('الحالة', 'Status') + '</th><th></th></tr></thead><tbody>' +
      D.staff.map(s => '<tr><td>' + R.esc(EN ? s.en : s.name) + '</td><td>' + R.esc(EN ? s.en2 : s.ar) + '</td>' +
        '<td><span class="pill ' + (s.active ? 'pill--ok' : 'pill--mute') + '">' + (s.active ? T('نشط', 'Active') : T('موقوف', 'Suspended')) + '</span></td>' +
        '<td class="rowacts"><button class="mini" data-staff="' + R.esc(s.en) + '">' + T('تغيير الحالة', 'Toggle') + '</button></td></tr>').join('') +
      '</tbody></table></div>';
  }

  /* ---------- settings ---------- */
  function settingsView() {
    const st = S().settings;
    const vat = st.vatRate != null ? st.vatRate : D.vatRate;
    return head(T('الإعدادات', 'Settings'), T('بيانات المتجر والضريبة والدفع', 'Store, tax and payment')) +
      '<div class="adm__grid"><div class="panelbox"><h3>' + T('بيانات المتجر', 'Store details') + '</h3>' +
      '<div class="form2" style="margin-top:12px"><div class="field col-2"><label>' + T('اسم المتجر', 'Store name') + '</label><input class="inp" value="رِواق | RIWAQ"></div>' +
      '<div class="field"><label>' + T('العملة', 'Currency') + '</label><input class="inp" value="SAR" disabled></div>' +
      '<div class="field"><label>' + T('اللغة الافتراضية', 'Default language') + '</label><select class="inp"><option>' + T('العربية', 'Arabic') + '</option><option>English</option></select></div>' +
      '<div class="field col-2"><label>' + T('رقم الواتساب (تجريبي)', 'WhatsApp number (demo)') + '</label><input class="inp" value="+201108932566" disabled></div></div></div>' +
      '<div class="panelbox"><h3>' + T('الضريبة', 'Tax') + '</h3><p class="hint">' + T('تُطبق على المنتجات والشحن بالنسبة الأساسية', 'Applies to products and shipping at the standard rate') + '</p>' +
      '<div class="field"><label>' + T('نسبة ضريبة القيمة المضافة', 'VAT rate') + '</label><input class="inp" id="setVat" type="number" step="0.5" value="' + (vat * 100) + '"></div>' +
      '<p class="tot__note" style="margin-top:10px">' + T('تغيير النسبة يغيّر حساب السلة والدفع مباشرة.', 'Changing this recalculates the cart and checkout immediately.') + '</p>' +
      '<h3 style="margin-top:18px">' + T('الدفع', 'Payment') + '</h3>' +
      ['مدى', 'Visa / Mastercard', 'Apple Pay'].map((p, i) => '<label class="check" style="margin-top:8px"><input type="checkbox" checked> ' + p + '</label>').join('') +
      '<p class="tot__note" style="margin-top:10px">' + T('بوابات الدفع غير موصولة في هذه النسخة التجريبية.', 'No payment gateway is connected in this demo.') + '</p></div></div>' +
      '<button class="btn btn--sm" id="setSave">' + T('حفظ الإعدادات', 'Save settings') + '</button>';
  }

  /* ---------- paint + events ---------- */
  function paint() {
    $$('button', nav).forEach(b => b.setAttribute('aria-current', String(b.dataset.s === cur)));
    const map = { dashboard: dashboard, products: productsView, inventory: inventory, orders: ordersView, customers: customers,
      coupons: couponsView, shipping: shippingView, reports: reportsView, content: contentView, users: usersView, settings: settingsView };
    main.innerHTML = (map[cur] || dashboard)();
    wire();
    window.scrollTo({ top: 0 });
  }
  function wire() {
    const q = $('#pSearch');
    if (q) q.addEventListener('input', () => { pQuery = q.value; const v = q.value; paint(); const n = $('#pSearch'); if (n) { n.value = v; n.focus(); } });
    const nw = $('#pNew'); if (nw) nw.onclick = () => productModal(null);
    $$('[data-edit]').forEach(b => b.onclick = () => productModal(products.find(p => p.id === b.dataset.edit)));
    $$('[data-del]').forEach(b => b.onclick = () => {
      const p = products.find(x => x.id === b.dataset.del);
      if (confirm(T('حذف ', 'Delete ') + (EN ? p.en : p.ar) + '?')) { products = products.filter(x => x.id !== b.dataset.del); paint(); toast(T('تم الحذف', 'Deleted')); }
    });
    $$('[data-stock]').forEach(b => b.onclick = () => {
      const p = products.find(x => x.id === b.dataset.stock);
      p.stock = Math.max(0, p.stock + Number(b.dataset.d));
      paint(); toast(T('تم تحديث المخزون', 'Stock updated'));
    });
    $$('[data-of]').forEach(b => b.onclick = () => { oFilter = b.dataset.of; paint(); });
    $$('[data-os]').forEach(s => s.onchange = () => {
      const o = (S().orders || []).find(x => x.no === s.dataset.os) || D.orders.find(x => x.no === s.dataset.os);
      if (o) o.status = s.value;
      paint(); toast(T('تم تغيير الحالة', 'Status changed'));
    });
    $$('[data-coup]').forEach(b => b.onclick = () => {
      const code = b.dataset.coup;
      const custom = (S().settings.coupons || []);
      let c = custom.find(x => x.code === code) || D.coupons.find(x => x.code === code);
      c.active = !c.active;
      R.set({ settings: Object.assign({}, S().settings, { coupons: custom }) });
      paint();
    });
    $$('[data-zfee]').forEach(i => i.onchange = () => {
      const z = D.zones.find(x => x.id === i.dataset.zfee);
      z.fee = Math.max(0, +i.value || 0);
      toast(T('تم تحديث رسوم ', 'Updated fee for ') + (EN ? z.en : z.ar));
    });
    $$('[data-staff]').forEach(b => b.onclick = () => {
      const s = D.staff.find(x => x.en === b.dataset.staff); s.active = !s.active; paint();
    });
    const cs = $('#ctSave');
    if (cs) cs.onclick = () => {
      R.set({ content: Object.assign({}, S().content, { announce: $('#ctAnnounce').value, hero: $('#ctHero').value }) });
      toast(T('تم حفظ المحتوى — سيظهر في الصفحة الرئيسية', 'Content saved — it will show on the home page'));
    };
    const ss = $('#setSave');
    if (ss) ss.onclick = () => {
      const v = Math.max(0, Math.min(50, +$('#setVat').value || 15)) / 100;
      R.set({ settings: Object.assign({}, S().settings, { vatRate: v }) });
      toast(T('تم حفظ الإعدادات', 'Settings saved'));
    };
    $$('[data-exp]').forEach(b => b.onclick = () => exportCsv(b.dataset.exp));
  }
  function exportCsv(kind) {
    let rows = [];
    if (kind === 'orders') {
      rows = [['order', 'date', 'customer', 'city', 'total', 'status']].concat(
        (S().orders || []).concat(D.orders).map(o => [o.no, o.date, o.customer || o.name || '', o.city || '', o.total, o.status]));
    } else if (kind === 'stock') {
      rows = [['sku', 'name_ar', 'name_en', 'stock', 'price']].concat(products.map(p => [p.slug, p.ar, p.en, p.stock, p.price]));
    } else if (kind === 'customers') {
      rows = [['name', 'city', 'orders', 'spent', 'since']].concat(D.customers.map(c => [c.name, c.city, c.orders, c.spent, c.since]));
    } else {
      rows = [['month', 'sales_k_sar']].concat(D.revenue.map((v, i) => [i + 1, v]));
    }
    const csv = '\ufeff' + rows.map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'riwaq-' + kind + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
    toast(T('تم تنزيل الملف', 'File downloaded'));
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-close-modal]')) $('#modal').dataset.open = 'false'; });
  paint();
})();
