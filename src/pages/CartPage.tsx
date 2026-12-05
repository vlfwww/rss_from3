import { selectCartItemCount, selectCartTotal } from '../domains/cart/selectors';
import { useCartStore } from '../domains/cart/store';
import { useProductsStore } from '../domains/products/store';
import { CartItemRow } from './CartItemRow';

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
