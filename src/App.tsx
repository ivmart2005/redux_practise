import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./app/store";
import { ProductCard } from "./features/products/ProductCard";
import { Header } from "./components/Header/Header";
import styles from "./App.module.scss";
import { useState, useEffect } from "react"
import { Cart } from "./features/cart/Cart";
import { fetchProducts } from "./features/products/productsFetch";
import type { Product } from "./features/products/types";


export default function App() {
  const [view, setView] = useState<"catalog" | "cart">("catalog");
  const dispatch = useDispatch<AppDispatch>();
  const {items} = useSelector((state: RootState) => state.products);
  
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const addToCart = (id: number) => {
    dispatch({type: "ADD_TO_CART", payload: id});
  };

  const unaddOneFromCart = (id: number) => {
    dispatch({type: "UNADD_ONE_FROM_CART", payload: id});
  };
  console.log(items);

  return (
    <>
    <Header setView={setView}/>
      <section className={styles.shop}>
        <div className={styles.container}>
          {view === "catalog" ? (
            <>
              <h1 className={styles.header_1}>Каталог</h1>
              <ul className={styles.products_list}>
                {items.map((p: Product) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onAdd={addToCart}
                    onUnaddOne={unaddOneFromCart}
                  />
                ))}
              </ul>
            </>
          ) : (
            <Cart/>
          )}
        </div>
      </section>
    </>
  );
}