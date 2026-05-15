import { Link } from 'react-router-dom';
import styles from './OrderSummary.module.css';

export default function OrderSummary({ total, totalItems }) {
  return (
    <aside className={styles.summarySection}>
      <div className={styles.summaryCard}>
        <h2>Order Summary</h2>

        <div className={styles.summaryRow}>
          <span>Items</span>
          <span>{totalItems}</span>
        </div>

        <div className={styles.summaryRow}>
          <span>Shipping</span>
          <span>Free</span>
        </div>

        <div className={styles.divider}></div>

        <div className={`${styles.summaryRow} ${styles.total}`}>
          <span>Total</span>

          <span>${total.toFixed(2)}</span>
        </div>

        <Link to="/checkout-success" className={styles.checkoutButton}>
          Proceed to Checkout
        </Link>

        <Link to="/shop" className={styles.continueButton}>
          Continue Shopping
        </Link>
      </div>
    </aside>
  );
}
