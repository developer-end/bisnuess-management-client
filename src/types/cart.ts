import type { ProductType } from './product';

export interface CartItem {
  product: ProductType;
  quantity: number;
  addedAt: string;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  loading: boolean;
  error: string | null;
}

export interface AddToCartPayload {
  product: ProductType;
  quantity?: number;
}

export interface UpdateQuantityPayload {
  productId: number;
  quantity: number;
}
