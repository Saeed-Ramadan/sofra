/**
 * منطق صفحة السلة وإدخال البيانات والدفع وكود الخصم (checkout.html)
 */

(function () {
  renderHeaderTablePill();

  const emptyState = document.getElementById('emptyCartState');
  const checkoutGrid = document.getElementById('checkoutGrid');
  const cartItemsList = document.getElementById('cartItemsList');
  const upsellBox = document.getElementById('upsellBox');
  const upsellStrip = document.getElementById('upsellStrip');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const discountRow = document.getElementById('discountRow');
  const checkoutDiscount = document.getElementById('checkoutDiscount');

  const promoInput = document.getElementById('promoCodeInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const promoAppliedBadge = document.getElementById('promoAppliedBadge');
  const promoError = document.getElementById('promoError');

  const form = document.getElementById('checkoutForm');
  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const tableInput = document.getElementById('tableNumber');
  const walletBox = document.getElementById('walletBox');
  const walletProviderLabel = document.getElementById('walletProviderLabel');
  const walletNumberDisplay = document.getElementById('walletNumberDisplay');
  const copyWalletBtn = document.getElementById('copyWalletBtn');
  const walletSenderInput = document.getElementById('walletSenderPhone');
  const optCash = document.getElementById('optCash');
  const optWallet = document.getElementById('optWallet');

  let activePromoCode = '';

  const savedTable = getTableNumber();
  if (savedTable) {
    tableInput.value = savedTable;
  }

  walletProviderLabel.textContent = RESTAURANT_CONFIG.walletProvider;
  walletNumberDisplay.textContent = RESTAURANT_CONFIG.walletNumber;

  function updateTotalsDisplay() {
    const { total: subtotal } = getCartTotals();
    const promoResult = evaluatePromoCode(activePromoCode, subtotal);
    const finalTotal = Math.max(0, subtotal - promoResult.discount);

    if (promoResult.valid && promoResult.discount > 0) {
      discountRow.classList.remove('hidden');
      checkoutDiscount.textContent = `- ${formatPrice(promoResult.discount)}`;
    } else {
      discountRow.classList.add('hidden');
    }

    checkoutTotal.textContent = formatPrice(finalTotal);
    return { subtotal, promoResult, finalTotal };
  }

  function renderCart() {
    const cart = getCart();
    if (cart.length === 0) {
      emptyState.classList.remove('hidden');
      checkoutGrid.classList.add('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    checkoutGrid.classList.remove('hidden');
    cartItemsList.innerHTML = '';

    cart.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'cart-item-row';

      const sizeText = item.sizeLabel ? `الحجم: ${item.sizeLabel}` : '';
      const addonsText =
        item.addons && item.addons.length > 0
          ? `الإضافات: ${item.addons.map((a) => a.name).join('، ')}`
          : '';
      const notesText = item.notes ? `ملاحظات: ${item.notes}` : '';

      row.innerHTML = `
        <div style="flex: 1">
          <div class="cart-item-title">${item.name}</div>
          ${sizeText ? `<div class="cart-item-addons">${sizeText}</div>` : ''}
          ${addonsText ? `<div class="cart-item-addons">${addonsText}</div>` : ''}
          ${notesText ? `<div class="cart-item-addons">${notesText}</div>` : ''}
          <div class="cart-item-actions">
            <div class="qty-control qty-control-sm">
              <button type="button" class="qty-btn" data-action="dec" data-key="${item.key}">-</button>
              <span class="qty-value">${item.quantity}</span>
              <button type="button" class="qty-btn" data-action="inc" data-key="${item.key}">+</button>
            </div>
            <button type="button" class="btn btn-danger-ghost" data-action="remove" data-key="${item.key}">حذف</button>
          </div>
        </div>
        <div style="font-weight: 700; color: var(--primary); white-space: nowrap">
          ${formatPrice(item.unitPrice * item.quantity)}
        </div>
      `;

      cartItemsList.appendChild(row);
    });

    updateTotalsDisplay();
    renderUpsell(cart);
  }

  function renderUpsell(cart) {
    const cartIds = new Set(cart.map((i) => i.dishId));
    const suggestions = MENU_ITEMS.filter(
      (i) =>
        (i.category === 'drinks' || i.category === 'desserts') &&
        !cartIds.has(i.id)
    ).slice(0, 3);

    if (suggestions.length === 0) {
      upsellBox.classList.add('hidden');
      return;
    }

    upsellBox.classList.remove('hidden');
    upsellStrip.innerHTML = '';

    suggestions.forEach((dish) => {
      const card = document.createElement('div');
      card.className = 'upsell-item';
      card.innerHTML = `
        <div class="upsell-item-info">
          <div class="upsell-item-name">${dish.name}</div>
          <div class="upsell-item-price">${formatPrice(dish.price)}</div>
        </div>
        <button type="button" class="quick-add-btn" data-upsell-id="${dish.id}" aria-label="إضافة ${dish.name}">+</button>
      `;
      upsellStrip.appendChild(card);
    });
  }

  upsellStrip.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-upsell-id]');
    if (!btn) return;
    const dish = MENU_ITEMS.find((i) => i.id === btn.dataset.upsellId);
    if (!dish) return;
    const defaultSize = dish.sizes && dish.sizes.length > 0 ? dish.sizes[0] : null;
    addToCart({
      dish,
      selectedSize: defaultSize,
      selectedAddons: [],
      quantity: 1,
      notes: '',
    });
    showToast(`تمت إضافة "${dish.name}"`);
    renderCart();
  });

  applyPromoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    const { total: subtotal } = getCartTotals();
    const result = evaluatePromoCode(code, subtotal);

    if (!result.valid) {
      activePromoCode = '';
      promoAppliedBadge.classList.add('hidden');
      promoError.textContent = 'كود الخصم غير صحيح أو منتهي الصلاحية.';
      promoError.classList.remove('hidden');
    } else {
      activePromoCode = result.code;
      promoError.classList.add('hidden');
      promoAppliedBadge.textContent = `تم تطبيق ${result.code} (${result.label})`;
      promoAppliedBadge.classList.remove('hidden');
      showToast(`تم تطبيق كود الخصم: ${result.label}`);
    }
    updateTotalsDisplay();
  });

  cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, key } = btn.dataset;
    if (action === 'inc') updateCartItemQty(key, 1);
    if (action === 'dec') updateCartItemQty(key, -1);
    if (action === 'remove') removeCartItem(key);
    renderCart();
  });

  document
    .querySelectorAll('input[name="paymentMethod"]')
    .forEach((radio) => {
      radio.addEventListener('change', (e) => {
        const isWallet = e.target.value === 'wallet';
        optCash.classList.toggle('active', !isWallet);
        optWallet.classList.toggle('active', isWallet);
        walletBox.classList.toggle('hidden', !isWallet);
      });
    });

  copyWalletBtn.addEventListener('click', () => {
    navigator.clipboard
      ?.writeText(RESTAURANT_CONFIG.walletNumber)
      .then(() => showToast('تم نسخ رقم المحفظة'))
      .catch(() => showToast('يمكنك تحديد الرقم ونسخه يدوياً'));
  });

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const table = tableInput.value.trim();
    const paymentMethod = document.querySelector(
      'input[name="paymentMethod"]:checked'
    ).value;
    const walletSender = walletSenderInput.value.trim();

    let valid = true;

    if (name.length < 2) {
      setError('nameError', 'يرجى إدخال الاسم بشكل صحيح');
      valid = false;
    } else {
      setError('nameError', '');
    }

    if (!/^01[0-9]{9}$/.test(phone) && phone.length < 8) {
      setError('phoneError', 'يرجى إدخال رقم موبايل صحيح');
      valid = false;
    } else {
      setError('phoneError', '');
    }

    if (!table || Number(table) < 1) {
      setError('tableError', 'يرجى إدخال رقم الترابيزة');
      valid = false;
    } else {
      setError('tableError', '');
    }

    if (paymentMethod === 'wallet' && walletSender.length < 8) {
      setError('walletError', 'يرجى إدخال رقم الموبايل المحوّل منه');
      valid = false;
    } else {
      setError('walletError', '');
    }

    if (!valid) return;

    setTableNumber(table);

    const cart = getCart();
    const { subtotal, promoResult, finalTotal } = updateTotalsDisplay();
    const order = {
      orderId: `SF-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString('ar-EG'),
      customerName: name,
      customerPhone: phone,
      tableNumber: table,
      paymentMethod,
      walletSenderPhone: paymentMethod === 'wallet' ? walletSender : '',
      items: cart,
      subtotal,
      promoCode: promoResult.valid ? promoResult.code : '',
      discount: promoResult.valid ? promoResult.discount : 0,
      total: finalTotal,
    };

    saveLastOrder(order);
    clearCart();
    window.location.href = 'summary.html';
  });

  renderCart();
})();
