import ProductCartSkeleton from '../ProductCard/ProductCardSkeleton';
import styles from './ProductsGrid.module.css';

export default function ProductsGridSkeleton() {
  return (
    <div className={styles.grid}>
      {Array.from({ length: 6 }).map((_, index) => {
        return <ProductCartSkeleton key={index} />;
      })}
    </div>
  );
}
