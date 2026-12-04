// =====================================================================
// LuxeGlow - Store logic (cart, wishlist, images fallback, helpers)
// =====================================================================

const STORAGE_KEYS = {
  cart: "luxeglow_cart",
  wishlist: "luxeglow_wishlist",
  orders: "luxeglow_orders"
};

// Read / write helpers for localStorage
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Price formatting in Pakistani Rupees
function formatPrice(amount) {
  return "Rs. " + Number(amount).toLocaleString("en-PK");
}

// Cart: each item = { productId, shadeIndex, qty }
function getCart() {
  return readStore(STORAGE_KEYS.cart, []);
}

function saveCart(cart) {
  writeStore(STORAGE_KEYS.cart, cart);
  updateCartBadge();
}

function addToCart(productId, shadeIndex = 0, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const shade = product.shades[shadeIndex];
  if (!shade || shade.stock <= 0) {
    showToast("Ye shade abhi stock mein nahi hai.");
    return;
  }
  const cart = getCart();
  const existing = cart.find(i => i.productId === productId && i.shadeIndex === shadeIndex);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, shade.stock);
  } else {
    cart.push({ productId, shadeIndex, qty: Math.min(qty, shade.stock) });
  }
  saveCart(cart);
  showToast(product.name + " cart mein add ho gaya.");
}

function updateCartQty(index, qty) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty = Math.max(1, qty);
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartLines() {
  return getCart().map(item => {
    const product = PRODUCTS.find(p => p.id === item.productId);
    const shade = product ? product.shades[item.shadeIndex] : null;
    return {
      ...item,
      name: product ? product.name : "Product",
      shadeName: shade ? shade.name : "",
      image: shade ? shade.image : "",
      price: product ? product.price : 0,
      lineTotal: product ? product.price * item.qty : 0
    };
  });
}

function cartSubtotal() {
  return cartLines().reduce((sum, l) => sum + l.lineTotal, 0);
}

// Coupon handling
function getAppliedCoupon() {
  return readStore("luxeglow_coupon", null);
}

function applyCoupon(code) {
  const key = (code || "").trim().toUpperCase();
  const coupon = COUPONS[key];
  if (!coupon) {
    showToast("Ye coupon code valid nahi hai.");
    return null;
  }
  writeStore("luxeglow_coupon", { code: key, ...coupon });
  showToast("Coupon " + key + " apply ho gaya.");
  return coupon;
}

function discountAmount(subtotal) {
  const coupon = getAppliedCoupon();
  if (!coupon) return 0;
  if (coupon.type === "percent") return Math.round(subtotal * coupon.value / 100);
  return Math.min(coupon.value, subtotal);
}

function cartTotal() {
  const sub = cartSubtotal();
  if (sub === 0) return 0;
  return sub - discountAmount(sub) + SHIPPING_FEE;
}

// Wishlist
function getWishlist() {
  return readStore(STORAGE_KEYS.wishlist, []);
}

function toggleWishlist(productId) {
  let list = getWishlist();
  if (list.includes(productId)) {
    list = list.filter(id => id !== productId);
    showToast("Wishlist se remove ho gaya.");
  } else {
    list.push(productId);
    showToast("Wishlist mein save ho gaya.");
  }
  writeStore(STORAGE_KEYS.wishlist, list);
  return list.includes(productId);
}

// Orders (simulated)
function getOrders() {
  return readStore(STORAGE_KEYS.orders, []);
}

function placeOrder(details) {
  const orders = getOrders();
  const order = {
    id: "LG" + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toISOString(),
    status: "Pending",
    items: cartLines(),
    total: cartTotal(),
    customer: details,
    paymentMethod: details.payment
  };
  orders.unshift(order);
  writeStore(STORAGE_KEYS.orders, orders);
  clearCart();
  writeStore("luxeglow_coupon", null);
  return order;
}

// Toast notification
function showToast(message) {
  let box = document.getElementById("toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast";
    box.className = "toast";
    document.body.appendChild(box);
  }
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(box._timer);
  box._timer = setTimeout(() => box.classList.remove("show"), 2200);
}

// Cart badge in navbar
function updateCartBadge() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount();
  });
}

// Image helper: if link is empty or fails to load, show gradient placeholder
function mediaImg(src, alt, cls = "") {
  if (!src) {
    return `<div class="media-fallback ${cls}" role="img" aria-label="${alt}"></div>`;
  }
  return `<img class="${cls}" src="${src}" alt="${alt}" loading="lazy" onerror="this.outerHTML='<div class=\\'media-fallback ${cls}\\' role=\\'img\\' aria-label=\\'${alt}\\'></div>'">`;
}

// Attach fallback to any <img> already in the DOM
function enableImageFallbacks() {
  document.querySelectorAll("img[data-fallback]").forEach(img => {
    img.addEventListener("error", () => {
      const div = document.createElement("div");
      div.className = "media-fallback " + img.className;
      div.setAttribute("role", "img");
      div.setAttribute("aria-label", img.alt || "image");
      img.replaceWith(div);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  enableImageFallbacks();
});