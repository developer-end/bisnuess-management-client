import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../rootReducer';

// Base selector
const selectCartState = (state: RootState) => state.cart;

// Memoized selectors
export const selectCartItems = createSelector(
  [selectCartState],
  (cart) => cart.items
);

export const selectCartCount = createSelector(
  [selectCartState],
  (cart) => cart.totalItems
);

export const selectCartTotal = createSelector(
  [selectCartState],
  (cart) => cart.totalPrice
);

export const selectIsCartEmpty = createSelector(
  [selectCartItems],
  (items) => items.length === 0
);

export const selectCartItemByProductId = (productId: number) =>
  createSelector(
    [selectCartItems],
    (items) => items.find((item) => item.product.id === productId)
  );

export const selectCartLoading = createSelector(
  [selectCartState],
  (cart) => cart.loading
);

export const selectCartError = createSelector(
  [selectCartState],
  (cart) => cart.error
);
