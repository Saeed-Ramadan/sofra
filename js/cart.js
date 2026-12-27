/**
 * إدارة سلة الطلبات ورقم الترابيزة وأكواد الخصم عبر localStorage
 */

const STORAGE_KEYS = {
  CART: 'sufra_cart_items',
  TABLE: 'sufra_table_number',
  LAST_ORDER: 'sufra_last_order',
};

function formatPrice(amount) {
  return `${Number(amount).toLocaleString('ar-EG')} ${RESTAURANT_CONFIG.currency}`;
}

function initTableNumber() {
  const params = new URLSearchParams(window.location.search);
  const urlTable = params.get('table');
  if (urlTable && /^\d+$/.test(urlTable.trim())) {
    localStorage.setItem(STORAGE_KEYS.TABLE, urlTable.trim());
    return urlTable.trim();
  }
  return localStorage.getItem(STORAGE_KEYS.TABLE) || '';
}

function setTableNumber(tableNum) {
  const cleaned = String(tableNum || '').trim();
  if (cleaned) {
    localStorage.setItem(STORAGE_KEYS.TABLE, cleaned);
  } else {
    localStorage.removeItem(STORAGE_KEYS.TABLE);
  }
}

function getTableNumber() {
  return localStorage.getItem(STORAGE_KEYS.TABLE) || '';
}

function renderHeaderTablePill(elementId = 'headerTablePill') {
  const el = document.getElementById(elementId);
  if (!el) return;
  const table = initTableNumber();
  if (table) {
    el.textContent = `ترابيزة ${table}`;
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
}

function buildCartItemKey(dishId, sizeId, addons, notes) {
  const addonIds = (addons || [])
    .map((a) => a.id)
    .sort()
    .join(',');
  const cleanNotes = (notes || '').trim();
  return `${dishId}__${sizeId || 'default'}__${addonIds}__${cleanNotes}`;
}

function addToCart({ dish, selectedSize, selectedAddons, quantity, notes }) {
  const cart = getCart();
  const sizeObj = selectedSize || null;
  const sizeId = sizeObj ? sizeObj.id : 'default';
  const sizeDelta = sizeObj ? sizeObj.priceDelta : 0;

  const key = buildCartItemKey(dish.id, sizeId, selectedAddons, notes);
  const addonsTotal = (selectedAddons || []).reduce((sum, a) => sum + a.price, 0);
  const unitPrice = dish.price + sizeDelta + addonsTotal;

  const existingIndex = cart.findIndex((item) => item.key === key);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      key,
      dishId: dish.id,
      name: dish.name,
      sizeLabel: sizeObj ? sizeObj.label : '',
      basePrice: dish.price + sizeDelta,
      addons: selectedAddons || [],
      unitPrice,
      quantity,
      notes: (notes || '').trim(),
    });
  }
  saveCart(cart);
}

function updateCartItemQty(key, delta) {
  const cart = getCart();
  const idx = cart.findIndex((item) => item.key === key);
  if (idx === -1) return cart;

  const nextQty = cart[idx].quantity + delta;
  if (nextQty <= 0) {
    cart.splice(idx, 1);
  } else {
    cart[idx].quantity = nextQty;
  }
  saveCart(cart);
  return cart;
}

function removeCartItem(key) {
  const cart = getCart().filter((item) => item.key !== key);
  saveCart(cart);
  return cart;
}

function clearCart() {
  localStorage.removeItem(STORAGE_KEYS.CART);
}

function getCartTotals() {
  const cart = getCart();
  return cart.reduce(
    (acc, item) => {
      acc.count += item.quantity;
      acc.total += item.unitPrice * item.quantity;
      return acc;
    },
    { count: 0, total: 0 }
  );
}

function evaluatePromoCode(code, subtotal) {
  const normalized = String(code || '').trim().toUpperCase();
  if (!normalized || !PROMO_CODES[normalized]) {
    return { valid: false, discount: 0, code: '', label: '' };
  }
  const promo = PROMO_CODES[normalized];
  let discount =
    promo.type === 'percent'
      ? Math.round((subtotal * promo.value) / 100)
      : promo.value;
  discount = Math.min(discount, subtotal);
  return { valid: true, discount, code: normalized, label: promo.label };
}

function saveLastOrder(order) {
  localStorage.setItem(STORAGE_KEYS.LAST_ORDER, JSON.stringify(order));
}

function getLastOrder() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LAST_ORDER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function showToast(message) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}
