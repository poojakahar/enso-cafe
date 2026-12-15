"use client";

import { useEffect } from "react";
import type { MenuCategory } from "@/lib/types";
import { MENU_CATEGORIES } from "@/lib/menu";

const BASE_TITLE = "Ensō Cafe | Navsari";

type MenuTabBrandingProps = {
  activeCategory: MenuCategory;
};

/** Updates browser tab title when the menu category tab changes. */
export function MenuTabBranding({ activeCategory }: MenuTabBrandingProps) {
  useEffect(() => {
    const categoryLabel =
      MENU_CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "Menu";

    document.title =
      activeCategory === "all"
        ? BASE_TITLE
        : `${categoryLabel} · ${BASE_TITLE}`;
  }, [activeCategory]);

  return null;
}