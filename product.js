document.addEventListener('DOMContentLoaded', () => {
  const SESSION_KEY = 'michin_active_user';
  const CART_KEY = 'michin_cart_items';
  const REVIEWS_KEY = 'michin_product_reviews';

  const CATALOG = [
    {
      id: 'lumiere-pearl-flare-jeans',
      aliases: ['pastel-pink-hoodie', 'lumiere'],
      tag: 'BESTSELLER',
      categoryLabel: 'Bottom Wear • Pearl Denim',
      name: 'Lumière Pearl Flare Jeans',
      price: '₹2,499',
      sizes: ['S', 'M', 'L', 'XL'],
      desc: 'MICHIN Womens Pearl Embellished Lace Panel Wide Leg Flared Denim Jeans | High Rise Fashion Jeans. Stylish wide-leg flared jeans featuring elegant floral lace side panels and delicate pearl embellishments. Designed with a high-rise waist and statement detailing for a sophisticated, contemporary look.',
      highlights: [
        'Premium Cotton Denim with Floral Lace Side Panels',
        'Hand-Placed Faux Pearl Embellishments',
        'High-Rise Waist & Wide-Leg Flared Silhouette'
      ],
      specs: [
        { label: 'Fit', value: 'High-Rise Wide Leg' },
        { label: 'Fabric', value: '100% Cotton Denim' },
        { label: 'Detailing', value: 'Lace & Pearls' },
        { label: 'Wash Care', value: 'Gentle Hand Wash' }
      ],
      images: [
        '../assets/celestialacedenim.jpg',
        '../assets/celestialacedenim2.jpg',
        '../assets/celestialacedenim3.jpg',
        '../assets/celestialacedenim4.jpg'
      ]
    },
    {
      id: 'rose-blossom-denim',
      aliases: ['cream-knit-cardigan', 'cream-zip-hoodie', 'rose'],
      tag: 'NEW DROP',
      categoryLabel: 'Bottom Wear • Floral Edit',
      name: 'Rosé Blossom Denim',
      price: '₹3,999',
      sizes: ['S', 'M', 'L'],
      desc: 'MICHIN Womens Rose Blossom Denim | High-Rise Wide-Leg Jeans with 3D Floral & Pearl Detailing. Add a touch of floral elegance to your wardrobe with Rose Blossom Denim. Featuring beautiful 3D pink floral appliqués and delicate pearl embellishments, these statement jeans bring together feminine charm and contemporary style. Perfect for brunch dates, outings and special occasions.',
      highlights: [
        '3D Pastel Pink Floral Appliqués',
        'Delicate Pearl & Contrast Stitch Accents',
        'Relaxed Wide-Leg Statement Fit'
      ],
      specs: [
        { label: 'Fit', value: 'High-Rise Wide Leg' },
        { label: 'Fabric', value: 'Soft-Touch Denim' },
        { label: 'Detailing', value: '3D Florals & Pearls' },
        { label: 'Occasion', value: 'Brunch & Outings' }
      ],
      images: [
        '../assets/PastelFlower-AdornedDenim1.png',
        '../assets/2.jpg',
        '../assets/3.jpg',
        '../assets/4.jpg'
      ]
    },
    {
      id: 'avelora-bow-denim',
      aliases: ['mocha-lounge-set', 'avelora'],
      tag: 'LIMITED EDITION',
      categoryLabel: 'Bottom Wear • Bow & Lace',
      name: 'Avelora Bow Denim',
      price: '₹2,999',
      sizes: ['S', 'M', 'L', 'XL'],
      desc: 'MICHIN Womens Avelora Bow Denim | High-Rise Wide-Leg Jeans with Lace & Pearl Detailing. Give your wardrobe a statement upgrade with Avelora Bow Denim. Featuring an elegant oversized lace bow, delicate pearl accents and a beautifully detailed floral lace panel, these jeans bring a distinctive designer touch to classic denim.',
      highlights: [
        'Statement Oversized Lace Bow Detailing',
        'Floral Lace Panel & Pearl Accents',
        'Structured High-Rise Wide-Leg Cut'
      ],
      specs: [
        { label: 'Fit', value: 'High-Rise Wide Leg' },
        { label: 'Fabric', value: 'Mid-Weight Denim' },
        { label: 'Detailing', value: 'Lace Bow & Pearls' },
        { label: 'Occasion', value: 'Parties & Special Events' }
      ],
      images: [
        '../assets/avelorabowdenim.jpg',
        '../assets/avelorabowdenim2.jpg',
        '../assets/avelorabowdenim3.jpg'
      ]
    }
  ];

  // Match product from URL ?item=...
  const params = new URLSearchParams(window.location.search);
  const slug = (params.get('item') || '').toLowerCase();
  const product =
    CATALOG.find((p) => p.id === slug || p.aliases.includes(slug)) || CATALOG[0];

  document.title = `${product.name} | Michin Clothing Co.`;

  // Populate Product Details
  document.getElementById('crumbProductName').textContent = product.name;
  document.getElementById('pdpTag').textContent = product.tag;
  document.getElementById('pdpCategory').textContent = product.categoryLabel;
  document.getElementById('pdpTitle').textContent = product.name;
  document.getElementById('pdpPrice').textContent = product.price;
  document.getElementById('pdpDesc').textContent = product.desc;

  // Populate Images & Thumbnails
  const mainImg = document.getElementById('pdpMainImage');
  const thumbList = document.getElementById('pdpThumbList');
  mainImg.src = product.images[0];
  mainImg.alt = product.name;

  thumbList.innerHTML = product.images
    .map(
      (src, idx) => `
      <button type="button" class="pdp-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${src}">
        <img src="${src}" alt="${product.name} view ${idx + 1}" />
      </button>
    `
    )
    .join('');

  thumbList.querySelectorAll('.pdp-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      thumbList.querySelectorAll('.pdp-thumb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      mainImg.src = btn.getAttribute('data-src');
    });
  });

  // Populate Sizes
  let selectedSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
  const sizeGrid = document.getElementById('pdpSizeGrid');
  const selectedSizeLabel = document.getElementById('selectedSizeLabel');
  selectedSizeLabel.textContent = selectedSize;

  sizeGrid.innerHTML = product.sizes
    .map(
      (sz) => `
      <button type="button" class="pdp-size-btn ${sz === selectedSize ? 'active' : ''}" data-size="${sz}">
        ${sz}
      </button>
    `
    )
    .join('');

  sizeGrid.querySelectorAll('.pdp-size-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      sizeGrid.querySelectorAll('.pdp-size-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size');
      selectedSizeLabel.textContent = selectedSize;
    });
  });

  // Populate Highlights & Specs Table
  document.getElementById('pdpHighlights').innerHTML = product.highlights
    .map((h) => `<li>${h}</li>`)
    .join('');

  document.getElementById('pdpSpecTable').innerHTML = product.specs
    .map(
      (s) => `
      <div class="spec-cell">
        <span>${s.label}</span>
        <strong>${s.value}</strong>
      </div>
    `
    )
    .join('');

  // Auth State in Header
  function getActiveUser() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  }

  const user = getActiveUser();
  const guestNavAuth = document.getElementById('guestNavAuth');
  const loggedInProfileMenu = document.getElementById('loggedInProfileMenu');
  if (user && user.email) {
    guestNavAuth.hidden = true;
    loggedInProfileMenu.hidden = false;
    const initials = (user.name || 'M')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');
    document.getElementById('profileAvatar').textContent = initials || 'M';
    document.getElementById('reviewerName').value = user.name || '';
  }

  // Cart Drawer & Add to Bag (Redirects to auth.html if not logged in)
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    cart = [];
  }

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartBadge = document.getElementById('cartBadge');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartEmptyState = document.getElementById('cartEmptyState');
  const cartFooter = document.getElementById('cartFooter');
  const cartCountText = document.getElementById('cartCountText');
  const cartSubtotal = document.getElementById('cartSubtotal');

  function formatINR(amt) {
    return '₹' + amt.toLocaleString('en-IN');
  }

  function renderCart() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const totalAmt = cart.reduce((s, i) => s + i.price * i.qty, 0);
    cartBadge.textContent = totalQty;
    cartBadge.classList.toggle('hidden', totalQty === 0);
    cartCountText.textContent = `${totalQty} ${totalQty === 1 ? 'item' : 'items'}`;
    cartSubtotal.textContent = formatINR(totalAmt);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '';
      cartEmptyState.hidden = false;
      cartFooter.hidden = true;
      return;
    }

    cartEmptyState.hidden = true;
    cartFooter.hidden = false;
    cartItemsContainer.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
          <div class="cart-item-info">
            <h4 class="cart-item-title">${item.name}</h4>
            <p class="cart-item-meta">Size: ${item.size} &bull; ${formatINR(item.price)}</p>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-action="dec" data-index="${idx}">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn" data-action="inc" data-index="${idx}">+</button>
              <button type="button" class="cart-remove-btn" data-action="remove" data-index="${idx}">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function openCart() {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('pdpAddToBagBtn').addEventListener('click', () => {
    const currentUser = getActiveUser();
    if (!currentUser || !currentUser.email) {
      window.location.href = 'auth.html';
      return;
    }

    const numericPrice = Number(product.price.replace(/[^\d.]/g, '')) || 0;
    const existing = cart.find((i) => i.name === product.name && i.size === selectedSize);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        name: product.name,
        price: numericPrice,
        image: product.images[0],
        size: selectedSize,
        qty: 1
      });
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
    openCart();
  });

  cartItemsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-index'));
    const action = btn.getAttribute('data-action');
    if (!cart[idx]) return;

    if (action === 'inc') cart[idx].qty += 1;
    if (action === 'dec') {
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
    }
    if (action === 'remove') cart.splice(idx, 1);

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  });

  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);
  document.getElementById('clearCartBtn').addEventListener('click', () => {
    cart = [];
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
  });
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    alert(`Order Summary: ${cart.reduce((s, i) => s + i.qty, 0)} item(s) — Total ${cartSubtotal.textContent}`);
  });

  renderCart();

  // Reviews System (Default Verified Reviews + User Submitted Reviews)
  const defaultReviews = [
    {
      author: 'Riya Malhotra',
      rating: 5,
      date: '2 days ago',
      comment: 'The pearl and lace detailing looks so premium in person! High-rise waist fits true to size and feels super comfortable.'
    },
    {
      author: 'Sneha Kapoor',
      rating: 5,
      date: '1 week ago',
      comment: 'Wore this to a brunch date and got so many compliments. Denim fabric holds its wide-leg flare beautifully.'
    }
  ];

  let allReviewsMap = {};
  try {
    allReviewsMap = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || {};
  } catch {
    allReviewsMap = {};
  }

  function getProductReviews() {
    return [...(allReviewsMap[product.id] || []), ...defaultReviews];
  }

  function renderReviews() {
    const list = getProductReviews();
    const avg = (list.reduce((s, r) => s + r.rating, 0) / list.length).toFixed(1);

    document.getElementById('reviewBigScore').textContent = avg;
    document.getElementById('pdpRatingSummary').textContent = `(${avg} • ${list.length} Reviews)`;

    document.getElementById('reviewsList').innerHTML = list
      .map(
        (rev) => `
        <article class="review-item">
          <div class="review-top">
            <span class="review-author">${rev.author}</span>
            <span class="review-date">${rev.date}</span>
          </div>
          <div class="review-stars">${'★'.repeat(rev.rating)}${'☆'.repeat(5 - rev.rating)}</div>
          <p class="review-body">${rev.comment}</p>
        </article>
      `
      )
      .join('');
  }

  let chosenRating = 5;
  const starButtons = document.querySelectorAll('.star-btn');
  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenRating = Number(btn.getAttribute('data-star'));
      starButtons.forEach((b) => {
        b.classList.toggle('active', Number(b.getAttribute('data-star')) <= chosenRating);
      });
    });
  });

  document.getElementById('reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const author = document.getElementById('reviewerName').value.trim();
    const comment = document.getElementById('reviewComment').value.trim();
    if (!author || !comment) return;

    const existingUserReviews = allReviewsMap[product.id] || [];
    existingUserReviews.unshift({
      author,
      rating: chosenRating,
      date: 'Just now',
      comment
    });

    allReviewsMap[product.id] = existingUserReviews;
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviewsMap));

    document.getElementById('reviewStatus').textContent = 'Thank you! Your review has been posted.';
    document.getElementById('reviewComment').value = '';
    renderReviews();
  });

  renderReviews();
});