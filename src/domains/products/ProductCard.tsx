import type { Product } from './types';
import { useCartStore } from '../cart/store';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const quantity = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p>${product.price.toFixed(2)}</p>
      {quantity === 0 ? (
        <button type="button" onClick={() => addItem(product.id)}>
          Add to cart
        </button>
      ) : (
        <div className="product-card-controls">
          <output>In cart: {quantity}</output>
          <button
            type="button"
            aria-label={`Decrease ${product.title} quantity`}
            onClick={() => setQuantity(product.id, quantity - 1)}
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
      )}
    </article>
  );
}
