import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCartStore } from '../../stores/cart/store';
import { ProductCard } from './ProductCard';

const product = {
  id: 7,
  title: 'Test product',
  price: 19.95,
  image: 'test-product.png',
};

afterEach(() => {
  cleanup();
  useCartStore.getState().reset();
  useCartStore.persist.clearStorage();
});

describe('product information', () => {
  it('renders product information', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    expect(screen.getByText('$19.95')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Test product' })).toHaveAttribute(
      'src',
      'test-product.png',
    );
  });
});

describe('image loading', () => {
  it('shows an image loading skeleton until the photo loads', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByText('Loading image…')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { hidden: true })).toHaveAttribute(
      'aria-label',
      'Loading image for Test product',
    );
    expect(screen.getByRole('img', { name: 'Test product' }).parentElement).toHaveAttribute(
      'aria-busy',
      'true',
    );

    fireEvent.load(screen.getByRole('img', { name: 'Test product' }));

    expect(screen.queryByText('Loading image…')).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Test product' }).parentElement).toHaveAttribute(
      'aria-busy',
      'false',
    );
  });
});

describe('cart interactions', () => {
  it('shows cart feedback and lets the user change quantity', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={product} />);

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    expect(screen.getByRole('status')).toHaveTextContent('In cart: 1');
    expect(useCartStore.getState().items).toEqual([{ productId: 7, quantity: 1 }]);

    await user.click(screen.getByRole('button', { name: 'Increase Test product quantity' }));
    expect(screen.getByRole('status')).toHaveTextContent('In cart: 2');
    expect(useCartStore.getState().items).toEqual([{ productId: 7, quantity: 2 }]);

    await user.click(screen.getByRole('button', { name: 'Decrease Test product quantity' }));
    expect(screen.getByRole('status')).toHaveTextContent('In cart: 1');

    await user.click(screen.getByRole('button', { name: 'Decrease Test product quantity' }));
    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(useCartStore.getState().items).toEqual([]);
  });
});
