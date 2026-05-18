import { useEffect, useReducer } from 'react';
import { cartReducer, initialState } from '../reducers/cartReducer';
import CartContext from '../contexts/CartContext';
import { loadCartFromStorage, saveCartToStorage } from '../utils/cartStorage';

export default function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    initialState,
    loadCartFromStorage,
  );

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  return <CartContext value={{ cart, dispatch }}>{children}</CartContext>;
}
