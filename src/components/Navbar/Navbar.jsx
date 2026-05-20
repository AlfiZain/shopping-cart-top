import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import styles from './Navbar.module.css';
import useCartContext from '../../hooks/useCartContext';

export default function Navbar() {
  const { cart } = useCartContext();

  const cartCount = cart.products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  return (
    <nav className={styles.nav}>
      <h1 className={styles.title}>FakeStore</h1>

      <ul>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }>
            Home
          </NavLink>
          <NavLink
            to="/shop"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }>
            Shop
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }>
            Cart
          </NavLink>
        </li>
      </ul>

      <Link
        to="/cart"
        className={styles.cartWrapper}
        aria-label="Shopping cart">
        <ShoppingCart className={styles.cart} />

        {cartCount > 0 && (
          <span className={styles.badge} aria-label="Cart item count">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}
