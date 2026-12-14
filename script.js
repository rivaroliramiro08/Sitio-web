/* =========================================================
   CASA PAMPA — script principal
   ========================================================= */

'use strict';

/* ---------------------------------------------------------
   1. Datos del catálogo
   Para usar tus fotos: guardalas en /assets y poné la ruta en
   la propiedad `image` del producto. Ej: image: 'assets/pampa.jpg'
   Si `image` es null, se dibuja la botella ilustrada en CSS.
--------------------------------------------------------- */

const PRODUCTS = [
  {
    id: 'pampa-humeda',
    name: 'Pampa Húmeda',
    label: 'Pampa<br>Húmeda',
    family: 'Floral verde',
    category: 'florales',
    price: 68000,
    ml: 50,
    conc: 'Eau de Parfum',
    notes: ['Bergamota de Calabria', 'Jazmín del país', 'Vetiver'],
    desc: 'El campo después de la lluvia: tierra mojada, pasto alto y un jazmín que aparece recién al final. Fresca, limpia y un poco melancólica, como volver a un lugar que ya no existe igual.',
    badge: 'Más vendido',
    image: null,
    stock: 300,
    palette: { a: '#b9c78e', b: '#5a6a3d', cap: '#39412a', bg: '#e9ead9', glow: '#d9dfb9' }
  },
  {
    id: 'sal-del-plata',
    name: 'Sal del Plata',
    label: 'Sal del<br>Plata',
    family: 'Cítrico marino',
    category: 'citricos',
    price: 82000,
    ml: 50,
    conc: 'Eau de Parfum',
    notes: ['Pomelo rosado', 'Sal marina', 'Musgo'],
    desc: 'Un cítrico salado para el verano de la costa. Abre con pomelo rosado, se moja en sal marina y termina en un fondo de musgo que queda pegado a la piel como el aire de la playa.',
    badge: null,
    image: null,
    stock: 300,
    palette: { a: '#a8d5d8', b: '#4b7f8a', cap: '#223b40', bg: '#e0ecec', glow: '#c2e4e6' }
  },
  {
    id: 'noche-de-palermo',
    name: 'Noche de Palermo',
    label: 'Noche de<br>Palermo',
    family: 'Floral ambarado',
    category: 'florales',
    price: 96000,
    ml: 50,
    conc: 'Eau de Parfum',
    notes: ['Jazmín nocturno', 'Ámbar', 'Vainilla'],
    desc: 'Jazmín nocturno, ámbar y un rastro de vainilla. La fragancia de volver caminando a las tres de la mañana, con la ciudad todavía despierta y el perfume de las plantas en la vereda.',
    badge: null,
    image: null,
    stock: 300,
    palette: { a: '#d9a9b4', b: '#7a3d55', cap: '#3a1f2a', bg: '#f0e2e5', glow: '#e9c7d0' }
  },
  {
    id: 'palo-santo',
    name: 'Palo Santo',
    label: 'Palo<br>Santo',
    family: 'Amaderado ahumado',
    category: 'amaderados',
    price: 148000,
    ml: 100,
    conc: 'Eau de Parfum',
    notes: ['Palo santo del Chaco', 'Cedro', 'Pimienta negra'],
    desc: 'Humo dulce y madera. Palo santo del Chaco, cedro y una pizca de pimienta negra. Abriga sin gritar: es el perfume que te ponés cuando querés que el día baje un cambio.',
    badge: 'Favorito',
    image: null,
    stock: 300,
    palette: { a: '#d7b184', b: '#7d5428', cap: '#422b12', bg: '#f0e6d6', glow: '#e8d3b5' }
  },
  {
    id: 'jazmin-criollo',
    name: 'Jazmín Criollo',
    label: 'Jazmín<br>Criollo',
    family: 'Floral blanco',
    category: 'florales',
    price: 118000,
    ml: 100,
    conc: 'Eau de Parfum',
    notes: ['Jazmín del país', 'Neroli', 'Almizcle blanco'],
    desc: 'El jazmín del país en su versión más limpia: neroli, hoja de jazmín y almizcle blanco. Un floral que no empalaga y que se lleva igual de bien de día que a la noche.',
    badge: null,
    image: null,
    stock: 300,
    palette: { a: '#e7e0a2', b: '#8f9a4b', cap: '#394019', bg: '#eef0dd', glow: '#e7ecc3' }
  },
  {
    id: 'cuero-humo',
    name: 'Cuero & Humo',
    label: 'Cuero<br>& Humo',
    family: 'Cuero especiado',
    category: 'intensos',
    price: 198000,
    ml: 100,
    conc: 'Extrait de Parfum',
    notes: ['Cuero', 'Incienso', 'Tabaco'],
    desc: 'Cuero gastado, incienso y tabaco. Para noches largas y abrigos que guardan historias. Un extrait denso, oscuro y elegante, de esos que se quedan en el cuello de la camisa al día siguiente.',
    badge: null,
    image: null,
    stock: 300,
    palette: { a: '#b08a6a', b: '#4b3429', cap: '#241812', bg: '#e8ddd4', glow: '#d9c4b6' }
  },
  {
    id: 'limon-serrano',
    name: 'Limón Serrano',
    label: 'Limón<br>Serrano',
    family: 'Cítrico aromático',
    category: 'citricos',
    price: 46000,
    ml: 30,
    conc: 'Eau de Parfum',
    notes: ['Limón de Tucumán', 'Menta', 'Petit grain'],
    desc: 'Limón de Tucumán, menta y petit grain. Un chisperío de energía en 30 ml de bolsillo: para la mañana, para el viaje, para cuando necesitás empezar de nuevo a mitad del día.',
    badge: 'Nuevo',
    image: null,
    stock: 300,
    palette: { a: '#e8e08a', b: '#9aa52f', cap: '#3d4211', bg: '#f2f0d8', glow: '#eeedb7' }
  },
  {
    id: 'mburucuya',
    name: 'Mburucuyá',
    label: 'Mburu-<br>cuyá',
    family: 'Floral frutal',
    category: 'florales',
    price: 74000,
    ml: 50,
    conc: 'Eau de Parfum',
    notes: ['Maracuyá', 'Jazmín', 'Almizcle'],
    desc: 'Maracuyá, jazmín y un fondo de almizcle. Frutal, luminoso y un poco salvaje, como la planta que trepa el alambrado en Misiones y se llena de flores cuando nadie mira.',
    badge: null,
    image: null,
    stock: 300,
    palette: { a: '#e6c46f', b: '#a86c3c', cap: '#4b2b17', bg: '#f3e7d2', glow: '#efd9ae' }
  },
  {
    id: 'oro-de-salta',
    name: 'Oro de Salta',
    label: 'Oro de<br>Salta',
    family: 'Ambarado especiado',
    category: 'intensos',
    price: 480000,
    ml: 100,
    conc: 'Extrait de Parfum',
    notes: ['Azafrán', 'Palo santo', 'Ámbar'],
    desc: 'Azafrán, palo santo y ámbar. Nuestra fragancia más concentrada, macerada nueve meses y numerada a mano: 120 frascos por año. Un perfume para guardar, no para usar todos los días.',
    badge: 'Edición limitada',
    badgeGold: true,
    image: null,
    stock: 300,
    palette: { a: '#eac47e', b: '#a66d22', cap: '#2e3423', bg: '#f2e6cd', glow: '#f0d7a2' }
  }
];

const FREE_SHIPPING = 150000;
const STORAGE_KEY = 'casapampa-cart-v1';
const MAX_QTY = 9;

/* ---------------------------------------------------------
   Supabase
   Completá supabase-config.js con la URL y la anon key del
   proyecto. Si no está configurado (o falla la carga), el
   sitio sigue funcionando con los datos locales de arriba.
--------------------------------------------------------- */

const SUPABASE_CONFIG = window.CASAPAMPA_SUPABASE || {};
const SUPABASE_URL = String(SUPABASE_CONFIG.url || '').trim();
const SUPABASE_ANON_KEY = String(SUPABASE_CONFIG.anonKey || '').trim();

const SUPABASE_READY = Boolean(
  SUPABASE_URL
  && SUPABASE_ANON_KEY
  && !/TU-PROYECTO/i.test(SUPABASE_URL)
  && !/TU-ANON/i.test(SUPABASE_ANON_KEY)
  && window.supabase
  && typeof window.supabase.createClient === 'function'
);

const db = SUPABASE_READY
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

if (!db) {
  console.info('[Casa Pampa] Supabase sin configurar: se usan los datos locales de demostración.');
}

const SHIPPING = {
  retiro: { label: 'Retiro en showroom (Palermo)', cost: 0, time: 'Jueves a sábado, 12 a 19 h' },
  caba: { label: 'CABA · moto', cost: 7900, time: '24 a 48 h' },
  gba: { label: 'GBA · correo', cost: 9900, time: '2 a 3 días hábiles' },
  interior: { label: 'Interior del país · correo', cost: 13500, time: '3 a 6 días hábiles' },
  patagonia: { label: 'Patagonia · correo', cost: 15500, time: '5 a 8 días hábiles' }
};

const ZONES = {
  caba: { cost: 7900, time: '24 a 48 h' },
  gba: { cost: 9900, time: '2 a 3 días hábiles' },
  bsas: { cost: 11900, time: '3 a 5 días hábiles' },
  centro: { cost: 11900, time: '3 a 5 días hábiles' },
  cuyo: { cost: 12500, time: '4 a 6 días hábiles' },
  noa: { cost: 13500, time: '4 a 6 días hábiles' },
  nea: { cost: 13500, time: '4 a 7 días hábiles' },
  patagonia: { cost: 15500, time: '5 a 8 días hábiles' },
  tierra: { cost: 18000, time: '7 a 10 días hábiles' }
};

/* ---------------------------------------------------------
   2. Helpers
--------------------------------------------------------- */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

const money = (n) => '$' + Math.round(n).toLocaleString('es-AR');

const createOrderCode = () => {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `CP-${stamp}${random}`;
};

const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const BAG_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;

const EYE_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.8-6 10-6 10 6 10 6-3.8 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/></svg>`;

/* ---------------------------------------------------------
   3. Estado del carrito
--------------------------------------------------------- */

let cart = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  if (Array.isArray(saved)) {
    cart = saved
      .filter((item) => item && PRODUCTS.some((p) => p.id === item.id) && Number(item.qty) > 0)
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.id);
        const limit = Math.min(MAX_QTY, normalizeStock(product ? product.stock : 0));
        return { id: item.id, qty: Math.min(limit, Math.round(Number(item.qty))) };
      })
      .filter((item) => item.qty > 0);
  }
} catch (error) {
  cart = [];
}

let selectedShipping = 'caba';
let activeFilter = 'todos';
let currentProduct = null;
let lastFocused = null;
let checkoutLastFocused = null;
let checkoutSubmitting = false;
let toastTimer = null;

const cartEl = $('.cart');
const cartItemsEl = $('[data-cart-items]');
const cartShippingEl = $('#cart-shipping');
const gridEl = $('#product-grid');
const modalEl = $('#modal');
const toastEl = $('[data-toast]');
const mobileNav = $('#mobile-nav');
const reviewsGridEl = $('#reviews-grid');
const checkoutModalEl = $('#checkout-modal');
const checkoutFormEl = $('#checkout-form');
const checkoutSuccessEl = $('[data-checkout-success]');
const adminModalEl = $('#admin-modal');
const adminLoginForm = $('#admin-login-form');
const adminPanelEl = $('[data-admin-panel]');
const adminListEl = $('[data-admin-stock-list]');
const adminStatusEl = $('[data-admin-status]');
const adminMetaEl = $('[data-admin-meta]');
const adminLogoutBtn = $('[data-admin-logout]');

let adminUser = null;

/* ---------------------------------------------------------
   4. Render de productos
--------------------------------------------------------- */

function bottleMarkup(product, extraClass = '') {
  return `
    <div class="bottle ${extraClass}" style="--liquid-a:${product.palette.a};--liquid-b:${product.palette.b};--cap:${product.palette.cap};">
      <span class="bottle__cap"></span>
      <span class="bottle__collar"></span>
      <span class="bottle__body">
        <span class="bottle__liquid"></span>
        <span class="bottle__label">
          <em>Casa Pampa</em>
          <strong>${product.label}</strong>
          <small>${product.ml} ml</small>
        </span>
      </span>
    </div>`;
}

function mediaMarkup(product, eager = false) {
  if (product.image) {
    return `<img src="${product.image}" alt="${escapeHtml(product.name)}, ${product.conc} de ${product.ml} ml" ${eager ? '' : 'loading="lazy"'}>`;
  }
  return bottleMarkup(product);
}

function cardMarkup(product, index) {
  const badgeClass = product.badgeGold ? ' product__badge--gold' : '';
  const stock = normalizeStock(product.stock);
  const soldOut = stock <= 0;
  const stockClass = soldOut ? 'is-out' : stock <= 10 ? 'is-low' : '';
  return `
    <article class="product${soldOut ? ' is-soldout' : ''}" style="--i:${index};">
      <div class="product__media" style="--bg:${product.palette.bg};--glow:${product.palette.glow};">
        ${product.badge ? `<span class="product__badge${badgeClass}">${product.badge}</span>` : ''}
        <button class="product__quick" type="button" data-quick="${product.id}" aria-label="Ver la ficha de ${escapeHtml(product.name)}">${EYE_ICON}</button>
        ${mediaMarkup(product)}
      </div>
      <div class="product__body">
        <div class="product__meta">
          <span>${product.family}</span>
          <span>${product.ml} ml · ${product.conc.replace('Eau de Parfum', 'EDP').replace('Extrait de Parfum', 'Extrait')}</span>
        </div>
        <h3 class="product__name">${product.name}</h3>
        <p class="product__notes">${product.notes.join(' · ')}</p>
        <div class="product__foot">
          <div>
            <span class="product__price">${money(product.price)}</span>
            <span class="product__cuotas">3 cuotas sin interés</span>
            <span class="product__stock ${stockClass}">${stockLabel(stock)}</span>
          </div>
          <button class="product__add" type="button" data-add="${product.id}" aria-label="Agregar ${escapeHtml(product.name)} al carrito" ${soldOut ? 'disabled aria-disabled="true"' : ''}>${soldOut ? '—' : '+'}</button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  if (!gridEl) return;
  const list = activeFilter === 'todos'
    ? PRODUCTS
    : PRODUCTS.filter((product) => product.category === activeFilter);

  gridEl.innerHTML = list.map((product, index) => cardMarkup(product, index)).join('');
  observeReveals(gridEl);
}

/* ---------------------------------------------------------
   4.b Catálogo y reseñas desde Supabase
--------------------------------------------------------- */

function normalizeStock(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 300;
  return Math.max(0, Math.min(300, Math.round(n)));
}

function stockLabel(stock) {
  if (stock <= 0) return 'Sin stock';
  if (stock <= 10) return `Últimas ${stock} unidades`;
  return `Stock: ${stock} / 300`;
}

function mapProductRow(row) {
  let palette = row.palette;
  if (typeof palette === 'string') {
    try {
      palette = JSON.parse(palette);
    } catch (error) {
      palette = {};
    }
  }
  palette = palette || {};

  return {
    id: row.id,
    name: row.name,
    label: row.label,
    family: row.family,
    category: row.category,
    price: Number(row.price) || 0,
    ml: Number(row.ml) || 50,
    conc: row.conc || 'Eau de Parfum',
    notes: Array.isArray(row.notes) ? row.notes : [],
    desc: row.description || '',
    badge: row.badge || null,
    badgeGold: Boolean(row.badge_gold),
    image: row.image || null,
    stock: normalizeStock(row.stock),
    palette: {
      a: palette.a || '#d8c7a3',
      b: palette.b || '#8a6b3f',
      cap: palette.cap || '#3b2c1b',
      bg: palette.bg || '#efe7d8',
      glow: palette.glow || '#e8dcc4'
    }
  };
}

async function loadProductsFromDb() {
  if (!db) return;

  try {
    const { data, error } = await db
      .from('products')
      .select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true });

    if (error) throw error;
    if (!Array.isArray(data) || data.length === 0) return;

    PRODUCTS.splice(0, PRODUCTS.length, ...data.map(mapProductRow));

    // Si un producto guardado en el carrito ya no existe, lo sacamos.
    cart = cart.filter((item) => PRODUCTS.some((product) => product.id === item.id));
    saveCart();

    renderProducts();
    renderCart();
  } catch (error) {
    console.warn('[Casa Pampa] No se pudo cargar el catálogo desde Supabase.', error);
  }
}

function reviewMarkup(review) {
  const name = review.name || 'Cliente';
  const initials = review.initials
    || name.split(/\s+/).map((word) => word.charAt(0)).join('').slice(0, 2);
  const meta = [review.location, review.product].filter(Boolean).join(' · ');

  return `
    <blockquote class="review" data-reveal>
      <p class="review__text">“${escapeHtml(review.body || '')}”</p>
      <footer>
        <span class="review__avatar">${escapeHtml(initials.toUpperCase())}</span>
        <div><strong>${escapeHtml(name)}</strong><span>${escapeHtml(meta)}</span></div>
      </footer>
    </blockquote>`;
}

async function loadReviewsFromDb() {
  if (!db || !reviewsGridEl) return;

  try {
    const { data, error } = await db
      .from('reviews')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(6);

    if (error) throw error;
    if (!Array.isArray(data) || data.length === 0) return;

    reviewsGridEl.innerHTML = data.map(reviewMarkup).join('');
    observeReveals(reviewsGridEl);
  } catch (error) {
    console.warn('[Casa Pampa] No se pudieron cargar las reseñas desde Supabase.', error);
  }
}

/* ---------------------------------------------------------
   5. Carrito
--------------------------------------------------------- */

function cartCount() {
  return cart.reduce((total, item) => total + item.qty, 0);
}

function cartSubtotal() {
  return cart.reduce((total, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return product ? total + product.price * item.qty : total;
  }, 0);
}

function shippingCost() {
  if (!cart.length) return 0;
  if (cartSubtotal() >= FREE_SHIPPING) return 0;
  return SHIPPING[selectedShipping] ? SHIPPING[selectedShipping].cost : 0;
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    /* localStorage bloqueado: seguimos en memoria */
  }
}

function updateCounters() {
  const count = cartCount();
  $$('[data-cart-count]').forEach((el) => {
    el.textContent = count;
    el.classList.toggle('is-empty', count === 0);
  });
  $$('[data-cart-inline]').forEach((el) => {
    el.textContent = `(${count})`;
  });
}

function renderCart() {
  if (!cartEl || !cartItemsEl) return;

  cartEl.classList.toggle('is-empty', cart.length === 0);
  updateCounters();

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty__icon">${BAG_ICON}</span>
        <p>Tu carrito está vacío.</p>
        <a class="btn btn--dark" href="#coleccion" data-close-cart>Ver la colección</a>
      </div>`;
  } else {
    cartItemsEl.innerHTML = cart.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      return `
        <div class="cart-item">
          <div class="cart-item__thumb" style="--bg:${product.palette.bg};--glow:${product.palette.glow};">
            ${product.image ? `<img src="${product.image}" alt="${escapeHtml(product.name)}">` : bottleMarkup(product, 'bottle--thumb')}
          </div>
          <div class="cart-item__info">
            <p class="cart-item__family">${product.family} · ${product.ml} ml</p>
            <h3>${product.name}</h3>
            <div class="cart-item__bottom">
              <div class="qty">
                <button type="button" data-qty-minus="${product.id}" aria-label="Restar un ${escapeHtml(product.name)}">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-plus="${product.id}" aria-label="Sumar un ${escapeHtml(product.name)}">+</button>
              </div>
              <strong>${money(product.price * item.qty)}</strong>
            </div>
            <button type="button" class="cart-item__remove" data-remove="${product.id}">Quitar</button>
          </div>
        </div>`;
    }).join('');
  }

  const subtotal = cartSubtotal();
  const shipping = shippingCost();

  $('[data-subtotal]').textContent = money(subtotal);
  $('[data-shipping]').textContent = shipping === 0
    ? (selectedShipping === 'retiro' ? 'Sin cargo' : 'Gratis')
    : money(shipping);
  $('[data-total]').textContent = money(subtotal + shipping);

  if (cartShippingEl) {
    cartShippingEl.innerHTML = Object.entries(SHIPPING).map(([key, option]) => {
      const costLabel = option.cost === 0
        ? 'Sin cargo'
        : subtotal >= FREE_SHIPPING ? 'Gratis' : money(option.cost);
      return `<option value="${key}">${option.label} · ${costLabel}</option>`;
    }).join('');
    cartShippingEl.value = selectedShipping;
  }

  const shipMessage = $('[data-ship-message]');
  const shipBar = $('[data-ship-bar]');

  if (!shipMessage || !shipBar) return;

  if (cart.length === 0) {
    shipMessage.textContent = 'Envío gratis desde $150.000.';
    shipBar.style.width = '0%';
  } else if (subtotal >= FREE_SHIPPING) {
    shipMessage.textContent = '¡Envío gratis desbloqueado en todo el país!';
    shipBar.style.width = '100%';
  } else {
    shipMessage.textContent = `Te faltan ${money(FREE_SHIPPING - subtotal)} para el envío gratis.`;
    shipBar.style.width = `${Math.min(100, (subtotal / FREE_SHIPPING) * 100)}%`;
  }
}

function addToCart(id, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty = Math.min(MAX_QTY, existing.qty + qty);
  } else {
    cart.push({ id, qty: Math.min(MAX_QTY, qty) });
  }

  saveCart();
  renderCart();
  openCart();
  showToast(`${product.name} se sumó al carrito.`);
}

function changeQty(id, delta) {
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== id);
  } else {
    item.qty = Math.min(MAX_QTY, item.qty);
  }

  saveCart();
  renderCart();
}

function removeItem(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  cart = cart.filter((entry) => entry.id !== id);
  saveCart();
  renderCart();
  if (product) showToast(`${product.name} salió del carrito.`);
}

/* ---------------------------------------------------------
   6. Abrir / cerrar paneles
--------------------------------------------------------- */

function syncScrollLock() {
  const locked = document.body.classList.contains('cart-open')
    || document.body.classList.contains('modal-open')
    || document.body.classList.contains('checkout-open')
    || document.body.classList.contains('admin-open')
    || document.body.classList.contains('nav-open');
  document.body.classList.toggle('is-locked', locked);
}

function openCart() {
  if (!cartEl) return;
  lastFocused = document.activeElement;
  cartEl.removeAttribute('inert');
  document.body.classList.add('cart-open');
  cartEl.setAttribute('aria-hidden', 'false');
  syncScrollLock();
  window.setTimeout(() => {
    if (!document.body.classList.contains('cart-open')) return;
    const closeButton = $('.cart [data-close-cart]');
    if (closeButton) closeButton.focus({ preventScroll: true });
  }, 280);
}

function closeCart() {
  if (!document.body.classList.contains('cart-open')) return;
  document.body.classList.remove('cart-open');
  if (cartEl) {
    cartEl.setAttribute('aria-hidden', 'true');
    cartEl.setAttribute('inert', '');
  }
  syncScrollLock();
  if (lastFocused && document.contains(lastFocused)) {
    lastFocused.focus({ preventScroll: true });
  }
}

function openModal(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product || !modalEl) return;

  currentProduct = product;
  lastFocused = document.activeElement;

  const media = $('[data-modal-media]');
  media.style.background = `radial-gradient(120% 100% at 50% 0%, ${product.palette.glow} 0%, ${product.palette.bg} 60%, #fcfaf4 100%)`;
  media.innerHTML = mediaMarkup(product, true);

  const stock = normalizeStock(product.stock);
  const soldOut = stock <= 0;

  $('[data-modal-family]').textContent = `${product.family} · ${product.conc} · ${product.ml} ml`;
  $('[data-modal-name]').textContent = product.name;
  $('[data-modal-desc]').textContent = product.desc;
  $('[data-modal-price]').textContent = money(product.price);
  $('[data-modal-meta]').textContent = `${product.ml} ml · ${stockLabel(stock)} · Envío gratis desde $150.000`;

  const noteLabels = ['Salida', 'Corazón', 'Fondo'];
  $('[data-modal-notes]').innerHTML = product.notes.map((note, index) => (
    `<li><span>${noteLabels[index] || 'Nota'}</span>${note}</li>`
  )).join('');

  const modalAdd = $('[data-modal-add]');
  if (modalAdd) {
    modalAdd.disabled = soldOut;
    modalAdd.innerHTML = soldOut ? 'Sin stock' : 'Agregar al carrito <span class="arrow">→</span>';
  }

  modalEl.removeAttribute('inert');
  document.body.classList.add('modal-open');
  modalEl.setAttribute('aria-hidden', 'false');
  syncScrollLock();

  window.setTimeout(() => {
    if (!document.body.classList.contains('modal-open')) return;
    const closeButton = $('.modal__close');
    if (closeButton) closeButton.focus({ preventScroll: true });
  }, 200);
}

function closeModal() {
  if (!document.body.classList.contains('modal-open')) return;
  document.body.classList.remove('modal-open');
  if (modalEl) {
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.setAttribute('inert', '');
  }
  syncScrollLock();
  if (lastFocused && document.contains(lastFocused)) {
    lastFocused.focus({ preventScroll: true });
  }
}

function syncCheckoutRequirements() {
  const isPickup = selectedShipping === 'retiro';
  ['#co-province', '#co-city', '#co-address'].forEach((selector) => {
    const field = $(selector);
    if (field) field.required = !isPickup;
  });
}

function openCheckout() {
  if (!checkoutModalEl) return;
  if (cart.length === 0) {
    showToast('Tu carrito está vacío.');
    return;
  }

  checkoutLastFocused = document.activeElement;
  closeCart();

  
/* ---------------------------------------------------------
   8.c Admin: login y stock
--------------------------------------------------------- */

if (adminLoginForm) {
  adminLoginForm.addEventListener('submit', handleAdminLogin);
}

if (adminLogoutBtn) {
  adminLogoutBtn.addEventListener('click', handleAdminLogout);
}

document.addEventListener('click', (event) => {
  const saveBtn = event.target.closest('[data-save-stock]');
  if (saveBtn) {
    saveProductStock(saveBtn.dataset.saveStock);
  }
});

if (checkoutFormEl) {
    checkoutFormEl.reset();
    checkoutFormEl.hidden = false;
  }
  if (checkoutSuccessEl) {
    checkoutSuccessEl.hidden = true;
    checkoutSuccessEl.innerHTML = '';
  }

  const summary = $('[data-checkout-summary]');
  if (summary) {
    const count = cartCount();
    const method = SHIPPING[selectedShipping] ? SHIPPING[selectedShipping].label : 'Envío';
    summary.textContent = `${count} ${count === 1 ? 'producto' : 'productos'} · ${money(cartSubtotal() + shippingCost())} · ${method}`;
  }

  syncCheckoutRequirements();

  checkoutModalEl.removeAttribute('inert');
  document.body.classList.add('checkout-open');
  checkoutModalEl.setAttribute('aria-hidden', 'false');
  syncScrollLock();

  window.setTimeout(() => {
    if (!document.body.classList.contains('checkout-open')) return;
    const firstField = $('#co-name');
    if (firstField) firstField.focus({ preventScroll: true });
  }, 250);
}

function closeCheckout() {
  if (!document.body.classList.contains('checkout-open')) return;
  document.body.classList.remove('checkout-open');
  if (checkoutModalEl) {
    checkoutModalEl.setAttribute('aria-hidden', 'true');
    checkoutModalEl.setAttribute('inert', '');
  }
  syncScrollLock();
  if (checkoutLastFocused && document.contains(checkoutLastFocused)) {
    checkoutLastFocused.focus({ preventScroll: true });
  }
}

/* ---------------------------------------------------------
   Admin / Stock
--------------------------------------------------------- */

function setAdminStatus(message, isError = false) {
  if (!adminStatusEl) return;
  adminStatusEl.textContent = message || '';
  adminStatusEl.classList.toggle('is-error', Boolean(isError));
}

function renderAdminStock() {
  if (!adminListEl) return;
  adminListEl.innerHTML = PRODUCTS.map((product) => {
    const stock = normalizeStock(product.stock);
    return `
      <div class="admin-stock-row" data-stock-row="${product.id}">
        <div class="admin-stock-row__info">
          <strong>${escapeHtml(product.name)}</strong>
          <span>${product.ml} ml · ${escapeHtml(product.family)}</span>
        </div>
        <div class="admin-stock-row__controls">
          <label class="sr-only" for="stock-${product.id}">Stock de ${escapeHtml(product.name)}</label>
          <input id="stock-${product.id}" class="admin-stock-input" type="number" min="0" max="300" step="1" value="${stock}">
          <button class="btn btn--dark admin-stock-save" type="button" data-save-stock="${product.id}">Guardar</button>
        </div>
      </div>`;
  }).join('');
}

async function refreshAdminSession() {
  if (!db) {
    adminUser = null;
    return null;
  }
  const { data } = await db.auth.getSession();
  adminUser = data && data.session ? data.session.user : null;
  return adminUser;
}

async function isCurrentUserAdmin() {
  if (!db || !adminUser) return false;
  const { data, error } = await db
    .from('admins')
    .select('user_id')
    .eq('user_id', adminUser.id)
    .maybeSingle();
  if (error) return false;
  return Boolean(data);
}

async function syncAdminUI() {
  if (!adminLoginForm || !adminPanelEl) return;
  await refreshAdminSession();

  if (!adminUser) {
    adminLoginForm.hidden = false;
    adminPanelEl.hidden = true;
    if (adminLogoutBtn) adminLogoutBtn.hidden = true;
    if (adminMetaEl) adminMetaEl.textContent = '';
    setAdminStatus('');
    return;
  }

  const allowed = await isCurrentUserAdmin();
  if (!allowed) {
    adminLoginForm.hidden = true;
    adminPanelEl.hidden = true;
    if (adminLogoutBtn) adminLogoutBtn.hidden = false;
    if (adminMetaEl) adminMetaEl.textContent = adminUser.email || '';
    setAdminStatus('Ingresaste, pero este usuario no tiene permisos de administrador. Pedile al dueño que te agregue en la tabla "admins" de Supabase.', true);
    return;
  }

  adminLoginForm.hidden = true;
  adminPanelEl.hidden = false;
  if (adminLogoutBtn) adminLogoutBtn.hidden = false;
  if (adminMetaEl) adminMetaEl.textContent = `Sesión: ${adminUser.email || 'administrador'}`;
  setAdminStatus('Podés cambiar el stock (0 a 300) y guardar.');
  renderAdminStock();
}

async function openAdmin() {
  if (!adminModalEl) return;
  if (!db) {
    showToast('Configurá Supabase para usar el panel de administración.');
    return;
  }
  lastFocused = document.activeElement;
  adminModalEl.removeAttribute('inert');
  document.body.classList.add('admin-open');
  adminModalEl.setAttribute('aria-hidden', 'false');
  syncScrollLock();
  await syncAdminUI();
  window.setTimeout(() => {
    if (!document.body.classList.contains('admin-open')) return;
    const target = adminLoginForm && !adminLoginForm.hidden ? $('#admin-email') : adminModalEl.querySelector('[data-close-admin]');
    if (target) target.focus({ preventScroll: true });
  }, 150);
}

function closeAdmin() {
  if (!document.body.classList.contains('admin-open')) return;
  document.body.classList.remove('admin-open');
  if (adminModalEl) {
    adminModalEl.setAttribute('aria-hidden', 'true');
    adminModalEl.setAttribute('inert', '');
  }
  syncScrollLock();
  if (lastFocused && document.contains(lastFocused)) {
    lastFocused.focus({ preventScroll: true });
  }
}

async function handleAdminLogin(event) {
  event.preventDefault();
  if (!db || !adminLoginForm) return;
  if (!adminLoginForm.checkValidity()) {
    adminLoginForm.reportValidity();
    return;
  }
  const email = ($('#admin-email')?.value || '').trim();
  const password = ($('#admin-password')?.value || '').trim();
  const submit = adminLoginForm.querySelector('button[type="submit"]');
  if (submit) submit.disabled = true;
  setAdminStatus('Ingresando...');

  const { error } = await db.auth.signInWithPassword({ email, password });
  if (submit) submit.disabled = false;

  if (error) {
    console.error('[Casa Pampa] Login admin falló.', error);
    setAdminStatus('No se pudo iniciar sesión. Revisá el email y la contraseña.', true);
    return;
  }

  adminLoginForm.reset();
  await syncAdminUI();
  showToast('Sesión iniciada.');
}

async function handleAdminLogout() {
  if (!db) return;
  await db.auth.signOut();
  adminUser = null;
  await syncAdminUI();
  showToast('Sesión cerrada.');
}

async function saveProductStock(id) {
  if (!db) return;
  const input = document.getElementById(`stock-${id}`);
  if (!input) return;
  const value = Math.max(0, Math.min(300, Math.round(Number(input.value))));
  input.value = String(value);

  const btn = document.querySelector(`[data-save-stock="${id}"]`);
  if (btn) btn.disabled = true;
  setAdminStatus('Guardando stock...');

  const { error } = await db
    .from('products')
    .update({ stock: value })
    .eq('id', id);

  if (btn) btn.disabled = false;

  if (error) {
    console.error('[Casa Pampa] No se pudo actualizar stock.', error);
    setAdminStatus('No se pudo guardar. Verificá que tu usuario sea administrador y que hayas ejecutado el SQL de stock/admin en Supabase.', true);
    showToast('No se pudo guardar el stock.');
    return;
  }

  const product = PRODUCTS.find((p) => p.id === id);
  if (product) product.stock = value;
  renderProducts();
  renderCart();
  renderAdminStock();
  setAdminStatus(`Stock de ${product ? product.name : id} actualizado a ${value}.`);
  showToast('Stock actualizado.');
}

function toggleNav() {
  const isOpen = document.body.classList.toggle('nav-open');
  if (mobileNav) {
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) {
      mobileNav.removeAttribute('inert');
    } else {
      mobileNav.setAttribute('inert', '');
    }
  }
  $$('[data-nav-toggle]').forEach((button) => {
    button.setAttribute('aria-expanded', String(isOpen));
    if (!(button.closest('.mobile-nav__head'))) {
      button.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    }
  });
  syncScrollLock();
}

function closeNav() {
  if (!document.body.classList.contains('nav-open')) return;
  document.body.classList.remove('nav-open');
  if (mobileNav) {
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileNav.setAttribute('inert', '');
  }
  $$('[data-nav-toggle]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
  syncScrollLock();
}

/* ---------------------------------------------------------
   7. Toast
--------------------------------------------------------- */

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 3400);
}

/* ---------------------------------------------------------
   8. Eventos generales
--------------------------------------------------------- */

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const quickButton = event.target.closest('[data-quick]');
  if (quickButton) {
    openModal(quickButton.dataset.quick);
    return;
  }

  const openCartButton = event.target.closest('[data-open-cart]');
  if (openCartButton) {
    openCart();
    return;
  }

  const closeCartButton = event.target.closest('[data-close-cart]');
  if (closeCartButton) {
    closeCart();
    return;
  }

  const plusButton = event.target.closest('[data-qty-plus]');
  if (plusButton) {
    changeQty(plusButton.dataset.qtyPlus, 1);
    return;
  }

  const minusButton = event.target.closest('[data-qty-minus]');
  if (minusButton) {
    changeQty(minusButton.dataset.qtyMinus, -1);
    return;
  }

  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    removeItem(removeButton.dataset.remove);
    return;
  }

  const closeModalButton = event.target.closest('[data-close-modal]');
  if (closeModalButton) {
    closeModal();
    return;
  }

  const modalAddButton = event.target.closest('[data-modal-add]');
  if (modalAddButton) {
    if (currentProduct) {
      closeModal();
      addToCart(currentProduct.id);
    }
    return;
  }

  const checkoutButton = event.target.closest('[data-checkout]');
  if (checkoutButton) {
    openCheckout();
    return;
  }

  const closeCheckoutButton = event.target.closest('[data-close-checkout]');
  if (closeCheckoutButton) {
    closeCheckout();
    return;
  }

  const openAdminButton = event.target.closest('[data-open-admin]');
  if (openAdminButton) {
    openAdmin();
    return;
  }

  const closeAdminButton = event.target.closest('[data-close-admin]');
  if (closeAdminButton) {
    closeAdmin();
    return;
  }

  if (event.target.closest('[data-nav-link]')) {
    closeNav();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (document.body.classList.contains('admin-open')) {
    closeAdmin();
  } else if (document.body.classList.contains('checkout-open')) {
    closeCheckout();
  } else if (document.body.classList.contains('modal-open')) {
    closeModal();
  } else if (document.body.classList.contains('cart-open')) {
    closeCart();
  } else if (document.body.classList.contains('nav-open')) {
    closeNav();
  }
});

if (cartShippingEl) {
  cartShippingEl.addEventListener('change', () => {
    selectedShipping = cartShippingEl.value;
    renderCart();
  });
}

$$('[data-nav-toggle]').forEach((button) => {
  button.addEventListener('click', toggleNav);
});

$$('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    $$('[data-filter]').forEach((chip) => chip.classList.toggle('is-active', chip === button));
    renderProducts();
  });
});

const newsletterForm = $('[data-newsletter]');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const input = $('#email');
    const email = input ? input.value.trim() : '';

    if (!email || !input.checkValidity()) {
      showToast('Revisá el mail: parece incompleto.');
      if (input) input.focus();
      return;
    }

    if (!db) {
      showToast('Falta conectar Supabase. Revisá supabase-config.js.');
      return;
    }

    const submitButton = newsletterForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;

    const { error } = await db.from('subscribers').insert({ email });

    if (submitButton) submitButton.disabled = false;

    if (error && error.code !== '23505') {
      console.error('[Casa Pampa] No se pudo guardar el suscriptor.', error);
      showToast('No pudimos guardar tu mail. Probá de nuevo en un rato.');
      return;
    }

    newsletterForm.innerHTML = `<p class="newsletter__ok">Listo. Te mandamos el cupón de 10 % a <strong>${escapeHtml(email)}</strong>. Revisá spam si no aparece.</p>`;
    showToast(error ? 'Ya estabas en la carta de Casa Pampa.' : 'Te sumaste a la carta de Casa Pampa.');
  });
}

/* ---------------------------------------------------------
   8.b Checkout: guardar pedido en Supabase
--------------------------------------------------------- */

if (checkoutFormEl) {
  checkoutFormEl.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (checkoutSubmitting || cart.length === 0) return;

    if (!checkoutFormEl.checkValidity()) {
      checkoutFormEl.reportValidity();
      return;
    }

    if (!db) {
      showToast('Falta conectar Supabase. Revisá supabase-config.js.');
      return;
    }

    const value = (selector) => {
      const field = $(selector);
      return field ? field.value.trim() : '';
    };

    const name = value('#co-name');
    const email = value('#co-email').toLowerCase();
    const phone = value('#co-phone');
    const province = value('#co-province');
    const city = value('#co-city');
    const address = value('#co-address');
    const zip = value('#co-zip');

    const subtotal = cartSubtotal();
    const shipping = shippingCost();
    const total = subtotal + shipping;
    const method = SHIPPING[selectedShipping];
    const code = createOrderCode();

    const items = cart.map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      return {
        id: item.id,
        name: product ? product.name : item.id,
        qty: item.qty,
        price: product ? product.price : 0,
        subtotal: product ? product.price * item.qty : 0
      };
    });

    const submitButton = checkoutFormEl.querySelector('[data-checkout-submit]');
    const originalLabel = submitButton ? submitButton.innerHTML : '';
    checkoutSubmitting = true;
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Registrando…';
    }

    const paymentMethod = value('#co-payment');
    const paymentLabels = {
      mercadopago: 'Mercado Pago (tarjeta o dinero en cuenta)',
      transferencia: 'Transferencia bancaria',
      efectivo: 'Efectivo al retirar'
    };
    const paymentLabel = paymentLabels[paymentMethod] || paymentMethod;

    // Intentamos usar la función segura (descuenta stock). Si no existe aún,
    // hacemos un insert simple para no romper la compra.
    let orderError = null;
    let rpcUsed = false;

    const rpcPayload = {
      p_code: code,
      p_customer_name: name,
      p_email: email,
      p_phone: phone || null,
      p_province: province || null,
      p_city: city || null,
      p_address: address || null,
      p_zip: zip || null,
      p_shipping_method: selectedShipping,
      p_shipping_label: method ? method.label : null,
      p_subtotal: subtotal,
      p_shipping_cost: shipping,
      p_total: total,
      p_items: items.map((it) => ({ id: it.id, qty: it.qty })),
      p_payment_method: paymentMethod,
      p_payment_status: 'pendiente'
    };

    const rpc = await db.rpc('place_order', rpcPayload);
    if (rpc.error) {
      // Si la función no existe todavía, fallback al insert directo.
      const msg = String(rpc.error.message || '').toLowerCase();
      const missingRpc = rpc.error.code === 'PGRST202' || (msg.includes('function') && msg.includes('place_order'));
      if (missingRpc) {
        const fallback = await db.from('orders').insert({
          code,
          customer_name: name,
          email,
          phone: phone || null,
          province: province || null,
          city: city || null,
          address: address || null,
          zip: zip || null,
          shipping_method: selectedShipping,
          shipping_label: method ? method.label : null,
          subtotal,
          shipping_cost: shipping,
          total,
          items,
          payment_method: paymentMethod,
          payment_status: 'pendiente'
        });
        orderError = fallback.error;
      } else {
        orderError = rpc.error;
      }
    } else {
      rpcUsed = true;
    }

    checkoutSubmitting = false;
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.innerHTML = originalLabel;
    }

    if (orderError) {
      console.error('[Casa Pampa] No se pudo registrar el pedido.', orderError);
      const msg = String(orderError.message || '');
      if (/stock/i.test(msg)) {
        showToast(msg);
        await loadProductsFromDb();
      } else {
        showToast('No pudimos registrar el pedido. Probá de nuevo.');
      }
      return;
    }

    cart = [];
    saveCart();
    renderCart();
    if (rpcUsed) loadProductsFromDb();

    const payNote = paymentMethod === 'transferencia'
      ? '<p><strong>Pago por transferencia:</strong> te enviamos el alias/CBU y el monto exacto a tu mail para que puedas transferir.</p>'
      : paymentMethod === 'efectivo'
        ? '<p><strong>Pago en efectivo:</strong> abonás al retirar en el showroom (Gorriti 4800, Palermo).</p>'
        : '<p><strong>Pago con Mercado Pago:</strong> te enviamos el link de pago (tarjeta, débito o dinero en cuenta) a tu mail.</p>';

    checkoutFormEl.hidden = true;
    if (checkoutSuccessEl) {
      checkoutSuccessEl.hidden = false;
      checkoutSuccessEl.innerHTML = `
        <p class="eyebrow">Pedido registrado</p>
        <h3 class="display">¡Gracias, ${escapeHtml(name.split(' ')[0])}!</h3>
        <p>Guardamos tu pedido <strong>${code}</strong> por ${escapeHtml(money(total))}.</p>
        ${payNote}
        <p class="checkout__small">Te escribimos a ${escapeHtml(email)} para coordinar el pago y la entrega. Método: ${escapeHtml(paymentLabel)}.</p>
        <span class="checkout__code">${code}</span>
        <button class="btn btn--dark btn--block" type="button" data-close-checkout>Cerrar</button>`;
      const closeButton = checkoutSuccessEl.querySelector('[data-close-checkout]');
      if (closeButton) closeButton.focus({ preventScroll: true });
    }

    showToast(`Pedido ${code} registrado.`);
  });
}

/* ---------------------------------------------------------
   9. Calculadora de envíos
--------------------------------------------------------- */

const shippingForm = $('#shipping-form');
if (shippingForm) {
  shippingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const province = $('#province').value;
    const zip = $('#zip').value.trim();
    const estimate = $('[data-estimate]');

    if (!province) {
      estimate.innerHTML = '<p>Elegí una provincia para calcular el envío.</p>';
      $('#province').focus();
      return;
    }

    const zone = ZONES[province];
    const free = cartSubtotal() >= FREE_SHIPPING;

    estimate.innerHTML = `
      <span class="estimate__label">${zip ? `CP ${escapeHtml(zip)} · ` : ''}Envío estimado</span>
      <strong>${free ? 'Gratis' : money(zone.cost)}</strong>
      <span>Llega en ${zone.time}</span>
      <em class="${free ? '' : 'is-muted'}">${free ? 'Tu carrito ya supera los $150.000.' : 'Gratis en compras desde $150.000.'}</em>`;
  });
}

/* ---------------------------------------------------------
   10. Detalles de la interfaz
--------------------------------------------------------- */

const headerEl = $('#header');
if (headerEl) {
  const onScroll = () => headerEl.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

const announcements = [
  'Envío gratis desde $150.000 · 3 cuotas sin interés',
  'Retiro sin cargo en Palermo · Jueves a sábado',
  'Set de descubrimiento: 5 muestras por $24.000'
];

const announcementEl = $('#announcement-text');
if (announcementEl && !prefersReducedMotion) {
  let announcementIndex = 0;
  window.setInterval(() => {
    announcementEl.classList.add('is-fading');
    window.setTimeout(() => {
      announcementIndex = (announcementIndex + 1) % announcements.length;
      announcementEl.textContent = announcements[announcementIndex];
      announcementEl.classList.remove('is-fading');
    }, 320);
  }, 4800);
}

let revealObserver = null;

function observeReveals(root = document) {
  const targets = $$('[data-reveal]', root).filter((el) => !el.classList.contains('is-visible'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -50px 0px' });
  }

  targets.forEach((el) => revealObserver.observe(el));
}

/* ---------------------------------------------------------
   11. Inicio
--------------------------------------------------------- */

renderProducts();
renderCart();
observeReveals();

/* Datos remotos: si Supabase está configurado, reemplazan
   el catálogo y las reseñas locales sin bloquear el render. */
loadProductsFromDb();
loadReviewsFromDb();
