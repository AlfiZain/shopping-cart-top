export function loadCartFromStorage() {
  try {
    const cartData = localStorage.getItem('cart');

    if (!cartData) {
      return {
        products: [],
      };
    }

    return JSON.parse(cartData);
  } catch (error) {
    console.error('failed to load cart data from localstorage: ', error);

    return {
      products: [],
    };
  }
}

export function saveCartToStorage(cartState) {
  try {
    localStorage.setItem('cart', JSON.stringify(cartState));
  } catch (error) {
    console.error('failed to save cart data to localstorage: ', error);
  }
}
