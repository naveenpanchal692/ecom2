document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const navMenu = document.getElementById('navMenu');
  const mobileToggle = document.getElementById('mobileToggle');

  const notifBtn = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  const notifBadge = document.getElementById('notifBadge');
  const markReadBtn = document.getElementById('markReadBtn');
  const notifItems = document.querySelectorAll('.notif-item');

  const profileBtn = document.getElementById('profileBtn');
  const profileDropdown = document.getElementById('profileDropdown');
  const searchInput = document.getElementById('searchInput');

  function closeAllDropdowns() {
    if (notifDropdown) notifDropdown.classList.remove('open');
    if (profileDropdown) profileDropdown.classList.remove('open');
    if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');
    if (profileBtn) profileBtn.setAttribute('aria-expanded', 'false');
  }

  function closeMobileMenu() {
    if (navMenu) navMenu.classList.remove('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      closeMobileMenu();

      const label = link.textContent.trim().toLowerCase();
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (label === 'shop' || href === '#shop') {
        const shopSection = document.getElementById('shop') || document.querySelector('.clothing-shop-section');
        if (shopSection) {
          e.preventDefault();
          shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  if (navMenu) {
    navMenu.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = notifDropdown.classList.contains('open');
      closeAllDropdowns();
      closeMobileMenu();
      if (!isOpen) {
        notifDropdown.classList.add('open');
        notifBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = profileDropdown.classList.contains('open');
      closeAllDropdowns();
      closeMobileMenu();
      if (!isOpen) {
        profileDropdown.classList.add('open');
        profileBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (markReadBtn) {
    markReadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifItems.forEach((item) => item.classList.remove('unread'));
      if (notifBadge) {
        notifBadge.textContent = '0';
        notifBadge.classList.add('hidden');
      }
    });
  }

  notifItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      if (item.classList.contains('unread')) {
        item.classList.remove('unread');
        const remaining = document.querySelectorAll('.notif-item.unread').length;
        if (notifBadge) {
          notifBadge.textContent = remaining;
          if (remaining === 0) {
            notifBadge.classList.add('hidden');
          }
        }
      }
    });
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      closeAllDropdowns();
      navMenu.classList.toggle('open', !isOpen);
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && searchInput && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
    if (e.key === 'Escape') {
      closeAllDropdowns();
      closeMobileMenu();
      if (searchInput) searchInput.blur();
    }
  });

  document.addEventListener('click', () => {
    closeAllDropdowns();
    closeMobileMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      closeMobileMenu();
    }
  });
});

// Navbar Login/Register (First Visit / Logged Out) vs Profile Menu (After Login)
(() => {
  const SESSION_KEY = 'michin_active_user';
  const guestNavAuth = document.getElementById('guestNavAuth');
  const loggedInProfileMenu = document.getElementById('loggedInProfileMenu');
  const profileAvatar = document.getElementById('profileAvatar');
  const profileDisplayName = document.getElementById('profileDisplayName');
  const profileDisplayEmail = document.getElementById('profileDisplayEmail');
  const signOutLink = document.getElementById('signOutLink');

  if (!guestNavAuth || !loggedInProfileMenu) return;

  let activeUser = null;
  try {
    activeUser = JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    activeUser = null;
  }

  if (activeUser && activeUser.email) {
    guestNavAuth.hidden = true;
    loggedInProfileMenu.hidden = false;

    const fullName = (activeUser.name || 'Michin Member').trim();
    const initials = fullName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('') || 'M';

    if (profileAvatar) profileAvatar.textContent = initials;
    if (profileDisplayName) profileDisplayName.textContent = fullName;
    if (profileDisplayEmail) profileDisplayEmail.textContent = activeUser.email;
  } else {
    guestNavAuth.hidden = false;
    loggedInProfileMenu.hidden = true;
  }

  if (signOutLink) {
    signOutLink.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem(SESSION_KEY);
      window.location.reload();
    });
  }
})();

// Shared Catalog Data (Gallery + Shop + Search)
const MICHIN_CATALOG = [
  {
    tag: 'BESTSELLER',
    category: 'Women',
    categoryLabel: 'Bottom Wear',
    badge: 'Bestseller',
    name: 'Lumière Pearl Flare Jeans',
    price: '₹2,499',
    url: 'shop.html?item=lumiere-pearl-flare-jeans',
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'MICHIN Womens Pearl Embellished Lace Panel Wide Leg Flared Denim Jeans | High Rise Fashion Jeans Stylish wide-leg flared jeans featuring elegant floral lace side panels and delicate pearl embellishments. Designed with a high-rise waist and statement detailing for a sophisticated, contemporary look.',
    highlights: [
      '100% Combed Cotton Fleece (320 GSM)',
      'Relaxed Drop-Shoulder Fit',
      'Pre-shrunk & Color-lock Fabric'
    ],
    images: [
      '../assets/celestialacedenim.jpg',
      '../assets/celestialacedenim2.jpg',
      '../assets/celestialacedenim3.jpg',
      '../assets/celestialacedenim4.jpg'
    ],
    image: '../assets/celestialacedenim.jpg'
  },
  {
    tag: 'NEW DROP',
    category: 'Women',
    categoryLabel: 'Bottom Wear',
    badge: 'Cozy Fleece',
    name: 'Rosé Blossom Denim',
    price: '₹3,999',
    url: 'shop.html?item=rose-blossom-denim',
    sizes: ['S', 'M', 'L'],
    desc: 'MICHIN Womens Rose Blossom Denim | High-Rise Wide-Leg Jeans with 3D Floral & Pearl Detailing Add a touch of floral elegance to your wardrobe with Rose Blossom Denim. Featuring beautiful 3D pink floral appliqués and delicate pearl embellishments, these statement jeans bring together feminine charm and contemporary style. The stylish wide-leg silhouette makes them perfect for brunch dates, outings and special occasions. Bloom in style with MICHIN!',
    highlights: [
      'Breathable Soft-Touch Acrylic Knit',
      'Minimalist Tortoiseshell Buttons',
      'Gentle Hand & Machine Washable'
    ],
    images: [
      '../assets/PastelFlower-AdornedDenim1.png',
      '../assets/2.jpg',
      '../assets/3.jpg',
      '../assets/4.jpg'
    ],
    image: '../assets/PastelFlower-AdornedDenim1.png'
  },
  {
    tag: 'LIMITED EDITION',
    category: 'Women',
    categoryLabel: 'Bottom Wear',
    badge: 'New Drop',
    name: 'Avelora Bow Denim',
    price: '₹2,999',
    url: 'shop.html?item=avelora-bow-denim',
    sizes: ['S', 'M', 'L', 'XL'],
    desc: 'MICHIN Womens Avelora Bow Denim | High-Rise Wide-Leg Jeans with Lace & Pearl Detailing Give your wardrobe a statement upgrade with Avelora Bow Denim. Featuring an elegant oversized lace bow, delicate pearl accents and a beautifully detailed floral lace panel, these jeans bring a distinctive designer touch to classic denim. The wide-leg silhouette adds effortless sophistication, making them a perfect choice for parties, special outings and fashion-forward looks. Your denim, with a touch of elegance.',
    highlights: [
      'Two-Piece Coordinated Co-ord Set',
      'Elastic Waistband with Deep Pockets',
      'Soft Brushed Interior Finish'
    ],
    images: [
      '../assets/avelorabowdenim.jpg',
      '../assets/avelorabowdenim2.jpg',
      '../assets/avelorabowdenim3.jpg'
    ],
    image: '../assets/avelorabowdenim.jpg'
  }
];

// Fanned Playing-Cards Gallery with Full-Size Lightbox
(() => {
  const products = MICHIN_CATALOG;

  const productTag = document.getElementById('productTag');
  const productCounter = document.getElementById('productCounter');
  const productName = document.getElementById('productName');
  const productPrice = document.getElementById('productPrice');
  const productDesc = document.getElementById('productDesc');
  const productHighlights = document.getElementById('productHighlights');
  const shopNowBtn = document.getElementById('shopNowBtn');

  const deckLeftCard = document.getElementById('deckLeftCard');
  const deckRightCard = document.getElementById('deckRightCard');
  const deckCenterCard = document.getElementById('deckCenterCard');

  const deckLeftImg = document.getElementById('deckLeftImg');
  const deckRightImg = document.getElementById('deckRightImg');
  const deckCenterImg = document.getElementById('deckCenterImg');

  const slideDots = document.getElementById('slideDots');
  const thumbnailRow = document.getElementById('thumbnailRow');

  const prevProductBtn = document.getElementById('prevProductBtn');
  const nextProductBtn = document.getElementById('nextProductBtn');
  const prevImgBtn = document.getElementById('prevImgBtn');
  const nextImgBtn = document.getElementById('nextImgBtn');

  if (!deckCenterImg) return;

  let currentProductindex = 0;
  let currentImageindex = 0;
  let autoSlideTimer = null;

  // Full-Size Image Lightbox
  const lightbox = document.createElement('div');
  lightbox.id = 'galleryLightbox';
  lightbox.style.cssText = `
    position: fixed; inset: 0; background: rgba(24, 15, 11, 0.88);
    display: none; align-items: center; justify-content: center;
    padding: 24px; z-index: 2000;
  `;
  lightbox.innerHTML = `
    <div style="position: relative; max-width: 92vw; max-height: 90vh; background: #fffdfb; padding: 14px; border-radius: 16px; border: 1px solid #eadbd0; box-shadow: 0 24px 60px rgba(0,0,0,0.4);">
      <button type="button" id="closeLightboxBtn" aria-label="Close Full Image" style="position: absolute; top: 10px; right: 10px; width: 34px; height: 34px; border-radius: 50%; border: none; background: #3b2318; color: #fff; font-size: 16px; cursor: pointer;">&#10005;</button>
      <img id="lightboxImg" src="" alt="Full size view" style="display: block; max-width: 85vw; max-height: 82vh; width: auto; height: auto; object-fit: contain; border-radius: 10px;" />
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = document.getElementById('lightboxImg');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  function openFullImageLightbox(src, altText) {
    if (!src) return;
    lightboxImg.src = src;
    lightboxImg.alt = altText || 'Full size product image';
    lightbox.style.display = 'flex';
  }

  function closeFullImageLightbox() {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  }

  closeLightboxBtn.addEventListener('click', closeFullImageLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeFullImageLightbox();
  });

  function redirectToCurrentProduct() {
    const activeProduct = products[currentProductindex];
    if (activeProduct && activeProduct.url) {
      window.location.href = activeProduct.url;
    }
  }

  function updateFanCards() {
    const imgs = products[currentProductindex].images || [];
    if (imgs.length === 0) return;

    const total = imgs.length;
    const leftIdx = (currentImageindex - 1 + total) % total;
    const rightIdx = (currentImageindex + 1) % total;

    deckCenterImg.src = imgs[currentImageindex];
    deckCenterImg.alt = `${products[currentProductindex].name} main view`;

    deckLeftImg.src = imgs[leftIdx];
    deckLeftImg.alt = `${products[currentProductindex].name} left view`;

    deckRightImg.src = imgs[rightIdx];
    deckRightImg.alt = `${products[currentProductindex].name} right view`;

    if (slideDots) {
      slideDots.querySelectorAll('.dot').forEach((d, idx) => {
        d.classList.toggle('active', idx === currentImageindex);
      });
    }

    if (thumbnailRow) {
      thumbnailRow.querySelectorAll('.thumb-btn').forEach((t, idx) => {
        t.classList.toggle('active', idx === currentImageindex);
      });
    }
  }

  function renderProduct(index) {
    const product = products[index];
    currentImageindex = 0;

    if (productTag) productTag.textContent = product.tag;
    if (productCounter) {
      productCounter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(products.length).padStart(2, '0')}`;
    }
    if (productName) productName.textContent = product.name;
    if (productPrice) productPrice.textContent = product.price;
    if (productDesc) productDesc.textContent = product.desc;
    if (shopNowBtn) shopNowBtn.href = product.url;

    if (productHighlights) {
      productHighlights.innerHTML = product.highlights
        .map((item) => `<li>${item}</li>`)
        .join('');
    }

    if (slideDots) slideDots.innerHTML = '';
    if (thumbnailRow) thumbnailRow.innerHTML = '';

    (product.images || []).forEach((imgSrc, imgIdx) => {
      if (slideDots) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = `dot ${imgIdx === 0 ? 'active' : ''}`;
        dot.setAttribute('aria-label', `Card ${imgIdx + 1}`);
        dot.addEventListener('click', () => {
          goToImage(imgIdx);
          resetAutoSlide();
        });
        slideDots.appendChild(dot);
      }

      if (thumbnailRow) {
        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = `thumb-btn ${imgIdx === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${imgSrc}" alt="Thumbnail ${imgIdx + 1}" />`;
        thumb.addEventListener('click', () => {
          goToImage(imgIdx);
          resetAutoSlide();
        });
        thumbnailRow.appendChild(thumb);
      }
    });

    updateFanCards();
    resetAutoSlide();
  }

  function goToImage(imgIdx) {
    const totalImages = products[currentProductindex].images.length;
    currentImageindex = (imgIdx + totalImages) % totalImages;
    updateFanCards();
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
      goToImage(currentImageindex + 1);
    }, 3200);
  }

  if (deckLeftCard) {
    deckLeftCard.addEventListener('click', () => {
      goToImage(currentImageindex - 1);
      resetAutoSlide();
    });
  }

  if (deckRightCard) {
    deckRightCard.addEventListener('click', () => {
      goToImage(currentImageindex + 1);
      resetAutoSlide();
    });
  }

  if (deckCenterCard) {
    deckCenterCard.addEventListener('click', () => {
      openFullImageLightbox(deckCenterImg.src, deckCenterImg.alt);
    });
  }

  if (productName) productName.addEventListener('click', redirectToCurrentProduct);

  if (prevImgBtn) {
    prevImgBtn.addEventListener('click', () => {
      goToImage(currentImageindex - 1);
      resetAutoSlide();
    });
  }

  if (nextImgBtn) {
    nextImgBtn.addEventListener('click', () => {
      goToImage(currentImageindex + 1);
      resetAutoSlide();
    });
  }

  if (nextProductBtn) {
    nextProductBtn.addEventListener('click', () => {
      currentProductindex = (currentProductindex + 1) % products.length;
      renderProduct(currentProductindex);
    });
  }

  if (prevProductBtn) {
    prevProductBtn.addEventListener('click', () => {
      currentProductindex = (currentProductindex - 1 + products.length) % products.length;
      renderProduct(currentProductindex);
    });
  }

  window.MichinGallery = {
    selectProduct(idx) {
      if (idx >= 0 && idx < products.length) {
        currentProductindex = idx;
        renderProduct(currentProductindex);
      }
    }
  };

  renderProduct(currentProductindex);
})();

// Contact Form Submission Feedback
(() => {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName')?.value.trim();
    if (formStatus) {
      formStatus.textContent = `Thank you, ${name || 'friend'}! Your message has been received by Michin Clothing Co.`;
    }
    contactForm.reset();
  });
})();

// Responsive Michin Clothing Shop
(() => {
  const outfits = MICHIN_CATALOG;

  const shopGrid = document.getElementById('shopGrid');
  const shopEmpty = document.getElementById('shopEmpty');
  const resetShopFilter = document.getElementById('resetShopFilter');
  const tabs = document.querySelectorAll('.shop-tab');
  const searchInput = document.getElementById('searchInput');
  const mobileSearchInput = document.querySelector('.mobile-search-input');

  if (!shopGrid) return;

  let activeCategory = 'all';
  let searchQuery = '';

  function getFilteredOutfits() {
    return outfits.filter((item) => {
      const matchesCat =
        activeCategory === 'all' ||
        item.category.toLowerCase() === activeCategory.toLowerCase() ||
        item.categoryLabel.toLowerCase().includes(activeCategory.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.desc || '').toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    });
  }

  function renderOutfits() {
    const list = getFilteredOutfits();
    shopGrid.innerHTML = '';

    if (list.length === 0) {
      if (shopEmpty) shopEmpty.hidden = false;
      return;
    }

    if (shopEmpty) shopEmpty.hidden = true;

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'cloth-card';

      const sizesHtml = (item.sizes || [])
        .map((sz) => `<span class="size-pill">${sz}</span>`)
        .join('');

      card.innerHTML = `
        <div class="cloth-media" data-url="${item.url}">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="cloth-badge">${item.badge}</span>
        </div>
        <div class="cloth-body">
          <span class="cloth-cat">${item.categoryLabel}</span>
          <h3 class="cloth-title" data-url="${item.url}">${item.name}</h3>
          <div class="cloth-sizes">${sizesHtml}</div>
          <div class="cloth-footer">
            <span class="cloth-price">${item.price}</span>
            <div class="cloth-actions">
              <a href="${item.url}" class="btn-view-cloth">View</a>
              <button type="button" class="btn-add-cloth">Add</button>
            </div>
          </div>
        </div>
      `;

      card.querySelectorAll('[data-url]').forEach((el) => {
        el.addEventListener('click', () => {
          window.location.href = el.getAttribute('data-url');
        });
      });

      const addBtn = card.querySelector('.btn-add-cloth');
      addBtn.addEventListener('click', () => {
        addBtn.textContent = 'Added ✓';
        addBtn.classList.add('added');
        setTimeout(() => {
          addBtn.textContent = 'Add';
          addBtn.classList.remove('added');
        }, 1400);
      });

      shopGrid.appendChild(card);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.getAttribute('data-category');
      renderOutfits();
    });
  });

  if (resetShopFilter) {
    resetShopFilter.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (mobileSearchInput) mobileSearchInput.value = '';
      tabs.forEach((t) => t.classList.toggle('active', t.getAttribute('data-category') === 'all'));
      renderOutfits();
    });
  }

  function handleSearch(val) {
    searchQuery = val || '';
    renderOutfits();
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }
  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', (e) => handleSearch(e.target.value));
  }

  window.MichinShopFilter = {
    setQuery(q) {
      searchQuery = q || '';
      renderOutfits();
    }
  };

  renderOutfits();
})();

// Catalog Search (Searches Only MICHIN_CATALOG Items by Name, Description, Category & Price)
(() => {
  const searchInput = document.getElementById('searchInput');
  const mobileSearchInput = document.querySelector('.mobile-search-input');

  const dropdown = document.createElement('div');
  dropdown.className = 'search-results-dropdown';
  dropdown.id = 'globalSearchDropdown';
  dropdown.hidden = true;
  document.body.appendChild(dropdown);

  function runCatalogSearch(rawValue) {
    const query = (rawValue || '').trim();
    const term = query.toLowerCase();

    if (searchInput && searchInput.value !== query) searchInput.value = query;
    if (mobileSearchInput && mobileSearchInput.value !== query) mobileSearchInput.value = query;

    if (window.MichinShopFilter) {
      window.MichinShopFilter.setQuery(query);
    }

    if (!term) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    const matches = MICHIN_CATALOG.map((prod, idx) => ({
      index: idx,
      type: `${prod.categoryLabel || 'Bottom Wear'} • ${prod.tag || 'Item'}`,
      title: prod.name,
      desc: prod.desc,
      price: prod.price,
      image: prod.image || (prod.images && prod.images[0]) || '',
      url: prod.url
    })).filter((entry) => {
      const searchableBlob = `${entry.type} ${entry.title} ${entry.desc} ${entry.price}`.toLowerCase();
      return searchableBlob.includes(term);
    });

    dropdown.hidden = false;

    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="search-no-match">No items found for "<strong>${query}</strong>"</div>`;
      return;
    }

    dropdown.innerHTML =
      `<div class="search-result-header">Found ${matches.length} item${matches.length > 1 ? 's' : ''}</div>` +
      matches
        .map(
          (item, i) => `
          <button type="button" class="search-result-item" data-result-idx="${i}">
            <img src="${item.image}" alt="${item.title}" class="search-result-thumb" />
            <div class="search-result-body">
              <div class="search-result-type">${item.type}</div>
              <div class="search-result-title">${item.title}</div>
              <div class="search-result-desc">${item.desc}</div>
            </div>
            <span class="search-result-price">${item.price}</span>
          </button>
        `
        )
        .join('');

    dropdown.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = matches[Number(btn.getAttribute('data-result-idx'))];
        dropdown.hidden = true;

        if (window.MichinGallery) {
          window.MichinGallery.selectProduct(picked.index);
        }

        if (window.MichinShopFilter) {
          window.MichinShopFilter.setQuery(picked.title);
        }

        const shopSection = document.getElementById('shop') || document.querySelector('.clothing-shop-section');
        if (shopSection) {
          shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  [searchInput, mobileSearchInput].forEach((input) => {
    if (!input) return;

    input.addEventListener('input', (e) => runCatalogSearch(e.target.value));
    input.addEventListener('focus', (e) => {
      if (e.target.value.trim()) runCatalogSearch(e.target.value);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const firstItem = dropdown.querySelector('.search-result-item');
        if (firstItem) firstItem.click();
      }
      if (e.key === 'Escape') {
        dropdown.hidden = true;
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && e.target !== searchInput && e.target !== mobileSearchInput) {
      dropdown.hidden = true;
    }
  });
})();

// Michin Shopping Cart Drawer Logic (Redirects to Login if Not Signed In)
(() => {
  const STORAGE_KEY = 'michin_cart_items';
  const SESSION_KEY = 'michin_active_user';
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    cart = [];
  }

  const cartBtn = document.getElementById('cartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const browseShopBtn = document.getElementById('browseShopBtn');

  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartEmptyState = document.getElementById('cartEmptyState');
  const cartFooter = document.getElementById('cartFooter');
  const cartCountText = document.getElementById('cartCountText');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');

  if (!cartDrawer) return;

  function isUserLoggedIn() {
    try {
      const activeUser = JSON.parse(localStorage.getItem(SESSION_KEY));
      return Boolean(activeUser && activeUser.email);
    } catch {
      return false;
    }
  }

  function redirectToLogin() {
    window.location.href = 'auth.html';
  }

  function parsePrice(priceStr) {
    const numeric = String(priceStr || '0').replace(/[^\d.]/g, '');
    return Number(numeric) || 0;
  }

  function formatINR(amount) {
    return '₹' + amount.toLocaleString('en-IN');
  }

  function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function openCart() {
    cartDrawer.classList.add('open');
    if (cartBackdrop) cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    if (cartBackdrop) cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
      cartBadge.textContent = totalQty;
      cartBadge.classList.toggle('hidden', totalQty === 0);
    }

    if (cartCountText) {
      cartCountText.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;
    }
    if (cartSubtotal) {
      cartSubtotal.textContent = formatINR(subtotalAmount);
    }

    if (cart.length === 0) {
      if (cartItemsContainer) cartItemsContainer.innerHTML = '';
      if (cartEmptyState) cartEmptyState.hidden = false;
      if (cartFooter) cartFooter.hidden = true;
      return;
    }

    if (cartEmptyState) cartEmptyState.hidden = true;
    if (cartFooter) cartFooter.hidden = false;

    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = cart
        .map(
          (item, index) => `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <h4 class="cart-item-title">${item.name}</h4>
              <p class="cart-item-meta">Size: ${item.size} &bull; ${formatINR(item.price)}</p>
              <div class="cart-qty-controls">
                <button type="button" class="qty-btn" data-action="dec" data-index="${index}">−</button>
                <span class="qty-value">${item.qty}</span>
                <button type="button" class="qty-btn" data-action="inc" data-index="${index}">+</button>
                <button type="button" class="cart-remove-btn" data-action="remove" data-index="${index}">Remove</button>
              </div>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  function addItemToCart({ name, price, image, size = 'M' }) {
    if (!isUserLoggedIn()) {
      redirectToLogin();
      return false;
    }

    const cleanPrice = typeof price === 'number' ? price : parsePrice(price);
    const existing = cart.find((item) => item.name === name && item.size === size);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        name,
        price: cleanPrice,
        image,
        size,
        qty: 1
      });
    }

    saveCart();
    renderCart();
    return true;
  }

  window.MichinCart = {
    add: addItemToCart,
    open: openCart
  };

  // Capture phase so it runs before other .btn-add-cloth listeners when logged out
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add-cloth');
    if (!addBtn) return;

    if (!isUserLoggedIn()) {
      e.preventDefault();
      e.stopImmediatePropagation();
      redirectToLogin();
      return;
    }

    const card = addBtn.closest('.cloth-card');
    if (!card) return;

    const name = card.querySelector('.cloth-title')?.textContent.trim() || 'Michin Outfit';
    const price = card.querySelector('.cloth-price')?.textContent.trim() || '₹999';
    const image = card.querySelector('.cloth-media img')?.src || '';
    const firstSize = card.querySelector('.size-pill')?.textContent.trim() || 'M';

    addItemToCart({ name, price, image, size: firstSize });
    openCart();
  }, true);

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const idx = Number(btn.getAttribute('data-index'));
      const action = btn.getAttribute('data-action');
      if (!cart[idx]) return;

      if (action === 'inc') {
        cart[idx].qty += 1;
      } else if (action === 'dec') {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      } else if (action === 'remove') {
        cart.splice(idx, 1);
      }

      saveCart();
      renderCart();
    });
  }

  if (cartBtn) cartBtn.addEventListener('click', openCart);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);
  if (browseShopBtn) browseShopBtn.addEventListener('click', closeCart);

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cart = [];
      saveCart();
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert(`Order Summary: ${cart.reduce((s, i) => s + i.qty, 0)} item(s) — Total ${cartSubtotal ? cartSubtotal.textContent : ''}`);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCart();
  });

  renderCart();
})();