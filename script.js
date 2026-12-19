/* ==========================================================================
   SHUBH AARAMBH FASHION HOUSE — APPLICATION SCRIPT
   Pure Vanilla JS · SPA Hash Router · LocalStorage Cart · ₹499 Fixed Price
   ========================================================================== */

(function () {
  'use strict';

  const FIXED_PRICE = 499;
  const CART_KEY = 'safh_cart_v1';

  const STORE_INFO = {
    name: 'SHUBH AARAMBH FASHION HOUSE',
    tagline: 'Style for Everyone. Just ₹499.',
    phones: ['8750989441', '8882661174'],
    address: 'Mangal Bazzar Chowk, Najafgarh, New Delhi, India.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mangal+Bazzar+Chowk+Najafgarh+New+Delhi+India'
  };

  /* Verified Real Footwear Photography (Unsplash) */
  const MEDIA = {
    hero: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1600&q=85',
    promo: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=1100&q=80',
    categories: [
      {
        name: 'Men',
        subtitle: 'Sneakers, runners & high-tops',
        image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Women',
        subtitle: 'Everyday sneakers & occasion pairs',
        image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Kids',
        subtitle: 'Active sports & playful casuals',
        image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80'
      },
      {
        name: 'Unisex',
        subtitle: 'Classic low-tops & daily wear',
        image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80'
      }
    ]
  };

  /* 24 Distinct Products — Every Product Has a Unique Verified Photograph */
  const PRODUCTS = [
    /* MEN (8) */
    {
      id: 'SA-101',
      name: 'AeroPulse Red Running Shoe',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      description: 'Lightweight crimson running shoe with breathable mesh upper and cushioned sole built for daily walks, jogs and gym sessions.'
    },
    {
      id: 'SA-102',
      name: 'CourtRise Red High-Top',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?auto=format&fit=crop&w=900&q=80',
      description: 'Statement high-top sports sneaker featuring padded ankle support, durable rubber outsole and bold all-red finish.'
    },
    {
      id: 'SA-103',
      name: 'Saddle Tan Casual Sneaker',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      description: 'Warm tan everyday sneaker with contrast black collar and stitched white sole that pairs cleanly with jeans or chinos.'
    },
    {
      id: 'SA-104',
      name: 'StreetCraft Orange Low-Top',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80',
      description: 'Color-blocked black, white and burnt-orange low-top sneaker crafted for college, travel and weekend streetwear.'
    },
    {
      id: 'SA-105',
      name: 'Obsidian Matte Daily Sneaker',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=900&q=80',
      description: 'Sleek all-black low-top with wipe-clean finish and cushioned footbed — practical for office commutes and everyday wear.'
    },
    {
      id: 'SA-106',
      name: 'Varsity Court High-Top',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Popular',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80',
      description: 'Classic red, black and white court high-top offering sturdy lace-up lockdown and textured court grip.'
    },
    {
      id: 'SA-107',
      name: 'Olive Trail Retro Runner',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80',
      description: 'Muted olive retro runner with crisp white midsole and soft heel cushioning for all-day walking comfort.'
    },
    {
      id: 'SA-108',
      name: 'Heritage Tan Leather Low-Top',
      category: 'Men',
      price: FIXED_PRICE,
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: '',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1549298916-f52d724204b4?auto=format&fit=crop&w=900&q=80',
      description: 'Smart-casual tan lace-up pair featuring smooth matte paneling and a versatile low-profile sole.'
    },

    /* WOMEN (5) */
    {
      id: 'SA-201',
      name: 'Pastel Cloud Casual Sneaker',
      category: 'Women',
      price: FIXED_PRICE,
      sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
      description: 'Soft pastel layered casual sneaker with lightweight sole and easy lace-up fit for daily outfits and outings.'
    },
    {
      id: 'SA-202',
      name: 'Blush Suede Walking Runner',
      category: 'Women',
      price: FIXED_PRICE,
      sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80',
      description: 'Blush pink and grey textured runner with supportive heel counter designed for comfortable everyday errands.'
    },
    {
      id: 'SA-203',
      name: 'Coral Air Daily Runner',
      category: 'Women',
      price: FIXED_PRICE,
      sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=900&q=80',
      description: 'Crisp white athletic shoe accented with coral-orange trim and responsive cushioning for active mornings.'
    },
    {
      id: 'SA-204',
      name: 'Ivory Minimal Everyday Sneaker',
      category: 'Women',
      price: FIXED_PRICE,
      sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&w=900&q=80',
      description: 'Clean pure-white everyday sneaker with subtle dark heel accent that pairs effortlessly with dresses and denim.'
    },
    {
      id: 'SA-205',
      name: 'Azure Blossom Party Heel',
      category: 'Women',
      price: FIXED_PRICE,
      sizes: ['UK 4', 'UK 5', 'UK 6', 'UK 7'],
      badge: 'Occasion',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
      description: 'Pointed-toe blue floral heel pump with cushioned insole for festive gatherings, weddings and evening wear.'
    },

    /* KIDS (5) */
    {
      id: 'SA-301',
      name: 'Volt Flash Sports Trainer',
      category: 'Kids',
      price: FIXED_PRICE,
      sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
      description: 'Bright neon sports shoe built with flexible outsole and snug fit for playground sprints and school sports.'
    },
    {
      id: 'SA-302',
      name: 'Ruby Canvas High-Top',
      category: 'Kids',
      price: FIXED_PRICE,
      sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&w=900&q=80',
      description: 'Durable red canvas high-top with reinforced toe cap and classic rubber sole built for active kids.'
    },
    {
      id: 'SA-303',
      name: 'Confetti Chunky Sneaker',
      category: 'Kids',
      price: FIXED_PRICE,
      sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
      badge: 'Popular',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80',
      description: 'Playful multicolor casual sneaker with soft inner lining and grippy tread for all-day fun.'
    },
    {
      id: 'SA-304',
      name: 'Junior Court White Sneaker',
      category: 'Kids',
      price: FIXED_PRICE,
      sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
      badge: '',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=900&q=80',
      description: 'Clean white low-top court shoe that wipes clean easily — ideal for casual weekends and school activities.'
    },
    {
      id: 'SA-305',
      name: 'Sunburst Active Runner',
      category: 'Kids',
      price: FIXED_PRICE,
      sizes: ['UK 1', 'UK 2', 'UK 3', 'UK 4', 'UK 5'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80',
      description: 'Energetic mustard-yellow and white runner with cushioned heel and durable outsole for non-stop play.'
    },

    /* UNISEX (6) */
    {
      id: 'SA-401',
      name: 'Monochrome White Classic',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80',
      description: 'Timeless minimalist white court sneaker with clean stitching and cushioned insole suited to every wardrobe.'
    },
    {
      id: 'SA-402',
      name: 'Crisp White Street Low-Top',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Popular',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?auto=format&fit=crop&w=900&q=80',
      description: 'Structured all-white street low-top featuring perforated toe box and firm, supportive cupsole.'
    },
    {
      id: 'SA-403',
      name: 'Maroon Canvas Skate Shoe',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Best Seller',
      section: 'best',
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
      description: 'Deep maroon canvas low-top with white side stripe and flat vulcanized rubber sole for laid-back daily wear.'
    },
    {
      id: 'SA-404',
      name: 'Peach Dusk Mid-Top Sneaker',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9'],
      badge: 'New',
      section: 'new',
      image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=900&q=80',
      description: 'Retro peach, cream and black mid-top with padded collar and clean gum-tone sole for everyday styling.'
    },
    {
      id: 'SA-405',
      name: 'CloudKnit Grey Slip-On',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: 'Daily Wear',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?auto=format&fit=crop&w=900&q=80',
      description: 'Ultra-light breathable grey knit slip-on sneaker built for effortless errands, travel and daily comfort.'
    },
    {
      id: 'SA-406',
      name: 'CheckMate Retro Low-Top',
      category: 'Unisex',
      price: FIXED_PRICE,
      sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      badge: '',
      section: 'catalog',
      image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=900&q=80',
      description: 'Sharp black, white and red low-top sneaker blending classic basketball lines with everyday versatility.'
    }
  ];

  const INDIAN_STATES = [
    'Delhi', 'Haryana', 'Uttar Pradesh', 'Rajasthan', 'Punjab', 'Maharashtra',
    'Karnataka', 'Gujarat', 'Tamil Nadu', 'West Bengal', 'Madhya Pradesh',
    'Bihar', 'Telangana', 'Andhra Pradesh', 'Kerala', 'Odisha', 'Jharkhand',
    'Assam', 'Uttarakhand', 'Himachal Pradesh', 'Chandigarh', 'Jammu & Kashmir',
    'Goa', 'Chhattisgarh'
  ];

  /* Helpers */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  /* Cart Persistence (Strictly enforces ₹499 per pair) */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .filter((item) => item && getProductById(item.id) && typeof item.size === 'string')
        .map((item) => ({
          id: item.id,
          size: item.size,
          qty: Math.max(1, Math.min(20, parseInt(item.qty, 10) || 1))
        }));
    } catch (e) {
      return [];
    }
  }

  let cart = loadCart();

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      /* ignore storage errors in restricted browsing modes */
    }
    updateCartBadge();
  }

  function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartTotal() {
    return getCartCount() * FIXED_PRICE;
  }

  function updateCartBadge() {
    const count = getCartCount();
    const badge = $('#cartBadge');
    if (badge) badge.textContent = String(count);
  }

  function addToCart(productId, size, qty) {
    const product = getProductById(productId);
    if (!product || !size) return;
    const safeQty = Math.max(1, Math.min(20, parseInt(qty, 10) || 1));
    const existing = cart.find((item) => item.id === productId && item.size === size);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + safeQty);
    } else {
      cart.push({ id: productId, size: size, qty: safeQty });
    }
    saveCart();
    showToast(`Added ${product.name} (${size}) to cart.`, '<a href="#/cart">View Cart</a>');
  }

  function updateCartItemQty(index, delta) {
    if (!cart[index]) return;
    const nextQty = cart[index].qty + delta;
    if (nextQty <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].qty = Math.min(20, nextQty);
    }
    saveCart();
    renderCart();
  }

  function removeCartItem(index) {
    if (!cart[index]) return;
    cart.splice(index, 1);
    saveCart();
    renderCart();
  }

  /* Toast */
  let toastTimer = null;
  function showToast(message, actionHTML) {
    const toast = $('#toast');
    if (!toast) return;
    toast.innerHTML = `<span>${escapeHTML(message)}</span>${actionHTML || ''}`;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3400);
  }

  /* Shared Card Renderer */
  function productCardHTML(product) {
    const sizeRange = `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`;
    const badgeHTML = product.badge
      ? `<span class="product-tag${product.badge === 'New' ? ' product-tag-light' : ''}">${escapeHTML(product.badge)}</span>`
      : '';

    return `
      <article class="product-card">
        <a class="product-media" href="#/product/${encodeURIComponent(product.id)}" aria-label="${escapeHTML(product.name)}">
          ${badgeHTML}
          <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
        </a>
        <div class="product-body">
          <span class="product-cat">${escapeHTML(product.category)}</span>
          <h3 class="product-name">
            <a href="#/product/${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a>
          </h3>
          <div class="product-meta">
            <span class="product-price">${formatINR(FIXED_PRICE)}</span>
            <span class="product-sizes">${escapeHTML(sizeRange)}</span>
          </div>
          <a class="product-cta" href="#/product/${encodeURIComponent(product.id)}">
            <span>Select Size</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </article>
    `;
  }

  /* Render Home */
  function renderHomeStatic() {
    const heroImg = $('#heroImage');
    if (heroImg) heroImg.src = MEDIA.hero;

    const promoImg = $('#promoImage');
    if (promoImg) promoImg.src = MEDIA.promo;

    const catGrid = $('#categoryGrid');
    if (catGrid) {
      catGrid.innerHTML = MEDIA.categories.map((cat) => `
        <a class="category-card" href="#/shop?cat=${encodeURIComponent(cat.name)}">
          <img src="${cat.image}" alt="${escapeHTML(cat.name)} footwear collection" loading="lazy">
          <div class="category-overlay">
            <strong>${escapeHTML(cat.name)}</strong>
            <span>${escapeHTML(cat.subtitle)} &middot; ₹499</span>
          </div>
        </a>
      `).join('');
    }

    const bestGrid = $('#bestSellersGrid');
    if (bestGrid) {
      const best = PRODUCTS.filter((p) => p.section === 'best');
      bestGrid.innerHTML = best.map(productCardHTML).join('');
    }

    const newGrid = $('#newArrivalsGrid');
    if (newGrid) {
      const arrivals = PRODUCTS.filter((p) => p.section === 'new');
      newGrid.innerHTML = arrivals.map(productCardHTML).join('');
    }
  }

  /* Shop State & Render */
  let shopState = {
    category: 'All',
    query: '',
    sort: 'featured'
  };

  function getFilteredProducts() {
    const q = shopState.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catOk = shopState.category === 'All' || p.category === shopState.category;
      const queryOk = !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return catOk && queryOk;
    });

    if (shopState.sort === 'new') {
      list = list.slice().sort((a, b) => (b.section === 'new') - (a.section === 'new'));
    } else if (shopState.sort === 'name-asc') {
      list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
    } else if (shopState.sort === 'name-desc') {
      list = list.slice().sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }

  function renderShop() {
    const list = getFilteredProducts();
    const title = shopState.category === 'All' ? 'All Shoes' : `${shopState.category} Collection`;
    $('#shopTitle').textContent = title;
    $('#shopBreadcrumb').textContent = title;
    $('#shopSubtitle').textContent = shopState.query
      ? `Showing results for "${shopState.query}" — every pair fixed at ₹499.`
      : 'Every single pair is priced at ₹499. Pick a style to select your size.';
    $('#shopCount').textContent = `${list.length} ${list.length === 1 ? 'pair' : 'pairs'}`;

    $$('#categoryChips .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.cat === shopState.category);
    });

    const searchEl = $('#shopSearchInput');
    if (searchEl && searchEl.value !== shopState.query) {
      searchEl.value = shopState.query;
    }

    const sortEl = $('#shopSortSelect');
    if (sortEl) sortEl.value = shopState.sort;

    const grid = $('#shopGrid');
    const empty = $('#shopEmpty');

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = list.map(productCardHTML).join('');
    }
  }

  /* Product Detail Render */
  function renderProductDetail(productId) {
    const product = getProductById(productId);
    const container = $('#detailContainer');
    const crumbs = $('#detailBreadcrumbs');
    const relatedGrid = $('#relatedGrid');

    if (!product) {
      crumbs.innerHTML = `<a href="#/home">Home</a><span>/</span><span>Not Found</span>`;
      container.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h2>Product not found</h2>
          <p>The pair you are looking for is not available in our current list.</p>
          <a class="btn btn-primary" href="#/shop">Browse All Shoes</a>
        </div>
      `;
      relatedGrid.innerHTML = '';
      return;
    }

    let selectedSize = '';
    let selectedQty = 1;

    crumbs.innerHTML = `
      <a href="#/home">Home</a>
      <span aria-hidden="true">/</span>
      <a href="#/shop?cat=${encodeURIComponent(product.category)}">${escapeHTML(product.category)}</a>
      <span aria-hidden="true">/</span>
      <span>${escapeHTML(product.name)}</span>
    `;

    const waText = encodeURIComponent(
      `Hello ${STORE_INFO.name}, I am interested in ${product.name} (${product.id}) priced at ₹499. Please confirm available sizes.`
    );

    container.innerHTML = `
      <div class="detail-media">
        <img src="${product.image}" alt="${escapeHTML(product.name)}">
      </div>
      <div class="detail-info">
        <span class="product-cat">${escapeHTML(product.category)} &middot; ID: ${escapeHTML(product.id)}</span>
        <h1>${escapeHTML(product.name)}</h1>
        <div class="detail-price-row">
          <span class="detail-price">${formatINR(FIXED_PRICE)}</span>
          <span class="detail-price-note">Fixed store price · Inclusive of all taxes</span>
        </div>
        <p class="detail-desc">${escapeHTML(product.description)}</p>

        <div class="selector-group">
          <div class="selector-head">
            <span class="selector-label">Select Size</span>
            <span class="size-hint">Required before adding</span>
          </div>
          <div class="size-grid" id="detailSizeGrid">
            ${product.sizes.map((s) => `<button type="button" class="size-btn" data-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`).join('')}
          </div>
          <div class="field-error" id="sizeError" role="alert"></div>
        </div>

        <div class="selector-group">
          <div class="selector-head">
            <span class="selector-label">Quantity</span>
          </div>
          <div class="qty-stepper">
            <button type="button" id="detailQtyMinus" aria-label="Decrease quantity">&minus;</button>
            <span id="detailQtyVal">1</span>
            <button type="button" id="detailQtyPlus" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div class="detail-actions">
          <button type="button" class="btn btn-primary btn-block" id="addToCartBtn">Add to Cart — ${formatINR(FIXED_PRICE)}</button>
          <a class="btn btn-outline btn-block" href="https://wa.me/918750989441?text=${waText}" target="_blank" rel="noopener">Ask Size on WhatsApp</a>
        </div>

        <ul class="detail-specs">
          <li><strong>Flat Price:</strong> Every pair costs exactly ₹499.</li>
          <li><strong>Store Location:</strong> Mangal Bazzar Chowk, Najafgarh, New Delhi.</li>
          <li><strong>Call Store:</strong> <a href="tel:+918750989441" style="text-decoration:underline;">8750989441</a> / <a href="tel:+918882661174" style="text-decoration:underline;">8882661174</a></li>
        </ul>
      </div>
    `;

    $$('#detailSizeGrid .size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        $$('#detailSizeGrid .size-btn').forEach((b) => b.classList.toggle('selected', b === btn));
        $('#sizeError').textContent = '';
      });
    });

    $('#detailQtyMinus').addEventListener('click', () => {
      if (selectedQty > 1) {
        selectedQty -= 1;
        $('#detailQtyVal').textContent = String(selectedQty);
        $('#addToCartBtn').textContent = `Add to Cart — ${formatINR(selectedQty * FIXED_PRICE)}`;
      }
    });

    $('#detailQtyPlus').addEventListener('click', () => {
      if (selectedQty < 20) {
        selectedQty += 1;
        $('#detailQtyVal').textContent = String(selectedQty);
        $('#addToCartBtn').textContent = `Add to Cart — ${formatINR(selectedQty * FIXED_PRICE)}`;
      }
    });

    $('#addToCartBtn').addEventListener('click', () => {
      if (!selectedSize) {
        $('#sizeError').textContent = 'Please select a shoe size before adding to cart.';
        return;
      }
      addToCart(product.id, selectedSize, selectedQty);
    });

    /* Related Products */
    const related = PRODUCTS
      .filter((p) => p.id !== product.id && p.category === product.category)
      .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map(productCardHTML).join('');
  }

  /* Cart Render */
  function renderCart() {
    const count = getCartCount();
    const total = getCartTotal();
    $('#cartSubtitle').textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
    const target = $('#cartContent');

    if (cart.length === 0) {
      target.innerHTML = `
        <div class="empty-state">
          <h2>Your cart is empty</h2>
          <p>Explore our Men's, Women's, Kids' and Unisex footwear — every pair is just ₹499.</p>
          <a class="btn btn-primary" href="#/shop">Shop Collection</a>
        </div>
      `;
      return;
    }

    const itemsHTML = cart.map((item, idx) => {
      const p = getProductById(item.id);
      if (!p) return '';
      const lineTotal = item.qty * FIXED_PRICE;
      return `
        <div class="cart-item">
          <a class="cart-thumb" href="#/product/${encodeURIComponent(p.id)}">
            <img src="${p.image}" alt="${escapeHTML(p.name)}">
          </a>
          <div class="cart-item-info">
            <h3><a href="#/product/${encodeURIComponent(p.id)}">${escapeHTML(p.name)}</a></h3>
            <p>${escapeHTML(p.category)} &middot; Size: <strong>${escapeHTML(item.size)}</strong> &middot; ${formatINR(FIXED_PRICE)} each</p>
            <div class="cart-item-actions">
              <div class="qty-stepper">
                <button type="button" data-action="dec" data-idx="${idx}" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-action="rm" data-idx="${idx}">Remove</button>
            </div>
          </div>
          <div class="cart-line-total">${formatINR(lineTotal)}</div>
        </div>
      `;
    }).join('');

    target.innerHTML = `
      <div class="cart-layout">
        <div class="cart-list">${itemsHTML}</div>
        <aside class="summary-card">
          <h2>Order Summary</h2>
          <div class="summary-row">
            <span>Items (${count} &times; ${formatINR(FIXED_PRICE)})</span>
            <span>${formatINR(total)}</span>
          </div>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatINR(total)}</span>
          </div>
          <div class="summary-row">
            <span>Store Pickup</span>
            <span>Free (Najafgarh)</span>
          </div>
          <div class="summary-total">
            <span>Grand Total</span>
            <span>${formatINR(total)}</span>
          </div>
          <p class="summary-note">Online payment coming soon. No Cash on Delivery available.</p>
          <a class="btn btn-primary btn-block" href="#/checkout">Proceed to Checkout</a>
          <a class="btn btn-outline btn-block" href="#/shop">Continue Shopping</a>
        </aside>
      </div>
    `;

    $$('[data-action]', target).forEach((btn) => {
      const idx = Number(btn.dataset.idx);
      btn.addEventListener('click', () => {
        if (btn.dataset.action === 'inc') updateCartItemQty(idx, 1);
        else if (btn.dataset.action === 'dec') updateCartItemQty(idx, -1);
        else if (btn.dataset.action === 'rm') removeCartItem(idx);
      });
    });
  }

  /* Checkout Render */
  function renderCheckout() {
    const target = $('#checkoutContent');
    const count = getCartCount();
    const total = getCartTotal();

    if (cart.length === 0) {
      target.innerHTML = `
        <div class="empty-state">
          <h2>Your cart is empty</h2>
          <p>Add a pair of shoes before proceeding to checkout.</p>
          <a class="btn btn-primary" href="#/shop">Browse Footwear</a>
        </div>
      `;
      return;
    }

    const summaryItemsHTML = cart.map((item) => {
      const p = getProductById(item.id);
      if (!p) return '';
      return `
        <div class="summary-mini">
          <div class="summary-mini-thumb">
            <img src="${p.image}" alt="${escapeHTML(p.name)}">
          </div>
          <div>
            <strong>${escapeHTML(p.name)}</strong>
            <span>${escapeHTML(item.size)} &middot; Qty ${item.qty}</span>
          </div>
          <div><strong>${formatINR(item.qty * FIXED_PRICE)}</strong></div>
        </div>
      `;
    }).join('');

    target.innerHTML = `
      <div class="checkout-layout">
        <form class="checkout-form-card" id="checkoutForm" novalidate>
          <div class="checkout-section">
            <h2>Customer &amp; Delivery Details</h2>
            <div class="form-grid">
              <div class="field">
                <label for="custName">Customer Name *</label>
                <input id="custName" name="name" type="text" required autocomplete="name" placeholder="Full name">
              </div>
              <div class="field">
                <label for="custPhone">Phone Number *</label>
                <input id="custPhone" name="phone" type="tel" required inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" autocomplete="tel" placeholder="10-digit mobile number">
              </div>
              <div class="field field-full">
                <label for="custEmail">Email Address (Optional)</label>
                <input id="custEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com">
              </div>
              <div class="field field-full">
                <label for="custAddress">Full Delivery Address *</label>
                <textarea id="custAddress" name="address" required autocomplete="street-address" placeholder="House / Flat no., Street, Locality, Landmark"></textarea>
              </div>
              <div class="field">
                <label for="custCity">City *</label>
                <input id="custCity" name="city" type="text" required autocomplete="address-level2" placeholder="e.g. New Delhi">
              </div>
              <div class="field">
                <label for="custState">State *</label>
                <select id="custState" name="state" required>
                  <option value="">Select state</option>
                  ${INDIAN_STATES.map((st) => `<option value="${escapeHTML(st)}"${st === 'Delhi' ? ' selected' : ''}>${escapeHTML(st)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="custPin">PIN Code *</label>
                <input id="custPin" name="pin" type="text" required inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="postal-code" placeholder="6-digit PIN code">
              </div>
            </div>
          </div>

          <div class="checkout-section">
            <h2>Payment Method</h2>
            <div class="payment-grid">
              <label class="pay-option">
                <input type="radio" name="payment" value="UPI" checked>
                <span class="pay-option-text">
                  <strong>UPI</strong>
                  <small>GPay, PhonePe, Paytm</small>
                </span>
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="Debit Card">
                <span class="pay-option-text">
                  <strong>Debit Card</strong>
                  <small>Visa, Mastercard, RuPay</small>
                </span>
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="Credit Card">
                <span class="pay-option-text">
                  <strong>Credit Card</strong>
                  <small>Visa, Mastercard, RuPay</small>
                </span>
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="Net Banking">
                <span class="pay-option-text">
                  <strong>Net Banking</strong>
                  <small>All major Indian banks</small>
                </span>
              </label>
            </div>
            <p class="cod-note">Cash on Delivery is not available. Online Payment Coming Soon.</p>
          </div>

          <div class="field-error" id="checkoutError" role="alert"></div>

          <div style="margin-top:16px;">
            <button type="submit" class="btn btn-primary btn-block">Continue — Online Payment Coming Soon</button>
          </div>
        </form>

        <aside class="summary-card">
          <h2>Order Summary (${count})</h2>
          <div class="summary-items">${summaryItemsHTML}</div>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatINR(total)}</span>
          </div>
          <div class="summary-row">
            <span>Delivery</span>
            <span>Calculated soon</span>
          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>${formatINR(total)}</span>
          </div>
          <p class="summary-note">Every pair fixed at ₹499. Prefer to confirm sizes directly? Call <a href="tel:+918750989441" style="text-decoration:underline;">8750989441</a> or <a href="tel:+918882661174" style="text-decoration:underline;">8882661174</a>.</p>
        </aside>
      </div>
    `;

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const err = $('#checkoutError');
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const city = form.city.value.trim();
      const state = form.state.value.trim();
      const address = form.address.value.trim();
      const pin = form.pin.value.trim();
      const payment = form.payment.value;

      if (!name || !address || !city || !state) {
        err.textContent = 'Please complete all required customer and address fields.';
        return;
      }
      if (!/^[6-9]\d{9}$/.test(phone)) {
        err.textContent = 'Please enter a valid 10-digit Indian mobile number.';
        return;
      }
      if (!/^\d{6}$/.test(pin)) {
        err.textContent = 'Please enter a valid 6-digit PIN code.';
        return;
      }
      err.textContent = '';

      const lines = cart.map((item) => {
        const p = getProductById(item.id);
        return `- ${p ? p.name : item.id} (${item.size}) x${item.qty} = ₹${item.qty * FIXED_PRICE}`;
      }).join('\n');

      const waMsg = encodeURIComponent(
        `Hello ${STORE_INFO.name},\nI want to check availability for:\n${lines}\nTotal: ${formatINR(total)}\nName: ${name}\nPhone: ${phone}\nAddress: ${address}, ${city}, ${state} - ${pin}\nPreferred Online Mode: ${payment}`
      );

      target.innerHTML = `
        <div class="coming-soon-panel">
          <h2>Online Payment Coming Soon</h2>
          <p>Thank you, <strong>${escapeHTML(name)}</strong>. Your selected payment mode (<strong>${escapeHTML(payment)}</strong>) is not active yet because this website is currently a frontend showcase.</p>
          <p><strong>No order has been placed and no payment has been charged.</strong> Your cart (${count} ${count === 1 ? 'pair' : 'pairs'} &middot; ${formatINR(total)}) is saved safely in your browser.</p>
          <p>You can share this selection directly with our Najafgarh store team on WhatsApp or call us to confirm sizes and pickup at Mangal Bazzar Chowk.</p>
          <div class="coming-soon-actions">
            <a class="btn btn-primary" href="https://wa.me/918750989441?text=${waMsg}" target="_blank" rel="noopener">Enquire on WhatsApp</a>
            <a class="btn btn-outline" href="tel:+918750989441">Call 8750989441</a>
            <a class="btn btn-outline" href="#/cart">Back to Cart</a>
          </div>
        </div>
      `;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Router */
  function showView(viewId) {
    $$('.view').forEach((v) => {
      v.hidden = v.id !== viewId;
    });
  }

  function updateActiveNav(key) {
    $$('[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === key);
    });
  }

  function route() {
    closeDrawer();
    const rawHash = (window.location.hash || '#/home').replace(/^#/, '');
    const [pathPart, queryPart] = rawHash.split('?');
    const path = pathPart || '/home';
    const params = new URLSearchParams(queryPart || '');

    if (path === '/home' || path === '/' || path === '/home#about') {
      showView('view-home');
      updateActiveNav('home');
      if (rawHash.includes('#about')) {
        setTimeout(() => {
          const about = $('#about');
          if (about) about.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }

    if (path === '/shop') {
      const cat = params.get('cat') || 'All';
      const validCats = ['All', 'Men', 'Women', 'Kids', 'Unisex'];
      shopState.category = validCats.includes(cat) ? cat : 'All';
      shopState.query = params.get('q') || '';
      showView('view-shop');
      updateActiveNav(shopState.category === 'All' ? 'shop' : shopState.category);
      renderShop();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (path.startsWith('/product/')) {
      const id = decodeURIComponent(path.slice('/product/'.length));
      showView('view-product');
      const prod = getProductById(id);
      updateActiveNav(prod ? prod.category : '');
      renderProductDetail(id);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (path === '/cart') {
      showView('view-cart');
      updateActiveNav('cart');
      renderCart();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (path === '/checkout') {
      showView('view-checkout');
      updateActiveNav('cart');
      renderCheckout();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    /* Fallback */
    window.location.hash = '#/home';
  }

  /* Drawer & Search Controls */
  function openDrawer() {
    $('#mobileDrawer').hidden = false;
    $('#drawerBackdrop').hidden = false;
    $('#menuToggle').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    $('#mobileDrawer').hidden = true;
    $('#drawerBackdrop').hidden = true;
    $('#menuToggle').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function closeSearch() {
    $('#searchPanel').hidden = true;
    $('#searchToggle').setAttribute('aria-expanded', 'false');
  }

  function bindGlobalEvents() {
    $('#menuToggle').addEventListener('click', () => {
      if ($('#mobileDrawer').hidden) openDrawer();
      else closeDrawer();
    });
    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', closeDrawer);

    $('#searchToggle').addEventListener('click', () => {
      const panel = $('#searchPanel');
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      $('#searchToggle').setAttribute('aria-expanded', String(willOpen));
      if (willOpen) {
        setTimeout(() => $('#headerSearchInput').focus(), 20);
      }
    });

    $('#searchClose').addEventListener('click', closeSearch);

    $('#headerSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('#headerSearchInput').value.trim();
      closeSearch();
      window.location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : '#/shop';
    });

    /* Shop controls */
    $$('#categoryChips .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const cat = chip.dataset.cat;
        shopState.category = cat;
        const nextHash = cat === 'All'
          ? (shopState.query ? `#/shop?q=${encodeURIComponent(shopState.query)}` : '#/shop')
          : `#/shop?cat=${encodeURIComponent(cat)}${shopState.query ? '&q=' + encodeURIComponent(shopState.query) : ''}`;
        if (window.location.hash !== nextHash) {
          window.location.hash = nextHash;
        } else {
          renderShop();
        }
      });
    });

    $('#shopSearchInput').addEventListener('input', (e) => {
      shopState.query = e.target.value;
      renderShop();
    });

    $('#shopSortSelect').addEventListener('change', (e) => {
      shopState.sort = e.target.value;
      renderShop();
    });

    $('#shopResetBtn').addEventListener('click', () => {
      shopState.category = 'All';
      shopState.query = '';
      shopState.sort = 'featured';
      window.location.hash = '#/shop';
      renderShop();
    });

    /* Close overlays on Escape */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeSearch();
      }
    });

    /* Sync direct anchor link to #about from home/other views */
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href="#/home#about"]');
      if (link && (window.location.hash === '#/home' || !window.location.hash)) {
        e.preventDefault();
        closeDrawer();
        const about = $('#about');
        if (about) about.scrollIntoView({ behavior: 'smooth' });
      }
    });

    window.addEventListener('hashchange', route);
  }

  /* Init */
  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    renderHomeStatic();
    updateCartBadge();
    bindGlobalEvents();
    route();
  });
})();
