import type { MenuCategory, MenuItem } from "./types";
import { menuImage } from "./menu-images";

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "signature-coffee", label: "Coffee & Espresso" },
  { id: "iced-matcha", label: "Cold & Comfort" },
  { id: "artisan-bites", label: "Bites & Pasta" },
  { id: "desserts", label: "Desserts" },
];

/** Demo menu aligned with Google Maps highlights & guest favorites. */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: "double-espresso",
    name: "Double Espresso",
    description:
      "Bold, balanced double shot — a guest favorite for serious coffee lovers.",
    price: 200,
    category: "signature-coffee",
    image: menuImage("photo-1510591509098-f4fdc6d0ff04"),
    imageAlt: "Double espresso in a small cup",
    isVeg: true,
    isDrink: true,
  },
  {
    id: "affogato",
    name: "Affogato",
    description:
      "Vanilla gelato drowned in hot espresso — creamy, bittersweet, and indulgent.",
    price: 280,
    category: "signature-coffee",
    image: menuImage("photo-1563379091339-03b21ab4a4f8"),
    imageAlt: "Affogato with espresso poured over ice cream",
    isVeg: true,
    isDrink: true,
  },
  {
    id: "classic-cold-coffee",
    name: "Classic Cold Coffee",
    description:
      "Smooth, chilled coffee blended sweet and frothy — one of our menu highlights.",
    price: 220,
    category: "iced-matcha",
    image: menuImage("photo-1572442388796-11668a67e53d"),
    imageAlt: "Classic cold coffee in a glass",
    isVeg: true,
    isDrink: true,
  },
  {
    id: "hot-chocolate",
    name: "Signature Hot Chocolate",
    description:
      "Rich cocoa, steamed milk, and a silky finish — perfect for cozy evenings in Lunsikui.",
    price: 240,
    category: "iced-matcha",
    image: menuImage("photo-1578662996442-48f60103fc96"),
    imageAlt: "Hot chocolate with whipped cream",
    isVeg: true,
    isDrink: true,
  },
  {
    id: "hummus-pita",
    name: "Hummus & Pita",
    description:
      "Creamy house hummus with warm pita — praised in reviews for flavor and freshness.",
    price: 320,
    category: "artisan-bites",
    image: menuImage("photo-1627308595229-7830a5c91f9f"),
    imageAlt: "Hummus platter with pita bread",
    isVeg: true,
    isDrink: false,
  },
  {
    id: "loaded-nachos",
    name: "Loaded Nachos",
    description:
      "Crispy chips, cheese, salsa, and toppings — great for sharing with friends.",
    price: 380,
    category: "artisan-bites",
    image: menuImage("photo-1551504734-5ee1c4a1479b"),
    imageAlt: "Plate of loaded nachos",
    isVeg: true,
    isDrink: false,
  },
  {
    id: "pink-sauce-pasta",
    name: "Pink Sauce Pasta",
    description:
      "Creamy tomato-pink sauce tossed with al dente pasta — a Maps menu highlight.",
    price: 360,
    category: "artisan-bites",
    image: menuImage("photo-1621996346565-e3dbc646d9a9"),
    imageAlt: "Pink sauce pasta in a bowl",
    isVeg: true,
    isDrink: false,
  },
  {
    id: "caramel-tiramisu",
    name: "Caramel Tiramisu",
    description:
      "Layered mascarpone, espresso soak, and caramel — a standout dessert on Google.",
    price: 290,
    category: "desserts",
    image: menuImage("photo-1571877227200-a0d98ea607e9"),
    imageAlt: "Caramel tiramisu dessert",
    isVeg: true,
    isDrink: false,
  },
];