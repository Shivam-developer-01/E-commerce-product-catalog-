// ===================================================
// PRODUCT DATA (JSON-style array — in a real app this
// would come from an API/backend)
// ===================================================
const products = [
  { id: 1,  name: "Wireless Bluetooth Headphones",     category: "electronics", price: 1499, rating: 4.3, emoji: "🎧" },
  { id: 2,  name: "Smartwatch with Heart Rate Monitor", category: "electronics", price: 2299, rating: 4.1, emoji: "⌚" },
  { id: 3,  name: "Portable Bluetooth Speaker",          category: "electronics", price: 999,  rating: 4.4, emoji: "🔊" },
  { id: 4,  name: "USB-C Fast Charging Cable (2m)",      category: "electronics", price: 299,  rating: 4.0, emoji: "🔌" },
  { id: 5,  name: "Men's Cotton Casual Shirt",           category: "fashion",     price: 799,  rating: 4.2, emoji: "👔" },
  { id: 6,  name: "Women's Running Sneakers",            category: "fashion",     price: 1899, rating: 4.5, emoji: "👟" },
  { id: 7,  name: "Denim Jacket — Unisex",                category: "fashion",     price: 1599, rating: 4.0, emoji: "🧥" },
  { id: 8,  name: "Leather Wallet",                       category: "fashion",     price: 599,  rating: 4.3, emoji: "👛" },
  { id: 9,  name: "Non-Stick Cookware Set (3 pcs)",       category: "home",        price: 1799, rating: 4.4, emoji: "🍳" },
  { id: 10, name: "Cotton Bedsheet with Pillow Covers",   category: "home",        price: 899,  rating: 4.2, emoji: "🛏️" },
  { id: 11, name: "LED Desk Lamp",                        category: "home",        price: 649,  rating: 4.1, emoji: "💡" },
  { id: 12, name: "Ceramic Coffee Mug Set (4 pcs)",       category: "home",        price: 449,  rating: 4.5, emoji: "☕" },
  { id: 13, name: "Herbal Face Wash",                     category: "beauty",      price: 249,  rating: 4.2, emoji: "🧴" },
  { id: 14, name: "Matte Lipstick Set",                   category: "beauty",      price: 499,  rating: 4.3, emoji: "💄" },
  { id: 15, name: "Argan Hair Oil",                       category: "beauty",      price: 349,  rating: 4.0, emoji: "🧖" },
  { id: 16, name: "Perfume — Eau de Parfum 100ml",        category: "beauty",      price: 1299, rating: 4.4, emoji: "🌸" },
];

// ===================================================
// STATE
// ===================================================
let currentCategory = "all";
let currentSearch = "";
let cart = loadCart();

// ===================================================
// DOM REFERENCES
// ===================================================
const productGrid   = document.getElementById("productGrid");
const emptyState    = document.getElementById("emptyState");
const resultCount   = document.getElementById("resultCount");
const searchInput   = document.getElementById("searchInput");
const categoryBar   = document.getElementById("categoryBar");
const cartBtn       = document.getElementById("cartBtn");
const cartSidebar   = document.getElementById("cartSidebar");
const closeCart     = document.getElementById("closeCart");
const overlay       = document.getElementById("overlay");
const cartItemsEl   = document.getElementById("cartItems");
const cartTotalEl   = document.getElementById("cartTotal");
const cartCountEl   = document.getElementById("cartCount");

// ===================================================
// LOCALSTORAGE HELPERS
// ===================================================
function loadCart() {
  try {
    const saved = localStorage.getItem("cartly_cart");
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error("Could not load cart from storage", e);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("cartly_cart", JSON.stringify(cart));
  } catch (e) {
    console.error("Could not save cart to storage", e);
  }
}

// ===================================================
// RENDER: PRODUCT GRID
// ===================================================
function getFilteredProducts() {
  return products.filter(p => {
    const matchesCategory = currentCategory === "all" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();

  resultCount.textContent = `${filtered.length} product${filtered.length !== 1 ? "s" : ""} found`;
  emptyState.hidden = filtered.length !== 0;
  productGrid.hidden = filtered.length === 0;

  productGrid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-rating"><span>${p.rating} ★</span>Rating</p>
        <p class="product-price">₹${p.price.toLocaleString("en-IN")}</p>
        <button class="add-btn" data-id="${p.id}">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

// ===================================================
// RENDER: CART SIDEBAR
// ===================================================
function renderCart() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your cart is empty. Start adding some products!</p>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <span class="cart-item-name">${item.name}</span>
          <span class="cart-item-price">₹${item.price.toLocaleString("en-IN")}</span>
          <div class="qty-controls">
            <button class="qty-decrease" data-id="${item.id}">−</button>
            <span>${item.qty}</span>
            <button class="qty-increase" data-id="${item.id}">+</button>
          </div>
          <button class="remove-btn" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotalEl.textContent = `₹${total.toLocaleString("en-IN")}`;

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;
}

// ===================================================
// CART ACTIONS
// ===================================================
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
}

// ===================================================
// EVENT LISTENERS
// ===================================================

// Live search (event delegation not needed here — single input)
searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProducts();
});

// Category filter buttons
categoryBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".cat-btn");
  if (!btn) return;

  document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.dataset.category;
  renderProducts();
});

// Add to cart (event delegation on the grid)
productGrid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  addToCart(id);

  // Small visual feedback
  btn.textContent = "Added ✓";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.classList.remove("added");
  }, 900);
});

// Cart item quantity / remove (event delegation on cart list)
cartItemsEl.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains("qty-increase")) changeQty(id, 1);
  if (e.target.classList.contains("qty-decrease")) changeQty(id, -1);
  if (e.target.classList.contains("remove-btn")) removeFromCart(id);
});

// Open / close cart sidebar
cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
  overlay.classList.add("visible");
});

function closeCartSidebar() {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("visible");
}

closeCart.addEventListener("click", closeCartSidebar);
overlay.addEventListener("click", closeCartSidebar);

// ===================================================
// INIT
// ===================================================
renderProducts();
renderCart();
