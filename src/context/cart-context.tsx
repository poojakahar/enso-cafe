"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type {
  CartCustomization,
  CartLineItem,
  MenuItem,
  TableChoice,
} from "@/lib/types";
import { cartItemCount, cartTotal } from "@/lib/format";

const defaultCustomization = (): CartCustomization => ({
  milk: "regular",
  sugar: "normal",
  addOns: { extraShot: false, whippedCream: false },
});

type CartContextValue = {
  lines: CartLineItem[];
  itemCount: number;
  total: number;
  addItem: (item: MenuItem, customization: CartCustomization) => void;
  updateQuantity: (lineId: string, delta: number) => void;
  removeLine: (lineId: string) => void;
  clearCart: () => void;
  table: TableChoice;
  setTable: (table: TableChoice) => void;
  defaultCustomization: () => CartCustomization;
};

const CartContext = createContext<CartContextValue | null>(null);

function customizationKey(c: CartCustomization): string {
  return [
    c.milk,
    c.sugar,
    c.addOns.extraShot,
    c.addOns.whippedCream,
  ].join("|");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLineItem[]>([]);
  const [table, setTable] = useState<TableChoice>("table-1");

  const addItem = useCallback((item: MenuItem, customization: CartCustomization) => {
    setLines((prev) => {
      const key = customizationKey(customization);
      const existing = prev.find(
        (l) =>
          l.item.id === item.id && customizationKey(l.customization) === key,
      );
      if (existing) {
        return prev.map((l) =>
          l.lineId === existing.lineId
            ? { ...l, quantity: l.quantity + 1 }
            : l,
        );
      }
      return [
        ...prev,
        {
          lineId: `${item.id}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          item,
          quantity: 1,
          customization,
        },
      ];
    });
  }, []);

  const updateQuantity = useCallback((lineId: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) =>
          l.lineId === lineId
            ? { ...l, quantity: Math.max(0, l.quantity + delta) }
            : l,
        )
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const removeLine = useCallback((lineId: string) => {
    setLines((prev) => prev.filter((l) => l.lineId !== lineId));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const value = useMemo(
    () => ({
      lines,
      itemCount: cartItemCount(lines),
      total: cartTotal(lines),
      addItem,
      updateQuantity,
      removeLine,
      clearCart,
      table,
      setTable,
      defaultCustomization,
    }),
    [lines, addItem, updateQuantity, removeLine, clearCart, table],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}