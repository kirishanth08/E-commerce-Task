/* ================================================
   LUXE — Modern Shopping | app.js
   Core application logic
   ================================================ */

// ===== STATE =====
const state = {
  cart:           JSON.parse(localStorage.getItem('luxe_cart')    || '[]'),
  wishlist:       JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'),
  activeCategory: "All",
  searchQuery:    "",
  maxPrice:       1000,
  minRating:      0,
  inStockOnly:    false,
  onSaleOnly:     false,
  sortBy:         "default",
  quickViewProduct: null,
  modalQty:       1,
};

// ===== PERSISTENCE =====
function saveCart()     { localStorage.setItem('luxe_cart',     JSON.stringify(state.cart));     }
function saveWishlist() { localStorage.setItem('luxe_wishlist', JSON.stringify(state.wishlist)); }

// ===== TOAST =====
function showToast(msg, emoji = '✅') {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = emoji + ' ' + msg;
  document.getElementById('toastContainer').appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 400);
  }, 2800);
}

// ===== CATEGORY BAR =====
function renderCategories() {
  document.getElementById('categoryBar').innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${cat === state.activeCategory ? 'active' : ''}"
      onclick="setCategory('${cat}')">${cat}</button>
  `).join('');
}

function setCategory(cat) {
  state.activeCategory = cat;
  renderCategories();
  renderProducts();
}

// ===== STARS =====
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ===== PRODUCT FILTERING & SORTING =====
function getFilteredProducts() {
  let prods = [...PRODUCTS];

  if (state.activeCategory !== "All")
    prods = prods.filter(p => p.category === state.activeCategory);

  if (state.searchQuery) {
    const q = state.searchQuery.toLowerCase();
    prods = prods.filter(p =>
      p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }

  prods = prods.filter(p => p.price  <= state.maxPrice);
  prods = prods.filter(p => p.rating >= state.minRating);

  if (state.inStockOnly) prods = prods.filter(p => p.inStock);
  if (state.onSaleOnly)  prods = prods.filter(p => p.badge === 'Sale' || p.oldPrice);

  const sorts = {
    'price-asc':  (a, b) => a.price  - b.price,
    'price-desc': (a, b) => b.price  - a.price,
    'rating':     (a, b) => b.rating - a.rating,
    'name':       (a, b) => a.name.localeCompare(b.name),
  };
  if (sorts[state.sortBy]) prods.sort(sorts[state.sortBy]);

  return prods;
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
  const grid  = document.getElementById('productGrid');
  const prods = getFilteredProducts();

  document.getElementById('productsCount').textContent =
    `${prods.length} product${prods.length !== 1 ? 's' : ''} found`;

  if (prods.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🔍</div>
        <h3>No products found</h3>
        <p>Try adjusting your filters or search term.</p>
      </div>`;
    return;
  }

  grid.innerHTML = prods.map(p => {
    const inCart     = state.cart.find(i => i.id === p.id);
    const inWishlist = state.wishlist.find(i => i.id === p.id);
    return `
      <div class="product-card" onclick="openQuickView(${p.id})">
        <div class="card-img-wrap">
          ${p.badge ? `<span class="card-badge ${p.badge === 'New' ? 'new' : ''}">${p.badge}</span>` : ''}
          <button class="wishlist-btn ${inWishlist ? 'active' : ''}"
            onclick="toggleWishlist(event, ${p.id})">${inWishlist ? '❤️' : '🤍'}</button>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="quick-view">Quick View</div>
        </div>
        <div class="card-body">
          <div class="card-category">${p.category}</div>
          <div class="card-title">${p.name}</div>
          <div class="card-rating">
            <span class="stars">${renderStars(p.rating)}</span>
            <span class="rating-count">(${p.reviews.toLocaleString()})</span>
          </div>
          <div class="card-footer">
            <div class="card-price">
              <span class="price-now">$${p.price}</span>
              ${p.oldPrice ? `<span class="price-old">$${p.oldPrice}</span>` : ''}
            </div>
            <button class="add-to-cart ${inCart ? 'in-cart' : ''}"
              onclick="addToCart(event, ${p.id})"
              title="${inCart ? 'In Cart' : 'Add to Cart'}">
              ${inCart ? '✓' : '+'}
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ===== CART =====
function addToCart(e, id, qty = 1) {
  if (e) e.stopPropagation();
  const product  = PRODUCTS.find(p => p.id === id);
  const existing = state.cart.find(i => i.id === id);

  if (existing) {
    existing.qty += qty;
    showToast('Updated quantity in cart', '🛒');
  } else {
    state.cart.push({ id, qty, name: product.name, price: product.price, image: product.image });
    showToast(`${product.name} added to cart!`, '🛒');
  }

  saveCart();
  updateCartBadge();
  renderProducts();
  renderCartItems();
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  updateCartBadge();
  renderCartItems();
  renderProducts();
}

function changeQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  renderCartItems();
  renderProducts();
}

function updateCartBadge() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent   = total;
  badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCartItems() {
  const el     = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (state.cart.length === 0) {
    el.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <p>Your cart is empty.</p>
        <p style="margin-top:6px;font-size:0.82rem">Start shopping to add items!</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  el.innerHTML = state.cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
      </div>
      <div class="cart-item-actions">
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    </div>
  `).join('');

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  document.getElementById('cartTotal').textContent    = `$${(subtotal + shipping).toFixed(2)}`;
}

// ===== WISHLIST =====
function toggleWishlist(e, id) {
  e.stopPropagation();
  const product = PRODUCTS.find(p => p.id === id);
  const idx     = state.wishlist.findIndex(i => i.id === id);

  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast('Removed from wishlist', '💔');
  } else {
    state.wishlist.push({ id, name: product.name, price: product.price, image: product.image });
    showToast('Added to wishlist!', '❤️');
  }

  saveWishlist();
  updateWishlistBadge();
  renderWishlistItems();
  renderProducts();
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistBadge');
  badge.textContent   = state.wishlist.length;
  badge.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

function renderWishlistItems() {
  const el = document.getElementById('wishlistItems');
  if (state.wishlist.length === 0) {
    el.innerHTML = `<div class="cart-empty"><div class="empty-icon">🤍</div><p>Your wishlist is empty.</p></div>`;
    return;
  }
  el.innerHTML = state.wishlist.map(item => `
    <div class="wishlist-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="wishlist-item-info">
        <h4>${item.name}</h4>
        <span>$${item.price}</span>
      </div>
      <button class="wishlist-add-cart" onclick="addToCart(null, ${item.id})">Add</button>
    </div>
  `).join('');
}

// ===== QUICK VIEW MODAL =====
function openQuickView(id) {
  const p = PRODUCTS.find(x => x.id === id);
  state.quickViewProduct = p;
  state.modalQty = 1;

  document.getElementById('modalImg').src          = p.image;
  document.getElementById('modalCategory').textContent = p.category;
  document.getElementById('modalTitle').textContent    = p.name;
  document.getElementById('modalPrice').textContent    = `$${p.price}`;
  document.getElementById('modalPriceOld').textContent = p.oldPrice ? `$${p.oldPrice}` : '';
  document.getElementById('modalRating').innerHTML     =
    `<span class="stars">${renderStars(p.rating)}</span>
     <span style="font-size:.85rem;color:var(--text3)">${p.rating} (${p.reviews.toLocaleString()} reviews)</span>`;
  document.getElementById('modalDesc').textContent     = p.desc;
  document.getElementById('modalQtyVal').textContent   = 1;

  document.getElementById('quickViewOverlay').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeQuickView() {
  document.getElementById('quickViewOverlay').classList.remove('open');
  if (!document.getElementById('cartDrawer').classList.contains('open') &&
      !document.getElementById('wishlistDrawer').classList.contains('open')) {
    document.getElementById('overlay').classList.remove('open');
  }
}

function changeModalQty(d) {
  state.modalQty = Math.max(1, state.modalQty + d);
  document.getElementById('modalQtyVal').textContent = state.modalQty;
}

function addFromModal() {
  if (state.quickViewProduct) {
    addToCart(null, state.quickViewProduct.id, state.modalQty);
    closeQuickView();
  }
}

// ===== CART DRAWER =====
document.getElementById('cartToggle').onclick = () => {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('wishlistDrawer').classList.remove('open');
  document.getElementById('overlay').classList.add('open');
};
document.getElementById('cartClose').onclick = closeCart;

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  if (!document.getElementById('quickViewOverlay').classList.contains('open') &&
      !document.getElementById('wishlistDrawer').classList.contains('open')) {
    document.getElementById('overlay').classList.remove('open');
  }
}

// ===== WISHLIST DRAWER =====
document.getElementById('wishlistToggle').onclick = () => {
  document.getElementById('wishlistDrawer').classList.add('open');
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.add('open');
};
document.getElementById('wishlistClose').onclick = closeWishlist;

function closeWishlist() {
  document.getElementById('wishlistDrawer').classList.remove('open');
  if (!document.getElementById('quickViewOverlay').classList.contains('open') &&
      !document.getElementById('cartDrawer').classList.contains('open')) {
    document.getElementById('overlay').classList.remove('open');
  }
}

// ===== OVERLAY CLOSE =====
document.getElementById('overlay').onclick = () => {
  closeCart();
  closeWishlist();
  closeQuickView();
};

// ===== CHECKOUT =====
function openCheckout() {
  closeCart();
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;

  document.getElementById('checkoutItems').innerHTML = state.cart.map(item => `
    <div class="checkout-summary-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="checkout-summary-item-info">
        <h4>${item.name}</h4>
        <span>Qty: ${item.qty}</span>
      </div>
      <span class="checkout-summary-item-price">$${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');

  document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
  document.getElementById('checkoutTotal').textContent    = `$${(subtotal + shipping).toFixed(2)}`;

  document.getElementById('checkoutOverlay').classList.add('open');
  document.getElementById('overlay').classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkoutOverlay').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
}

function placeOrder() {
  state.cart = [];
  saveCart();
  updateCartBadge();
  renderCartItems();
  renderProducts();
  closeCheckout();
  showToast('Order placed! Thank you for shopping with LUXE 🎉', '🎊');
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '');
  v = v.match(/.{1,4}/g)?.join(' ') || v;
  input.value = v;
}

// ===== DARK MODE =====
document.getElementById('darkToggle').onclick = () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('darkToggle').textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('luxe_theme', isDark ? 'light' : 'dark');
};

const savedTheme = localStorage.getItem('luxe_theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.getElementById('darkToggle').textContent = savedTheme === 'dark' ? '☀️' : '🌙';
}

// ===== SEARCH =====
let searchTimer;
document.getElementById('searchInput').oninput = e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    state.searchQuery = e.target.value.trim();
    renderProducts();
  }, 200);
};

// ===== SORT =====
document.getElementById('sortSelect').onchange = e => {
  state.sortBy = e.target.value;
  renderProducts();
};

// ===== PRICE RANGE =====
document.getElementById('priceRange').oninput = e => {
  state.maxPrice = +e.target.value;
  document.getElementById('priceLabel').textContent = `$${state.maxPrice}`;
  renderProducts();
};

// ===== RATING FILTER =====
document.getElementById('ratingFilter').onclick = e => {
  const pill = e.target.closest('.rating-pill');
  if (!pill) return;
  document.querySelectorAll('.rating-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  state.minRating = +pill.dataset.rating;
  renderProducts();
};

// ===== CHECKBOX FILTERS =====
document.getElementById('inStockOnly').onchange = e => { state.inStockOnly = e.target.checked; renderProducts(); };
document.getElementById('onSaleOnly').onchange  = e => { state.onSaleOnly  = e.target.checked; renderProducts(); };

// ===== CLEAR FILTERS =====
function clearFilters() {
  state.maxPrice   = 1000;
  state.minRating  = 0;
  state.inStockOnly = false;
  state.onSaleOnly  = false;

  document.getElementById('priceRange').value   = 1000;
  document.getElementById('priceLabel').textContent = '$1000';
  document.querySelectorAll('.rating-pill').forEach((p, i) => p.classList.toggle('active', i === 0));
  document.getElementById('inStockOnly').checked = false;
  document.getElementById('onSaleOnly').checked  = false;

  renderProducts();
}

// ===== INIT =====
function init() {
  renderCategories();
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  renderCartItems();
  renderWishlistItems();
}

init();
