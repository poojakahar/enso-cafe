"use client";

import { useMemo, useState } from "react";
import { MenuImage } from "./ui/menu-image";
import type { DietaryTag, MenuCategory } from "@/lib/menu-data";
import { MENU_ITEMS, MENU_TABS } from "@/lib/menu-data";
import { ScrollReveal } from "./ui/scroll-reveal";

function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function TagPill({ tag }: { tag: DietaryTag }) {
  const styles =
    tag === "Bestseller"
      ? "bg-terracotta/15 text-terracotta"
      : tag === "Eggless"
        ? "bg-matcha/10 text-matcha"
        : "bg-espresso/5 text-espresso/70";
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${styles}`}>
      {tag}
    </span>
  );
}

export function MenuShowcase() {
  const [category, setCategory] = useState<MenuCategory>("all");

  const filtered = useMemo(() => {
    if (category === "all") return MENU_ITEMS;
    return MENU_ITEMS.filter((i) => i.category === category);
  }, [category]);

  return (
    <section id="menu" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
            Menu
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-espresso sm:text-4xl">
            Crafted cups & comfort plates
          </h2>
          <p className="mt-3 text-espresso/65">
            Specialty coffee, matcha, and bakery favorites — priced in ₹, made
            fresh throughout the day.
          </p>
        </ScrollReveal>

        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-espresso text-cream shadow-md"
                    : "border border-stone bg-white/80 text-espresso/75 hover:border-terracotta/30"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <ScrollReveal key={item.id} delayMs={(i % 3) * 60}>
              <article className="group h-full overflow-hidden rounded-3xl border border-stone bg-white/70 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <MenuImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <TagPill key={tag} tag={tag} />
                    ))}
                  </div>
                  <h3 className="font-display mt-2 text-xl font-semibold text-espresso">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-espresso/65">
                    {item.description}
                  </p>
                  <p className="mt-3 text-lg font-bold text-espresso">
                    {formatPrice(item.price)}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}