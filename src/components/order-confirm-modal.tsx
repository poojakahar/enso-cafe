"use client";

import { useEffect } from "react";
import { useCart } from "@/context/cart-context";
import {
  formatInr,
  lineItemTotal,
  milkLabel,
  sugarLabel,
} from "@/lib/format";

type OrderConfirmModalProps = {
  open: boolean;
  onClose: () => void;
};

export function OrderConfirmModal({ open, onClose }: OrderConfirmModalProps) {
  const { lines, total, table, clearCart } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const tableLabel =
    table === "takeaway" ? "Takeaway" : `Table ${table.replace("table-", "")}`;

  const handleClose = () => {
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
        aria-label="Close confirmation"
        onClick={handleClose}
      />
      <div
        role="dialog"
        aria-labelledby="confirm-title"
        className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-3xl bg-cream p-6 shadow-2xl animate-scale-in"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/25 text-2xl text-espresso">
          ✓
        </div>
        <h2
          id="confirm-title"
          className="font-display mt-4 text-2xl font-semibold text-espresso"
        >
          Demo order simulated!
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-espresso/65">
          In your live version, this order routes directly to your counter/kitchen
          screen &amp; WhatsApp with UPI payment integration.
        </p>

        <div className="mt-6 rounded-2xl border border-espresso/10 bg-white/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-espresso/45">
            Order summary · {tableLabel}
          </p>
          <ul className="mt-3 space-y-3">
            {lines.map((line) => (
              <li key={line.lineId} className="text-sm">
                <div className="flex justify-between gap-2 font-medium text-espresso">
                  <span>
                    {line.quantity}× {line.item.name}
                  </span>
                  <span>{formatInr(lineItemTotal(line))}</span>
                </div>
                {line.item.isDrink ? (
                  <p className="text-xs text-espresso/50">
                    {milkLabel(line.customization.milk)},{" "}
                    {sugarLabel(line.customization.sugar)} sugar
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-espresso/10 pt-3 font-bold text-espresso">
            <span>Total</span>
            <span>{formatInr(total)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="mt-6 flex min-h-12 w-full items-center justify-center rounded-full bg-espresso text-base font-semibold text-cream hover:bg-espresso/90"
        >
          Back to menu
        </button>
      </div>
    </div>
  );
}