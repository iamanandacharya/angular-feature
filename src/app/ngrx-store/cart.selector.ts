import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartState } from './cart.interface';

export const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(
  selectCartState,
  (state) => state.items
);

export const selectCartTotal = createSelector(
  selectCartState,
  (state) => state.total
);

export const calculateTotal = createSelector(
  selectCartItems,
  (items) => items.reduce((acc, item) => acc + item.price * item.quantity, 0)
);

export const selectLoading = createSelector(
  selectCartState,
  (state) => state.loading
);

export const selectError = createSelector(
  selectCartState,
  (state) => state.error
);