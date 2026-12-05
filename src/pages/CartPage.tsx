import { useCartStore, selectCartItemCount, selectCartTotal } from '../domains/cart/store';
import { useProductsStore } from '../domains/products/store';
import type { CartItem } from '../domains/cart/types';
import type { Product } from '../domains/products/types';
import { useNotification } from '../contexts/notifications/NotificationContext';

interface CartItemRowProps {
  item: CartItem;
  product: Product;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
}

function CartItemRow({ item, product, setQuantity, removeItem }: CartItemRowProps) {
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

export function CartPage() {
  const cartItems = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const products = useProductsStore((state) => state.items);
  const productsById = new Map(products.map((product) => [product.id, product]));
  const total = selectCartTotal(cartItems, products);

  return (
    <section className="cart-page">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map((item) => {
              const product = productsById.get(item.productId);
              if (!product) {
                return null;
              }

              return (
                <CartItemRow
                  key={item.productId}
                  item={item}
                  product={product}
                  setQuantity={setQuantity}
                  removeItem={removeItem}
                />
              );
            })}
          </ul>
          <p>
            <strong>
              {selectCartItemCount(cartItems)} items
              {total === null ? '' : ` - $${total.toFixed(2)}`}
            </strong>
          </p>
        </>
      )}
    </section>
  );
}
