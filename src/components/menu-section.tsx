"use client";

import { useMemo, useState } from "react";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/menu";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { MenuCard } from "./menu-card";
import { MenuCategoryIcon } from "./menu-category-icon";
import { MenuTabBranding } from "./menu-tab-branding";

type MenuSectionProps = {
  onAddItem: (item: MenuItem) => void;
};

export function MenuSection({ onAddItem }: MenuSectionProps) {
  const [category, setCategory] = useState<MenuCategory>("all");

  const filtered = useMemo(() => {
    if (category === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((i) => i.category === category);
  }, [category]);

  return (
    <section id="menu" className="scroll-mt-36 px-4 py-14 sm:px-6">
      <MenuTabBranding activeCategory={category} />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Order from your table
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-espresso sm:text-4xl">
            Menu & quick-order preview
          </h2>
          <p className="mt-3 text-espresso/65">
            Tap any item to customize milk, sugar, and add-ons — then watch your
            cart update in real time.
          </p>
        </div>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const selected = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                  selected
                    ? "bg-espresso text-cream shadow-md"
                    : "bg-white/80 text-espresso/75 ring-1 ring-espresso/10 hover:ring-peach/40"
                }`}
              >
                <MenuCategoryIcon category={cat.id} />
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 animate-fade-in sm:gap-5 lg:grid-cols-4">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={() => onAddItem(item)} />
          ))}
        </div>
      </div>
    </section>
  );
}