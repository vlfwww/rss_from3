import { useState } from 'react';
import type { Product } from '../../stores/products/types';

interface ProductCardImageProps {
  product: Product;
}

export function ProductCardImage({ product }: ProductCardImageProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);

  return (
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
          <progress className="visually-hidden" aria-label={`Loading image for ${product.title}`} />
        </>
      )}
      <img
        src={product.image}
        alt={product.title}
        onLoad={() => setIsImageLoading(false)}
        onError={() => setIsImageLoading(false)}
      />
    </div>
  );
}
