import { ProductList } from './domains/products/ProductList';
import { ThemeProvider } from './contexts/theme/ThemeContext';
import { ThemeToggle } from './contexts/theme/ThemeToggle';
import './App.css';

export function App() {
  return (
    <ThemeProvider>
      <main>
        <header className="app-header">
          <h1>Mini-shop</h1>
          <ThemeToggle />
        </header>
        <ProductList />
      </main>
    </ThemeProvider>
  );
}
