import type { Product } from '../../stores/products/types';
import { ProductCardActions } from './ProductCardActions';
import { ProductCardImage } from './ProductCardImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <ProductCardImage product={product} />
      <h2>{product.title}</h2>
      <p>${product.price.toFixed(2)}</p>
      <ProductCardActions product={product} />
    </article>
  );
}
