import type { Product } from '../products/types';
import type { CartItem } from './types';

export function selectCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}

export function selectCartTotal(items: CartItem[], products: Product[]): number | null {
  const productsById = new Map(products.map((product) => [product.id, product]));
  let total = 0;

  for (const item of items) {
    const product = productsById.get(item.productId);
    if (!product) {
      return null;
    }

    total += product.price * item.quantity;
  }

  return total;
}
