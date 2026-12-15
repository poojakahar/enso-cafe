"use client";

import { useEffect, useState } from "react";
import { MenuItemImage } from "./menu-item-image";
import type { CartCustomization, MenuItem, MilkChoice, SugarChoice } from "@/lib/types";
import { ADD_ON_PRICES } from "@/lib/types";
import { formatInr, lineItemUnitPrice } from "@/lib/format";

type CustomizeDrawerProps = {
  item: MenuItem | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (customization: CartCustomization) => void;
  initialCustomization: () => CartCustomization;
};

export function CustomizeDrawer({
  item,
  open,
  onClose,
  onConfirm,
  initialCustomization,
}: CustomizeDrawerProps) {
  const [customization, setCustomization] = useState<CartCustomization>(
    initialCustomization,
  );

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

  if (!open || !item) return null;

  const unitPrice = lineItemUnitPrice(item.price, customization);

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4">
      <button
        type="button"
        className="absolute inset-0 bg-espresso/40 backdrop-blur-sm"
        aria-label="Close customization"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-labelledby="customize-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-cream shadow-2xl animate-slide-up sm:rounded-3xl"
      >
        <div className="relative h-44 w-full sm:h-52">
          <MenuItemImage
            src={item.image}
            alt={item.imageAlt}
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 512px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-espresso shadow"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="px-5 pb-6 pt-2">
          <div className="flex items-start justify-between gap-3">
            <h2 id="customize-title" className="font-display text-2xl font-semibold text-espresso">
              {item.name}
            </h2>
            {item.isVeg ? (
              <span className="mt-1 flex items-center gap-1 text-xs text-espresso/60">
                <span className="h-2 w-2 rounded-full bg-green-600" />
                Veg
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-sm text-espresso/65">{item.description}</p>

          {item.isDrink ? (
            <>
              <OptionGroup label="Milk">
                {(["regular", "oat", "almond"] as MilkChoice[]).map((m) => (
                  <Chip
                    key={m}
                    selected={customization.milk === m}
                    onClick={() =>
                      setCustomization((c) => ({ ...c, milk: m }))
                    }
                    label={m === "regular" ? "Regular" : m === "oat" ? "Oat" : "Almond"}
                  />
                ))}
              </OptionGroup>
              <OptionGroup label="Sugar">
                {(["normal", "less", "zero"] as SugarChoice[]).map((s) => (
                  <Chip
                    key={s}
                    selected={customization.sugar === s}
                    onClick={() =>
                      setCustomization((c) => ({ ...c, sugar: s }))
                    }
                    label={s === "normal" ? "Normal" : s === "less" ? "Less" : "Zero"}
                  />
                ))}
              </OptionGroup>
            </>
          ) : (
            <p className="mt-4 rounded-xl bg-peach/10 px-3 py-2 text-sm text-espresso/70">
              Made fresh to order — no drink customizations for this item.
            </p>
          )}

          {item.isDrink ? (
            <OptionGroup label="Add-ons">
              <ToggleChip
                selected={customization.addOns.extraShot}
                onClick={() =>
                  setCustomization((c) => ({
                    ...c,
                    addOns: {
                      ...c.addOns,
                      extraShot: !c.addOns.extraShot,
                    },
                  }))
                }
                label={`Extra Espresso Shot +${formatInr(ADD_ON_PRICES.extraShot)}`}
              />
              <ToggleChip
                selected={customization.addOns.whippedCream}
                onClick={() =>
                  setCustomization((c) => ({
                    ...c,
                    addOns: {
                      ...c.addOns,
                      whippedCream: !c.addOns.whippedCream,
                    },
                  }))
                }
                label={`Whipped Cream +${formatInr(ADD_ON_PRICES.whippedCream)}`}
              />
            </OptionGroup>
          ) : null}

          <button
            type="button"
            onClick={() => onConfirm(customization)}
            className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-peach text-base font-semibold text-espresso transition hover:bg-peach/90 active:scale-[0.98]"
          >
            Add to cart · {formatInr(unitPrice)}
          </button>
        </div>
      </div>
    </div>
  );
}

function OptionGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-espresso/50">
        {label}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-10 rounded-full px-4 text-sm font-medium transition ${
        selected
          ? "bg-espresso text-cream"
          : "bg-white/80 text-espresso ring-1 ring-espresso/10 hover:ring-peach/40"
      }`}
    >
      {label}
    </button>
  );
}

function ToggleChip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-10 rounded-full px-4 text-sm font-medium transition ${
        selected
          ? "bg-peach/20 text-espresso ring-2 ring-peach/50"
          : "bg-white/80 text-espresso ring-1 ring-espresso/10"
      }`}
    >
      {label}
    </button>
  );
}