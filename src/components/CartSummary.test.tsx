import { cleanup, render, screen } from '@testing-library/react';
import { useCartStore } from '../domains/cart/store';
import { useProductsStore } from '../domains/products/store';
import { CartSummary } from './CartSummary';

describe('CartSummary', () => {
  afterEach(() => {
    cleanup();
    useCartStore.getState().reset();
    useCartStore.persist.clearStorage();
    useProductsStore.getState().reset();
  });

  it('shows item count and total for known products', () => {
    useCartStore.setState({ items: [{ productId: 1, quantity: 2 }] });
    useProductsStore.setState({
      items: [{ id: 1, title: 'Test product', price: 12.5, image: 'test.png' }],
      status: 'success',
      error: null,
    });

    render(<CartSummary />);

    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('2 items');
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('$25.00');
  });

  it('shows unavailable total when a cart product is missing', () => {
    useCartStore.setState({ items: [{ productId: 99, quantity: 1 }] });

    render(<CartSummary />);

    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('1 items');
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('Total unavailable');
  });
});
