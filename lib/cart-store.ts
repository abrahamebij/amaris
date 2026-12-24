import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type CartSnapshot = { name: string; image: string; price: number; currency: string };

export type CartItem = {
  live?: CartSnapshot;
  productId: string;
  size: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  hydrated: boolean;
  addItem: (productId: string, size: string, live?: CartSnapshot) => void;
  setQuantity: (productId: string, size: string, quantity: number) => void;
  removeItem: (productId: string, size: string) => void;
  clearCart: () => void;
  setHydrated: (hydrated: boolean) => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      hydrated: false,
      addItem: (productId, size, live) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId && item.size === size,
          );
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId && item.size === size
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }
          return { items: [...state.items, { productId, size, quantity: 1, live }] };
        }),
      setQuantity: (productId, size, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.size === size
              ? { ...item, quantity }
              : item,
          ),
        })),
      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.size === size),
          ),
        })),
      clearCart: () => set({ items: [] }),
      setHydrated: (hydrated) => set({ hydrated }),
    }),
    {
      name: "amaris-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ items: state.items }) as CartState,
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    },
  ),
);
