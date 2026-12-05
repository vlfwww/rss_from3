import type { Product } from '../../stores/products/types';
import { useCartStore } from '../../stores/cart/store';
import { useNotification } from '../../contexts/notifications/NotificationContext';

interface ProductCardActionsProps {
  product: Product;
}

export function ProductCardActions({ product }: ProductCardActionsProps) {
  const { notify } = useNotification();
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const quantity = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );

  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => {
          addItem(product.id);
          notify(`Added ${product.title} to cart`);
        }}
      >
        Add to cart
      </button>
    );
  }

  return (
    <div className="product-card-controls">
      <output>In cart: {quantity}</output>
      <button
        type="button"
        aria-label={`Decrease ${product.title} quantity`}
        onClick={() => {
          setQuantity(product.id, quantity - 1);
          if (quantity === 1) {
            notify(`Removed ${product.title} from cart`);
          }
        }}
      >
        -
      </button>
      <button
        type="button"
        aria-label={`Increase ${product.title} quantity`}
        onClick={() => addItem(product.id)}
      >
        +
      </button>
    </div>
  );
}
