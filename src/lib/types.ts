export type MenuCategory =
  | "all"
  | "signature-coffee"
  | "iced-matcha"
  | "artisan-bites"
  | "desserts";

export type MilkChoice = "regular" | "oat" | "almond";
export type SugarChoice = "normal" | "less" | "zero";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "all">;
  image: string;
  imageAlt: string;
  isVeg: boolean;
  isDrink: boolean;
}

export interface CartAddOns {
  extraShot: boolean;
  whippedCream: boolean;
}

export interface CartCustomization {
  milk: MilkChoice;
  sugar: SugarChoice;
  addOns: CartAddOns;
}

export interface CartLineItem {
  lineId: string;
  item: MenuItem;
  quantity: number;
  customization: CartCustomization;
}

export type TableChoice = "takeaway" | `table-${number}`;

export const ADD_ON_PRICES = {
  extraShot: 40,
  whippedCream: 30,
} as const;