import styles from './ProductCardSkeleton.module.css';

export default function ProductCartSkeleton() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonImage} />

      <div className={styles.skeletonContent}>
        <div className={styles.skeletonCategory} />

        <div className={styles.skeletonTitleGroup}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonTitle} />
        </div>
      </div>

      <div className={styles.skeletonFooter}>
        <div className={styles.skeletonPrice} />
        <div className={styles.skeletonAction} />
      </div>
    </div>
  );
}
