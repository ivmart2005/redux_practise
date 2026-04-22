import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import styles from "./Cart.module.scss";
import type { Product } from "../products/types";

export const Cart = () => {
  const dispatch = useDispatch();
  const { cart, products, totalPrice } = useSelector((state: RootState) => state.products);

  const cartItems = cart.map(item => {
    const product = products.find((p: Product) => p.id === item.productId);
    return { ...product, quantity: item.quantity };
  }).filter(item => item.id !== undefined);

  if (cartItems.length === 0) {
    return <div className={styles.empty}>Корзина пуста</div>;
  }

  return (
    <div className={styles.cart}>
      <ul className={styles.list}>
        {cartItems.map(item => (
          <li
            key={item.id}
            className={styles.item}
          >
            <div className={styles.info}>
              <span className={styles.name}>{item.title}</span>
              <span className={styles.price}>{item.price} руб.</span>
            </div>
            <div className={styles.controls}>
              <button
                className={styles.button}
                onClick={() => dispatch({ type: "UNADD_ONE_FROM_CART", payload: item.id })}
              >
                -
              </button>
              <span className={styles.count}>{item.quantity}</span>
              <button
                className={styles.button}
                onClick={() => dispatch({ type: "ADD_TO_CART", payload: item.id })}
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className={styles.total}>
        <span>Итого</span>
        <span>{totalPrice} руб.</span>
      </div>
      <button className={styles.checkout}>Купить</button>
    </div>
  );
};