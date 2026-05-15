import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

import styles from './CategoriesBar.module.css';

export default function CategoriesBar({ categories, activeCategory }) {
  const [open, setOpen] = useState(false);

  const currentLabel =
    categories.find((category) => category.href === activeCategory)?.name ??
    'All Products';

  const isDesktop = window.innerWidth >= 992;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.mobileHeader}>
        <h2>Categories</h2>

        <button
          type="button"
          className={styles.dropdownButton}
          onClick={() => setOpen(!open)}>
          <span>{currentLabel}</span>

          <ChevronDown
            className={`${styles.icon} ${open ? styles.rotate : ''}`}
          />
        </button>
      </div>

      <div
        className={`${styles.categoryList} ${open ? styles.open : ''}`}
        inert={!open && !isDesktop ? true : undefined}>
        <Link
          to="/shop"
          className={!activeCategory ? styles.active : ''}
          onClick={() => setOpen(false)}>
          All Products
        </Link>

        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/shop?category=${encodeURIComponent(category.href)}`}
            className={activeCategory === category.href ? styles.active : ''}
            onClick={() => setOpen(false)}>
            {category.name}
          </Link>
        ))}
      </div>
    </aside>
  );
}
