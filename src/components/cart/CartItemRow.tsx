import type { CartItem } from '../../stores/cart/types';
import type { Product } from '../../stores/products/types';
import { useNotification } from '../../contexts/notifications/NotificationContext';

interface CartItemRowProps {
  item: CartItem;
  product: Product;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
}

export function CartItemRow({ item, product, setQuantity, removeItem }: CartItemRowProps) {
  const { notify } = useNotification();

  return (
    <li className="cart-item">
      <img src={product.image} alt="" />
      <div>
        <h3>{product.title}</h3>
        <p>${product.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-actions">
        <button
          type="button"
          aria-label={`Decrease ${product.title} quantity`}
          onClick={() => {
            setQuantity(item.productId, item.quantity - 1);
            if (item.quantity === 1) {
              notify(`Removed ${product.title} from cart`);
            }
          }}
        >
          -
        </button>
        <span aria-label="Quantity">{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${product.title} quantity`}
          onClick={() => setQuantity(item.productId, item.quantity + 1)}
        >
          +
        </button>
        <button
          type="button"
          onClick={() => {
            removeItem(item.productId);
            notify(`Removed ${product.title} from cart`);
          }}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
