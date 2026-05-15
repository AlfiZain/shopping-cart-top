import styles from './Cart.module.css';

import CartItem from '../../components/CartItem/CartItem';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import dummyProducts from '../Shop/dummyProducts';

const cartItems = [
  {
    ...dummyProducts[0],
    quantity: 2,
  },
  {
    ...dummyProducts[2],
    quantity: 1,
  },
  {
    ...dummyProducts[4],
    quantity: 3,
  },
];

export default function CartPage() {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className={styles.cartPage}>
      <section className={styles.cartSection}>
        <div className={styles.cartHeader}>
          <h1>Your Cart</h1>

          <button className={styles.clearButton}>Clear Cart</button>
        </div>

        <div className={styles.cartItems}>
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      </section>

      <OrderSummary total={subtotal} totalItems={cartItems.length} />
    </main>
  );
}
