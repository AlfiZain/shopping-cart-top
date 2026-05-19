import { beforeEach, describe, expect, it, vi } from 'vitest';
import dummyProducts from '../data/dummyProducts';
import { loadCartFromStorage, saveCartToStorage } from './cartStorage';

describe('cartStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('saves cart to localstorage', () => {
    const cartState = {
      product: [
        { ...dummyProducts[0], quantity: 1 },
        { ...dummyProducts[1], quantity: 2 },
      ],
    };

    saveCartToStorage(cartState);
    const result = localStorage.getItem('cart');

    expect(JSON.parse(result)).toEqual({
      product: [
        { ...dummyProducts[0], quantity: 1 },
        { ...dummyProducts[1], quantity: 2 },
      ],
    });
  });

  it('loads cart from localstorage', () => {
    const cartState = {
      product: [{ ...dummyProducts[0], quantity: 1 }],
    };

    saveCartToStorage(cartState);

    const result = loadCartFromStorage();

    expect(result).toEqual({
      product: [{ ...dummyProducts[0], quantity: 1 }],
    });
  });

  it('returns empty cart when localstorage is empty', () => {
    const result = loadCartFromStorage();

    expect(result).toEqual({ products: [] });
  });

  it('returns empty cart when localStorage contains invalid JSON', () => {
    localStorage.setItem('cart', '{ invalid json }');

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const result = loadCartFromStorage();

    expect(result).toEqual({
      products: [],
    });

    expect(consoleSpy).toHaveBeenCalled();
  });
});
