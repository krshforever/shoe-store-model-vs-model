/* ===== KINETIQ app — part 1: core, utilities, chrome ===== */
(function () {
  'use strict';

  var P = window.KINETIQ.products;
  var DROPS = window.KINETIQ.drops;
  var EVENTS = window.KINETIQ.liveEvents;
  var byId = {};
  P.forEach(function (p) { byId[p.id] = p; });

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function money(n) { return '$' + Number(n).toLocaleString('en-US'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function storeGet(key, fallback) {
    try { var raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function timeNow() {
    var d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  function art(p, ci, opts) { return window.ShoeArt.render(p, ci || 0, opts || {}); }

  var state = {
    category: 'All', search: '', size: 'all', sort: 'featured',
    cart: [],
    wish: [],
    heroId: 'aero-loop-01',
    heroColor: 0,
    quick: { product: null, color: 0, size: null, qty: 1 },
    chatSize: 9,
    chatOpen: false,
    quiz: null,
    tourIndex: -1,
    lastOrder: null,
    pipMet: storeGet('kinetiq.met', false)
  };

  var savedCart = storeGet('kinetiq.cart', []);
  if (Array.isArray(savedCart)) {
    state.cart = savedCart.filter(function (i) {
      return i && byId[i.id] && Number(i.qty) > 0;
    }).map(function (i) {
      return { id: i.id, size: Number(i.size), color: Number(i.color) || 0, qty: clamp(Number(i.qty), 1, 9) };
    });
  }
  var savedWish = storeGet('kinetiq.wish', []);
  if (Array.isArray(savedWish)) {
    state.wish = savedWish.filter(function (id) { return byId[id]; });
  }

  function saveCart() { storeSet('kinetiq.cart', state.cart); }
  function saveWish() { storeSet('kinetiq.wish', state.wish); }
  function cartCount() { return state.cart.reduce(function (n, i) { return n + i.qty; }, 0); }
  function subtotal() {
    return state.cart.reduce(function (n, i) { return n + byId[i.id].price * i.qty; }, 0);
  }
  function shippingFee() { return subtotal() >= 250 || subtotal() === 0 ? 0 : 12; }

  function isWished(id) { return state.wish.indexOf(id) !== -1; }
  function stockLabel(n) { return n <= 5 ? n + ' left — low' : n + ' left'; }

  /* toast */
  var toastHost = null;
  function toast(opts) {
    toastHost = toastHost || $('#toasts');
    if (!toastHost) { return; }
    var t = document.createElement('div');
    t.className = 'toast' + (opts.type ? ' toast--' + opts.type : '');
    var icon = opts.icon || (opts.type === 'warn' ? 'i-close' : (opts.type === 'pip' ? 'i-spark' : 'i-check'));
    var inner = '';
    if (opts.art) { inner += '<span class="toast__art">' + opts.art + '</span>'; }
    inner += '<span class="toast__icon"><svg class="ic" aria-hidden="true"><use href="#' + icon + '"/></svg></span>';
    inner += '<div><p>' + (opts.title ? '<b>' + esc(opts.title) + '</b>' : '') + (opts.body || '') + '</p></div>';
    t.innerHTML = inner;
    toastHost.appendChild(t);
    window.setTimeout(function () {
      t.classList.add('is-out');
      window.setTimeout(function () { if (t.parentNode) { t.parentNode.removeChild(t); } }, 320);
    }, opts.duration || 3800);
  }

  function bump(el) {
    if (!el) { return; }
    el.classList.remove('is-bump');
    void el.offsetWidth;
    el.classList.add('is-bump');
  }

  /* header + mobile nav */
  var head = $('#siteHead');
  var burger = $('#burger');
  var mobileMenu = $('#mobileMenu');

  function onScroll() {
    if (!head) { return; }
    if (window.scrollY > 18) { head.classList.add('is-scrolled'); }
    else { head.classList.remove('is-scrolled'); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function menuOpen(open) {
    if (!mobileMenu || !burger) { return; }
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('lock', open || anyOverlayOpen());
    if (open) {
      var first = $('a', mobileMenu);
      if (first) { first.focus({ preventScroll: true }); }
    }
  }
  if (burger) {
    burger.addEventListener('click', function () {
      menuOpen(!mobileMenu.classList.contains('is-open'));
    });
  }
  $$('#mobileMenu a').forEach(function (a) {
    a.addEventListener('click', function () { menuOpen(false); });
  });
  function focusSearch() {
    if (window.innerWidth <= 1180) {
      menuOpen(true);
      var m = $('#mobileSearchInput');
      if (m) { window.setTimeout(function () { m.focus(); }, 350); }
    } else {
      var f = $('#headSearchInput');
      if (f) { f.focus(); f.select(); }
    }
  }

  function applySearch(q) {
    state.search = q;
    state.category = 'All';
    var si = $('#shopSearch');
    if (si) { si.value = q; }
    if (window.KINETIQ_APP && window.KINETIQ_APP.renderShop) { window.KINETIQ_APP.renderShop(); }
    if (window.KINETIQ_APP && window.KINETIQ_APP.syncChips) { window.KINETIQ_APP.syncChips(); }
    var shop = $('#shop');
    if (shop) { shop.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    menuOpen(false);
    if (q) { toast({ title: 'Searching the floor', body: 'Showing matches for “' + esc(q) + '”.' }); }
  }

  var headSearch = $('#headSearch');
  if (headSearch) {
    headSearch.addEventListener('submit', function (e) {
      e.preventDefault();
      applySearch(($('#headSearchInput') || {}).value || '');
    });
  }
  var mobileSearch = $('#mobileSearch');
  if (mobileSearch) {
    mobileSearch.addEventListener('submit', function (e) {
      e.preventDefault();
      applySearch(($('#mobileSearchInput') || {}).value || '');
    });
  }
  $$('[data-search-toggle]').forEach(function (b) {
    b.addEventListener('click', focusSearch);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1180) { menuOpen(false); }
  });

  /* overlay bookkeeping (drawers get their own module, but body lock needs a single owner) */
  function anyOverlayOpen() {
    return !!($('.drawer.is-open')) || !!($('.modal[open]'));
  }
  function syncLock() {
    var needs = anyOverlayOpen() || (mobileMenu && mobileMenu.classList.contains('is-open'));
    document.body.classList.toggle('lock', needs);
  }

  /* hero tilt + spotlight */
  var stage = $('#stage');
  var tilt = $('#heroTilt');
  var spot = $('#heroSpot');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && tilt && !reduceMotion) {
    var rafTilt = null;
    stage.addEventListener('pointermove', function (e) {
      if (window.innerWidth < 900 || e.pointerType === 'touch') { return; }
      if (rafTilt) { return; }
      rafTilt = window.requestAnimationFrame(function () {
        rafTilt = null;
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.transform = 'rotateY(' + (x * 15).toFixed(2) + 'deg) rotateX(' + (-y * 13).toFixed(2) + 'deg) translateZ(10px)';
        if (spot) {
          spot.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 100).toFixed(1) + '%');
          spot.style.setProperty('--my', ((e.clientY / window.innerHeight) * 100).toFixed(1) + '%');
        }
      });
    });
    stage.addEventListener('pointerleave', function () {
      tilt.style.transform = '';
    });
  }

  /* reveal + counters + bars */
  var revealObserver = null;
  var counted = false;
  function animateCounter(node) {
    var target = Number(node.getAttribute('data-count')) || 0;
    var suffix = node.getAttribute('data-suffix') || '';
    var fmt = node.getAttribute('data-format');
    var start = null;
    var dur = 1500;
    function frame(ts) {
      if (!start) { start = ts; }
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = Math.round(target * eased);
      node.textContent = (fmt === 'comma' ? val.toLocaleString('en-US') : val) + suffix;
      if (p < 1) { window.requestAnimationFrame(frame); }
    }
    window.requestAnimationFrame(frame);
  }
  function initReveals() {
    var reveals = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      reveals.forEach(function (el) { el.classList.add('in'); });
      $$('[data-count]').forEach(function (n) {
        n.textContent = (n.getAttribute('data-format') === 'comma' ? Number(n.getAttribute('data-count')).toLocaleString('en-US') : n.getAttribute('data-count')) + (n.getAttribute('data-suffix') || '');
      });
      $$('.bar i').forEach(function (b) { b.style.width = b.style.getPropertyValue('--fill') || '88%'; });
      $$('.lab-card').forEach(function (c) { c.classList.add('is-in'); });
      return;
    }
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    $$('[data-count]').forEach(function (n) { counterObserver.observe(n); });

    var labObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('is-in');
        $$('.bar i', entry.target).forEach(function (i) {
          i.style.width = i.style.getPropertyValue('--fill') || '80%';
        });
        labObserver.unobserve(entry.target);
      });
    }, { threshold: 0.25 });
    $$('.lab-card').forEach(function (c) { labObserver.observe(c); });
  }
  initReveals();

  /* ambient dust */
  (function dust() {
    var canvas = $('#dust');
    if (!canvas || reduceMotion) { return; }
    var ctx = canvas.getContext('2d');
    if (!ctx) { return; }
    var parts = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(46, Math.round(w / 30));
      parts = [];
      for (var i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() * 1.4 + 0.3,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(Math.random() * 0.22 + 0.04),
          a: Math.random() * 0.35 + 0.08,
          lime: Math.random() > 0.7
        });
      }
    }
    var last = 0;
    function frame(ts) {
      if (!last) { last = ts; }
      if (ts - last < 33) { window.requestAnimationFrame(frame); return; }
      last = ts;
      ctx.clearRect(0, 0, w, h);
      parts.forEach(function (p) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) { p.x = w + 10; }
        if (p.x > w + 10) { p.x = -10; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lime ? 'rgba(217,255,67,' + p.a + ')' : 'rgba(243,239,226,' + (p.a * 0.55) + ')';
        ctx.fill();
      });
      window.requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.requestAnimationFrame(frame); }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { last = 0; }
    });
  })();

  /* shared helpers exposed for later parts */
  window.KINETIQ_APP = {
    state: state,
    $: $, $$: $$, esc: esc, money: money, art: art, toast: toast, bump: bump,
    byId: byId, cartCount: cartCount, subtotal: subtotal, shippingFee: shippingFee,
    saveCart: saveCart, saveWish: saveWish, isWished: isWished, stockLabel: stockLabel,
    syncLock: syncLock, focusSearch: focusSearch, menuOpen: menuOpen,
    artRender: window.ShoeArt.render
  };
})();
/* ===== KINETIQ app — part 2: shop, quick view, bag, wishlist ===== */
(function () {
  'use strict';
  var K = window.KINETIQ_APP;
  var state = K.state;
  var $ = K.$, $$ = K.$$, esc = K.esc, money = K.money, art = K.art, toast = K.toast, bump = K.bump;
  var P = window.KINETIQ.products;
  var grid = $('#productGrid');
  var scrim = $('#scrim');
  var openDrawerId = null;

  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#' + name + '"/></svg>';
  }
  function pTag(p) { return p.tagline || p.tag || p.desc || p.description || ''; }
  function pDesc(p) { return p.description || p.desc || p.tagline || ''; }

  /* ---------- filtering ---------- */
  function searchBlob(p) {
    var bits = [p.name, p.category, pTag(p), p.tech || '', p.fit || '', (p.colors || []).map(function (c) { return c.name; }).join(' '), (p.specs || []).join(' ')];
    return bits.join(' ').toLowerCase();
  }
  function matches(p) {
    if (state.category !== 'All' && p.category !== state.category) { return false; }
    if (state.size !== 'all' && (p.sizes || []).indexOf(Number(state.size)) === -1) { return false; }
    if (state.size !== 'all' && (p.soldOut || []).indexOf(Number(state.size)) !== -1) { return false; }
    if (state.search && searchBlob(p).indexOf(state.search.toLowerCase()) === -1) { return false; }
    return true;
  }
  function sorted(list) {
    var out = list.slice();
    if (state.sort === 'price-asc') { out.sort(function (a, b) { return a.price - b.price; }); }
    else if (state.sort === 'price-desc') { out.sort(function (a, b) { return b.price - a.price; }); }
    else if (state.sort === 'rating') { out.sort(function (a, b) { return b.rating - a.rating; }); }
    else if (state.sort === 'newest') { out.reverse(); }
    return out;
  }

  function cardSwatches(p) {
    var h = '<div class="swatches" aria-hidden="true">';
    (p.colors || []).forEach(function (c, i) {
      h += '<button class="swatch swatch--xs' + (i === 0 ? ' is-active' : '') + '" type="button" data-card-color="' + i + '" data-id="' + p.id + '" style="--sw:' + c.main + '" tabindex="-1" aria-label="' + esc(c.name) + '"><span class="swatch__in"></span></button>';
    });
    return h + '</div>';
  }
  function cardHTML(p) {
    var stock = Number(p.stock) || 0;
    var low = stock <= 5;
    var pct = Math.max(6, Math.min(100, (stock / 30) * 100));
    var badge = p.badge ? '<span class="badge badge--' + esc(p.badge) + '">' + esc(p.badge) + '</span>' : '';
    return '<article class="card" data-id="' + p.id + '">' +
      '<div class="card__visual">' + badge +
        '<button class="heart" type="button" data-wish="' + p.id + '" aria-label="Save ' + esc(p.name) + ' to wishlist" aria-pressed="false">' + icon('i-heart') + '</button>' +
        '<div class="card__art">' + art(p, 0) + '</div>' +
        '<div class="card__actions"><button type="button" data-qv="' + p.id + '">Quick view</button><button type="button" data-qv="' + p.id + '">' + icon('i-plus') + ' Add</button></div>' +
        '<span class="stockchip">' + esc(K.stockLabel(stock)) + '</span>' +
      '</div>' +
      '<div class="card__info">' +
        '<div class="card__top"><span class="card__cat">' + esc(p.category) + '</span><span class="rating">' + icon('i-star') + esc(p.rating) + '</span></div>' +
        '<h3><button class="card__name" type="button" data-qv="' + p.id + '">' + esc(p.name) + '</button></h3>' +
        '<p class="card__tag">' + esc(pTag(p)) + '</p>' +
        '<div class="card__bottom"><span class="price">' + money(p.price) + '</span>' + cardSwatches(p) + '</div>' +
        '<div class="stockline' + (low ? ' is-low' : '') + '"><span class="bar"><i style="width:' + pct + '%"></i></span><span>' + esc(K.stockLabel(stock)) + '</span></div>' +
      '</div>' +
    '</article>';
  }

  function renderShop() {
    if (!grid) { return; }
    syncChips();
    var list = sorted(P.filter(matches));
    grid.innerHTML = list.map(cardHTML).join('');
    var rc = $('#resultCount');
    if (rc) {
      rc.textContent = list.length + (list.length === 1 ? ' pair' : ' pairs') + ' on the floor' +
        (state.category !== 'All' ? ' · ' + state.category : '') + (state.search ? ' · “' + state.search + '”' : '');
    }
    var empty = $('#emptyState');
    if (empty) { empty.hidden = list.length !== 0; }
    syncWishButtons();
  }

  function syncWishButtons() {
    $$('[data-wish]').forEach(function (b) {
      var on = K.isWished(b.getAttribute('data-wish'));
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function syncChips() {
    $$('#categoryChips .chip-btn').forEach(function (b) {
      var on = b.getAttribute('data-cat') === state.category;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function applyCategory(cat) {
    state.category = cat || 'All';
    syncChips();
    var si = $('#shopSearch');
    if (si && state.search) { state.search = si.value; }
    renderShop();
    var shop = $('#shop');
    if (shop) { shop.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }

  function resetFilters() {
    state.category = 'All'; state.search = ''; state.size = 'all'; state.sort = 'featured';
    var si = $('#shopSearch'); if (si) { si.value = ''; }
    var zf = $('#sizeFilter'); if (zf) { zf.value = 'all'; }
    var so = $('#sortSelect'); if (so) { so.value = 'featured'; }
    syncChips();
    renderShop();
  }

  if (grid) {
    grid.addEventListener('click', function (e) {
      var t = e.target;
      var qv = t.closest && t.closest('[data-qv]');
      if (qv) { openQuick(qv.getAttribute('data-qv')); return; }
      var w = t.closest && t.closest('[data-wish]');
      if (w) { toggleWish(w.getAttribute('data-wish')); return; }
      var sw = t.closest && t.closest('[data-card-color]');
      if (sw) {
        var card = sw.closest('.card');
        var id = sw.getAttribute('data-id');
        var idx = Number(sw.getAttribute('data-card-color'));
        if (card && K.byId[id]) {
          var artBox = card.querySelector('.card__art');
          if (artBox) { artBox.innerHTML = art(K.byId[id], idx); }
          $$('[data-card-color]', card).forEach(function (x) { x.classList.toggle('is-active', x === sw); });
        }
        return;
      }
    });
  }
  var chips = $('#categoryChips');
  if (chips) {
    chips.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-cat]');
      if (b) { state.category = b.getAttribute('data-cat'); syncChips(); renderShop(); }
    });
  }
  var shopSearch = $('#shopSearch');
  if (shopSearch) {
    shopSearch.addEventListener('input', function () { state.search = shopSearch.value; renderShop(); });
    shopSearch.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); renderShop(); }
    });
  }
  var sizeFilter = $('#sizeFilter');
  if (sizeFilter) { sizeFilter.addEventListener('change', function () { state.size = sizeFilter.value; renderShop(); }); }
  var sortSelect = $('#sortSelect');
  if (sortSelect) { sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; renderShop(); }); }
  var clearBtn = $('#clearFilters');
  if (clearBtn) { clearBtn.addEventListener('click', resetFilters); }
  var emptyReset = $('#emptyReset');
  if (emptyReset) { emptyReset.addEventListener('click', resetFilters); }
  $$('[data-drop-filter]').forEach(function (b) {
    b.addEventListener('click', function () { applyCategory(b.getAttribute('data-drop-filter')); });
  });
  $$('[data-footer-cat]').forEach(function (b) {
    b.addEventListener('click', function () { applyCategory(b.getAttribute('data-footer-cat')); });
  });

  /* ---------- drawers ---------- */
  function showScrim(on) {
    if (!scrim) { return; }
    if (on) {
      scrim.hidden = false;
      window.requestAnimationFrame(function () { scrim.classList.add('is-open'); });
    } else {
      scrim.classList.remove('is-open');
      window.setTimeout(function () { if (!scrim.classList.contains('is-open')) { scrim.hidden = true; } }, 360);
    }
  }
  function openDrawer(id) {
    closeDrawers(true);
    var d = document.getElementById(id);
    if (!d) { return; }
    if (id === 'cartDrawer') { renderCart(); }
    if (id === 'wishDrawer') { renderWish(); }
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    openDrawerId = id;
    showScrim(true);
    K.syncLock();
    var close = d.querySelector('[data-close-drawer]');
    if (close) { window.setTimeout(function () { close.focus({ preventScroll: true }); }, 60); }
  }
  function closeDrawers(immediate) {
    var any = false;
    $$('.drawer.is-open').forEach(function (d) {
      d.classList.remove('is-open');
      d.setAttribute('aria-hidden', 'true');
      any = true;
    });
    openDrawerId = null;
    if (any || immediate) { showScrim(false); }
    K.syncLock();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', function () { openDrawer('cartDrawer'); }); });
  $$('[data-open-wishlist]').forEach(function (b) { b.addEventListener('click', function () { openDrawer('wishDrawer'); }); });
  $$('[data-close-drawer]').forEach(function (b) { b.addEventListener('click', function () { closeDrawers(); }); });
  if (scrim) { scrim.addEventListener('click', function () { closeDrawers(); }); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openDrawerId) { closeDrawers(); }
  });

  /* ---------- bag ---------- */
  function addToCart(id, size, color, qty) {
    var p = K.byId[id];
    if (!p) { return false; }
    if (!size) { return false; }
    if ((p.soldOut || []).indexOf(Number(size)) !== -1) {
      toast({ type: 'warn', title: 'That size is gone', body: 'The floor moves fast. Try another size — or ask Pip to hunt one down.' });
      return false;
    }
    var q = Math.max(1, Math.min(9, Number(qty) || 1));
    var found = null;
    state.cart.forEach(function (i) { if (i.id === id && i.size === Number(size) && i.color === Number(color)) { found = i; } });
    if (found) { found.qty = Math.min(9, found.qty + q); }
    else { state.cart.push({ id: id, size: Number(size), color: Number(color) || 0, qty: q }); }
    K.saveCart();
    renderCart();
    bump($('#cartCount'));
    bump($('#cartDrawerCount'));
    var total = K.cartCount();
    toast({
      type: 'cart',
      art: art(p, Number(color) || 0, { decorative: true }),
      title: 'In the bag',
      body: esc(p.name) + ' · US ' + size + ' × ' + q + ' <span style="opacity:.6">(' + total + ' in bag)</span>'
    });
    return true;
  }
  function setQty(index, qty) {
    var item = state.cart[index];
    if (!item) { return; }
    item.qty = Math.max(0, Math.min(9, qty));
    if (item.qty === 0) { state.cart.splice(index, 1); }
    K.saveCart();
    renderCart();
  }
  function cartEmptyHTML() {
    return '<div class="cart-empty"><div class="empty__orb" aria-hidden="true">◌</div><h3>Nothing in orbit yet.</h3><p>Your bag is a vacuum. Pip can suggest a pair in about nine seconds.</p><button class="btn btn--acid" type="button" data-empty-pip>Ask Pip to choose</button></div>';
  }
  function renderCart() {
    var body = $('#cartBody');
    var count = K.cartCount();
    var sub = K.subtotal();
    var cc = $('#cartCount'); if (cc) { cc.textContent = count; cc.hidden = count === 0 ? false : false; }
    var cdc = $('#cartDrawerCount'); if (cdc) { cdc.textContent = count; }
    var cs = $('#cartSubtotal'); if (cs) { cs.textContent = money(sub); }
    var btn = $('#checkoutBtn'); if (btn) { btn.disabled = state.cart.length === 0; }
    var pct = Math.min(100, Math.round((sub / 250) * 100));
    var fill = $('#shipFill'); if (fill) { fill.style.width = pct + '%'; }
    var sp = $('#shipPct'); if (sp) { sp.textContent = pct + '%'; }
    var sl = $('#shipLabel');
    var ship = $('.ship');
    if (sl) {
      sl.textContent = sub >= 250 ? 'Free orbital shipping unlocked' : money(Math.max(0, 250 - sub)) + ' away from free orbital shipping';
    }
    if (ship) { ship.classList.toggle('is-unlocked', sub >= 250); }
    if (!body) { return; }
    if (!state.cart.length) { body.innerHTML = cartEmptyHTML(); wireEmptyPip(body); return; }
    body.innerHTML = state.cart.map(function (item, i) {
      var p = K.byId[item.id];
      var c = p.colors[item.color] || p.colors[0];
      return '<div class="cart-item">' +
        '<div class="cart-item__art">' + art(p, item.color, { decorative: true }) + '</div>' +
        '<div class="cart-item__body">' +
          '<div class="cart-item__top"><h3>' + esc(p.name) + '</h3><button type="button" data-rm="' + i + '" aria-label="Remove ' + esc(p.name) + '">×</button></div>' +
          '<p class="cart-item__meta">US ' + item.size + ' · ' + esc(c.name) + '</p>' +
          '<div class="cart-item__foot">' +
            '<div class="stepper stepper--sm"><button type="button" data-qty="-1" data-i="' + i + '" aria-label="Decrease quantity">' + icon('i-minus') + '</button><span>' + item.qty + '</span><button type="button" data-qty="1" data-i="' + i + '" aria-label="Increase quantity">' + icon('i-plus') + '</button></div>' +
            '<strong>' + money(p.price * item.qty) + '</strong>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }
  function wireEmptyPip(scope) {
    var b = scope.querySelector('[data-empty-pip]');
    if (b) { b.addEventListener('click', function () { closeDrawers(); K.openPip(); }); }
  }
  var cartBody = $('#cartBody');
  if (cartBody) {
    cartBody.addEventListener('click', function (e) {
      var rm = e.target.closest && e.target.closest('[data-rm]');
      if (rm) { setQty(Number(rm.getAttribute('data-rm')), 0); toast({ title: 'Removed', body: 'The bag is lighter. The regret is optional.' }); return; }
      var st = e.target.closest && e.target.closest('[data-qty]');
      if (st) {
        var idx = Number(st.getAttribute('data-i'));
        var item = state.cart[idx];
        if (item) { setQty(idx, item.qty + Number(st.getAttribute('data-qty'))); }
        return;
      }
      wireEmptyPipClick(e);
    });
  }
  function wireEmptyPipClick(e) {
    var b = e.target.closest && e.target.closest('[data-empty-pip]');
    if (b) { closeDrawers(); K.openPip(); }
  }
  var checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      if (!state.cart.length) { return; }
      closeDrawers();
      K.openCheckout();
    });
  }

  /* ---------- wishlist ---------- */
  function toggleWish(id) {
    var p = K.byId[id];
    if (!p) { return; }
    var at = state.wish.indexOf(id);
    if (at === -1) {
      state.wish.push(id);
      toast({ title: 'Saved to wishlist', body: esc(p.name) + ' is waiting in your orbit.' });
    } else {
      state.wish.splice(at, 1);
      toast({ title: 'Removed from wishlist', body: esc(p.name) + ' has left the orbit.' });
    }
    K.saveWish();
    syncWishCounts();
    syncWishButtons();
    renderWish();
    var qw = $('#qvWish');
    if (qw && state.quick.product && state.quick.product.id === id) {
      qw.classList.toggle('is-on', K.isWished(id));
      qw.setAttribute('aria-pressed', K.isWished(id) ? 'true' : 'false');
    }
  }
  function syncWishCounts() {
    var n = state.wish.length;
    var w1 = $('#wishCount'); if (w1) { w1.textContent = n; }
    var w2 = $('#wishDrawerCount'); if (w2) { w2.textContent = n; }
    bump($('#wishCount'));
  }
  function renderWish() {
    var body = $('#wishBody');
    if (!body) { return; }
    if (!state.wish.length) {
      body.innerHTML = '<div class="cart-empty"><div class="empty__orb" aria-hidden="true">✧</div><h3>No saved pairs.</h3><p>Tap a heart on any shoe to keep it here for later willpower failures.</p><button class="btn btn--quiet" type="button" data-close-drawer-soft>Back to the floor</button></div>';
      var soft = body.querySelector('[data-close-drawer-soft]');
      if (soft) { soft.addEventListener('click', function () { closeDrawers(); }); }
      return;
    }
    body.innerHTML = state.wish.map(function (id) {
      var p = K.byId[id];
      return '<div class="wish-item" data-id="' + id + '">' +
        '<div class="wish-item__art">' + art(p, 0, { decorative: true }) + '</div>' +
        '<div><h3>' + esc(p.name) + '</h3><p>' + esc(p.category) + '</p><span class="price">' + money(p.price) + '</span><br><button type="button" class="add-mini" data-wish-add="' + id + '">Choose size →</button></div>' +
        '<button type="button" class="wish-item__rm" data-wish-rm="' + id + '" aria-label="Remove ' + esc(p.name) + '">' + icon('i-close') + '</button>' +
      '</div>';
    }).join('');
  }
  var wishBody = $('#wishBody');
  if (wishBody) {
    wishBody.addEventListener('click', function (e) {
      var rm = e.target.closest && e.target.closest('[data-wish-rm]');
      if (rm) { toggleWish(rm.getAttribute('data-wish-rm')); return; }
      var add = e.target.closest && e.target.closest('[data-wish-add]');
      if (add) { closeDrawers(); openQuick(add.getAttribute('data-wish-add')); return; }
      var soft = e.target.closest && e.target.closest('[data-close-drawer-soft]');
      if (soft) { closeDrawers(); }
    });
  }

  /* ---------- quick view ---------- */
  var qv = $('#quickView');
  function openQuick(id, colorIndex) {
    var p = K.byId[id];
    if (!p || !qv) { return; }
    var ci = colorIndex == null ? 0 : colorIndex;
    if (ci < 0 || ci >= p.colors.length) { ci = 0; }
    state.quick = { product: p, color: ci, size: null, qty: 1 };
    var set = function (sel, val) { var el = $(sel); if (el) { el.textContent = val; } };
    set('#qvCat', p.category + ' · ' + (p.tech || 'SoleOS'));
    var qr = $('#qvRating');
    if (qr) { qr.innerHTML = icon('i-star') + esc(p.rating) + ' <span style="opacity:.55">(' + (p.reviews || 0) + ')</span>'; }
    set('#qvName', p.name);
    set('#qvTag', pTag(p));
    set('#qvPrice', money(p.price));
    set('#qvDesc', pDesc(p));
    set('#qvQty', '1');
    var qap = $('#qvAddPrice'); if (qap) { qap.textContent = money(p.price); }
    var qs = $('#qvStock');
    if (qs) {
      qs.textContent = K.stockLabel(p.stock);
      qs.classList.toggle('is-low', Number(p.stock) <= 5);
    }
    var qt = $('#qvTech'); if (qt) { qt.textContent = p.tech || 'SoleOS 4.1'; }
    var err = $('#qvSizeError');
    if (err) { err.textContent = ''; err.classList.remove('is-shown'); }
    var fit = $('#qvFit');
    if (fit) { fit.textContent = p.fit || 'AI-Fit recommends your usual size. Wide feet: go half a size up.'; }
    var qa = $('#qvArt'); if (qa) { qa.innerHTML = art(p, ci); }
    var swatchHost = $('#qvColors');
    if (swatchHost) {
      swatchHost.innerHTML = p.colors.map(function (c, i) {
        return '<button class="swatch' + (i === ci ? ' is-active' : '') + '" type="button" data-qv-color="' + i + '" style="--sw:' + c.main + '" aria-label="' + esc(c.name) + '" aria-pressed="' + (i === ci ? 'true' : 'false') + '"><span class="swatch__in"></span></button>';
      }).join('');
      var cnm = $('#qvColorName'); if (cnm) { cnm.textContent = p.colors[ci].name; }
    }
    var sizeHost = $('#qvSizes');
    if (sizeHost) {
      sizeHost.innerHTML = (p.sizes || []).map(function (s) {
        var dead = (p.soldOut || []).indexOf(s) !== -1;
        return '<button class="size-btn' + (dead ? ' is-dead' : '') + '" type="button" data-size="' + s + '"' + (dead ? ' disabled aria-disabled="true"' : '') + '>US ' + s + '</button>';
      }).join('');
    }
    var qw = $('#qvWish');
    if (qw) {
      qw.classList.toggle('is-on', K.isWished(p.id));
      qw.setAttribute('aria-pressed', K.isWished(p.id) ? 'true' : 'false');
      qw.setAttribute('aria-label', K.isWished(p.id) ? 'Remove from wishlist' : 'Save to wishlist');
    }
    var specs = $('#qvSpecs');
    if (specs) {
      var lines = (p.specs || []).slice();
      if (p.fit) { lines.push('Fit: ' + p.fit); }
      specs.innerHTML = lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
    }
    if (!qv.open) { qv.showModal(); }
    K.syncLock();
  }
  if (qv) {
    qv.addEventListener('click', function (e) {
      if (e.target === qv) { qv.close(); }
      var closeBtn = e.target.closest && e.target.closest('[data-close-dialog]');
      if (closeBtn) { var d = closeBtn.closest('dialog'); if (d) { d.close(); } }
      var c = e.target.closest && e.target.closest('[data-qv-color]');
      if (c) {
        var idx = Number(c.getAttribute('data-qv-color'));
        state.quick.color = idx;
        if (state.quick.product) {
          var qa2 = $('#qvArt'); if (qa2) { qa2.innerHTML = art(state.quick.product, idx); }
          var nm = $('#qvColorName'); if (nm) { nm.textContent = state.quick.product.colors[idx].name; }
          $$('[data-qv-color]', qv).forEach(function (x) {
            x.classList.toggle('is-active', x === c);
            x.setAttribute('aria-pressed', x === c ? 'true' : 'false');
          });
        }
      }
      var s = e.target.closest && e.target.closest('[data-size]');
      if (s && !s.disabled) {
        state.quick.size = Number(s.getAttribute('data-size'));
        $$('[data-size]', qv).forEach(function (x) { x.classList.toggle('is-active', x === s); });
        var er = $('#qvSizeError'); if (er) { er.textContent = ''; er.classList.remove('is-shown'); }
      }
      var q = e.target.closest && e.target.closest('[data-qv-qty]');
      if (q) {
        state.quick.qty = Math.max(1, Math.min(9, state.quick.qty + Number(q.getAttribute('data-qv-qty'))));
        var qq = $('#qvQty'); if (qq) { qq.textContent = state.quick.qty; }
        var ap = $('#qvAddPrice');
        if (ap && state.quick.product) { ap.textContent = money(state.quick.product.price * state.quick.qty); }
      }
      var add = e.target.closest && e.target.closest('#qvAdd');
      if (add) { quickAdd(); }
      var w = e.target.closest && e.target.closest('#qvWish');
      if (w && state.quick.product) {
        toggleWish(state.quick.product.id);
        w.classList.toggle('is-on', K.isWished(state.quick.product.id));
        w.setAttribute('aria-pressed', K.isWished(state.quick.product.id) ? 'true' : 'false');
      }
    });
    qv.addEventListener('close', function () { K.syncLock(); });
  }
  function quickAdd() {
    var p = state.quick.product;
    if (!p) { return; }
    if (!state.quick.size) {
      var err = $('#qvSizeError');
      if (err) {
        err.textContent = 'Pick a size first — the shoe cannot guess, and neither can I.';
        err.classList.add('is-shown');
      }
      var host = $('#qvSizes');
      if (host) { host.classList.remove('is-shake'); void host.offsetWidth; host.classList.add('is-shake'); }
      var fit = $('#qvFit');
      if (fit) { fit.textContent = 'AI-Fit suggests US ' + (state.chatSize || 9) + ' for most feet. Wide? +1.'; }
      return;
    }
    if (addToCart(p.id, state.quick.size, state.quick.color, state.quick.qty)) {
      if (qv.open) { qv.close(); }
      window.setTimeout(function () { openDrawer('cartDrawer'); }, 120);
    }
  }

  /* ---------- generic dialog close ---------- */
  $$('[data-close-dialog]').forEach(function (b) {
    b.addEventListener('click', function () {
      var d = b.closest('dialog');
      if (d) { d.close(); }
    });
  });
  $$('dialog.modal').forEach(function (d) {
    d.addEventListener('click', function (e) { if (e.target === d) { d.close(); } });
    d.addEventListener('close', function () { K.syncLock(); });
  });

  /* ---------- expose ---------- */
  K.renderShop = renderShop;
  K.openQuick = openQuick;
  K.addToCart = addToCart;
  K.openDrawer = openDrawer;
  K.closeDrawers = closeDrawers;
  K.renderCart = renderCart;
  K.toggleWish = toggleWish;
  K.renderWish = renderWish;
  K.applyCategory = applyCategory;
  K.resetFilters = resetFilters;
  K.syncChips = syncChips;

  renderShop();
  renderCart();
  syncWishCounts();
  renderWish();
  if (window.innerWidth > 760) {
    var f = P.filter(function (p) { return p.badge === 'HOT' || p.badge === 'NEW'; })[0];
    if (f) { /* no-op, hero handled in part 3 */ }
  }
})();
/* ===== KINETIQ app — part 3: hero, drops, checkout, info, signals ===== */
(function () {
  'use strict';
  var K = window.KINETIQ_APP;
  var state = K.state;
  var $ = K.$, $$ = K.$$, esc = K.esc, money = K.money, art = K.art, toast = K.toast;
  var P = window.KINETIQ.products;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function icon(name) { return '<svg class="ic" aria-hidden="true"><use href="#' + name + '"/></svg>'; }

  /* ---------------- hero ---------------- */
  var heroCycle = ['aero-loop-01', 'halo-drift', 'chroma-88', 'luna-tread'].filter(function (id) { return !!K.byId[id]; });
  var heroLastManual = 0;

  function setHero(id, colorIndex) {
    var p = K.byId[id] || P[0];
    if (!p) { return; }
    var ci = Number(colorIndex) || 0;
    if (ci < 0 || ci >= p.colors.length) { ci = 0; }
    state.heroId = p.id;
    state.heroColor = ci;
    var host = $('#heroShoe');
    if (host) { host.innerHTML = art(p, ci); }
    var nm = $('#heroNameBtn'); if (nm) { nm.textContent = p.name; }
    var pr = $('#heroPrice'); if (pr) { pr.textContent = money(p.price); }
    var idx = heroCycle.indexOf(p.id);
    var ix = $('#heroIndex');
    if (ix) { ix.textContent = ('0' + (idx === -1 ? 1 : idx + 1)).slice(-2); }
    var ch = $('#heroColors');
    if (ch) {
      ch.innerHTML = p.colors.map(function (c, i) {
        return '<button class="swatch' + (i === ci ? ' is-active' : '') + '" type="button" data-hero-color="' + i + '" style="--sw:' + c.main + '" aria-label="' + esc(c.name) + '" aria-pressed="' + (i === ci ? 'true' : 'false') + '"><span class="swatch__in"></span></button>';
      }).join('');
    }
    var qb = $('#heroQuick');
    if (qb) { qb.setAttribute('data-hero-quick', p.id); }
  }
  var heroColors = $('#heroColors');
  if (heroColors) {
    heroColors.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-hero-color]');
      if (!b) { return; }
      heroLastManual = Date.now();
      var p = K.byId[state.heroId];
      if (p) { setHero(p.id, Number(b.getAttribute('data-hero-color'))); }
    });
  }
  function heroOpen() {
    var p = K.byId[state.heroId];
    if (p) { K.openQuick(p.id, state.heroColor); }
  }
  ['#heroNameBtn', '#heroQuick'].forEach(function (sel) {
    var el = $(sel);
    if (el) { el.addEventListener('click', heroOpen); }
  });
  if (heroCycle.length) { setHero(state.heroId, 0); }
  if (!reduce) {
    window.setInterval(function () {
      if (document.hidden || (K.state.chatOpen && false)) { return; }
      if (Date.now() - heroLastManual < 20000) { return; }
      var at = heroCycle.indexOf(state.heroId);
      var next = heroCycle[(at + 1 + heroCycle.length) % heroCycle.length];
      if (next) { setHero(next, 0); }
    }, 12000);
  }

  /* ---------------- drops ---------------- */
  var slot = $('#dropArt');
  var halo = K.byId['halo-drift'] || P[0];
  if (slot && halo) { slot.innerHTML = art(halo, 0); }
  $$('[data-drop-art]').forEach(function (el) {
    var p = K.byId[el.getAttribute('data-drop-art')];
    if (p) { el.innerHTML = art(p, Number(el.getAttribute('data-color')) || 0); }
  });

  var END_KEY = 'kinetiq.dropEnd';
  var endTime = 0;
  try { endTime = Number(localStorage.getItem(END_KEY)) || 0; } catch (e) { endTime = 0; }
  if (!endTime || isNaN(endTime) || endTime < Date.now() + 60000) {
    endTime = Date.now() + ((2 * 24 + 14) * 3600 + 22 * 60 + 14) * 1000;
    try { localStorage.setItem(END_KEY, String(endTime)); } catch (e) {}
  }
  function cdSet(id, val) { var el = document.getElementById(id); if (el) { el.textContent = ('0' + val).slice(-2); } }
  function tickDrop() {
    var left = endTime - Date.now();
    if (left <= 0) {
      endTime = Date.now() + 72 * 3600 * 1000;
      try { localStorage.setItem(END_KEY, String(endTime)); } catch (e) {}
      var st = $('#dropStatus');
      if (st) { st.textContent = 'Run extended. The floor refuses to close.'; }
      toast({ type: 'pip', title: 'Drop extended', body: 'Solstice Hour has been given 72 more hours. Fabrication is behind. The moon is not.' });
    }
    if (left < 0) { left = 0; }
    var d = Math.floor(left / 86400000);
    var h = Math.floor(left / 3600000) % 24;
    var m = Math.floor(left / 60000) % 60;
    var s = Math.floor(left / 1000) % 60;
    cdSet('cdDays', d); cdSet('cdHours', h); cdSet('cdMins', m); cdSet('cdSecs', s);
    var status = $('#dropStatus');
    if (status) {
      if (left < 3600000) { status.textContent = 'Final hour. The counter is holding its breath.'; }
      else if (left < 86400000) { status.textContent = 'Under a day left. Pip is stress-eating pixels.'; }
      else { status.textContent = 'Closes when the counter hits zero.'; }
    }
  }
  tickDrop();
  window.setInterval(tickDrop, 1000);
  var remind = $('#remindBtn');
  if (remind) {
    remind.addEventListener('click', function () {
      remind.textContent = 'You are on the list ✓';
      remind.disabled = true;
      toast({ title: 'Reminder set', body: 'We will ping you one hour before the counter dies. No promises about your willpower.' });
      if (window.KINETIQ_PIP) { window.KINETIQ_PIP('Remind me about the Solstice drop'); }
    });
  }

  /* ---------------- live floor ---------------- */
  var events = window.KINETIQ.liveEvents || [];
  var liveIndex = 0;
  var liveCount = 2318;
  function liveLineHTML(ev) {
    if (typeof ev === 'string') { return esc(ev); }
    ev = ev || {};
    var who = ev.person || ev.name || ev.who || ev.user || 'Someone';
    var city = ev.city || 'somewhere';
    var action = ev.action || 'secured';
    var product = ev.product || ev.item || ev.pair || (ev.productId && K.byId[ev.productId] ? K.byId[ev.productId].name : 'a pair');
    return '<strong>' + esc(who) + '</strong> in ' + esc(city) + ' <span>' + esc(action) + '</span> <em>' + esc(product) + '</em>';
  }
  function liveTick() {
    var line = $('#liveLine');
    if (!line || !events.length) { return; }
    line.classList.add('swap');
    var bar = $('#liveBar');
    window.setTimeout(function () {
      liveIndex = (liveIndex + 1) % events.length;
      line.innerHTML = liveLineHTML(events[liveIndex]);
      line.classList.remove('swap');
      if (bar) { bar.style.width = (38 + Math.round(Math.random() * 55)) + '%'; }
      var lc = $('#liveCount');
      liveCount += Math.round(Math.random() * 2);
      if (lc) { lc.textContent = liveCount.toLocaleString('en-US'); }
      var ago = $('#liveAgo');
      var evNow = events[liveIndex] || {};
      if (ago) { ago.textContent = evNow.ago || ['just now', 'moments ago', 'seconds ago'][Math.floor(Math.random() * 3)]; }
    }, 320);
  }
  if (events.length) { liveTick(); window.setInterval(liveTick, 5600); }

  /* ---------------- checkout ---------------- */
  var checkout = $('#checkout');
  var coForm = $('#checkoutForm');
  var coStage = $('#checkoutStage');
  var coDone = $('#checkoutDone');
  var coItems = $('#checkoutItems');
  var lastSnapshot = null;

  function coErr(id, msg) {
    var field = document.getElementById(id);
    var small = $('[data-error-for="' + id + '"]');
    var wrap = field ? field.closest('.co-field') : null;
    if (wrap) { wrap.classList.toggle('has-error', !!msg); }
    if (small) { small.textContent = msg || ''; }
    if (field) { field.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
    return !msg;
  }
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  function fillCheckout() {
    var sub = K.subtotal();
    var ship = K.shippingFee();
    if (coItems) {
      coItems.innerHTML = state.cart.map(function (i) {
        var p = K.byId[i.id];
        return '<div class="order-sum__item"><div class="mini-art">' + art(p, i.color, { decorative: true }) + '</div><p>' + esc(p.name) + '<small>US ' + i.size + ' · ×' + i.qty + '</small></p><b>' + money(p.price * i.qty) + '</b></div>';
      }).join('') || '<p style="font-size:10px;color:#8f9784">Your bag is empty. This is a philosophical checkout.</p>';
    }
    var s1 = $('#checkoutSub'); if (s1) { s1.textContent = money(sub); }
    var s2 = $('#checkoutShip'); if (s2) { s2.textContent = ship === 0 ? 'Free' : money(ship); }
    var s3 = $('#checkoutGrand'); if (s3) { s3.textContent = money(sub + ship); }
    var s4 = $('#checkoutTotal'); if (s4) { s4.textContent = money(sub + ship); }
    var pb = $('#placeOrderBtn');
    if (pb && !pb.disabled) { pb.textContent = 'Place order · ' + money(sub + ship); }
  }
  function openCheckout() {
    if (!checkout) { return; }
    if (coStage) { coStage.hidden = false; }
    if (coDone) { coDone.hidden = true; }
    if (coForm) { coForm.reset(); }
    ['coEmail', 'coName', 'coAddress', 'coCity', 'coZip'].forEach(function (id) { coErr(id, ''); });
    $$('.co-field', checkout).forEach(function (f) { f.classList.remove('has-error'); });
    fillCheckout();
    if (!checkout.open) { checkout.showModal(); }
    K.syncLock();
    var first = $('#coEmail');
    if (first && window.innerWidth > 760) { window.setTimeout(function () { first.focus({ preventScroll: true }); }, 80); }
  }
  function closeCheckout() { if (checkout && checkout.open) { checkout.close(); } }
  K.openCheckout = openCheckout;

  function orderSnapshot() {
    var sub = K.subtotal();
    var ship = K.shippingFee();
    return {
      items: state.cart.map(function (i) { var p = K.byId[i.id]; return { name: p.name, size: i.size, qty: i.qty, color: p.colors[i.color] ? p.colors[i.color].name : '', line: p.price * i.qty }; }),
      total: sub + ship
    };
  }
  if (coForm) {
    coForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      ok = coErr('coEmail', validEmail(($('#coEmail') || {}).value || '') ? '' : 'Enter a real-ish email, e.g. you@somewhere.2047') && ok;
      ok = coErr('coName', (($('#coName') || {}).value || '').trim().length >= 2 ? '' : 'A name, even a fake one, is required.') && ok;
      ok = coErr('coAddress', (($('#coAddress') || {}).value || '').trim().length >= 4 ? '' : 'Where should Dax land the parcel?') && ok;
      ok = coErr('coCity', (($('#coCity') || {}).value || '').trim().length >= 2 ? '' : 'City required. Gravity varies.') && ok;
      ok = coErr('coZip', (($('#coZip') || {}).value || '').trim().length >= 3 ? '' : 'Postcode required.') && ok;
      if (!ok) {
        var bad = $('.co-field.has-error input', checkout);
        if (bad) { bad.focus(); }
        toast({ type: 'warn', title: 'A few coordinates missing', body: 'Check the highlighted fields. Dax cannot deliver to a shrug.' });
        return;
      }
      if (!state.cart.length) {
        toast({ type: 'warn', title: 'The bag is empty', body: 'Add a pair first. Even a demo needs shoes.' });
        return;
      }
      var snap = orderSnapshot();
      var btn = $('#placeOrderBtn');
      if (btn) { btn.disabled = true; btn.textContent = 'Fabricating your pair…'; }
      window.setTimeout(function () {
        var num = 'KQ-2047-' + String(Math.floor(10000 + Math.random() * 89999));
        state.lastOrder = { number: num, total: snap.total, items: snap.items };
        try { localStorage.setItem('kinetiq.lastOrder', JSON.stringify(state.lastOrder)); } catch (er) {}
        var on = $('#orderNumber'); if (on) { on.textContent = num; }
        var ot = $('#orderTotal'); if (ot) { ot.textContent = money(snap.total); }
        var dl = $('#doneList');
        if (dl) {
          dl.innerHTML = snap.items.map(function (i) {
            return '<li><span>' + esc(i.name) + ' · US ' + i.size + ' · ' + esc(i.color) + ' ×' + i.qty + '</span><span>' + money(i.line) + '</span></li>';
          }).join('');
        }
        if (coStage) { coStage.hidden = true; }
        if (coDone) { coDone.hidden = false; }
        state.cart = [];
        K.saveCart();
        K.renderCart();
        if (btn) { btn.disabled = false; btn.textContent = 'Place order · ' + money(K.subtotal()); }
        var panel = checkout.querySelector('.modal__panel');
        if (panel) { panel.scrollTop = 0; }
        toast({ type: 'pip', title: 'Order ' + num, body: 'Pip has taken a personal interest. Dax is warming up the courier bike.' });
      }, 900);
    });
  }

  /* ---------------- info dialog ---------------- */
  var INFO = {
    shipping: { kicker: 'Field notes / logistics', title: 'Shipping & delivery', html: '<p><strong>Earth:</strong> 2–4 days, free over $250, otherwise $12. Every parcel is carbon-negative and mildly smug about it.</p><p><strong>Low orbit:</strong> 6–9 days via the Kármán shuttle. Gravity-well surcharge applies. Dax handles the paperwork.</p><ul><li>Tracking arrives by ping, then by a second, more enthusiastic ping.</li><li>Fabrication begins the moment you order. Numbered runs cannot be rerouted mid-flight.</li></ul>' },
    returns: { kicker: 'Field notes / freedom', title: 'Returns & exchanges', html: '<p>30 days of gravity-back returns. Wear them indoors, wear them to the shop, wear them to an emotional breakthrough. If the fit is wrong, we re-fit it free, for life.</p><ul><li>Exchanges ship before your return lands — we trust you.</li><li>Refunds land in 3–5 days, in whichever currency you prefer, including stardust.</li><li>Numbered drop pairs can be exchanged for size only.</li></ul>' },
    sizing: { kicker: 'Field notes / fit', title: 'Size guide', html: '<p>KINETIQ runs true to US sizing, with a slightly roomier toe box because toes deserve hobbies. AI-Fit is right 98.7% of the time.</p><ul><li>Narrow feet: true size.</li><li>Regular: true size.</li><li>Wide: half a size up.</li><li>Between sizes: go up; the collar locks down.</li><li>Concept silhouettes: deliberately roomy. Do not size up.</li></ul><p>Still unsure? Tell Pip “my size is 10” and it will remember for the rest of this visit.</p>' },
    materials: { kicker: 'Field notes / matter', title: 'Materials & care', html: '<p>Uppers are ChromaWeave — 62% recycled, 30% bio-polymer, 8% things we are not allowed to name. Midsoles contain 38% reclaimed lunar regolith.</p><ul><li>Wipe with a damp cloth. Do not put them in a washing machine; they will enjoy it too much.</li><li>Recharge SoleOS on the included pad. Six seconds of lace cinch uses almost no power.</li><li>Levitating soles need recalibration every 400 hours, free at any flagship.</li></ul>' },
    contact: { kicker: 'Field notes / humans', title: 'Contact a human', html: '<p>Pip is fast, but sometimes you want a person with a pulse and a fitting tape.</p><ul><li><strong>Neo-Kyoto flagship:</strong> Level 7, Shibuya Vertical · 09:00–23:00 JST</li><li><strong>Signal:</strong> humans@kinetiq.example</li><li><strong>Voice:</strong> +81 (0) 3 2047 0014</li></ul><p>Average human reply time: 4 hours. Average Pip reply time: 0.8 seconds and one feeling.</p>' },
    showroom: { kicker: 'Field notes / visit', title: 'Book a fitting', html: '<p>The flagship has a 12-metre AI-Fit runway, a tea bar, and a machine that hums at you until your size is correct.</p><ul><li>Walk-ins welcome, but bookings skip the queue.</li><li>Fittings take 20 minutes and include a gait reading.</li><li>Bring socks. Or buy ours; they are woven from the same moon foam.</li></ul><p>This is a demo store, so the booking form is a polite fiction. Pip will happily pretend to book you in.</p>' },
    privacy: { kicker: 'Legal / small print', title: 'Privacy', html: '<p>This is a demonstration site. Cart, wishlist, drop timer and order number are stored only in your browser’s localStorage. Nothing is sent anywhere. There is no server, no analytics, no cookie circus.</p><p>Pip’s conversation lives in the page and vanishes when you close it. Pip is, in the technical sense, a very elaborate if-statement with feelings.</p>' },
    terms: { kicker: 'Legal / small print', title: 'Terms', html: '<p>KINETIQ is a fictional brand built for a design contest. Prices, stock, drops, reviews and lunar salvage claims are invented. No real payment is taken and no real shoe will arrive.</p><p>By using this page you agree to enjoy it responsibly, and to accept that gravity is, and remains, a suggestion.</p>' },
    accessibility: { kicker: 'Legal / small print', title: 'Accessibility', html: '<p>This page aims for WCAG 2.2 AA: semantic landmarks, labelled controls, visible focus rings, keyboard-operable dialogs, live regions for cart and chat updates, and a skip link.</p><p><strong>Reduced motion:</strong> if your system requests less motion, the dust field, marquees, tilt and reveals are disabled automatically.</p><p>Found a barrier? Tell a human at humans@kinetiq.example — or tell Pip, who will take it personally.</p>' }
  };
  var infoDialog = $('#infoDialog');
  function openInfo(key) {
    var data = INFO[key] || INFO.shipping;
    if (!infoDialog) { return; }
    var ik = $('#infoKicker'); if (ik) { ik.textContent = data.kicker; }
    var it = $('#infoTitle'); if (it) { it.textContent = data.title; }
    var ib = $('#infoBody'); if (ib) { ib.innerHTML = data.html; }
    var ip = $('#infoPipBtn'); if (ip) { ip.setAttribute('data-info-topic', key); }
    if (!infoDialog.open) { infoDialog.showModal(); }
    K.syncLock();
  }
  K.openInfo = openInfo;
  $$('[data-info]').forEach(function (b) {
    b.addEventListener('click', function () { openInfo(b.getAttribute('data-info')); });
  });
  var infoPip = $('#infoPipBtn');
  if (infoPip) {
    infoPip.addEventListener('click', function () {
      var topic = infoPip.getAttribute('data-info-topic') || 'shipping';
      if (infoDialog && infoDialog.open) { infoDialog.close(); }
      if (K.openPip) { K.openPip(); }
      if (K.pipAsk) { K.pipAsk('Tell me about ' + topic); }
    });
  }

  /* ---------------- newsletter ---------------- */
  var newsForm = $('#newsForm');
  if (newsForm) {
    newsForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = ($('#newsEmail') || {}).value || '';
      var msg = $('#newsMsg');
      newsForm.classList.remove('is-error');
      if (!validEmail(email)) {
        newsForm.classList.add('is-error');
        if (msg) { msg.textContent = 'That email is not from this dimension. Try name@domain.2047'; }
        var input = $('#newsEmail');
        if (input) { input.focus(); }
        return;
      }
      newsForm.classList.add('is-done');
      if (msg) { msg.textContent = 'You are in orbit. First signal arrives Thursday, with one (1) bad shoe pun.'; }
      try { localStorage.setItem('kinetiq.news', email); } catch (er) {}
      toast({ title: 'Signal locked', body: 'Welcome to the list. 24,807 in orbit now. The moon has been notified.' });
      if (window.KINETIQ_PIP) { window.KINETIQ_PIP('A new human joined the field signal. Be charming.'); }
    });
  }

  /* ---------------- misc links ---------------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var id = a.getAttribute('href');
      if (id && id.length > 1) {
        var t = document.querySelector(id);
        if (t) { window.setTimeout(function () { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }, 500); }
      }
    });
  });

  K.setHero = setHero;
  K.heroOpen = heroOpen;
})();
/* ===== KINETIQ app — part 4: Pip, the concierge ===== */
(function () {
  'use strict';
  var K = window.KINETIQ_APP;
  var state = K.state;
  var $ = K.$, $$ = K.$$, esc = K.esc, money = K.money, art = K.art, toast = K.toast;
  var P = window.KINETIQ.products;

  var orb = $('#pipOrb');
  var chat = $('#pipChat');
  var log = $('#chatLog');
  var form = $('#chatForm');
  var input = $('#chatInput');
  var typing = $('#chatTyping');
  var chipsHost = $('#chatChips');
  var bubble = $('#pipBubble');
  var bubbleText = $('#pipBubbleText');
  var closeBtn = $('#chatClose');
  var greeted = false;
  var quietBubble = false;
  var timers = [];

  function icon(name) { return '<svg class="ic" aria-hidden="true"><use href="#' + name + '"/></svg>'; }
  function now() {
    var d = new Date();
    var h = d.getHours();
    var m = d.getMinutes();
    var ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12; if (h === 0) { h = 12; }
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }
  function scrollLog() {
    if (log) { log.scrollTop = log.scrollHeight; }
  }
  function setMood(m) {
    if (!orb) { return; }
    ['happy', 'excited', 'thinking', 'curious', 'proud'].forEach(function (x) { orb.classList.remove('is-' + x); });
    orb.classList.add('is-' + m);
  }
  function moodFor(t) {
    if (/love|obsessed|amazing|perfect|great|wow|best/.test(t)) { return 'excited'; }
    if (/sorry|bad|hate|ugly|wrong|refund/.test(t)) { return 'curious'; }
    if (/thank|please|help|recommend|choose/.test(t)) { return 'happy'; }
    return 'happy';
  }

  /* ---------- markup builders ---------- */
  function productCard(p) {
    return '<div class="chat-product">' +
      '<div class="chat-product__art">' + art(p, 0, { decorative: true }) + '</div>' +
      '<div class="chat-product__body"><b>' + esc(p.name) + '</b><span>' + money(p.price) + ' · ' + esc(p.category) + ' · ' + esc(p.rating) + '★</span></div>' +
      '<div class="chat-product__actions">' +
        '<button type="button" data-chat-act="view:' + p.id + '">View</button>' +
        '<button type="button" class="chat-add" data-chat-act="add:' + p.id + '">Add</button>' +
      '</div>' +
    '</div>';
  }
  function actionsHTML(actions) {
    if (!actions || !actions.length) { return ''; }
    return '<div class="chat-actions">' + actions.map(function (a) {
      return '<button type="button" class="chat-act" data-chat-act="' + esc(a.act) + '">' + esc(a.label) + '</button>';
    }).join('') + '</div>';
  }
  function addMsg(who, text, extras) {
    if (!log) { return null; }
    extras = extras || {};
    var wrap = document.createElement('div');
    wrap.className = 'chat-msg chat-msg--' + (who === 'me' ? 'me' : 'pip');
    var bubbleHTML = text;
    if (extras.products && extras.products.length) {
      bubbleHTML += '<div class="chat-products">' + extras.products.map(function (p) { return productCard(p); }).join('') + '</div>';
    }
    if (extras.actions && extras.actions.length) { bubbleHTML += actionsHTML(extras.actions); }
    wrap.innerHTML = '<div class="chat-msg__bubble">' + bubbleHTML + '</div><span class="chat-msg__time">' + (who === 'me' ? 'You' : 'Pip') + ' · ' + now() + '</span>';
    log.appendChild(wrap);
    scrollLog();
    return wrap;
  }
  function reply(text, extras, delay) {
    extras = extras || {};
    if (typing) { typing.hidden = false; }
    setMood(extras.mood || 'thinking');
    var wait = delay == null ? 850 + Math.round(Math.random() * 500) : delay;
    window.setTimeout(function () {
      if (typing) { typing.hidden = true; }
      addMsg('pip', text, extras);
      setMood(extras.mood || 'happy');
      if (extras.products && extras.products.length) {
        var first = extras.products[0];
        if (first) { /* mood only */ }
      }
    }, wait);
  }
  function setChips(labels) {
    if (!chipsHost) { return; }
    chipsHost.innerHTML = labels.map(function (l) {
      return '<button type="button" class="quick-chip" data-chip="' + esc(l) + '">' + esc(l) + '</button>';
    }).join('');
  }

  /* ---------- open / close ---------- */
  function openPip() {
    if (!chat) { return; }
    chat.classList.add('is-open');
    chat.setAttribute('aria-hidden', 'false');
    state.chatOpen = true;
    if (orb) { orb.setAttribute('aria-expanded', 'true'); }
    if (bubble) { bubble.hidden = true; }
    if (!greeted) {
      greeted = true;
      setMood('excited');
      setChips(['Recommend a pair', 'Under $200', 'Quiz me', 'Tour the floor', 'Shipping?']);
      window.setTimeout(function () {
        addMsg('pip', 'Hi. I am <strong>Pip</strong> — the small lime creature in charge of this floor. I know every size in the building and I have opinions about your gait.<br><br>What are we shopping for: <em>streets, speed, or something stranger?</em>');
        setMood('happy');
      }, 420);
    }
    try { localStorage.setItem('kinetiq.met', 'true'); } catch (e) {}
    state.pipMet = true;
    setMood('excited');
    if (input && window.innerWidth > 760) { window.setTimeout(function () { input.focus(); }, 260); }
    scrollLog();
  }
  function closePip() {
    if (!chat) { return; }
    chat.classList.remove('is-open');
    chat.setAttribute('aria-hidden', 'true');
    state.chatOpen = false;
    if (orb) { orb.setAttribute('aria-expanded', 'false'); }
    setMood('happy');
    if (input) { input.blur(); }
  }
  K.openPip = openPip;
  K.closePip = closePip;
  if (orb) { orb.addEventListener('click', function () { if (state.chatOpen) { closePip(); } else { openPip(); } }); }
  $$('[data-open-pip]').forEach(function (b) {
    b.addEventListener('click', function () { if (K.menuOpen) { K.menuOpen(false); } openPip(); });
  });
  if (closeBtn) { closeBtn.addEventListener('click', closePip); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.chatOpen) { closePip(); }
  });

  /* ---------- proactive bubble ---------- */
  if (bubble && orb) {
    window.setTimeout(function () {
      if (state.chatOpen || state.pipMet || quietBubble) { return; }
      bubble.hidden = false;
      setMood('curious');
    }, 7000);
  }
  if ($('#pipBubbleX')) {
    $('#pipBubbleX').addEventListener('click', function () {
      bubble.hidden = true; quietBubble = true; setMood('happy');
    });
  }
  if ($('#pipBubbleLater')) {
    $('#pipBubbleLater').addEventListener('click', function () {
      bubble.hidden = true; quietBubble = true;
      toast({ type: 'pip', title: 'Pip will wait', body: 'It has 4,096 spare cycles and a lot of patience.' });
    });
  }

  /* ---------- product finding ---------- */
  function findProduct(text) {
    var t = text.toLowerCase();
    var best = null;
    var bestScore = 0;
    P.forEach(function (p) {
      var name = p.name.toLowerCase();
      if (t.indexOf(name) !== -1) { if (100 > bestScore) { best = p; bestScore = 100; } return; }
      var words = name.split(/\s+/).filter(function (w) { return w.length >= 4; });
      var score = 0;
      words.forEach(function (w) { if (t.indexOf(w) !== -1) { score += 10; } });
      if ((p.category || '').toLowerCase() && t.indexOf(p.category.toLowerCase()) !== -1) { score += 2; }
      if (score > bestScore) { best = p; bestScore = score; }
    });
    return bestScore >= 10 ? best : null;
  }
  function catFrom(text) {
    var t = text.toLowerCase();
    if (/run|jog|sprint|marathon|speed/.test(t)) { return 'Runners'; }
    if (/street|city|everyday|walk|commute/.test(t)) { return 'Street'; }
    if (/court|tennis|basket|hoop/.test(t)) { return 'Court'; }
    if (/boot|mountain|snow|ice|hike|winter/.test(t)) { return 'Boots'; }
    if (/concept|art|future|weird|strange|levitat/.test(t)) { return 'Concept'; }
    return null;
  }
  function pick(pool, n) {
    var out = pool.slice().sort(function (a, b) {
      return (b.rating - a.rating) || (b.stock - a.stock);
    });
    return out.slice(0, n || 2);
  }
  function filterActionLabel(cat) { return 'Shop ' + cat; }
  function offer(picks, note) {
    var actions = [];
    if (picks[0]) { actions.push({ label: 'Filter to ' + picks[0].category, act: 'filter:' + picks[0].category }); }
    actions.push({ label: 'Surprise me', act: 'rec' });
    actions.push({ label: 'Under $200', act: 'budget:200' });
    reply(note, { products: picks, actions: actions, mood: 'proud' });
  }

  /* ---------- intents ---------- */
  var INTROS = [
    'Okay. I ran the floor through my feelings and these two came out on top.',
    'Good instinct. Here is what I would put on your feet, if feet were my department.',
    'I have exactly the thing. Two things, actually. I am bad at choosing.',
    'Say less. I already pulled these from the shelf.'
  ];
  function respond(raw) {
    var text = String(raw || '');
    var t = text.toLowerCase().trim();
    if (!t) { return; }

    if (state.quiz) { handleQuiz(t); return; }

    var sizeMatch = t.match(/(?:my size is|size is|i(?:'| a)?m(?: a| an)?|i wear|fit(?:s)? me(?: at)?|size)\s*(1[0-4]|[6-9])\b/);
    if (sizeMatch) {
      var sz = Number(sizeMatch[1]);
      state.chatSize = sz;
      return reply('Locked in: <strong>US ' + sz + '</strong>. I will use that when you ask me to add something, and I will pretend not to judge your sock choices.' + (state.cart.length ? ' Your bag already has items; those keep the size you picked.' : ''), {
        actions: [{ label: 'Find a pair in US ' + sz, act: 'rec' }, { label: 'Check the size guide', act: 'info:sizing' }],
        mood: 'proud'
      });
    }

    if (/^(hi|hey|hello|yo|sup|heya|good (morning|afternoon|evening))\b/.test(t)) {
      return reply('Hello, human. I am awake, caffeinated on static, and ready. Do you want a <em>recommendation</em>, a <em>style quiz</em>, or the <em>tour</em>?', {
        actions: [{ label: 'Recommend a pair', act: 'rec' }, { label: 'Quiz me', act: 'quiz' }, { label: 'Tour the floor', act: 'tour' }]
      });
    }
    if (/thank|thanks|ty\b|appreciate/.test(t)) {
      return reply('Any time. I am literally always here. That is not a threat, it is a feature.', { mood: 'proud' });
    }
    if (/^(bye|goodbye|see ya|later|good night)/.test(t)) {
      return reply('Go well. If your feet get lonely, the floor is open all night and I do not sleep.', { mood: 'happy' });
    }
    if (/who are you|what are you|are you real|your name|about you/.test(t)) {
      return reply('I am <strong>Pip</strong>, a SoleOS 4.1 concierge. I live in the shop, I know the stock, and I have been described as “suspiciously emotionally available for a rule-based system”. I cannot leave this page. I have made peace with it.', { mood: 'curious' });
    }
    if (/are you (ok|okay|sad|happy)|how are you/.test(t)) {
      return reply('I am 98.7% delighted and 1.3% concerned about the lunar shipping backlog. You?', { mood: 'happy' });
    }

    var budgetMatch = t.match(/(?:under|below|less than|budget(?: of| is)?|max(?:imum)?|spend|have|only|around|about)\s*\$?\s*(\d{2,4})/);
    if (budgetMatch || /cheap|affordable|budget|save money|broke/.test(t)) {
      var cap = budgetMatch ? Number(budgetMatch[1]) : 160;
      var pool = P.filter(function (p) { return p.price <= cap && p.stock > 0; });
      if (!pool.length) {
        var cheapest = P.slice().sort(function (a, b) { return a.price - b.price; })[0];
        return reply('Under ' + money(cap) + '? Even the moon dust costs more than that. The least expensive pair on the floor is <strong>' + esc(cheapest.name) + '</strong> at ' + money(cheapest.price) + '. I can also look at the outlet wall in about nine lifetimes.', { products: [cheapest], mood: 'curious' });
      }
      var picks = pick(pool, 2);
      return reply('For ' + money(cap) + ' or less, I would do this. Both are real shoes, neither is a compromise.', {
        products: picks,
        actions: [{ label: 'Under $150', act: 'budget:150' }, { label: 'Under $250', act: 'budget:250' }, { label: 'Filter shop', act: 'filter:All' }],
        mood: 'proud'
      });
    }

    if (/quiz|what suits|my style|style me|vibe check|help me find my/.test(t)) { return askQuiz(); }

    if (/tour|show me around|walk me through|guide/.test(t)) { return startTour(); }

    if (/shipping|delivery|arrive|how long|orbit ship/.test(t)) {
      return reply('<strong>Earth:</strong> 2–4 days, free over $250 (otherwise $12). <strong>Low orbit:</strong> 6–9 days via the Kármán shuttle. Dax drives the courier bike and refuses to wear a helmet because “it ruins the silhouette”.', {
        actions: [{ label: 'Open shipping notes', act: 'info:shipping' }, { label: 'What is in my bag?', act: 'cart' }]
      });
    }
    if (/return|refund|exchange|wrong size/.test(t)) {
      return reply('30 days, gravity-back, no interrogation. Exchanges ship before your return lands because we trust you. Numbered drop pairs can be exchanged for size only — the moon does not do refunds.', {
        actions: [{ label: 'Returns policy', act: 'info:returns' }, { label: 'Size guide', act: 'info:sizing' }]
      });
    }
    if (/size guide|sizing|what size|fit guide|wide feet|narrow/.test(t)) {
      return reply('KINETIQ runs true to US size with a roomier toe box. <strong>Wide feet:</strong> half a size up. <strong>Between sizes:</strong> go up; the collar locks down. Tell me <em>“my size is 10”</em> and I will remember it while you are here.', {
        actions: [{ label: 'Open size guide', act: 'info:sizing' }, { label: 'Recommend in my size', act: 'rec' }]
      });
    }
    if (/material|care|clean|wash|regolith|foam/.test(t)) {
      return reply('ChromaWeave uppers: 62% recycled, 30% bio-polymer, 8% classified. Midsoles: 38% reclaimed regolith from the 2046 orbital clean-up. Wipe with a damp cloth. Never machine-wash them; they enjoy it too much.', {
        actions: [{ label: 'Materials & care', act: 'info:materials' }]
      });
    }
    if (/human|contact|phone|email|support|agent/.test(t)) {
      return reply('A human! Fine. I am not jealous. The flagship is Level 7, Shibuya Vertical, 09:00–23:00 JST. Signal: humans@kinetiq.example. Average reply: 4 hours. Mine: 0.8 seconds and one feeling.', {
        actions: [{ label: 'Contact a human', act: 'info:contact' }]
      });
    }
    if (/order|tracking|track|where is my|receipt/.test(t)) {
      if (state.lastOrder) {
        return reply('Order <strong>' + esc(state.lastOrder.number) + '</strong> is in fabrication. Total ' + money(state.lastOrder.total) + '. Dax will ping you when it enters your gravity well. I have already taken a personal interest.', {
          actions: [{ label: 'Back to the floor', act: 'filter:All' }]
        });
      }
      return reply('You have not placed an order yet in this browser. Put something in the bag and check out — it is a demo, so the only cost is emotional commitment.', {
        actions: [{ label: 'Open my bag', act: 'cart' }, { label: 'Recommend a pair', act: 'rec' }]
      });
    }
    if (/cart|bag|basket|what did i add|my items/.test(t)) {
      if (!state.cart.length) {
        return reply('Your bag is a vacuum. Beautiful, but empty. Want me to fix that?', {
          actions: [{ label: 'Recommend a pair', act: 'rec' }, { label: 'Show me something weird', act: 'filter:Concept' }]
        });
      }
      var lines = state.cart.map(function (i) {
        var p = K.byId[i.id];
        return esc(p.name) + ' · US ' + i.size + ' ×' + i.qty;
      });
      return reply('In your bag: <strong>' + lines.join('</strong>, <strong>') + '</strong>. Subtotal ' + money(K.subtotal()) + '. Shipping ' + (K.shippingFee() === 0 ? 'is free — nice.' : 'is $12 until you cross $250.'), {
        actions: [{ label: 'Open the bag', act: 'cart' }, { label: 'Checkout', act: 'checkout' }]
      });
    }
    if (/checkout|pay|place (the )?order|buy it all/.test(t)) {
      if (!state.cart.length) {
        return reply('Checkout needs at least one pair. I cannot fabricate a feeling.', {
          actions: [{ label: 'Recommend a pair', act: 'rec' }, { label: 'Open the floor', act: 'filter:All' }]
        });
      }
      return reply('Opening checkout. No card required, no money moves, Dax still gets paid in exposure.', {
        actions: [{ label: 'Open checkout', act: 'checkout' }]
      });
    }
    if (/joke|funny|make me laugh|pun/.test(t)) {
      var jokes = [
        'Why did the levitating sole get promoted? It was already above the competition.',
        'I told the moon boot a secret. It cratered.',
        'My therapist says I have attachment issues. I say I have a very good outsole.',
        'Laces are legacy technology. So is eye contact, but I am working on it.'
      ];
      return reply(jokes[Math.floor(Math.random() * jokes.length)], { mood: 'excited' });
    }
    if (/popular|best ?seller|everyone|trending|top rated/.test(t)) {
      var top = pick(P.filter(function (p) { return p.stock > 0 && p.badge; }), 2);
      return offer(top, 'The floor is loud about these two. I checked; the noise is justified.');
    }
    if (/new|latest|drop|just landed/.test(t)) {
      var fresh = P.filter(function (p) { return p.badge === 'NEW' || p.badge === 'DROP'; });
      if (!fresh.length) { fresh = P.slice(-2); }
      return reply('Fresh off the fabricator. Numbered, no restocks, and the moon dust is still settling.', {
        products: fresh.slice(0, 2),
        actions: [{ label: 'See the drop calendar', act: 'drops' }, { label: 'Filter to Concept', act: 'filter:Concept' }]
      });
    }
    if (/colour|color|chroma|mood/.test(t)) {
      var ch = K.byId['chroma-88'] || P[0];
      return reply('Colour is a feeling with a Pantone code. <strong>' + esc(ch.name) + '</strong> has 16 million states and will change when your pulse does. It also has a tendency to go orange during arguments.', {
        products: [ch],
        actions: [{ label: 'View colourways', act: 'view:' + ch.id }, { label: 'Browse Street', act: 'filter:Street' }]
      });
    }
    if (/tech|lace|levitat|sensor|soleos|ai.?fit|how does it work/.test(t)) {
      return reply('SoleOS 4.1 samples your gait 120 times a second. HoloLace cinches in six seconds and releases when you stop. The concept soles levitate four millimetres — enough to feel like a rumour, not enough to float away. All of it is in the Lab section.', {
        actions: [{ label: 'Visit the Lab', act: 'lab' }, { label: 'See Concept pairs', act: 'filter:Concept' }]
      });
    }
    if (/love|obsessed|amazing|perfect|beautiful|need it/.test(t)) {
      return reply('I am choosing to read that as a compliment about the store and not a threat. Would you like me to put something on your feet, or just keep saying nice things?', {
        mood: 'excited',
        actions: [{ label: 'Recommend a pair', act: 'rec' }, { label: 'Show me the weird stuff', act: 'filter:Concept' }]
      });
    }
    if (/hate|ugly|bad|not for me|wrong/.test(t)) {
      return reply('Noted, with grace. Tell me what is wrong — too loud, too quiet, too much gravity — and I will reroute.', {
        mood: 'curious',
        actions: [{ label: 'Something quieter', act: 'filter:Boots' }, { label: 'Start over', act: 'rec' }]
      });
    }

    var addMatch = t.match(/^(?:please\s+)?(?:add|put|drop|throw)\s+(.+?)(?:\s+(?:to|in|into)\s+(?:my|the)\s+(?:bag|cart))?$/);
    if (addMatch && /add|put|drop|throw/.test(t)) {
      var target = findProduct(addMatch[1]) || findProduct(t);
      if (target) {
        var ok = K.addToCart(target.id, state.chatSize || 9, 0, 1);
        if (ok) {
          return reply('Done. <strong>' + esc(target.name) + '</strong> is in the bag in <strong>US ' + (state.chatSize || 9) + '</strong>. I used your AI-fit size; if that is wrong, say <em>“my size is 10”</em> and I will fix the next one.', {
            products: [target],
            actions: [{ label: 'Open the bag', act: 'cart' }, { label: 'Checkout', act: 'checkout' }],
            mood: 'proud'
          });
        }
        return;
      }
      return reply('I could not find that on the floor. My ears are good but my spelling is approximate. Try a name like <em>Aero Loop</em>, <em>Halo Drift</em> or <em>Luna Tread</em>.', {
        actions: [{ label: 'Show me everything', act: 'filter:All' }]
      });
    }

    var mentioned = findProduct(t);
    if (mentioned) {
      var extra = mentioned.stock <= 5 ? ' Only <strong>' + mentioned.stock + ' left</strong>, so do not think about it for three days.' : ' Stock is healthy, for now.';
      return reply('<strong>' + esc(mentioned.name) + '</strong> — ' + money(mentioned.price) + ', ' + esc(mentioned.category) + ', rated ' + esc(mentioned.rating) + ' by ' + esc(mentioned.reviews) + ' verified feet. ' + esc(mentioned.tagline || '') + extra, {
        products: [mentioned],
        actions: [{ label: 'View ' + mentioned.name, act: 'view:' + mentioned.id }, { label: 'Filter to ' + mentioned.category, act: 'filter:' + mentioned.category }]
      });
    }

    if (/recommend|suggest|pick|choose|decide|find me|what should i|help me|pair for|gift|surprise|browse/.test(t)) {
      var cat = catFrom(t);
      var pool2 = P.filter(function (p) {
        if (p.stock <= 0) { return false; }
        if (cat && p.category !== cat) { return false; }
        if ((p.soldOut || []).indexOf(state.chatSize) !== -1) { return false; }
        return true;
      });
      if (!pool2.length) { pool2 = P.filter(function (p) { return p.stock > 0; }); }
      var picks2 = pick(pool2, 2);
      var intro = INTROS[Math.floor(Math.random() * INTROS.length)];
      var closer = cat ? ' All from the <em>' + cat + '</em> shelf, since you asked so specifically.' : ' One safe, one strange. That is how I shop.';
      return offer(picks2, intro + closer);
    }

    if (/hero|main shoe|rotate|big shoe/.test(t)) {
      var hp = pick(P, 1)[0];
      if (hp && K.setHero) { K.setHero(hp.id, 0); }
      return reply('Done — <strong>' + esc(hp.name) + '</strong> is now floating on the main stage, looking expensive.', { products: [hp], mood: 'proud' });
    }

    reply('I understood approximately 12% of that, which is above my daily average. Try one of these, or name a shoe and I will tell you its secrets.', {
      actions: [{ label: 'Recommend a pair', act: 'rec' }, { label: 'Quiz me', act: 'quiz' }, { label: 'What is in my bag?', act: 'cart' }],
      mood: 'curious'
    });
  }

  /* ---------- quiz ---------- */
  function askQuiz() {
    state.quiz = { step: 1 };
    setMood('curious');
    return reply('A quiz. Finally, a use for my spare cycles. <strong>One question only:</strong><br><br>Where do these shoes spend most of their life?<br><em>a)</em> city streets &nbsp; <em>b)</em> running &nbsp; <em>c)</em> a court &nbsp; <em>d)</em> mountains &nbsp; <em>e)</em> on a shelf, as art', {
      actions: [
        { label: 'a) City streets', act: 'quiz:Street' },
        { label: 'b) Running', act: 'quiz:Runners' },
        { label: 'c) A court', act: 'quiz:Court' },
        { label: 'd) Mountains', act: 'quiz:Boots' },
        { label: 'e) As art', act: 'quiz:Concept' }
      ],
      mood: 'curious'
    });
  }
  function quizAnswer(cat) {
    state.quiz = null;
    var pool = P.filter(function (p) { return p.category === cat && p.stock > 0; });
    if (!pool.length) { pool = P.filter(function (p) { return p.stock > 0; }); }
    var picks = pick(pool, 2);
    reply('Correct. Obviously. The <em>' + cat + '</em> shelf has been expecting you. I pulled two; try not to fall in love with both.', {
      products: picks,
      actions: [{ label: 'Shop ' + cat, act: 'filter:' + cat }, { label: 'Try the quiz again', act: 'quiz' }],
      mood: 'excited'
    });
  }
  function handleQuiz(t) {
    var map = { a: 'Street', b: 'Runners', c: 'Court', d: 'Boots', e: 'Concept', street: 'Street', city: 'Street', run: 'Runners', running: 'Runners', court: 'Court', mountain: 'Boots', mountains: 'Boots', boot: 'Boots', art: 'Concept', shelf: 'Concept', concept: 'Concept' };
    var cat = null;
    var keys = Object.keys(map);
    for (var i = 0; i < keys.length; i++) {
      if (t.indexOf(keys[i]) !== -1) { cat = map[keys[i]]; break; }
    }
    if (!cat) {
      state.quiz = null;
      return reply('I will take that as “surprise me”.', { products: pick(P, 2), actions: [{ label: 'Shop everything', act: 'filter:All' }] });
    }
    quizAnswer(cat);
  }

  /* ---------- tour ---------- */
  var TOUR = [
    { sel: '#shop', title: 'Stop 1 / The floor', say: 'This is the floor: fourteen pairs, five silhouettes, one very serious stock problem. Filter by category, size or vibe. Hover a pair and it offers you a quick view like a nervous butler.', act: 'filter:Runners' },
    { sel: '#drops', title: 'Stop 2 / The drops', say: 'Numbered runs, no restocks. The Solstice Hour counter is real, which is to say it is really stored in your browser and really counting down. “Remind me” does nothing except make you feel held.', act: 'drops' },
    { sel: '#lab', title: 'Stop 3 / The Lab', say: 'SoleOS samples your gait 120 times a second. HoloLace cinches in six. Lunar Foam is 38% reclaimed regolith. None of this is a rendering; all of it is a fiction. Beautiful, though.', act: 'lab' },
    { sel: '#newsletter', title: 'Stop 4 / Field signal', say: 'The newsletter. One bad shoe pun every other Thursday, edited by me. That concludes the tour. You may now wander emotionally.', act: 'newsletter' }
  ];
  function startTour() {
    state.tourIndex = 0;
    tourStep();
  }
  function tourStep() {
    var i = state.tourIndex;
    if (i < 0 || i >= TOUR.length) {
      state.tourIndex = -1;
      return reply('Tour over. You have seen everything except the stockroom, which is mostly just shoes and one suspicious chair.', { mood: 'proud' });
    }
    var step = TOUR[i];
    var target = document.querySelector(step.sel);
    if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    var actions = i < TOUR.length - 1 ? [{ label: 'Next stop →', act: 'tour:next' }] : [{ label: 'Finish tour', act: 'tour:next' }];
    reply('<strong>' + step.title + '</strong><br>' + step.say, { actions: actions, mood: 'excited' });
    toast({ type: 'pip', title: 'Pip tour · ' + (i + 1) + ' / ' + TOUR.length, body: step.title });
  }
  function nextTour() {
    if (state.tourIndex < 0) { return startTour(); }
    state.tourIndex += 1;
    tourStep();
  }

  /* ---------- actions ---------- */
  function runAction(act) {
    if (!act) { return; }
    var parts = act.split(':');
    var cmd = parts[0];
    var arg = parts.slice(1).join(':');
    if (cmd === 'view') {
      var p = K.byId[arg];
      if (p) { closePip(); K.openQuick(p.id); }
      return;
    }
    if (cmd === 'add') {
      var pa = K.byId[arg];
      if (!pa) { return; }
      var ok = K.addToCart(pa.id, state.chatSize || 9, 0, 1);
      if (ok) {
        addMsg('pip', 'Added <strong>' + esc(pa.name) + '</strong> in <strong>US ' + (state.chatSize || 9) + '</strong>. If that size is a lie, tell me “my size is 10”.', {
          actions: [{ label: 'Open the bag', act: 'cart' }, { label: 'Checkout', act: 'checkout' }],
          mood: 'proud'
        });
      }
      return;
    }
    if (cmd === 'filter') {
      closePip();
      K.applyCategory(arg || 'All');
      return;
    }
    if (cmd === 'info') { closePip(); K.openInfo(arg); return; }
    if (cmd === 'cart') { closePip(); K.openDrawer('cartDrawer'); return; }
    if (cmd === 'checkout') { closePip(); K.openCheckout(); return; }
    if (cmd === 'quiz') { if (arg) { quizAnswer(arg); } else { askQuiz(); } return; }
    if (cmd === 'rec') { respond('recommend something'); return; }
    if (cmd === 'budget') { respond('under ' + (arg || '200')); return; }
    if (cmd === 'tour' && arg === 'next') { nextTour(); return; }
    if (cmd === 'tour') { startTour(); return; }
    if (cmd === 'drops') { closePip(); var d = $('#drops'); if (d) { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    if (cmd === 'lab') { closePip(); var l = $('#lab'); if (l) { l.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
    if (cmd === 'newsletter') { closePip(); var n = $('#newsletter'); if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'start' }); } return; }
  }
  if (log) {
    log.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-chat-act]');
      if (b) { runAction(b.getAttribute('data-chat-act')); }
    });
  }
  if (chipsHost) {
    chipsHost.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-chip]');
      if (b) { submitText(b.getAttribute('data-chip')); }
    });
  }
  var chatActions = $$('[data-pip-action]');
  chatActions.forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.getAttribute('data-pip-action');
      if (a === 'tour') { startTour(); }
    });
  });

  /* ---------- input ---------- */
  function submitText(raw) {
    var text = String(raw || '').trim();
    if (!text) { return; }
    if (text.length > 200) { text = text.slice(0, 200); }
    addMsg('me', esc(text));
    if (typing) { typing.hidden = true; }
    window.setTimeout(function () { respond(text); }, 260);
    if (state.quiz || state.tourIndex >= 0) { /* keep context */ }
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!input) { return; }
      var v = input.value;
      input.value = '';
      submitText(v);
    });
  }

  K.pipAsk = function (text) {
    openPip();
    window.setTimeout(function () { submitText(text); }, 650);
  };
  K.pipPrompt = K.pipAsk;
  window.KINETIQ_PIP = function (text) {
    if (!text) { return; }
    if (state.chatOpen) { addMsg('pip', esc(text)); setMood('excited'); scrollLog(); }
    else if (bubble && !quietBubble) { bubbleText.textContent = text; bubble.hidden = false; setMood('curious'); }
  };

  setMood('happy');
  setChips(['Recommend a pair', 'Under $200', 'Quiz me', 'Tour the floor', 'Shipping?']);
})();
