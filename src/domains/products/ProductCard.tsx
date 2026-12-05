import { useState } from 'react';
import type { Product } from './types';
import { useCartStore } from '../cart/store';
import { useNotification } from '../../contexts/notifications/NotificationContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const { notify } = useNotification();
  const addItem = useCartStore((state) => state.addItem);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const quantity = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );

  return (
    <article className="product-card">
      <div
        className={`product-card-image${isImageLoading ? ' is-loading' : ''}`}
        aria-busy={isImageLoading}
      >
        {isImageLoading && (
          <>
            <div className="product-image-skeleton" aria-hidden="true">
              <span className="product-image-skeleton__icon" />
              <span>Loading image…</span>
            </div>
            <progress
              className="visually-hidden"
              aria-label={`Loading image for ${product.title}`}
            />
          </>
        )}
        <img
          src={product.image}
          alt={product.title}
          onLoad={() => setIsImageLoading(false)}
          onError={() => setIsImageLoading(false)}
        />
      </div>
      <h2>{product.title}</h2>
      <p>${product.price.toFixed(2)}</p>
      {quantity === 0 ? (
        <button
          type="button"
          onClick={() => {
            addItem(product.id);
            notify(`Added ${product.title} to cart`);
          }}
        >
          Add to cart
        </button>
      ) : (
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
      )}
    </article>
  );
}
