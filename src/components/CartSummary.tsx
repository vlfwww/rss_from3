import { selectCartItemCount, selectCartTotal } from '../domains/cart/selectors';
import { useCartStore } from '../domains/cart/store';
import { useProductsStore } from '../domains/products/store';

export function CartSummary() {
  const cartItems = useCartStore((state) => state.items);
  const products = useProductsStore((state) => state.items);
  const itemCount = selectCartItemCount(cartItems);
  const total = selectCartTotal(cartItems, products);

  return (
    <div className="cart-summary" aria-label="Cart summary" aria-live="polite">
      <span>{itemCount} items</span>
      <strong>{total === null ? 'Total unavailable' : `$${total.toFixed(2)}`}</strong>
    </div>
  );
}
