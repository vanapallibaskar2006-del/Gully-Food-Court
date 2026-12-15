
let cart = [];
let selectedCategory = "All";

const menuGrid = document.getElementById("menu-grid");
const categoryList = document.getElementById("category-list");
const searchInput = document.getElementById("search-input");
const emptyMenu = document.getElementById("empty-menu");

const cartButton = document.getElementById("cart-button");
const cartSidebar = document.getElementById("cart-sidebar");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkout-modal");

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutTable = document.getElementById("checkout-table");

// Format price
function formatPrice(amount) {
  return `${restaurantConfig.currency}${amount}`;
}

// Prevent HTML injection when displaying text
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Render category buttons
function renderCategories() {
  categoryList.innerHTML = categories.map(category => `
    <button
      class="category-button ${selectedCategory === category ? "active" : ""}"
      data-category="${escapeHTML(category)}"
      type="button"
    >
      ${escapeHTML(category)}
    </button>
  `).join("");
}

// Render menu items
function renderMenu() {
  const searchTerm = searchInput.value.trim().toLowerCase();

  const filteredItems = menuItems.filter(item => {
    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch && item.available;
  });

  menuGrid.innerHTML = filteredItems.map(item => `
    <article class="menu-card">
      <div class="food-placeholder">🍽️</div>

      <h3>${escapeHTML(item.name)}</h3>

      <p class="item-category">${escapeHTML(item.category)}</p>

      <div class="menu-card-bottom">
        <span class="item-price">${formatPrice(item.price)}</span>

        <button
          class="add-button"
          type="button"
          data-add="${escapeHTML(item.id)}"
        >
          + Add
        </button>
      </div>
    </article>
  `).join("");

  emptyMenu.hidden = filteredItems.length !== 0;
}

// Add item to cart
function addToCart(itemId) {
  const menuItem = menuItems.find(item => item.id === itemId);

  if (!menuItem) return;

  const existingItem = cart.find(item => item.id === itemId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...menuItem,
      quantity: 1
    });
  }

  renderCart();
}

// Change quantity
function changeQuantity(itemId, change) {
  const item = cart.find(cartItem => cartItem.id === itemId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== itemId);
  }

  renderCart();
}

// Calculate total
function getCartTotal() {
  return cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

// Render cart
function renderCart() {
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <span>🛍️</span>
        <h3>Your cart is empty</h3>
        <p>Add some delicious dishes to get started.</p>
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h4>${escapeHTML(item.name)}</h4>
        <p>${formatPrice(item.price)} each</p>

        <div class="quantity-controls">
          <button
            type="button"
            data-quantity="${escapeHTML(item.id)}"
            data-change="-1"
            aria-label="Decrease quantity"
          >−</button>

          <span>${item.quantity}</span>

          <button
            type="button"
            data-quantity="${escapeHTML(item.id)}"
            data-change="1"
            aria-label="Increase quantity"
          >+</button>
        </div>
      </div>

      <div class="cart-item-price">
        ${formatPrice(item.price * item.quantity)}
      </div>
    </div>
  `).join("");
}

// Open cart
function openCart() {
  checkoutModal.classList.remove("open");
  cartSidebar.classList.add("open");
  overlay.classList.add("show");
}

// Close cart
function closeCart() {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
}

// Open checkout
function openCheckout() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add some items first.");
    return;
  }

  const tableNumber = document
    .getElementById("table-number")
    .value.trim();

  if (!tableNumber) {
    alert("Please enter your table number first.");
    document.getElementById("table-number").focus();
    return;
  }

  checkoutTable.textContent = tableNumber;

  renderCheckout();

  cartSidebar.classList.remove("open");
  checkoutModal.classList.add("open");
  overlay.classList.add("show");
}

// Render checkout summary
function renderCheckout() {
  checkoutItems.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <span>
        ${escapeHTML(item.name)} × ${item.quantity}
      </span>

      <strong>
        ${formatPrice(item.price * item.quantity)}
      </strong>
    </div>
  `).join("");

  checkoutTotal.textContent = formatPrice(getCartTotal());
}

// Close checkout
function closeCheckout() {
  checkoutModal.classList.remove("open");
  overlay.classList.remove("show");
}

// Generate WhatsApp order
function orderOnWhatsApp() {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  const tableNumber = document
    .getElementById("table-number")
    .value.trim();

  if (!tableNumber) {
    alert("Please enter your table number.");
    closeCheckout();
    document.getElementById("table-number").focus();
    return;
  }

  const customerName = document
    .getElementById("customer-name")
    .value.trim();

  const orderLines = cart.map((item, index) => {
    const subtotal = item.price * item.quantity;

    return `${index + 1}. ${item.name}
   Qty: ${item.quantity} × ${formatPrice(item.price)}
   Subtotal: ${formatPrice(subtotal)}`;
  });

  const message = `
*NEW ORDER - GULLY FOOD COURT*

*Table Number:* ${tableNumber}
*Customer Name:* ${customerName || "Not provided"}

*ORDER DETAILS*
${orderLines.join("\n\n")}

--------------------------
*TOTAL: ${formatPrice(getCartTotal())}*
--------------------------

Please confirm my order.

Thank you!
  `.trim();

  const phoneNumber = restaurantConfig.whatsappNumber.replace(/\D/g, "");

  if (!/^\d{10,15}$/.test(phoneNumber)) {
    alert("Please check the WhatsApp number in js/menu.js.");
    return;
  }

  const whatsappURL =
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp. The customer must press Send manually.
  window.open(whatsappURL, "_blank");
}

// CATEGORY CLICK
categoryList.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");

  if (!button) return;

  selectedCategory = button.dataset.category;

  renderCategories();
  renderMenu();
});

// ADD TO CART CLICK
menuGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(button.dataset.add);
});

// QUANTITY BUTTON CLICK
cartItemsContainer.addEventListener("click", event => {
  const button = event.target.closest("[data-quantity]");

  if (!button) return;

  const itemId = button.dataset.quantity;
  const change = Number(button.dataset.change);

  changeQuantity(itemId, change);
});

// SEARCH
searchInput.addEventListener("input", renderMenu);

// CART OPEN/CLOSE
cartButton.addEventListener("click", openCart);

document.getElementById("close-cart")
  .addEventListener("click", closeCart);

overlay.addEventListener("click", () => {
  closeCart();
  closeCheckout();
});

// CHECKOUT
document.getElementById("checkout-button")
  .addEventListener("click", openCheckout);

document.getElementById("close-checkout")
  .addEventListener("click", closeCheckout);

// WHATSAPP ORDER
document.getElementById("whatsapp-button")
  .addEventListener("click", orderOnWhatsApp);

// Initial rendering
renderCategories();
renderMenu();
renderCart();
