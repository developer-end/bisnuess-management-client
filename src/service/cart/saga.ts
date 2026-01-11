import { takeEvery, select, put } from 'redux-saga/effects';
import { addToCart, removeFromCart, updateQuantity, clearCart, setError } from './cartSlice';
import { selectCartItems } from './selectors';
import type { CartItem } from '../../types/cart';

const CART_STORAGE_KEY = 'sparkory_cart';

// Helper function to save cart to localStorage
function saveCartToLocalStorage(items: CartItem[]): void {
  try {
    const cartData = JSON.stringify(items);
    localStorage.setItem(CART_STORAGE_KEY, cartData);
  } catch (error) {
    console.error('Failed to save cart to localStorage:', error);
  }
}

// Helper function to load cart from localStorage
export function loadCartFromLocalStorage(): CartItem[] {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    if (cartData) {
      return JSON.parse(cartData);
    }
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
  }
  return [];
}

// Saga worker to handle cart persistence
function* handleCartPersistence(): Generator<any, void, any> {
  try {
    // Select current cart items from state
    const cartItems: CartItem[] = yield select(selectCartItems);

    // Save to localStorage
    saveCartToLocalStorage(cartItems);
  } catch (error: any) {
    console.error('Cart persistence error:', error);
    yield put(setError(error.message));
  }
}

// Watcher saga
export default function* cartSaga() {
  yield takeEvery([
    addToCart.type,
    removeFromCart.type,
    updateQuantity.type,
    clearCart.type,
  ], handleCartPersistence);
}

// Export for direct use in components/store
export { saveCartToLocalStorage };
