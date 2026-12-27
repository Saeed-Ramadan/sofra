/**
 * منطق صفحة تفاصيل الأكلة والأحجام والإضافات (details.html)
 */

(function () {
  renderHeaderTablePill();

  const params = new URLSearchParams(window.location.search);
  const dishId = params.get('id');
  const dish = MENU_ITEMS.find((item) => item.id === dishId);

  const notFoundEl = document.getElementById('dishNotFound');
  const layoutEl = document.getElementById('detailsLayout');

  if (!dish) {
    notFoundEl.classList.remove('hidden');
    return;
  }

  layoutEl.classList.remove('hidden');
  document.title = `${dish.name} | ${RESTAURANT_CONFIG.name}`;

  const dishImage = document.getElementById('dishImage');
  const dishBadges = document.getElementById('dishBadges');
  const dishTitle = document.getElementById('dishTitle');
  const dishBasePrice = document.getElementById('dishBasePrice');
  const dishPrepTime = document.getElementById('dishPrepTime');
  const dishCalories = document.getElementById('dishCalories');
  const dishDescription = document.getElementById('dishDescription');
  const allergensBox = document.getElementById('allergensBox');
  const allergensTags = document.getElementById('allergensTags');
  const sizesSection = document.getElementById('sizesSection');
  const sizesList = document.getElementById('sizesList');
  const addonsSection = document.getElementById('addonsSection');
  const addonsList = document.getElementById('addonsList');
  const dishNotes = document.getElementById('dishNotes');
  const qtyDecrease = document.getElementById('qtyDecrease');
  const qtyIncrease = document.getElementById('qtyIncrease');
  const qtyValue = document.getElementById('qtyValue');
  const liveTotalPrice = document.getElementById('liveTotalPrice');
  const addToCartBtn = document.getElementById('addToCartBtn');

  let quantity = 1;
  let selectedSize =
    dish.sizes && dish.sizes.length > 0 ? dish.sizes[0] : null;
  const selectedAddonIds = new Set();

  dishImage.src = dish.image;
  dishImage.alt = dish.name;
  dishTitle.textContent = dish.name;
  dishBasePrice.textContent = `السعر الأساسي: ${formatPrice(dish.price)}`;
  dishPrepTime.innerHTML = `<svg class="icon-svg" style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/></svg> وقت التحضير: ${dish.prepTime}`;
  dishCalories.innerHTML = `<svg class="icon-svg" style="width:15px;height:15px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c1.5 3.5 5 5.5 5 10a5 5 0 1 1-10 0c0-2.5 1.2-4.5 2.5-6 0 2 1.2 3 2.5 3 0-3 0-5 0-7z" stroke-linejoin="round"/></svg> ${dish.calories}`;
  dishDescription.textContent = dish.description;

  dishBadges.innerHTML = (dish.badges || [])
    .map((b) => {
      const info = BADGE_LABELS[b];
      return info
        ? `<span class="badge ${info.className}">${info.text}</span>`
        : '';
    })
    .join('');

  if (dish.allergens && dish.allergens.length > 0) {
    allergensBox.classList.remove('hidden');
    allergensTags.innerHTML = dish.allergens
      .map((a) => `<span class="allergen-tag">${a}</span>`)
      .join('');
  }

  function renderSizes() {
    if (!dish.sizes || dish.sizes.length === 0) {
      sizesSection.classList.add('hidden');
      return;
    }

    sizesSection.classList.remove('hidden');
    sizesList.innerHTML = '';

    dish.sizes.forEach((size) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `size-pill ${
        selectedSize && selectedSize.id === size.id ? 'active' : ''
      }`;
      btn.innerHTML = `
        <span class="size-pill-label">${size.label}</span>
        <span class="size-pill-delta">${
          size.priceDelta === 0
            ? 'السعر الأساسي'
            : `+ ${formatPrice(size.priceDelta)}`
        }</span>
      `;
      btn.addEventListener('click', () => {
        selectedSize = size;
        renderSizes();
        updateLivePrice();
      });
      sizesList.appendChild(btn);
    });
  }

  function renderAddons() {
    if (!dish.addons || dish.addons.length === 0) {
      addonsSection.classList.add('hidden');
      return;
    }

    addonsList.innerHTML = '';
    dish.addons.forEach((addon) => {
      const label = document.createElement('label');
      label.className = `addon-item ${
        selectedAddonIds.has(addon.id) ? 'selected' : ''
      }`;

      label.innerHTML = `
        <span class="addon-left">
          <input type="checkbox" value="${addon.id}" ${
        selectedAddonIds.has(addon.id) ? 'checked' : ''
      } />
          <span>${addon.name}</span>
        </span>
        <span class="addon-price">+ ${formatPrice(addon.price)}</span>
      `;

      const checkbox = label.querySelector('input');
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          selectedAddonIds.add(addon.id);
          label.classList.add('selected');
        } else {
          selectedAddonIds.delete(addon.id);
          label.classList.remove('selected');
        }
        updateLivePrice();
      });

      addonsList.appendChild(label);
    });
  }

  function getSelectedAddons() {
    return (dish.addons || []).filter((a) => selectedAddonIds.has(a.id));
  }

  function updateLivePrice() {
    const sizeDelta = selectedSize ? selectedSize.priceDelta : 0;
    const addonsSum = getSelectedAddons().reduce((s, a) => s + a.price, 0);
    const total = (dish.price + sizeDelta + addonsSum) * quantity;
    qtyValue.textContent = quantity;
    liveTotalPrice.textContent = formatPrice(total);
  }

  qtyDecrease.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      updateLivePrice();
    }
  });

  qtyIncrease.addEventListener('click', () => {
    quantity += 1;
    updateLivePrice();
  });

  addToCartBtn.addEventListener('click', () => {
    addToCart({
      dish,
      selectedSize,
      selectedAddons: getSelectedAddons(),
      quantity,
      notes: dishNotes.value,
    });
    showToast(`تمت إضافة "${dish.name}" إلى طلبك`);
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 550);
  });

  renderSizes();
  renderAddons();
  updateLivePrice();
})();
