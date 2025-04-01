import { createReducer, on } from '@ngrx/store';
// import { initialState, CartState } from './cart.state';
import { CartItem, CartState, initialState } from '../ngrx-store/cart.interface';

import {
  addToCart,
  removeToCart,
  updateCart,
  clearCart,
  placeOrder,
  placeOrderSuccess,
  placeOrderFailure,
} from './cart.action';

export const cartReducer = createReducer(
  initialState,
  on(addToCart, (state, { item }) => {
    const existingItem = state.items.find((i) => i.id === item.id);
    if (existingItem) {
      const updatedItems = state.items.map((i) =>
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      );
      return { ...state, items: updatedItems };
    } else {
      return { ...state, items: [...state.items, { ...item, quantity: 1 }] };
    }
  }),
  on(removeToCart, (state, { itemId }) => {
    const updatedItems = state.items.filter((item) => item.id !== itemId);
    return { ...state, items: updatedItems };
  }),
  on(updateCart, (state, { total }) => ({ ...state, total })),
  on(clearCart, (state) => ({ ...state, items: [], total: 0 })),

  on(placeOrder, (state) => ({ ...state, loading: true, error: null })),
  on(placeOrderSuccess, (state) => ({ ...state, loading: false })),
  on(placeOrderFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);