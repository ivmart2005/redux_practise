import type { Product } from "./types";
import type { RootState } from "../../app/store";
import { useSelector } from "react-redux";
import styles from "./ProductCard.module.scss";

interface ProductCardProps {
  product: Product;
  onAdd: (id: number) => void;
  onUnaddOne: (id: number) => void;
}



export const ProductCard = ({product, onAdd, onUnaddOne}: ProductCardProps) => {
  const countInCart = useSelector((state: RootState) => 
    state.products.cart.find(item => item.productId === product.id)?.quantity || 0
  );

  return (
    <li className={styles.card}>
      <div className={styles.imagePlaceholder} />
      <div className={styles.content}>
        <h3 className={styles.title}>{product.title}</h3>
        <p className={styles.price}>{product.price} руб.</p>
        <div className={styles.actions}>
          <button
            className={`${styles.buttonCart} ${countInCart > 0 ? styles.active : ""}`}
            onClick={() => onAdd(product.id)}>
            {countInCart > 0 ? "В корзине" : "В корзину"}
          </button>

          {countInCart > 0 && (
            <div className={styles.counter}>
              <button className={styles.countButton} onClick={() => onUnaddOne(product.id)} >-</button>
              <span className={styles.countValue}>{countInCart}</span>
              <button className={styles.countButton} onClick={() => onAdd(product.id)}>+</button>
            </div>
          )}
        </div>
      </div>
    </li>
  );
};