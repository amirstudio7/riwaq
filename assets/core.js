/* RIWAQ — shared runtime: money, accounting, cart state, i18n. */
(function () {
  const D = window.RQ_DATA;
  const LANG = document.documentElement.lang === 'en' ? 'en' : 'ar';
  const isEn = LANG === 'en';
  const R = Math.round;
  const r2 = n => R((n + Number.EPSILON) * 100) / 100;

  /* ---------- money ---------- */
  const AR_D = '٠١٢٣٤٥٦٧٨٩';
  function toAr(s) { return s.replace(/[0-9]/g, d => AR_D[+d]); }
  function money(n, opts) {
    const o = opts || {};
    const d = o.d != null ? o.d : (Math.abs(r2(n) - Math.round(n)) < 0.005 ? 0 : 2);
    const v = Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    const s = isEn ? 'SAR ' + v : v + ' ر.س';
    return (n < 0 ? '−' : '') + s;
  }
  function num(n) { return String(n); }

  /* ---------- accounting (brief §08) ----------
     Canonical inputs are NET (pre-tax) amounts.
       netUnit   unit price before tax
       qty       quantity
       discPct   discount percent (0-100)
       discAmt   fixed discount in SAR, applied on top of discPct
       shipNet   shipping before tax
     Order: subtotal -> discount -> shipping -> net before tax -> VAT 15% -> customer total. */
  function computeTotals(x) {
    const lines = x.lines || [];
    let subtotal = 0;
    lines.forEach(l => { subtotal += r2(l.netUnit * l.qty); });
    const pctPart = r2(subtotal * (x.discPct || 0) / 100);
    const amtPart = r2(Math.min(x.discAmt || 0, Math.max(0, subtotal - pctPart)));
    const discount = r2(Math.min(subtotal, pctPart + amtPart));
    const shippingNet = r2(x.freeShip ? 0 : (x.shipNet || 0));
    const netBeforeTax = r2(subtotal - discount + shippingNet);
    const vat = r2(netBeforeTax * (x.vatRate == null ? D.vatRate : x.vatRate));
    const total = r2(netBeforeTax + vat);
    return { subtotal: r2(subtotal), discount, pctPart, amtPart, shippingNet, netBeforeTax, vat, total };
  }
  /* Storefront prices are VAT-inclusive; the net unit price is derived from them. */
  function netFromGross(gross, rate) { return r2(gross / (1 + (rate == null ? D.vatRate : rate))); }

  /* ---------- storage ---------- */
  const K = 'riwaq.v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; }
  }
  const initial = { cart: [], wish: [], orders: [], addresses: [], coupon: null, content: {}, settings: {} };
  let state = Object.assign({}, initial, load());
  function save() { try { localStorage.setItem(K, JSON.stringify(state)); } catch (e) {} }
  function get() { return state; }
  function set(patch) { state = Object.assign({}, state, patch); save(); emit(); }
  const subs = [];
  function on(fn) { subs.push(fn); }
  function emit() { subs.forEach(f => { try { f(state); } catch (e) {} }); }

  /* ---------- cart ---------- */
  function product(id) { return D.products.find(p => p.id === id || p.slug === id); }
  function cartLines() {
    return state.cart.map(it => {
      const p = product(it.id);
      if (!p) return null;
      const netUnit = netFromGross(p.price);
      return { it, p, qty: it.qty, netUnit, lineNet: r2(netUnit * it.qty), lineGross: r2(p.price * it.qty) };
    }).filter(Boolean);
  }
  function addToCart(id, opts) {
    const p = product(id); if (!p) return;
    const o = opts || {};
    const key = [id, o.color || 0, o.size || 0].join('|');
    const found = state.cart.find(c => c.key === key);
    if (found) found.qty = Math.min(found.qty + (o.qty || 1), p.stock);
    else state.cart.push({ key, id, qty: Math.min(o.qty || 1, p.stock), color: o.color || 0, size: o.size || 0 });
    set({ cart: state.cart.slice() });
  }
  function setQty(key, qty) {
    state.cart = state.cart.map(c => c.key === key ? Object.assign({}, c, { qty: Math.max(0, Math.min(qty, product(c.id).stock)) }) : c)
      .filter(c => c.qty > 0);
    set({ cart: state.cart.slice() });
  }
  function removeLine(key) { set({ cart: state.cart.filter(c => c.key !== key) }); }
  function cartCount() { return state.cart.reduce((a, c) => a + c.qty, 0); }

  function couponFor(code) {
    const c = (D.coupons || []).find(x => x.code.toLowerCase() === String(code || '').trim().toLowerCase());
    if (!c || !c.active) return null;
    const custom = (state.settings.coupons || []).find(x => x.code.toLowerCase() === String(code || '').trim().toLowerCase());
    return custom || c;
  }
  function totalsFor(opts) {
    const o = opts || {};
    const lines = cartLines();
    const subGross = lines.reduce((a, l) => a + l.lineGross, 0);
    const c = state.coupon ? couponFor(state.coupon) : null;
    const usable = c && subGross >= (c.min || 0) ? c : null;
    const discPct = usable && usable.type === 'pct' ? usable.value : 0;
    const discAmt = usable && usable.type === 'amt' ? usable.value : 0;
    const zone = (D.zones || []).find(z => z.id === o.zone) || null;
    const shipBase = zone ? zone.fee : (o.shipNet != null ? o.shipNet : 0);
    const freeShip = (usable && usable.type === 'ship') || (zone && zone.freeOver && subGross >= zone.freeOver);
    return Object.assign(
      computeTotals({ lines, discPct, discAmt, shipNet: shipBase, freeShip, vatRate: state.settings.vatRate }),
      { zone, coupon: usable, subGross: r2(subGross), lines }
    );
  }

  /* ---------- misc ---------- */
  function esc(s) { return String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m])); }
  function img(code, small) { return window.RQ_BASE + 'assets/img/p' + code + (small ? '_s' : '') + '.jpg'; }
  function date(s) {
    const d = new Date(s + 'T12:00:00');
    return isEn ? d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                : d.toLocaleDateString('ar-SA-u-ca-gregory', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  const STATUS = {
    paid:       { ar:'مدفوع', en:'Paid', tone:'ok' },
    processing: { ar:'قيد التجهيز', en:'Processing', tone:'warn' },
    shipping:   { ar:'قيد الشحن', en:'Shipping', tone:'info' },
    delivered:  { ar:'تم التسليم', en:'Delivered', tone:'ok' },
    canceled:   { ar:'ملغي', en:'Canceled', tone:'mute' }
  };
  function statusLabel(s) { return (STATUS[s] || STATUS.processing)[isEn ? 'en' : 'ar']; }

  window.RQ = {
    LANG, isEn, D, money, num, r2, toAr, computeTotals, netFromGross,
    get, set, on, save,
    product, cartLines, addToCart, setQty, removeLine, cartCount, totalsFor, couponFor,
    esc, img, date, statusLabel, STATUS
  };
})();
