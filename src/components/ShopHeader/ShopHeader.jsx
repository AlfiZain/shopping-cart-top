import styles from './ShopHeader.module.css';

export default function ShopHeader({ title, totalProducts }) {
  return (
    <div className={styles.header}>
      <h1>{title}</h1>

      <p>{totalProducts} products</p>
    </div>
  );
}
