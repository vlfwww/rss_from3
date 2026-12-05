import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../cart/store';
import { ProductCard } from './ProductCard';

const product = {
  id: 7,
  title: 'Test product',
  price: 19.95,
  image: 'test-product.png',
};

describe('ProductCard', () => {
  afterEach(() => {
    cleanup();
    useCartStore.getState().reset();
    useCartStore.persist.clearStorage();
  });

  it('renders product information', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    expect(screen.getByText('$19.95')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Test product' })).toHaveAttribute(
      'src',
      'test-product.png',
    );
  });

  it('adds the product to the cart', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={product} />);

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(useCartStore.getState().items).toEqual([{ productId: 7, quantity: 1 }]);
  });
});
