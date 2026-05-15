import { useSearchParams } from 'react-router-dom';

import styles from './Shop.module.css';
import dummyProducts from './dummyProducts';
import CategoriesBar from '../../components/CategoriesBar/CategoriesBar';
import ShopHeader from '../../components/ShopHeader/ShopHeader';
import ProductsGrid from '../../components/ProductsGrid/ProductsGrid';

const categories = [
  { name: 'Electronics', href: 'electronics' },
  { name: "Men's Clothing", href: "men's clothing" },
  { name: "Women's Clothing", href: "women's clothing" },
  { name: 'Jewelery', href: 'jewelery' },
];

export default function Shop() {
  const [searchParams] = useSearchParams();

  const activeCategory = searchParams.get('category');

  const filteredProducts = activeCategory
    ? dummyProducts.filter((product) => product.category === activeCategory)
    : dummyProducts;

  return (
    <section className={styles.shop}>
      <CategoriesBar categories={categories} activeCategory={activeCategory} />

      <div className={styles.content}>
        <ShopHeader
          title={activeCategory || 'All Products'}
          totalProducts={filteredProducts.length}
        />

        <ProductsGrid products={filteredProducts} />
      </div>
    </section>
  );
}
