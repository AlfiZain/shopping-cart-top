import styles from './Cart.module.css';

import CartItem from '../../components/CartItem/CartItem';
import OrderSummary from '../../components/OrderSummary/OrderSummary';
import useCartContext from '../../hooks/useCartContext';
import { CART_CLEAR_CART } from '../../constants/cartConstants';
import EmptyState from '../../components/EmptyState/EmptyState';

export default function CartPage() {
  const { cart, dispatch } = useCartContext();

  const subtotal = cart.products.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalItems = cart.products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  if (totalItems === 0) {
    return (
      <main className={styles.emptyCart}>
        <EmptyState
          icon="🛒"
          title="Your Cart is Empty"
          href="/shop"
          linkText="Browse Products"
        />
      </main>
    );
  }

  return (
    <main className={styles.cartPage}>
      <section className={styles.cartSection}>
        <div className={styles.cartHeader}>
          <h1>Your Cart</h1>

          <button
            className={styles.clearButton}
            onClick={() => dispatch({ type: CART_CLEAR_CART })}>
            Clear Cart
          </button>
        </div>

        <div className={styles.cartItems}>
          {cart.products.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      </section>

      <OrderSummary total={subtotal} />
    </main>
  );
}
