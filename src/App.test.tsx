import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import { useProductsStore } from './domains/products/store';
import { useCartStore } from './domains/cart/store';

function stubSuccessfulProductsFetch() {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      json: () => [{ id: 1, title: 'Test product', price: 25, image: 'test.png' }],
    }),
  );
}

function resetAppState() {
  useProductsStore.getState().reset();
  useCartStore.getState().reset();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  window.history.replaceState({}, '', '/');
}

describe('App', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    resetAppState();
  });

  it('renders the product list after a successful load', async () => {
    stubSuccessfulProductsFetch();

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    });
  });

  it('renders an error and retry action when loading fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockRejectedValue(new TypeError('NetworkError when attempting to fetch resource.')),
    );

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load products. Please try again.',
    );
    expect(screen.getByRole('alert')).not.toHaveTextContent('NetworkError');
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('navigates to the cart and keeps the cart summary across routes', async () => {
    stubSuccessfulProductsFetch();
    const user = userEvent.setup();

    render(<App />);

    await user.click(await screen.findByRole('button', { name: 'Add to cart' }));
    expect(screen.getByLabelText('Cart summary')).toHaveTextContent('1 items');
    await user.click(screen.getByRole('link', { name: 'Cart' }));

    expect(await screen.findByRole('heading', { name: 'Cart' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
  });
});

describe('Cart notifications', () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    resetAppState();
  });

  it('shows notifications only for adding and removing a cart item', async () => {
    stubSuccessfulProductsFetch();
    const user = userEvent.setup();
    window.history.replaceState({}, '', '/');

    render(<App />);
    if (await screen.queryByRole('heading', { name: 'Cart' })) {
      await user.click(screen.getByRole('link', { name: 'Products' }));
    }

    await user.click(await screen.findByRole('button', { name: 'Add to cart' }));
    expect(await screen.findByText('Added Test product to cart')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Increase Test product quantity' }));
    await user.click(screen.getByRole('link', { name: 'Cart' }));
    await user.click(await screen.findByRole('button', { name: 'Remove' }));
    expect(await screen.findByText('Removed Test product from cart')).toBeInTheDocument();
  });
});
