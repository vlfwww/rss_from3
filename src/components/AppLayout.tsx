import { useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { ThemeToggle } from '../contexts/theme/ThemeToggle';
import { useProductsStore } from '../domains/products/store';
import { CartSummary } from './CartSummary';

export function AppLayout() {
  const productStatus = useProductsStore((state) => state.status);
  const fetchProducts = useProductsStore((state) => state.fetchProducts);

  useEffect(() => {
    if (productStatus === 'idle') {
      void fetchProducts();
    }
  }, [fetchProducts, productStatus]);

  return (
    <main>
      <header className="app-header">
        <h1>Mini-shop</h1>
        <nav className="app-nav" aria-label="Main navigation">
          <NavLink to="/">Products</NavLink>
          <NavLink to="/cart">Cart</NavLink>
        </nav>
        <div className="header-actions">
          <CartSummary />
          <ThemeToggle />
        </div>
      </header>
      <Outlet />
    </main>
  );
}
