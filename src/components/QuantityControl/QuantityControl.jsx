import {
  CART_ADD_PRODUCT,
  CART_REMOVE_PRODUCT,
} from '../../constants/cartConstants';
import useCartContext from '../../hooks/useCartContext';
import styles from './QuantityControl.module.css';

export default function QuantityControl({ item }) {
  const { dispatch } = useCartContext();

  return (
    <div className={styles.quantityControl}>
      <button
        aria-label="decrease quantity"
        onClick={() => dispatch({ type: CART_REMOVE_PRODUCT, payload: item })}>
        -
      </button>

      <span aria-label="quantity">{item.quantity}</span>

      <button
        aria-label="increase quantity"
        onClick={() => dispatch({ type: CART_ADD_PRODUCT, payload: item })}>
        +
      </button>
    </div>
  );
}
