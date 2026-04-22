import type { Product } from './types';

export const addProduct = (product: Product) => ({
    type: "ADD_PRODUCT",
    payload: product
});