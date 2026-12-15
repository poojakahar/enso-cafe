"use client";

import { useCart } from "@/context/cart-context";
import { formatInr } from "@/lib/format";

type FloatingCartBarProps = {
  onViewOrder: () => void;
};

export function FloatingCartBar({ onViewOrder }: FloatingCartBarProps) {
  const { itemCount, total } = useCart();

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-espresso/10 bg-espresso/95 p-3 shadow-[0_-8px_30px_rgba(30,27,24,0.25)] backdrop-blur-md safe-bottom">
      <button
        type="button"
        onClick={onViewOrder}
        className="mx-auto flex w-full max-w-lg min-h-12 items-center justify-between gap-3 rounded-2xl bg-cream px-5 py-3 text-left transition active:scale-[0.99]"
      >
        <span className="text-sm font-semibold text-espresso">
          {itemCount} {itemCount === 1 ? "Item" : "Items"} · {formatInr(total)}
        </span>
        <span className="rounded-full bg-peach px-4 py-2 text-sm font-bold text-espresso">
          View Order
        </span>
      </button>
    </div>
  );
}