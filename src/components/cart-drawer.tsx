"use client";

import { useEffect } from "react";
import { useCart } from "@/context/cart-context";
import {
  formatInr,
  lineItemTotal,
  lineItemUnitPrice,
  milkLabel,
  sugarLabel,
} from "@/lib/format";
import type { TableChoice } from "@/lib/types";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  onPlaceOrder: () => void;
};

const TABLES: TableChoice[] = [
  "takeaway",
  ...Array.from({ length: 10 }, (_, i) => `table-${i + 1}` as TableChoice),
];

export function CartDrawer({ open, onClose, onPlaceOrder }: CartDrawerProps) {
  const { lines, total, table, setTable, updateQuantity, removeLine } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[55] flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-espresso/45 backdrop-blur-sm"
        aria-label="Close cart"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-labelledby="cart-title"
        className="relative flex h-full w-full max-w-md flex-col bg-cream shadow-2xl animate-slide-in-right"
      >
        <div className="flex items-center justify-between border-b border-espresso/10 px-5 py-4">
          <h2 id="cart-title" className="font-display text-xl font-semibold text-espresso">
            Your order
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-2xl text-espresso/70 hover:bg-espresso/5"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lines.length === 0 ? (
            <p className="text-center text-espresso/60 py-12">
              Your cart is empty. Add something from the menu.
            </p>
          ) : (
            <ul className="space-y-4">
              {lines.map((line) => (
                <li
                  key={line.lineId}
                  className="rounded-2xl border border-espresso/8 bg-white/60 p-3"
                >
                  <div className="flex justify-between gap-2">
                    <p className="font-semibold text-espresso">
                      {line.item.name}
                    </p>
                    <span className="shrink-0 font-bold text-espresso">
                      {formatInr(lineItemTotal(line))}
                    </span>
                  </div>
                  {line.item.isDrink ? (
                    <p className="mt-1 text-xs text-espresso/55">
                      {milkLabel(line.customization.milk)} milk ·{" "}
                      {sugarLabel(line.customization.sugar)} sugar
                      {line.customization.addOns.extraShot ? " · Extra shot" : ""}
                      {line.customization.addOns.whippedCream
                        ? " · Whipped cream"
                        : ""}
                    </p>
                  ) : null}
                  <p className="mt-0.5 text-xs text-espresso/45">
                    {formatInr(lineItemUnitPrice(line.item.price, line.customization))}{" "}
                    each
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <QtyBtn
                        label="Decrease"
                        onClick={() => updateQuantity(line.lineId, -1)}
                      >
                        −
                      </QtyBtn>
                      <span className="w-6 text-center text-sm font-semibold">
                        {line.quantity}
                      </span>
                      <QtyBtn
                        label="Increase"
                        onClick={() => updateQuantity(line.lineId, 1)}
                      >
                        +
                      </QtyBtn>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line.lineId)}
                      className="text-xs font-medium text-espresso/70 underline decoration-peach underline-offset-2 hover:text-espresso"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-espresso/10 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <label
            htmlFor="table-select"
            className="text-xs font-semibold uppercase tracking-wider text-espresso/50"
          >
            Table number
          </label>
          <select
            id="table-select"
            value={table}
            onChange={(e) => setTable(e.target.value as TableChoice)}
            className="mt-2 w-full min-h-12 rounded-xl border border-espresso/15 bg-white px-3 text-base text-espresso"
          >
            {TABLES.map((t) => (
              <option key={t} value={t}>
                {t === "takeaway" ? "Takeaway" : `Table ${t.replace("table-", "")}`}
              </option>
            ))}
          </select>

          <div className="mt-4 flex items-center justify-between text-lg font-bold text-espresso">
            <span>Total</span>
            <span>{formatInr(total)}</span>
          </div>

          <button
            type="button"
            disabled={lines.length === 0}
            onClick={onPlaceOrder}
            className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-peach text-base font-semibold text-espresso transition hover:bg-peach/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Place Demo Order
          </button>
        </div>
      </aside>
    </div>
  );
}

function QtyBtn({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-espresso/8 text-lg font-medium text-espresso hover:bg-espresso/15"
    >
      {children}
    </button>
  );
}