import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from './types';

interface CartState {
  items: CartItem[];
  addItem: (productId: number) => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  reset: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (productId) =>
        set((state) => {
          const itemExists = state.items.some((item) => item.productId === productId);

          return {
            items: itemExists
              ? state.items.map((item) =>
                  item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...state.items, { productId, quantity: 1 }],
          };
        }),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),
      setQuantity: (productId, quantity) => {
        if (!Number.isInteger(quantity) || quantity < 0) {
          return;
        }

        set((state) => {
          if (!state.items.some((item) => item.productId === productId)) {
            return state;
          }

          return {
            items:
              quantity === 0
                ? state.items.filter((item) => item.productId !== productId)
                : state.items.map((item) =>
                    item.productId === productId ? { ...item, quantity } : item,
                  ),
          };
        });
      },
      reset: () => set({ items: [] }),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
