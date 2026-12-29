/**
 * منطق الصفحة الرئيسية للمنيو (index.html)
 */

(function () {
  let activeCuisine = 'all';
  let activeCategory = 'all';
  let searchQuery = '';
  let pendingServiceType = 'waiter';

  const offersSection = document.getElementById('offersSection');
  const offersStrip = document.getElementById('offersStrip');
  const cuisineBar = document.getElementById('cuisineBar');
  const categoriesBar = document.getElementById('categoriesBar');
  const menuGrid = document.getElementById('menuGrid');
  const emptyState = document.getElementById('emptyMenuState');
  const searchInput = document.getElementById('searchInput');
  const categoryTitle = document.getElementById('currentCategoryTitle');
  const itemsCount = document.getElementById('itemsCount');
  const floatingCart = document.getElementById('floatingCart');
  const floatingCartCount = document.getElementById('floatingCartCount');
  const floatingCartTotal = document.getElementById('floatingCartTotal');

  const callWaiterBtn = document.getElementById('callWaiterBtn');
  const requestBillBtn = document.getElementById('requestBillBtn');
  const serviceModal = document.getElementById('serviceModal');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalDesc = document.getElementById('serviceModalDesc');
  const serviceTableInput = document.getElementById('serviceTableInput');
  const closeServiceModal = document.getElementById('closeServiceModal');
  const confirmServiceBtn = document.getElementById('confirmServiceBtn');

  const FALLBACK_SVG =
    "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23f2ece3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%2378716c' font-family='sans-serif' font-size='20'>صورة الطبق</text></svg>";

  function initRestaurantHeader() {
    const nameEl = document.getElementById('restaurantName');
    const tagEl = document.getElementById('restaurantTagline');
    if (nameEl) nameEl.textContent = RESTAURANT_CONFIG.name;
    if (tagEl) tagEl.textContent = RESTAURANT_CONFIG.tagline;
    renderHeaderTablePill();
  }

  function renderOffers() {
    const offers = MENU_ITEMS.filter((item) => item.isOffer);
    if (offers.length === 0) {
      offersSection.classList.add('hidden');
      return;
    }

    offersSection.classList.remove('hidden');
    offersStrip.innerHTML = '';

    offers.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'offer-card';
      card.innerHTML = `
        <div class="offer-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'" />
          <div class="dish-badges">
            <span class="badge badge-offer">عرض اليوم</span>
          </div>
        </div>
        <div class="dish-info">
          <div>
            <h3 class="dish-name">${item.name}</h3>
            <p class="dish-desc">${item.description}</p>
          </div>
          <div class="dish-footer">
            <div class="price-wrap">
              <span class="dish-price">${formatPrice(item.price)}</span>
              ${item.originalPrice ? `<span class="price-old">${formatPrice(item.originalPrice)}</span>` : ''}
            </div>
            <button type="button" class="quick-add-btn" data-quick-add="${item.id}" aria-label="إضافة سريعة">+</button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-quick-add]')) return;
        window.location.href = `details.html?id=${encodeURIComponent(item.id)}`;
      });

      offersStrip.appendChild(card);
    });
  }

  function renderCuisines() {
    if (!cuisineBar || typeof CUISINES === 'undefined') return;
    cuisineBar.innerHTML = '';

    CUISINES.forEach((cuisine) => {
      const count =
        cuisine.id === 'all'
          ? MENU_ITEMS.length
          : MENU_ITEMS.filter((item) => item.cuisine === cuisine.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(cuisine.id === activeCuisine));
      btn.className = `cuisine-card ${cuisine.id === activeCuisine ? 'active' : ''}`;
      btn.innerHTML = `
        <span class="cuisine-icon" aria-hidden="true">${cuisine.icon}</span>
        <div class="cuisine-meta">
          <span class="cuisine-name">${cuisine.label}</span>
          <span class="cuisine-desc">${cuisine.desc}</span>
        </div>
        <span class="cuisine-count">${count}</span>
      `;
      btn.addEventListener('click', () => {
        activeCuisine = cuisine.id;
        renderCuisines();
        renderMenu();
      });
      cuisineBar.appendChild(btn);
    });
  }

  function renderCategories() {
    categoriesBar.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-chip ${cat.id === activeCategory ? 'active' : ''}`;
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        categoryTitle.textContent =
          cat.id === 'all' ? 'جميع الأصناف' : cat.label;
        renderCategories();
        renderMenu();
      });
      categoriesBar.appendChild(btn);
    });
  }

  function renderMenu() {
    const query = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCuisine =
        activeCuisine === 'all' || item.cuisine === activeCuisine;
      const matchesCat =
        activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCuisine && matchesCat && matchesSearch;
    });

    itemsCount.textContent = `${filtered.length} صنف`;
    menuGrid.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');

    filtered.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'dish-card';
      card.style.animationDelay = `${Math.min(index * 45, 360)}ms`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'link');
      card.setAttribute('aria-label', `${item.name} - ${formatPrice(item.price)}`);

      const badgesHtml = (item.badges || [])
        .map((b) => {
          const info = BADGE_LABELS[b];
          return info
            ? `<span class="badge ${info.className}">${info.text}</span>`
            : '';
        })
        .join('');

      const cuisineObj =
        typeof CUISINES !== 'undefined'
          ? CUISINES.find((c) => c.id === item.cuisine)
          : null;
      const cuisineBadgeHtml = cuisineObj
        ? `<span class="cuisine-pill">${cuisineObj.icon} ${cuisineObj.label}</span>`
        : '';

      card.innerHTML = `
        <div class="dish-thumb">
          <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'" />
          ${badgesHtml ? `<div class="dish-badges">${badgesHtml}</div>` : ''}
        </div>
        <div class="dish-info">
          <div>
            ${cuisineBadgeHtml}
            <h2 class="dish-name">${item.name}</h2>
            <p class="dish-desc">${item.description}</p>
          </div>
          <div class="dish-footer">
            <div class="price-wrap">
              <span class="dish-price">${formatPrice(item.price)}</span>
              ${item.originalPrice ? `<span class="price-old">${formatPrice(item.originalPrice)}</span>` : ''}
            </div>
            <div class="dish-actions-row">
              <span class="dish-cta">التفاصيل</span>
              <button type="button" class="quick-add-btn" data-quick-add="${item.id}" aria-label="إضافة سريعة لـ ${item.name}">+</button>
            </div>
          </div>
        </div>
      `;

      const goToDetails = () => {
        window.location.href = `details.html?id=${encodeURIComponent(item.id)}`;
      };

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-quick-add]')) return;
        goToDetails();
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goToDetails();
        }
      });

      menuGrid.appendChild(card);
    });
  }

  function handleQuickAdd(dishId) {
    const dish = MENU_ITEMS.find((i) => i.id === dishId);
    if (!dish) return;
    const defaultSize = dish.sizes && dish.sizes.length > 0 ? dish.sizes[0] : null;
    addToCart({
      dish,
      selectedSize: defaultSize,
      selectedAddons: [],
      quantity: 1,
      notes: '',
    });
    updateFloatingCart(true);
    showToast(`تمت إضافة "${dish.name}" إلى الطلب`);
  }

  document.addEventListener('click', (e) => {
    const quickBtn = e.target.closest('[data-quick-add]');
    if (quickBtn) {
      e.stopPropagation();
      handleQuickAdd(quickBtn.dataset.quickAdd);
    }
  });

  function updateFloatingCart(pulse = false) {
    const { count, total } = getCartTotals();
    if (count > 0) {
      floatingCartCount.textContent = count;
      floatingCartTotal.textContent = formatPrice(total);
      floatingCart.classList.remove('hidden');
      if (pulse) {
        floatingCart.classList.remove('pulse');
        void floatingCart.offsetWidth;
        floatingCart.classList.add('pulse');
      }
    } else {
      floatingCart.classList.add('hidden');
    }
  }

  function openServiceModal(type) {
    pendingServiceType = type;
    const table = getTableNumber();
    serviceTableInput.value = table;

    if (type === 'waiter') {
      serviceModalTitle.textContent = 'نداء الويتر';
      serviceModalDesc.textContent =
        'سيتم إرسال إشعار فوري للويتر للحضور إلى طاولتك.';
    } else {
      serviceModalTitle.textContent = 'طلب الحساب';
      serviceModalDesc.textContent =
        'سيتم إرسال طلب تجهيز الفاتورة وإحضارها إلى طاولتك.';
    }

    serviceModal.classList.remove('hidden');
  }

  callWaiterBtn.addEventListener('click', () => openServiceModal('waiter'));
  requestBillBtn.addEventListener('click', () => openServiceModal('bill'));
  closeServiceModal.addEventListener('click', () =>
    serviceModal.classList.add('hidden')
  );
  serviceModal.addEventListener('click', (e) => {
    if (e.target === serviceModal) serviceModal.classList.add('hidden');
  });

  confirmServiceBtn.addEventListener('click', () => {
    const table = serviceTableInput.value.trim();
    if (!table || Number(table) < 1) {
      showToast('يرجى إدخال رقم الترابيزة أولاً');
      return;
    }
    setTableNumber(table);
    renderHeaderTablePill();
    serviceModal.classList.add('hidden');

    const msg =
      pendingServiceType === 'waiter'
        ? `تنبيه خدمة: ترابيزة رقم (${table}) تطلب حضور الويتر.`
        : `طلب حساب: ترابيزة رقم (${table}) تطلب إحضار الفاتورة.`;

    window.open(
      `https://wa.me/${RESTAURANT_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        msg
      )}`,
      '_blank',
      'noopener'
    );
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderMenu();
  });

  initRestaurantHeader();
  renderOffers();
  renderCuisines();
  renderCategories();
  renderMenu();
  updateFloatingCart();

  // منطق بانر احتفالية السنة الجديدة 2027
  const newYearBanner = document.getElementById('newYearBanner');
  const closeNyBanner = document.getElementById('closeNyBanner');
  const copyNyCodeBtn = document.getElementById('copyNyCodeBtn');
  const nyCopyLabel = document.getElementById('nyCopyLabel');

  if (closeNyBanner && newYearBanner) {
    closeNyBanner.addEventListener('click', () => {
      newYearBanner.classList.add('hidden');
    });
  }

  if (copyNyCodeBtn && nyCopyLabel) {
    copyNyCodeBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('NEWYEAR27').catch(() => {});
      }
      nyCopyLabel.textContent = 'تم النسخ ✓';
      setTimeout(() => {
        nyCopyLabel.textContent = 'نسخ الكود';
      }, 2000);
    });
  }

  // أنيميشن ظهور عند التمرير للأقسام السفلية
  const revealTargets = document.querySelectorAll('.events-banner, .site-footer');
  revealTargets.forEach((el) => el.classList.add('reveal-on-scroll'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }
})();
