export type MenuCategory =
  | "all"
  | "signature-coffees"
  | "matcha-tea"
  | "artisanal-bites"
  | "desserts";

export type DietaryTag = "Veg" | "Eggless" | "Bestseller";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Exclude<MenuCategory, "all">;
  image: string;
  imageAlt: string;
  tags: DietaryTag[];
}

export const MENU_TABS: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "signature-coffees", label: "Signature Coffees" },
  { id: "matcha-tea", label: "Matcha & Tea" },
  { id: "artisanal-bites", label: "Artisanal Bites" },
  { id: "desserts", label: "Desserts" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "enso-iced-latte",
    name: "Ensō Signature Iced Latte",
    description:
      "Smooth espresso, velvet milk, and a touch of caramel over slow-melt ice.",
    price: 240,
    category: "signature-coffees",
    image: unsplashPhoto("photo-1572442388796-11668a67e53d"),
    imageAlt: "Iced latte with latte art",
    tags: ["Veg", "Bestseller"],
  },
  {
    id: "vietnamese-cold-brew",
    name: "Vietnamese Cold Brew",
    description:
      "Bold 18-hour cold brew with condensed milk — sweet, strong, and refreshing.",
    price: 220,
    category: "signature-coffees",
    image: unsplashPhoto("photo-1510591509098-f4fdc6d0ff04"),
    imageAlt: "Cold brew coffee in a glass",
    tags: ["Veg", "Bestseller"],
  },
  {
    id: "pour-over",
    name: "Hand Pour-Over",
    description: "Single-origin beans, brewed to order for a clean, nuanced cup.",
    price: 200,
    category: "signature-coffees",
    image: unsplashPhoto("photo-1495474472287-4d71bcdd2085"),
    imageAlt: "Pour-over coffee preparation",
    tags: ["Veg"],
  },
  {
    id: "uji-matcha",
    name: "Ceremonial Uji Matcha",
    description:
      "Stone-ground matcha whisked with your choice of milk — earthy and serene.",
    price: 280,
    category: "matcha-tea",
    image: unsplashPhoto("photo-1563379091339-03b21ab4a4f8"),
    imageAlt: "Ceremonial matcha in a bowl",
    tags: ["Veg", "Eggless", "Bestseller"],
  },
  {
    id: "hojicha-latte",
    name: "Hojicha Roasted Tea Latte",
    description: "Nutty roasted green tea with steamed oat milk and honey.",
    price: 260,
    category: "matcha-tea",
    image: unsplashPhoto("photo-1556679343-c7306c1976bc"),
    imageAlt: "Warm roasted tea latte in a cup",
    tags: ["Veg", "Eggless"],
  },
  {
    id: "avocado-toast",
    name: "Sourdough Avocado Toast",
    description:
      "Thick sourdough, smashed avocado, chili flakes, microgreens, and lime.",
    price: 320,
    category: "artisanal-bites",
    image: unsplashPhoto("photo-1541519227354-08fa5d50c44d"),
    imageAlt: "Avocado toast on sourdough",
    tags: ["Veg", "Bestseller"],
  },
  {
    id: "hummus-pita",
    name: "Hummus & Warm Pita",
    description: "Creamy house hummus with herbed olive oil and toasted pita.",
    price: 300,
    category: "artisanal-bites",
    image: unsplashPhoto("photo-1627308595229-7830a5c91f9f"),
    imageAlt: "Hummus with pita bread",
    tags: ["Veg"],
  },
  {
    id: "classic-tiramisu",
    name: "Classic Tiramisu",
    description: "Espresso-soaked layers, mascarpone, and a dusting of cocoa.",
    price: 290,
    category: "desserts",
    image: unsplashPhoto("photo-1571877227200-a0d98ea607e9"),
    imageAlt: "Slice of tiramisu",
    tags: ["Veg", "Eggless", "Bestseller"],
  },
  {
    id: "biscoff-cheesecake",
    name: "Lotus Biscoff Cheesecake",
    description:
      "Baked cheesecake with Biscoff crumble, caramel drizzle, and cream.",
    price: 340,
    category: "desserts",
    image: unsplashPhoto("photo-1524351199678-941a58a3df50"),
    imageAlt: "Biscoff cheesecake slice",
    tags: ["Veg", "Eggless"],
  },
];

function unsplashPhoto(id: string): string {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
}