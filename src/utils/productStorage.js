const PRODUCTS_CACHE_KEY = 'products-cache';

export function getFromStorage() {
  try {
    const value = localStorage.getItem(PRODUCTS_CACHE_KEY);

    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Failed to parse cache', error);

    return null;
  }
}

export function saveToStorage(payload) {
  localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(payload));
}
