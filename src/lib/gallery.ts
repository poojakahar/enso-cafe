import { unsplash } from "./images";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  className: string;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "interior",
    src: unsplash("photo-1554118811-1e0d58224f24", 1400),
    alt: "Cozy minimalist cafe seating",
    className: "col-span-2 row-span-2 min-h-[220px] sm:min-h-[280px]",
  },
  {
    id: "latte-art",
    src: unsplash("photo-1510591509098-f4fdc6d0ff04", 900),
    alt: "Specialty coffee with latte art",
    className: "min-h-[160px] sm:min-h-[200px]",
  },
  {
    id: "pastry",
    src: unsplash("photo-1571877227200-a0d98ea607e9", 900),
    alt: "Artisanal dessert at the cafe",
    className: "min-h-[160px] sm:min-h-[200px]",
  },
  {
    id: "evening",
    src: unsplash("photo-1442512595331-e89e73853f31", 1200),
    alt: "Warm evening cafe lighting",
    className: "col-span-2 min-h-[180px] sm:min-h-[220px]",
  },
  {
    id: "matcha",
    src: unsplash("photo-1563379091339-03b21ab4a4f8", 900),
    alt: "Ceremonial matcha preparation",
    className: "min-h-[160px] sm:min-h-[200px]",
  },
];