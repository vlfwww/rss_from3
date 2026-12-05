import { useProductsStore } from './store';

describe('useProductsStore', () => {
  afterEach(() => {
    useProductsStore.getState().reset();
    vi.unstubAllGlobals();
  });

  it('loads products and stores them on success', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => [{ id: 1, title: 'Test product', price: 12.5, image: 'test.png' }],
      }),
    );

    await useProductsStore.getState().fetchProducts();

    expect(useProductsStore.getState()).toMatchObject({
      status: 'success',
      error: null,
      items: [{ id: 1, title: 'Test product', price: 12.5, image: 'test.png' }],
    });
  });

  it('stores an error and clears items on failure', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await useProductsStore.getState().fetchProducts();

    expect(useProductsStore.getState()).toMatchObject({
      status: 'error',
      error: 'Unable to load products. Please try again.',
      items: [],
    });
  });
});
