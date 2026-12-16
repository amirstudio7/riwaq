/* RIWAQ — UI behaviours: chrome, search, shop, product, cart drawer. */
(function () {
  const R = window.RQ, D = R.D, B = window.RQ_BASE, EN = R.isEn;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const T = (ar, en) => (EN ? en : ar);
  const page = document.body.dataset.page || '';

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.innerHTML = '<div class="toast__in"></div>'; document.body.appendChild(t); }
    $('.toast__in', t).textContent = msg;
    t.dataset.show = 'true';
    clearTimeout(toastT);
    toastT = setTimeout(() => { t.dataset.show = 'false'; }, 2600);
  }

  /* ---------- header ---------- */
  const hdr = $('.hdr');
  if (hdr) {
    const onScroll = () => hdr.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }
  const mnav = $('.mnav');
  if (mnav) {
    $('[data-act="menu"]') && $('[data-act="menu"]').addEventListener('click', () => {
      mnav.dataset.open = 'true'; document.body.style.overflow = 'hidden';
    });
    $('[data-act="menu-close"]').addEventListener('click', () => {
      mnav.dataset.open = 'false'; document.body.style.overflow = '';
    });
  }

  /* ---------- cart drawer ---------- */
  const drawer = $('.drawer');
  function renderDrawer() {
    if (!drawer) return;
    const lines = R.cartLines();
    const body = $('.drawer__body', drawer), foot = $('.drawer__foot', drawer);
    if (!lines.length) {
      body.innerHTML = '<div class="empty" style="border:0;background:none;padding:40px 0">' +
        '<h3 class="t-h3">' + T('سلتك فاضية', 'Your cart is empty') + '</h3>' +
        '<p class="t-mut" style="margin:8px 0 18px">' + T('ابدأ من المجموعات المختارة.', 'Start from the selected collections.') + '</p>' +
        '<a class="btn btn--ghost" href="' + B + 'shop.html">' + T('تسوق الآن', 'Shop now') + '</a></div>';
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = lines.map(l => {
      const c = l.p.colors[l.it.color] || l.p.colors[0];
      const s = l.p.sizes[l.it.size] || l.p.sizes[0];
      return '<div class="li"><a class="li__img" href="' + B + 'p/' + l.p.slug + '.html"><img src="' + R.img(l.p.imgs[0], true) + '" alt=""></a>' +
        '<div><div class="li__t"><a href="' + B + 'p/' + l.p.slug + '.html">' + R.esc(EN ? l.p.en : l.p.ar) + '</a>' +
        '<span class="t-num">' + R.money(l.lineGross) + '</span></div>' +
        '<div class="li__v">' + R.esc(c[EN ? 1 : 0]) + ' · ' + R.esc(s[EN ? 1 : 0]) + '</div>' +
        '<div class="li__row"><div class="qty"><button data-q="-1" data-k="' + l.it.key + '" aria-label="' + T('تقليل', 'Decrease') + '">−</button>' +
        '<span>' + R.num(l.qty) + '</span><button data-q="1" data-k="' + l.it.key + '" aria-label="' + T('زيادة', 'Increase') + '">+</button></div>' +
        '<button class="rm" data-rm="' + l.it.key + '">' + T('إزالة', 'Remove') + '</button></div></div></div>';
    }).join('');
    const t = R.totalsFor({ zone: (R.get().zone || 'riyadh') });
    foot.innerHTML = '<div class="tot"><div class="tot__r"><span>' + T('الإجمالي شامل الضريبة', 'Total incl. VAT') + '</span><b class="t-num">' + R.money(t.total) + '</b></div>' +
      '<div class="tot__note">' + T('يشمل ضريبة القيمة المضافة ١٥٪ بقيمة', 'Includes 15% VAT of') + ' <span class="t-num">' + R.money(t.vat) + '</span></div></div>' +
      '<a class="btn btn--wide" href="' + B + 'checkout.html">' + T('إتمام الطلب', 'Checkout') + '</a>' +
      '<a class="btn btn--ghost btn--wide" href="' + B + 'cart.html">' + T('عرض السلة', 'View cart') + '</a>';
  }
  function openDrawer() { if (!drawer) return; drawer.dataset.open = 'true'; document.body.style.overflow = 'hidden'; renderDrawer(); }
  function closeDrawer() { if (!drawer) return; drawer.dataset.open = 'false'; document.body.style.overflow = ''; }
  if (drawer) {
    $('.drawer__scrim', drawer).addEventListener('click', closeDrawer);
    $$('[data-act="close-drawer"]', drawer).forEach(b => b.addEventListener('click', closeDrawer));
    drawer.addEventListener('click', e => {
      const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
      if (q) {
        const line = R.get().cart.find(c => c.key === q.dataset.k);
        R.setQty(q.dataset.k, line.qty + Number(q.dataset.q));
      }
      if (rm) R.removeLine(rm.dataset.rm);
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  }

  function paintCount() {
    const n = R.cartCount();
    $$('[data-cart-count]').forEach(el => {
      el.textContent = R.num(n);
      el.style.display = n ? '' : 'none';
    });
  }
  R.on(() => { paintCount(); renderDrawer(); });
  paintCount();

  /* ---------- add to cart ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    e.preventDefault();
    const id = b.dataset.add;
    R.addToCart(id, { color: Number(b.dataset.color || 0), size: Number(b.dataset.size || 0), qty: Number(b.dataset.qty || 1) });
    const p = R.product(id);
    toast(T('أُضيف إلى السلة — ', 'Added to cart — ') + (p ? (EN ? p.en : p.ar) : ''));
    openDrawer();
  });
  $$('[data-act="cart"]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openDrawer(); }));

  /* ---------- search ---------- */
  const sModal = $('.search-modal');
  if (sModal) {
    const input = $('input', sModal), out = $('.search-modal__out', sModal);
    const open = () => { sModal.dataset.open = 'true'; document.body.style.overflow = 'hidden'; setTimeout(() => input.focus(), 30); };
    const close = () => { sModal.dataset.open = 'false'; document.body.style.overflow = ''; };
    $$('[data-act="search"]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
    $('[data-act="search-close"]', sModal).addEventListener('click', close);
    sModal.addEventListener('click', e => { if (e.target === sModal) close(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); open(); }
    });
    const search = q => {
      q = q.trim().toLowerCase();
      if (!q) { out.innerHTML = '<p class="t-mut">' + T('اكتب اسم المنتج أو التصنيف…', 'Type a product or category…') + '</p>'; return; }
      const hits = D.products.filter(p => (p.ar + ' ' + p.en + ' ' + p.cat + ' ' + p.mats.map(m => m[0] + m[1]).join(' '))
        .toLowerCase().includes(q)).slice(0, 6);
      out.innerHTML = hits.length ? hits.map(p =>
        '<a class="sres" href="' + B + 'p/' + p.slug + '.html"><img src="' + R.img(p.imgs[0], true) + '" alt="">' +
        '<span><b>' + R.esc(EN ? p.en : p.ar) + '</b><em>' + R.money(p.price) + '</em></span></a>').join('') +
        '<a class="btn btn--ghost btn--wide" style="margin-top:14px" href="' + B + 'shop.html?q=' + encodeURIComponent(q) + '">' +
        T('كل النتائج', 'All results') + '</a>'
        : '<p class="t-mut">' + T('لا نتائج مطابقة.', 'No matching results.') + '</p>';
    };
    let st; input.addEventListener('input', () => { clearTimeout(st); st = setTimeout(() => search(input.value), 90); });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && input.value.trim()) location.href = B + 'shop.html?q=' + encodeURIComponent(input.value.trim());
    });
    search('');
  }

  /* ---------- reveal ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal').forEach(el => io.observe(el));
  } else $$('.reveal').forEach(el => el.classList.add('is-in'));

  /* ---------- shop ---------- */
  if (page === 'shop') {
    const state = { q: '', cat: '', colors: [], mats: [], sizes: [], min: 0, max: 0, sort: 'featured' };
    const url = new URL(location.href);
    ['q', 'cat', 'sort'].forEach(k => { if (url.searchParams.get(k)) state[k] = url.searchParams.get(k); });
    if (url.searchParams.get('min')) state.min = +url.searchParams.get('min');
    if (url.searchParams.get('max')) state.max = +url.searchParams.get('max');
    if (url.searchParams.get('color')) state.colors = url.searchParams.get('color').split(',');
    if (url.searchParams.get('mat')) state.mats = url.searchParams.get('mat').split(',');
    if (url.searchParams.get('size')) state.sizes = url.searchParams.get('size').split(',');
    const maxPrice = Math.max.apply(null, D.products.map(p => p.price));
    if (!state.max) state.max = maxPrice;

    const grid = $('#shopGrid'), countEl = $('#shopCount'), chipsEl = $('#shopChips');
    const colorSet = {}; D.products.forEach(p => p.colors.forEach(c => colorSet[c[2]] = c));
    const matSet = {}; D.products.forEach(p => p.mats.forEach(m => matSet[m[1]] = m));
    const sizeSet = {}; D.products.forEach(p => p.sizes.forEach(s => sizeSet[s[1]] = s));

    function match(p) {
      const q = state.q.trim().toLowerCase();
      if (q) {
        const hay = (p.ar + ' ' + p.en + ' ' + p.cat + ' ' + p.mats.map(m => m[0] + ' ' + m[1]).join(' ') + ' ' +
          p.colors.map(c => c[0] + ' ' + c[1]).join(' ')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (state.cat && p.cat !== state.cat) return false;
      if (p.price < state.min || p.price > state.max) return false;
      if (state.colors.length && !p.colors.some(c => state.colors.includes(c[2]))) return false;
      if (state.mats.length && !p.mats.some(m => state.mats.includes(m[1]))) return false;
      if (state.sizes.length && !p.sizes.some(s => state.sizes.includes(s[1]))) return false;
      return true;
    }
    function card(p) {
      const c = p.colors[0];
      const tag = p.tags.includes('best') ? T('الأكثر مبيعًا', 'Best seller') : (p.tags.includes('new') ? T('جديد', 'New') : '');
      return '<article class="card"><div class="card__media">' +
        '<a href="' + B + 'p/' + p.slug + '.html"><img src="' + R.img(p.imgs[0], true) + '" alt="' + R.esc(EN ? p.en : p.ar) + '" loading="lazy"></a>' +
        (tag ? '<span class="card__tag">' + tag + '</span>' : '') +
        '<button class="card__add" data-add="' + p.id + '">' + T('أضف إلى السلة', 'Add to cart') + '</button></div>' +
        '<div class="card__body"><div><a class="card__n" href="' + B + 'p/' + p.slug + '.html">' + R.esc(EN ? p.en : p.ar) + '</a>' +
        '<div class="card__c">' + R.esc((D.allCats.find(c2 => c2.id === p.cat) || {})[EN ? 'en' : 'ar']) + '</div>' +
        '<div class="swatches">' + p.colors.map(x => '<i class="sw" style="background:' + x[2] + '" title="' + R.esc(x[EN ? 1 : 0]) + '"></i>').join('') + '</div></div>' +
        '<div class="card__p">' + R.money(p.price) + (p.old ? '<s>' + R.money(p.old) + '</s>' : '') + '</div></div></article>';
    }
    function chip(label, kind, val) {
      return '<span class="chip">' + R.esc(label) + '<button data-chip="' + kind + '" data-v="' + R.esc(val) + '" aria-label="' + T('إزالة', 'Remove') + '">✕</button></span>';
    }
    function render() {
      let list = D.products.filter(match);
      const s = state.sort;
      if (s === 'low') list.sort((a, b) => a.price - b.price);
      else if (s === 'high') list.sort((a, b) => b.price - a.price);
      else if (s === 'rating') list.sort((a, b) => b.rate - a.rate || b.rev - a.rev);
      else if (s === 'new') list.sort((a, b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0));
      else list.sort((a, b) => (b.tags.includes('best') ? 1 : 0) - (a.tags.includes('best') ? 1 : 0) || b.rev - a.rev);
      grid.innerHTML = list.length ? list.map(card).join('') :
        '<div class="empty" style="grid-column:1/-1"><h3 class="t-h3">' + T('لا يوجد ما يطابق اختيارك', 'Nothing matches your selection') + '</h3>' +
        '<p class="t-mut" style="margin:8px 0 18px">' + T('جرّب توسيع نطاق السعر أو إزالة بعض الفلاتر.', 'Try widening the price range or removing a filter.') + '</p>' +
        '<button class="btn btn--ghost" data-reset>' + T('إعادة ضبط الفلاتر', 'Reset filters') + '</button></div>';
      countEl.textContent = R.num(list.length) + ' ' + T('منتج', 'products');
      const ac = document.getElementById('applyCount');
      if (ac) ac.textContent = R.num(list.length);
      const ch = [];
      if (state.q) ch.push(chip(state.q, 'q', state.q));
      if (state.cat) { const c = D.allCats.find(x => x.id === state.cat); ch.push(chip(c ? c[EN ? 'en' : 'ar'] : state.cat, 'cat', state.cat)); }
      state.colors.forEach(v => { const c = colorSet[v]; if (c) ch.push(chip(c[EN ? 1 : 0], 'color', v)); });
      state.mats.forEach(v => { const m = matSet[v]; if (m) ch.push(chip(m[EN ? 1 : 0], 'mat', v)); });
      state.sizes.forEach(v => ch.push(chip(v, 'size', v)));
      if (state.min > 0 || state.max < maxPrice) ch.push(chip(R.money(state.min) + ' – ' + R.money(state.max), 'price', ''));
      chipsEl.innerHTML = ch.join('');
      const u = new URL(location.href);
      const set = (k, v) => v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
      set('q', state.q); set('cat', state.cat); set('sort', state.sort === 'featured' ? '' : state.sort);
      set('color', state.colors.join(',')); set('mat', state.mats.join(',')); set('size', state.sizes.join(','));
      set('min', state.min > 0 ? state.min : ''); set('max', state.max < maxPrice ? state.max : '');
      history.replaceState(null, '', u);
    }
    const si = $('#shopSearch');
    if (si) { si.value = state.q; let t; si.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { state.q = si.value; render(); }, 110); }); }
    const sortEl = $('#shopSort'); if (sortEl) { sortEl.value = state.sort; sortEl.addEventListener('change', () => { state.sort = sortEl.value; render(); }); }
    const minI = $('#priceMin'), maxI = $('#priceMax');
    if (minI) {
      minI.value = state.min; maxI.value = state.max;
      const upd = () => {
        state.min = Math.max(0, Math.min(+minI.value || 0, +maxI.value || maxPrice));
        state.max = Math.max(state.min, Math.min(+maxI.value || maxPrice, maxPrice));
        render();
      };
      minI.addEventListener('change', upd); maxI.addEventListener('change', upd);
    }
    document.addEventListener('click', e => {
      const c = e.target.closest('[data-chip]');
      if (c) {
        const k = c.dataset.chip, v = c.dataset.v;
        if (k === 'q') { state.q = ''; if (si) si.value = ''; }
        if (k === 'cat') { state.cat = ''; $$('[data-fcat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fcat === ''))); }
        if (k === 'color') state.colors = state.colors.filter(x => x !== v);
        if (k === 'mat') state.mats = state.mats.filter(x => x !== v);
        if (k === 'size') state.sizes = state.sizes.filter(x => x !== v);
        if (k === 'price') { state.min = 0; state.max = maxPrice; if (minI) { minI.value = 0; maxI.value = maxPrice; } }
        render(); return;
      }
      if (e.target.closest('[data-reset]')) {
        state.q = ''; state.cat = ''; state.colors = []; state.mats = []; state.sizes = []; state.min = 0; state.max = maxPrice;
        if (si) si.value = ''; if (minI) { minI.value = 0; maxI.value = maxPrice; }
        $$('[data-fcat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fcat === '')));
        $$('.filters input[type=checkbox]').forEach(i => { i.checked = false; });
        render();
      }
      const fc = e.target.closest('[data-fcat]');
      if (fc) { state.cat = fc.dataset.fcat; render(); }
    });
    $$('.filters input[type=checkbox]').forEach(cb => cb.addEventListener('change', () => {
      const kind = cb.dataset.f, v = cb.dataset.v;
      const arr = state[kind];
      if (cb.checked) { if (!arr.includes(v)) arr.push(v); } else { state[kind] = arr.filter(x => x !== v); }
      render();
    }));
    $$('.colors button').forEach(b => b.addEventListener('click', () => {
      const v = b.dataset.v, on = b.getAttribute('aria-pressed') === 'true';
      b.setAttribute('aria-pressed', String(!on));
      if (on) state.colors = state.colors.filter(x => x !== v); else state.colors.push(v);
      render();
    }));
    const sheet = $('.filters'), scrim = $('.filters__scrim');
    const mqMobile = window.matchMedia('(max-width:1080px)');
    const openSheet = (v) => {
      if (!sheet) return;
      sheet.dataset.open = String(v);
      if (scrim) scrim.dataset.open = String(v);
      document.body.style.overflow = v ? 'hidden' : '';
      if (mqMobile.matches) {
        if (v) sheet.removeAttribute('inert'); else sheet.setAttribute('inert', '');
      } else sheet.removeAttribute('inert');
      if (v) { const c = sheet.querySelector('[data-act="close-filters"]'); if (c) setTimeout(() => c.focus({ preventScroll: true }), 60); }
    };
    if (sheet && mqMobile.matches) sheet.setAttribute('inert', '');
    $$('[data-act="mobile-filters"]').forEach(b => b.addEventListener('click', () => openSheet(true)));
    $$('[data-act="close-filters"]').forEach(b => b.addEventListener('click', () => openSheet(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') openSheet(false); });
    $$('[data-fcat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fcat === state.cat)));
    render();
  }

  /* ---------- product ---------- */
  if (page === 'product') {
    const root = $('#pdp');
    const p = R.product(root.dataset.id);
    if (p) {
      let color = 0, size = 0, qty = 1;
      const track = $('#galTrack');
      const thumbs = $$('[data-thumb]');
      thumbs.forEach((b, i) => b.addEventListener('click', () => {
        thumbs.forEach(x => x.setAttribute('aria-current', 'false'));
        b.setAttribute('aria-current', 'true');
        if (track) track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      }));
      if (track) track.addEventListener('scroll', () => {
        const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        thumbs.forEach((x, n) => x.setAttribute('aria-current', String(n === i)));
      }, { passive: true });
      $$('[data-opt-color]').forEach(b => b.addEventListener('click', () => {
        color = +b.dataset.optColor;
        $$('[data-opt-color]').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        $('#optColorName').textContent = p.colors[color][EN ? 1 : 0];
      }));
      $$('[data-opt-size]').forEach(b => b.addEventListener('click', () => {
        size = +b.dataset.optSize;
        $$('[data-opt-size]').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
      }));
      const qEl = $('#pdpQty');
      $$('[data-pq]').forEach(b => b.addEventListener('click', () => {
        qty = Math.max(1, Math.min(p.stock, qty + Number(b.dataset.pq)));
        qEl.textContent = R.num(qty);
      }));
      $('#pdpAdd').addEventListener('click', () => {
        R.addToCart(p.id, { color, size, qty });
        toast(T('أُضيف إلى السلة', 'Added to cart'));
        openDrawer();
      });
      const pagePrice = document.querySelector('.pdp__buy .price-lg');
      const bar = document.querySelector('.pdpbar');
      if (pagePrice && bar) {
        const syncBar = (visible) => { bar.dataset.priceShown = visible ? 'false' : 'true'; };
        if ('IntersectionObserver' in window) {
          new IntersectionObserver(es => syncBar(es[0].isIntersecting), { rootMargin: '-8px 0px -8px 0px' }).observe(pagePrice);
        } else {
          const onScroll = () => {
            const r = pagePrice.getBoundingClientRect();
            syncBar(r.bottom > 0 && r.top < window.innerHeight - 8);
          };
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();
        }
      }
      const w = $('#pdpWish');
      const wishHas = () => (R.get().wish || []).includes(p.id);
      const paintWish = () => { w.textContent = wishHas() ? T('في المفضلة ♥', 'In wishlist ♥') : T('أضف للمفضلة', 'Add to wishlist'); };
      paintWish();
      w.addEventListener('click', () => {
        const cur = R.get().wish || [];
        R.set({ wish: wishHas() ? cur.filter(x => x !== p.id) : cur.concat([p.id]) });
        paintWish();
        toast(wishHas() ? T('أُضيف للمفضلة', 'Added to wishlist') : T('أُزيل من المفضلة', 'Removed from wishlist'));
      });
    }
  }
})();
