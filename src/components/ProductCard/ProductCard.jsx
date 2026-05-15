import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={product.image} alt={product.title} />
      </div>

      <div className={styles.cardContent}>
        <span className={styles.category}>{product.category}</span>

        <h3>{product.title}</h3>

        <div className={styles.footer}>
          <strong>${product.price}</strong>

          <button>Add to Cart</button>
        </div>
      </div>
    </article>
  );
}
