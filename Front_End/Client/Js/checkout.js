// ../JS/checkout.js
// Shared frontend-only checkout logic for CakeCraft

const CF = (function () {
  const KEYS = {
    CART: "cakecraft_cart_v1",
    ADDRS: "cakecraft_addrs_v1",
    ORDERS: "cakecraft_orders_v1",
    LAST_ORDER: "cakecraft_last_order_v1",
    COUPON_SESSION: "cakecraft_coupon_session_v1", // store applied coupon details
  };

  /* storage helpers */
  function save(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  function load(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch (e) {
      return null;
    }
  }

  /* cart API */
  function getCart() {
    return load(KEYS.CART) || [];
  }
  function setCart(cart) {
    save(KEYS.CART, cart || []);
  }
  function clearCart() {
    setCart([]);
  }
  function addItem(item) {
    const cart = getCart();
    // if item exists, increase qty
    const idx = cart.findIndex((c) => c.id === item.id);
    if (idx > -1) {
      cart[idx].quantity = (cart[idx].quantity || 1) + (item.quantity || 1);
    } else {
      cart.push(Object.assign({ quantity: 1 }, item));
    }
    setCart(cart);
  }
  function removeItem(id) {
    const cart = getCart().filter((c) => c.id !== id);
    setCart(cart);
  }

  /* addresses */
  function getAddresses() {
    return load(KEYS.ADDRS) || [];
  }
  function saveAddress(addr) {
    const list = getAddresses();
    list.push(addr);
    save(KEYS.ADDRS, list);
  }

  /* coupon */
  const COUPONS = {
    CAKE10: { type: "percent", value: 10 },
  };
  function applyCoupon(code, subtotal) {
    if (!code) return { ok: false, message: "Enter coupon" };
    const key = (code || "").toUpperCase().trim();
    const data = COUPONS[key];
    if (!data) return { ok: false, message: "Invalid coupon" };
    let discount = 0;
    if (data.type === "percent")
      discount = Math.round((subtotal * data.value) / 100);
    else discount = data.value;
    const res = {
      ok: true,
      code: key,
      discount,
      newTotal: subtotal - discount,
    };
    // store in session-like storage (localStorage) for pages
    save(KEYS.COUPON_SESSION, res);
    return res;
  }
  function getAppliedCoupon() {
    return load(KEYS.COUPON_SESSION) || null;
  }
  function clearAppliedCoupon() {
    localStorage.removeItem(KEYS.COUPON_SESSION);
  }

  /* orders */
  function saveOrder(order) {
    const list = load(KEYS.ORDERS) || [];
    list.push(order);
    save(KEYS.ORDERS, list);
    save(KEYS.LAST_ORDER, order);
  }
  function getOrders() {
    return load(KEYS.ORDERS) || [];
  }
  function getLastOrder() {
    return load(KEYS.LAST_ORDER) || null;
  }

  /* helpers */
  function formatINR(n) {
    if (n == null) n = 0;
    return "₹" + Number(n).toLocaleString("en-IN");
  }
  function calcSubtotal(cart) {
    return (cart || []).reduce(
      (s, i) => s + Number(i.price || 0) * Number(i.quantity || 1),
      0,
    );
  }

  return {
    KEYS,
    getCart,
    setCart,
    addItem,
    removeItem,
    clearCart,
    getAddresses,
    saveAddress,
    applyCoupon,
    getAppliedCoupon,
    clearAppliedCoupon,
    saveOrder,
    getOrders,
    getLastOrder,
    formatINR,
    calcSubtotal,
  };
})();
