import styles from './ProductsGrid.module.css';

import ProductCard from '../ProductCard/ProductCard';

export default function ProductsGrid({ products }) {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
