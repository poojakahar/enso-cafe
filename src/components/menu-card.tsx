"use client";

import type { MenuItem } from "@/lib/types";
import { formatInr } from "@/lib/format";
import { MenuItemImage } from "./menu-item-image";

type MenuCardProps = {
  item: MenuItem;
  onAdd: () => void;
};

export function MenuCard({ item, onAdd }: MenuCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-espresso/8 bg-white/70 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <MenuItemImage
          src={item.image}
          alt={item.imageAlt}
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {item.isVeg ? (
          <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-cream/95 px-2 py-0.5 text-[10px] font-medium text-espresso shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-600 ring-1 ring-green-700/30" />
            Veg
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-display text-base font-semibold leading-snug text-espresso sm:text-lg">
          {item.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-espresso/60 sm:text-sm">
          {item.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-base font-bold text-espresso">
            {formatInr(item.price)}
          </span>
          <button
            type="button"
            onClick={onAdd}
            className="flex min-h-10 min-w-[4.5rem] items-center justify-center gap-1 rounded-full bg-espresso px-4 text-sm font-semibold text-cream transition hover:bg-peach hover:text-espresso active:scale-95"
          >
            <span className="text-lg leading-none">+</span> Add
          </button>
        </div>
      </div>
    </article>
  );
}