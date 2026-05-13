"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, CartStore } from "@/types";

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const existing = get().items.find((i) => i.artworkId === item.artworkId);
        if (existing) return; // artworks are unique — no qty increase
        set((state) => ({ items: [...state.items, { ...item, quantity: 1 }] }));
      },

      removeItem: (artworkId) => {
        set((state) => ({
          items: state.items.filter((i) => i.artworkId !== artworkId),
        }));
      },

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.length,

      totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    { name: "art-shop-cart" }
  )
);
