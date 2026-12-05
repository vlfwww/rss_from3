import { useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { useProductsStore } from '../../stores/products/store';

export function ProductList() {
  const items = useProductsStore((state) => state.items);
  const status = useProductsStore((state) => state.status);
  const error = useProductsStore((state) => state.error);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    if (status === 'idle') {
      void fetchProducts();
    }
  }, [fetchProducts, status]);

  if (status === 'loading') {
    return (
      <section className="product-grid" aria-label="Loading products">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="product-skeleton" key={index} aria-hidden="true" />
        ))}
      </section>
    );
  }

  if (status === 'error') {
    return (
      <section role="alert">
        <p>{error}</p>
        <button type="button" onClick={() => void fetchProducts()}>
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="product-grid" aria-label="Products">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
