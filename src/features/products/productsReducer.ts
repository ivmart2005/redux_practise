import type { Product, CartItem, ProductAction } from "./types";

interface ProductsState {
    products: Product[];
    cart: CartItem[];
    totalPrice: number;
    isLoading: Boolean;
    error: Boolean;
}

const initialState: ProductsState = {
    products: [],
    cart: [],
    totalPrice: 0,
    isLoading: false,
    error: false,
};

export const productsReducer = (state = initialState, action: ProductAction) => {
    switch (action.type) {
        case "FETCH_PRODUCTS_REQUEST":
            return {...state, isLoading: true, error: false};
        case "FETCH_PRODUCTS_SUCCESS":
            return {...state, isLoading: false, products: action.payload};
        case "FETCH_PRODUCTS_FAILURE":
            return {...state, isLoading: false, error: true};

        case "ADD_TO_CART": {
            const productId = action.payload;
            const product = state.products.find(product => product.id === productId);
            if (!product)
                return state;

            const isItemInCart = state.cart.some(item => item.productId === productId);
            let newCart;
            if (isItemInCart) {
                newCart = state.cart.map(item =>
                    item.productId === productId ? {...item, quantity: item.quantity + 1} : item);
            }
            else {
                newCart = [...state.cart, {productId, quantity: 1}];
            }
            return {
                ...state,
                cart: newCart,
                totalPrice: state.totalPrice + product.price
            };
        }
        
        case "UNADD_ONE_FROM_CART": {
            const productId = action.payload;
            const product = state.products.find(p => p.id === productId);
            const cartItem = state.cart.find(item => item.productId === productId);
            if (!product || !cartItem)
                return state;

            let newCart;
            if (cartItem.quantity > 1) {
                newCart = state.cart.map(item =>
                    item.productId === productId ? {...item, quantity: item.quantity - 1} : item
                );
            }
            else {
                newCart = state.cart.filter(item => item.productId !== productId);
            }
            return {
                ...state,
                cart: newCart,
                totalPrice: state.totalPrice - product.price
            };
        }
        default:
            return state;
    }
};