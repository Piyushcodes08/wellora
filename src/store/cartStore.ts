import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '../types';

export interface CartItem {
  product: Product;
  quantity: number;
  variantId?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variantId?: string) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1, variantId) => set((state) => {
        const existingItem = state.items.find(
          (item) => item.product.id === product.id && item.variantId === variantId
        );
        
        if (existingItem) {
          return {
            items: state.items.map((item) =>
              item.product.id === product.id && item.variantId === variantId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          };
        }
        
        return { items: [...state.items, { product, quantity, variantId }] };
      }),
      removeItem: (productId, variantId) => set((state) => ({
        items: state.items.filter(
          (item) => !(item.product.id === productId && item.variantId === variantId)
        ),
      })),
      updateQuantity: (productId, quantity, variantId) => set((state) => ({
        items: state.items.map((item) =>
          item.product.id === productId && item.variantId === variantId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        ),
      })),
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
      subtotal: () => get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0),
    }),
    {
      name: 'wellness-cart',
    }
  )
);
