import { selectCartItemCount, selectCartTotal } from './selectors';
import { useCartStore } from './store';

afterEach(() => {
  useCartStore.getState().reset();
  useCartStore.persist.clearStorage();
});

describe('cart actions', () => {
  it('adds products, increments existing items, and calculates the item count', () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    useCartStore.getState().addItem(1);

    const { items } = useCartStore.getState();

    expect(items).toEqual([
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ]);
    expect(selectCartItemCount(items)).toBe(3);
  });

  it('removes items and applies valid quantity changes only', () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(2);
    useCartStore.getState().setQuantity(1, 4);
    useCartStore.getState().setQuantity(2, -1);

    expect(useCartStore.getState().items).toEqual([
      { productId: 1, quantity: 4 },
      { productId: 2, quantity: 1 },
    ]);

    useCartStore.getState().setQuantity(1, 0);
    useCartStore.getState().removeItem(2);

    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe('cart selectors', () => {
  it('calculates the total and reports it unavailable for missing products', () => {
    const items = [
      { productId: 1, quantity: 2 },
      { productId: 2, quantity: 1 },
    ];
    const products = [
      { id: 1, title: 'First', price: 10, image: 'first.png' },
      { id: 2, title: 'Second', price: 4.5, image: 'second.png' },
    ];

    expect(selectCartTotal(items, products)).toBe(24.5);
    expect(selectCartTotal(items, products.slice(0, 1))).toBeNull();
  });
});

describe('cart persistence', () => {
  it('persists cart items and restores them from localStorage', async () => {
    useCartStore.getState().addItem(1);
    useCartStore.getState().addItem(1);

    const persistedCart = localStorage.getItem('cart-storage');
    expect(persistedCart).not.toBeNull();

    useCartStore.setState({ items: [] });
    if (!persistedCart) {
      throw new Error('Expected the cart to be persisted');
    }
    localStorage.setItem('cart-storage', persistedCart);

    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([{ productId: 1, quantity: 2 }]);
  });
});
