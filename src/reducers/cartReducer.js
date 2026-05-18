import {
  CART_ADD_PRODUCT,
  CART_CLEAR_CART,
  CART_REMOVE_PRODUCT,
} from '../constants/cartConstants';

export const initialState = {
  products: [],
};

export function cartReducer(state, action) {
  switch (action.type) {
    case CART_ADD_PRODUCT: {
      const productToAdd = action.payload;

      const existingProduct = state.products.find(
        (product) => product.id === productToAdd.id,
      );

      if (existingProduct) {
        return {
          ...state,
          products: state.products.map((product) =>
            product.id === productToAdd.id
              ? { ...product, quantity: product.quantity + 1 }
              : product,
          ),
        };
      }

      return {
        ...state,
        products: [...state.products, { ...productToAdd, quantity: 1 }],
      };
    }

    case CART_REMOVE_PRODUCT: {
      const productToRemove = action.payload;

      const existingProduct = state.products.find(
        (product) => product.id === productToRemove.id,
      );

      if (!existingProduct) {
        return state;
      }

      if (existingProduct.quantity > 1) {
        return {
          ...state,
          products: state.products.map((product) =>
            product.id === productToRemove.id
              ? { ...product, quantity: product.quantity - 1 }
              : product,
          ),
        };
      }

      return {
        ...state,
        products: state.products.filter(
          (product) => product.id !== productToRemove.id,
        ),
      };
    }

    case CART_CLEAR_CART: {
      return initialState;
    }

    default: {
      return state;
    }
  }
}
