import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ThemeProvider } from './contexts/theme/ThemeContext';
import { NotificationProvider } from './contexts/notifications/NotificationContext';
import { AppLayout } from './components/AppLayout';
import { ProductsPage } from './pages/ProductsPage';
import { CartPage } from './pages/CartPage';
import './App.css';

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <ProductsPage /> },
      { path: 'cart', element: <CartPage /> },
    ],
  },
]);

export function App() {
  return (
    <NotificationProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </NotificationProvider>
  );
}
