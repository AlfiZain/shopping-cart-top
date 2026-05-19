import { beforeEach, describe, expect, it, vi } from 'vitest';
import dummyProducts from '../data/dummyProducts';
import { getFromStorage, saveToStorage } from './productStorage';

describe('productStorage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('saves products to localstorage', () => {
    const products = [...dummyProducts];

    saveToStorage(products);
    const result = localStorage.getItem('products-cache');

    expect(JSON.parse(result)).toEqual([...dummyProducts]);
  });

  it('loads products from localstorage', () => {
    const products = [...dummyProducts];

    saveToStorage(products);
    const result = getFromStorage();

    expect(result).toEqual([...dummyProducts]);
  });

  it('returns null when localstorage is empty', () => {
    const result = getFromStorage();

    expect(result).toBeNull();
  });

  it('returns null when localstorage contains invalid JSON', () => {
    localStorage.setItem('products-cache', '{ invalid json }');

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const result = getFromStorage();

    expect(result).toBeNull();
    expect(consoleSpy).toHaveBeenCalled();
  });
});
