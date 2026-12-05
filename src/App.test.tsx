import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { App } from './App';
import { useProductsStore } from './domains/products/store';

describe('App', () => {
  afterEach(() => {
    cleanup();
    useProductsStore.getState().reset();
    vi.unstubAllGlobals();
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('renders the product list after a successful load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => [{ id: 1, title: 'Test product', price: 25, image: 'test.png' }],
      }),
    );

    render(<App />);

    expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Test product' })).toBeInTheDocument();
    });
  });

  it('renders an error and retry action when loading fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 503,
      }),
    );

    render(<App />);

    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to load products: 503');
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });
});
