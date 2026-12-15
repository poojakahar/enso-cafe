import type { CartCustomization, CartLineItem } from "./types";
import { ADD_ON_PRICES } from "./types";

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function lineItemUnitPrice(
  basePrice: number,
  customization: CartCustomization,
): number {
  let total = basePrice;
  if (customization.addOns.extraShot) total += ADD_ON_PRICES.extraShot;
  if (customization.addOns.whippedCream) total += ADD_ON_PRICES.whippedCream;
  return total;
}

export function lineItemTotal(line: CartLineItem): number {
  return lineItemUnitPrice(line.item.price, line.customization) * line.quantity;
}

export function cartTotal(lines: CartLineItem[]): number {
  return lines.reduce((sum, line) => sum + lineItemTotal(line), 0);
}

export function cartItemCount(lines: CartLineItem[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function milkLabel(milk: CartCustomization["milk"]): string {
  const labels = { regular: "Regular", oat: "Oat", almond: "Almond" };
  return labels[milk];
}

export function sugarLabel(sugar: CartCustomization["sugar"]): string {
  const labels = { normal: "Normal", less: "Less", zero: "Zero" };
  return labels[sugar];
}