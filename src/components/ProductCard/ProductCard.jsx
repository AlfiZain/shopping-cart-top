import { CART_ADD_PRODUCT } from '../../constants/cartConstants';
import useCartContext from '../../hooks/useCartContext';
import QuantityControl from '../QuantityControl/QuantityControl';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { cart, dispatch } = useCartContext();

  const currentProduct = cart.products.find((p) => p.id === product.id);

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

          {currentProduct?.quantity > 0 ? (
            <QuantityControl item={currentProduct} />
          ) : (
            <button
              className={styles.addCartButton}
              onClick={() =>
                dispatch({ type: CART_ADD_PRODUCT, payload: product })
              }>
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
