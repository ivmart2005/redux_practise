import { legacy_createStore as createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { productsReducer } from "../features/products/productsReducer";

const rootReducer = combineReducers({
    products: productsReducer
});

export const store = createStore(
    rootReducer as any, 
    applyMiddleware(thunk as any)
);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch & ((action: any) => any);