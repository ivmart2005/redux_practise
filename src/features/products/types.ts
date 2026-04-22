export interface Product {
    id: number;
    title: string;
    price: number;
    description?: string;
}

export interface CartItem {
    productId: number;
    quantity: number;
}

export type ProductAction = 
  | { type: "FETCH_PRODUCTS_REQUEST" }
  | { type: "FETCH_PRODUCTS_SUCCESS"; payload: Product[] }
  | { type: "FETCH_PRODUCTS_FAILURE" }
  | { type: "ADD_TO_CART"; payload: number }
  | { type: "UNADD_ONE_FROM_CART"; payload: number };