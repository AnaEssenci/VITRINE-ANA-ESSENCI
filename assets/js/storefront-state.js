const CART_KEY = 'ana-essenci-cart-v1';
const FAVORITES_KEY = 'ana-essenci-favorites-v1';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback)); } catch { return fallback; }
}

function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent('anaessenci:state', { detail: { key, value } }));
}

export function getCart() { return read(CART_KEY, []); }
export function saveCart(cart) { write(CART_KEY, cart); return cart; }
export function addToCart(product, quantity = 1) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === product.id);
  if (item) item.quantity += quantity;
  else cart.push({ id: product.id, name: product.name, brand: product.brand, price: product.sale_price ?? product.price ?? null, image: product.images?.[0] || product.main_image_url || '', quantity });
  return saveCart(cart);
}
export function updateCartQuantity(id, quantity) {
  const cart = getCart().map(item => item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item);
  return saveCart(cart);
}
export function removeFromCart(id) { return saveCart(getCart().filter(item => item.id !== id)); }
export function clearCart() { return saveCart([]); }
export function cartCount() { return getCart().reduce((total, item) => total + Number(item.quantity || 0), 0); }
export function getFavorites() { return read(FAVORITES_KEY, []); }
export function toggleFavorite(id) {
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id];
  write(FAVORITES_KEY, next);
  return next;
}
