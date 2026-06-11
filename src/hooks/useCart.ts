import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Produto } from "@/types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (produto: Produto, quantidade?: number) => void;
  remove: (produtoId: string) => void;
  setQty: (produtoId: string, quantidade: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: (produto, quantidade = 1) =>
        set((s) => {
          const existing = s.items.find((i) => i.produto.id === produto.id);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.produto.id === produto.id
                  ? { ...i, quantidade: i.quantidade + quantidade }
                  : i
              ),
            };
          }
          return { items: [...s.items, { produto, quantidade }] };
        }),
      remove: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.produto.id !== id) })),
      setQty: (id, q) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.produto.id === id ? { ...i, quantidade: q } : i))
            .filter((i) => i.quantidade > 0),
        })),
      clear: () => set({ items: [] }),
      total: () =>
        get().items.reduce((sum, i) => sum + i.produto.preco * i.quantidade, 0),
      count: () => get().items.reduce((sum, i) => sum + i.quantidade, 0),
    }),
    { name: "rm-cart" }
  )
);
