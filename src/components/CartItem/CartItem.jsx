import QuantityControl from '../QuantityControl/QuantityControl';
import styles from './CartItem.module.css';

function CartItem({ item }) {
  return (
    <article className={styles.cartItem}>
      <div className={styles.imageWrapper}>
        <img src={item.image} alt={item.title} />
      </div>

      <div className={styles.itemInfo}>
        <div>
          <h2>{item.title}</h2>

          <p>{item.category}</p>
        </div>

        <div className={styles.itemBottom}>
          <QuantityControl item={item} />

          <div className={styles.priceInfo}>
            <p>
              ${item.price.toFixed(2)} × {item.quantity}
            </p>

            <h3>${(item.price * item.quantity).toFixed(2)}</h3>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
