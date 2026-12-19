const WHATSAPP_NUMBER = '967772775347';

const CURRENCY_SYMBOL = '$';
const CART_STORAGE_KEY = 'aura_cart_v1';
const THEME_STORAGE_KEY = 'aura_theme';
const VIEW_STORAGE_KEY = 'aura_menu_view';
const MAX_QTY = 99;
const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

const MENU_GRID_CLS = 'mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-3 lg:grid-cols-4';
const MENU_LIST_CLS = 'mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-2';

(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const t = (key, vars) => I18n.t(key, vars);
  const loc = (obj) => (obj && (obj[I18n.lang] || obj.en)) || '';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESC_MAP[c]);

  const round2 = (n) => Math.round(n * 100) / 100;
  const money = (n) => {
    const v = round2(n).toFixed(2);
    return I18n.isRTL ? `${v} ${CURRENCY_SYMBOL}` : `${CURRENCY_SYMBOL}${v}`;
  };

  const icon = (name, cls = 'h-5 w-5') =>
    `<svg class="icon ${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const normaliseDigits = (s) =>
    String(s)
      .replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x0660)
      .replace(/[\u06F0-\u06F9]/g, (d) => d.charCodeAt(0) - 0x06F0);

  const toArabicDigits = (s) =>
    String(s).replace(/\d/g, (d) => String.fromCharCode(0x0660 + Number(d)));

  const pad2 = (n) => String(n).padStart(2, '0');
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  };

  const state = {
    items: [],
    byId: new Map(),
    filter: 'all',
    view: 'grid',
    theme: 'dark',
    cart: [],
    lastReservation: null,
    formErrors: {}
  };

  const overlays = new Set();
  let lastFocus = null;

  function syncBodyLock() {
    document.body.classList.toggle('no-scroll', overlays.size > 0);
  }

  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    const focusables = $$('button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function toast(message) {
    const region = $('#toastRegion');
    if (!region) return;
    while (region.children.length >= 3) region.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-dot">${icon('check', 'h-3.5 w-3.5')}</span><span></span>`;
    el.lastElementChild.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      setTimeout(() => el.remove(), 380);
    }, 2400);
  }

  function dishCard(item, { signature = false, rank = 0, mode = 'static', index = 0, view = 'grid' }) {
    const name = loc(item.name);
    const desc = loc(item.description);
    const wrapperCls = mode === 'initial' ? 'reveal' : mode === 'filter' ? 'menu-enter' : '';
    const delay = mode === 'static' ? 0 : Math.min(index, 8) * 60;
    const badge = item.badge
      ? `<span class="badge badge--${esc(item.badge)}">${esc(t('badge.' + item.badge))}</span>`
      : '';
    const inlineBadge = item.badge
      ? `<span class="badge-inline badge--${esc(item.badge)}">${esc(t('badge.' + item.badge))}</span>`
      : '';
    const chips = (item.tags || [])
      .slice(0, 2)
      .map((tag) => `<span class="chip chip--${esc(tag)}">${esc(t('tag.' + tag))}</span>`)
      .join('');

    if (signature) {
      const rankHTML = `<span class="rank" aria-hidden="true">0${rank}</span>`;
      return `
        <article class="${wrapperCls} h-full" style="--rd:${delay}ms" data-category="${esc(item.category)}">
          <div class="dish-card dish-card--sig">
            <div class="dish-media h-44 w-full sm:h-48">
              <img src="${esc(item.image)}" alt="${esc(name)}" loading="lazy" decoding="async" onerror="auraImgFallback(this)">
              ${badge}${rankHTML}
            </div>
            <div class="dish-body p-4 sm:p-5">
              ${chips ? `<div class="mb-2 flex flex-wrap gap-1.5">${chips}</div>` : ''}
              <h3 class="dish-title text-lg sm:text-xl">${esc(name)}</h3>
              <p class="dish-desc mt-1.5 text-xs leading-relaxed line-clamp-2 sm:text-sm">${esc(desc)}</p>
              <div class="dish-foot mt-4 gap-2 pt-3">
                <span class="dish-price text-lg sm:text-xl">${money(item.price)}</span>
                <button type="button" class="btn-add" data-add="${esc(item.id)}" aria-label="${esc(t('menu.addAria', { name }))}">
                  ${icon('plus', 'h-3.5 w-3.5')}<span>${esc(t('menu.add'))}</span>
                </button>
              </div>
            </div>
          </div>
        </article>`;
    }

    if (view === 'list') {
      return `
        <article class="${wrapperCls} h-full" style="--rd:${delay}ms" data-category="${esc(item.category)}">
          <div class="dish-card dish-card--list flex flex-row items-center gap-3 p-2.5 sm:gap-4 sm:p-3.5">
            <div class="dish-thumb h-20 w-20 flex-shrink-0 rounded-xl sm:h-24 sm:w-24">
              <img src="${esc(item.image)}" alt="${esc(name)}" loading="lazy" decoding="async" class="h-full w-full object-cover" onerror="auraImgFallback(this)">
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <h3 class="dish-title truncate text-sm sm:text-base">${esc(name)}</h3>
                ${inlineBadge}
              </div>
              <p class="dish-desc mt-1 line-clamp-2 text-xs leading-relaxed sm:text-sm">${esc(desc)}</p>
              ${chips ? `<div class="mt-1.5 hidden flex-wrap gap-1 sm:flex">${chips}</div>` : ''}
            </div>
            <div class="flex flex-shrink-0 flex-col items-end gap-1.5 sm:gap-2">
              <span class="dish-price text-sm sm:text-lg">${money(item.price)}</span>
              <button type="button" class="btn-add btn-add--compact" data-add="${esc(item.id)}" aria-label="${esc(t('menu.addAria', { name }))}">
                ${icon('plus', 'h-3.5 w-3.5')}<span>${esc(t('menu.addShort'))}</span>
              </button>
            </div>
          </div>
        </article>`;
    }

    return `
      <article class="${wrapperCls} h-full" style="--rd:${delay}ms" data-category="${esc(item.category)}">
        <div class="dish-card">
          <div class="dish-media h-28 w-full sm:h-36 lg:h-40">
            <img src="${esc(item.image)}" alt="${esc(name)}" loading="lazy" decoding="async" onerror="auraImgFallback(this)">
            ${badge}
          </div>
          <div class="dish-body p-2.5 sm:p-4">
            ${chips ? `<div class="mb-1.5 hidden flex-wrap gap-1 sm:flex">${chips}</div>` : ''}
            <h3 class="dish-title line-clamp-1 text-sm sm:text-base">${esc(name)}</h3>
            <p class="dish-desc mt-1 line-clamp-2 text-xs leading-relaxed sm:mt-1.5">${esc(desc)}</p>
            <div class="dish-foot mt-2.5 gap-1.5 pt-2 sm:mt-3.5 sm:gap-2 sm:pt-3">
              <span class="dish-price text-sm sm:text-base">${money(item.price)}</span>
              <button type="button" class="btn-add btn-add--compact" data-add="${esc(item.id)}" aria-label="${esc(t('menu.addAria', { name }))}">
                ${icon('plus', 'h-3.5 w-3.5')}<span>${esc(t('menu.addShort'))}</span>
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderSignature(mode = 'static') {
    const grid = $('#signatureGrid');
    if (!grid) return;
    const picks = state.items.filter((i) => i.signature).slice(0, 3);
    grid.innerHTML = picks.map((item, i) => dishCard(item, { signature: true, rank: i + 1, mode, index: i })).join('');
    if (mode === 'initial') observeReveals(grid);
  }

  function syncMenuGridLayout() {
    const grid = $('#menuGrid');
    if (grid) grid.className = state.view === 'list' ? MENU_LIST_CLS : MENU_GRID_CLS;
    $$('#viewSwitcher .view-btn').forEach((btn) => {
      const active = btn.dataset.view === state.view;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function renderMenu(mode = 'static') {
    const grid = $('#menuGrid');
    const empty = $('#menuEmpty');
    if (!grid) return;
    syncMenuGridLayout();
    const list = state.filter === 'all' ? state.items : state.items.filter((i) => i.category === state.filter);
    grid.innerHTML = list.map((item, i) => dishCard(item, { mode, index: i, view: state.view })).join('');
    if (empty) empty.classList.toggle('hidden', list.length > 0);
    if (mode === 'initial') observeReveals(grid);
  }

  function setMenuView(view, opts = {}) {
    const next = view === 'list' ? 'list' : 'grid';
    if (next === state.view && !opts.force) return;
    state.view = next;
    try { localStorage.setItem(VIEW_STORAGE_KEY, next); } catch (e) { }
    syncMenuGridLayout();
    if (state.items.length) renderMenu(opts.mode || 'filter');
  }

  function setFilter(filter) {
    if (filter === state.filter) return;
    state.filter = filter;
    $$('#filterTabs .tab').forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    renderMenu('filter');
  }

  function initMenu() {
    try {
      const savedView = localStorage.getItem(VIEW_STORAGE_KEY);
      state.view = savedView === 'list' ? 'list' : 'grid';
    } catch (e) {
      state.view = 'grid';
    }
    syncMenuGridLayout();

    const switcher = $('#viewSwitcher');
    if (switcher) {
      switcher.addEventListener('click', (e) => {
        const btn = e.target.closest('.view-btn');
        if (btn) setMenuView(btn.dataset.view);
      });
    }

    const tabs = $('#filterTabs');
    tabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.tab');
      if (tab) setFilter(tab.dataset.filter);
    });

    tabs.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const all = $$('.tab', tabs);
      const idx = all.findIndex((el) => el === document.activeElement);
      if (idx < 0) return;
      const forward = (e.key === 'ArrowRight') !== I18n.isRTL;
      const next = all[(idx + (forward ? 1 : -1) + all.length) % all.length];
      next.focus();
      setFilter(next.dataset.filter);
      e.preventDefault();
    });
    $$('#filterTabs .tab').forEach((tab) => { tab.tabIndex = tab.classList.contains('is-active') ? 0 : -1; });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add]');
      if (!btn) return;
      flyToCart(btn);
      addToCart(btn.dataset.add);
      btn.classList.remove('is-added');
      void btn.offsetWidth;
      btn.classList.add('is-added');
      setTimeout(() => btn.classList.remove('is-added'), 700);
    });
  }

  function flyToCart(fromEl) {
    const target = $('#cartBtn');
    if (!target || !fromEl || reduceMotion || !fromEl.animate) return;
    const a = fromEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const sx = a.left + a.width / 2, sy = a.top + a.height / 2;
    const dx = (b.left + b.width / 2) - sx, dy = (b.top + b.height / 2) - sy;
    const dot = document.createElement('span');
    dot.className = 'fly-dot';
    dot.innerHTML = icon('cart', 'h-4 w-4');
    document.body.appendChild(dot);
    const anim = dot.animate([
      { transform: `translate(${sx}px, ${sy}px) scale(1)`, opacity: 1 },
      { transform: `translate(${sx + dx * 0.5}px, ${sy + dy * 0.5 - 40}px) scale(.9)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${sx + dx}px, ${sy + dy}px) scale(.45)`, opacity: .7 }
    ], { duration: 700, easing: 'cubic-bezier(.4,0,.2,1)' });
    anim.onfinish = () => {
      dot.remove();
      target.classList.remove('cart-pulse');
      void target.offsetWidth;
      target.classList.add('cart-pulse');
      setTimeout(() => target.classList.remove('cart-pulse'), 450);
    };
  }

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .map((l) => ({ id: String(l && l.id), qty: Math.floor(Number(l && l.qty)) }))
        .filter((l) => l.qty > 0);
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart)); } catch (e) { }
  }

  function sanitiseCart() {
    state.cart = state.cart
      .filter((l) => state.byId.has(l.id))
      .map((l) => ({ id: l.id, qty: Math.min(l.qty, MAX_QTY) }));
    saveCart();
  }

  const cartLines = () => state.cart.map((l) => ({ ...l, item: state.byId.get(l.id) })).filter((l) => l.item);
  const cartCount = () => state.cart.reduce((sum, l) => sum + l.qty, 0);
  const cartTotal = () => round2(cartLines().reduce((sum, l) => sum + l.item.price * l.qty, 0));

  function addToCart(id) {
    const item = state.byId.get(id);
    if (!item) return;
    const line = state.cart.find((l) => l.id === id);
    if (line) line.qty = Math.min(line.qty + 1, MAX_QTY);
    else state.cart.push({ id, qty: 1 });
    saveCart();
    renderCart({ bump: true });
    toast(t('toast.added', { name: loc(item.name) }));
  }

  function setQty(id, qty) {
    const idx = state.cart.findIndex((l) => l.id === id);
    if (idx < 0) return;
    if (qty <= 0) { state.cart.splice(idx, 1); }
    else { state.cart[idx].qty = Math.min(qty, MAX_QTY); }
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    const item = state.byId.get(id);
    setQty(id, 0);
    if (item) toast(t('toast.removed', { name: loc(item.name) }));
  }

  function clearCart() {
    if (!state.cart.length) return;
    state.cart = [];
    saveCart();
    renderCart();
    toast(t('toast.cleared'));
  }

  function renderCart(opts = {}) {
    const count = cartCount();
    const total = cartTotal();
    const lines = cartLines();

    const badge = $('#cartBadge');
    badge.textContent = count > 99 ? '99+' : String(count);
    badge.hidden = count === 0;
    if (opts.bump && count > 0) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }

    $('#cartCountLabel').textContent = count ? I18n.plural('cart.count', count) : '';
    $('#cartSubtotal').textContent = money(total);
    $('#cartTotal').textContent = money(total);
    $('#cartFooter').hidden = lines.length === 0;

    const active = document.activeElement;
    const activeRow = active && active.closest && active.closest('#cartBody') && active.dataset.action
      ? active.closest('[data-id]') : null;
    const focusKey = activeRow && activeRow.dataset.id
      ? { id: activeRow.dataset.id, action: active.dataset.action } : null;

    const body = $('#cartBody');
    if (!lines.length) {
      body.innerHTML = `
        <div class="flex h-full min-h-[18rem] flex-col items-center justify-center px-4 text-center">
          <span class="flex h-20 w-20 items-center justify-center rounded-full border border-gold-muted bg-gold/5 text-gold">${icon('cart', 'h-9 w-9')}</span>
          <p class="mt-6 font-display text-xl font-bold">${esc(t('cart.empty'))}</p>
          <p class="mt-2 max-w-[16rem] text-sm leading-relaxed text-mute">${esc(t('cart.emptyHint'))}</p>
          <button type="button" class="btn-outline mt-7 !py-2.5" data-action="browse">${esc(t('cart.browse'))}</button>
        </div>`;
      return;
    }

    body.innerHTML = lines.map(({ id, qty, item }) => {
      const name = loc(item.name);
      return `
        <div class="cart-item" data-id="${esc(id)}">
          <img src="${esc(item.image)}" alt="" loading="lazy" onerror="auraImgFallback(this)">
          <div class="min-w-0 flex-1">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-semibold leading-snug">${esc(name)}</h3>
              <button type="button" class="remove-btn" data-action="remove" aria-label="${esc(t('cart.remove', { name }))}">${icon('trash', 'h-[18px] w-[18px]')}</button>
            </div>
            <p class="mt-0.5 text-sm text-mute">${money(item.price)}</p>
            <div class="mt-3 flex items-center justify-between">
              <div class="qty">
                <button type="button" data-action="dec" aria-label="${esc(t('cart.decrease', { name }))}">${icon('minus', 'h-4 w-4')}</button>
                <output aria-live="polite">${qty}</output>
                <button type="button" data-action="inc" aria-label="${esc(t('cart.increase', { name }))}">${icon('plus', 'h-4 w-4')}</button>
              </div>
              <span class="font-bold text-gold">${money(item.price * qty)}</span>
            </div>
          </div>
        </div>`;
    }).join('');

    if (focusKey) {
      const target = $(`#cartBody [data-id="${CSS.escape(focusKey.id)}"] [data-action="${focusKey.action}"]`);
      if (target) target.focus();
    }
  }

  function openDrawer() {
    const drawer = $('#cartDrawer');
    if (drawer.classList.contains('open')) return;
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    $('#cartBackdrop').classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    overlays.add('drawer');
    syncBodyLock();
    setTimeout(() => $('#cartClose').focus({ preventScroll: true }), 60);
  }

  function closeDrawer(restoreFocus = true) {
    const drawer = $('#cartDrawer');
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    $('#cartBackdrop').classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlays.delete('drawer');
    syncBodyLock();
    if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function buildOrderMessage() {
    const lines = cartLines();
    const rows = lines.map((l, i) => `${i + 1}. ${loc(l.item.name)} × ${l.qty} — ${money(l.item.price * l.qty)}`);
    return [
      `*${t('wa.orderTitle')}*`,
      '',
      t('wa.greeting'),
      '',
      ...rows,
      '',
      '━━━━━━━━━━',
      `*${t('wa.total')}: ${money(cartTotal())}*`,
      '',
      t('wa.footer')
    ].join('\n');
  }

  function whatsappURL(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function openExternal(url) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function initCart() {
    state.cart = loadCart();

    $('#cartBtn').addEventListener('click', openDrawer);
    $('#cartClose').addEventListener('click', () => closeDrawer());
    $('#cartBackdrop').addEventListener('click', () => closeDrawer());
    $('#clearCart').addEventListener('click', clearCart);

    $('#cartBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      if (btn.dataset.action === 'browse') {
        closeDrawer(false);
        $('#menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      const row = btn.closest('[data-id]');
      if (!row) return;
      const id = row.dataset.id;
      const line = state.cart.find((l) => l.id === id);
      if (!line) return;
      if (btn.dataset.action === 'inc') setQty(id, line.qty + 1);
      else if (btn.dataset.action === 'dec') setQty(id, line.qty - 1);
      else if (btn.dataset.action === 'remove') removeFromCart(id);
    });

    $('#whatsappBtn').addEventListener('click', () => {
      if (!state.cart.length) { toast(t('toast.emptyCart')); return; }
      openExternal(whatsappURL(buildOrderMessage()));
    });

    window.addEventListener('storage', (e) => {
      if (e.key !== CART_STORAGE_KEY) return;
      state.cart = loadCart();
      sanitiseCart();
      renderCart();
    });
  }

  function syncThemeUI() {
    const isLight = state.theme === 'light';
    const nextIcon = isLight ? '#i-moon' : '#i-sun';
    const ariaText = t(isLight ? 'theme.toDark' : 'theme.toLight');
    const labelText = t(isLight ? 'theme.dark' : 'theme.light');

    const navBtn = $('#themeBtn');
    if (navBtn) {
      navBtn.setAttribute('aria-label', ariaText);
      const useEl = navBtn.querySelector('use');
      if (useEl) useEl.setAttribute('href', nextIcon);
    }

    const mobBtn = $('#mobileThemeBtn');
    if (mobBtn) {
      mobBtn.setAttribute('aria-label', ariaText);
      const useEl = mobBtn.querySelector('use');
      if (useEl) useEl.setAttribute('href', nextIcon);
    }
    const mobLabel = $('#mobileThemeLabel');
    if (mobLabel) mobLabel.textContent = labelText;
  }

  function applyTheme(theme, persist = true) {
    const next = theme === 'light' ? 'light' : 'dark';
    state.theme = next;
    document.documentElement.dataset.theme = next;
    const tc = $('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', next === 'light' ? '#FAF8F5' : '#0A0A0A');
    const cs = $('meta[name="color-scheme"]');
    if (cs) cs.setAttribute('content', next);
    if (persist) {
      try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch (e) { }
    }
    syncThemeUI();
  }

  function initTheme() {
    let saved = 'dark';
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') saved = stored;
    } catch (e) {
      saved = 'dark';
    }
    applyTheme(saved, false);

    const toggle = () => applyTheme(state.theme === 'light' ? 'dark' : 'light', true);
    const navBtn = $('#themeBtn');
    if (navBtn) navBtn.addEventListener('click', toggle);
    const mobBtn = $('#mobileThemeBtn');
    if (mobBtn) mobBtn.addEventListener('click', toggle);
  }

  function initNavigation() {
    const navbar = $('#navbar');
    const toggle = $('#mobileToggle');
    const menu = $('#mobileMenu');

    const setMenu = (open) => {
      menu.classList.toggle('open', open);
      navbar.classList.toggle('is-menu-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', t(open ? 'nav.closeMenu' : 'nav.openMenu'));
      toggle.setAttribute('data-i18n-aria', open ? 'nav.closeMenu' : 'nav.openMenu');
      toggle.firstElementChild.firstElementChild.setAttribute('href', open ? '#i-close' : '#i-menu');
      if (open) overlays.add('menu'); else overlays.delete('menu');
      syncBodyLock();
    };

    toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024) setMenu(false); });

    const onScroll = () => {
      navbar.classList.toggle('is-scrolled', window.scrollY > 24);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActiveNav('contact');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if ($('#resModal').classList.contains('open')) closeModal();
        else if ($('#cartDrawer').classList.contains('open')) closeDrawer();
        else if (menu.classList.contains('open')) { setMenu(false); toggle.focus(); }
      }
      if ($('#resModal').classList.contains('open')) trapFocus($('#resModal'), e);
      else if ($('#cartDrawer').classList.contains('open')) trapFocus($('#cartDrawer'), e);
    });

    $('#langBtn').addEventListener('click', () => I18n.toggle());

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActiveNav(entry.target.id); });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['home', 'menu', 'story', 'reviews', 'contact'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    }
  }

  function setActiveNav(id) {
    $$('.nav-link').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
  }

  let revealObserver = null;

  function observeReveals(root = document) {
    const targets = $$('.reveal:not(.in)', root);
    if (!revealObserver) { targets.forEach((el) => el.classList.add('in')); return; }
    targets.forEach((el) => {
      if (el.dataset.delay && !el.style.getPropertyValue('--rd')) el.style.setProperty('--rd', `${el.dataset.delay}ms`);
      revealObserver.observe(el);
    });
  }

  function initReveal() {
    if ('IntersectionObserver' in window && !reduceMotion) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    }
    observeReveals();
  }

  function readForm() {
    const f = $('#reserveForm');
    return {
      name: f.elements.name.value.trim().replace(/\s+/g, ' '),
      phone: normaliseDigits(f.elements.phone.value).trim(),
      date: f.elements.date.value,
      time: f.elements.time.value,
      guests: normaliseDigits(f.elements.guests.value).trim(),
      notes: f.elements.notes.value.trim()
    };
  }

  function validateField(field, v) {
    switch (field) {
      case 'name':
        if (!v.name) return 'err.nameRequired';
        if (v.name.length < 3) return 'err.nameShort';
        return '';
      case 'phone': {
        if (!v.phone) return 'err.phoneRequired';
        const compact = v.phone.replace(/[\s\-().]/g, '');
        return /^\+?\d{8,15}$/.test(compact) ? '' : 'err.phoneInvalid';
      }
      case 'date':
        if (!v.date) return 'err.dateRequired';
        return v.date < todayISO() ? 'err.datePast' : '';
      case 'time': {
        if (!v.time) return 'err.timeRequired';
        const allowed = $$('#resTime option').map((o) => o.value).filter(Boolean);
        if (!allowed.includes(v.time)) return 'err.timeRequired';
        if (v.date === todayISO()) {
          const now = new Date();
          const [h, m] = v.time.split(':').map(Number);
          if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) return 'err.timePast';
        }
        return '';
      }
      case 'guests':
        return GUEST_OPTIONS.includes(v.guests) ? '' : 'err.guestsInvalid';
      case 'notes':
        return v.notes.length > 300 ? 'err.notesLong' : '';
      default:
        return '';
    }
  }

  function showFieldError(field, key) {
    const form = $('#reserveForm');
    const input = form.elements[field];
    const slot = $(`[data-error-for="${field}"]`, form);
    if (key) state.formErrors[field] = key; else delete state.formErrors[field];
    slot.textContent = key ? t(key) : '';
    if (key) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', slot.id || (slot.id = `err-${field}`)); }
    else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); }
  }

  const FIELDS = ['name', 'phone', 'date', 'time', 'guests', 'notes'];

  function validateForm() {
    const v = readForm();
    let firstInvalid = null;
    FIELDS.forEach((field) => {
      const key = validateField(field, v);
      showFieldError(field, key);
      if (key && !firstInvalid) firstInvalid = field;
    });
    return { valid: !firstInvalid, firstInvalid, values: v };
  }

  function makeReference() {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const maxValid = 256 - (256 % alphabet.length);
    let out = '';

    if (window.crypto && window.crypto.getRandomValues) {
      const buf = new Uint8Array(1);
      while (out.length < 6) {
        window.crypto.getRandomValues(buf);
        if (buf[0] < maxValid) {
          out += alphabet[buf[0] % alphabet.length];
        }
      }
    } else {
      for (let i = 0; i < 6; i++) {
        out += alphabet[Math.floor(Math.random() * alphabet.length)];
      }
    }
    return `AUR-${out}`;
  }
  function formatGuests(val) {
    const s = String(val);
    if (s === '10+') return t('guests.plus');
    const n = Number(s);
    const label = I18n.plural('guests.count', n);
    return I18n.isRTL ? toArabicDigits(label) : label;
  }

  function renderGuestOptions() {
    const select = $('#resGuests');
    if (!select) return;
    Array.from(select.options).forEach((opt) => {
      opt.textContent = formatGuests(opt.value);
    });
  }

  function formatInputDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const locale = I18n.lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
    try {
      return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(y, m - 1, d));
    } catch (e) { return iso; }
  }

  function updateDateDisplay() {
    const dateInput = $('#resDate');
    const display = $('#resDateDisplay');
    if (!dateInput || !display) return;
    dateInput.dir = 'ltr';
    dateInput.lang = I18n.lang === 'en' ? 'en' : 'ar';
    if (dateInput.value) {
      display.textContent = formatInputDate(dateInput.value);
      display.classList.remove('is-placeholder');
    } else {
      display.textContent = t('res.datePh');
      display.classList.add('is-placeholder');
    }
  }

  function formatDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    const locale = I18n.lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
    try {
      return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(y, m - 1, d));
    } catch (e) { return iso; }
  }

  function renderSummary() {
    const r = state.lastReservation;
    if (!r) return;
    const rows = [
      [t('modal.ref'), `<span dir="ltr" class="font-display tracking-widest text-gold">${esc(r.ref)}</span>`],
      [t('res.name'), esc(r.name)],
      [t('res.phone'), `<span dir="ltr">${esc(r.phone)}</span>`],
      [t('res.date'), esc(formatDate(r.date))],
      [t('res.time'), `<span dir="ltr">${esc(r.time)}</span>`],
      [t('res.guests'), esc(formatGuests(r.guests))]
    ];
    if (r.notes) rows.push([t('res.notes'), esc(r.notes)]);
    $('#resSummary').innerHTML = rows.map(([k, v]) => `<div class="sum-row"><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('');
  }

  function openModal() {
    const modal = $('#resModal');
    lastFocus = document.activeElement;
    renderSummary();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    overlays.add('modal');
    syncBodyLock();
    setTimeout(() => $('#resDone').focus({ preventScroll: true }), 60);
  }

  function closeModal() {
    const modal = $('#resModal');
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    overlays.delete('modal');
    syncBodyLock();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function buildReservationMessage(r) {
    const lines = [
      `*${t('wa.resTitle')}*`,
      '',
      t('wa.resGreeting'),
      '',
      `${t('modal.ref')}: ${r.ref}`,
      `${t('res.name')}: ${r.name}`,
      `${t('res.phone')}: ${r.phone}`,
      `${t('res.date')}: ${formatDate(r.date)}`,
      `${t('res.time')}: ${r.time}`,
      `${t('res.guests')}: ${formatGuests(r.guests)}`
    ];
    if (r.notes) lines.push(`${t('wa.notes')}: ${r.notes}`);
    return lines.join('\n');
  }

  function initReservation() {
    const form = $('#reserveForm');
    const dateInput = $('#resDate');

    const refreshMinDate = () => dateInput.setAttribute('min', todayISO());
    refreshMinDate();
    renderGuestOptions();
    updateDateDisplay();
    dateInput.addEventListener('focus', refreshMinDate);
    dateInput.addEventListener('click', () => {
      try { if (dateInput.showPicker) dateInput.showPicker(); } catch (err) { }
    });
    dateInput.addEventListener('input', updateDateDisplay);
    dateInput.addEventListener('change', updateDateDisplay);

    FIELDS.forEach((field) => {
      const input = form.elements[field];
      input.addEventListener('blur', () => {
        if (input.value === '' && !state.formErrors[field] && field !== 'guests') return;
        showFieldError(field, validateField(field, readForm()));
      });
      const live = () => { if (state.formErrors[field]) showFieldError(field, validateField(field, readForm())); };
      input.addEventListener('input', live);
      input.addEventListener('change', () => {
        live();

        if (field === 'date' && state.formErrors.time) showFieldError('time', validateField('time', readForm()));
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { valid, firstInvalid, values } = validateForm();
      if (!valid) {
        form.elements[firstInvalid].focus();
        return;
      }
      state.lastReservation = {
        ref: makeReference(),
        name: values.name,
        phone: values.phone,
        date: values.date,
        time: values.time,
        guests: values.guests,
        notes: values.notes
      };
      form.reset();
      form.elements.guests.value = '2';
      updateDateDisplay();
      state.formErrors = {};
      FIELDS.forEach((f) => showFieldError(f, ''));
      openModal();
    });

    $('#resDone').addEventListener('click', closeModal);
    $('#resModal').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeModal(); });
    $('#resWhatsapp').addEventListener('click', () => {
      if (state.lastReservation) openExternal(whatsappURL(buildReservationMessage(state.lastReservation)));
    });
  }

  const REVIEWS_KEY = 'aura_reviews_v1';
  const MAX_USER_REVIEWS = 50;
  const REVIEW_SEED = {
    dist: [0, 1, 2, 15, 110]
  };
  const rv = { list: [], rating: 0, errors: {} };

  const fmtNum = (v) => {
    const s = String(v);
    return I18n.isRTL ? toArabicDigits(s).replace('.', '٫') : s;
  };

  function loadUserReviews() {
    try {
      const raw = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .map((r) => ({
          id: String((r && r.id) || ''),
          name: String((r && r.name) || '').slice(0, 40),
          rating: Math.round(Number(r && r.rating)),
          text: String((r && r.text) || '').slice(0, 400),
          date: String((r && r.date) || '')
        }))
        .filter((r) => r.name && r.text && r.rating >= 1 && r.rating <= 5)
        .slice(-MAX_USER_REVIEWS);
    } catch (e) {
      return [];
    }
  }

  function saveUserReviews() {
    try { localStorage.setItem(REVIEWS_KEY, JSON.stringify(rv.list)); } catch (e) { }
  }

  function renderRatings() {
    const dist = REVIEW_SEED.dist.slice();
    rv.list.forEach((r) => { dist[r.rating - 1] += 1; });
    const total = dist.reduce((a, b) => a + b, 0);
    const avg = dist.reduce((sum, c, i) => sum + c * (i + 1), 0) / total;
    const labelKey = avg >= 4.5 ? 'rv.l5' : avg >= 3.5 ? 'rv.l4' : avg >= 2.5 ? 'rv.l3' : avg >= 1.5 ? 'rv.l2' : 'rv.l1';

    $('#ratingScore').textContent = fmtNum(avg.toFixed(1));
    $('#ratingLabel').textContent = t(labelKey);
    const totalText = I18n.plural('rv.total', total);
    $('#ratingTotal').textContent = I18n.isRTL ? toArabicDigits(totalText) : totalText;
    $$('#ratingStars svg').forEach((s, i) => s.classList.toggle('is-off', i >= Math.round(avg)));

    for (let s = 5; s >= 1; s--) {
      const c = dist[s - 1];
      $(`[data-fill="${s}"]`).style.width = `${(c / total * 100).toFixed(1)}%`;
      $(`[data-count-for="${s}"]`).textContent = fmtNum(c);
    }
  }

  function userReviewCard(r, fresh) {
    const stars = [1, 2, 3, 4, 5]
      .map((i) => `<svg class="h-4 w-4${i > r.rating ? ' is-off' : ''}"><use href="#i-star"/></svg>`)
      .join('');
    let when = '';
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.date);
    if (m) {
      try {
        const locale = I18n.lang === 'ar' ? 'ar-u-nu-latn' : 'en-US';
        when = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' })
          .format(new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
      } catch (e) { when = r.date; }
    }
    return `
      <figure class="review-card${fresh ? ' menu-enter' : ''}" data-user-review="${esc(r.id)}">
        <div class="stars" role="img" aria-label="${esc(t('rv.starsAria', { n: r.rating }))}">${stars}</div>
        <blockquote class="mt-4 flex-1 break-words leading-relaxed text-ink/80">${esc(r.text)}</blockquote>
        <figcaption class="mt-6 border-t border-gold-muted pt-4">
          <span class="block break-words font-semibold text-ink">${esc(r.name)}</span>
          <span class="text-sm text-mute">${esc(when)}</span>
        </figcaption>
      </figure>`;
  }

  function renderUserReviews() {
    const list = $('#reviewList');
    if (!list) return;
    $$('[data-user-review]', list).forEach((el) => el.remove());
    list.insertAdjacentHTML('beforeend', rv.list.map((r) => userReviewCard(r, false)).join(''));
  }

  function renderReviews() {
    renderRatings();
    renderUserReviews();
    syncPickLabels();
    Object.entries(rv.errors).forEach(([field, key]) => {
      const slot = $(`[data-rv-error="${field}"]`);
      if (slot) slot.textContent = t(key);
    });
  }

  function syncPickLabels() {
    $$('#reviewPick button').forEach((b) => b.setAttribute('aria-label', t('rv.starsAria', { n: b.dataset.val })));
  }

  function setPick(n) {
    rv.rating = n;
    $$('#reviewPick button').forEach((b) => {
      const v = Number(b.dataset.val);
      b.classList.toggle('is-on', v <= n);
      b.setAttribute('aria-checked', String(v === n));
      b.tabIndex = (n ? v === n : v === 1) ? 0 : -1;
    });
  }

  function setRvError(field, key) {
    if (key) rv.errors[field] = key; else delete rv.errors[field];
    const slot = $(`[data-rv-error="${field}"]`);
    if (slot) slot.textContent = key ? t(key) : '';
    const input = field === 'name' ? $('#rvName') : field === 'text' ? $('#rvText') : null;
    if (input) { if (key) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
  }

  function initReviews() {
    const modal = $('#reviewModal');
    const form = $('#reviewForm');
    if (!modal || !form) return;

    rv.list = loadUserReviews();
    setPick(0);
    renderReviews();
    I18n.onChange(renderReviews);

    const open = () => {
      lastFocus = document.activeElement;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      overlays.add('review');
      syncBodyLock();
      setTimeout(() => $('#rvName').focus({ preventScroll: true }), 60);
    };
    const close = () => {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      overlays.delete('review');
      syncBodyLock();
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    $('#writeReview').addEventListener('click', open);
    $('#reviewClose').addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') close(); else trapFocus(modal, e);
    });

    const pick = $('#reviewPick');
    pick.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-val]');
      if (!b) return;
      setPick(Number(b.dataset.val));
      setRvError('rating', '');
    });
    pick.addEventListener('keydown', (e) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
      if (!keys.includes(e.key)) return;
      e.preventDefault();
      const forward = (e.key === 'ArrowRight' || e.key === 'ArrowDown') !== (I18n.isRTL && e.key.endsWith('t'));
      const next = Math.min(5, Math.max(1, (rv.rating || 0) + (forward ? 1 : -1)));
      setPick(next);
      setRvError('rating', '');
      const target = $(`#reviewPick button[data-val="${next}"]`);
      if (target) target.focus();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim().replace(/\s+/g, ' ');
      const text = form.elements.text.value.trim();
      const errs = {
        name: name.length < 2 ? 'rv.errName' : '',
        rating: rv.rating ? '' : 'rv.errRating',
        text: text.length < 5 ? 'rv.errText' : ''
      };
      Object.entries(errs).forEach(([f, k]) => setRvError(f, k));
      const first = ['name', 'rating', 'text'].find((f) => errs[f]);
      if (first) {
        if (first === 'rating') { const b = $('#reviewPick button[tabindex="0"]'); if (b) b.focus(); }
        else form.elements[first].focus();
        return;
      }

      const review = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        name: name.slice(0, 40),
        rating: rv.rating,
        text: text.slice(0, 400),
        date: todayISO()
      };
      rv.list.push(review);
      if (rv.list.length > MAX_USER_REVIEWS) rv.list.shift();
      saveUserReviews();
      renderRatings();
      renderUserReviews();

      form.reset();
      setPick(0);
      rv.errors = {};
      close();
      toast(t('rv.thanks'));
      const card = $(`[data-user-review="${CSS.escape(review.id)}"]`);
      if (card) card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    });
  }

  function onLanguageChange() {
    renderSignature('static');
    renderMenu('static');
    renderCart();
    renderGuestOptions();
    updateDateDisplay();
    Object.entries(state.formErrors).forEach(([field, key]) => {
      const slot = $(`[data-error-for="${field}"]`);
      if (slot) slot.textContent = t(key);
    });
    if ($('#resModal').classList.contains('open')) renderSummary();

    const toggle = $('#mobileToggle');
    toggle.setAttribute('aria-label', t(toggle.dataset.i18nAria));
    syncThemeUI();
  }

  async function init() {
    I18n.init();
    $('#year').textContent = new Date().getFullYear();

    initTheme();
    initNavigation();
    initReveal();
    initMenu();
    initCart();
    initReservation();
    initReviews();
    I18n.onChange(onLanguageChange);

    try {
      state.items = await MenuAPI.getItems();
      state.byId = new Map(state.items.map((item) => [item.id, item]));
      sanitiseCart();
      renderSignature('initial');
      renderMenu('initial');
    } catch (err) {
      console.error('[AURA] Failed to load menu', err);
      const grid = $('#menuGrid');
      if (grid) grid.innerHTML = `<p class="col-span-full text-center text-mute">${esc(t('menu.loadError'))}</p>`;
    }
    renderCart();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
