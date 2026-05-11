import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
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

      <Link to="/cart">
        <ShoppingCart className={styles.cart} />
      </Link>
    </nav>
  );
}
