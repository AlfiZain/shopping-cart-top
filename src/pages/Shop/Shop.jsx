import { useSearchParams } from 'react-router-dom';

import styles from './Shop.module.css';
import CategoriesBar from '../../components/CategoriesBar/CategoriesBar';
import ShopHeader from '../../components/ShopHeader/ShopHeader';
import ProductsGrid from '../../components/ProductsGrid/ProductsGrid';
import { useEffect, useState } from 'react';
import { getProducts } from '../../api/products';

const categories = [
  { name: 'Electronics', href: 'electronics' },
  { name: "Men's Clothing", href: "men's clothing" },
  { name: "Women's Clothing", href: "women's clothing" },
  { name: 'Jewelery', href: 'jewelery' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadProducts();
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

        <ProductsGrid products={filteredProducts} />
      </div>
    </main>
  );
}
