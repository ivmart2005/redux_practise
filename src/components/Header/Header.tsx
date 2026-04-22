import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import styles from "./Header.module.scss";

interface HeaderProps {
  setView: (view: "catalog" | "cart") => void;
}

export const Header = ({ setView }: HeaderProps) => {
  const cart = useSelector((state: RootState) => state.products.cart);
  const total = useSelector((state: RootState) => state.products.totalPrice);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div 
          className={styles.logo} 
          onClick={() => setView("catalog")}
          style={{cursor: "pointer"}}
        >
          Магазин
        </div>
        <div className={styles.cartInfo}>
          <button 
            className={styles.count} 
            onClick={() => setView("cart")}
          >
            Корзина ({totalItems})
          </button>
          <span className={styles.total}>Сумма: {total} руб.</span>
        </div>
      </div>
    </header>
  );
};