import { useSearchParams } from 'react-router-dom';

import styles from './Shop.module.css';
import CategoriesBar from '../../components/CategoriesBar/CategoriesBar';
import ShopHeader from '../../components/ShopHeader/ShopHeader';
import ProductsGrid from '../../components/ProductsGrid/ProductsGrid';
import { useEffect, useState } from 'react';
import { getProducts } from '../../api/products';
import ProductsGridSkeleton from '../../components/ProductsGrid/ProductsGridSkeleton';
import ErrorState from '../../components/ErrorState/ErrorState';
import EmptyState from '../../components/EmptyState/EmptyState';

const categories = [
  { name: 'Electronics', href: 'electronics' },
  { name: "Men's Clothing", href: "men's clothing" },
  { name: "Women's Clothing", href: "women's clothing" },
  { name: 'Jewelery', href: 'jewelery' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadProducts() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
      setError('Failed to get product data');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    async function fetchProducts() {
      await loadProducts();
    }

    fetchProducts();
  }, []);

  const activeCategory = searchParams.get('category');

  const filteredProducts = activeCategory
    ? products.filter((product) => product.category === activeCategory)
    : products;

  return (
    <main className={styles.shop}>
      <CategoriesBar categories={categories} activeCategory={activeCategory} />

      <div className={styles.content}>
        <ShopHeader
          title={activeCategory || 'All Products'}
          totalProducts={filteredProducts.length}
        />

        {isLoading ? (
          <ProductsGridSkeleton />
        ) : error ? (
          <ErrorState message={error} onRetry={loadProducts} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon="📦"
            title="No products found"
            description="Try selecting another category."
          />
        ) : (
          <ProductsGrid products={filteredProducts} />
        )}
      </div>
    </main>
  );
}
