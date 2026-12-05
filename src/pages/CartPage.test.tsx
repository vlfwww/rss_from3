import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../domains/cart/store';
import { useProductsStore } from '../domains/products/store';
import { CartPage } from './CartPage';

describe('CartPage', () => {
  afterEach(() => {
    cleanup();
    useCartStore.getState().reset();
    useCartStore.persist.clearStorage();
    useProductsStore.getState().reset();
  });

  it('renders the empty-cart state', () => {
    render(<CartPage />);

    expect(screen.getByRole('heading', { name: 'Cart' })).toBeInTheDocument();
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });

  it('changes quantity and removes a cart item', async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [{ productId: 1, quantity: 1 }] });
    useProductsStore.setState({
      items: [{ id: 1, title: 'Test product', price: 10, image: 'test.png' }],
      status: 'success',
      error: null,
    });

    render(<CartPage />);

    await user.click(screen.getByRole('button', { name: 'Increase Test product quantity' }));
    expect(screen.getByLabelText('Quantity')).toHaveTextContent('2');
    expect(screen.getByText('2 items - $20.00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove' }));
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  });
});
