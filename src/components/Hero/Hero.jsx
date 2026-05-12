import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.badge}>New Collection 2026</span>

        <h1 className={styles.title}>
          Discover Products That Match Your Lifestyle
        </h1>

        <p className={styles.description}>
          Explore electronics, fashion, jewelry, and everyday essentials with a
          modern shopping experience designed for everyone.
        </p>

        <div className={styles.actions}>
          <Link to="/shop" className={styles.primaryButton}>
            Shop Now
          </Link>

          <Link to="/shop" className={styles.secondaryButton}>
            Explore Products
          </Link>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h2>10K+</h2>
            <p>Happy Customers</p>
          </div>

          <div className={styles.statCard}>
            <h2>500+</h2>
            <p>Products Available</p>
          </div>

          <div className={styles.statCard}>
            <h2>24/7</h2>
            <p>Customer Support</p>
          </div>
        </div>
      </div>

      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
          alt="Modern shopping products"
        />
      </div>
    </section>
  );
}
