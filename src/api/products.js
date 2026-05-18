import { getFromStorage, saveToStorage } from '../utils/productStorage';

const BASE_URL = 'https://fakestoreapi.com';

const CACHE_DURATION = 1000 * 60 * 60;

export async function getProducts() {
  try {
    const productsCache = getFromStorage();

    const isCacheValid =
      productsCache?.expiresAt && Date.now() < productsCache.expiresAt;

    if (isCacheValid) {
      return productsCache.products;
    }

    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
      throw new Error('Failed to fetch data, try again later');
    }

    const data = await response.json();

    const products = data.map((product) => ({
      id: product.id,
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.image,
    }));

    const cachePayload = {
      products,
      expiresAt: Date.now() + CACHE_DURATION,
    };

    saveToStorage(cachePayload);

    return products;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
