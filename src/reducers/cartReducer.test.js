import { describe, expect, it } from 'vitest';
import {
  CART_ADD_PRODUCT,
  CART_CLEAR_CART,
  CART_REMOVE_PRODUCT,
} from '../constants/cartConstants';
import { cartReducer } from './cartReducer';
import dummyProducts from '../data/dummyProducts';

describe('cartReducer', () => {
  it('adds new item into cart', () => {
    const initialState = {
      products: [],
    };

    const action = {
      type: CART_ADD_PRODUCT,
      payload: dummyProducts[0],
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(1);
    expect(result.products[0]).toEqual({ ...dummyProducts[0], quantity: 1 });
  });

  it('increases quantity if item is already exists', () => {
    const initialState = {
      products: [{ ...dummyProducts[0], quantity: 1 }],
    };

    const action = {
      type: CART_ADD_PRODUCT,
      payload: dummyProducts[0],
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(1);
    expect(result.products[0].quantity).toBe(2);
  });

  it('decreases quantity if item quantity is greater than 1', () => {
    const initialState = {
      products: [{ ...dummyProducts[0], quantity: 3 }],
    };

    const action = {
      type: CART_REMOVE_PRODUCT,
      payload: dummyProducts[0],
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(1);
    expect(result.products[0].quantity).toBe(2);
  });

  it('removes item if item quantity is 1', () => {
    const initialState = {
      products: [{ ...dummyProducts[0], quantity: 1 }],
    };

    const action = {
      type: CART_REMOVE_PRODUCT,
      payload: dummyProducts[0],
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(0);
    expect(result.products).toEqual([]);
  });

  it('returns unchanged state when the item to delete is not in the cart', () => {
    const initialState = {
      products: [{ ...dummyProducts[0], quantity: 1 }],
    };

    const action = {
      type: CART_REMOVE_PRODUCT,
      payload: dummyProducts[1],
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(1);
    expect(result.products).toEqual([{ ...dummyProducts[0], quantity: 1 }]);
  });

  it('clears all items from cart', () => {
    const initialState = {
      products: [
        { ...dummyProducts[0], quantity: 2 },
        { ...dummyProducts[2], quantity: 1 },
        { ...dummyProducts[3], quantity: 3 },
      ],
    };

    const action = {
      type: CART_CLEAR_CART,
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toHaveLength(0);
    expect(result.products).toEqual([]);
  });

  it('returns unchanged state if given unknown action', () => {
    const initialState = {
      products: [],
    };

    const action = {
      type: 'UNKNOWN',
    };

    const result = cartReducer(initialState, action);

    expect(result.products).toEqual([]);
  });
});
