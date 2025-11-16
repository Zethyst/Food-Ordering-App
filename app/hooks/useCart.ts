import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  restaurant: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  total: number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      
      addItem: (item) => {
        const items = get().items;
        const existingItem = items.find(i => i.id === item.id);
        
        if (existingItem) {
          set({
            items: items.map(i =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          });
        } else {
          set({ items: [...items, item] });
        }
        
        const newTotal = get().items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
        set({ total: newTotal });
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter(i => i.id !== id) });
        const newTotal = get().items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
        set({ total: newTotal });
      },
      
      updateQuantity: (id, quantity) => {
        set({
          items: get().items.map(i =>
            i.id === id ? { ...i, quantity } : i
          ),
        });
        const newTotal = get().items.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
        set({ total: newTotal });
      },
      
      clearCart: () => {
        set({ items: [], total: 0 });
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);