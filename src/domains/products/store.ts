import { create } from 'zustand';
import type { Product } from './types';

export type ProductsStatus = 'idle' | 'loading' | 'success' | 'error';

interface ProductsState {
  items: Product[];
  status: ProductsStatus;
  error: string | null;
  fetchProducts: () => Promise<void>;
  reset: () => void;
}

const initialState = {
  items: [] as Product[],
  status: 'idle' as ProductsStatus,
  error: null as string | null,
};

export const useProductsStore = create<ProductsState>((set) => ({
  ...initialState,
  fetchProducts: async () => {
    set({ status: 'loading', error: null });

    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error(`Failed to load products: ${response.status}`);
      }

      const items: Product[] = await response.json();
      set({ items, status: 'success', error: null });
    } catch (error) {
      set({
        items: [],
        status: 'error',
        error: error instanceof Error ? error.message : 'Failed to load products',
      });
    }
  },
  reset: () => set(initialState),
}));
