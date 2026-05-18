import { Link } from 'react-router-dom';

import styles from './CheckoutSuccess.module.css';
import useCartContext from '../../hooks/useCartContext';
import { useEffect } from 'react';
import { CART_CLEAR_CART } from '../../constants/cartConstants';

export default function CheckoutSuccess() {
  const { dispatch } = useCartContext();

  useEffect(() => {
    dispatch({ type: CART_CLEAR_CART });
  }, [dispatch]);

  return (
    <main className={styles.successPage}>
      <section className={styles.successCard}>
        <div className={styles.iconWrapper}>
          <span>✓</span>
        </div>

        <h1>Order Received</h1>

        <p>
          Thank you for your purchase.
          <br />
          Your order is currently being processed.
        </p>

        <div className={styles.infoBox}>
          <div className={styles.infoRow}>
            <span>Order Status</span>
            <span>Processing</span>
          </div>

          <div className={styles.infoRow}>
            <span>Estimated Delivery</span>
            <span>2 - 4 Business Days</span>
          </div>
        </div>

        <Link to="/shop" className={styles.continueButton}>
          Continue Shopping
        </Link>
      </section>
    </main>
  );
}
